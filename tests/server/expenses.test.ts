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

interface ExpenseBody {
  data: {
    id: string;
    title: string;
    amount: string;
    invoiceNumber: string | null;
    createdById: string | null;
  };
}
interface ListBody {
  data: { title: string }[];
  meta: { page: number; pageSize: number; total: number; amountTotal: string };
}
interface ErrorBody {
  error: { status: string; reason: string };
}

const key = () => `${Date.now()}.${randomUUID()}`;
/** The server's own JSON, typed at the boundary once so assertions read plain fields. */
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
const expense = (overrides: Record<string, unknown> = {}) => ({
  title: 'Pork belly',
  category: 'ingredients',
  amount: '1250.50',
  spentOn: '2026-12-01',
  vendor: 'Balbacua Market',
  invoiceNumber: 'INV-2026-0042',
  notes: null,
  ...overrides,
});

test('stores expenses, totals them exactly and scopes every request to the granted actions', async ({
  testApp,
  app,
  request,
}) => {
  expect((await request('/expenses')).status).toBe(401);
  expect((await request('/expenses', write(expense()))).status).toBe(401);

  const admin = await signIn(testApp, DEFAULT_ADMIN_CREDENTIALS);
  expect((await admin.fetch('/expenses?pageSize=1')).status).toBe(200);
  expect(
    (await admin.fetch('/expenses', write(expense({ title: '' })))).status,
  ).toBe(400);
  expect(
    (await admin.fetch('/expenses', write(expense({ amount: '-4' })))).status,
  ).toBe(400);
  expect(
    (await admin.fetch('/expenses', write(expense({ spentOn: '01/12/2026' }))))
      .status,
  ).toBe(400);

  const operation = key();
  const created = await admin.fetch(
    '/expenses',
    write(expense({ amount: '4250.75' }), 'POST', operation),
  );
  expect(created.status).toBe(201);
  const body = await readJson<ExpenseBody>(created);
  expect(body.data).toMatchObject({
    title: 'Pork belly',
    amount: '4250.75',
    invoiceNumber: 'INV-2026-0042',
  });
  expect(body.data.createdById).toBeTruthy();
  // Replaying the same key returns the same record rather than adding a second one.
  const replay = await admin.fetch(
    '/expenses',
    write(expense({ amount: '4250.75' }), 'POST', operation),
  );
  expect(replay.status).toBe(201);
  expect(replay.headers.get('Idempotency-Replayed')).toBe('true');
  const current = await readJson<ExpenseBody>(
    await admin.fetch(`/expenses/${body.data.id}`),
  );
  expect(await readJson<ExpenseBody>(replay)).toEqual(current);

  await admin.fetch(
    '/expenses',
    write(
      expense({
        title: 'LPG',
        category: 'utilities',
        amount: '890.50',
        vendor: 'Petron',
        invoiceNumber: 'PTN-7781',
      }),
    ),
  );
  // An expense without a document stores null rather than an empty string.
  const noInvoice = await admin.fetch(
    '/expenses',
    write(
      expense({
        title: 'Tricycle fare',
        category: 'transport',
        amount: '120.50',
        invoiceNumber: null,
      }),
    ),
  );
  expect(noInvoice.status).toBe(201);
  expect(
    (await readJson<ExpenseBody>(noInvoice)).data.invoiceNumber,
  ).toBeNull();

  // Exact decimal text, summed by the database.
  const list = await admin.fetch('/expenses?from=2026-12-01&to=2026-12-31');
  expect(list.status).toBe(200);
  const page = await readJson<ListBody>(list);
  expect(page.meta).toEqual({
    page: 1,
    pageSize: 20,
    total: 3,
    amountTotal: '5261.75',
  });

  // Filters compose; a category that matches nothing returns a zeroed page, not a denial.
  const filtered = await readJson<ListBody>(
    await admin.fetch('/expenses?category=equipment'),
  );
  expect(filtered.meta).toEqual({
    page: 1,
    pageSize: 20,
    total: 0,
    amountTotal: '0.00',
  });
  // A single day is inclusive at both ends: every fixture row was dated the 1st, and all of them come back.
  const singleDay = await readJson<ListBody>(
    await admin.fetch('/expenses?from=2026-12-01&to=2026-12-01'),
  );
  expect(singleDay.data.map((row) => row.title).sort()).toEqual([
    'LPG',
    'Pork belly',
    'Tricycle fare',
  ]);
  // Open bounds keep the other end open rather than inventing one: every fixture row is dated the 1st, so "since the
  // 1st" matches all of them and "until the 30th of November" matches none.
  const since = await readJson<ListBody>(
    await admin.fetch('/expenses?from=2026-12-01'),
  );
  expect(since.meta.total).toBe(3);
  const until = await readJson<ListBody>(
    await admin.fetch('/expenses?to=2026-11-30'),
  );
  expect(until.meta.total).toBe(0);
  expect((await admin.fetch('/expenses?from=2026-13-01')).status).toBe(400);

  // The invoice number is searchable: it is how a receipt is found again.
  const byInvoice = await readJson<ListBody>(
    await admin.fetch('/expenses?q=INV-2026-0042'),
  );
  expect(byInvoice.data.map((row) => row.title)).toEqual(['Pork belly']);

  // Search runs across title and vendor, and only the vendor matches "petron".
  const searched = await readJson<ListBody>(
    await admin.fetch('/expenses?q=petron'),
  );
  expect(searched.data.map((row) => row.title)).toEqual(['LPG']);

  // Export: a CSV download honouring the same filters, with the exact amounts and a BOM Excel reads.
  const exported = await admin.fetch(
    '/expenses/export?from=2026-12-01&to=2026-12-01&category=ingredients',
  );
  expect(exported.status).toBe(200);
  expect(exported.headers.get('content-type')).toContain('text/csv');
  expect(exported.headers.get('content-disposition')).toContain(
    'filename="expenses-2026-12-01_to_2026-12-01-ingredients.csv"',
  );
  expect(exported.headers.get('x-export-truncated')).toBe('false');
  const csv = await exported.text();
  // The header names the amount's currency. (The BOM Excel needs is dropped when the body is decoded as text, so it
  // is not what this asserts.)
  expect(csv).toContain(
    'Date,Title,Category,Invoice number,Vendor,Amount (PHP)',
  );
  expect(csv.trim().split('\r\n')).toHaveLength(2);
  expect(csv).toContain('Pork belly');
  expect(csv).toContain(
    'Pork belly,ingredients,INV-2026-0042,Balbacua Market,4250.75',
  );
  // A field with a comma, a quote or a line break is quoted the way a spreadsheet expects.
  const tricky = await admin.fetch(
    '/expenses',
    write(
      expense({
        title: 'Cooking, "family" size',
        vendor: 'A, B & C',
        invoiceNumber: 'Q"1',
      }),
    ),
  );
  expect(tricky.status).toBe(201);
  const quoted = await (await admin.fetch('/expenses/export?q=family')).text();
  expect(quoted).toContain('"Cooking, ""family"" size"');
  expect(quoted).toContain('"A, B & C"');
  expect(quoted).toContain('"Q""1"');
  expect((await request('/expenses/export')).status).toBe(401);

  const updated = await admin.fetch(
    `/expenses/${body.data.id}`,
    write(expense({ amount: '4300.00' }), 'PATCH'),
  );
  expect(updated.status).toBe(200);
  const updatedBody = await readJson<ExpenseBody>(updated);
  expect(updatedBody.data.amount).toBe('4300.00');

  const removed = await admin.fetch(`/expenses/${body.data.id}`, {
    method: 'DELETE',
    headers: {
      origin: 'http://localhost',
      'Idempotency-Key': key(),
    },
  });
  expect(removed.status).toBe(200);
  expect((await admin.fetch(`/expenses/${body.data.id}`)).status).toBe(404);
  // A delete of something that no longer exists is not a success.
  const repeated = await admin.fetch(`/expenses/${body.data.id}`, {
    method: 'DELETE',
    headers: {
      origin: 'http://localhost',
      'Idempotency-Key': key(),
    },
  });
  expect(repeated.status).toBe(404);
  const repeatedBody = await readJson<ErrorBody>(repeated);
  expect(repeatedBody.error).toMatchObject({
    status: 'NOT_FOUND',
    reason: 'EXPENSE_NOT_FOUND',
  });

  // A signed-in member holds no expense grant: the page and every endpoint refuse them.
  const member = {
    email: 'expense-member@example.test',
    password: 'test-member-password',
    name: 'Member',
  };
  expect(
    (
      await request('/auth/sign-up/email', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          origin: 'http://localhost',
        },
        body: JSON.stringify(member),
      })
    ).status,
  ).toBe(200);
  const denied = await signIn(testApp, member);
  expect((await denied.fetch('/expenses')).status).toBe(403);
  expect((await denied.fetch('/expenses', write(expense()))).status).toBe(403);
  void app;
});

