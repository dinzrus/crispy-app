import { defineCompositeResource } from '@nocobase/authorization/core';
import {
  defineDatabasePermission,
  recordAccess,
} from '@nocobase/app-plugin-authorization/server';

/** The composite business object the Expenses page and its endpoints check. */
export const EXPENSES_RESOURCE = 'expenses.records';

export interface Expense {
  id: string;
  title: string;
  category: string;
  amount: string;
  spentOn: string;
  vendor: string | null;
  invoiceNumber: string | null;
  notes: string | null;
  createdById: string | null;
  createdAt: string;
  updatedAt: string;
}

const READ_FIELDS = [
  'id',
  'title',
  'category',
  'amount',
  'spentOn',
  'vendor',
  'invoiceNumber',
  'notes',
  'createdById',
  'createdAt',
  'updatedAt',
] as const;
/** Input fields a write may set; the timestamps and the creator are written by the service. */
const WRITE_FIELDS = [
  'id',
  'title',
  'category',
  'amount',
  'spentOn',
  'vendor',
  'invoiceNumber',
  'notes',
  'createdById',
  'createdAt',
  'updatedAt',
] as const;

/**
 * One collection permission per action. Each includes `read`, because a granted write still has to read the row it
 * returns and the rows its own scope allows; a builder refuses to declare the same operation twice, so the
 * operations are composed here rather than chained onto one shared builder.
 */
function expensePermission(operation: 'create' | 'update' | 'delete') {
  const permission = defineDatabasePermission((p) =>
    p.collection<Expense>('expenses').read(READ_FIELDS),
  ).options(recordAccess.allRecords, recordAccess.recordsICreated);
  if (operation === 'delete') return permission.delete();
  return operation === 'create'
    ? permission.create(WRITE_FIELDS)
    : permission.update(WRITE_FIELDS);
}

const viewPermission = defineDatabasePermission((p) =>
  p.collection<Expense>('expenses').read(READ_FIELDS),
).options(recordAccess.allRecords, recordAccess.recordsICreated);
const createPermission = expensePermission('create');
const editPermission = expensePermission('update');
const deletePermission = expensePermission('delete');

/**
 * The restaurant keeps one shared expense book, so every action offers the whole book and the rows a person entered
 * themselves. A grant that chooses no scope uses the whole book.
 */
export const expensesResource = defineCompositeResource(
  EXPENSES_RESOURCE,
  (resource) =>
    resource
      .action('view', (action) =>
        action
          .title('View')
          .grant('expenses', viewPermission.default(recordAccess.allRecords)),
      )
      .action('create', (action) =>
        action.title('Create').grant('expenses', createPermission),
      )
      .action('edit', (action) =>
        action.title('Edit').grant('expenses', editPermission),
      )
      .action('delete', (action) =>
        action.title('Delete').grant('expenses', deletePermission),
      )
      .usedOn('expenses'),
);
