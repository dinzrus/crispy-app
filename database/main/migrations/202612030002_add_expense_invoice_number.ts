import { defineMigration, type MigrationDefinition } from '@nocobase/db';

/**
 * The vendor's invoice or receipt number for an expense.
 *
 * Nullable: not every purchase hands over a document, such as a tricycle fare. Indexed because the book is looked up
 * by it; deliberately not unique, because two vendors can issue the same number and a global constraint would refuse a
 * legitimate second purchase.
 */
const migration: MigrationDefinition = defineMigration({
  name: '202612030002_add_expense_invoice_number',

  async up({ builder }) {
    await builder.alterCollection('expenses', (collection) => {
      collection.string('invoiceNumber', { length: 64 }).nullable();
      collection.index('invoiceNumber', {
        name: 'ix_expenses_invoice_number',
      });
    });
  },

  async down({ builder }) {
    // Dropping the column drops the index that covers it on every supported dialect, so naming the index here would
    // fail on the second step.
    await builder.alterCollection('expenses', (collection) => {
      collection.dropField('invoiceNumber');
    });
  },
});

export default migration;
