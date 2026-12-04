import {
  schedulerSettingsRoutes
} from "./chunk-GPTO7VTM.js";
import "./chunk-LTCDQ2QN.js";
import {
  defineClientPlugin
} from "./chunk-MN5O5DO6.js";
import "./chunk-CQFHAAHY.js";
import "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/locales/index.js
var locales = {
  "en-US": () => import("./en-US-MUD5EMJH.js"),
  "zh-CN": () => import("./zh-CN-7MW7K4OS.js"),
  "zh-TW": () => import("./zh-TW-I3LFXFGR.js"),
  "ja-JP": () => import("./ja-JP-MVUIRKB7.js"),
  "es-ES": () => import("./es-ES-L3IXGE4K.js"),
  "pt-BR": () => import("./pt-BR-4553DK2A.js"),
  "fr-FR": () => import("./fr-FR-4SIFUGWC.js"),
  "de-DE": () => import("./de-DE-CRXSE2II.js"),
  "vi-VN": () => import("./vi-VN-5Z5NBZ67.js"),
  "id-ID": () => import("./id-ID-JW7PJ4WT.js"),
  "ru-RU": () => import("./ru-RU-A2KETQDH.js"),
  "ko-KR": () => import("./ko-KR-XJXDUFRX.js")
};
var locales_default = locales;

// node_modules/.pnpm/@nocobase+app-plugin-scheduler@1.0.0-beta.30_78e5b8d900bcc8c80abe24d0643fa592/node_modules/@nocobase/app-plugin-scheduler/dist/client/plugin.js
var scheduler = defineClientPlugin({
  packageName: "@nocobase/app-plugin-scheduler",
  locales: locales_default,
  routes: [schedulerSettingsRoutes]
});
var plugin_default = scheduler;
export {
  plugin_default as default
};
//# sourceMappingURL=@nocobase_app-plugin-scheduler_client.js.map
