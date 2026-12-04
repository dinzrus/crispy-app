import type { DatabaseConnection, RepositoryPolicy } from '@nocobase/db';

import type { Expense } from '../expenses-resources.js';
import {
  buildExpenseFilter,
  EXPENSE_CATEGORIES,
  toMoney,
  type ExpenseListQuery,
} from './expenses.js';

export const REPORT_KINDS = ['category', 'month', 'vendor'] as const;
export type ReportKind = (typeof REPORT_KINDS)[number];

export interface ReportQuery extends Pick<
  ExpenseListQuery,
  'q' | 'category' | 'from' | 'to'
> {
  report: ReportKind;
}

/** One group of expenses: a category, a calendar month (`YYYY-MM`) or a vendor. */
export interface ReportRow {
  /** The category slug, the month, or the vendor name; `null` when the expense has no vendor. */
  key: string | null;
  total: string;
  count: number;
}

export interface Report {
  rows: ReportRow[];
  totals: {
    total: string;
    count: number;
    average: string;
  };
}

const CATEGORY_ORDER = new Map<string, number>(
  EXPENSE_CATEGORIES.map((category, index) => [category, index]),
);

/**
 * Totals and trends over the expense book. Every query runs through a Repository bound to the caller's `expenses`
 * policy, so a report covers exactly the rows the same person may list — row scope included.
 */
export class ReportsService {
  constructor(private readonly connection: DatabaseConnection) {}

  async build(query: ReportQuery, policy: RepositoryPolicy): Promise<Report> {
    const repository = this.connection
      .repository<Expense>('expenses')
      .withPolicy(policy);
    const filter = buildExpenseFilter(query);

    const totals = await repository.aggregate({
      ...(filter ? { filter } : {}),
      aggregate: (aggregate) => ({
        total: aggregate.sum('amount'),
        count: aggregate.count(),
      }),
    });
    const total = toMoney(totals.total);
    const count = Number(totals.count ?? 0);

    let rows: ReportRow[];
    if (query.report === 'month') {
      // A month is not a column, so the database groups by day and the days are merged into months here. The sums
      // stay exact: each group's decimal text is added as integer cents, never as a JavaScript float.
      const days = await repository.groupBy({
        ...(filter ? { filter } : {}),
        by: ['spentOn'],
        aggregate: (aggregate) => ({
          total: aggregate.sum('amount'),
          count: aggregate.count(),
        }),
        sort: (sort) => sort.field('spentOn').asc(),
      });
      const months = new Map<string, { cents: bigint; count: number }>();
      for (const day of days) {
        const key = monthOf(day.spentOn);
        const current = months.get(key) ?? { cents: 0n, count: 0 };
        current.cents += centsOf(day.total);
        current.count += Number(day.count ?? 0);
        months.set(key, current);
      }
      rows = [...months]
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([key, value]) => ({
          key,
          total: moneyOf(value.cents),
          count: value.count,
        }));
    } else if (query.report === 'vendor') {
      const groups = await repository.groupBy({
        ...(filter ? { filter } : {}),
        by: ['vendor'],
        aggregate: (aggregate) => ({
          total: aggregate.sum('amount'),
          count: aggregate.count(),
        }),
      });
      rows = groups
        .map((group) => ({
          key: group.vendor ?? null,
          total: toMoney(group.total),
          count: Number(group.count ?? 0),
        }))
        .sort((left, right) => {
          const leftCents = centsOf(left.total);
          const rightCents = centsOf(right.total);
          if (leftCents !== rightCents) return leftCents < rightCents ? 1 : -1;
          // A row without a vendor is a real group, but names come first when totals tie.
          if (left.key === null || right.key === null)
            return left.key === null ? 1 : -1;
          return left.key.localeCompare(right.key);
        });
    } else {
      const groups = await repository.groupBy({
        ...(filter ? { filter } : {}),
        by: ['category'],
        aggregate: (aggregate) => ({
          total: aggregate.sum('amount'),
          count: aggregate.count(),
        }),
      });
      rows = groups
        .map((group) => ({
          key: group.category ?? null,
          total: toMoney(group.total),
          count: Number(group.count ?? 0),
        }))
        .sort(
          (left, right) => categoryRank(left.key) - categoryRank(right.key),
        );
    }

    return {
      rows,
      totals: {
        total,
        count,
        average: count ? toMoney((Number(total) / count).toFixed(2)) : '0.00',
      },
    };
  }
}

/** A `YYYY-MM` key from a stored day, whether the driver returns text or a `Date`. */
function monthOf(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 7);
  return String(value).slice(0, 7);
}

function categoryRank(key: string | null): number {
  return CATEGORY_ORDER.get(key ?? '') ?? EXPENSE_CATEGORIES.length;
}

/**
 * Decimal text as integer cents. SQLite may return `4300` or `4300.75`; both become the same exact amount, and no
 * intermediate floating-point addition can drift.
 */
function centsOf(value: string | number | null | undefined): bigint {
  const text = value === null || value === undefined ? '0' : String(value);
  const negative = text.startsWith('-');
  const digits = negative ? text.slice(1) : text;
  const [whole = '0', fraction = ''] = digits.split('.');
  const cents =
    BigInt(whole || '0') * 100n + BigInt(`${fraction}00`.slice(0, 2));
  return negative ? -cents : cents;
}

function moneyOf(cents: bigint): string {
  const negative = cents < 0n;
  const absolute = negative ? -cents : cents;
  const whole = absolute / 100n;
  const fraction = String(absolute % 100n).padStart(2, '0');
  return `${negative ? '-' : ''}${whole}.${fraction}`;
}
