import {
  I18nRuntime
} from "./chunk-RTXMUGAR.js";
import {
  APP_CLIENT_NAMESPACE
} from "./chunk-MN5O5DO6.js";

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/runtime/browser-config.js
var RUNTIME_CONFIG_ELEMENT_ID = "nocobase-runtime-config";
var RUNTIME_CONFIG_VERSION = 1;
function readAppClientRuntimeConfig(document2 = globalThis.document) {
  var _a;
  return ((_a = readRuntimeConfigPayload(document2)) == null ? void 0 : _a.config) ?? {};
}
function readAppClientPublicConfig(document2 = globalThis.document) {
  var _a;
  return ((_a = readRuntimeConfigPayload(document2)) == null ? void 0 : _a.public) ?? {};
}
function readRuntimeConfigPayload(document2) {
  if (!document2) {
    return void 0;
  }
  const element = document2.getElementById(RUNTIME_CONFIG_ELEMENT_ID);
  if (!element) {
    return void 0;
  }
  const cached = parsedPayloads.get(element);
  if (cached && cached.source === element.textContent) {
    return cached.payload;
  }
  const payload = parseRuntimeConfigPayload(element.textContent);
  parsedPayloads.set(element, { source: element.textContent, payload });
  return payload;
}
var parsedPayloads = /* @__PURE__ */ new WeakMap();
function parseRuntimeConfigPayload(text) {
  const source = text == null ? void 0 : text.trim();
  if (!source) {
    throw new Error("Client runtime config data block is empty.");
  }
  let payload;
  try {
    payload = JSON.parse(source);
  } catch (error) {
    throw new Error("Client runtime config data block contains invalid JSON.", {
      cause: error
    });
  }
  if (!isRuntimeConfigPayload(payload)) {
    throw new Error(`Client runtime config data block must use version ${RUNTIME_CONFIG_VERSION} and contain a config object.`);
  }
  return payload;
}
function isRuntimeConfigPayload(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value) && "version" in value && value.version === RUNTIME_CONFIG_VERSION && "config" in value && typeof value.config === "object" && value.config !== null && !Array.isArray(value.config);
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/client.js
function resolveAppBase() {
  if (typeof document === "undefined") {
    return "/";
  }
  const trimmed = readConfiguredBasePath().replace(/^\/+|\/+$/gu, "");
  return trimmed ? `/${trimmed}/` : "/";
}
function resolveAppUrl(path = "/") {
  if (typeof window === "undefined") {
    return path;
  }
  if (/^[a-z][a-z\d+.-]*:/i.test(path)) {
    return path;
  }
  const url = new URL(path.replace(/^\/+/, ""), `${window.location.origin}${resolveAppBase()}`);
  return `${url.pathname}${url.search}${url.hash}`;
}
function resolveAssetUrl(path = "/") {
  var _a;
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) {
    return path;
  }
  const base = (_a = import.meta.env) == null ? void 0 : _a.BASE_URL;
  if (!base || !/^https?:\/\//i.test(base)) {
    return resolveAppUrl(path);
  }
  return new URL(path.replace(/^\/+/, ""), base.endsWith("/") ? base : `${base}/`).href;
}
function readConfiguredBasePath() {
  const config = readAppClientRuntimeConfig();
  const app = isRecord(config) ? config.app : void 0;
  const basePath = isRecord(app) ? app.basePath : void 0;
  if (typeof basePath !== "string") {
    throw new Error("The page carries no app.basePath in its client configuration. Open the application through its server, which renders the configuration into the page.");
  }
  return basePath;
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/locales/index.js
var locales = {
  "en-US": () => import("./en-US-GQWS5FPQ.js"),
  "zh-CN": () => import("./zh-CN-BUW5OS3L.js")
};
var locales_default = locales;

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/i18n.js
var DEFAULT_LOCALE = "en-US";
function readStoredLocale() {
  var _a;
  try {
    return ((_a = globalThis.localStorage) == null ? void 0 : _a.getItem(`nocobase.locale:${resolveAppBase()}`)) ?? void 0;
  } catch {
    return void 0;
  }
}
function writeStoredLocale(locale) {
  var _a;
  try {
    (_a = globalThis.localStorage) == null ? void 0 : _a.setItem(`nocobase.locale:${resolveAppBase()}`, locale);
  } catch {
  }
}
async function createAppI18nRuntime(options) {
  const applicationContribution = options.contributions.find((contribution) => contribution.source === "application");
  const runtime = new I18nRuntime({
    defaultLocale: options.defaultLocale ?? DEFAULT_LOCALE,
    locales: options.locales,
    applicationNamespace: applicationContribution == null ? void 0 : applicationContribution.packageName
  });
  if (!options.contributions.some((contribution) => contribution.packageName === APP_CLIENT_NAMESPACE))
    runtime.registerNamespace(APP_CLIENT_NAMESPACE, locales_default);
  for (const contribution of options.contributions) {
    if (contribution.source === "application") {
      runtime.registerApplicationNamespace(contribution.packageName, contribution.locales);
    } else {
      runtime.registerNamespace(contribution.packageName, contribution.locales);
    }
  }
  await runtime.init(options.initialLocale ?? readStoredLocale());
  return runtime;
}

export {
  readAppClientRuntimeConfig,
  readAppClientPublicConfig,
  resolveAppBase,
  resolveAppUrl,
  resolveAssetUrl,
  locales_default,
  DEFAULT_LOCALE,
  readStoredLocale,
  writeStoredLocale,
  createAppI18nRuntime
};
//# sourceMappingURL=chunk-5PPJBEGS.js.map
