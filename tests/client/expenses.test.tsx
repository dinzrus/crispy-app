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
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';

import enUS from '../../client/locales/en-US.js';
import zhCN from '../../client/locales/zh-CN.js';
import ExpensesPage from '../../client/pages/expenses/index.js';
import NewExpensePage from '../../client/pages/expenses/new.js';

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
  amount: '4250.75',
  spentOn: '2026-12-01',
  vendor: 'Balbacua Market',
  invoiceNumber: 'INV-2026-0042',
  notes: null,
  createdById: 'user-1',
  createdAt: '2026-12-01T00:00:00.000Z',
  updatedAt: '2026-12-01T00:00:00.000Z',
};

const list = (rows: (typeof row)[] = [row]) => ({
  data: rows,
  meta: {
    page: 1,
    pageSize: 20,
    total: rows.length,
    amountTotal: '4250.75',
  },
});

let permissions: AuthorizationSnapshot;
let listBody: unknown;
let writeStatus: number;

beforeEach(() => {
  permissions = {
    unrestricted: false,
    permissions: [
      {
        resource: { type: 'composite', id: 'expenses.records' },
        actions: ['view', 'create', 'edit', 'delete'],
      },
    ],
  };
  listBody = list();
  writeStatus = 201;
});

const api = (call: ApiCall): unknown => {
  if (call.path === 'authorization/permissions') return { data: permissions };
  if (call.path === 'expenses' && call.method === 'GET') return listBody;
  if (call.path === 'expenses' && call.method === 'POST') {
    if (writeStatus === 201) return { data: { ...row, title: 'LPG refill' } };
    return new Response(
      JSON.stringify({
        error: {
          code: writeStatus,
          status: 'PERMISSION_DENIED',
          reason: 'EXPENSES_CREATE_DENIED',
          domain: 'expenses',
          message: 'Adding expenses is not allowed.',
        },
      }),
      { status: writeStatus, headers: { 'content-type': 'application/json' } },
    );
  }
  return new Response(null, { status: 404 });
};

