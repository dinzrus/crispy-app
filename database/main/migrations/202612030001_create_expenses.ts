import { defineMigration, type MigrationDefinition } from '@nocobase/db';

/**
 * Expense records for the restaurant: one row per purchase or payment.
 *
 * `spentOn` is a wall-clock calendar day, so the month filter and monthly totals agree with what the receipt says
 * regardless of the server's time zone. `amount` is exact decimal text; it is never read through a JavaScript number.
 * `createdById` is the field the built-in "records I created" record access resolves against.
 */
const migration: MigrationDefinition = defineMigration({
  name: '202612030001_create_expenses',

  async up({ builder }) {
    await builder.createCollection('expenses', (collection) => {
      collection.string('id', { length: 36 }).notNull();
      collection.string('title', { length: 120 }).notNull();
      collection
        .enum('category', {
          values: [
            'ingredients',
            'supplies',
            'utilities',
            'rent',
            'payroll',
            'transport',
            'equipment',
            'marketing',
            'other',
          ],
        })
        .notNull();
      collection.decimal('amount', { precision: 12, scale: 2 }).notNull();
      collection.date('spentOn').notNull();
      collection.string('vendor', { length: 120 }).nullable();
      collection.text('notes').nullable();
      collection.string('createdById', { length: 64 }).nullable();
      collection.datetimeTz('createdAt').notNull();
      collection.datetimeTz('updatedAt').notNull();

      collection.primary('id', { name: 'pk_expenses' });
      collection.index('spentOn', { name: 'ix_expenses_spent_on' });
      collection.index('category', { name: 'ix_expenses_category' });
    });
  },

  async down({ builder }) {
    await builder.dropCollection('expenses');
  },
});

export default migration;
