import {
  NotificationKinds,
  NotificationSettingsPage
} from "./chunk-LMZ2Y75M.js";
import {
  NotificationPreferencesPage
} from "./chunk-EQRUOVJE.js";
import {
  DELIVERY_OUTCOMES,
  NOTIFICATION_SETTINGS_ACTIONS,
  NOTIFICATION_SETTINGS_ID,
  NOTIFICATION_SETTINGS_RESOURCE,
  createNotificationChannelTypeRegistry,
  createNotificationPreferenceSectionRegistry,
  notificationChannelTypesToken,
  notificationPreferenceSectionsToken,
  notificationSettingsApi,
  useNotificationChannelTypes,
  useNotificationPreferenceSections
} from "./chunk-OFLV7RCG.js";
import "./chunk-7HUN26NV.js";
import "./chunk-4ECSGUJR.js";
import "./chunk-BOCVUING.js";
import "./chunk-MC4DWAH6.js";
import "./chunk-DEUVDA5S.js";
import "./chunk-QHUJBAPK.js";
import "./chunk-IBOS5OVG.js";
import "./chunk-NLW2K27X.js";
import "./chunk-2X2NIWCL.js";
import "./chunk-2BD7M7UY.js";
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-JPU6OTG4.js";
import "./chunk-77MR5EQN.js";
import "./chunk-2Y4YY6PP.js";
import "./chunk-NODYUJX3.js";
import "./chunk-3QVSVXQE.js";
import "./chunk-OF6TMT5X.js";
import "./chunk-ZVW3UY4E.js";
import "./chunk-4TROLXU5.js";
import "./chunk-6Q4QJ4QW.js";
import "./chunk-J5M4I3KQ.js";
import "./chunk-AA7ZCIPW.js";
import "./chunk-ZEFR6O4P.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-46SCIE4L.js";
import "./chunk-2JVJMQZO.js";
import "./chunk-3FPHE4II.js";
import "./chunk-5Q3KG4YV.js";
import "./chunk-GEU5ZPXO.js";
import "./chunk-ZG3RMIH5.js";
import "./chunk-XTU7SWA5.js";
import "./chunk-XW36FZX7.js";
import "./chunk-AASDBMAI.js";
import "./chunk-3EGH5Q6J.js";
import "./chunk-FDUMYB4X.js";
import "./chunk-YKAMWMJJ.js";
import "./chunk-YID3WGYT.js";
import "./chunk-65DZRW64.js";
import "./chunk-GAIP74ZH.js";
import "./chunk-K7EEFBYZ.js";
import "./chunk-EEA3677S.js";
import "./chunk-CVDRQ7NQ.js";
import "./chunk-TZX5Q67L.js";
import "./chunk-EYDVHQZ3.js";
import "./chunk-RKW2L25S.js";
import "./chunk-NLKZUZEC.js";
import "./chunk-OW2RBYZA.js";
import "./chunk-YKQCI5MW.js";
import "./chunk-Y4YCJFYT.js";
import "./chunk-TIW5G2LZ.js";
import "./chunk-3GCBF4TM.js";
import "./chunk-YNMB35EM.js";
import "./chunk-4UHXERBE.js";
import "./chunk-3F5WKFPA.js";
import "./chunk-W6Y7MVLX.js";
import "./chunk-2QL3ZOJ5.js";
import "./chunk-QSZXY45J.js";
import "./chunk-A24SJTFL.js";
import "./chunk-TTCQWARG.js";
import "./chunk-5KZEB4BS.js";
import "./chunk-MVBGH4SV.js";
import "./chunk-BHHZZKQF.js";
import "./chunk-2P42ZE4E.js";
import "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import "./chunk-XUQURBZE.js";
import "./chunk-KBOLBU3X.js";
import {
  Bell
} from "./chunk-LTCDQ2QN.js";
import {
  apiClientToken
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import "./chunk-62XVRVAV.js";
import "./chunk-WP7RFII5.js";
import {
  ServiceProvider
} from "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-YXE6DXVM.js";
import "./chunk-JDB2SGBJ.js";
import "./chunk-Y2MOJ5G5.js";
import "./chunk-PGNBNOZM.js";
import "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import {
  PERSONAL_SETTINGS_CATEGORIES,
  SYSTEM_SETTINGS_CATEGORIES,
  defineClientPlugin,
  definePersonalSettingsRoutes,
  defineSystemSettingsRoutes
} from "./chunk-MN5O5DO6.js";
import "./chunk-CQFHAAHY.js";
import {
  __publicField
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/locales/index.js
var locales = {
  "en-US": () => import("./en-US-LGCNBSKC.js"),
  "zh-CN": () => import("./zh-CN-URLTJ2MH.js"),
  "zh-TW": () => import("./zh-TW-AH4PLXOG.js"),
  "ja-JP": () => import("./ja-JP-GER7UVCP.js"),
  "es-ES": () => import("./es-ES-2XKA3DTH.js"),
  "pt-BR": () => import("./pt-BR-IGI63V65.js"),
  "fr-FR": () => import("./fr-FR-DQRV2MMR.js"),
  "de-DE": () => import("./de-DE-BIL7EGOG.js"),
  "vi-VN": () => import("./vi-VN-XA4WGIQK.js"),
  "id-ID": () => import("./id-ID-YSS4Q42D.js"),
  "ru-RU": () => import("./ru-RU-XKQ2ALWY.js"),
  "ko-KR": () => import("./ko-KR-BMGXLPET.js")
};
var locales_default = locales;

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/routes.js
var NOTIFICATION_ROUTE_IDS = Object.freeze({
  settings: "@nocobase/app-plugin-notification:notificationSettings",
  preferences: "@nocobase/app-plugin-notification:notificationPreferences"
});
function createNotificationRoutes(options = {}) {
  const routes = [];
  if (options.settingsPage !== false)
    routes.push(defineSystemSettingsRoutes([
      {
        parent: SYSTEM_SETTINGS_CATEGORIES.messages,
        name: "notificationSettings",
        path: "/notifications",
        authz: { resource: NOTIFICATION_SETTINGS_RESOURCE, action: "read" },
        navigation: {
          title: "nav.notifications",
          description: "nav.notificationsDescription",
          icon: Bell
        },
        breadcrumb: { title: "nav.notifications" },
        componentLoader: () => import("./notification-settings-page-CT4J3VHA.js")
      }
    ]));
  if (options.preferencesPage !== false)
    routes.push(definePersonalSettingsRoutes([
      {
        parent: PERSONAL_SETTINGS_CATEGORIES.account,
        name: "notificationPreferences",
        path: "/notifications",
        navigation: {
          title: "nav.notifications",
          description: "nav.preferencesDescription",
          order: 410,
          icon: Bell
        },
        breadcrumb: { title: "nav.notifications" },
        componentLoader: () => import("./notification-preferences-page-2IX2TY7Q.js")
      }
    ]));
  return routes;
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/notification-client.js
var NotificationClient = class {
  constructor(api) {
    __publicField(this, "api");
    this.api = api;
  }
  /** The newest logs, the most the server returns in one page. */
  listLogs() {
    return this.api.request({
      path: "notifications/logs",
      query: { pageSize: 100 }
    }).then((response) => response.data);
  }
};

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/runtime.js
var notificationClient;
function configureNotificationClient(api) {
  notificationClient = new NotificationClient(api);
  return notificationClient;
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/service-provider.js
var NotificationServiceProvider = class extends ServiceProvider {
  constructor() {
    super(...arguments);
    __publicField(this, "name", "@nocobase/app-plugin-notification/client");
  }
  register() {
    this.app.container.singleton(notificationChannelTypesToken, () => createNotificationChannelTypeRegistry());
    this.app.container.singleton(notificationPreferenceSectionsToken, () => createNotificationPreferenceSectionRegistry());
  }
  boot() {
    configureNotificationClient(this.app.container.resolve(apiClientToken));
    return Promise.resolve();
  }
};
var serviceProviders = [
  NotificationServiceProvider
];
var service_provider_default = serviceProviders;

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/plugin.js
var notification = defineClientPlugin({
  packageName: "@nocobase/app-plugin-notification",
  serviceProviders: service_provider_default,
  locales: locales_default,
  routes: (options) => createNotificationRoutes(options ?? {})
});
var plugin_default = notification;

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/shared/target.js
function isNotificationTarget(value) {
  if (!value || typeof value !== "object")
    return false;
  const target = value;
  if (target.type === "route") {
    return typeof target.path === "string" && target.path.startsWith("/") && !target.path.startsWith("//") && !hasUnsafeCharacters(target.path);
  }
  if (target.type !== "url" || typeof target.url !== "string" || !/^https?:\/\//i.test(target.url) || hasUnsafeCharacters(target.url))
    return false;
  try {
    const url = new URL(target.url);
    return Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}
function validateNotificationTarget(value) {
  if (value === void 0 || value === null)
    return void 0;
  if (!isNotificationTarget(value))
    throw new Error("Invalid notification target: use an internal route path or a complete HTTP(S) URL.");
  return value.type === "route" ? { type: "route", path: value.path } : { type: "url", url: value.url };
}
function hasUnsafeCharacters(value) {
  return [...value].some((character) => character === "\\" || character.charCodeAt(0) <= 32 || character.charCodeAt(0) === 127);
}
export {
  DELIVERY_OUTCOMES,
  NOTIFICATION_ROUTE_IDS,
  NOTIFICATION_SETTINGS_ACTIONS,
  NOTIFICATION_SETTINGS_ID,
  NOTIFICATION_SETTINGS_RESOURCE,
  NotificationKinds,
  NotificationPreferencesPage,
  NotificationSettingsPage,
  createNotificationChannelTypeRegistry,
  createNotificationPreferenceSectionRegistry,
  createNotificationRoutes,
  plugin_default as default,
  isNotificationTarget,
  notificationChannelTypesToken,
  notificationPreferenceSectionsToken,
  notificationSettingsApi,
  useNotificationChannelTypes,
  useNotificationPreferenceSections,
  validateNotificationTarget
};
//# sourceMappingURL=@nocobase_app-plugin-notification_client.js.map
