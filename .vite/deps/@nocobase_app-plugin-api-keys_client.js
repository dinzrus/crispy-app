import {
  API_KEYS_NAMESPACE
} from "./chunk-Y75KV22X.js";
import "./chunk-WQIE4DCF.js";
import "./chunk-FDUMYB4X.js";
import "./chunk-YKAMWMJJ.js";
import {
  authorizationSettingsToken
} from "./chunk-YID3WGYT.js";
import {
  defineErrorCodes
} from "./chunk-KBOLBU3X.js";
import {
  KeyRound
} from "./chunk-LTCDQ2QN.js";
import {
  ServiceProvider
} from "./chunk-2TJ5XQQR.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/locales/index.js
var locales = {
  "en-US": () => import("./en-US-ASPJFDR2.js"),
  "zh-CN": () => import("./zh-CN-ZMX3SYYF.js"),
  "zh-TW": () => import("./zh-TW-YQ7D3TZ5.js"),
  "ja-JP": () => import("./ja-JP-O5S3S7PT.js"),
  "es-ES": () => import("./es-ES-7PHZPEK2.js"),
  "pt-BR": () => import("./pt-BR-OW7TA3MM.js"),
  "fr-FR": () => import("./fr-FR-ACMEM2ZO.js"),
  "de-DE": () => import("./de-DE-ZXXCAH36.js"),
  "vi-VN": () => import("./vi-VN-5OBHMECC.js"),
  "id-ID": () => import("./id-ID-PPDZJQ5M.js"),
  "ru-RU": () => import("./ru-RU-7FBAQGZV.js"),
  "ko-KR": () => import("./ko-KR-AS5UGOEC.js")
};
var locales_default = locales;

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/routes.js
var NAMES = {
  personal: "apiKeysPersonal",
  personalCreate: "apiKeysPersonalCreate",
  personalDetail: "apiKeysPersonalDetail",
  system: "apiKeysSystem",
  systemCreate: "apiKeysSystemCreate",
  systemDetail: "apiKeysSystemDetail",
  members: "apiKeysMembers",
  rules: "apiKeysRules"
};
var API_KEY_ROUTES = {
  personal: "@nocobase/app-plugin-api-keys:apiKeysPersonal",
  personalCreate: "@nocobase/app-plugin-api-keys:apiKeysPersonalCreate",
  personalDetail: "@nocobase/app-plugin-api-keys:apiKeysPersonalDetail",
  system: "@nocobase/app-plugin-api-keys:apiKeysSystem",
  systemCreate: "@nocobase/app-plugin-api-keys:apiKeysSystemCreate",
  systemDetail: "@nocobase/app-plugin-api-keys:apiKeysSystemDetail",
  members: "@nocobase/app-plugin-api-keys:apiKeysMembers",
  rules: "@nocobase/app-plugin-api-keys:apiKeysRules"
};
var personalRoutes = definePersonalSettingsRoutes([
  {
    parent: PERSONAL_SETTINGS_CATEGORIES.integrations,
    name: NAMES.personal,
    path: "/api-keys",
    navigation: { title: "navigation.personal", icon: KeyRound },
    breadcrumb: { title: "navigation.personal" },
    componentLoader: () => import("./personal-keys-CHVOWWQX.js"),
    children: [
      {
        name: NAMES.personalCreate,
        path: "create",
        breadcrumb: { title: "create.breadcrumb" },
        presentation: { kind: "child-page" },
        componentLoader: () => import("./personal-key-create-PYHB2C4N.js")
      },
      {
        name: NAMES.personalDetail,
        path: ":keyId",
        breadcrumb: { title: "detail.breadcrumb" },
        presentation: { kind: "child-page" },
        componentLoader: () => import("./personal-key-detail-PIWGC5BY.js")
      }
    ]
  }
]);
var API_KEYS = { type: "settings", id: "apiKeys" };
var systemRoutes = defineSystemSettingsRoutes([
  {
    parent: SYSTEM_SETTINGS_CATEGORIES.account,
    name: NAMES.system,
    path: "/api-keys",
    auth: "required",
    authz: { resource: API_KEYS, action: "read" },
    navigation: {
      title: "navigation.system",
      order: 200,
      description: "system.description",
      relatedSettings: ["personalApiKeys"],
      icon: KeyRound
    },
    breadcrumb: { title: "navigation.system" },
    componentLoader: () => import("./system-keys-7TFT7SH2.js"),
    children: [
      {
        name: NAMES.systemCreate,
        path: "create",
        authz: { resource: API_KEYS, action: "manage" },
        breadcrumb: { title: "system.create.breadcrumb" },
        presentation: { kind: "child-page" },
        componentLoader: () => import("./system-key-create-UDWT6AAU.js")
      },
      {
        name: NAMES.systemDetail,
        path: ":identityId",
        breadcrumb: { title: "system.detail.breadcrumb" },
        presentation: { kind: "child-page" },
        componentLoader: () => import("./system-key-detail-YKWO4ZXM.js")
      },
      {
        name: NAMES.members,
        path: "members",
        authz: { resource: API_KEYS, action: "read" },
        breadcrumb: { title: "system.memberReview" },
        presentation: { kind: "child-page" },
        componentLoader: () => import("./member-keys-KQLNSQOD.js")
      },
      {
        name: NAMES.rules,
        path: "rules",
        authz: { resource: API_KEYS, action: "read" },
        breadcrumb: { title: "system.keyRules" },
        presentation: { kind: "child-page" },
        componentLoader: () => import("./key-rules-THZ4P7ED.js")
      }
    ]
  }
]);

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/service-provider.js
var ApiKeysServiceProvider = class extends ServiceProvider {
  constructor() {
    super(...arguments);
    __publicField(this, "name", "@nocobase/app-plugin-api-keys/client");
    __publicField(this, "releases", []);
  }
  boot() {
    const { container } = this.app;
    if (!container.has(authorizationSettingsToken))
      return Promise.resolve();
    const settings = container.resolve(authorizationSettingsToken);
    this.releases.push(settings.checkSubjects.add({
      key: "systemKey",
      type: "apiKey",
      title: { key: "check.systemKey", ns: API_KEYS_NAMESPACE },
      order: 10,
      picker: () => import("./pick-system-key-CEQO43IQ.js")
    }), settings.checkSubjects.add({
      key: "personalKey",
      type: "apiKey",
      title: { key: "check.personalKey", ns: API_KEYS_NAMESPACE },
      order: 20,
      picker: () => import("./pick-personal-key-WF2TGDTH.js")
    }));
    return Promise.resolve();
  }
  shutdown() {
    for (const release of this.releases.splice(0))
      release();
    return Promise.resolve();
  }
};
var serviceProviders = [
  ApiKeysServiceProvider
];
var service_provider_default = serviceProviders;

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/plugin.js
var apiKeys = defineClientPlugin({
  packageName: "@nocobase/app-plugin-api-keys",
  locales: locales_default,
  serviceProviders: service_provider_default,
  routes: (options) => options.routes === false ? [] : [personalRoutes, systemRoutes]
});
var plugin_default = apiKeys;

