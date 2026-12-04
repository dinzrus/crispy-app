import {
  AppLocalePreferenceContext,
  useApiClient
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import "./chunk-62XVRVAV.js";
import "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import {
  writeStoredLocale
} from "./chunk-5PPJBEGS.js";
import {
  useLocale,
  useOptionalI18nRuntime
} from "./chunk-JDB2SGBJ.js";
import "./chunk-Y2MOJ5G5.js";
import "./chunk-PGNBNOZM.js";
import "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import {
  defineClientPlugin
} from "./chunk-MN5O5DO6.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-i18n@1.0.0-beta.26_@nocobase+app-client@4.0.0-beta.17_@noble+hashe_1b7999c9cdfc2394b2eaa3be0601edfa/node_modules/@nocobase/app-plugin-i18n/dist/client/locales/index.js
var locales = {
  "en-US": () => import("./en-US-T7NIJDPM.js"),
  "zh-CN": () => import("./zh-CN-63UE22DZ.js"),
  "zh-TW": () => import("./zh-TW-TIBQWJ5D.js"),
  "ja-JP": () => import("./ja-JP-EXWU2WIG.js"),
  "es-ES": () => import("./es-ES-CILBUWIA.js"),
  "pt-BR": () => import("./pt-BR-5G7W6NHI.js"),
  "fr-FR": () => import("./fr-FR-OROYZZ7M.js"),
  "de-DE": () => import("./de-DE-U5QYK53U.js"),
  "vi-VN": () => import("./vi-VN-HBQUORLU.js"),
  "id-ID": () => import("./id-ID-UBQCL2WI.js"),
  "ru-RU": () => import("./ru-RU-JPRFLLAP.js"),
  "ko-KR": () => import("./ko-KR-55DRBKAA.js")
};
var locales_default = locales;

// node_modules/.pnpm/@nocobase+app-plugin-i18n@1.0.0-beta.26_@nocobase+app-client@4.0.0-beta.17_@noble+hashe_1b7999c9cdfc2394b2eaa3be0601edfa/node_modules/@nocobase/app-plugin-i18n/dist/client/plugin.js
var i18n = defineClientPlugin({
  packageName: "@nocobase/app-plugin-i18n",
  locales: locales_default
});
var plugin_default = i18n;

// node_modules/.pnpm/@nocobase+app-plugin-i18n@1.0.0-beta.26_@nocobase+app-client@4.0.0-beta.17_@noble+hashe_1b7999c9cdfc2394b2eaa3be0601edfa/node_modules/@nocobase/app-plugin-i18n/dist/client/use-locale.js
var import_react = __toESM(require_react(), 1);
var LOCALE_PATH = "i18n/locale";
async function notifyServerLocale(api, locale) {
  const response = await api.request({
    path: LOCALE_PATH,
    method: "PUT",
    json: { locale }
  });
  return response.data;
}
function useAppLocale() {
  const api = useApiClient();
  const runtime = useOptionalI18nRuntime();
  const { locale, locales: locales2, setLocale, switching, error } = useLocale();
  const [syncing, setSyncing] = (0, import_react.useState)(false);
  const [syncError, setSyncError] = (0, import_react.useState)();
  const preference = (0, import_react.useContext)(AppLocalePreferenceContext);
  const coordinator = getCoordinator(api);
  const attempts = (0, import_react.useRef)(0);
  const changeLocale = (0, import_react.useCallback)(async (next) => {
    setSyncing(true);
    setSyncError(void 0);
    ++coordinator.revision;
    const attempt = ++attempts.current;
    try {
      if (preference)
        return await preference.set(next);
      return await enqueue(coordinator, async () => {
        await setLocale(next);
        const selected = (runtime == null ? void 0 : runtime.getLocale()) ?? next;
        writeStoredLocale(selected);
        return notifyServerLocale(api, selected);
      });
    } catch (cause) {
      if (attempt === attempts.current)
        setSyncError(cause instanceof Error ? cause : new Error(String(cause)));
      throw cause;
    } finally {
      if (attempt === attempts.current)
        setSyncing(false);
    }
  }, [api, runtime, setLocale, preference, coordinator]);
  return {
    locale,
    locales: locales2,
    setLocale: changeLocale,
    switching: switching || syncing,
    error: syncError ?? error
  };
}
function useSyncServerLocale() {
  const api = useApiClient();
  const runtime = useOptionalI18nRuntime();
  const preference = (0, import_react.useContext)(AppLocalePreferenceContext);
  const coordinator = getCoordinator(api);
  const integrated = preference !== void 0;
  (0, import_react.useEffect)(() => {
    if (!runtime || integrated)
      return;
    let cancelled = false;
    const revision = coordinator.revision;
    const synchronization = enqueue(coordinator, async () => {
      if (cancelled || revision !== coordinator.revision)
        return;
      await notifyServerLocale(api, runtime.getLocale());
    });
    synchronization.catch(() => void 0);
    return () => {
      cancelled = true;
    };
  }, [api, runtime, coordinator, integrated]);
}
var coordinators = /* @__PURE__ */ new WeakMap();
function getCoordinator(api) {
  let state = coordinators.get(api);
  if (!state) {
    state = { revision: 0, queue: Promise.resolve() };
    coordinators.set(api, state);
  }
  return state;
}
function enqueue(state, operation) {
  const result = state.queue.then(operation);
  state.queue = result.catch(() => void 0);
  return result;
}
export {
  plugin_default as default,
  useAppLocale,
  useSyncServerLocale
};
//# sourceMappingURL=@nocobase_app-plugin-i18n_client.js.map
