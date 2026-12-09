import type { PermissionWorkspaceSelection } from '@nocobase/app-plugin-authorization/client/settings';

/**
 * The business objects and pages this application implements, as the role editor lists them. Each entry names a
 * composite resource the server registered; the actions are the ones its endpoints and page actually check.
 */
export const permissionWorkspaceSelection: PermissionWorkspaceSelection = {
  business: [
    {
      type: 'composite',
      id: 'carts.records',
      actions: ['view', 'create', 'edit', 'delete'],
      actionDescriptions: {
        view: { key: 'carts.permissions.view' },
        create: { key: 'carts.permissions.create' },
        edit: { key: 'carts.permissions.edit' },
        delete: { key: 'carts.permissions.delete' },
      },
      scopeOrder: ['allRecords', 'recordsICreated'],
      scopeSubsets: { allRecords: ['recordsICreated'] },
      scopeTitles: { carts: { key: 'carts.title' } },
    },
    {
      type: 'composite',
      id: 'sales.records',
      actions: ['view', 'create', 'edit', 'delete'],
      actionDescriptions: {
        view: { key: 'sales.permissions.view' },
        create: { key: 'sales.permissions.create' },
        edit: { key: 'sales.permissions.edit' },
        delete: { key: 'sales.permissions.delete' },
      },
      scopeOrder: ['allRecords', 'recordsICreated'],
      scopeSubsets: { allRecords: ['recordsICreated'] },
      scopeTitles: { sales: { key: 'sales.title' } },
    },
    {
      type: 'composite',
      id: 'expenses.records',
      actions: ['view', 'create', 'edit', 'delete'],
      actionDescriptions: {
        view: { key: 'expenses.permissions.view' },
        create: { key: 'expenses.permissions.create' },
        edit: { key: 'expenses.permissions.edit' },
        delete: { key: 'expenses.permissions.delete' },
      },
      scopeOrder: ['allRecords', 'recordsICreated'],
      scopeSubsets: { allRecords: ['recordsICreated'] },
      scopeTitles: { expenses: { key: 'expenses.title' } },
    },
  ],
  pages: {
    carts: { primary: ['carts.records'] },
    expenses: { primary: ['expenses.records'] },
    sales: { primary: ['sales.records'] },
    'sales-summary': { primary: ['sales.records'] },
    // Reports read the same book through the same grant, so the menu warns when View is missing.
    // The P&L nets both books, so the page needs both grants and the menu warns when either is missing.
    profit: { primary: ['expenses.records', 'sales.records'] },
  },
};
