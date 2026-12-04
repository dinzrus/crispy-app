import {
  pageTabHref,
  ruleKindOfAddress,
  ruleTabHref
} from "./chunk-ZG3RMIH5.js";
import {
  AUTHORIZATION_GLOBAL_PERMISSIONS_CHANGED_TOPIC,
  AUTHORIZATION_NAMESPACE,
  AUTHORIZATION_PERMISSIONS_CHANGED_TOPIC
} from "./chunk-XTU7SWA5.js";
import {
  useAuthorizationClient,
  useAuthorizationSettings
} from "./chunk-AASDBMAI.js";
import {
  AuthorizationSettings
} from "./chunk-FDUMYB4X.js";
import {
  DATA_RULES_TAB,
  PERMISSION_CHECK_TAB,
  ROLES_TAB
} from "./chunk-YKAMWMJJ.js";
import {
  authorizationClientToken,
  authorizationSettingsToken
} from "./chunk-YID3WGYT.js";
import {
  useAuthentication
} from "./chunk-BHHZZKQF.js";
import {
  KeyRound,
  ListFilter,
  SearchCheck,
  ShieldCheck
} from "./chunk-LTCDQ2QN.js";
import {
  apiClientToken,
  realtimeClientToken,
  useService,
  watchReadiness
} from "./chunk-6C2YBHAY.js";
import {
  useLocation,
  useNavigate
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  ServiceProvider
} from "./chunk-2TJ5XQQR.js";
import {
  SYSTEM_SETTINGS_CATEGORIES,
  SYSTEM_SETTINGS_ROUTE_PATH,
  defineClientPlugin,
  defineClientReactProviders,
  defineSystemSettingsRoutes
} from "./chunk-MN5O5DO6.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __publicField,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/locales/index.js
var locales = {
  "en-US": () => import("./en-US-VCHOOQUX.js"),
  "zh-CN": () => import("./zh-CN-3LKT6MA4.js"),
  "zh-TW": () => import("./zh-TW-D3NVJFDS.js"),
  "ja-JP": () => import("./ja-JP-ZIGEBT2E.js"),
  "es-ES": () => import("./es-ES-EX6WFR64.js"),
  "pt-BR": () => import("./pt-BR-Q5OV7LCB.js"),
  "fr-FR": () => import("./fr-FR-HHR7XUUE.js"),
  "de-DE": () => import("./de-DE-VWQIXEXJ.js"),
  "vi-VN": () => import("./vi-VN-3UZO45S6.js"),
  "id-ID": () => import("./id-ID-CNRHKO4X.js"),
  "ru-RU": () => import("./ru-RU-PGEKM5GS.js"),
  "ko-KR": () => import("./ko-KR-4MJRMZQB.js")
};
var locales_default = locales;

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/authorization-provider.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
function AuthorizationProvider({ children }) {
  const authz = useService(authorizationClientToken);
  const { session, isPending } = useAuthentication();
  const [hasResolved, setHasResolved] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    if (!isPending)
      setHasResolved(true);
  }, [isPending]);
  const sessionKey = JSON.stringify([
    (session == null ? void 0 : session.user.id) ?? null,
    (session == null ? void 0 : session.session.id) ?? null
  ]);
  const [prepared, setPrepared] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    authz.resetSession();
    setPrepared({ client: authz, sessionKey });
  }, [authz, sessionKey]);
  if (isPending && (session !== null || !hasResolved) || (prepared == null ? void 0 : prepared.client) !== authz || prepared.sessionKey !== sessionKey) {
    return null;
  }
  return (0, import_jsx_runtime.jsx)(import_react.Fragment, { children }, sessionKey);
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/rule-address-fallback.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);
async function fallbackAddress(client, rules, tabs) {
  const can = (check) => client.can(check).then((answer) => answer, () => false);
  for (const rule of rules)
    if (rule.authz === void 0 || await can(rule.authz))
      return ruleTabHref(rule.key);
  for (const tab of tabs)
    if (tab.key !== DATA_RULES_TAB && await can(tab.authz))
      return pageTabHref(tab);
  return SYSTEM_SETTINGS_ROUTE_PATH;
}
function RuleAddressFallback({ children }) {
  const settings = useAuthorizationSettings();
  const rules = (0, import_react2.useSyncExternalStore)(settings.ruleTabs.subscribe, settings.ruleTabs.list);
  const tabs = (0, import_react2.useSyncExternalStore)(settings.pageTabs.subscribe, settings.pageTabs.list);
  const client = useAuthorizationClient();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const kind = ruleKindOfAddress(pathname, search);
  const stale = kind !== void 0 && !rules.some((rule) => rule.key === kind) ? `${pathname}${search}` : void 0;
  const [target, setTarget] = (0, import_react2.useState)();
  (0, import_react2.useEffect)(() => {
    if (!stale)
      return;
    let active = true;
    void fallbackAddress(client, rules, tabs).then((to) => {
      if (active)
        setTarget({ from: stale, to });
    });
    return () => {
      active = false;
    };
  }, [client, rules, stale, tabs]);
  (0, import_react2.useEffect)(() => {
    if (stale && (target == null ? void 0 : target.from) === stale)
      void navigate(target.to, { replace: true });
  }, [navigate, stale, target]);
  return stale ? null : (0, import_jsx_runtime2.jsx)(import_jsx_runtime2.Fragment, { children });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/react-providers.js
var authorizationProvider = {
  name: "authorization",
  after: ["@nocobase/app-plugin-authentication:authentication"],
  component: AuthorizationProvider
};
var ruleAddressFallback = {
  name: "rule-address-fallback",
  after: ["@nocobase/app-plugin-authorization:authorization"],
  component: RuleAddressFallback
};
var reactProviders = defineClientReactProviders([authorizationProvider, ruleAddressFallback]);
function authorizationReactProviders(options) {
  return options.routes === false ? defineClientReactProviders([authorizationProvider]) : reactProviders;
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/routes.js
var PERMISSION_SETS = {
  type: "settings",
  id: "authorization.permission-sets"
};
var DEFAULT_ACCESS = {
  type: "settings",
  id: "authorization.default-access"
};
var SHARING_RULES = {
  type: "settings",
  id: "authorization.sharing-rules"
};
var RESTRICTION_RULES = {
  type: "settings",
  id: "authorization.restriction-rules"
};
function authorizationSettingsRoutes() {
  return defineSystemSettingsRoutes([
    {
      parent: SYSTEM_SETTINGS_CATEGORIES.account,
      name: "permissionManagement",
      kind: "module",
      navigation: {
        title: "settings.permissionManagement",
        description: "settings.permissionManagementDescription",
        icon: ShieldCheck
      },
      breadcrumb: { title: "settings.permissionManagement" },
      children: [
        {
          name: "settingsRoles",
          path: "/roles",
          auth: "required",
          authz: { resource: PERMISSION_SETS, action: "read" },
          navigation: { title: "settings.roles", icon: KeyRound },
          breadcrumb: { title: "settings.roles" },
          componentLoader: () => import("./roles-SCDFZI5L.js"),
          children: [
            {
              name: "settingsRoleCreate",
              path: "create",
              authz: { resource: PERMISSION_SETS, action: "create" },
              breadcrumb: { title: "settings.newRole" },
              componentLoader: () => import("./role-form-U7RUU4CO.js")
            },
            {
              name: "settingsRoleEdit",
              path: ":key/edit",
              breadcrumb: { title: "settings.editRole" },
              componentLoader: () => import("./role-form-U7RUU4CO.js")
            }
          ]
        },
        {
          name: "settingsDefaultAccess",
          path: "/default-access",
          auth: "required",
          authz: { resource: DEFAULT_ACCESS, action: "read" },
          navigation: { title: "settings.dataRules", icon: ListFilter },
          breadcrumb: { title: "settings.dataRules" },
          componentLoader: () => import("./data-rules-QTCSHTI7.js"),
          // The addresses a rule once opened on: each redirects to the list with the rule's side sheet open.
          children: [
            {
              name: "settingsDefaultAccessCreate",
              path: "create",
              authz: { resource: DEFAULT_ACCESS, action: "create" },
              breadcrumb: { title: "settings.defaultAccess.new" },
              componentLoader: () => import("./default-access-form-3YNOGUBU.js")
            },
            // Read permission opens the full rule even when the viewer may not update it.
            {
              name: "settingsDefaultAccessEdit",
              path: ":key/edit",
              breadcrumb: { title: "settings.defaultAccess.edit" },
              componentLoader: () => import("./default-access-form-3YNOGUBU.js")
            }
          ]
        },
        // Data rules opens on any kind of rule the person may read: each kind has an address guarded by its own read
        // permission, so the menu, the page's tabs and the router agree. The page itself leaves a kind no rule plugin
        // registers for one that is, or for another tab of the page.
        {
          name: "settingsSharingRules",
          path: "/sharing-rules",
          auth: "required",
          authz: { resource: SHARING_RULES, action: "read" },
          navigation: { title: "settings.dataRules", icon: ListFilter },
          breadcrumb: { title: "settings.dataRules" },
          componentLoader: () => import("./data-rules-QTCSHTI7.js")
        },
        {
          name: "settingsRestrictionRules",
          path: "/restriction-rules",
          auth: "required",
          authz: { resource: RESTRICTION_RULES, action: "read" },
          navigation: { title: "settings.dataRules", icon: ListFilter },
          breadcrumb: { title: "settings.dataRules" },
          componentLoader: () => import("./data-rules-QTCSHTI7.js")
        },
        // Reads anyone's permissions, so only an unrestricted role opens it, as the inspector it reads requires.
        {
          name: "settingsPermissionCheck",
          path: "/permission-check",
          auth: "required",
          authz: "unrestricted",
          navigation: {
            title: "settings.permissionCheck.title",
            icon: SearchCheck
          },
          breadcrumb: { title: "settings.permissionCheck.title" },
          componentLoader: () => import("./permission-check-V6BAQAUN.js")
        }
      ]
    }
  ]);
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/authorization-client.js
var AuthorizationClient = class {
  constructor(api) {
    __publicField(this, "api");
    __publicField(this, "cached");
    __publicField(this, "currentRevision", 0);
    __publicField(this, "waitUntilReady", () => Promise.resolve());
    __publicField(this, "inFlight");
    __publicField(this, "invalidationListeners", /* @__PURE__ */ new Set());
    this.api = api;
  }
  /** Coordinate the initial permission read with acknowledged subscription readiness. */
  waitForRealtime(wait) {
    this.waitUntilReady = wait;
  }
  /** Whether the session's snapshot permits the check. */
  async can(requirement) {
    const snapshot = await this.snapshot();
    if (snapshot.unrestricted)
      return true;
    if (requirement === "unrestricted")
      return false;
    const { resource, action } = requirement;
    return snapshot.permissions.some((permission) => permission.resource.type === resource.type && (permission.resource.id === "*" || permission.resource.id === resource.id) && permission.actions.includes(action));
  }
  /** `GET authorization/permissions`, cached until `invalidate()`. */
  snapshot() {
    if (!this.cached) {
      const response = (this.inFlight ?? Promise.resolve()).catch(() => void 0).then(() => this.waitUntilReady()).then(() => this.cached === request ? this.api.request({
        path: "authorization/permissions"
      }) : void 0);
      this.inFlight = response;
      const request = response.then((response2) => this.cached === request && response2 ? response2.data : this.snapshot(), (error) => {
        if (this.cached !== request)
          return this.snapshot();
        this.cached = void 0;
        throw error;
      });
      this.cached = request;
    }
    return this.cached;
  }
  /** Changes whenever the snapshot is invalidated. */
  revision() {
    return this.currentRevision;
  }
  /** Drop the previous identity's queue without waiting for its HTTP response. */
  resetSession() {
    this.inFlight = void 0;
    this.invalidate();
  }
  invalidate() {
    this.cached = void 0;
    this.currentRevision += 1;
    for (const listener of this.invalidationListeners)
      listener();
  }
  onInvalidated(listener) {
    this.invalidationListeners.add(listener);
    return () => {
      this.invalidationListeners.delete(listener);
    };
  }
  listPermissionSets() {
    return this.get("authorization/permissionSets");
  }
  getPermissionSet(key) {
    return this.get(`authorization/permissionSets/${encodeURIComponent(key)}`);
  }
  createPermissionSet(input, idempotencyKey) {
    return this.send("authorization/permissionSets", "POST", input, idempotencyKey);
  }
  updatePermissionSet(key, input, idempotencyKey) {
    return this.send(`authorization/permissionSets/${encodeURIComponent(key)}`, "PATCH", input, idempotencyKey);
  }
  async deletePermissionSet(key, idempotencyKey) {
    await this.api.request({
      path: `authorization/permissionSets/${encodeURIComponent(key)}`,
      method: "DELETE",
      ...idempotencyKey ? { headers: { "Idempotency-Key": idempotencyKey } } : {}
    });
  }
  /** The sets a subject holds. */
  getEffective(subject) {
    return this.api.request({
      path: "authorization/permissionSets",
      query: { subjectType: subject.type, subjectId: subject.id }
    }).then((response) => response.data);
  }
  listAssignments(permissionSet) {
    return this.get(`authorization/permissionSets/${encodeURIComponent(permissionSet)}/assignments`);
  }
  assign(permissionSet, input) {
    return this.send(`authorization/permissionSets/${encodeURIComponent(permissionSet)}/assignments`, "POST", input);
  }
  async revoke(permissionSet, assignmentId) {
    await this.api.request({
      path: `authorization/permissionSets/${encodeURIComponent(permissionSet)}/assignments/${encodeURIComponent(assignmentId)}`,
      method: "DELETE"
    });
  }
  /** `GET authorization/<path>/options`; `path` is the surface, such as `permissionSets`. */
  loadOptions(path) {
    return this.get(`authorization/${path}/options`);
  }
  /** Subjects of one type, from the surface's own directory route. */
  listSubjects(path, type, query) {
    const { search, ...page } = query;
    return this.api.request({
      path: `authorization/${path}/subjects/${encodeURIComponent(type)}`,
      query: { ...page, ...search === void 0 ? {} : { q: search } }
    }).then((response) => ({
      items: response.data,
      total: response.meta.total
    }));
  }
  resolveSubjects(path, type, ids) {
    return this.send(`authorization/${path}/subjects/${encodeURIComponent(type)}/resolve`, "POST", { ids });
  }
  listRecords(path, collection) {
    return this.get(`authorization/${path}/records/${encodeURIComponent(collection)}`, { pageSize: 100 });
  }
  /** What one subject may do on one resource, and why. */
  inspect(input) {
    return this.send("authorization/inspector/decide", "POST", input);
  }
  inspectBatch(subject, checks) {
    return this.send("authorization/inspector/batchDecide", "POST", {
      subject,
      checks
    });
  }
  /** Of `ids`, the records of a composite action's data scope `subject` reaches as decided now. */
  inspectRecords(subject, input) {
    return this.send("authorization/inspector/records", "POST", {
      subject,
      ...input
    });
  }
  inspectConfigured(subject) {
    return this.api.request({
      path: "authorization/inspector/configuredAccess",
      query: { subjectType: subject.type, subjectId: subject.id }
    }).then((response) => response.data);
  }
  get(path, query) {
    return this.api.request({ path, ...query ? { query } : {} }).then((response) => response.data);
  }
  send(path, method, value, idempotencyKey) {
    return this.api.request({
      path,
      method,
      json: value,
      ...idempotencyKey ? { headers: { "Idempotency-Key": idempotencyKey } } : {}
    }).then((response) => response.data);
  }
};

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/service-provider.js
var AuthorizationServiceProvider = class extends ServiceProvider {
  constructor() {
    super(...arguments);
    __publicField(this, "name", "@nocobase/app-plugin-authorization/client");
    __publicField(this, "unsubscribePermissionsChanged");
    __publicField(this, "releaseReadiness");
  }
  register() {
    this.app.container.singleton(authorizationClientToken, (resolver) => new AuthorizationClient(resolver.resolve(apiClientToken)));
  }
  boot() {
    if (this.unsubscribePermissionsChanged)
      return Promise.resolve();
    const authz = this.app.container.resolve(authorizationClientToken);
    const realtime = this.app.container.resolve(realtimeClientToken);
    const barrier = watchReadiness(realtime, [
      AUTHORIZATION_PERMISSIONS_CHANGED_TOPIC,
      AUTHORIZATION_GLOBAL_PERMISSIONS_CHANGED_TOPIC
    ], {
      onEvent: () => authz.invalidate(),
      onRecovery: () => authz.invalidate()
    });
    authz.waitForRealtime(barrier.wait);
    this.unsubscribePermissionsChanged = barrier.close;
    this.releaseReadiness = () => authz.waitForRealtime(() => Promise.resolve());
    return Promise.resolve();
  }
  shutdown() {
    var _a, _b;
    (_a = this.unsubscribePermissionsChanged) == null ? void 0 : _a.call(this);
    this.unsubscribePermissionsChanged = void 0;
    (_b = this.releaseReadiness) == null ? void 0 : _b.call(this);
    this.releaseReadiness = void 0;
    return Promise.resolve();
  }
};
function authorizationSettingsProvider(options) {
  return class AuthorizationSettingsServiceProvider extends ServiceProvider {
    constructor() {
      super(...arguments);
      __publicField(this, "name", "@nocobase/app-plugin-authorization/client/settings");
    }
    register() {
      this.app.container.singleton(authorizationSettingsToken, () => {
        const settings = new AuthorizationSettings(options);
        settings.pageTabs.add({
          key: ROLES_TAB,
          title: { key: "settings.roles", ns: AUTHORIZATION_NAMESPACE },
          order: 10,
          path: "/roles",
          authz: {
            resource: { type: "settings", id: "authorization.permission-sets" },
            action: "read"
          }
        });
        settings.pageTabs.add({
          key: DATA_RULES_TAB,
          title: { key: "settings.dataRules", ns: AUTHORIZATION_NAMESPACE },
          order: 20,
          path: "/default-access",
          authz: {
            resource: { type: "settings", id: "authorization.default-access" },
            action: "read"
          }
        });
        settings.pageTabs.add({
          key: PERMISSION_CHECK_TAB,
          title: {
            key: "settings.permissionCheck.title",
            ns: AUTHORIZATION_NAMESPACE
          },
          order: 30,
          path: "/permission-check",
          authz: "unrestricted"
        });
        return settings;
      });
    }
  };
}
function serviceProviders(options) {
  return [AuthorizationServiceProvider, authorizationSettingsProvider(options)];
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/plugin.js
var authorization = defineClientPlugin({
  packageName: "@nocobase/app-plugin-authorization",
  locales: locales_default,
  serviceProviders: (options) => serviceProviders(options),
  reactProviders: (options) => authorizationReactProviders(options),
  routes: (options) => options.routes === false ? [] : [authorizationSettingsRoutes()]
});
var plugin_default = authorization;

export {
  AuthorizationClient,
  plugin_default
};
//# sourceMappingURL=chunk-5Q3KG4YV.js.map
