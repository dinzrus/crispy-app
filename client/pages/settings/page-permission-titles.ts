import type { PagePermissionTitles } from '@nocobase/app-plugin-authorization/client/settings';

/** Permission labels for application pages without navigation/breadcrumb titles (including overlays).
 * Keys are existing route names; values are application translation keys.
 * Do not add navigation/breadcrumbs or change authorization ids just to name a permission.
 */
export const pagePermissionTitles: PagePermissionTitles = {
  'cart-new': 'carts.createTitle',
  'cart-edit': 'carts.editTitle',
  'expense-new': 'expenses.createTitle',
  'expense-edit': 'expenses.editTitle',
  'sale-new': 'sales.createTitle',
  'sale-edit': 'sales.editTitle',
  profit: 'profit.title',
};
