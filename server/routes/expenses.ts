import type { Application } from '@nocobase/app-server/application';
import {
  authenticationToken,
  type AuthEnv,
} from '@nocobase/app-plugin-authentication';
import {
  authorizationToken,
  type AuthorizationEnv,
} from '@nocobase/app-plugin-authorization/server';
import { type AuthorizationContext } from '@nocobase/authorization/core';
import { databaseManagerToken, type RepositoryPolicy } from '@nocobase/db';
import {
  ApiError,
  apiErrorHandler,
  apiErrorResponse,
  apiErrorResponses,
  apiValidator,
  dataResponse,
  defineApiRoutes,
  describeRoute,
  executeIdempotentMutation,
  listResponse,
} from '@nocobase/app-server/router';
import { Hono } from 'hono';
import { z } from 'zod';

import { csvDocument } from '../csv.js';
import {
  EXPENSES_RESOURCE,
  type Expense as ExpenseRow,
} from '../expenses-resources.js';
import { EXPENSE_CATEGORIES, ExpensesService } from '../providers/expenses.js';

const Expense = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum(EXPENSE_CATEGORIES),
  amount: z.string(),
  spentOn: z.string(),
  vendor: z.string().nullable(),
  invoiceNumber: z.string().nullable(),
  notes: z.string().nullable(),
  createdById: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
const ListMeta = z.object({
  page: z.number().int(),
  pageSize: z.number().int(),
  total: z.number().int(),
  amountTotal: z.string(),
});
const Params = z.object({ expenseId: z.string().min(1).max(64) });
const ListQuery = z.object({
  q: z.string().trim().max(120).optional(),
  category: z.enum(EXPENSE_CATEGORIES).optional(),
  // Inclusive calendar-day bounds. Only one may be given to filter open-endedly.
  from: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/u)
    .optional(),
  to: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/u)
    .optional(),
  sort: z.enum(['spentOn', 'amount', 'title']).optional(),
  order: z.enum(['asc', 'desc']).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
const Input = z.strictObject({
  title: z.string().trim().min(1).max(120),
  category: z.enum(EXPENSE_CATEGORIES),
  amount: z
    .string()
    .regex(
      /^\d{1,10}(\.\d{1,2})?$/u,
      'Amount must be a positive number with at most 2 decimals.',
    ),
  spentOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/u),
  vendor: z.string().trim().max(120).nullable(),
  invoiceNumber: z.string().trim().max(64).nullable(),
  notes: z.string().max(2000).nullable(),
});
const Header = z.object({ 'idempotency-key': z.string().min(1) });

type ExpenseAction = 'view' | 'create' | 'edit' | 'delete';

const DENIED: Readonly<Record<ExpenseAction, string>> = {
  view: 'Viewing expenses is not allowed.',
  create: 'Adding expenses is not allowed.',
  edit: 'Editing expenses is not allowed.',
  delete: 'Deleting expenses is not allowed.',
};

/** Authorize one action; return the `expenses` Repository policy it grants, or refuse. */
async function authorizeExpense(
  authz: AuthorizationContext,
  action: ExpenseAction,
): Promise<RepositoryPolicy> {
  const decision = await authz.authorize({
    resource: { type: 'composite', id: EXPENSES_RESOURCE },
    action,
  });
  const expensesPolicy = decision.conditions?.database?.expenses;
  if (decision.effect === 'deny' || !expensesPolicy)
    throw new ApiError({
      status: 'PERMISSION_DENIED',
      reason: `EXPENSES_${action.toUpperCase()}_DENIED`,
      domain: 'expenses',
      message: DENIED[action],
    });
  return expensesPolicy;
}

/**
 * The expense book's endpoints. Every route authenticates, then authorizes one composite action and binds the
 * collection policy that decision returned; no route filters rows in JavaScript.
 */
