import { ApiError } from '@nocobase/app-server/router';
import {
  RepositoryError,
  type DatabaseConnection,
  type FilterBuilder,
  type FilterNode,
  type RepositoryPolicy,
} from '@nocobase/db';
import { randomUUID } from 'node:crypto';

import type { Expense } from '../expenses-resources.js';

/** The most rows one export carries. A larger book is exported month by month instead. */
export const EXPORT_LIMIT = 10_000;

export const EXPENSE_CATEGORIES = [
  'ingredients',
  'supplies',
  'utilities',
  'rent',
  'payroll',
  'transport',
  'equipment',
  'marketing',
  'other',
] as const;
export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export interface ExpenseInput {
  title: string;
  category: ExpenseCategory;
  amount: string;
  spentOn: string;
  vendor: string | null;
  invoiceNumber: string | null;
  notes: string | null;
}

export interface ExpenseListQuery {
  q?: string;
  category?: ExpenseCategory;
  /** Inclusive calendar-day bounds; either end may stand alone. */
  from?: string;
  to?: string;
  sort?: 'spentOn' | 'amount' | 'title';
  order?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

/**
 * Decimal text with exactly two fraction digits. SQLite returns `4300` for a `4300.00` cell, and the book always shows
 * cents, so the API states the precision instead of leaving every client to pad it.
 */
export function toMoney(value: string | number | null | undefined): string {
  const text = value === null || value === undefined ? '0' : String(value);
  const negative = text.startsWith('-');
  const digits = negative ? text.slice(1) : text;
  const [whole = '0', fraction = ''] = digits.split('.');
  const cents = `${fraction}00`.slice(0, 2);
  return `${negative ? '-' : ''}${whole}.${cents}`;
}

/** A stored row with its amount stated as two decimal places. */
function money(row: Expense): Expense {
  return { ...row, amount: toMoney(row.amount) };
}

/**
 * The list's filters as a database predicate. Shared with the reports so a report covers exactly the expenses the
 * list would show for the same query.
 */
export function buildExpenseFilter(
  query: Pick<ExpenseListQuery, 'q' | 'category' | 'from' | 'to'>,
): ((f: FilterBuilder<Partial<Expense>>) => FilterNode) | undefined {
  if (!query.q && !query.category && !query.from && !query.to) return undefined;
  return (f) => {
    const nodes = [];
    if (query.q)
      nodes.push(
        f.or([
          f.string('title').includes(query.q, { mode: 'insensitive' }),
          f.string('vendor').includes(query.q, { mode: 'insensitive' }),
          f.string('invoiceNumber').includes(query.q, { mode: 'insensitive' }),
        ]),
      );
    if (query.category) nodes.push(f.string('category').eq(query.category));
    // Whole days are inclusive at both ends, so the bounds are `>=` and `<=`. `between` is deliberately not used:
    // it compiles to a half-open `>= from AND < to`, which would drop the last day of every range and make a
    // single-day filter return nothing.
    if (query.from) nodes.push(f.date('spentOn').notBefore(query.from));
    if (query.to) nodes.push(f.date('spentOn').notAfter(query.to));
    return nodes.length ? f.and(nodes) : f.and([]);
  };
}

/**
 * Expenses belong to one restaurant book. Every read and write here runs through a Repository bound to the policy the
 * route resolved, so row scope and the field allowlists are enforced by the database, not by this class.
 *
 * A policy-bound Repository types every field as optional, because a grant may allow only some of them. The
 * allowlists in `server/expenses-resources.ts` cover the whole row, so the reads below are complete records; the
 * narrowing is stated once, here, instead of at every call site.
 */
export class ExpensesService {
  constructor(private readonly connection: DatabaseConnection) {}

  private repository(policy: RepositoryPolicy) {
    return this.connection.repository<Expense>('expenses').withPolicy(policy);
  }

  private filter(
    query: ExpenseListQuery,
  ): ((f: FilterBuilder<Partial<Expense>>) => FilterNode) | undefined {
    return buildExpenseFilter(query);
  }