async function mount(
  overrides: {
    readonly locale?: string;
    readonly permissions?: AuthorizationSnapshot;
  } = {},
) {
  if (overrides.permissions) permissions = overrides.permissions;
  return renderWithApp(
    <AuthenticationProvider>
      <Routes>
        <Route path='/expenses' element={<ExpensesPage />}>
          <Route path='new' element={<NewExpensePage />} />
        </Route>
      </Routes>
    </AuthenticationProvider>,
    {
      route: '/expenses',
      namespace,
      namespaces,
      locale: overrides.locale,
      fetch: answerApi(api),
      // Authentication and authorization are exercised against the real server elsewhere; here their client
      // services are replaced at their tokens, as the page harness does.
      services: (app) => {
        app.container.instance(authenticationClientToken, {
          getSession: async () => ({
            data: {
              user: { id: 'expense-test-user' },
              session: { id: 'expense-test-session' },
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

describe('expenses page', () => {
  it('lists the book with its exact total, category labels and money in cents', async () => {
    await mount();
    expect(await screen.findByText('Pork belly 12kg')).toBeVisible();
    // The row amount appears in the table and in its phone card; both show the same exact value.
    // Amounts carry the peso sign; the row amount appears in the table and its phone card.
    expect(screen.getAllByText('₱4,250.75').length).toBeGreaterThan(0);
    // The summary is one row of text split across elements: read the block, not one text node.
    expect(
      screen.getAllByText(
        (_, element) =>
          element?.tagName === 'SPAN' &&
          (element.textContent ?? '').includes(
            `${enUS.expenses.totalLabel}: ₱4,250.75`,
          ),
      ).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText('Ingredients')).toBeVisible();
    expect(screen.getByText('Balbacua Market')).toBeVisible();
    // The invoice number is its own column, in the monospace style a reference number reads best in.
    expect(screen.getByText('INV-2026-0042')).toBeVisible();
  });

  it('translates the page into Chinese', async () => {
    await mount({ locale: 'zh-CN' });
    expect(await screen.findByText('Pork belly 12kg')).toBeVisible();
    expect(
      screen.getByRole('heading', { level: 1, name: zhCN.expenses.title }),
    ).toBeVisible();
    expect(
      screen.getByText(zhCN.expenses.categories.ingredients),
    ).toBeVisible();
  });

  it('shows the empty state and offers nothing to change without the create action', async () => {
    listBody = list([]);
    await mount({
      permissions: {
        unrestricted: false,
        permissions: [
          {
            resource: { type: 'composite', id: 'expenses.records' },
            actions: ['view'],
          },
        ],
      },
    });
    expect(await screen.findByText(enUS.expenses.empty)).toBeVisible();
    expect(
      screen.queryByRole('button', {
        name: new RegExp(enUS.expenses.createAction),
      }),
    ).not.toBeInTheDocument();
  });

  it('filters with a preset date span and the trigger names it', async () => {
    const user = userEvent.setup();
    await mount();
    await screen.findByText('Pork belly 12kg');
    // The date filter opens a calendar with named spans beside the grid.
    await user.click(
      screen.getByRole('button', {
        name: new RegExp(enUS.expenses.dateRange.any),
      }),
    );
    await user.click(
      await screen.findByRole('button', {
        name: enUS.expenses.datePresets.thisMonth,
      }),
    );
    // The trigger now shows the closed span the preset wrote, in the viewer's language.
    const today = new Date();
    const month = new Intl.DateTimeFormat('en-US', {
      month: 'short',
    }).format(today);
    const trigger = await screen.findByRole('button', {
      name: new RegExp(`${month} 1, ${today.getFullYear()}`),
    });
    expect(trigger).toHaveTextContent(`${today.getFullYear()}`);
  });

  it('offers a single-day and a date-range way to pick, defaulting to one day', async () => {
    const user = userEvent.setup();
    await mount();
    await screen.findByText('Pork belly 12kg');
    await user.click(
      screen.getByRole('button', {
        name: new RegExp(enUS.expenses.dateRange.any),
      }),
    );
    const single = await screen.findByRole('button', {
      name: enUS.expenses.dateRange.mode_day,
    });
    const range = screen.getByRole('button', {
      name: enUS.expenses.dateRange.mode_range,
    });
    expect(single).toHaveAttribute('aria-pressed', 'true');
    await user.click(range);
    expect(
      screen.getByRole('button', { name: enUS.expenses.dateRange.mode_range }),
    ).toHaveAttribute('aria-pressed', 'true');
    // Switching modes clears the filter rather than silently extending the previous day.
    expect(
      screen.getByRole('button', {
        name: new RegExp(enUS.expenses.dateRange.any),
      }),
    ).toBeVisible();
  });

  it('offers an export link that carries the filters on screen', async () => {
    await mount();
    await screen.findByText('Pork belly 12kg');
    const exportLink = screen.getByRole('button', { name: /Export CSV/ });
    const href = exportLink.getAttribute('href');
    expect(href).toContain('/api/expenses/export');
    // The current order travels with the download.
    expect(href).toContain('sort=spentOn');
    expect(href).toContain('order=desc');
  });

  it('sends the typed search term to the endpoint on the first page', async () => {
    const user = userEvent.setup();
    const seen: string[] = [];
    const handler = answerApi((call) => {
      if (call.path === 'expenses' && call.method === 'GET')
        seen.push(
          new URLSearchParams(
            Object.entries(call.query ?? {}).flatMap(([name, value]) =>
              Array.isArray(value)
                ? value.map((item): [string, string] => [name, item])
                : [[name, String(value)] as [string, string]],
            ),
          ).toString(),
        );
      return api(call);
    });
    await renderWithApp(
      <AuthenticationProvider>
        <Routes>
          <Route path='/expenses' element={<ExpensesPage />}>
            <Route path='new' element={<NewExpensePage />} />
          </Route>
        </Routes>
      </AuthenticationProvider>,
      {
        route: '/expenses',
        namespace,
        namespaces,
        fetch: handler,
        services: (app) => {
          app.container.instance(authenticationClientToken, {
            getSession: async () => ({
              data: {
                user: { id: 'expense-test-user' },
                session: { id: 'expense-test-session' },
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
    await screen.findByText('Pork belly 12kg');
    await user.type(screen.getByRole('searchbox'), 'pork');
    await waitFor(() => expect(seen.at(-1)).toContain('q=pork'), {
      timeout: 3000,
    });
    expect(seen.at(-1)).toContain('page=1');
  });

  it('keeps the create dialog open and names the refusal when the server denies the write', async () => {
    const user = userEvent.setup();
    writeStatus = 403;
    await mount();
    await screen.findByText('Pork belly 12kg');
    // The template's button-link renders an anchor with the button role.
    await user.click(
      screen.getByRole('button', {
        name: new RegExp(enUS.expenses.createAction),
      }),
    );
    const dialog = await screen.findByRole('dialog');
    await user.type(within(dialog).getByLabelText(/Title/u), 'LPG refill');
    await user.clear(within(dialog).getByLabelText(/Amount/u));
    await user.type(within(dialog).getByLabelText(/Amount/u), '890.50');
    await user.type(within(dialog).getByLabelText(/Invoice no\./u), 'PTN-7781');
    await user.click(
      within(dialog).getByRole('button', { name: enUS.expenses.create }),
    );
    expect(
      await within(dialog).findByText(enUS.expenses.forbidden),
    ).toBeVisible();
  });
});
