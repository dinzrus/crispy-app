// @vitest-environment node
import { randomUUID } from 'node:crypto';

import {
  DEFAULT_ADMIN_CREDENTIALS,
  signIn,
} from '@nocobase/app-plugin-authentication/testing';
import { authorizationToken } from '@nocobase/app-plugin-authorization';
import { createAppTest } from '@nocobase/app-testing/server';
import { expect } from 'vitest';

import { createStandaloneServer } from '../../server/standalone.js';

const test = createAppTest({
  createServer: createStandaloneServer,
  config: {
    app: { publicOrigin: 'http://localhost' },
    auth: { secret: 'test-auth-secret-at-least-32-characters' },
  },
});

interface SaleBody {
  data: {
    id: string;
    soldOn: string;
    cartId: string;
    cartCode: string | null;
    paymentMethod: string;
    amount: string;
  };
}
interface CartBody {
  data: { id: string; code: string; name: string };
}
interface ListBody {
  data: {
    soldOn: string;
    cartId: string;
    cartCode: string | null;
    amount: string;
  }[];
  meta: { page: number; pageSize: number; total: number; amountTotal: string };
}
interface ProfitBody {
  data: {
    key: string;
    revenue: string;
    cost: string;
    net: string;
    margin: string | null;
  }[];
  meta: {
    total: {
      revenue: string;
      cost: string;
      net: string;
      margin: string | null;
    };
  };
}
interface ErrorBody {
  error: { status: string; reason: string };
}

const key = () => `${Date.now()}.${randomUUID()}`;
async function readJson<T>(response: Response): Promise<T> {
  return (await response.json()) as T;
}

const write = (
  body: unknown,
  method = 'POST',
  operationKey = key(),
): RequestInit => ({
  method,
  headers: {
    'content-type': 'application/json',
    origin: 'http://localhost',
    'Idempotency-Key': operationKey,
  },
  body: JSON.stringify(body),
});

const sale = (cartId: string, overrides: Record<string, unknown> = {}) => ({
  soldOn: '2026-12-01',
  cartId,
  paymentMethod: 'cash',
  amount: '1200.00',
  reference: null,
  notes: null,
  ...overrides,
});

/**
 * Two carts to attribute sales to; a sale always belongs to one. Codes carry a per-call suffix because every case in
 * this file shares one test application, and a code is unique per cart.
 */
async function twoCarts(admin: {
  fetch: (path: string, init?: RequestInit) => Promise<Response>;
}): Promise<{
  first: string;
  second: string;
  firstCode: string;
  secondCode: string;
}> {
  const suffix = String(Date.now() % 100000);
  const firstCode = `A${suffix}`;
  const secondCode = `B${suffix}`;
  const created = await Promise.all(
    [firstCode, secondCode].map(async (code) => {
      const response = await admin.fetch(
        '/carts',
        write({
          code,
          name: `Cart ${code}`,
          owner: null,
          driver: null,
          status: 'active',
          startedOn: '2026-12-01',
          notes: null,
        }),
      );
      expect(response.status).toBe(201);
      return (await readJson<CartBody>(response)).data.id;
    }),
  );
  return {
    first: created[0]!,
    second: created[1]!,
    firstCode,
    secondCode,
  };
}

