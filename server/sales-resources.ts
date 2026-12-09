import { defineCompositeResource } from '@nocobase/authorization/core';
import {
  defineDatabasePermission,
  recordAccess,
} from '@nocobase/app-plugin-authorization/server';

/** The composite business object the Sales page and its endpoints check. */
export const SALES_RESOURCE = 'sales.records';

/** How the customer paid. */
export const SALES_PAYMENT_METHODS = [
  'cash',
  'gcash',
  'paymaya',
  'card',
  'bank',
] as const;
export type SalesPaymentMethod = (typeof SALES_PAYMENT_METHODS)[number];

export interface Sale {
  id: string;
  /** A calendar day, `YYYY-MM-DD`. */
  soldOn: string;
  /** The cart this sale came from. A sale always belongs to one cart. */
  cartId: string;
  paymentMethod: string;
  /** Gross takings for that day and channel, exact decimal text. */
  amount: string;
  reference: string | null;
  notes: string | null;
  createdById: string | null;
  createdAt: string;
  updatedAt: string;
}

const READ_FIELDS = [
  'id',
  'soldOn',
  'cartId',
  'paymentMethod',
  'amount',
  'reference',
  'notes',
  'createdById',
  'createdAt',
  'updatedAt',
] as const;
/** Input fields a write may set; the timestamps and the creator are written by the service. */
export const SALE_WRITE_FIELDS = READ_FIELDS;

/**
 * One collection permission per action, each including `read` so a granted write can read back the row it returns.
 * A builder refuses the same operation twice, hence one builder per action.
 */
function salePermission(operation: 'create' | 'update' | 'delete') {
  const permission = defineDatabasePermission((p) =>
    p.collection<Sale>('sales').read(READ_FIELDS),
  ).options(recordAccess.allRecords, recordAccess.recordsICreated);
  if (operation === 'delete') return permission.delete();
  return operation === 'create'
    ? permission.create(SALE_WRITE_FIELDS)
    : permission.update(SALE_WRITE_FIELDS);
}

const saleView = defineDatabasePermission((p) =>
  p.collection<Sale>('sales').read(READ_FIELDS),
).options(recordAccess.allRecords, recordAccess.recordsICreated);

/**
 * Revenue is a shared figure, like the expense book: every action offers the whole day book and the rows a person
 * entered themselves. Who may hold these actions at all is decided by the roles an administrator assigns.
 */
export const salesResource = defineCompositeResource(
  SALES_RESOURCE,
  (resource) =>
    resource
      .action('view', (action) =>
        action
          .title('View')
          .grant('sales', saleView.default(recordAccess.allRecords)),
      )
      .action('create', (action) =>
        action.title('Create').grant('sales', salePermission('create')),
      )
      .action('edit', (action) =>
        action.title('Edit').grant('sales', salePermission('update')),
      )
      .action('delete', (action) =>
        action.title('Delete').grant('sales', salePermission('delete')),
      )
      .usedOn('sales'),
);
