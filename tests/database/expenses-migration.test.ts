import path from 'node:path';

import { describeMigration } from '@nocobase/app-testing/server';
import { expect } from 'vitest';

/** The expense table's schema, checked against a real database rather than the builder's return value. */
describeMigration('202612030001_create_expenses', {
  sources: [
    {
      packageName: 'noco3-expenses-test',
      directory: path.resolve(
        import.meta.dirname,
        '../../database/main/migrations',
      ),
    },
  ],
  up: async ({ expectCollection }) => {
    const expenses = expectCollection('expenses');
    await expenses.toHaveField('title', { type: 'string', nullable: false });
    await expenses.toHaveField('amount', { type: 'decimal', nullable: false });
    await expenses.toHaveField('spentOn', { type: 'date', nullable: false });
    await expenses.toHaveField('vendor', { type: 'string', nullable: true });
    expect((await expenses.toExist()).primaryKey).toEqual(['id']);
  },
  down: async ({ expectCollection }) => {
    await expectCollection('expenses').not.toExist();
  },
});

// The invoice number arrives in a later migration; applying only the first one must not require it, and the second must
// add it without disturbing the rows an earlier installation already holds.
describeMigration('202612030002_add_expense_invoice_number', {
  sources: [
    {
      packageName: 'noco3-expenses-test',
      directory: path.resolve(
        import.meta.dirname,
        '../../database/main/migrations',
      ),
    },
  ],
  // A row written before this migration must survive it with the new field empty.
  before: async ({ connection }) => {
    await connection.repository('expenses').createOne({
      values: {
        id: 'migration-check',
        title: 'Pre-existing expense',
        category: 'supplies',
        amount: '10.00',
        spentOn: '2026-12-01',
        createdAt: '2026-12-01T00:00:00.000Z',
        updatedAt: '2026-12-01T00:00:00.000Z',
      } as never,
    });
  },
  up: async ({ expectCollection, connection }) => {
    await expectCollection('expenses').toHaveField('invoiceNumber', {
      type: 'string',
      nullable: true,
    });
    await expectCollection('expenses').toHaveIndex(['invoiceNumber'], {
      name: 'ix_expenses_invoice_number',
    });
    const existing = await connection
      .repository('expenses')
      .findOne({ filter: { id: 'migration-check' } });
    expect(existing).toMatchObject({ title: 'Pre-existing expense' });
    expect(Reflect.get(existing ?? {}, 'invoiceNumber')).toBeNull();
  },
  down: async ({ expectCollection }) => {
    await expectCollection('expenses').not.toHaveField('invoiceNumber');
  },
});