test('records one row per day and cart, sums exactly, and refuses a duplicate day', async ({
  request,
  testApp,
}) => {
  expect((await request('/sales')).status).toBe(401);

  const admin = await signIn(testApp, DEFAULT_ADMIN_CREDENTIALS);
  const { first, second, firstCode, secondCode } = await twoCarts(admin);

  expect(
    (await admin.fetch('/sales', write(sale(first, { amount: '-5' })))).status,
  ).toBe(400);
  // A cart that does not exist cannot take a sale.
  expect(
    (await admin.fetch('/sales', write(sale('no-such-cart')))).status,
  ).toBe(400);

  const created = await admin.fetch(
    '/sales',
    write(sale(first, { amount: '1200.00' })),
  );
  expect(created.status).toBe(201);
  const body = await readJson<SaleBody>(created);
  expect(body.data).toMatchObject({
    soldOn: '2026-12-01',
    cartId: first,
    cartCode: firstCode,
    amount: '1200.00',
  });

  // The same day and cart again is a conflict, not a second revenue row.
  const duplicate = await admin.fetch(
    '/sales',
    write(sale(first, { amount: '50.00' })),
  );
  expect(duplicate.status).toBe(409);
  expect((await readJson<ErrorBody>(duplicate)).error.reason).toBe(
    'SALES_DAY_CART_TAKEN',
  );

  // A different cart on the same day is a separate row, which is the whole point of per-cart sales.
  expect(
    (await admin.fetch('/sales', write(sale(second, { amount: '300.50' }))))
      .status,
  ).toBe(201);

  const list = await admin.fetch('/sales?from=2026-12-01&to=2026-12-01');
  const page = await readJson<ListBody>(list);
  expect(page.meta).toEqual({
    page: 1,
    pageSize: 20,
    total: 2,
    amountTotal: '1500.50',
  });
  expect(page.data.map((row) => row.cartCode).sort()).toEqual(
    [firstCode, secondCode].sort(),
  );

  // Filtering by cart narrows the book to that cart alone.
  const oneCart = await readJson<ListBody>(
    await admin.fetch(`/sales?cartId=${first}&from=2026-12-01&to=2026-12-01`),
  );
  expect(oneCart.meta).toMatchObject({ total: 1, amountTotal: '1200.00' });

  // A single day is inclusive at both ends; a day with nothing returns nothing.
  const empty = await readJson<ListBody>(
    await admin.fetch('/sales?from=2026-11-01&to=2026-11-30'),
  );
  expect(empty.meta.total).toBe(0);

  // Export mirrors the list, with a BOM for Excel and the gross amount untouched.
  const csv = await (
    await admin.fetch('/sales/export?from=2026-12-01&to=2026-12-01')
  ).text();
  expect(csv).toContain('Date,Cart code,Cart name,Payment method,Amount (PHP)');
  expect(csv).toContain(
    `2026-12-01,${firstCode},Cart ${firstCode},cash,1200.00`,
  );
  expect(csv).toContain(
    `2026-12-01,${secondCode},Cart ${secondCode},cash,300.50`,
  );

  const updated = await admin.fetch(
    `/sales/${body.data.id}`,
    write(sale(first, { amount: '1300.00' }), 'PATCH'),
  );
  expect(updated.status).toBe(200);
  expect((await readJson<SaleBody>(updated)).data.amount).toBe('1300.00');

  const removed = await admin.fetch(`/sales/${body.data.id}`, {
    method: 'DELETE',
    headers: { origin: 'http://localhost', 'Idempotency-Key': key() },
  });
  expect(removed.status).toBe(200);
  expect((await admin.fetch(`/sales/${body.data.id}`)).status).toBe(404);
});

test('summarises each cart per day, largest cart leading its day', async ({
  testApp,
}) => {
  const admin = await signIn(testApp, DEFAULT_ADMIN_CREDENTIALS);
  const suffix = String(Date.now() % 100000);
  const ids: string[] = [];
  for (const code of [`S${suffix}`, `T${suffix}`]) {
    const created = await readJson<CartBody>(
      await admin.fetch(
        '/carts',
        write({
          code,
          name: `Cart ${code}`,
          owner: null,
          driver: 'Nita',
          status: 'active',
          startedOn: null,
          notes: null,
        }),
      ),
    );
    ids.push(created.data.id);
  }
  const [small, large] = ids as [string, string];

  // Same day, two carts, and a second day: the summary has to group by day *and* cart, not fold a day together.
  for (const body of [
    sale(large, { soldOn: '2026-12-25', amount: '1000.00' }),
    sale(small, { soldOn: '2026-12-25', amount: '250.75' }),
    sale(small, { soldOn: '2026-12-24', amount: '80.00' }),
  ]) {
    expect((await admin.fetch('/sales', write(body))).status).toBe(201);
  }

  const summary = await admin.fetch(
    '/sales/daily-by-cart?from=2026-12-24&to=2026-12-25',
  );
  expect(summary.status).toBe(200);
  const page = await readJson<{
    data: {
      soldOn: string;
      cartId: string;
      cartCode: string | null;
      amount: string;
      count: number;
    }[];
    meta: { total: number };
  }>(summary);
  expect(page.meta.total).toBe(3);
  expect(page.data).toMatchObject([
    { soldOn: '2026-12-25', cartId: large, amount: '1000.00', count: 1 },
    { soldOn: '2026-12-25', cartId: small, amount: '250.75', count: 1 },
    { soldOn: '2026-12-24', cartId: small, amount: '80.00', count: 1 },
  ]);

  // One cart's history on its own, and the narrow range excludes the other day.
  const oneCart = await readJson<{ data: { amount: string }[] }>(
    await admin.fetch(
      `/sales/daily-by-cart?cartId=${small}&from=2026-12-25&to=2026-12-25`,
    ),
  );
  expect(oneCart.data).toMatchObject([{ amount: '250.75' }]);

  const csv = await (
    await admin.fetch(
      '/sales/daily-by-cart/export?from=2026-12-24&to=2026-12-25',
    )
  ).text();
  expect(csv).toContain(
    'Date,Cart code,Cart name,Driver,Payments,Amount (PHP)',
  );
  expect(csv).toContain(`2026-12-25,T${suffix},Cart T${suffix},Nita,1,1000.00`);
  expect(csv).toContain(`2026-12-25,S${suffix},Cart S${suffix},Nita,1,250.75`);
});

