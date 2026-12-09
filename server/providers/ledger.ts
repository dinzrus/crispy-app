import type {
  DatabaseConnection,
  FilterBuilder,
  FilterNode,
  RepositoryPolicy,
} from '@nocobase/db';

import { centsOf, moneyOf } from '../money.js';
import type { Expense } from '../expenses-resources.js';
import type { SaleListQuery } from './sales.js';
import type { Sale } from '../sales-resources.js';

/** Which book a report reads. `both` answers a profit-and-loss series instead of a grouped breakdown. */
export const REPORT_BOOKS = ['expenses', 'sales', 'both'] as const;
export type ReportBook = (typeof REPORT_BOOKS)[number];

/** One month of the profit-and-loss series, everything exact decimal text. */
export interface ProfitMonth {
  /** `YYYY-MM`. */
  key: string;
  /** Gross takings. */
  revenue: string;
  /** Purchases and running costs. */
  cost: string;
  /** `revenue − cost`; negative when the month lost money. */
  net: string;
  /** `net / revenue` as a percentage with one decimal; `null` when the month had no revenue. */
  margin: string | null;
  revenueCount: number;
  costCount: number;
}

export interface ProfitAndLoss {
  months: ProfitMonth[];
  totals: ProfitMonth;
}

/** The filters a P&L accepts: one date range, applied to both books. */
export interface ProfitQuery {
  from?: string;
  to?: string;
}

/**
 * Monthly revenue against cost, month by month.
 *
 * Each book is read with its own Repository policy, so a person who may see revenue but not costs gets an answer
 * only if they hold both grants; the route decides that before calling here. Sums are exact: the database returns
 * decimal text per day, and days are added as integer cents.
 */
export class LedgerService {
  constructor(private readonly connection: DatabaseConnection) {}

  async profitAndLoss(
    query: ProfitQuery,
    policies: {
      readonly expenses: RepositoryPolicy;
      readonly sales: RepositoryPolicy;
    },
  ): Promise<ProfitAndLoss> {
    const expenseDays = await this.connection
      .repository<Expense>('expenses')
      .withPolicy(policies.expenses)
      .groupBy({
        ...(query.from || query.to
          ? { filter: this.dayFilter<Expense>('spentOn', query) }
          : {}),
        by: ['spentOn'],
        aggregate: (aggregate) => ({
          total: aggregate.sum('amount'),
          count: aggregate.count(),
        }),
      });
    const saleDays = await this.connection
      .repository<Sale>('sales')
      .withPolicy(policies.sales)
      .groupBy({
        ...(query.from || query.to
          ? { filter: this.dayFilter<Sale>('soldOn', query) }
          : {}),
        by: ['soldOn'],
        aggregate: (aggregate) => ({
          total: aggregate.sum('amount'),
          count: aggregate.count(),
        }),
      });

    const months = new Map<
      string,
      { cents: bigint; count: number; costCents: bigint; costCount: number }
    >();
    const bucket = (key: string) => {
      let row = months.get(key);
      if (!row) {
        row = { cents: 0n, count: 0, costCents: 0n, costCount: 0 };
        months.set(key, row);
      }
      return row;
    };
    for (const day of saleDays) {
      const row = bucket(monthOf(day.soldOn));
      row.cents += centsOf(day.total);
      row.count += Number(day.count ?? 0);
    }
    for (const day of expenseDays) {
      const row = bucket(monthOf(day.spentOn));
      row.costCents += centsOf(day.total);
      row.costCount += Number(day.count ?? 0);
    }

    const series = [...months]
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([key, value]) => toProfitMonth(key, value));
    return { months: series, totals: sumMonths(series) };
  }

  /**
   * An inclusive day range as a predicate; the same rule the lists use. Built here rather than shared because each
   * book names its own day column.
   */
  private dayFilter<T extends { spentOn: string } | { soldOn: string }>(
    field: 'spentOn' | 'soldOn',
    query: ProfitQuery,
  ): (f: FilterBuilder<Partial<T>>) => FilterNode {
    return (f) => {
      const nodes = [];
      if (query.from) nodes.push(f.date(field).notBefore(query.from));
      if (query.to) nodes.push(f.date(field).notAfter(query.to));
      return f.and(nodes);
    };
  }
}

function toProfitMonth(
  key: string,
  value: { cents: bigint; count: number; costCents: bigint; costCount: number },
): ProfitMonth {
  const net = value.cents - value.costCents;
  return {
    key,
    revenue: moneyOf(value.cents),
    cost: moneyOf(value.costCents),
    net: moneyOf(net),
    margin: value.cents === 0n ? null : shareTenths(net, value.cents),
    revenueCount: value.count,
    costCount: value.costCount,
  };
}

/** The series' own total: sums of exact cents, then one margin for the whole span. */
function sumMonths(months: readonly ProfitMonth[]): ProfitMonth {
  const revenue = months.reduce(
    (sum, month) => sum + centsOf(month.revenue),
    0n,
  );
  const cost = months.reduce((sum, month) => sum + centsOf(month.cost), 0n);
  const net = revenue - cost;
  return {
    key: 'total',
    revenue: moneyOf(revenue),
    cost: moneyOf(cost),
    net: moneyOf(net),
    margin: revenue === 0n ? null : shareTenths(net, revenue),
    revenueCount: months.reduce((sum, month) => sum + month.revenueCount, 0),
    costCount: months.reduce((sum, month) => sum + month.costCount, 0),
  };
}

/** A signed percentage with one decimal, from exact cents. */
function shareTenths(part: bigint, whole: bigint): string {
  if (whole === 0n) return '0.0';
  const negative = part < 0n !== whole < 0n;
  const numerator = (negative ? -part : part) * 1000n;
  const denominator = negative ? -whole : whole;
  const tenths = (numerator * 2n + denominator) / (denominator * 2n);
  const digits = tenths.toString().padStart(2, '0');
  return `${negative ? '-' : ''}${digits.slice(0, -1)}.${digits.slice(-1)}`;
}

/** A `YYYY-MM` key from a stored day, whether the driver returns text or a `Date`. */
export function monthOf(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 7);
  return String(value).slice(0, 7);
}

export type { SaleListQuery };
