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

import type { Cart } from '../cart-resources.js';

export const CART_STATUSES = ['active', 'inactive'] as const;
export type CartStatus = (typeof CART_STATUSES)[number];

export interface CartInput {
  code: string;
  name: string;
  owner: string | null;
  driver: string | null;
  status: CartStatus;
  startedOn: string | null;
  notes: string | null;
}

export interface CartListQuery {
  q?: string;
  status?: CartStatus;
  sort?: 'code' | 'name';
  order?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

/** The list's filters as a database predicate; shared with the picker that lists carts for a sale. */
export function buildCartFilter(
  query: Pick<CartListQuery, 'q' | 'status'>,
): ((f: FilterBuilder<Partial<Cart>>) => FilterNode) | undefined {
  if (!query.q && !query.status) return undefined;
  return (f) => {
    const nodes = [];
    if (query.q)
      nodes.push(
        f.or([
          f.string('code').includes(query.q, { mode: 'insensitive' }),
          f.string('name').includes(query.q, { mode: 'insensitive' }),
          f.string('owner').includes(query.q, { mode: 'insensitive' }),
          f.string('driver').includes(query.q, { mode: 'insensitive' }),
        ]),
      );
    if (query.status) nodes.push(f.string('status').eq(query.status));
    return f.and(nodes);
  };
}

/**
 * The carts the business runs. Carts change slowly (someone is handed a new cart, a driver leaves), so this service is
 * small: list, read, create, edit, and retire by setting `status` rather than deleting a cart that has sales history.
 */
export class CartsService {
  constructor(private readonly connection: DatabaseConnection) {}

  private repository(policy: RepositoryPolicy) {
    return this.connection.repository<Cart>('carts').withPolicy(policy);
  }

  async list(
    query: CartListQuery,
    policy: RepositoryPolicy,
  ): Promise<{
    data: Cart[];
    meta: { page: number; pageSize: number; total: number };
  }> {
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 100;
    const repository = this.repository(policy);
    const filter = buildCartFilter(query);
    const sortField = query.sort ?? 'code';
    const descending = query.order === 'desc';
    const [rows, total] = await Promise.all([
      repository.findMany({
        ...(filter ? { filter } : {}),
        sort: (sort) => [
          descending
            ? sort.field(sortField).desc()
            : sort.field(sortField).asc(),
          sort.field('id').asc(),
        ],
        limit: pageSize,
        offset: (page - 1) * pageSize,
      }),
      repository.count(filter ? { filter } : {}),
    ]);
    return { data: rows as Cart[], meta: { page, pageSize, total } };
  }

  async get(id: string, policy: RepositoryPolicy): Promise<Cart> {
    const record = await this.repository(policy).findOne({ filter: { id } });
    if (!record) throw cartNotFound();
    return record as Cart;
  }

  async create(
    input: CartInput,
    policy: RepositoryPolicy,
    userId: string,
  ): Promise<Cart> {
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
      return record as Cart;
    } catch (error) {
      throw cartConflict(error);
    }
  }

  async update(
    id: string,
    input: CartInput,
    policy: RepositoryPolicy,
  ): Promise<Cart> {
    try {
      const { record } = await this.repository(policy).updateOne({
        filter: { id },
        values: { ...input, updatedAt: new Date().toISOString() },
      });
      return record as Cart;
    } catch (error) {
      throw cartMissingOrConflict(error);
    }
  }

  /**
   * A cart with sales is retired, never deleted: its history is a record of what that unit sold. Deleting one that
   * never traded is allowed, because it is a typo rather than a business fact.
   */
  async remove(id: string, policy: RepositoryPolicy): Promise<{ id: string }> {
    const sales = await this.connection
      .repository('sales')
      .count({ filter: { cartId: id } });
    if (sales > 0)
      throw new ApiError({
        status: 'FAILED_PRECONDITION',
        reason: 'CART_HAS_SALES',
        domain: 'carts',
        message:
          'This cart has sales recorded against it. Set it inactive instead of deleting it.',
      });
    try {
      await this.repository(policy).deleteOne({ filter: { id } });
    } catch (error) {
      throw cartMissingOrConflict(error);
    }
    return { id };
  }
}

function cartConflict(error: unknown): unknown {
  return isUniqueConstraintViolation(error)
    ? new ApiError({
        status: 'ALREADY_EXISTS',
        reason: 'CART_CODE_TAKEN',
        domain: 'carts',
        message: 'Another cart already uses that code.',
        cause: error,
      })
    : error;
}

function cartMissingOrConflict(error: unknown): unknown {
  if (error instanceof RepositoryError && error.code === 'RECORD_NOT_FOUND')
    return cartNotFound();
  return cartConflict(error);
}

export function cartNotFound(): ApiError {
  return new ApiError({
    status: 'NOT_FOUND',
    reason: 'CART_NOT_FOUND',
    domain: 'carts',
    message: 'This cart no longer exists.',
  });
}
