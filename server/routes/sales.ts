import type { Application } from '@nocobase/app-server/application';
import {
  authenticationToken,
  type AuthEnv,
} from '@nocobase/app-plugin-authentication';
import {
  authorizationToken,
  type AuthorizationEnv,
} from '@nocobase/app-plugin-authorization/server';
import type { AuthorizationContext } from '@nocobase/authorization/core';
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
import { SALES_RESOURCE } from '../sales-resources.js';
import type { DailyCartTotal, SaleView } from '../providers/sales.js';
import { SALES_PAYMENT_METHODS, SalesService } from '../providers/sales.js';

const Sale = z.object({
  id: z.string(),
  soldOn: z.string(),
  cartId: z.string().min(1).max(64),
  cartCode: z.string().nullable(),
  cartName: z.string().nullable(),
  paymentMethod: z.enum(SALES_PAYMENT_METHODS),
  amount: z.string(),
  reference: z.string().nullable(),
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
const Params = z.object({ saleId: z.string().min(1).max(64) });
const Day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/u);
const ListQuery = z.object({
  q: z.string().trim().max(120).optional(),
  cartId: z.string().min(1).max(64).optional(),
  paymentMethod: z.enum(SALES_PAYMENT_METHODS).optional(),
  from: Day.optional(),
  to: Day.optional(),
  sort: z.enum(['soldOn', 'amount']).optional(),
  order: z.enum(['asc', 'desc']).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
const Input = z.strictObject({
  soldOn: Day,
  cartId: z.string().min(1).max(64),
  paymentMethod: z.enum(SALES_PAYMENT_METHODS),
  amount: z
    .string()
    .regex(
      /^\d{1,10}(\.\d{1,2})?$/u,
      'Amount must be a positive number with at most 2 decimals.',
    ),
  reference: z.string().trim().max(64).nullable(),
  notes: z.string().max(2000).nullable(),
});
const Header = z.object({ 'idempotency-key': z.string().min(1) });
const DailyCartTotalSchema = z.object({
  soldOn: z.string(),
  cartId: z.string(),
  cartCode: z.string().nullable(),
  cartName: z.string().nullable(),
  driver: z.string().nullable(),
  amount: z.string(),
  count: z.number().int(),
});
const SummaryQuery = z.object({
  cartId: z.string().min(1).max(64).optional(),
  from: Day.optional(),
  to: Day.optional(),
});

type SaleAction = 'view' | 'create' | 'edit' | 'delete';

const DENIED: Readonly<Record<SaleAction, string>> = {
  view: 'Viewing sales is not allowed.',
  create: 'Recording sales is not allowed.',
  edit: 'Editing sales is not allowed.',
  delete: 'Deleting sales is not allowed.',
};

/** Authorize one action; return the `sales` Repository policy it grants, or refuse. */
async function authorizeSale(
  authz: AuthorizationContext,
  action: SaleAction,
): Promise<RepositoryPolicy> {
  const decision = await authz.authorize({
    resource: { type: 'composite', id: SALES_RESOURCE },
    action,
  });
  const salesPolicy = decision.conditions?.database?.sales;
  if (decision.effect === 'deny' || !salesPolicy)
    throw new ApiError({
      status: 'PERMISSION_DENIED',
      reason: `SALES_${action.toUpperCase()}_DENIED`,
      domain: 'sales',
      message: DENIED[action],
    });
  return salesPolicy;
}

/**
 * The daily sales book. Every route authenticates, then authorizes one composite action and binds the collection
 * policy that decision returned; no route filters rows in JavaScript.
 */
export const salesRoutes = defineApiRoutes((app: Application) => {
  const router = new Hono<AuthEnv & AuthorizationEnv>();
  router.onError(apiErrorHandler);
  if (!app.container.has(databaseManagerToken)) {
    router.all('*', describeRoute({ hide: true }), (c) =>
      apiErrorHandler(
        new ApiError({
          status: 'UNAVAILABLE',
          reason: 'DATABASE_UNAVAILABLE',
          domain: 'sales',
          message: 'The database is unavailable.',
        }),
        c,
      ),
    );
    return new Hono().route('/sales', router);
  }
  const connection = app.container.resolve(databaseManagerToken).connection();
  const service = new SalesService(connection);
  const auth = app.container.resolve(authenticationToken);
  const authz = app.container.resolve(authorizationToken);

  router.use('*', auth.required(), authz.middleware());

  router.get(
    '/',
    describeRoute({
      tags: ['Sales'],
      summary: 'List daily sales',
      operationId: 'salesList',
      description:
        'Requires the Sales View action. Each row names its cart. Returns one page ordered by `sort`/`order` (default: most recent day first) and the exact decimal sum of every matching row.',
      responses: { 200: listResponse(Sale, ListMeta), ...apiErrorResponses },
    }),
    apiValidator('query', ListQuery),
    async (c) =>
      c.json(
        await service.list(
          c.req.valid('query'),
          await authorizeSale(c.get('authz'), 'view'),
        ),
      ),
  );

  router.get(
    '/export',
    describeRoute({
      tags: ['Sales'],
      summary: 'Export daily sales as CSV',
      operationId: 'salesExport',
      description:
        'Requires the Sales View action and applies the same filters as the list. Returns `text/csv` in the current order, at most 10,000 rows.',
      responses: {
        200: {
          description:
            'The matching sales rows as CSV, one row per day and channel.',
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
        await authorizeSale(c.get('authz'), 'view'),
      );
      c.header('content-type', 'text/csv; charset=utf-8');
      c.header(
        'content-disposition',
        `attachment; filename="${exportFilename(query)}"`,
      );
      c.header('x-export-truncated', String(capped));
      return c.body(`\uFEFF${toCsv(rows)}`, 200);
    },
  );

  /**
   * Takings per cart per day: what each cart brought in on each night it traded. Declared before `/:saleId` so the
   * fixed path is matched first.
   */
  router.get(
    '/daily-by-cart',
    describeRoute({
      tags: ['Sales'],
      summary: 'Takings per cart per day',
      operationId: 'salesDailyByCart',
      description:
        'Requires the Sales View action. One row per day and cart, newest day first and largest cart within a day, with exact decimal totals. `from`/`to` are inclusive.',
      responses: {
        200: listResponse(DailyCartTotalSchema),
        ...apiErrorResponses,
      },
    }),
    apiValidator('query', SummaryQuery),
    async (c) => {
      const query = c.req.valid('query');
      const { rows, capped } = await service.dailyByCart(
        query,
        await authorizeSale(c.get('authz'), 'view'),
      );
      c.header('x-export-truncated', String(capped));
      return c.json({ data: rows, meta: { total: rows.length } });
    },
  );

  router.get(
    '/daily-by-cart/export',
    describeRoute({
      tags: ['Sales'],
      summary: 'Export the per-cart daily summary as CSV',
      operationId: 'salesDailyByCartExport',
      description:
        'Requires the Sales View action. Returns `text/csv`, one row per day and cart, with the same filters as the summary.',
      responses: {
        200: {
          description: 'The per-cart daily summary as CSV.',
          content: { 'text/csv': { schema: { type: 'string' } } },
        },
        ...apiErrorResponses,
      },
    }),
    apiValidator('query', SummaryQuery),
    async (c) => {
      const query = c.req.valid('query');
      const { rows, capped } = await service.dailyByCart(
        query,
        await authorizeSale(c.get('authz'), 'view'),
      );
      c.header('content-type', 'text/csv; charset=utf-8');
      c.header(
        'content-disposition',
        'attachment; filename="sales-by-cart.csv"',
      );
      c.header('x-export-truncated', String(capped));
      return c.body(`\uFEFF${dailyCartCsv(rows)}`, 200);
    },
  );

  router.get(
    '/:saleId',
    describeRoute({
      tags: ['Sales'],
      summary: 'Read a sales row',
      operationId: 'salesGet',
      responses: {
        200: dataResponse(Sale),
        ...apiErrorResponses,
        404: apiErrorResponse(404),
      },
    }),
    apiValidator('param', Params),
    async (c) =>
      c.json({
        data: await service.get(
          c.req.valid('param').saleId,
          await authorizeSale(c.get('authz'), 'view'),
        ),
      }),
  );

  router.post(
    '/',
    describeRoute({
      tags: ['Sales'],
      summary: 'Record a day of sales',
      operationId: 'salesCreate',
      description:
        'Requires the Sales Create action and an Idempotency-Key. One row per day and channel: a duplicate answers 409 `SALES_DAY_CHANNEL_TAKEN`.',
      responses: {
        201: dataResponse(Sale),
        ...apiErrorResponses,
        409: apiErrorResponse(409),
      },
    }),
    apiValidator('header', Header),
    apiValidator('json', Input),
    async (c) => {
      const input = c.req.valid('json');
      const result = await executeIdempotentMutation({
        connection,
        key: c.req.valid('header')['idempotency-key'],
        principal: `${app.appName}:${c.get('auth')!.user.id}`,
        operation: 'sales/create',
        input,
        authorize: async () => {
          await authorizeSale(c.get('authz'), 'create');
        },
        authorizeReplay: async () => {
          await authorizeSale(c.get('authz'), 'create');
        },
        execute: async (transaction) =>
          new SalesService(transaction).create(
            input,
            await authorizeSale(c.get('authz'), 'create'),
            c.get('auth')!.user.id,
          ),
      });
      c.header('Idempotency-Replayed', String(result.replayed));
      return c.json({ data: result.data }, 201);
    },
  );

  router.patch(
    '/:saleId',
    describeRoute({
      tags: ['Sales'],
      summary: 'Edit a sales row',
      operationId: 'salesUpdate',
      description:
        'Requires the Sales Edit action and an Idempotency-Key. A missing or out-of-scope row answers 404; a day and channel another row already holds answers 409.',
      responses: {
        200: dataResponse(Sale),
        ...apiErrorResponses,
        404: apiErrorResponse(404),
        409: apiErrorResponse(409),
      },
    }),
    apiValidator('param', Params),
    apiValidator('header', Header),
    apiValidator('json', Input),
    async (c) => {
      const { saleId } = c.req.valid('param');
      const input = c.req.valid('json');
      const result = await executeIdempotentMutation({
        connection,
        key: c.req.valid('header')['idempotency-key'],
        principal: `${app.appName}:${c.get('auth')!.user.id}`,
        operation: `sales/${saleId}/update`,
        input,
        authorize: async () => {
          await authorizeSale(c.get('authz'), 'edit');
        },
        authorizeReplay: async () => {
          await authorizeSale(c.get('authz'), 'edit');
        },
        execute: async (transaction) =>
          new SalesService(transaction).update(
            saleId,
            input,
            await authorizeSale(c.get('authz'), 'edit'),
          ),
      });
      c.header('Idempotency-Replayed', String(result.replayed));
      return c.json({ data: result.data });
    },
  );

  router.delete(
    '/:saleId',
    describeRoute({
      tags: ['Sales'],
      summary: 'Delete a sales row',
      operationId: 'salesDelete',
      description:
        'Requires the Sales Delete action and an Idempotency-Key. Repeating the key after a lost response replays the original result.',
      responses: {
        200: dataResponse(z.object({ id: z.string() })),
        ...apiErrorResponses,
        404: apiErrorResponse(404),
      },
    }),
    apiValidator('param', Params),
    apiValidator('header', Header),
    async (c) => {
      const { saleId } = c.req.valid('param');
      const result = await executeIdempotentMutation({
        connection,
        key: c.req.valid('header')['idempotency-key'],
        principal: `${app.appName}:${c.get('auth')!.user.id}`,
        operation: `sales/${saleId}/delete`,
        input: { id: saleId },
        authorize: async () => {
          await authorizeSale(c.get('authz'), 'delete');
        },
        authorizeReplay: async () => {
          await authorizeSale(c.get('authz'), 'delete');
        },
        execute: async (transaction) =>
          new SalesService(transaction).remove(
            saleId,
            await authorizeSale(c.get('authz'), 'delete'),
          ),
      });
      c.header('Idempotency-Replayed', String(result.replayed));
      return c.json({ data: result.data });
    },
  );

  return new Hono().route('/sales', router);
});

/** The per-cart summary as CSV: one line per day and cart. */
function dailyCartCsv(rows: readonly DailyCartTotal[]): string {
  return csvDocument(
    ['Date', 'Cart code', 'Cart name', 'Driver', 'Payments', 'Amount (PHP)'],
    rows.map((row) => [
      row.soldOn,
      row.cartCode,
      row.cartName,
      row.driver,
      String(row.count),
      row.amount,
    ]),
  );
}

/** The export's columns, in the order the file presents them. */
function toCsv(rows: readonly SaleView[]): string {
  return csvDocument(
    [
      'Date',
      'Cart code',
      'Cart name',
      'Payment method',
      'Amount (PHP)',
      'Reference',
      'Notes',
    ],
    rows.map((row) => [
      row.soldOn,
      row.cartCode,
      row.cartName,
      row.paymentMethod,
      row.amount,
      row.reference,
      row.notes,
    ]),
  );
}

/** The download's name, naming the span it covers so two exports never collide. */
function exportFilename(query: {
  readonly from?: string;
  readonly to?: string;
  readonly cartId?: string;
}): string {
  const parts = ['sales'];
  if (query.from ?? query.to) {
    parts.push(`${query.from ?? 'start'}_to_${query.to ?? 'today'}`);
  }
  return `${parts.join('-')}.csv`;
}
