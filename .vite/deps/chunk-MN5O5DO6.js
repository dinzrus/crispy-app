import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/header-actions.js
var HEADER_ACTION_NAME_PATTERN = /^[a-z0-9][a-z0-9._-]*$/i;
function badgeCount(badge) {
  const count = badge == null ? void 0 : badge.count;
  return typeof count === "number" && Number.isFinite(count) && count > 0 ? Math.floor(count) : 0;
}
function defineHeaderActions(actions) {
  return Object.freeze(actions.map((action) => {
    var _a;
    const name = normalizeHeaderActionName(action.name);
    if (typeof action.component !== "function" && !isExoticComponent(action.component))
      throw new Error(`Header action "${name}" must define a component.`);
    if (action.auth !== void 0 && action.auth !== "required" && action.auth !== "optional")
      throw new Error(`Header action "${name}" auth must be "required" or "optional".`);
    assertOrder(action.order, name);
    assertPlacement(action.placement, name);
    assertBadge(action.badge, name);
    const routeId = (_a = action.routeId) == null ? void 0 : _a.trim();
    if (action.routeId !== void 0 && !routeId)
      throw new Error(`Header action "${name}" routeId must not be empty.`);
    return Object.freeze({
      ...action,
      name,
      ...routeId ? { routeId } : {}
    });
  }));
}
function defineHeaderActionOverrides(overrides) {
  return Object.freeze(overrides.map((override) => {
    const name = normalizeHeaderActionName(override.name);
    if (override.hidden === true) {
      const { name: _name, hidden: _hidden, ...rest } = override;
      if (Object.keys(rest).length)
        throw new Error(`Header action override "${name}" cannot both hide the action and replace it.`);
    } else {
      if (override.component !== void 0 && typeof override.component !== "function" && !isExoticComponent(override.component))
        throw new Error(`Header action override "${name}" component must be a component.`);
      assertOrder(override.order, name);
      assertPlacement(override.placement, name);
      assertBadge(override.badge, name);
    }
    return Object.freeze({ ...override, name });
  }));
}
function resolveHeaderActions(contributions) {
  var _a;
  const host = contributions.find(({ source }) => source === "application");
  const byName = /* @__PURE__ */ new Map();
  for (const contribution of contributions)
    for (const action of defineHeaderActions(contribution.headerActions ?? [])) {
      const previous = byName.get(action.name);
      if (previous)
        throw new Error(`Header action "${action.name}" from "${contribution.packageName}" is already registered by "${previous.packageName}".`);
      const routeId = host && ((_a = action.routeId) == null ? void 0 : _a.startsWith("app:")) ? host.packageName + action.routeId.slice("app".length) : action.routeId;
      byName.set(action.name, Object.freeze({
        name: action.name,
        order: action.order ?? 0,
        ...action.placement ? { placement: action.placement } : {},
        component: action.component,
        auth: action.auth ?? "required",
        ...routeId ? { routeId } : {},
        ...action.badge ? { badge: action.badge } : {},
        packageName: contribution.packageName,
        source: contribution.source
      }));
    }
  return sortHeaderActions([...byName.values()]);
}
function applyHeaderActionOverrides(actions, overrides) {
  const byName = new Map(actions.map((action) => [action.name, action]));
  const seen = /* @__PURE__ */ new Set();
  for (const override of defineHeaderActionOverrides(overrides)) {
    if (seen.has(override.name))
      throw new Error(`Header action "${override.name}" is overridden more than once.`);
    seen.add(override.name);
    const action = byName.get(override.name);
    if (!action)
      throw new Error(`Header action override references missing header action "${override.name}".`);
    if (override.hidden === true) {
      byName.delete(override.name);
      continue;
    }
    byName.set(override.name, Object.freeze({
      ...action,
      ...override.component ? { component: override.component } : {},
      ...override.placement ? { placement: override.placement } : {},
      ...override.order !== void 0 ? { order: override.order } : {},
      ...override.badge ? { badge: override.badge } : {}
    }));
  }
  return sortHeaderActions(actions.flatMap((action) => byName.get(action.name) ?? []));
}
function sortHeaderActions(actions) {
  return Object.freeze([...actions].sort((left, right) => left.order - right.order));
}
function normalizeHeaderActionName(name) {
  const normalized = typeof name === "string" ? name.trim() : "";
  if (!normalized)
    throw new Error("A header action must define a non-empty name.");
  if (!HEADER_ACTION_NAME_PATTERN.test(normalized))
    throw new Error(`Header action name "${normalized}" contains unsupported characters.`);
  return normalized;
}
function assertPlacement(placement, name) {
  if (placement !== void 0 && placement !== "auto" && placement !== "beforeAccount")
    throw new Error(`Header action "${name}" has an unsupported placement.`);
}
function assertOrder(order, name) {
  if (order !== void 0 && (typeof order !== "number" || !Number.isFinite(order)))
    throw new Error(`Header action "${name}" order must be a finite number.`);
}
function assertBadge(badge, name) {
  if (badge !== void 0 && typeof badge !== "function")
    throw new Error(`Header action "${name}" badge must be a hook function.`);
}
function isExoticComponent(component) {
  return typeof component === "object" && component !== null && "$$typeof" in component;
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/layout-extensions.js
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/application-context.js
var import_react = __toESM(require_react(), 1);
var ClientApplicationContext = (0, import_react.createContext)(void 0);

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/layout-extensions.js
var LAYOUT_EXTENSION_NAME_PATTERN = /^[a-z0-9][a-z0-9._-]*$/i;
function isComponent(value) {
  return typeof value === "function" || typeof value === "object" && value !== null && "$$typeof" in value;
}
function defineLayoutExtensions(extensions) {
  return Object.freeze(extensions.map((extension) => {
    const name = typeof extension.name === "string" ? extension.name.trim() : "";
    if (!name || !LAYOUT_EXTENSION_NAME_PATTERN.test(name))
      throw new Error(`Layout extension name "${String(extension.name)}" must be letters, digits, dots, dashes or underscores.`);
    if (!extension.provider && !extension.aside)
      throw new Error(`Layout extension "${name}" must define a provider, an aside or both.`);
    if (extension.provider && !isComponent(extension.provider))
      throw new Error(`Layout extension "${name}" provider must be a component.`);
    if (extension.aside && !isComponent(extension.aside))
      throw new Error(`Layout extension "${name}" aside must be a component.`);
    return Object.freeze({ ...extension, name });
  }));
}
function resolveLayoutExtensions(contributions) {
  const byName = /* @__PURE__ */ new Map();
  for (const contribution of contributions)
    for (const extension of defineLayoutExtensions(contribution.layoutExtensions ?? [])) {
      const previous = byName.get(extension.name);
      if (previous)
        throw new Error(`Layout extension "${extension.name}" from "${contribution.packageName}" is already registered by "${previous.packageName}".`);
      byName.set(extension.name, Object.freeze({
        ...extension,
        packageName: contribution.packageName,
        source: contribution.source
      }));
    }
  return Object.freeze([...byName.values()]);
}
var NO_EXTENSIONS = Object.freeze([]);
function useLayoutExtensions() {
  var _a;
  return ((_a = (0, import_react2.useContext)(ClientApplicationContext)) == null ? void 0 : _a.runtime.layoutExtensions) ?? NO_EXTENSIONS;
}
function AppLayoutProviders({ children }) {
  const extensions = useLayoutExtensions();
  return extensions.reduceRight((inner, extension) => extension.provider ? (0, import_react2.createElement)(extension.provider, { key: extension.name }, inner) : inner, (0, import_react2.createElement)(import_react2.Fragment, null, children));
}
function AppAsideOutlet() {
  const extensions = useLayoutExtensions().filter((extension) => extension.aside);
  if (!extensions.length)
    return null;
  return (0, import_react2.createElement)(import_react2.Fragment, null, ...extensions.map((extension) => (0, import_react2.createElement)(extension.aside, { key: extension.name })));
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/namespace.js
var APP_CLIENT_NAMESPACE = "@nocobase/app-client";

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/plugins.js
var CONTRIBUTION_NAME_PATTERN = /^[a-z0-9][a-z0-9._-]*$/i;
var RESERVED_APPLICATION_ROUTE_PATHS = /* @__PURE__ */ new Set([
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password"
]);
var SYSTEM_SETTINGS_ROUTE_PATH = "/settings";
var PERSONAL_SETTINGS_ROUTE_PATH = "/me";
var SYSTEM_SETTINGS_CATEGORIES = Object.freeze({
  /** Who can sign in and what they may do: users, authentication, roles and permissions, API keys. */
  account: "account",
  /** What runs without anyone clicking: workflows, approvals, scheduled jobs. */
  automation: "automation",
  /** Messages sent and received: notifications, mailboxes. */
  messages: "messages",
  /** Agents and what they use: agents, runners, skills, models, usage, knowledge. */
  ai: "ai",
  /** What the application stores: databases, files. */
  data: "data",
  /** The application's own configuration and runtime: plugins, languages, configuration, cluster, logs, deployment. */
  system: "system",
  /** Pages that fit no other category. */
  other: "other"
});
var PERSONAL_SETTINGS_CATEGORIES = Object.freeze({
  account: "account",
  integrations: "integrations",
  preferences: "account",
  messages: "account",
  other: "account"
});
var FALLBACK_SETTINGS_CATEGORY = {
  systemSettings: "other",
  personalSettings: "account"
};
var BUILT_IN_SETTINGS_CATEGORIES = Object.freeze({
  systemSettings: Object.freeze([
    [SYSTEM_SETTINGS_CATEGORIES.account, 100],
    [SYSTEM_SETTINGS_CATEGORIES.automation, 200],
    [SYSTEM_SETTINGS_CATEGORIES.messages, 300],
    [SYSTEM_SETTINGS_CATEGORIES.ai, 400],
    [SYSTEM_SETTINGS_CATEGORIES.data, 500],
    [SYSTEM_SETTINGS_CATEGORIES.system, 600],
    [SYSTEM_SETTINGS_CATEGORIES.other, 900]
  ]),
  personalSettings: Object.freeze([
    [PERSONAL_SETTINGS_CATEGORIES.account, 100],
    [PERSONAL_SETTINGS_CATEGORIES.integrations, 200]
  ])
});
var SETTINGS_SURFACES = Object.freeze({
  systemSettings: Object.freeze({
    path: SYSTEM_SETTINGS_ROUTE_PATH,
    define: "defineSystemSettingsRoutes()",
    label: "system settings",
    categoryPrefix: "system-settings:",
    titlePrefix: "settings.categories."
  }),
  personalSettings: Object.freeze({
    path: PERSONAL_SETTINGS_ROUTE_PATH,
    define: "definePersonalSettingsRoutes()",
    label: "personal settings",
    categoryPrefix: "personal-settings:",
    titlePrefix: "settings.personal.categories."
  })
});
function isSettingsSurface(surface) {
  return surface === "systemSettings" || surface === "personalSettings";
}
function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
function defineFunctionOf(surface) {
  return surface === "app" ? "defineAppRoutes()" : SETTINGS_SURFACES[surface].define;
}
function compareNavigationOrder(left, right) {
  var _a, _b;
  return (((_a = left.navigation) == null ? void 0 : _a.order) ?? 0) - (((_b = right.navigation) == null ? void 0 : _b.order) ?? 0);
}
function defineClientPlugin(definition) {
  const packageName = normalizePackageName(definition.packageName);
  return (options) => {
    const resolvedOptions = options ?? {};
    const overrides = definition.routeComponentOverrides ? definition.routeComponentOverrides(resolvedOptions) : [];
    return Object.freeze({
      packageName,
      serviceProviders: Object.freeze(resolveServiceProviders(definition.serviceProviders, resolvedOptions)),
      routes: Object.freeze(normalizeRouteContributions(resolveContribution(definition.routes, resolvedOptions))),
      reactProviders: defineClientReactProviders(resolveContribution(definition.reactProviders, resolvedOptions) ?? []),
      locales: definition.locales,
      headerActions: defineHeaderActions(resolveContribution(definition.headerActions, resolvedOptions) ?? []),
      layoutExtensions: defineLayoutExtensions(resolveContribution(definition.layoutExtensions, resolvedOptions) ?? []),
      routeComponentOverrides: defineClientRouteComponentOverrides(overrides),
      options: resolvedOptions
    });
  };
}
function defineClientPlugins(registrations) {
  const seen = /* @__PURE__ */ new Set();
  const plugins = [];
  const routeComponentOverrides = [];
  for (const plugin of registrations) {
    if (seen.has(plugin.packageName)) {
      throw new Error(`Client plugin "${plugin.packageName}" is registered more than once.`);
    }
    seen.add(plugin.packageName);
    plugins.push(plugin);
    routeComponentOverrides.push(...plugin.routeComponentOverrides);
  }
  return Object.freeze({
    plugins: Object.freeze(plugins),
    routeComponentOverrides: Object.freeze(routeComponentOverrides)
  });
}
function resolveContribution(contribution, options) {
  return typeof contribution === "function" ? contribution(options) : contribution;
}
function resolveServiceProviders(contribution, options) {
  const providers = resolveContribution(contribution, options) ?? [];
  return providers;
}
function defineAppRoutes(routes, options = {}) {
  return Object.freeze({
    parent: "app",
    routes: freezeNavigationRoutes(routes),
    ...options.layout !== void 0 ? { layout: options.layout } : {},
    ...options.disabled ? { disabled: true } : {}
  });
}
function defineSystemSettingsRoutes(routes, options = {}) {
  return Object.freeze({
    parent: "systemSettings",
    routes: freezeNavigationRoutes(routes),
    ...options.disabled ? { disabled: true } : {}
  });
}
function definePersonalSettingsRoutes(routes, options = {}) {
  return Object.freeze({
    parent: "personalSettings",
    routes: freezeNavigationRoutes(routes),
    ...options.disabled ? { disabled: true } : {}
  });
}
function defineSettingsCategories(surface, categories) {
  if (!isSettingsSurface(surface))
    throw new Error(`defineSettingsCategories() takes "systemSettings" or "personalSettings", not "${String(surface)}".`);
  const frozen = Object.freeze(Object.fromEntries(Object.entries(categories).map(([id, override]) => {
    if (id === FALLBACK_SETTINGS_CATEGORY[surface] && override.hidden)
      throw new Error(`The ${SETTINGS_SURFACES[surface].label} category "${FALLBACK_SETTINGS_CATEGORY[surface]}" cannot be hidden.`);
    return [id, Object.freeze({ ...override })];
  })));
  return Object.freeze({
    parent: surface,
    routes: Object.freeze([]),
    categories: frozen
  });
}
function isSystemSettingsRoute(route) {
  return route.surface === "systemSettings";
}
function isPersonalSettingsRoute(route) {
  return route.surface === "personalSettings";
}
function freezeNavigationRoutes(routes) {
  return Object.freeze(routes.map((route) => Object.freeze({
    ...route,
    ...route.navigation ? { navigation: Object.freeze({ ...route.navigation }) } : {},
    ...route.children ? { children: freezeNavigationRoutes(route.children) } : {}
  })));
}
function isDevelopment() {
  var _a;
  return !((_a = import.meta.env) == null ? void 0 : _a.PROD);
}
function defineClientRouteComponentOverrides(overrides) {
  return Object.freeze(overrides.map((override) => Object.freeze({
    ...override,
    routeId: normalizeRouteOverrideId(override.routeId),
    componentEntry: normalizeOptionalComponentEntry(override.componentEntry, override.routeId)
  })));
}
function defineClientSourceExtension(extension) {
  const name = extension.name.trim();
  if (!name) {
    throw new Error("A client source extension must define a non-empty name.");
  }
  return Object.freeze({
    ...extension,
    name,
    routeComponentOverrides: extension.routeComponentOverrides ? defineClientRouteComponentOverrides(extension.routeComponentOverrides) : void 0
  });
}
function normalizeRouteOverrideId(routeId) {
  const normalized = routeId.trim();
  if (!normalized) {
    throw new Error("A client route component override must define a non-empty routeId.");
  }
  return normalized;
}
function defineClientReactProviders(reactProviders) {
  return Object.freeze(reactProviders.map((reactProvider) => Object.freeze({
    ...reactProvider,
    before: freezeOptionalList(reactProvider.before),
    after: freezeOptionalList(reactProvider.after)
  })));
}
function resolveAppClientContributions(contributions, options = {}) {
  var _a;
  const routeIds = /* @__PURE__ */ new Map();
  const claimedPaths = /* @__PURE__ */ new Map();
  const reactProviders = [];
  const reactProviderIds = /* @__PURE__ */ new Set();
  const inputs = [];
  const excludedRoutes = /* @__PURE__ */ new Map();
  function rememberDisabled(packageName, routes2) {
    for (const route of routes2) {
      excludedRoutes.set(routeIdFor(route.name, packageName), route.componentLoader ? "page" : "group");
      if (route.children)
        rememberDisabled(packageName, route.children);
    }
  }
  const disabledRouteIds = /* @__PURE__ */ new Set();
  function rememberDisabledIds(packageName, routes2) {
    for (const route of routes2) {
      if (!("category" in route && route.category === true))
        disabledRouteIds.add(routeIdFor(route.name, packageName));
      if (route.children)
        rememberDisabledIds(packageName, route.children);
    }
  }
  for (const contribution of contributions) {
    const packageName = normalizePackageName(contribution.packageName);
    const source = normalizeContributionSource(contribution.source);
    const routeContributions = normalizeRouteContributions(contribution.routes);
    for (const routeContribution of routeContributions) {
      const surface = routeContribution.parent;
      if (surface !== "app" && !isSettingsSurface(surface)) {
        throw new Error(`Plugin "${packageName}" contributed routes to unsupported parent "${String(surface)}"; declare them with defineAppRoutes(), defineSystemSettingsRoutes() or definePersonalSettingsRoutes().`);
      }
      const layout = normalizeRouteLayout("layout" in routeContribution ? routeContribution.layout : void 0, surface, `Route contribution from "${packageName}"`);
      if (routeContribution.disabled)
        rememberDisabledIds(packageName, routeContribution.routes);
      if (surface === "systemSettings" && options.systemSettingsRoutes === false || surface === "personalSettings" && options.personalSettingsRoutes === false) {
        rememberDisabled(packageName, routeContribution.routes);
        continue;
      }
      const categories = "categories" in routeContribution ? routeContribution.categories : void 0;
      if (categories && source !== "application")
        throw new Error(`Plugin "${packageName}" cannot change settings categories; only the application registers defineSettingsCategories().`);
      inputs.push({
        definitions: routeContribution.routes,
        packageName,
        source,
        surface,
        layout,
        ...categories ? { categories } : {}
      });
    }
    for (const reactProvider of contribution.reactProviders ?? []) {
      const registeredReactProvider = createRegisteredReactProvider(packageName, source, reactProvider);
      if (reactProviderIds.has(registeredReactProvider.id)) {
        throw new Error(`Plugin "${packageName}" defined duplicate client reactProvider name "${registeredReactProvider.name}".`);
      }
      reactProviderIds.add(registeredReactProvider.id);
      reactProviders.push(registeredReactProvider);
    }
  }
  const excludedRouteIds = ((_a = options.excludedRouteIds) == null ? void 0 : _a.length) ? new Set(options.excludedRouteIds.map((id) => id.trim()).filter(Boolean)) : void 0;
  const tree = assembleRoutes(inputs, excludedRouteIds);
  const prunedRouteIds = disabledRouteIds.size ? /* @__PURE__ */ new Set([...excludedRouteIds ?? [], ...disabledRouteIds]) : excludedRouteIds;
  const roots = prunedRouteIds ? excludeRoutes(tree, prunedRouteIds, excludedRoutes) : tree;
  if (excludedRouteIds && isDevelopment()) {
    const packages = new Set(contributions.map(({ packageName }) => packageName.trim()));
    for (const id of excludedRouteIds) {
      const separator = id.indexOf(":");
      if (separator < 1)
        continue;
      const packageName = id.slice(0, separator);
      if (packages.has(packageName) && !excludedRoutes.has(id))
        console.warn(`excludedRouteIds references missing route "${id}" from registered package "${packageName}".`);
    }
  }
  const routes = Object.freeze([
    ...resolveRouteTree(roots.filter((node) => node.surface === "app"), { parentPath: "", surface: "app", ids: routeIds, claimed: claimedPaths }),
    ...["systemSettings", "personalSettings"].flatMap((surface) => resolveRouteTree(roots.filter((node) => node.surface === surface), {
      parentPath: SETTINGS_SURFACES[surface].path,
      surface,
      ids: routeIds,
      claimed: claimedPaths
    }))
  ]);
  for (const id of routeIds.keys())
    excludedRoutes.delete(id);
  return Object.freeze({
    routes,
    ...excludedRoutes.size ? { excludedRoutes } : {},
    reactProviders: sortReactProviders(reactProviders)
  });
}
function assembleRoutes(inputs, excludedRouteIds) {
  var _a;
  const roots = [];
  const groups = /* @__PURE__ */ new Map();
  const pending = [];
  const all = [];
  const categoryKey = (surface, id) => `${SETTINGS_SURFACES[surface].categoryPrefix}${id}`;
  for (const surface of ["systemSettings", "personalSettings"]) {
    if (!inputs.some((input) => input.surface === surface))
      continue;
    for (const [id, order] of BUILT_IN_SETTINGS_CATEGORIES[surface]) {
      const node = {
        definition: Object.freeze({
          name: `${surface}.${id}`,
          navigation: Object.freeze({
            title: `${SETTINGS_SURFACES[surface].titlePrefix}${id}`,
            order
          }),
          children: Object.freeze([]),
          category: true
        }),
        packageName: APP_CLIENT_NAMESPACE,
        source: "application",
        surface,
        children: [],
        category: id,
        builtIn: true
      };
      groups.set(categoryKey(surface, id), node);
      roots.push(node);
      all.push(node);
    }
  }
  for (const input of inputs) {
    const settings = isSettingsSurface(input.surface) ? input.surface : void 0;
    const copy = (definition, nested) => {
      if (nested && definition.parent !== void 0)
        throw new Error(`app route "${definition.name}" cannot declare parent inside children.`);
      const isGroup = !definition.componentLoader;
      const declaresCategory = "category" in definition && definition.category !== void 0;
      const declaresKind = "kind" in definition && definition.kind !== void 0;
      if (!settings && (declaresCategory || declaresKind))
        throw new Error(`app route "${definition.name}" from "${input.packageName}" cannot declare category or kind; they belong to settings routes.`);
      if (declaresCategory && definition.category !== true)
        throw new Error(`Settings route "${definition.name}" from "${input.packageName}" must declare category: true or leave it out.`);
      if (declaresKind && definition.kind !== "module")
        throw new Error(`Settings route "${definition.name}" from "${input.packageName}" must declare kind: 'module' or leave it out.`);
      const isCategory = declaresCategory;
      if (settings && isCategory) {
        if (!isGroup || nested || definition.parent !== void 0)
          throw new Error(`${capitalize(SETTINGS_SURFACES[settings].label)} category "${definition.name}" from "${input.packageName}" must be a group declared at the root, without parent.`);
        if (declaresKind)
          throw new Error(`${capitalize(SETTINGS_SURFACES[settings].label)} category "${definition.name}" from "${input.packageName}" cannot also be a module.`);
        if (definition.path !== void 0 || definition.breadcrumb !== void 0)
          throw new Error(`${capitalize(SETTINGS_SURFACES[settings].label)} category "${definition.name}" from "${input.packageName}" cannot declare path or breadcrumb; its pages keep their own paths.`);
      } else if (settings && isGroup && !declaresKind)
        throw new Error(`${capitalize(SETTINGS_SURFACES[settings].label)} group "${definition.name}" from "${input.packageName}" must declare category: true at the root to add a category, or kind: 'module' to show its pages as tabs.`);
      const node = {
        definition,
        packageName: input.packageName,
        source: input.source,
        surface: input.surface,
        contributionLayout: input.layout,
        ...definition.children ? { children: definition.children.map((child) => copy(child, true)) } : {}
      };
      all.push(node);
      if (isGroup) {
        const id = settings && isCategory ? categoryKey(settings, normalizeContributionName(definition.name, input.packageName, "route")) : routeIdFor(definition.name, input.packageName);
        const previous = groups.get(id);
        if (previous)
          throw new Error(settings && isCategory ? previous.builtIn ? `${capitalize(SETTINGS_SURFACES[settings].label)} category "${definition.name}" from plugin "${input.packageName}" is built in; join it with parent instead, or change how it shows with defineSettingsCategories().` : `${capitalize(SETTINGS_SURFACES[settings].label)} category "${definition.name}" from plugin "${input.packageName}" is already registered by "${previous.packageName}".` : `Client route group "${id}" from plugin "${input.packageName}" is already registered by "${previous.packageName}".`);
        if (settings && isCategory) {
          node.category = definition.name.trim();
          node.definition = Object.freeze({
            ...definition,
            name: `${settings}.${node.category}`
          });
        }
        groups.set(id, node);
      }
      return node;
    };
    for (const definition of input.definitions) {
      const node = copy(definition, false);
      if (definition.parent === void 0) {
        if (settings && !node.category && !definition.componentLoader)
          throw new Error(`${capitalize(SETTINGS_SURFACES[settings].label)} module "${definition.name}" from "${input.packageName}" must name its category with parent.`);
        roots.push(node);
      } else {
        const parent = definition.parent.trim();
        pending.push({
          node,
          parent: parent.includes(":") ? parent : settings ? categoryKey(settings, parent) : routeIdFor(parent, input.packageName),
          category: !parent.includes(":") && settings ? parent : void 0
        });
      }
    }
  }
  if (excludedRouteIds == null ? void 0 : excludedRouteIds.size) {
    for (const { category, definition, packageName } of roots) {
      if (category === void 0)
        continue;
      const id = routeIdFor(definition.name, packageName);
      if (excludedRouteIds.has(id))
        throw new Error(`excludedRouteIds cannot exclude shared settings category "${id}". Exclude its pages or modules by ID, or use defineSettingsCategories() to hide the category and move its pages to the fallback category.`);
    }
  }
  for (const input of inputs) {
    if (!input.categories || !isSettingsSurface(input.surface))
      continue;
    for (const [id, override] of Object.entries(input.categories)) {
      const node = groups.get(categoryKey(input.surface, id));
      if (!node) {
        if (isDevelopment())
          console.warn(`defineSettingsCategories() names ${SETTINGS_SURFACES[input.surface].label} category "${id}", which nobody declares; ignoring it.`);
        continue;
      }
      const navigation = node.definition.navigation;
      node.definition = Object.freeze({
        ...node.definition,
        navigation: Object.freeze({
          ...navigation,
          ...override.title !== void 0 ? { title: override.title } : {},
          ...override.order !== void 0 ? { order: override.order } : {}
        })
      });
      if (override.hidden)
        node.hidden = true;
    }
  }
  const fallback = (surface, route, packageName, reason) => {
    if (isDevelopment())
      console.warn(`${capitalize(SETTINGS_SURFACES[surface].label)} route "${route}" from "${packageName}" ${reason}; showing it under "${FALLBACK_SETTINGS_CATEGORY[surface]}".`);
    return groups.get(categoryKey(surface, FALLBACK_SETTINGS_CATEGORY[surface]));
  };
  for (const { node, parent, category } of pending) {
    let target = groups.get(parent);
    if (category !== void 0 && isSettingsSurface(node.surface)) {
      if (!target)
        target = fallback(node.surface, node.definition.name, node.packageName, `references unknown category "${category}"`);
      else if (target.hidden)
        target = fallback(node.surface, node.definition.name, node.packageName, `is in category "${category}", which the application hides`);
    }
    if (!target)
      throw new Error(`${node.surface} route "${node.definition.name}" from "${node.packageName}" references missing group "${parent}" (the target must be a group, not a page).`);
    if (target.surface !== node.surface)
      throw new Error(`${node.surface} route "${node.definition.name}" from "${node.packageName}" cannot join ${target.surface} group "${parent}"; declare it with ${defineFunctionOf(target.surface)}.`);
    if (!target.children)
      throw new Error(`app group "${parent}" must declare children.`);
    target.children.push(node);
  }
  for (const node of [...roots]) {
    if (!node.hidden || !isSettingsSurface(node.surface))
      continue;
    roots.splice(roots.indexOf(node), 1);
    if ((_a = node.children) == null ? void 0 : _a.length)
      groups.get(categoryKey(node.surface, FALLBACK_SETTINGS_CATEGORY[node.surface])).children.push(...node.children);
  }
  const visiting = /* @__PURE__ */ new Set();
  const visited = /* @__PURE__ */ new Set();
  const visit = (node) => {
    if (visiting.has(node))
      throw new Error(`Circular app parent relationship at "${node.definition.name}".`);
    if (visited.has(node))
      return;
    visiting.add(node);
    for (const child of node.children ?? [])
      visit(child);
    visiting.delete(node);
    visited.add(node);
  };
  for (const node of all)
    visit(node);
  const sort = (nodes) => {
    nodes.sort((a, b) => compareNavigationOrder(a.definition, b.definition));
    for (const node of nodes)
      if (node.children)
        sort(node.children);
  };
  sort(roots);
  return roots;
}
function excludeRoutes(nodes, excludedIds, excludedRoutes, excludeParent = false) {
  return nodes.flatMap((node) => {
    var _a;
    const { definition, packageName } = node;
    const id = routeIdFor(definition.name, packageName);
    const excluded = excludeParent || excludedIds.has(id);
    const children = node.children && excludeRoutes(node.children, excludedIds, excludedRoutes, excluded);
    const isPage = typeof definition.componentLoader === "function";
    const emptiedGroup = !isPage && ((_a = node.children) == null ? void 0 : _a.length) && !(children == null ? void 0 : children.length);
    if (excluded || emptiedGroup) {
      excludedRoutes.set(id, isPage ? "page" : "group");
      return [];
    }
    return [{ ...node, children }];
  });
}
function routeIdFor(name, packageName) {
  return `${packageName}:${normalizeContributionName(name, packageName, "route")}`;
}
function normalizeRouteContributions(contributions) {
  if (contributions === void 0) {
    return [];
  }
  return "parent" in contributions ? [contributions] : contributions;
}
function applyClientRouteComponentOverrides(routes, overrides) {
  var _a;
  const flatten = (nodes) => nodes.flatMap((node) => [node, ...flatten(node.children ?? [])]);
  const routesById = new Map(flatten(routes).map((route) => [route.id, route]));
  const loadersByRouteId = /* @__PURE__ */ new Map();
  const presentationsByRouteId = /* @__PURE__ */ new Map();
  for (const override of overrides) {
    const routeId = override.routeId.trim();
    if (!routeId) {
      throw new Error("A client route component override must define a non-empty routeId.");
    }
    if (loadersByRouteId.has(routeId)) {
      throw new Error(`Client route component "${routeId}" is overridden more than once.`);
    }
    if (!routesById.has(routeId)) {
      throw new Error(`Client route component override references missing route "${routeId}".`);
    }
    if (!((_a = routesById.get(routeId)) == null ? void 0 : _a.componentLoader))
      throw new Error(`Client route component override cannot target group "${routeId}".`);
    if (typeof override.componentLoader !== "function") {
      throw new Error(`Client route component override for "${routeId}" must define a componentLoader function.`);
    }
    loadersByRouteId.set(routeId, override.componentLoader);
    presentationsByRouteId.set(routeId, override.presentation === void 0 ? void 0 : normalizePresentation(override.presentation, routeId, routesById.get(routeId).packageName));
  }
  const replace = (nodes) => Object.freeze(nodes.map((route) => {
    const loader = loadersByRouteId.get(route.id);
    const presentation = presentationsByRouteId.get(route.id);
    const { presentation: _replaced, ...rest } = route;
    return Object.freeze({
      ...loader ? rest : route,
      ...loader ? {
        componentLoader: wrapRouteComponentLoader(loader, route.id),
        ...presentation ? { presentation } : {}
      } : {},
      ...route.children ? { children: replace(route.children) } : {}
    });
  }));
  return replace(routes);
}
function freezeOptionalList(values) {
  return values ? Object.freeze([...values]) : void 0;
}
function normalizeOptionalComponentEntry(componentEntry, routeId) {
  if (componentEntry === void 0) {
    return void 0;
  }
  const normalized = componentEntry.trim();
  if (!normalized) {
    throw new Error(`Client route component override for "${routeId}" must define a non-empty componentEntry when provided.`);
  }
  return normalized;
}
function normalizePackageName(packageName) {
  const normalized = packageName.trim();
  if (!normalized) {
    throw new Error("A client contribution must define a package name.");
  }
  return normalized;
}
function normalizeContributionSource(source) {
  return source ?? "plugin";
}
function normalizeTitle(title, id, packageName) {
  const normalized = title.trim();
  if (!normalized) {
    throw new Error(`Client route "${id}" from plugin "${packageName}" must define a non-empty title.`);
  }
  return normalized;
}
var ROUTE_PRESENTATION_KINDS = /* @__PURE__ */ new Set([
  "content",
  "child-page",
  "dialog",
  "drawer"
]);
function normalizePresentation(presentation, id, packageName) {
  var _a;
  const kind = presentation == null ? void 0 : presentation.kind;
  if (typeof kind !== "string" || !ROUTE_PRESENTATION_KINDS.has(kind))
    throw new Error(`Client route "${id}" presentation must be one of content, child-page, dialog or drawer.`);
  const overlay = kind === "dialog" || kind === "drawer";
  if (!overlay) {
    if (presentation.title !== void 0 || presentation.namespace !== void 0)
      throw new Error(`Client route "${id}" presentation "${kind}" cannot declare a title or namespace.`);
    return Object.freeze({ kind });
  }
  if (typeof presentation.title !== "string")
    throw new Error(`Client route "${id}" presentation "${kind}" must define a title.`);
  const namespace = (_a = presentation.namespace) == null ? void 0 : _a.trim();
  if (presentation.namespace !== void 0 && !namespace)
    throw new Error(`Client route "${id}" presentation namespace must not be empty.`);
  return Object.freeze({
    kind,
    title: normalizeTitle(presentation.title, id, packageName),
    ...namespace ? { namespace } : {}
  });
}
function normalizeNavigation(navigation, id, packageName) {
  const { description, ...rest } = navigation;
  const trimmed = description == null ? void 0 : description.trim();
  if (navigation.badge !== void 0 && typeof navigation.badge !== "function")
    throw new Error(`Client route "${id}" from plugin "${packageName}" navigation badge must be a hook function.`);
  return Object.freeze({
    ...rest,
    title: normalizeTitle(navigation.title, id, packageName),
    // A blank description is no description, so an overview never shows an empty line.
    ...trimmed ? { description: trimmed } : {}
  });
}
function resolveRouteTree(nodes, context) {
  const { parentPath, parentAuth, ids, claimed } = context;
  return Object.freeze(nodes.map(resolveNode));
  function resolveNode(node) {
    const { definition: route, packageName, source } = node;
    const name = normalizeContributionName(route.name, packageName, "route");
    const id = `${packageName}:${name}`;
    const isPage = typeof route.componentLoader === "function";
    if ("componentLoader" in route && !isPage)
      throw new Error(`Client route "${id}" must define a componentLoader function.`);
    if (!isPage && !route.children)
      throw new Error(`Client route "${id}" must define a componentLoader function.`);
    if (!isPage && !route.navigation)
      throw new Error(`Client route group "${id}" must define navigation.`);
    const rawPath = route.path;
    if (isPage && rawPath === void 0)
      throw new Error(`Client route "${id}" must define a path.`);
    const relative = rawPath === void 0 ? "" : normalizeRoutePath(parentPath ? "/" + rawPath.replace(/^\/+/, "") : rawPath, packageName, name);
    const path = `${parentPath.replace(/\/$/, "")}${relative === "/" && parentPath ? "" : relative}` || "/";
    const declaredAuth = "auth" in route ? route.auth : void 0;
    if (parentAuth && declaredAuth && parentAuth !== declaredAuth)
      throw new Error(`Client route "${id}" cannot change inherited auth "${parentAuth}".`);
    const auth = normalizeRouteAuth(parentAuth ?? declaredAuth, packageName, name);
    const declaredLayout = normalizeRouteLayout(route.layout, context.surface, `Client route "${id}"`);
    if (declaredLayout && auth !== "required")
      throw new Error(`Client route "${id}" requires auth "required" to declare layout.`);
    const layout = auth === "required" ? declaredLayout ?? context.parentLayout ?? node.contributionLayout : void 0;
    if (context.hasAncestorPage && layout !== context.parentLayout)
      throw new Error(`Client route "${id}" must share its ancestor page's layout.`);
    if (isPage && path === "/" && source !== "application")
      throw new Error(`Client route "${name}" from plugin "${packageName}" cannot use reserved application root path "/".`);
    if (RESERVED_APPLICATION_ROUTE_PATHS.has(path.toLowerCase()) && auth !== "guest")
      throw new Error(`Client route "${name}" cannot use reserved path "${path}" unless auth is "guest".`);
    const navigation = route.navigation ? normalizeNavigation(route.navigation, id, packageName) : void 0;
    const declaredPresentation = "presentation" in route ? route.presentation : void 0;
    if (declaredPresentation !== void 0 && !isPage)
      throw new Error(`Client route group "${id}" cannot declare presentation.`);
    const presentation = declaredPresentation === void 0 ? void 0 : normalizePresentation(declaredPresentation, id, packageName);
    if (navigation && isPage && path.split("/").some((segment) => segment.startsWith(":") || segment.includes("*")))
      throw new Error(`Client route "${id}" navigation requires a static path.`);
    const breadcrumb = route.breadcrumb ? Object.freeze({
      ...route.breadcrumb,
      title: normalizeTitle(route.breadcrumb.title, id, packageName)
    }) : void 0;
    if (isPage) {
      const signature = createRoutePathSignature(path);
      const previous = claimed.get(signature);
      if (previous)
        throw new Error(`Client route path "${path}" from plugin "${packageName}" conflicts with route "${previous.id}" at "${previous.path}"; already registered.`);
      claimed.set(signature, { id, path, packageName });
    }
    if (ids.has(id)) {
      throw new Error(`Plugin "${packageName}" defined duplicate client route name "${name}".`);
    }
    ids.set(id, packageName);
    const authz = normalizeRouteAuthz(route, id, path, isPage, auth, context);
    return Object.freeze({
      id,
      name,
      path,
      auth,
      ...layout ? { layout } : {},
      packageName,
      source,
      ...context.surface !== "app" ? { surface: context.surface } : {},
      ...node.category !== void 0 ? { kind: "category", category: node.category } : "kind" in route && route.kind === "module" ? { kind: "module" } : {},
      ...breadcrumb ? { breadcrumb } : {},
      ...navigation ? { navigation } : {},
      ...presentation ? { presentation } : {},
      authz,
      ...isPage ? {
        componentLoader: wrapRouteComponentLoader(route.componentLoader, id)
      } : {},
      ...node.children ? {
        children: resolveRouteTree(node.children, {
          ...context,
          parentPath: path,
          parentAuth: auth,
          parentLayout: layout,
          hasAncestorPage: isPage || context.hasAncestorPage,
          ancestorAuthz: isPage ? authz : context.ancestorAuthz
        })
      } : {}
    });
  }
}
function normalizeRouteLayout(layout, surface, label) {
  if (layout === void 0)
    return void 0;
  if (layout !== "none" && layout !== "fullWidth")
    throw new Error(`${label} must use layout "none" or "fullWidth", or leave it out.`);
  if (surface === "app" || surface === "systemSettings" && layout === "fullWidth")
    return layout;
  throw new Error(surface === "systemSettings" ? `${label} can only declare layout "fullWidth" in defineSystemSettingsRoutes().` : `${label} can only declare layout in defineAppRoutes() or "fullWidth" in defineSystemSettingsRoutes().`);
}
function normalizeRouteAuthz(route, id, path, isPage, auth, context) {
  if ("access" in route) {
    throw new Error(`Client route "${id}" uses removed access; declare authz instead.`);
  }
  const value = "authz" in route ? route.authz : void 0;
  if (value !== void 0) {
    if (!isPage)
      throw new Error(`Client route group "${id}" cannot declare authz.`);
    if (value === "skip" || value === "unrestricted")
      return value;
    if (!value || typeof value !== "object" || !("resource" in value) || !value.resource || typeof value.resource !== "object" || typeof value.resource.type !== "string" || !value.resource.type.trim() || typeof value.resource.id !== "string" || !value.resource.id.trim() || typeof value.action !== "string" || !value.action.trim())
      throw new Error(`Client route "${id}" must use authz "skip", "unrestricted" or { resource: { type, id }, action }.`);
    return Object.freeze({
      resource: Object.freeze({ ...value.resource }),
      action: value.action
    });
  }
  if (!isPage)
    return "skip";
  if (context.ancestorAuthz !== void 0)
    return context.ancestorAuthz;
  if (context.surface === "personalSettings" && auth === "required")
    return "skip";
  const fallback = auth !== "required" ? "skip" : "unrestricted";
  if (isDevelopment())
    console.warn(`Client route "${id}" at "${path}" does not declare authz; using "${fallback}". Declare authz on this page: { resource: { type, id }, action } or "skip".`);
  return fallback;
}
function normalizeRouteAuth(auth, packageName, routeName) {
  const normalized = auth ?? "required";
  if (normalized !== "required" && normalized !== "guest" && normalized !== "optional") {
    throw new Error(`Client route "${routeName}" from plugin "${packageName}" must use auth "required", "guest", or "optional".`);
  }
  return normalized;
}
function createRegisteredReactProvider(packageName, source, reactProvider) {
  const name = normalizeContributionName(reactProvider.name, packageName, "reactProvider");
  if (!reactProvider.component) {
    throw new Error(`Client reactProvider "${name}" from plugin "${packageName}" must define a component.`);
  }
  const layer = normalizeReactProviderLayer(reactProvider.layer, source, packageName, name);
  return Object.freeze({
    id: `${packageName}:${name}`,
    name,
    packageName,
    source,
    layer,
    component: reactProvider.component,
    before: normalizeReactProviderTargets(reactProvider.before, packageName, name),
    after: normalizeReactProviderTargets(reactProvider.after, packageName, name)
  });
}
function normalizeReactProviderLayer(layer, source, packageName, reactProviderName) {
  const normalized = layer ?? (source === "application" ? "application" : "extension");
  if (normalized !== "root" && normalized !== "application" && normalized !== "extension") {
    throw new Error(`Client reactProvider "${reactProviderName}" from "${packageName}" uses unsupported layer "${String(layer)}".`);
  }
  if (source === "plugin" && normalized !== "extension") {
    throw new Error(`Client reactProvider "${reactProviderName}" from plugin "${packageName}" cannot use layer "${normalized}"; plugin reactProviders must use layer "extension".`);
  }
  if (source === "application" && normalized === "extension") {
    throw new Error(`Client reactProvider "${reactProviderName}" from application "${packageName}" cannot use layer "extension"; application reactProviders must use layer "root" or "application".`);
  }
  return normalized;
}
function normalizeContributionName(name, packageName, type) {
  const normalized = name.trim();
  if (!normalized) {
    throw new Error(`Client ${type} from plugin "${packageName}" must define a non-empty name.`);
  }
  if (!CONTRIBUTION_NAME_PATTERN.test(normalized)) {
    throw new Error(`Client ${type} name "${name}" from plugin "${packageName}" contains unsupported characters.`);
  }
  return normalized;
}
function normalizeReactProviderTargets(targets, packageName, reactProviderName) {
  if (!targets) {
    return void 0;
  }
  const normalized = targets.map((target) => target.trim());
  if (normalized.some((target) => !target || !target.includes(":"))) {
    throw new Error(`Client reactProvider "${reactProviderName}" from plugin "${packageName}" must reference reactProviders by their full plugin-qualified ID.`);
  }
  if (new Set(normalized).size !== normalized.length) {
    throw new Error(`Client reactProvider "${reactProviderName}" from plugin "${packageName}" contains duplicate ordering references.`);
  }
  return Object.freeze(normalized);
}
function normalizeRoutePath(routePath, packageName, routeName) {
  const trimmed = routePath.trim();
  if (!trimmed.startsWith("/") || trimmed.includes("\\") || trimmed.includes("?") || trimmed.includes("#") || trimmed.includes("*") || trimmed.split("/").some((segment) => segment === "." || segment === "..")) {
    throw new Error(`Client route "${routeName}" from plugin "${packageName}" must use an absolute application path without query, hash, wildcard, or traversal segments.`);
  }
  const normalized = trimmed === "/" ? "/" : trimmed.replace(/\/+$/g, "").replace(/\/{2,}/g, "/");
  return normalized;
}
function createRoutePathSignature(routePath) {
  return routePath.split("/").map((segment) => segment.startsWith(":") ? ":" : segment.toLowerCase()).join("/");
}
function wrapRouteComponentLoader(componentLoader, id) {
  return async () => {
    try {
      const module = await componentLoader();
      if (typeof module.default !== "function") {
        throw new Error("The route component module must default-export a React component.");
      }
      return module;
    } catch (error) {
      throw new Error(`Failed to load client route "${id}".`, {
        cause: error
      });
    }
  };
}
function sortReactProviders(reactProviders) {
  const reactProvidersById = new Map(reactProviders.map((reactProvider) => [reactProvider.id, reactProvider]));
  for (const reactProvider of reactProviders) {
    for (const targetId of [
      ...reactProvider.before ?? [],
      ...reactProvider.after ?? []
    ]) {
      assertReactProviderTarget(reactProvidersById, reactProvider.id, targetId);
      const target = reactProvidersById.get(targetId);
      if (target && target.layer !== reactProvider.layer) {
        throw new Error(`Client reactProvider "${reactProvider.id}" in layer "${reactProvider.layer}" cannot declare ordering against reactProvider "${target.id}" in layer "${target.layer}"; before/after constraints may only reference reactProviders in the same layer.`);
      }
    }
  }
  const layerOrder = [
    "root",
    "application",
    "extension"
  ];
  const sorted = layerOrder.flatMap((layer) => sortReactProviderLayer(reactProviders.filter((reactProvider) => reactProvider.layer === layer)));
  return Object.freeze(sorted);
}
function sortReactProviderLayer(reactProviders) {
  const reactProvidersById = new Map(reactProviders.map((reactProvider) => [reactProvider.id, reactProvider]));
  const registrationIndex = new Map(reactProviders.map((reactProvider, index) => [reactProvider.id, index]));
  const outgoing = new Map(reactProviders.map((reactProvider) => [
    reactProvider.id,
    /* @__PURE__ */ new Set()
  ]));
  const indegree = new Map(reactProviders.map((reactProvider) => [reactProvider.id, 0]));
  const addEdge = (from, to) => {
    const targets = outgoing.get(from);
    if (!targets || targets.has(to)) {
      return;
    }
    targets.add(to);
    indegree.set(to, (indegree.get(to) ?? 0) + 1);
  };
  for (const reactProvider of reactProviders) {
    for (const target of reactProvider.before ?? []) {
      assertReactProviderTarget(reactProvidersById, reactProvider.id, target);
      addEdge(reactProvider.id, target);
    }
    for (const target of reactProvider.after ?? []) {
      assertReactProviderTarget(reactProvidersById, reactProvider.id, target);
      addEdge(target, reactProvider.id);
    }
  }
  const ready = reactProviders.filter((reactProvider) => indegree.get(reactProvider.id) === 0).map((reactProvider) => reactProvider.id);
  const sorted = [];
  while (ready.length > 0) {
    ready.sort((left, right) => (registrationIndex.get(left) ?? 0) - (registrationIndex.get(right) ?? 0));
    const id = ready.shift();
    if (!id) {
      break;
    }
    const reactProvider = reactProvidersById.get(id);
    if (!reactProvider) {
      continue;
    }
    sorted.push(reactProvider);
    for (const target of outgoing.get(id) ?? []) {
      const nextIndegree = (indegree.get(target) ?? 0) - 1;
      indegree.set(target, nextIndegree);
      if (nextIndegree === 0) {
        ready.push(target);
      }
    }
  }
  if (sorted.length !== reactProviders.length) {
    const cycle = findReactProviderCycle(reactProviders, outgoing);
    throw new Error(`Circular client reactProvider order detected: ${cycle.join(" -> ")}.`);
  }
  return Object.freeze(sorted);
}
function assertReactProviderTarget(reactProvidersById, reactProviderId, targetId) {
  if (!reactProvidersById.has(targetId)) {
    throw new Error(`Client reactProvider "${reactProviderId}" references missing reactProvider "${targetId}".`);
  }
}
function findReactProviderCycle(reactProviders, outgoing) {
  const visited = /* @__PURE__ */ new Set();
  const active = /* @__PURE__ */ new Set();
  const path = [];
  const visit = (id) => {
    if (active.has(id)) {
      const cycleStart = path.indexOf(id);
      return [...path.slice(cycleStart), id];
    }
    if (visited.has(id)) {
      return void 0;
    }
    visited.add(id);
    active.add(id);
    path.push(id);
    for (const target of outgoing.get(id) ?? []) {
      const cycle = visit(target);
      if (cycle) {
        return cycle;
      }
    }
    path.pop();
    active.delete(id);
    return void 0;
  };
  for (const reactProvider of reactProviders) {
    const cycle = visit(reactProvider.id);
    if (cycle) {
      return cycle;
    }
  }
  return reactProviders.map((reactProvider) => reactProvider.id);
}

export {
  ClientApplicationContext,
  APP_CLIENT_NAMESPACE,
  defineLayoutExtensions,
  resolveLayoutExtensions,
  useLayoutExtensions,
  AppLayoutProviders,
  AppAsideOutlet,
  badgeCount,
  defineHeaderActions,
  defineHeaderActionOverrides,
  resolveHeaderActions,
  applyHeaderActionOverrides,
  SYSTEM_SETTINGS_ROUTE_PATH,
  PERSONAL_SETTINGS_ROUTE_PATH,
  SYSTEM_SETTINGS_CATEGORIES,
  PERSONAL_SETTINGS_CATEGORIES,
  compareNavigationOrder,
  defineClientPlugin,
  defineClientPlugins,
  defineAppRoutes,
  defineSystemSettingsRoutes,
  definePersonalSettingsRoutes,
  defineSettingsCategories,
  isSystemSettingsRoute,
  isPersonalSettingsRoute,
  defineClientRouteComponentOverrides,
  defineClientSourceExtension,
  defineClientReactProviders,
  resolveAppClientContributions,
  applyClientRouteComponentOverrides
};
//# sourceMappingURL=chunk-MN5O5DO6.js.map
