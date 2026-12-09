import { ApiError } from '@nocobase/app-server/router';
import {
  isUniqueConstraintViolation,
  RepositoryError,
  type DatabaseConnection,
  type FilterBuilder,
  type FilterNode,
  type RepositoryPolicy,
} from '@nocobase/db';
import { randomUUID } from 'node:crypto';

import { centsOf, toMoney } from '../money.js';
import type { Cart } from '../cart-resources.js';
import type { Sale } from '../sales-resources.js';

export const SALES_PAYMENT_METHODS = [
  'cash',
  'gcash',
  'paymaya',
  'card',
  'bank',
] as const;
export type SalesPaymentMethod = (typeof SALES_PAYMENT_METHODS)[number];

export interface SaleInput {
  soldOn: string;
  cartId: string;
  paymentMethod: SalesPaymentMethod;
  amount: string;
  reference: string | null;
  notes: string | null;
}

export interface SaleListQuery {
  q?: string;
  cartId?: string;
  paymentMethod?: SalesPaymentMethod;
  /** Inclusive calendar-day bounds; either end may stand alone. */
  from?: string;
  to?: string;
  sort?: 'soldOn' | 'amount';
  order?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

/** A stored row with its amount stated as two decimal places. */
export function money(row: Sale): Sale {
  return { ...row, amount: toMoney(row.amount) };
}

/** One cart's takings for one day: the summary the business reviews each night. */
export interface DailyCartTotal {
  /** `YYYY-MM-DD`. */
  soldOn: string;
  cartId: string;
  cartCode: string | null;
  cartName: string | null;
  driver: string | null;
  /** Exact decimal text. */
  amount: string;
  /** How many payments made up this total, such as one cash row and one GCash row. */
  count: number;
}

/** A sale as the API returns it: the stored row, its money normalised, and the cart it belongs to. */
export interface SaleView extends Sale {
  cartCode: string | null;
  cartName: string | null;
}

/**
 * Attaches each row's cart in one query for the whole page, not one per row. `carts` is read without a policy: a
 * person allowed to see a sale may see which cart it came from, and the cart's name is not the sensitive part — who
 * drives it is.
 */
async function withCarts(
  connection: DatabaseConnection,
  rows: readonly Partial<Sale>[],
): Promise<SaleView[]> {
  if (rows.length === 0) return [];
  const ids = [
    ...new Set(rows.flatMap((row) => (row.cartId ? [row.cartId] : []))),
  ];
  if (ids.length === 0)
    return rows.map((row) => money(row as Sale)) as SaleView[];
  const carts = (await connection.repository<Cart>('carts').findMany({
    filter: (f) => f.or(ids.map((id) => f.string('id').eq(id))),
    select: (select) => select.fields('id', 'code', 'name'),
  })) as { id: string; code: string; name: string }[];
  const byId = new Map(carts.map((cart) => [cart.id, cart]));
  return rows.map((row) => ({
    ...money(row as Sale),
    cartCode: byId.get(row.cartId ?? '')?.code ?? null,
    cartName: byId.get(row.cartId ?? '')?.name ?? null,
  })) as SaleView[];
}

/**
 * The list's filters as a database predicate. Shared with the reports, so a sales report covers exactly the days the
 * list would show for the same query. Days are inclusive at both ends (`>=` / `<=`); a half-open range would drop the
 * last day and make a single-day filter return nothing.
 */
export function buildSalesFilter(
  query: Pick<SaleListQuery, 'q' | 'cartId' | 'paymentMethod' | 'from' | 'to'>,
): ((f: FilterBuilder<Partial<Sale>>) => FilterNode) | undefined {
  if (
    !query.q &&
    !query.cartId &&
    !query.paymentMethod &&
    !query.from &&
    !query.to
  )
    return undefined;
  return (f) => {
    const nodes = [];
    if (query.q)
      nodes.push(
        f.or([
          f.string('reference').includes(query.q, { mode: 'insensitive' }),
          f.string('notes').includes(query.q, { mode: 'insensitive' }),
        ]),
      );
    if (query.cartId) nodes.push(f.string('cartId').eq(query.cartId));
    if (query.paymentMethod)
      nodes.push(f.string('paymentMethod').eq(query.paymentMethod));
    if (query.from) nodes.push(f.date('soldOn').notBefore(query.from));
    if (query.to) nodes.push(f.date('soldOn').notAfter(query.to));
    return nodes.length ? f.and(nodes) : f.and([]);
  };
}

/**
 * Daily sales for one restaurant. Every read and write runs through a Repository bound to the policy the route
 * resolved, so row scope and field allowlists are enforced by the database, not by this class.
 */
export class SalesService {
  constructor(private readonly connection: DatabaseConnection) {}

