import {
  AuthenticationProvider
} from "./chunk-BHHZZKQF.js";
import {
  authenticationClientSettingsToken,
  authenticationClientToken
} from "./chunk-2P42ZE4E.js";
import {
  getClientConfig,
  isPayloadMethod
} from "./chunk-XUQURBZE.js";
import {
  LockKeyhole,
  ShieldCheck
} from "./chunk-LTCDQ2QN.js";
import {
  useApiClient,
  useClientApplication
} from "./chunk-6C2YBHAY.js";
import {
  ServiceProvider
} from "./chunk-2TJ5XQQR.js";
import {
  resolveAppUrl
} from "./chunk-5PPJBEGS.js";
import {
  PERSONAL_SETTINGS_CATEGORIES,
  SYSTEM_SETTINGS_CATEGORIES,
  defineClientPlugin,
  defineClientReactProviders,
  definePersonalSettingsRoutes,
  defineSystemSettingsRoutes
} from "./chunk-MN5O5DO6.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __publicField,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/better-auth@1.7.21_@opentelemetry+api@1.10.0_mysql2@3.26.1_@types+node@24.19.4__pg@8.23_363a3ca6cb0604fed722f2ba372e035e/node_modules/better-auth/dist/utils/is-atom.mjs
function isAtom(value) {
  return typeof value === "object" && value !== null && "get" in value && typeof value.get === "function" && "lc" in value && typeof value.lc === "number";
}

