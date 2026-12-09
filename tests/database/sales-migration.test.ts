import path from 'node:path';

import { describeMigration } from '@nocobase/app-testing/server';
import { expect } from 'vitest';

/** The sales table's schema and its one business constraint, checked against a real database. */
describeMigration('202612060001_create_sales', {
  sources: [
    {
      packageName: 'noco3-sales-test',
      directory: path.resolve(
        import.meta.dirname,
        '../../database/main/migrations',
      ),
    },
  ],
  up: async ({ expectCollection }) => {
    const sales = expectCollection('sales');
    await sales.toHaveField('soldOn', { type: 'date', nullable: false });
    await sales.toHaveField('channel', { type: 'string', nullable: false });
    await sales.toHaveField('amount', { type: 'decimal', nullable: false });
    await sales.toHaveIndex(['soldOn', 'channel'], {
      name: 'uq_sales_day_channel',
      unique: true,
    });
    expect((await sales.toExist()).primaryKey).toEqual(['id']);
  },
  down: async ({ expectCollection }) => {
    await expectCollection('sales').not.toExist();
  },
});