// node_modules/.pnpm/@better-auth+api-key@1.7.21_@better-auth+core@1.7.21_@better-auth+utils@0.5.1_@better-f_0e58fd23b2c8451ca3068ce485715325/node_modules/@better-auth/api-key/dist/version-DU_PPEor.mjs
var API_KEY_ERROR_CODES = defineErrorCodes({
  INVALID_METADATA_TYPE: "metadata must be an object or undefined",
  REFILL_AMOUNT_AND_INTERVAL_REQUIRED: "refillAmount is required when refillInterval is provided",
  REFILL_INTERVAL_AND_AMOUNT_REQUIRED: "refillInterval is required when refillAmount is provided",
  USER_BANNED: "User is banned",
  UNAUTHORIZED_SESSION: "Unauthorized or invalid session",
  KEY_NOT_FOUND: "API Key not found",
  KEY_DISABLED: "API Key is disabled",
  KEY_EXPIRED: "API Key has expired",
  USAGE_EXCEEDED: "API Key has reached its usage limit",
  KEY_NOT_RECOVERABLE: "API Key is not recoverable",
  EXPIRES_IN_IS_TOO_SMALL: "The expiresIn is smaller than the predefined minimum value.",
  EXPIRES_IN_IS_TOO_LARGE: "The expiresIn is larger than the predefined maximum value.",
  INVALID_REMAINING: "The remaining count is either too large or too small.",
  INVALID_PREFIX_LENGTH: "The prefix length is either too large or too small.",
  INVALID_NAME_LENGTH: "The name length is either too large or too small.",
  METADATA_DISABLED: "Metadata is disabled.",
  RATE_LIMIT_EXCEEDED: "Rate limit exceeded.",
  NO_VALUES_TO_UPDATE: "No values to update.",
  KEY_DISABLED_EXPIRATION: "Custom key expiration values are disabled.",
  INVALID_API_KEY: "Invalid API key.",
  INVALID_USER_ID_FROM_API_KEY: "The user id from the API key is invalid.",
  INVALID_REFERENCE_ID_FROM_API_KEY: "The reference id from the API key is invalid.",
  INVALID_API_KEY_GETTER_RETURN_TYPE: "API Key getter returned an invalid key type. Expected string.",
  SERVER_ONLY_PROPERTY: "The property you're trying to set can only be set from the server auth instance only.",
  FAILED_TO_UPDATE_API_KEY: "Failed to update API key",
  NAME_REQUIRED: "API Key name is required.",
  ORGANIZATION_ID_REQUIRED: "Organization ID is required for organization-owned API keys.",
  USER_NOT_MEMBER_OF_ORGANIZATION: "You are not a member of the organization that owns this API key.",
  INSUFFICIENT_API_KEY_PERMISSIONS: "You do not have permission to perform this action on organization API keys.",
  NO_DEFAULT_API_KEY_CONFIGURATION_FOUND: "No default api-key configuration found.",
  ORGANIZATION_PLUGIN_REQUIRED: "Organization plugin is required for organization-owned API keys. Please install and configure the organization plugin."
});
var PACKAGE_VERSION = "1.7.21";

