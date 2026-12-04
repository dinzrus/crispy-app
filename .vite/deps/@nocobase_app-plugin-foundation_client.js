import {
  PLUGINS_ACCESS,
  usePlugins
} from "./chunk-4UUZMDAZ.js";
import {
  Blocks
} from "./chunk-LTCDQ2QN.js";
import "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  Navigate,
  useLocation
} from "./chunk-62XVRVAV.js";
import "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-JDB2SGBJ.js";
import "./chunk-Y2MOJ5G5.js";
import "./chunk-PGNBNOZM.js";
import "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import {
  SYSTEM_SETTINGS_CATEGORIES,
  SYSTEM_SETTINGS_ROUTE_PATH,
  defineClientPlugin,
  defineSystemSettingsRoutes
} from "./chunk-MN5O5DO6.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-foundation@0.1.0-beta.24_2ea1859ab42cca7cd03f08f1d4c80f64/node_modules/@nocobase/app-plugin-foundation/dist/client/locales/index.js
var locales = {
  "en-US": () => import("./en-US-NLOS52SH.js"),
  "zh-CN": () => import("./zh-CN-F2PXIRRU.js"),
  "zh-TW": () => import("./zh-TW-54D4YXWK.js"),
  "ja-JP": () => import("./ja-JP-VK3IV3UG.js"),
  "es-ES": () => import("./es-ES-Z6WWZ5SZ.js"),
  "pt-BR": () => import("./pt-BR-6L5WQTGV.js"),
  "fr-FR": () => import("./fr-FR-CKZXYTJB.js"),
  "de-DE": () => import("./de-DE-3K2BB3TA.js"),
  "vi-VN": () => import("./vi-VN-5AWZ4LHP.js"),
  "id-ID": () => import("./id-ID-6GKT4MOU.js")
};
var locales_default = locales;

// node_modules/.pnpm/@nocobase+app-plugin-foundation@0.1.0-beta.24_2ea1859ab42cca7cd03f08f1d4c80f64/node_modules/@nocobase/app-plugin-foundation/dist/client/routes.js
var import_react = __toESM(require_react(), 1);
var PLUGINS_PATH = "/plugins";
var pluginsRoute = {
  name: "plugins",
  path: PLUGINS_PATH,
  auth: "required",
  authz: PLUGINS_ACCESS,
  navigation: {
    title: "nav.plugins",
    description: "nav.pluginsDescription",
    icon: Blocks,
    order: 10
  },
  breadcrumb: { title: "nav.plugins" },
  componentLoader: () => import("./plugins-page-FJTX2KL4.js")
};
var LEGACY_PATHS = [
  ["legacyFoundation", "/foundation"],
  ["legacyCapabilities", "/capabilities"],
  ["legacyCapabilityDetail", "/capabilities/:entryId"]
];
function legacyRedirect([name, path]) {
  return {
    name,
    path,
    auth: "required",
    authz: PLUGINS_ACCESS,
    componentLoader: async () => ({
      default: function LegacyPluginsRedirect() {
        const { search, hash } = useLocation();
        return (0, import_react.createElement)(Navigate, {
          replace: true,
          to: {
            pathname: SYSTEM_SETTINGS_ROUTE_PATH + PLUGINS_PATH,
            search,
            hash
          }
        });
      }
    })
  };
}
var routes = defineSystemSettingsRoutes([pluginsRoute, ...LEGACY_PATHS.map(legacyRedirect)].map((route) => ({
  ...route,
  parent: SYSTEM_SETTINGS_CATEGORIES.system
})));
var routes_default = routes;

// node_modules/.pnpm/@nocobase+app-plugin-foundation@0.1.0-beta.24_2ea1859ab42cca7cd03f08f1d4c80f64/node_modules/@nocobase/app-plugin-foundation/dist/client/plugin.js
var foundation = defineClientPlugin({
  packageName: "@nocobase/app-plugin-foundation",
  locales: locales_default,
  routes: [routes_default]
});
var plugin_default = foundation;
export {
  PLUGINS_ACCESS,
  PLUGINS_PATH,
  plugin_default as default,
  pluginsRoute,
  usePlugins
};
//# sourceMappingURL=@nocobase_app-plugin-foundation_client.js.map
