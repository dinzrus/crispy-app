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

interface SummaryBody {
  data: { key: string | null; total: string; count: number }[];
  meta: {
    report: string;
    from: string | null;
    to: string | null;
    total: string;
    count: number;
    average: string;
  };
}
interface ErrorBody {
  error: { status: string; reason: string };
}

const key = () => `${Date.now()}.${randomUUID()}`;
async function readJson<T>(response: Response): Promise<T> {
  return (await response.json()) as T;
}
const write = (body: unknown, operationKey = key()): RequestInit => ({
  method: 'POST',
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

test('totals the book by category, month and vendor and exports the report', async ({
  testApp,
  request,
}) => {
  expect((await request('/reports/summary')).status).toBe(401);
  expect((await request('/reports/export')).status).toBe(401);

  const admin = await signIn(testApp, DEFAULT_ADMIN_CREDENTIALS);
  const seed = [
    expense(),
    expense({
      title: 'LPG',
      category: 'utilities',
      amount: '890.50',
      spentOn: '2026-12-15',
      vendor: 'Petron',
      invoiceNumber: 'PTN-7781',
    }),
    expense({
      title: 'Rice',
      category: 'ingredients',
      amount: '1000.00',
      spentOn: '2026-11-20',
      vendor: 'Balbacua Market',
      invoiceNumber: null,
    }),
    expense({
      title: 'Tricycle fare',
      category: 'transport',
      amount: '100.00',
      spentOn: '2026-12-01',
      vendor: null,
      invoiceNumber: null,
    }),
    expense({
      title: 'Cooking, "family" size',
      category: 'ingredients',
      amount: '100.00',
      spentOn: '2026-12-01',
      vendor: 'A, B & C',
      invoiceNumber: 'Q"1',
    }),
  ];
  for (const row of seed) {
    expect((await admin.fetch('/expenses', write(row))).status).toBe(201);
  }

  // Categories in the book's own order, with exact decimal totals from the database.
  const categories = await admin.fetch(
    '/reports/summary?report=category&from=2026-12-01&to=2026-12-31',
  );
  expect(categories.status).toBe(200);
  const categoryBody = await readJson<SummaryBody>(categories);
  expect(categoryBody.data).toEqual([
    { key: 'ingredients', total: '1350.50', count: 2 },
    { key: 'utilities', total: '890.50', count: 1 },
    { key: 'transport', total: '100.00', count: 1 },
  ]);
  expect(categoryBody.meta).toEqual({
    report: 'category',
    from: '2026-12-01',
    to: '2026-12-31',
    total: '2341.00',
    count: 4,
    average: '585.25',
  });

  // Two December days collapse into one month, and November stays its own month.
  const months = await readJson<SummaryBody>(
    await admin.fetch('/reports/summary?report=month'),
  );
  expect(months.data).toEqual([
    { key: '2026-11', total: '1000.00', count: 1 },
    { key: '2026-12', total: '2341.00', count: 4 },
  ]);

  // Vendors are largest first, and an expense without a vendor keeps its own group.
  const vendors = await readJson<SummaryBody>(
    await admin.fetch('/reports/summary?report=vendor&from=2026-12-01'),
  );
  expect(vendors.data).toEqual([
    { key: 'Balbacua Market', total: '1250.50', count: 1 },
    { key: 'Petron', total: '890.50', count: 1 },
    { key: 'A, B & C', total: '100.00', count: 1 },
    { key: null, total: '100.00', count: 1 },
  ]);

  // The report filters exactly like the list: a search narrows the underlying rows before grouping.
  const searched = await readJson<SummaryBody>(
    await admin.fetch('/reports/summary?report=vendor&q=petron'),
  );
  expect(searched.data).toEqual([{ key: 'Petron', total: '890.50', count: 1 }]);
  expect(searched.meta.total).toBe('890.50');

  const filtered = await readJson<SummaryBody>(
    await admin.fetch('/reports/summary?report=category&category=equipment'),
  );
  expect(filtered.data).toEqual([]);
  expect(filtered.meta.total).toBe('0.00');
  expect(filtered.meta.count).toBe(0);

  expect(
    (await admin.fetch('/reports/summary?report=category&from=2026-13-01'))
      .status,
  ).toBe(400);
  expect((await admin.fetch('/reports/summary?report=unknown')).status).toBe(
    400,
  );

  // The CSV carries the same groups, quoted where needed, and a final total row.
  const exported = await admin.fetch(
    '/reports/export?report=category&from=2026-12-01&to=2026-12-31',
  );
  expect(exported.status).toBe(200);
  expect(exported.headers.get('content-type')).toContain('text/csv');
  expect(exported.headers.get('content-disposition')).toContain(
    'filename="expenses-report-category-2026-12-01_to_2026-12-31.csv"',
  );
  const csv = await exported.text();
  expect(csv).toContain('Category,Expenses,Total (PHP),Share (%)');
  expect(csv).toContain('ingredients,2,1350.50,57.7');
  expect(csv).toContain('utilities,1,890.50,38.0');
  expect(csv.trim().split('\r\n')).toHaveLength(5);
  expect(csv.trim().split('\r\n').at(-1)).toBe('Total,4,2341.00,100.0');

  const vendorExport = await (
    await admin.fetch('/reports/export?report=vendor&from=2026-12-01')
  ).text();
  expect(vendorExport).toContain('"A, B & C",1,100.00,4.3');
  expect(vendorExport).toContain('No vendor,1,100.00,4.3');

  // A signed-in user without the grant sees neither report nor export.
  const member = {
    email: 'report-member@example.test',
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
  expect((await denied.fetch('/reports/summary')).status).toBe(403);
  expect((await denied.fetch('/reports/export')).status).toBe(403);
  const deniedBody = await readJson<ErrorBody>(
    await denied.fetch('/reports/summary'),
  );
  expect(deniedBody.error).toMatchObject({
    status: 'PERMISSION_DENIED',
    reason: 'EXPENSES_VIEW_DENIED',
  });
});

test('a scoped report includes only the rows its reader may list', async ({
  testApp,
  app,
}) => {
  const admin = await signIn(testApp, DEFAULT_ADMIN_CREDENTIALS);
  expect(
    (await admin.fetch('/expenses', write(expense({ title: 'Admin row' }))))
      .status,
  ).toBe(201);

  const sets = app.container.resolve(authorizationToken).permissionSets;
  await sets.create({
    key: 'report-clerk',
    grants: [
      {
        resource: { type: 'page', id: 'reports' },
        actions: [{ action: 'access' }],
      },
      {
        resource: { type: 'composite', id: 'expenses.records' },
        actions: [
          {
            action: 'view',
            policy: {
              type: 'composite',
              scopes: { expenses: 'recordsICreated' },
            },
          },
          {
            action: 'create',
            policy: {
              type: 'composite',
              scopes: { expenses: 'allRecords' },
            },
          },
        ],
      },
    ],
  });
  const username = `reportclerk${Date.now()}`;
  const created = await admin.fetch(
    '/users',
    write({
      name: 'Report clerk',
      username,
      email: `${username}@example.test`,
      password: 'Clerk-test-123!',
      roleScopes: { app: ['member', 'report-clerk'] },
    }),
  );
  expect(created.status).toBe(201);
  const clerk = await signIn(testApp, {
    email: `${username}@example.test`,
    password: 'Clerk-test-123!',
  });

  expect(
    (
      await clerk.fetch(
        '/expenses',
        write(expense({ title: 'Clerk row', amount: '250.25' })),
      )
    ).status,
  ).toBe(201);

  const report = await readJson<SummaryBody>(
    await clerk.fetch('/reports/summary?report=vendor'),
  );
  expect(report.data).toEqual([
    { key: 'Balbacua Market', total: '250.25', count: 1 },
  ]);
  expect(report.meta.total).toBe('250.25');
  expect(report.meta.count).toBe(1);
});
