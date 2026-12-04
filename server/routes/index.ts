import type { Application } from '@nocobase/app-server/application';
import type { AppRouteContribution } from '@nocobase/app-server/router';

import { expensesRoutes } from './expenses.js';
import { reportsRoutes } from './reports.js';

const routes: readonly AppRouteContribution<Application>[] = [
  expensesRoutes,
  reportsRoutes,
];

export default routes;