  async list(
    query: ExpenseListQuery,
    policy: RepositoryPolicy,
  ): Promise<{
    data: Expense[];
    meta: {
      page: number;
      pageSize: number;
      total: number;
      amountTotal: string;
    };
  }> {
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 20;
    const repository = this.repository(policy);
    const filter = this.filter(query);
    const sortField = query.sort ?? 'spentOn';
    const descending = query.order !== 'asc';
    const [rows, total, amount] = await Promise.all([
      repository.findMany({
        ...(filter ? { filter } : {}),
        sort: (sort) => [
          descending
            ? sort.field(sortField).desc()
            : sort.field(sortField).asc(),
          sort.field('id').desc(),
        ],
        limit: pageSize,
        offset: (page - 1) * pageSize,
      }),
      repository.count(filter ? { filter } : {}),
      repository.aggregate({
        ...(filter ? { filter } : {}),
        // Exact decimal text: the database sums the book, never a JavaScript number.
        aggregate: (aggregate) => ({ total: aggregate.sum('amount') }),
      }),
    ]);
    return {
      data: (rows as Expense[]).map(money),
      meta: {
        page,
        pageSize,
        total,
        amountTotal: toMoney(amount.total),
      },
    };
  }

  /**
   * Every matching row, in the list's order, for a CSV export. Bounded by `limit` so one request cannot pull an
   * unbounded book into memory; the caller says so when the cap is reached.
   */
  async listAll(
    query: ExpenseListQuery,
    policy: RepositoryPolicy,
    limit = EXPORT_LIMIT,
  ): Promise<{ rows: Expense[]; capped: boolean }> {
    const repository = this.repository(policy);
    const filter = this.filter(query);
    const sortField = query.sort ?? 'spentOn';
    const descending = query.order !== 'asc';
    const rows = (await repository.findMany({
      ...(filter ? { filter } : {}),
      sort: (sort) => [
        descending ? sort.field(sortField).desc() : sort.field(sortField).asc(),
        sort.field('id').desc(),
      ],
      limit: limit + 1,
    })) as Expense[];
    return {
      rows: rows.slice(0, limit).map(money),
      capped: rows.length > limit,
    };
  }

  async get(id: string, policy: RepositoryPolicy): Promise<Expense> {
    const record = await this.repository(policy).findOne({ filter: { id } });
    if (!record) throw expenseNotFound();
    return money(record as Expense);
  }

  async create(
    input: ExpenseInput,
    policy: RepositoryPolicy,
    userId: string,
  ): Promise<Expense> {
    const now = new Date().toISOString();
    const { record } = await this.repository(policy).createOne({
      values: {
        id: randomUUID(),
        ...input,
        createdById: userId,
        createdAt: now,
        updatedAt: now,
      },
    });
    return money(record as Expense);
  }

  async update(
    id: string,
    input: ExpenseInput,
    policy: RepositoryPolicy,
  ): Promise<Expense> {
    try {
      const { record } = await this.repository(policy).updateOne({
        filter: { id },
        values: { ...input, updatedAt: new Date().toISOString() },
      });
      return money(record as Expense);
    } catch (error) {
      throw missingRow(error);
    }
  }

  async remove(id: string, policy: RepositoryPolicy): Promise<{ id: string }> {
    try {
      await this.repository(policy).deleteOne({ filter: { id } });
    } catch (error) {
      throw missingRow(error);
    }
    return { id };
  }
}

/**
 * A row outside the caller's scope and a row that never existed answer the same 404, so the difference never tells a
 * caller which ids exist.
 */
function missingRow(error: unknown): unknown {
  return error instanceof RepositoryError && error.code === 'RECORD_NOT_FOUND'
    ? expenseNotFound()
    : error;
}

export function expenseNotFound(): ApiError {
  return new ApiError({
    status: 'NOT_FOUND',
    reason: 'EXPENSE_NOT_FOUND',
    domain: 'expenses',
    message: 'This expense no longer exists.',
  });
}
