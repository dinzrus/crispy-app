import path from 'node:path';

import { describeMigration } from '@nocobase/app-testing/server';
import { expect } from 'vitest';

/**
 * The carts table, and the change that moved `sales` from a channel word to a cart reference. This migration arrives
 * after `202612060001_create_sales`, so it is checked on its own for the cart schema and the new key.
 */
describeMigration('202612070001_create_carts_and_attribute_sales', {
  sources: [
    {
      packageName: 'noco3-carts-test',
      directory: path.resolve(
        import.meta.dirname,
        '../../database/main/migrations',
      ),
    },
  ],
  up: async ({ expectCollection }) => {
    const carts = expectCollection('carts');
    await carts.toHaveField('code', { type: 'string', nullable: false });
    await carts.toHaveField('name', { type: 'string', nullable: false });
    await carts.toHaveField('owner', { type: 'string', nullable: true });
    await carts.toHaveField('driver', { type: 'string', nullable: true });
    await carts.toHaveField('status', { type: 'string', nullable: false });
    await carts.toHaveIndex(['code'], { name: 'uq_carts_code', unique: true });
    expect((await carts.toExist()).primaryKey).toEqual(['id']);

    const sales = expectCollection('sales');
    await sales.toHaveField('cartId', { type: 'string', nullable: false });
    await sales.not.toHaveField('channel');
    await sales.toHaveIndex(['soldOn', 'cartId'], {
      name: 'uq_sales_day_cart',
      unique: true,
    });
  },
  down: async ({ expectCollection }) => {
    await expectCollection('carts').not.toExist();
    const sales = expectCollection('sales');
    await sales.not.toHaveField('cartId');
    await sales.toHaveField('channel', { type: 'string', nullable: false });
  },
});
