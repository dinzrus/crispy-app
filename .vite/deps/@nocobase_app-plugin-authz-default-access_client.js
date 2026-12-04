import {
  loadDefaultAccessRules
} from "./chunk-WQIE4DCF.js";
import "./chunk-5Q3KG4YV.js";
import "./chunk-GEU5ZPXO.js";
import "./chunk-ZG3RMIH5.js";
import {
  AUTHORIZATION_NAMESPACE
} from "./chunk-XTU7SWA5.js";
import "./chunk-XW36FZX7.js";
import "./chunk-AASDBMAI.js";
import "./chunk-3EGH5Q6J.js";
import "./chunk-FDUMYB4X.js";
import "./chunk-YKAMWMJJ.js";
import {
  authorizationSettingsToken
} from "./chunk-YID3WGYT.js";
import "./chunk-5KZEB4BS.js";
import "./chunk-MVBGH4SV.js";
import "./chunk-BHHZZKQF.js";
import "./chunk-2P42ZE4E.js";
import "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import "./chunk-XUQURBZE.js";
import "./chunk-KBOLBU3X.js";
import "./chunk-LTCDQ2QN.js";
import "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import "./chunk-62XVRVAV.js";
import "./chunk-WP7RFII5.js";
import {
  ServiceProvider
} from "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-JDB2SGBJ.js";
import "./chunk-Y2MOJ5G5.js";
import "./chunk-PGNBNOZM.js";
import "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import {
  defineClientPlugin
} from "./chunk-MN5O5DO6.js";
import "./chunk-CQFHAAHY.js";
import {
  __publicField
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authz-default-access@1.0.0-beta.25_881bbd58d5f987dd7bf386ffd30f44bf/node_modules/@nocobase/app-plugin-authz-default-access/dist/client/locales/index.js
var locales = {
  "en-US": () => import("./en-US-3SAOYY7M.js"),
  "zh-CN": () => import("./zh-CN-KHUYSXPZ.js"),
  "zh-TW": () => import("./zh-TW-C6IX6LXY.js"),
  "ja-JP": () => import("./ja-JP-XAENAB34.js"),
  "es-ES": () => import("./es-ES-G44JO2IS.js"),
  "pt-BR": () => import("./pt-BR-KHOP343U.js"),
  "fr-FR": () => import("./fr-FR-RWQ6XJCS.js"),
  "de-DE": () => import("./de-DE-QCZB353H.js"),
  "vi-VN": () => import("./vi-VN-JDKI4FFZ.js"),
  "id-ID": () => import("./id-ID-2KSPWJHM.js"),
  "ru-RU": () => import("./ru-RU-RXQGAYUO.js"),
  "ko-KR": () => import("./ko-KR-GMAE54JN.js")
};
var locales_default = locales;

// node_modules/.pnpm/@nocobase+app-plugin-authz-default-access@1.0.0-beta.25_881bbd58d5f987dd7bf386ffd30f44bf/node_modules/@nocobase/app-plugin-authz-default-access/dist/client/service-provider.js
var DefaultAccessServiceProvider = class extends ServiceProvider {
  constructor() {
    super(...arguments);
    __publicField(this, "name", "@nocobase/app-plugin-authz-default-access/client");
  }
  boot() {
    this.app.container.resolve(authorizationSettingsToken).ruleTabs.add({
      key: "default-access",
      title: {
        key: "settings.defaultAccess.title",
        ns: AUTHORIZATION_NAMESPACE
      },
      order: 10,
      authz: {
        resource: { type: "settings", id: "authorization.default-access" },
        action: "read"
      },
      component: loadDefaultAccessRules
    });
    return Promise.resolve();
  }
};
var serviceProviders = [
  DefaultAccessServiceProvider
];
var service_provider_default = serviceProviders;

// node_modules/.pnpm/@nocobase+app-plugin-authz-default-access@1.0.0-beta.25_881bbd58d5f987dd7bf386ffd30f44bf/node_modules/@nocobase/app-plugin-authz-default-access/dist/client/plugin.js
var authzDefaultAccess = defineClientPlugin({
  packageName: "@nocobase/app-plugin-authz-default-access",
  locales: locales_default,
  serviceProviders: service_provider_default
});
var plugin_default = authzDefaultAccess;
export {
  plugin_default as default
};
//# sourceMappingURL=@nocobase_app-plugin-authz-default-access_client.js.map
