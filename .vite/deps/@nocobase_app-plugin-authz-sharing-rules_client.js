import {
  loadSharingRules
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

// node_modules/.pnpm/@nocobase+app-plugin-authz-sharing-rules@1.0.0-beta.24_881bbd58d5f987dd7bf386ffd30f44bf/node_modules/@nocobase/app-plugin-authz-sharing-rules/dist/client/locales/index.js
var locales = {
  "en-US": () => import("./en-US-FGCSHZWB.js"),
  "zh-CN": () => import("./zh-CN-7EVIAHF6.js"),
  "zh-TW": () => import("./zh-TW-SRPBXWPQ.js"),
  "ja-JP": () => import("./ja-JP-PQJ3NTZB.js"),
  "es-ES": () => import("./es-ES-DYPEBAWR.js"),
  "pt-BR": () => import("./pt-BR-H7PKDGGY.js"),
  "fr-FR": () => import("./fr-FR-DR3II5EJ.js"),
  "de-DE": () => import("./de-DE-NCK4F2CQ.js"),
  "vi-VN": () => import("./vi-VN-34XS5R3H.js"),
  "id-ID": () => import("./id-ID-M7S2T42A.js"),
  "ru-RU": () => import("./ru-RU-HIWC5LYR.js"),
  "ko-KR": () => import("./ko-KR-GGPCGSLS.js")
};
var locales_default = locales;

// node_modules/.pnpm/@nocobase+app-plugin-authz-sharing-rules@1.0.0-beta.24_881bbd58d5f987dd7bf386ffd30f44bf/node_modules/@nocobase/app-plugin-authz-sharing-rules/dist/client/service-provider.js
var SharingRulesServiceProvider = class extends ServiceProvider {
  constructor() {
    super(...arguments);
    __publicField(this, "name", "@nocobase/app-plugin-authz-sharing-rules/client");
  }
  boot() {
    this.app.container.resolve(authorizationSettingsToken).ruleTabs.add({
      key: "sharing-rules",
      title: {
        key: "settings.sharingRules.title",
        ns: AUTHORIZATION_NAMESPACE
      },
      order: 20,
      authz: {
        resource: { type: "settings", id: "authorization.sharing-rules" },
        action: "read"
      },
      component: loadSharingRules
    });
    return Promise.resolve();
  }
};
var serviceProviders = [
  SharingRulesServiceProvider
];
var service_provider_default = serviceProviders;

// node_modules/.pnpm/@nocobase+app-plugin-authz-sharing-rules@1.0.0-beta.24_881bbd58d5f987dd7bf386ffd30f44bf/node_modules/@nocobase/app-plugin-authz-sharing-rules/dist/client/plugin.js
var authzSharingRules = defineClientPlugin({
  packageName: "@nocobase/app-plugin-authz-sharing-rules",
  locales: locales_default,
  serviceProviders: service_provider_default
});
var plugin_default = authzSharingRules;
export {
  plugin_default as default
};
//# sourceMappingURL=@nocobase_app-plugin-authz-sharing-rules_client.js.map
