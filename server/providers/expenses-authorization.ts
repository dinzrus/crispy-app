import { authorizationToken } from '@nocobase/app-plugin-authorization/server';
import type { Application } from '@nocobase/app-server/application';
import { databaseManagerToken } from '@nocobase/db';
import { ServiceProvider } from '@nocobase/service-provider';

import { expensesResource } from '../expenses-resources.js';

/** A translation key reference, resolved by the role editor in the application namespace. */
const TITLE = { key: 'expenses.title', ns: 'noco3' } as const;

/**
 * Registers the expense book with the application's authorization model: the collection its endpoints read and write,
 * the composite business object its page checks, and where the role editor lists it.
 *
 * Registration grants nobody access. A person reaches the page and its actions through a permission set an
 * administrator creates and assigns.
 */
export default class ExpensesAuthorizationProvider extends ServiceProvider<Application> {
  readonly name = 'app/expenses-authorization';

  override async boot(): Promise<void> {
    const { container } = this.app;
    if (
      !container.has(authorizationToken) ||
      !container.has(databaseManagerToken)
    )
      return;
    const authz = container.resolve(authorizationToken);
    if (authz.database.collections.has('expenses')) return;
    authz.database.collections.add({ name: 'expenses', title: TITLE });
    const reference = authz.compositeResources.define(expensesResource);
    // The role editor lists it under Business › Other until an application section owns it; a section of its own
    // keeps Roles and permissions readable as this application grows.
    if (!authz.ui.sections.has('operations')) {
      authz.ui.sections.add({
        name: 'operations',
        title: { key: 'expenses.section', ns: 'noco3' },
        parent: 'business',
        order: 10,
      });
    }
    authz.ui.place(reference, { section: 'operations' });
  }
}
