import { defineCompositeResource } from '@nocobase/authorization/core';
import {
  defineDatabasePermission,
  recordAccess,
} from '@nocobase/app-plugin-authorization/server';

/** The composite business object the Carts page and its endpoints check. */
export const CARTS_RESOURCE = 'carts.records';

export interface Cart {
  id: string;
  /** Short label the crew uses: "1", "A". */
  code: string;
  name: string;
  owner: string | null;
  driver: string | null;
  status: string;
  startedOn: string | null;
  notes: string | null;
  createdById: string | null;
  createdAt: string;
  updatedAt: string;
}

const READ_FIELDS = [
  'id',
  'code',
  'name',
  'owner',
  'driver',
  'status',
  'startedOn',
  'notes',
  'createdById',
  'createdAt',
  'updatedAt',
] as const;
const WRITE_FIELDS = READ_FIELDS;

/**
 * One collection permission per action, each including `read` so a granted write can read back the row it returns.
 * A builder refuses the same operation twice, hence one builder per action.
 */
function cartPermission(operation: 'create' | 'update' | 'delete') {
  const permission = defineDatabasePermission((p) =>
    p.collection<Cart>('carts').read(READ_FIELDS),
  ).options(recordAccess.allRecords, recordAccess.recordsICreated);
  if (operation === 'delete') return permission.delete();
  return operation === 'create'
    ? permission.create(WRITE_FIELDS)
    : permission.update(WRITE_FIELDS);
}

const cartView = defineDatabasePermission((p) =>
  p.collection<Cart>('carts').read(READ_FIELDS),
).options(recordAccess.allRecords, recordAccess.recordsICreated);

/**
 * Who owns and drives which cart is administrative information, but reading the list is part of recording a sale, so
 * the sales page needs View even for a person who cannot change anything. Which roles hold these actions is decided in
 * Roles and permissions.
 */
export const cartsResource = defineCompositeResource(
  CARTS_RESOURCE,
  (resource) =>
    resource
      .action('view', (action) =>
        action
          .title('View')
          .grant('carts', cartView.default(recordAccess.allRecords)),
      )
      .action('create', (action) =>
        action.title('Create').grant('carts', cartPermission('create')),
      )
      .action('edit', (action) =>
        action.title('Edit').grant('carts', cartPermission('update')),
      )
      .action('delete', (action) =>
        action.title('Delete').grant('carts', cartPermission('delete')),
      )
      .usedOn('carts'),
);
