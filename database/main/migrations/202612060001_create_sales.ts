import { defineMigration, type MigrationDefinition } from '@nocobase/db';

/**
 * Daily sales for the restaurant, summarised per day and channel: one row per service, not per item.
 *
 * `soldOn` is a wall-clock calendar day, matching `expenses.spentOn`, so a day's revenue and a day's cost compare
 * without a time zone in between. `amount` is gross takings in exact decimal text; tax and service charge, if they are
 * ever tracked, get their own columns rather than being netted out of this one. `cashOnHand`/`cashCounted` are what a
 * cashier expects and what was actually in the drawer at close, for the daily reconciliation.
 *
 * The unique key is `(soldOn, channel)`: two rows for the same day and channel would double-count revenue, and the
 * database is what enforces it rather than a check-then-insert in the route.
 */
const migration: MigrationDefinition = defineMigration({
  name: '202612060001_create_sales',

  async up({ builder }) {
    await builder.createCollection('sales', (collection) => {
      collection.string('id', { length: 36 }).notNull();
      collection.date('soldOn').notNull();
      // A string, not an enum: the unique key below needs a plain column, and V1 enum fields cannot be identity
      // fields. The allowed values are enforced by the route's validator and the constants in `sales-resources.ts`.
      collection.string('channel', { length: 32 }).notNull();
      collection.string('paymentMethod', { length: 32 }).notNull();
      collection.decimal('amount', { precision: 12, scale: 2 }).notNull();
      collection.string('reference', { length: 64 }).nullable();
      collection.text('notes').nullable();
      collection.string('createdById', { length: 64 }).nullable();
      collection.datetimeTz('createdAt').notNull();
      collection.datetimeTz('updatedAt').notNull();

      collection.primary('id', { name: 'pk_sales' });
      collection.unique(['soldOn', 'channel'], { name: 'uq_sales_day_channel' });
      collection.index('soldOn', { name: 'ix_sales_sold_on' });
      collection.index('channel', { name: 'ix_sales_channel' });
      collection.index('paymentMethod', { name: 'ix_sales_payment_method' });
    });
  },

  async down({ builder }) {
    await builder.dropCollection('sales');
  },
});

export default migration;
