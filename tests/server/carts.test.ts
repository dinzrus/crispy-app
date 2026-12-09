// @vitest-environment node
import { randomUUID } from 'node:crypto';

import {
  DEFAULT_ADMIN_CREDENTIALS,
  signIn,
} from '@nocobase/app-plugin-authentication/testing';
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

interface CartBody {
  data: {
    id: string;
    code: string;
    name: string;
    owner: string | null;
    driver: string | null;
    status: string;
  };
}
interface ListBody {
  data: { code: string; name: string }[];
  meta: { total: number };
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

const cart = (overrides: Record<string, unknown> = {}) => ({
  code: `C${Date.now() % 100000}`,
  name: 'Cart 1',
  owner: 'Nena',
  driver: 'Rico',
  status: 'active',
  startedOn: '2026-12-01',
  notes: null,
  ...overrides,
});

test('adds a cart, changes its driver, and refuses a duplicate code', async ({
  request,
  testApp,
}) => {
  expect((await request('/carts')).status).toBe(401);

  const admin = await signIn(testApp, DEFAULT_ADMIN_CREDENTIALS);
  const code = `K${Date.now() % 100000}`;
  const created = await admin.fetch('/carts', write(cart({ code })));
  expect(created.status).toBe(201);
  const body = await readJson<CartBody>(created);
  expect(body.data).toMatchObject({
    code,
    name: 'Cart 1',
    owner: 'Nena',
    driver: 'Rico',
    status: 'active',
  });

  // The code identifies a cart, so a second one cannot reuse it.
  const duplicate = await admin.fetch('/carts', write(cart({ code })));
  expect(duplicate.status).toBe(409);
  expect((await readJson<ErrorBody>(duplicate)).error.reason).toBe(
    'CART_CODE_TAKEN',
  );

  // Editing is how a cart changes hands.
  const updated = await admin.fetch(
    `/carts/${body.data.id}`,
    write(cart({ code, driver: 'Mila', owner: 'Nena' }), 'PATCH'),
  );
  expect(updated.status).toBe(200);
  expect((await readJson<CartBody>(updated)).data.driver).toBe('Mila');

  // An empty name is refused before it reaches the database.
  expect(
    (await admin.fetch('/carts', write(cart({ code: `${code}x`, name: '' }))))
      .status,
  ).toBe(400);

  const list = await readJson<ListBody>(await admin.fetch(`/carts?q=${code}`));
  expect(list.meta.total).toBe(1);
  expect(list.data[0]?.code).toBe(code);

  const csv = await (await admin.fetch(`/carts/export?q=${code}`)).text();
  expect(csv).toContain('Code,Name,Owner,Driver,Status,Started,Notes');
  expect(csv).toContain(`${code},Cart 1,Nena,Mila,active,2026-12-01`);

  expect(
    (
      await admin.fetch(`/carts/${body.data.id}`, {
        method: 'DELETE',
        headers: { origin: 'http://localhost', 'Idempotency-Key': key() },
      })
    ).status,
  ).toBe(200);
  expect((await admin.fetch(`/carts/${body.data.id}`)).status).toBe(404);
});

test('a cart with sales is retired, not deleted', async ({ testApp }) => {
  const admin = await signIn(testApp, DEFAULT_ADMIN_CREDENTIALS);
  const code = `S${Date.now() % 100000}`;
  const created = await readJson<CartBody>(
    await admin.fetch('/carts', write(cart({ code }))),
  );

  expect(
    (
      await admin.fetch(
        '/sales',
        write({
          soldOn: '2026-12-21',
          cartId: created.data.id,
          paymentMethod: 'cash',
          amount: '400.00',
          reference: null,
          notes: null,
        }),
      )
    ).status,
  ).toBe(201);

  const blocked = await admin.fetch(`/carts/${created.data.id}`, {
    method: 'DELETE',
    headers: { origin: 'http://localhost', 'Idempotency-Key': key() },
  });
  expect(blocked.status).toBe(400);
  expect((await readJson<ErrorBody>(blocked)).error.reason).toBe(
    'CART_HAS_SALES',
  );

  // Retiring it keeps the sales readable and takes it out of the chooser a new sale offers.
  const retired = await admin.fetch(
    `/carts/${created.data.id}`,
    write(cart({ code, status: 'inactive' }), 'PATCH'),
  );
  expect(retired.status).toBe(200);
  const active = await readJson<ListBody>(
    await admin.fetch('/carts?status=active&pageSize=200'),
  );
  expect(active.data.some((row) => row.code === code)).toBe(false);
});