// node_modules/.pnpm/@better-auth+core@1.7.21_@better-auth+utils@0.5.1_@better-fetch+fetch@1.3.3_@openteleme_1d6bc645f0bda75c82fa8d63d1c1f1ff/node_modules/@better-auth/core/dist/utils/string.mjs
function capitalizeFirstLetter(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
var WORD_PATTERN = new RegExp("[\\p{Ll}\\d]+|\\p{Lu}+(?!\\p{Ll})|\\p{Lu}[\\p{Ll}\\d]+|\\p{Lo}+", "gu");
var APOSTROPHE_PATTERN = /['\u2019]/g;
function splitWords(input) {
  return input.replace(APOSTROPHE_PATTERN, "").match(WORD_PATTERN) ?? [];
}
function toKebabCase(input) {
  return splitWords(input).map((word) => word.toLowerCase()).join("-");
}

// node_modules/.pnpm/better-auth@1.7.21_@opentelemetry+api@1.10.0_mysql2@3.26.1_@types+node@24.19.4__pg@8.23_363a3ca6cb0604fed722f2ba372e035e/node_modules/better-auth/dist/client/proxy.mjs
function createDynamicPathProxy(routes, client, knownPathMethods, atoms, atomListeners) {
  function createProxy(path = []) {
    return new Proxy(function() {
    }, {
      get(_, prop) {
        if (typeof prop !== "string") return;
        if (prop === "then" || prop === "catch" || prop === "finally") return;
        const fullPath = [...path, prop];
        let current = routes;
        for (const segment of fullPath) if (current && typeof current === "object" && segment in current) current = current[segment];
        else {
          current = void 0;
          break;
        }
        if (typeof current === "function") return current;
        if (isAtom(current)) return current;
        return createProxy(fullPath);
      },
      apply: async (_, __, args) => {
        const routePath = "/" + path.map(toKebabCase).join("/");
        const arg = args[0] || {};
        const fetchOptions = args[1] || {};
        const { query, fetchOptions: argFetchOptions, ...body } = arg;
        const options = {
          ...fetchOptions,
          ...argFetchOptions
        };
        const method = knownPathMethods[routePath] || options.method || (Object.keys(body).length > 0 ? "POST" : "GET");
        return await client(routePath, {
          ...options,
          body: isPayloadMethod(method) ? {
            ...body,
            ...(options == null ? void 0 : options.body) || {}
          } : void 0,
          query: query || (options == null ? void 0 : options.query),
          method,
          async onSuccess(context) {
            var _a, _b;
            await ((_a = options == null ? void 0 : options.onSuccess) == null ? void 0 : _a.call(options, context));
            if (!atomListeners || options.disableSignal) return;
            const matches = atomListeners.filter((s) => s.matcher(routePath));
            if (!matches.length) return;
            const visited = /* @__PURE__ */ new Set();
            for (const match of matches) {
              const signal = atoms[match.signal];
              if (!signal) return;
              if (visited.has(match.signal)) continue;
              visited.add(match.signal);
              const val = signal.get();
              setTimeout(() => {
                signal.set(!val);
              }, 10);
              (_b = match.callback) == null ? void 0 : _b.call(match, routePath);
            }
          }
        });
      }
    });
  }
  return createProxy();
}

// node_modules/.pnpm/better-auth@1.7.21_@opentelemetry+api@1.10.0_mysql2@3.26.1_@types+node@24.19.4__pg@8.23_363a3ca6cb0604fed722f2ba372e035e/node_modules/better-auth/dist/client/vanilla.mjs
function createAuthClient(options) {
  const { pluginPathMethods, pluginsActions, pluginsAtoms, hydrateSession, $fetch, atomListeners, $store } = getClientConfig(options);
  const resolvedHooks = {};
  for (const [key, value] of Object.entries(pluginsAtoms)) resolvedHooks[`use${capitalizeFirstLetter(key)}`] = value;
  const routes = {
    ...pluginsActions,
    ...resolvedHooks,
    hydrateSession,
    $fetch,
    $store
  };
  return createDynamicPathProxy(routes, $fetch, pluginPathMethods, pluginsAtoms, atomListeners);
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/sign-up.js
function useSignUpAvailable() {
  const config = useClientApplication().config.public;
  const enabled = config.has("auth.emailAndPassword.enabled") ? config.get("auth.emailAndPassword.enabled") : void 0;
  const disableSignUp = config.has("auth.emailAndPassword.disableSignUp") ? config.get("auth.emailAndPassword.disableSignUp") : void 0;
  return enabled !== false && disableSignUp !== true;
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/password-reset-capability.js
var import_react = __toESM(require_react(), 1);
var hostState = /* @__PURE__ */ new WeakMap();
function stateOf(api) {
  let state = hostState.get(api);
  if (!state) {
    state = {};
    hostState.set(api, state);
  }
  return state;
}
async function requestCapability(api, refresh = false) {
  const state = stateOf(api);
  if (refresh)
    state.cached = void 0;
  if (state.cached && state.cached.expiresAt > Date.now())
    return state.cached.value;
  state.request ?? (state.request = api.request({ path: "authentication/capabilities" }).then((response) => {
    var _a;
    if (typeof ((_a = response == null ? void 0 : response.data) == null ? void 0 : _a.passwordResetAvailable) !== "boolean") {
      throw new Error("The server returned an invalid authentication capability.");
    }
    const value = {
      passwordResetAvailable: response.data.passwordResetAvailable
    };
    state.cached = { value, expiresAt: Date.now() + 6e4 };
    return value;
  }).finally(() => {
    state.request = void 0;
  }));
  return state.request;
}
function usePasswordResetCapability() {
  const api = useApiClient();
  const [state, setState] = (0, import_react.useState)(() => {
    var _a;
    const cached = (_a = hostState.get(api)) == null ? void 0 : _a.cached;
    return {
      data: cached && cached.expiresAt > Date.now() ? cached.value : void 0,
      isPending: !cached || cached.expiresAt <= Date.now(),
      isError: false
    };
  });
  (0, import_react.useEffect)(() => {
    let active = true;
    void requestCapability(api).then((data) => {
      if (active)
        setState({ data, isPending: false, isError: false });
    }, () => {
      if (active)
        setState((current) => ({
          ...current,
          isPending: false,
          isError: true
        }));
    });
    return () => {
      active = false;
    };
  }, [api]);
  const refetch = (0, import_react.useCallback)(async () => {
    setState((current) => ({ ...current, isPending: true, isError: false }));
    try {
      const data = await requestCapability(api, true);
      setState({ data, isPending: false, isError: false });
    } catch {
      setState((current) => ({ ...current, isPending: false, isError: true }));
    }
  }, [api]);
  return {
    data: state.data,
    isPending: state.isPending,
    isError: state.isError,
    refetch
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/routes.js
var PACKAGE = "@nocobase/app-plugin-authentication";
var AUTHENTICATION_SETTINGS_ROUTE_ID = `${PACKAGE}:authenticationSettings`;
var AUTHENTICATION_SSO_GUIDE_ROUTE_ID = `${PACKAGE}:authenticationSsoGuide`;
var AUTHENTICATION_TWO_FACTOR_GUIDE_ROUTE_ID = `${PACKAGE}:authenticationTwoFactorGuide`;
var AUTHENTICATION_PASSKEY_GUIDE_ROUTE_ID = `${PACKAGE}:authenticationPasskeyGuide`;
var ACCOUNT_SECURITY_ROUTE_ID = `${PACKAGE}:accountSecurity`;
var readSettings = {
  resource: { type: "settings", id: "authentication.settings" },
  action: "read"
};
var systemSettingsRoutes = defineSystemSettingsRoutes([
  {
    parent: SYSTEM_SETTINGS_CATEGORIES.account,
    name: "authenticationSettings",
    path: "/authentication",
    authz: readSettings,
    navigation: {
      title: "settings.title",
      description: "settings.navigationDescription",
      icon: ShieldCheck,
      order: 150
    },
    breadcrumb: { title: "settings.title" },
    componentLoader: () => import("./authentication-settings-page-UNK5TZPZ.js")
  },
  {
    parent: SYSTEM_SETTINGS_CATEGORIES.account,
    name: "authenticationSsoGuide",
    path: "/authentication/sso",
    authz: readSettings,
    breadcrumb: { title: "sso.breadcrumb" },
    componentLoader: () => import("./sso-guide-page-OJ5ACL52.js")
  },
  {
    parent: SYSTEM_SETTINGS_CATEGORIES.account,
    name: "authenticationTwoFactorGuide",
    path: "/authentication/two-factor",
    authz: readSettings,
    breadcrumb: { title: "guide.twoFactor.title" },
    componentLoader: () => import("./method-guide-page-KTECYAT7.js").then((module) => ({
      default: module.TwoFactorGuidePage
    }))
  },
  {
    parent: SYSTEM_SETTINGS_CATEGORIES.account,
    name: "authenticationPasskeyGuide",
    path: "/authentication/passkey",
    authz: readSettings,
    breadcrumb: { title: "guide.passkey.title" },
    componentLoader: () => import("./method-guide-page-KTECYAT7.js").then((module) => ({
      default: module.PasskeyGuidePage
    }))
  }
]);
var personalSettingsRoutes = definePersonalSettingsRoutes([
  {
    parent: PERSONAL_SETTINGS_CATEGORIES.account,
    name: "accountSecurity",
    path: "/security",
    navigation: {
      title: "account.title",
      description: "account.navigationDescription",
      icon: LockKeyhole,
      order: 100
    },
    breadcrumb: { title: "account.title" },
    componentLoader: () => import("./account-security-page-JUSLUUP3.js")
  }
]);

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/locales/index.js
var locales = {
  "en-US": () => import("./en-US-CIERME7S.js"),
  "zh-CN": () => import("./zh-CN-HSXEUFG5.js"),
  "zh-TW": () => import("./zh-TW-3E5SQD6Z.js"),
  "ja-JP": () => import("./ja-JP-455LKMCR.js"),
  "es-ES": () => import("./es-ES-ACVDI3CD.js"),
  "pt-BR": () => import("./pt-BR-7GEVOZM6.js"),
  "fr-FR": () => import("./fr-FR-HQAHIE7M.js"),
  "de-DE": () => import("./de-DE-P2L42GLY.js"),
  "vi-VN": () => import("./vi-VN-6E4WQHZN.js"),
  "id-ID": () => import("./id-ID-KL3WPFWT.js"),
  "ru-RU": () => import("./ru-RU-C54S2CLS.js"),
  "ko-KR": () => import("./ko-KR-XLS6EZF2.js")
};
var locales_default = locales;

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/service-provider.js
var AuthenticationServiceProvider = class extends ServiceProvider {
  constructor(app, context = void 0) {
    super(app);
    __publicField(this, "context");
    __publicField(this, "name", "@nocobase/app-plugin-authentication/client");
    this.context = context;
  }
  boot() {
    var _a;
    const apiBaseURL = this.app.config.get("api.baseURL") ?? resolveAppUrl("/api");
    const authClient = createAuthClient({
      baseURL: new URL(`${apiBaseURL.replace(/\/+$/u, "")}/auth`, window.location.origin).href,
      ...this.app.config.get("auth")
    });
    const options = ((_a = this.context) == null ? void 0 : _a.options) ?? {};
    this.app.container.singleton(authenticationClientSettingsToken, () => ({
      signInButtons: options.signInButtons ?? []
    }));
    this.app.container.singleton(authenticationClientToken, () => authClient);
    return Promise.resolve();
  }
};
var serviceProviders = [
  AuthenticationServiceProvider
];
var service_provider_default = serviceProviders;

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/react-provider.js
var reactProviders = defineClientReactProviders([
  { name: "authentication", component: AuthenticationProvider }
]);
var react_provider_default = reactProviders;

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/plugin.js
var authentication = defineClientPlugin({
  packageName: "@nocobase/app-plugin-authentication",
  locales: locales_default,
  serviceProviders: service_provider_default,
  reactProviders: react_provider_default,
  routes: [systemSettingsRoutes, personalSettingsRoutes],
  routeComponentOverrides: (options) => {
    const overrides = [];
    if (options == null ? void 0 : options.settingsComponentLoader)
      overrides.push({
        routeId: AUTHENTICATION_SETTINGS_ROUTE_ID,
        componentLoader: options.settingsComponentLoader
      });
    if (options == null ? void 0 : options.accountSecurityComponentLoader)
      overrides.push({
        routeId: ACCOUNT_SECURITY_ROUTE_ID,
        componentLoader: options.accountSecurityComponentLoader
      });
    return overrides;
  }
});
var plugin_default = authentication;

export {
  createAuthClient,
  useSignUpAvailable,
  usePasswordResetCapability,
  AUTHENTICATION_SETTINGS_ROUTE_ID,
  AUTHENTICATION_SSO_GUIDE_ROUTE_ID,
  AUTHENTICATION_TWO_FACTOR_GUIDE_ROUTE_ID,
  AUTHENTICATION_PASSKEY_GUIDE_ROUTE_ID,
  ACCOUNT_SECURITY_ROUTE_ID,
  plugin_default
};
//# sourceMappingURL=chunk-5KZEB4BS.js.map