test('a role granted the book sees it and can write within its scope', async ({
  testApp,
  app,
}) => {
  const admin = await signIn(testApp, DEFAULT_ADMIN_CREDENTIALS);
  const sets = app.container.resolve(authorizationToken).permissionSets;
  await sets.create({
    key: 'expense-clerk',
    grants: [
      {
        resource: { type: 'page', id: 'expenses.records' },
        actions: [{ action: 'access' }],
      },
      {
        resource: { type: 'composite', id: 'expenses.records' },
        actions: [
          {
            action: 'view',
            policy: { type: 'composite', scopes: { expenses: 'allRecords' } },
          },
          {
            action: 'create',
            policy: { type: 'composite', scopes: { expenses: 'allRecords' } },
          },
        ],
      },
    ],
  });
  const username = `clerk${Date.now()}`;
  const created = await admin.fetch(
    '/users',
    write({
      name: 'Clerk',
      username,
      email: `${username}@example.test`,
      password: 'Clerk-test-123!',
      roleScopes: { app: ['member', 'expense-clerk'] },
    }),
  );
  expect(created.status).toBe(201);

  const clerk = await signIn(testApp, {
    email: `${username}@example.test`,
    password: 'Clerk-test-123!',
  });
  expect((await clerk.fetch('/expenses')).status).toBe(200);
  const added = await clerk.fetch(
    '/expenses',
    write(expense({ title: 'Clerk entry' })),
  );
  expect(added.status).toBe(201);
  // The clerk was granted view and create only; the other two actions stay refused.
  const addedBody = await readJson<ExpenseBody>(added);
  expect(
    (
      await clerk.fetch(
        `/expenses/${addedBody.data.id}`,
        write(expense(), 'PATCH'),
      )
    ).status,
  ).toBe(403);
  expect(
    (
      await clerk.fetch(`/expenses/${addedBody.data.id}`, {
        method: 'DELETE',
        headers: { origin: 'http://localhost', 'Idempotency-Key': key() },
      })
    ).status,
  ).toBe(403);
});
