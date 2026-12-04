import {
  loadRestrictionRules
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

// node_modules/.pnpm/@nocobase+app-plugin-authz-restriction-rules@1.0.0-beta.23_881bbd58d5f987dd7bf386ffd30f44bf/node_modules/@nocobase/app-plugin-authz-restriction-rules/dist/client/locales/index.js
var locales = {
  "en-US": () => import("./en-US-HBUX34CD.js"),
  "zh-CN": () => import("./zh-CN-L3ASNI5D.js"),
  "zh-TW": () => import("./zh-TW-BXIVUVBX.js"),
  "ja-JP": () => import("./ja-JP-VAMRJGAI.js"),
  "es-ES": () => import("./es-ES-RHZPKL7G.js"),
  "pt-BR": () => import("./pt-BR-UCFRQXJW.js"),
  "fr-FR": () => import("./fr-FR-YBX5PSUO.js"),
  "de-DE": () => import("./de-DE-DCQTAWXZ.js"),
  "vi-VN": () => import("./vi-VN-RHTQ6GTR.js"),
  "id-ID": () => import("./id-ID-XPWWDS5W.js"),
  "ru-RU": () => import("./ru-RU-P5PFCTXH.js"),
  "ko-KR": () => import("./ko-KR-WJ5QQEIY.js")
};
var locales_default = locales;

// node_modules/.pnpm/@nocobase+app-plugin-authz-restriction-rules@1.0.0-beta.23_881bbd58d5f987dd7bf386ffd30f44bf/node_modules/@nocobase/app-plugin-authz-restriction-rules/dist/client/service-provider.js
var RestrictionRulesServiceProvider = class extends ServiceProvider {
  constructor() {
    super(...arguments);
    __publicField(this, "name", "@nocobase/app-plugin-authz-restriction-rules/client");
  }
  boot() {
    this.app.container.resolve(authorizationSettingsToken).ruleTabs.add({
      key: "restriction-rules",
      title: {
        key: "settings.restrictionRules.title",
        ns: AUTHORIZATION_NAMESPACE
      },
      order: 30,
      authz: {
        resource: { type: "settings", id: "authorization.restriction-rules" },
        action: "read"
      },
      component: loadRestrictionRules
    });
    return Promise.resolve();
  }
};
var serviceProviders = [
  RestrictionRulesServiceProvider
];
var service_provider_default = serviceProviders;

// node_modules/.pnpm/@nocobase+app-plugin-authz-restriction-rules@1.0.0-beta.23_881bbd58d5f987dd7bf386ffd30f44bf/node_modules/@nocobase/app-plugin-authz-restriction-rules/dist/client/plugin.js
var authzRestrictionRules = defineClientPlugin({
  packageName: "@nocobase/app-plugin-authz-restriction-rules",
  locales: locales_default,
  serviceProviders: service_provider_default
});
var plugin_default = authzRestrictionRules;
export {
  plugin_default as default
};
//# sourceMappingURL=@nocobase_app-plugin-authz-restriction-rules_client.js.map
