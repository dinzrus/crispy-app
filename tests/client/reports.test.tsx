import { apiClientToken } from '@nocobase/app-client';
import {
  AuthenticationProvider,
  authenticationClientToken,
} from '@nocobase/app-plugin-authentication/client';
import {
  AuthorizationClient,
  authorizationClientToken,
  type AuthorizationSnapshot,
} from '@nocobase/app-plugin-authorization/client';
import {
  answerApi,
  renderWithApp,
  type ApiCall,
} from '@nocobase/app-testing/client';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import enUS from '../../client/locales/en-US.js';
import zhCN from '../../client/locales/zh-CN.js';
import ReportsPage from '../../client/pages/reports/index.js';

// The chart library measures text with canvas, which jsdom does not implement; its presence is what this page test
// checks, and the chart itself is verified in the browser.
vi.mock('echarts-for-react', () => ({
  default: () => <div data-testid='report-chart' />,
}));

const namespace = 'noco3';
const namespaces = {
  [namespace]: {
    'en-US': async () => ({ default: enUS }),
    'zh-CN': async () => ({ default: zhCN }),
  },
};

const row = {
  id: 'expense-1',
  title: 'Pork belly 12kg',
  category: 'ingredients' as const,
  amount: '1250.50',
  spentOn: '2026-12-01',
  vendor: 'Balbacua Market',
  invoiceNumber: 'INV-2026-0042',
  notes: null,
  createdById: 'user-1',
  createdAt: '2026-12-01T00:00:00.000Z',
  updatedAt: '2026-12-01T00:00:00.000Z',
};

const summary = {
  data: [
    { key: 'ingredients', total: '1350.50', count: 2 },
    { key: 'utilities', total: '890.50', count: 1 },
    { key: 'transport', total: '100.00', count: 1 },
  ],
  meta: {
    report: 'category',
    from: null,
    to: null,
    total: '2341.00',
    count: 4,
    average: '585.25',
  },
};
const months = {
  data: [
    { key: '2026-11', total: '1000.00', count: 1 },
    { key: '2026-12', total: '2341.00', count: 4 },
  ],
  meta: {
    report: 'month',
    from: null,
    to: null,
    total: '3341.00',
    count: 5,
    average: '668.20',
  },
};
const ledger = {
  data: [row],
  meta: { page: 1, pageSize: 20, total: 1, amountTotal: '1250.50' },
};

let permissions: AuthorizationSnapshot;
let calls: ApiCall[];

beforeEach(() => {
  permissions = {
    unrestricted: false,
    permissions: [
      {
        resource: { type: 'composite', id: 'expenses.records' },
        actions: ['view'],
      },
    ],
  };
  calls = [];
});

const api = (call: ApiCall): unknown => {
  calls.push(call);
  if (call.path === 'authorization/permissions') return { data: permissions };
  if (call.path === 'reports/summary')
    return call.query?.report === 'month' ? months : summary;
  if (call.path === 'expenses' && call.method === 'GET') return ledger;
  return new Response(null, { status: 404 });
};

async function mount(
  overrides: { readonly permissions?: AuthorizationSnapshot } = {},
) {
  if (overrides.permissions) permissions = overrides.permissions;
  return renderWithApp(
    <AuthenticationProvider>
      <Routes>
        <Route path='/reports' element={<ReportsPage />} />
      </Routes>
    </AuthenticationProvider>,
    {
      route: '/reports',
      namespace,
      namespaces,
      fetch: answerApi(api),
      services: (app) => {
        app.container.instance(authenticationClientToken, {
          getSession: async () => ({
            data: {
              user: { id: 'report-test-user' },
              session: { id: 'report-test-session' },
            },
            error: null,
          }),
        });
        app.container.singleton(
          authorizationClientToken,
          (resolver) =>
            new AuthorizationClient(resolver.resolve(apiClientToken)),
        );
      },
    },
  );
}

describe('reports page', () => {
  it('shows the totals and exports the current report', async () => {
    await mount();

    expect(
      await screen.findByRole('heading', { name: 'Reports' }),
    ).toBeInTheDocument();
    expect(await screen.findByText('₱2,341.00')).toBeInTheDocument();
    // The top-category card and the table row both carry the label.
    expect((await screen.findAllByText('Ingredients')).length).toBeGreaterThan(
      0,
    );
    expect(screen.getByText('57.7%')).toBeInTheDocument();
    expect(screen.getByText('Spending chart')).toBeInTheDocument();
    expect(screen.getByTestId('report-chart')).toBeInTheDocument();

    const exportLink = screen.getByRole('button', { name: /Export report/ });
    const href = exportLink.getAttribute('href');
    expect(href).toContain('/api/reports/export');
    expect(href).toContain('report=category');
    expect(calls.some((call) => call.path === 'reports/summary')).toBe(true);
  });

  it('switches to the monthly report and the ledger', async () => {
    const user = userEvent.setup();
    await mount();

    await user.click(await screen.findByRole('tab', { name: 'By month' }));
    await waitFor(() =>
      expect(
        calls.some(
          (call) =>
            call.path === 'reports/summary' && call.query?.report === 'month',
        ),
      ).toBe(true),
    );
    expect(
      (await screen.findAllByText('December 2026')).length,
    ).toBeGreaterThan(0);

    await user.click(screen.getByRole('tab', { name: 'Ledger' }));
    await waitFor(() =>
      expect(
        calls.some((call) => call.path === 'expenses' && call.method === 'GET'),
      ).toBe(true),
    );
    expect(await screen.findByText('Pork belly 12kg')).toBeInTheDocument();
    expect(screen.queryByTestId('report-chart')).not.toBeInTheDocument();
    const ledgerCall = calls.find((call) => call.path === 'expenses');
    expect(ledgerCall?.query).toMatchObject({
      page: '1',
      pageSize: '10',
      sort: 'spentOn',
      order: 'desc',
    });
    const exportLink = screen.getByRole('button', { name: /Export ledger/ });
    expect(exportLink.getAttribute('href')).toContain('/api/expenses/export');

    // Returning to a tab with no table page must stay there: a hidden table's reset may not write the page it left.
    await user.click(screen.getByRole('tab', { name: 'By category' }));
    await waitFor(() =>
      expect(screen.getByRole('tab', { name: 'By category' })).toHaveAttribute(
        'aria-selected',
        'true',
      ),
    );
  });

  it('refuses the book when the reader has no view grant', async () => {
    await mount({
      permissions: { unrestricted: false, permissions: [] },
    });
    expect(
      await screen.findByText('You do not have access to the expense book.'),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Export report/ }),
    ).not.toBeInTheDocument();
  });
});