  private repository(policy: RepositoryPolicy) {
    return this.connection.repository<Sale>('sales').withPolicy(policy);
  }

  async list(
    query: SaleListQuery,
    policy: RepositoryPolicy,
  ): Promise<{
    data: Sale[];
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
    const filter = buildSalesFilter(query);
    const sortField = query.sort ?? 'soldOn';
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
        // Exact decimal text: the database sums the takings, never a JavaScript number.
        aggregate: (aggregate) => ({ total: aggregate.sum('amount') }),
      }),
    ]);
    return {
      data: await withCarts(this.connection, rows),
      meta: {
        page,
        pageSize,
        total,
        amountTotal: toMoney(amount.total),
      },
    };
  }

  /**
   * Takings per cart per day, largest day first and largest cart within a day.
   *
   * Grouping happens in the database on `(soldOn, cartId)`, which is the same pair the unique key protects, so a total
   * can never double-count a row. Amounts are summed as decimal text there and added here as integer cents, never as a
   * float. A cart whose row was retired still names itself: its history is the point of retiring rather than deleting.
   */
  async dailyByCart(
    query: Pick<SaleListQuery, 'cartId' | 'from' | 'to'>,
    policy: RepositoryPolicy,
    limit = 5_000,
  ): Promise<{ rows: DailyCartTotal[]; capped: boolean }> {
    const filter = buildSalesFilter(query);
    const groups = await this.repository(policy).groupBy({
      ...(filter ? { filter } : {}),
      by: ['soldOn', 'cartId'],
      aggregate: (aggregate) => ({
        total: aggregate.sum('amount'),
        count: aggregate.count(),
      }),
      // Only columns can order a group; the total is ordered below, in cents, so the largest cart leads its day.
      sort: (sort) => [sort.field('soldOn').desc(), sort.field('cartId').asc()],
    });
    // `groupBy` types its keys as optional because a group can be sparse; these two columns are both NOT NULL, so a
    // row without them cannot exist. Dropping such a row would silently under-report the night's takings.
    const kept = groups.flatMap((group) =>
      group.soldOn && group.cartId
        ? [{ ...group, soldOn: group.soldOn, cartId: group.cartId }]
        : [],
    );
    const capped = kept.length > limit;
    const page = kept.slice(0, limit);
    const ids = [...new Set(page.map((group) => group.cartId))];
    const carts =
      ids.length === 0
        ? []
        : ((await this.connection.repository<Cart>('carts').findMany({
            filter: (f) => f.or(ids.map((id) => f.string('id').eq(id))),
            select: (select) => select.fields('id', 'code', 'name', 'driver'),
          })) as {
            id: string;
            code: string;
            name: string;
            driver: string | null;
          }[]);
    const byId = new Map(carts.map((cart) => [cart.id, cart]));
    const ordered = page
      .map((group) => {
        const cart = byId.get(group.cartId);
        return {
          soldOn: group.soldOn,
          cartId: group.cartId,
          cartCode: cart?.code ?? null,
          cartName: cart?.name ?? null,
          driver: cart?.driver ?? null,
          amount: toMoney(group.total),
          count: Number(group.count ?? 0),
        };
      })
      .sort((left, right) => {
        const byDay = right.soldOn.localeCompare(left.soldOn);
        if (byDay !== 0) return byDay;
        const leftCents = centsOf(left.amount);
        const rightCents = centsOf(right.amount);
        return rightCents > leftCents ? 1 : rightCents < leftCents ? -1 : 0;
      });
    return { rows: ordered, capped };
  }

  /** Every matching day, in the list's order, for a CSV export. */
  async listAll(
    query: SaleListQuery,
    policy: RepositoryPolicy,
    limit = 10_000,
  ): Promise<{ rows: SaleView[]; capped: boolean }> {
    const repository = this.repository(policy);
    const filter = buildSalesFilter(query);
    const sortField = query.sort ?? 'soldOn';
    const descending = query.order !== 'asc';
    const rows = (await repository.findMany({
      ...(filter ? { filter } : {}),
      sort: (sort) => [
        descending ? sort.field(sortField).desc() : sort.field(sortField).asc(),
        sort.field('id').desc(),
      ],
      limit: limit + 1,
    })) as Sale[];
    return {
      rows: await withCarts(this.connection, rows.slice(0, limit)),
      capped: rows.length > limit,
    };
  }

  async get(id: string, policy: RepositoryPolicy): Promise<SaleView> {
    const record = await this.repository(policy).findOne({ filter: { id } });
    if (!record) throw saleNotFound();
    return (await withCarts(this.connection, [record]))[0];
  }

  /**
   * A sale belongs to a cart that exists. Checked here rather than with a foreign key because the carts table arrives in
   * a later migration than sales, and because a retired cart still takes no *new* sale while keeping its history.
   */
  private async assertCart(cartId: string): Promise<void> {
    const cart = await this.connection
      .repository<Cart>('carts')
      .findOne({ filter: { id: cartId } });
    if (!cart)
      throw new ApiError({
        status: 'INVALID_ARGUMENT',
        reason: 'SALES_CART_NOT_FOUND',
        domain: 'sales',
        message: 'That cart does not exist. Pick the cart this sale came from.',
      });
  }

  async create(
    input: SaleInput,
    policy: RepositoryPolicy,
    userId: string,
  ): Promise<SaleView> {
    await this.assertCart(input.cartId);
    const now = new Date().toISOString();
    try {
      const { record } = await this.repository(policy).createOne({
        values: {
          id: randomUUID(),
          ...input,
          createdById: userId,
          createdAt: now,
          updatedAt: now,
        },
      });
      return (await withCarts(this.connection, [record]))[0];
    } catch (error) {
      throw conflict(error);
    }
  }

  async update(
    id: string,
    input: SaleInput,
    policy: RepositoryPolicy,
  ): Promise<SaleView> {
    await this.assertCart(input.cartId);
    try {
      const { record } = await this.repository(policy).updateOne({
        filter: { id },
        values: { ...input, updatedAt: new Date().toISOString() },
      });
      return (await withCarts(this.connection, [record]))[0];
    } catch (error) {
      throw missingOrConflict(error);
    }
  }

  async remove(id: string, policy: RepositoryPolicy): Promise<{ id: string }> {
    try {
      await this.repository(policy).deleteOne({ filter: { id } });
    } catch (error) {
      throw missingOrConflict(error);
    }
    return { id };
  }
}

/** A day and cart already recorded: the unique key refused a second row rather than double-counting revenue. */
function conflict(error: unknown): unknown {
  return isUniqueConstraintViolation(error)
    ? new ApiError({
        status: 'ALREADY_EXISTS',
        reason: 'SALES_DAY_CART_TAKEN',
        domain: 'sales',
        message:
          'That cart already has a sales row for this day; edit it instead.',
        cause: error,
      })
    : error;
}

function missingOrConflict(error: unknown): unknown {
  if (error instanceof RepositoryError && error.code === 'RECORD_NOT_FOUND')
    return saleNotFound();
  return conflict(error);
}

export function saleNotFound(): ApiError {
  return new ApiError({
    status: 'NOT_FOUND',
    reason: 'SALE_NOT_FOUND',
    domain: 'sales',
    message: 'This sales row no longer exists.',
  });
}