export const expensesRoutes = defineApiRoutes((app: Application) => {
  const router = new Hono<AuthEnv & AuthorizationEnv>();
  router.onError(apiErrorHandler);
  if (!app.container.has(databaseManagerToken)) {
    router.all('*', describeRoute({ hide: true }), (c) =>
      apiErrorHandler(
        new ApiError({
          status: 'UNAVAILABLE',
          reason: 'DATABASE_UNAVAILABLE',
          domain: 'expenses',
          message: 'The database is unavailable.',
        }),
        c,
      ),
    );
    return new Hono().route('/expenses', router);
  }
  const connection = app.container.resolve(databaseManagerToken).connection();
  const service = new ExpensesService(connection);
  const auth = app.container.resolve(authenticationToken);
  const authz = app.container.resolve(authorizationToken);

  router.use('*', auth.required(), authz.middleware());

  router.get(
    '/',
    describeRoute({
      tags: ['Expenses'],
      summary: 'List expenses',
      operationId: 'expensesList',
      description:
        'Requires the Expenses View action. `q` matches title, vendor or invoice number. Returns one page ordered by `sort`/`order` (default: most recent first) and the exact decimal sum of every matching expense.',
      responses: { 200: listResponse(Expense, ListMeta), ...apiErrorResponses },
    }),
    apiValidator('query', ListQuery),
    async (c) =>
      c.json(
        await service.list(
          c.req.valid('query'),
          await authorizeExpense(c.get('authz'), 'view'),
        ),
      ),
  );

  /**
   * The same rows the list shows, as a CSV download. It is a plain `GET` of a file rather than a JSON answer: the
   * browser saves it, so the document declares the media type and the handler returns text.
   */
  router.get(
    '/export',
    describeRoute({
      tags: ['Expenses'],
      summary: 'Export expenses as CSV',
      operationId: 'expensesExport',
      description:
        'Requires the Expenses View action and applies the same filters as the list. Returns `text/csv` in the current order, at most 10,000 rows; a larger book is exported month by month.',
      responses: {
        200: {
          description: 'The matching expenses as CSV, one row per expense.',
          content: { 'text/csv': { schema: { type: 'string' } } },
        },
        ...apiErrorResponses,
      },
    }),
    apiValidator('query', ListQuery),
    async (c) => {
      const query = c.req.valid('query');
      const { rows, capped } = await service.listAll(
        query,
        await authorizeExpense(c.get('authz'), 'view'),
      );
      const csv = toCsv(rows);
      c.header('content-type', 'text/csv; charset=utf-8');
      c.header(
        'content-disposition',
        `attachment; filename="${exportFilename(query)}"`,
      );
      // A caller reading the headers learns the file was truncated instead of silently summing a partial book.
      c.header('x-export-truncated', String(capped));
      // Bytes, not text: Hono would otherwise add its own charset, and a BOM keeps Excel from mangling the pesos.
      return c.body(`\uFEFF${csv}`, 200);
    },
  );

  router.get(
    '/:expenseId',
    describeRoute({
      tags: ['Expenses'],
      summary: 'Read an expense',
      operationId: 'expensesGet',
      responses: {
        200: dataResponse(Expense),
        ...apiErrorResponses,
        404: apiErrorResponse(404),
      },
    }),
    apiValidator('param', Params),
    async (c) =>
      c.json({
        data: await service.get(
          c.req.valid('param').expenseId,
          await authorizeExpense(c.get('authz'), 'view'),
        ),
      }),
  );

  router.post(
    '/',
    describeRoute({
      tags: ['Expenses'],
      summary: 'Create an expense',
      operationId: 'expensesCreate',
      description:
        'Requires the Expenses Create action and an Idempotency-Key. The record and its receipt commit together.',
      responses: { 201: dataResponse(Expense), ...apiErrorResponses },
    }),
    apiValidator('header', Header),
    apiValidator('json', Input),
    async (c) => {
      const input = c.req.valid('json');
      const principal = `${app.appName}:${c.get('auth')!.user.id}`;
      const result = await executeIdempotentMutation({
        connection,
        key: c.req.valid('header')['idempotency-key'],
        principal,
        operation: 'expenses/create',
        input,
        authorize: async () => {
          await authorizeExpense(c.get('authz'), 'create');
        },
        authorizeReplay: async () => {
          await authorizeExpense(c.get('authz'), 'create');
        },
        execute: async (transaction) =>
          new ExpensesService(transaction).create(
            input,
            await authorizeExpense(c.get('authz'), 'create'),
            c.get('auth')!.user.id,
          ),
      });
      c.header('Idempotency-Replayed', String(result.replayed));
      return c.json({ data: result.data }, 201);
    },
  );

  router.patch(
    '/:expenseId',
    describeRoute({
      tags: ['Expenses'],
      summary: 'Edit an expense',
      operationId: 'expensesUpdate',
      description:
        'Requires the Expenses Edit action and an Idempotency-Key. A missing or out-of-scope expense returns 404 and records nothing.',
      responses: {
        200: dataResponse(Expense),
        ...apiErrorResponses,
        404: apiErrorResponse(404),
      },
    }),
    apiValidator('param', Params),
    apiValidator('header', Header),
    apiValidator('json', Input),
    async (c) => {
      const { expenseId } = c.req.valid('param');
      const input = c.req.valid('json');
      const result = await executeIdempotentMutation({
        connection,
        key: c.req.valid('header')['idempotency-key'],
        principal: `${app.appName}:${c.get('auth')!.user.id}`,
        operation: `expenses/${expenseId}/update`,
        input,
        authorize: async () => {
          await authorizeExpense(c.get('authz'), 'edit');
        },
        authorizeReplay: async () => {
          await authorizeExpense(c.get('authz'), 'edit');
        },
        execute: async (transaction) =>
          new ExpensesService(transaction).update(
            expenseId,
            input,
            await authorizeExpense(c.get('authz'), 'edit'),
          ),
      });
      c.header('Idempotency-Replayed', String(result.replayed));
      return c.json({ data: result.data });
    },
  );

  router.delete(
    '/:expenseId',
    describeRoute({
      tags: ['Expenses'],
      summary: 'Delete an expense',
      operationId: 'expensesDelete',
      description:
        'Requires the Expenses Delete action and an Idempotency-Key. Repeating the key after a lost response replays the original result.',
      responses: {
        200: dataResponse(z.object({ id: z.string() })),
        ...apiErrorResponses,
        404: apiErrorResponse(404),
      },
    }),
    apiValidator('param', Params),
    apiValidator('header', Header),
    async (c) => {
      const { expenseId } = c.req.valid('param');
      const result = await executeIdempotentMutation({
        connection,
        key: c.req.valid('header')['idempotency-key'],
        principal: `${app.appName}:${c.get('auth')!.user.id}`,
        operation: `expenses/${expenseId}/delete`,
        input: { id: expenseId },
        authorize: async () => {
          await authorizeExpense(c.get('authz'), 'delete');
        },
        authorizeReplay: async () => {
          await authorizeExpense(c.get('authz'), 'delete');
        },
        execute: async (transaction) =>
          new ExpensesService(transaction).remove(
            expenseId,
            await authorizeExpense(c.get('authz'), 'delete'),
          ),
      });
      c.header('Idempotency-Replayed', String(result.replayed));
      return c.json({ data: result.data });
    },
  );

  return new Hono().route('/expenses', router);
});

/** The export's columns, in the order the file presents them. */
function toCsv(rows: readonly ExpenseRow[]): string {
  const header = [
    'Date',
    'Title',
    'Category',
    'Invoice number',
    'Vendor',
    'Amount (PHP)',
    'Notes',
    'Entered at',
  ];
  return csvDocument(
    header,
    rows.map((row) => [
      row.spentOn,
      row.title,
      row.category,
      row.invoiceNumber,
      row.vendor,
      row.amount,
      row.notes,
      row.createdAt,
    ]),
  );
}

/** The download's name, naming the span it covers so two exports never collide. */
function exportFilename(query: {
  readonly from?: string;
  readonly to?: string;
  readonly category?: string;
}): string {
  const parts = ['expenses'];
  if (query.from ?? query.to) {
    parts.push(`${query.from ?? 'start'}_to_${query.to ?? 'today'}`);
  }
  if (query.category) parts.push(query.category);
  return `${parts.join('-')}.csv`;
}
