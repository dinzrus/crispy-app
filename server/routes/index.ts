import type { Application } from '@nocobase/app-server/application';
import type { AppRouteContribution } from '@nocobase/app-server/router';

import { cartsRoutes } from './carts.js';
import { expensesRoutes } from './expenses.js';
import { reportsRoutes } from './reports.js';
import { salesRoutes } from './sales.js';

const routes: readonly AppRouteContribution<Application>[] = [
  expensesRoutes,
  salesRoutes,
  cartsRoutes,
  reportsRoutes,
];

export default routes;