// node_modules/.pnpm/@better-auth+api-key@1.7.21_@better-auth+core@1.7.21_@better-auth+utils@0.5.1_@better-f_0e58fd23b2c8451ca3068ce485715325/node_modules/@better-auth/api-key/dist/client.mjs
var apiKeyClient = () => {
  return {
    id: "api-key",
    version: PACKAGE_VERSION,
    $InferServerPlugin: {},
    pathMethods: {
      "/api-key/create": "POST",
      "/api-key/delete": "POST",
      "/api-key/delete-all-expired-api-keys": "POST"
    },
    $ERROR_CODES: API_KEY_ERROR_CODES
  };
};

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/expiry.js
var API_KEY_EXPIRY_CHOICES = [
  "never",
  "7",
  "30",
  "90",
  "365"
];
var SECONDS_PER_DAY = 24 * 60 * 60;
function expiryChoiceToSeconds(choice) {
  return choice === "never" ? void 0 : Number(choice) * SECONDS_PER_DAY;
}
function formatKeyHint(key) {
  if (key.start)
    return `${key.start}…`;
  if (key.prefix)
    return `${key.prefix}…`;
  return "—";
}
function isExpired(expiresAt, now = /* @__PURE__ */ new Date()) {
  if (!expiresAt)
    return false;
  return new Date(expiresAt).getTime() <= now.getTime();
}
export {
  API_KEY_EXPIRY_CHOICES,
  API_KEY_ROUTES,
  apiKeyClient,
  plugin_default as default,
  expiryChoiceToSeconds,
  formatKeyHint,
  isExpired
};
//# sourceMappingURL=@nocobase_app-plugin-api-keys_client.js.map
