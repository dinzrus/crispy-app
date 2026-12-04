import type { PermissionWorkspaceSelection } from '@nocobase/app-plugin-authorization/client/settings';

/**
 * The business objects and pages this application implements, as the role editor lists them. Each entry names a
 * composite resource the server registered; the actions are the ones its endpoints and page actually check.
 */
export const permissionWorkspaceSelection: PermissionWorkspaceSelection = {
  business: [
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
    expenses: { primary: ['expenses.records'] },
    // Reports read the same book through the same grant, so the menu warns when View is missing.
    reports: { primary: ['expenses.records'] },
  },
};
