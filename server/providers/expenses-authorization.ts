import { authorizationToken } from '@nocobase/app-plugin-authorization/server';
import type { Application } from '@nocobase/app-server/application';
import { databaseManagerToken } from '@nocobase/db';
import { ServiceProvider } from '@nocobase/service-provider';

import { cartsResource } from '../cart-resources.js';
import { expensesResource } from '../expenses-resources.js';
import { salesResource } from '../sales-resources.js';

/** A translation key reference, resolved by the role editor in the application namespace. */
const TITLE = { key: 'expenses.title', ns: 'noco3' } as const;

/**
 * Registers the restaurant's books with the application's authorization model: the collections their endpoints read and
 * write, the composite business objects their pages check, and where the role editor lists them.
 *
 * Registration grants nobody access. A person reaches a page and its actions through a permission set an
 * administrator creates and assigns. Revenue is one of those: the sales object exists for every installation, and
 * which roles are given it is a decision made in Roles and permissions, not in code.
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
    // Each registration is independent: a second collection must not be skipped because the first already exists.
    if (!authz.database.collections.has('expenses')) {
      authz.database.collections.add({ name: 'expenses', title: TITLE });
    }
    if (!authz.database.collections.has('sales')) {
      authz.database.collections.add({
        name: 'sales',
        title: { key: 'sales.title', ns: 'noco3' },
      });
    }
    if (!authz.database.collections.has('carts')) {
      authz.database.collections.add({
        name: 'carts',
        title: { key: 'carts.title', ns: 'noco3' },
      });
    }
    const expenseReference = authz.compositeResources.define(expensesResource);
    const salesReference = authz.compositeResources.define(salesResource);
    const cartsReference = authz.compositeResources.define(cartsResource);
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
    authz.ui.place(expenseReference, { section: 'operations' });
    authz.ui.place(salesReference, { section: 'operations' });
    authz.ui.place(cartsReference, { section: 'operations' });
  }
}
