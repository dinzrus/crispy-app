import {
  CalendarClock
} from "./chunk-LTCDQ2QN.js";
import {
  SYSTEM_SETTINGS_CATEGORIES,
  defineSystemSettingsRoutes
} from "./chunk-MN5O5DO6.js";

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/routes.js
var SCHEDULER_SETTINGS = "scheduler.schedules";
var schedulerSettingsRoutes = defineSystemSettingsRoutes([
  {
    name: "schedules",
    path: "/automation/schedules",
    parent: SYSTEM_SETTINGS_CATEGORIES.automation,
    auth: "required",
    authz: {
      resource: { type: "settings", id: SCHEDULER_SETTINGS },
      action: "read"
    },
    navigation: { title: "nav.schedules", icon: CalendarClock },
    breadcrumb: { title: "nav.schedules" },
    componentLoader: () => import("./schedules-C5XLS5TH.js")
  }
]);

export {
  SCHEDULER_SETTINGS,
  schedulerSettingsRoutes
};
//# sourceMappingURL=chunk-GPTO7VTM.js.map
