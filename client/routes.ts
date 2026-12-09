import databaseExplorerRoutes from './pages/settings/database-explorer/routes.js';
import {
  Banknote,
  ChartBar,
  ChartColumn,
  ReceiptText,
  ShoppingCart,
  TrendingUp,
} from 'lucide-react';
import personalSettingsRoutes from './pages/me/routes.js';
import workflowSettingsRoutes from './pages/settings/workflows/routes.js';
import settingsShellRoutes from './pages/settings/shell-routes.js';
import {
  defineAppRoutes,
  type AppClientRouteContribution,
} from '@nocobase/app-client/plugins';

const appRoutes: AppClientRouteContribution = defineAppRoutes([
  {
    // Every signed-in user reaches the landing page. `authz: 'skip'` takes it out of page authorization entirely, so
    // no permission change can leave a user signed in with nowhere to land. It opens the first page the viewer may
    // use and carries no `navigation` entry, so it never competes with the work in the menu.
    authz: 'skip',
    auth: 'required',
    componentLoader: () => import('./pages/landing.js'),
    name: 'home',
    path: '/',
  },
  {
    name: 'expenses',
    path: '/expenses',
    auth: 'required',
    authz: {
      resource: { type: 'page', id: 'expenses.records' },
      action: 'access',
    },
    navigation: { title: 'navigation.expenses', icon: ReceiptText },
    componentLoader: () => import('./pages/expenses/index.js'),
    children: [
      {
        name: 'expense-new',
        path: 'new',
        componentLoader: () => import('./pages/expenses/new.js'),
      },
      {
        name: 'expense-edit',
        path: 'edit/:expenseId',
        componentLoader: () => import('./pages/expenses/edit.js'),
      },
    ],
  },
  {
    name: 'carts',
    path: '/carts',
    auth: 'required',
    authz: {
      resource: { type: 'page', id: 'carts.records' },
      action: 'access',
    },
    navigation: { title: 'navigation.carts', icon: ShoppingCart },
    componentLoader: () => import('./pages/carts/index.js'),
    children: [
      {
        name: 'cart-new',
        path: 'new',
        componentLoader: () => import('./pages/carts/new.js'),
      },
      {
        name: 'cart-edit',
        path: 'edit/:cartId',
        componentLoader: () => import('./pages/carts/edit.js'),
      },
    ],
  },
  {
    name: 'sales',
    path: '/sales',
    auth: 'required',
    authz: {
      resource: { type: 'page', id: 'sales.records' },
      action: 'access',
    },
    navigation: { title: 'navigation.sales', icon: Banknote },
    componentLoader: () => import('./pages/sales/index.js'),
    children: [
      {
        name: 'sale-new',
        path: 'new',
        componentLoader: () => import('./pages/sales/new.js'),
      },
      {
        name: 'sale-edit',
        path: 'edit/:saleId',
        componentLoader: () => import('./pages/sales/edit.js'),
      },
    ],
  },
  {
    name: 'sales-summary',
    path: '/sales-summary',
    auth: 'required',
    authz: {
      resource: { type: 'page', id: 'sales.summary' },
      action: 'access',
    },
    navigation: { title: 'navigation.salesSummary', icon: ChartBar },
    componentLoader: () => import('./pages/sales-summary/index.js'),
  },
  {
    name: 'reports',
    path: '/reports',
    auth: 'required',
    authz: {
      resource: { type: 'page', id: 'reports' },
      action: 'access',
    },
    navigation: { title: 'navigation.reports', icon: ChartColumn },
    componentLoader: () => import('./pages/reports/index.js'),
  },
  {
    name: 'profit',
    path: '/profit',
    auth: 'required',
    authz: {
      resource: { type: 'page', id: 'reports.profit' },
      action: 'access',
    },
    navigation: { title: 'navigation.profit', icon: TrendingUp },
    componentLoader: () => import('./pages/profit/index.js'),
  },
  {
    auth: 'guest',
    authz: 'skip',
    componentLoader: () => import('./pages/auth/login.js'),
    name: 'login',
    path: '/login',
  },
  {
    auth: 'guest',
    authz: 'skip',
    componentLoader: () => import('./pages/auth/register.js'),
    name: 'register',
    path: '/register',
  },
  {
    auth: 'guest',
    authz: 'skip',
    componentLoader: () => import('./pages/auth/forgot-password.js'),
    name: 'forgot-password',
    path: '/forgot-password',
  },
  {
    auth: 'guest',
    authz: 'skip',
    componentLoader: () => import('./pages/auth/reset-password.js'),
    name: 'reset-password',
    path: '/reset-password',
  },
  {
    // Where a command line's sign-in sends the person to approve it (`pages/auth/device.tsx`). Optional rather than
    // required so it renders outside the shell, like the sign-in pages; the page sends a guest to sign in and back.
    auth: 'optional',
    authz: 'skip',
    componentLoader: () => import('./pages/auth/device.js'),
    name: 'device',
    path: '/device',
  },
]);

// The System settings shell shows only the modules a viewer may open. The Users and Authorization plugins contribute
// their modules to the same shell as Workflow management and Database Explorer, and `@nocobase/app-plugin-notification`
// adds Messages › Notifications.
export function createApplicationRoutes(): readonly AppClientRouteContribution[] {
  return [
    appRoutes,
    settingsShellRoutes,
    personalSettingsRoutes,
    workflowSettingsRoutes,
    databaseExplorerRoutes,
  ];
}

const routes: readonly AppClientRouteContribution[] = createApplicationRoutes();

export default routes;