test('the profit report needs both books and nets them exactly', async ({
  testApp,
}) => {
  const admin = await signIn(testApp, DEFAULT_ADMIN_CREDENTIALS);
  const { first } = await twoCarts(admin);

  // Revenue 5000.00 in November, cost 2000.00 → net 3000.00, margin 60.0%. November keeps this case independent of
  // the rows another case writes in December on the same shared test application.
  expect(
    (
      await admin.fetch(
        '/sales',
        write(sale(first, { soldOn: '2026-11-05', amount: '5000.00' })),
      )
    ).status,
  ).toBe(201);
  expect(
    (
      await admin.fetch(
        '/expenses',
        write({
          title: 'Supplies',
          category: 'supplies',
          amount: '2000.00',
          spentOn: '2026-11-06',
          vendor: null,
          invoiceNumber: null,
          notes: null,
        }),
      )
    ).status,
  ).toBe(201);

  const profit = await admin.fetch(
    '/reports/profit?from=2026-11-01&to=2026-11-30',
  );
  expect(profit.status).toBe(200);
  const body = await readJson<ProfitBody>(profit);
  const november = body.data.find((month) => month.key === '2026-11');
  expect(november).toMatchObject({
    revenue: '5000.00',
    cost: '2000.00',
    net: '3000.00',
    margin: '60.0',
  });
  expect(body.meta.total).toMatchObject({
    revenue: '5000.00',
    cost: '2000.00',
    net: '3000.00',
  });

  // A signed-in member holds neither grant, so both books and the report refuse them.
  const username = `nogr${Date.now()}`;
  expect(
    (
      await admin.fetch(
        '/users',
        write({
          name: 'No Grants',
          username,
          email: `${username}@example.test`,
          password: 'No-grants-test-123!',
          roleScopes: { app: ['member'] },
        }),
      )
    ).status,
  ).toBe(201);
  const member = await signIn(testApp, {
    email: `${username}@example.test`,
    password: 'No-grants-test-123!',
  });
  expect((await member.fetch('/sales')).status).toBe(403);
  expect((await member.fetch('/reports/profit')).status).toBe(403);
  expect(
    (
      await member.fetch(
        '/sales',
        write(sale('any-cart', { soldOn: '2026-12-09' })),
      )
    ).status,
  ).toBe(403);
});

test('revenue stays admin-only until an administrator grants it', async ({
  testApp,
  app,
}) => {
  const admin = await signIn(testApp, DEFAULT_ADMIN_CREDENTIALS);
  const { first } = await twoCarts(admin);
  const sets = app.container.resolve(authorizationToken).permissionSets;

  // A role with the sales page and View only: it can read the book and nothing else.
  await sets.create({
    key: 'sales-reader',
    grants: [
      {
        resource: { type: 'page', id: 'sales.records' },
        actions: [{ action: 'access' }],
      },
      {
        resource: { type: 'composite', id: 'sales.records' },
        actions: [
          {
            action: 'view',
            policy: { type: 'composite', scopes: { sales: 'allRecords' } },
          },
        ],
      },
    ],
  });
  const username = `reader${Date.now()}`;
  expect(
    (
      await admin.fetch(
        '/users',
        write({
          name: 'Revenue Reader',
          username,
          email: `${username}@example.test`,
          password: 'Reader-test-123!',
          roleScopes: { app: ['member', 'sales-reader'] },
        }),
      )
    ).status,
  ).toBe(201);
  const reader = await signIn(testApp, {
    email: `${username}@example.test`,
    password: 'Reader-test-123!',
  });

  expect((await reader.fetch('/sales')).status).toBe(200);
  // Writing needs an action the role was not given.
  expect(
    (await reader.fetch('/sales', write(sale(first, { soldOn: '2026-12-20' }))))
      .status,
  ).toBe(403);
  // The P&L also needs the expense book, which this role does not hold.
  expect((await reader.fetch('/reports/profit')).status).toBe(403);
});
