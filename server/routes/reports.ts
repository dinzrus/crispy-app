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
  apiErrorResponses,
  apiValidator,
  defineApiRoutes,
  describeRoute,
  listResponse,
} from '@nocobase/app-server/router';
import { Hono } from 'hono';
import { z } from 'zod';

import { csvDocument } from '../csv.js';
import { centsOf } from '../money.js';
import { EXPENSES_RESOURCE } from '../expenses-resources.js';
import { SALES_RESOURCE } from '../sales-resources.js';
import { LedgerService } from '../providers/ledger.js';
import { EXPENSE_CATEGORIES } from '../providers/expenses.js';
import {
  REPORT_KINDS,
  ReportsService,
  type Report,
  type ReportQuery,
} from '../providers/reports.js';

const Day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/u);
const ReportQuerySchema = z.object({
  report: z.enum(REPORT_KINDS).default('category'),
  q: z.string().trim().max(120).optional(),
  category: z.enum(EXPENSE_CATEGORIES).optional(),
  from: Day.optional(),
  to: Day.optional(),
});
const ProfitMonth = z.object({
  key: z.string(),
  revenue: z.string(),
  cost: z.string(),
  net: z.string(),
  margin: z.string().nullable(),
  revenueCount: z.number().int(),
  costCount: z.number().int(),
});
const ProfitQuerySchema = z.object({
  q: z.string().trim().max(120).optional(),
  from: Day.optional(),
  to: Day.optional(),
});

const ReportRow = z.object({
  key: z.string().nullable(),
  total: z.string(),
  count: z.number().int(),
});
const ReportMeta = z.object({
  report: z.enum(REPORT_KINDS),
  from: Day.nullable(),
  to: Day.nullable(),
  total: z.string(),
  count: z.number().int(),
  average: z.string(),
});

const DENIED = 'Viewing expenses is not allowed.';
const SALES_DENIED =
  'Reading revenue requires the Sales View action as well as the Expenses View action.';

/** Authorize reading the book; return the `expenses` Repository policy it grants, or refuse. */
async function authorizeView(
  authz: AuthorizationContext,
): Promise<RepositoryPolicy> {
  const decision = await authz.authorize({
    resource: { type: 'composite', id: EXPENSES_RESOURCE },
    action: 'view',
  });
  const expensesPolicy = decision.conditions?.database?.expenses;
  if (decision.effect === 'deny' || !expensesPolicy)
    throw new ApiError({
      status: 'PERMISSION_DENIED',
      reason: 'EXPENSES_VIEW_DENIED',
      domain: 'expenses',
      message: DENIED,
    });
  return expensesPolicy;
}

/**
 * Authorize the profit-and-loss view, which reads both books. It needs both grants: costs and revenue are separate
 * jobs in this business, and a report that nets them is only for someone trusted with each.
 */
async function authorizeBoth(
  authz: AuthorizationContext,
): Promise<{ expenses: RepositoryPolicy; sales: RepositoryPolicy }> {
  const expenses = await authorizeView(authz);
  const decision = await authz.authorize({
    resource: { type: 'composite', id: SALES_RESOURCE },
    action: 'view',
  });
  const sales = decision.conditions?.database?.sales;
  if (decision.effect === 'deny' || !sales)
    throw new ApiError({
      status: 'PERMISSION_DENIED',
      reason: 'SALES_VIEW_DENIED',
      domain: 'sales',
      message: SALES_DENIED,
    });
  return { expenses, sales };
}

/**
 * The expense book's reports. Each route authenticates, authorizes the Expenses View action and binds the collection
 * policy that decision returned, so a report covers the rows its caller may list.
 */
export const reportsRoutes = defineApiRoutes((app: Application) => {
  const router = new Hono<AuthEnv & AuthorizationEnv>();
  router.onError(apiErrorHandler);
  if (!app.container.has(databaseManagerToken)) {
    router.all('*', describeRoute({ hide: true }), (c) =>
      apiErrorHandler(
        new ApiError({
          status: 'UNAVAILABLE',
          reason: 'DATABASE_UNAVAILABLE',
          domain: 'reports',
          message: 'The database is unavailable.',
        }),
        c,
      ),
    );
    return new Hono().route('/reports', router);
  }
  const connection = app.container.resolve(databaseManagerToken).connection();
  const service = new ReportsService(connection);
  const auth = app.container.resolve(authenticationToken);
  const authz = app.container.resolve(authorizationToken);

  router.use('*', auth.required(), authz.middleware());

  /**
   * Revenue against cost, month by month. Declared before `/summary` so the fixed path is matched first; it reads both
   * books, so it authorizes both.
   */
  router.get(
    '/profit',
    describeRoute({
      tags: ['Reports'],
      summary: 'Monthly revenue against cost',
      operationId: 'reportsProfit',
      description:
        'Requires both the Expenses View and the Sales View actions: the report nets costs against revenue. `from`/`to` bound both books inclusively.',
      responses: {
        200: listResponse(ProfitMonth),
        ...apiErrorResponses,
      },
    }),
    apiValidator('query', ProfitQuerySchema),
    async (c) => {
      const query = c.req.valid('query');
      const result = await new LedgerService(connection).profitAndLoss(
        query,
        await authorizeBoth(c.get('authz')),
      );
      return c.json({ data: result.months, meta: { total: result.totals } });
    },
  );

  router.get(
    '/summary',
    describeRoute({
      tags: ['Reports'],
      summary: 'Totals by category, month or vendor',
      operationId: 'reportsSummary',
      description:
        'Requires the Expenses View action and applies the same filters as the expense list. Groups are returned in a stable order: categories as the book lists them, months oldest first, vendors largest total first.',
      responses: {
        200: listResponse(ReportRow, ReportMeta),
        ...apiErrorResponses,
      },
    }),
    apiValidator('query', ReportQuerySchema),
    async (c) => {
      const query = c.req.valid('query');
      const report = await service.build(
        query,
        await authorizeView(c.get('authz')),
      );
      return c.json({
        data: report.rows,
        meta: {
          report: query.report,
          from: query.from ?? null,
          to: query.to ?? null,
          total: report.totals.total,
          count: report.totals.count,
          average: report.totals.average,
        },
      });
    },
  );

  /** The current report as a CSV download, with the same filters and groups the summary returns. */
  router.get(
    '/export',
    describeRoute({
      tags: ['Reports'],
      summary: 'Export a report as CSV',
      operationId: 'reportsExport',
      description:
        'Requires the Expenses View action and applies the same filters as the report summary. Returns `text/csv` with one row per group and a final total row.',
      responses: {
        200: {
          description: 'The report as CSV, one row per group and a total row.',
          content: { 'text/csv': { schema: { type: 'string' } } },
        },
        ...apiErrorResponses,
      },
    }),
    apiValidator('query', ReportQuerySchema),
    async (c) => {
      const query = c.req.valid('query');
      const report = await service.build(
        query,
        await authorizeView(c.get('authz')),
      );
      c.header('content-type', 'text/csv; charset=utf-8');
      c.header(
        'content-disposition',
        `attachment; filename="${reportFilename(query)}"`,
      );
      // Bytes, not text: Hono would add its own charset, and a BOM keeps Excel from mangling the pesos.
      return c.body(`\uFEFF${toCsv(query.report, report)}`, 200);
    },
  );

  return new Hono().route('/reports', router);
});

/** The report's columns, in the order the file presents them, ending with the total row. */
function toCsv(reportKind: ReportQuery['report'], report: Report): string {
  const label =
    reportKind === 'category'
      ? 'Category'
      : reportKind === 'month'
        ? 'Month'
        : 'Vendor';
  const rows = report.rows.map((row) => [
    reportKind === 'vendor' && row.key === null ? 'No vendor' : row.key,
    String(row.count),
    row.total,
    shareOf(row.total, report.totals.total),
  ]);
  rows.push([
    'Total',
    String(report.totals.count),
    report.totals.total,
    report.totals.total === '0.00' ? '0.0' : '100.0',
  ]);
  return csvDocument([label, 'Expenses', 'Total (PHP)', 'Share (%)'], rows);
}

/**
 * One decimal of the total, computed from exact cents with one deliberate rounding step. A zeroed book shares
 * nothing out rather than dividing by zero.
 */
function shareOf(total: string, whole: string): string {
  const denominator = centsOf(whole);
  if (denominator === 0n) return '0.0';
  // Tenths of a percent, rounded half up, in integer arithmetic.
  const tenths =
    (centsOf(total) * 1000n * 2n + denominator) / (denominator * 2n);
  const digits = tenths.toString().padStart(2, '0');
  return `${digits.slice(0, -1)}.${digits.slice(-1)}`;
}

/** The download's name, naming the report and the span it covers so two exports never collide. */
function reportFilename(query: {
  readonly report: ReportQuery['report'];
  readonly from?: string;
  readonly to?: string;
  readonly category?: string;
}): string {
  const parts = ['expenses-report', query.report];
  if (query.from ?? query.to)
    parts.push(`${query.from ?? 'start'}_to_${query.to ?? 'today'}`);
  if (query.category) parts.push(query.category);
  return `${parts.join('-')}.csv`;
}
