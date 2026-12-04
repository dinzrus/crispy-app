import {
  DEFAULT_LOCALE,
  createAppI18nRuntime,
  readAppClientPublicConfig,
  readAppClientRuntimeConfig,
  readStoredLocale
} from "./chunk-5PPJBEGS.js";
import {
  resolveLocalesContribution,
  resolveSupportedLocale
} from "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import {
  applyClientRouteComponentOverrides,
  applyHeaderActionOverrides,
  defineClientPlugins,
  defineClientReactProviders,
  resolveAppClientContributions,
  resolveHeaderActions,
  resolveLayoutExtensions
} from "./chunk-MN5O5DO6.js";
import "./chunk-CQFHAAHY.js";
import "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/runtime/index.js
function defineAppRuntime(definition) {
  return Object.freeze({
    ...definition,
    plugins: defineClientPlugins(definition.plugins.plugins),
    serviceProviders: freezeOptionalList(definition.serviceProviders),
    reactProviders: freezeOptionalList(definition.reactProviders),
    routes: freezeRouteDeclarations(definition.routes),
    excludedRouteIds: definition.excludedRouteIds && Object.freeze([...definition.excludedRouteIds]),
    headerActions: freezeOptionalList(definition.headerActions),
    headerActionOverrides: definition.headerActionOverrides ? Object.freeze([...definition.headerActionOverrides]) : void 0,
    routeComponentOverrides: definition.routeComponentOverrides ? Object.freeze([...definition.routeComponentOverrides]) : void 0,
    sourceExtensions: definition.sourceExtensions ? Object.freeze([...definition.sourceExtensions]) : void 0
  });
}
async function resolveAppRuntime(definition, options = {}) {
  var _a;
  const config = await definition.createAppConfig({
    rawConfig: options.rawConfig === void 0 ? readAppClientRuntimeConfig() : options.rawConfig,
    rawPublicConfig: options.rawPublicConfig ?? (options.rawConfig === void 0 ? readAppClientPublicConfig() : {})
  });
  const applicationContribution = createApplicationContribution(definition);
  const pluginContributions = definition.plugins.plugins.map((plugin) => ({
    packageName: plugin.packageName,
    source: "plugin",
    routes: plugin.routes,
    reactProviders: plugin.reactProviders
  }));
  const contributions = resolveAppClientContributions([applicationContribution, ...pluginContributions], {
    excludedRouteIds: definition.excludedRouteIds,
    systemSettingsRoutes: definition.systemSettingsRoutes,
    personalSettingsRoutes: definition.personalSettingsRoutes
  });
  const i18n = options.i18n ?? await createI18nRuntime(definition, config);
  const extensionOverrides = collectSourceExtensionRouteOverrides(definition.sourceExtensions ?? []);
  const routes = applyClientRouteComponentOverrides(contributions.routes, [
    ...definition.plugins.routeComponentOverrides,
    ...definition.routeComponentOverrides ?? [],
    ...extensionOverrides
  ].filter(({ routeId }) => {
    var _a2;
    return !((_a2 = contributions.excludedRoutes) == null ? void 0 : _a2.has(routeId.trim()));
  }));
  const routesById = /* @__PURE__ */ new Map();
  const visitRoute = (route) => {
    var _a2;
    routesById.set(route.id, route);
    (_a2 = route.children) == null ? void 0 : _a2.forEach(visitRoute);
  };
  routes.forEach(visitRoute);
  const headerActions = resolveHeaderActions([
    {
      packageName: definition.packageName,
      source: "application",
      headerActions: resolveDeclaration(definition.headerActions, void 0) ?? []
    },
    ...definition.plugins.plugins.map((plugin) => ({
      packageName: plugin.packageName,
      source: "plugin",
      headerActions: plugin.headerActions
    }))
  ]);
  for (const { name, routeId } of headerActions) {
    if (routeId === void 0)
      continue;
    const route = routesById.get(routeId);
    const excluded = (_a = contributions.excludedRoutes) == null ? void 0 : _a.get(routeId);
    if ((route == null ? void 0 : route.componentLoader) || !route && excluded === "page")
      continue;
    throw new Error(route || excluded === "group" ? `Header action "${name}" cannot target route group "${routeId}".` : `Header action "${name}" references missing route "${routeId}".`);
  }
  const runtime = {
    registeredPlugins: Object.freeze(definition.plugins.plugins.map(({ packageName }) => Object.freeze({ packageName }))),
    config,
    i18n,
    // The mount path the server published, so the router and every URL the client builds agree on one value.
    basename: config.get("app.basePath") ?? "/",
    serviceProviders: Object.freeze([
      ...registerServiceProviders(definition.packageName, "application", resolveServiceProviders(definition.serviceProviders), {}),
      ...definition.plugins.plugins.flatMap((plugin) => registerServiceProviders(plugin.packageName, "plugin", plugin.serviceProviders, plugin.options))
    ]),
    reactProviders: contributions.reactProviders,
    routes,
    headerActions: Object.freeze(applyHeaderActionOverrides(headerActions, definition.headerActionOverrides ?? []).filter(({ routeId }) => routeId === void 0 || routesById.has(routeId))),
    layoutExtensions: resolveLayoutExtensions(definition.plugins.plugins.map((plugin) => ({
      packageName: plugin.packageName,
      source: "plugin",
      layoutExtensions: plugin.layoutExtensions
    }))),
    validate: definition.validate
  };
  if (definition.defaultConfigs) {
    runtime.config.mergeDefaults(definition.defaultConfigs(runtime));
  }
  return runtime;
}
function createApplicationContribution(definition) {
  return {
    packageName: definition.packageName,
    source: "application",
    routes: normalizeRoutes(resolveDeclaration(definition.routes, void 0)),
    reactProviders: defineClientReactProviders(resolveDeclaration(definition.reactProviders, void 0) ?? [])
  };
}
async function createI18nRuntime(definition, config) {
  const localeContributions = await collectLocaleContributions(definition);
  const applicationLocales = localeContributions.filter(({ source }) => source === "application").flatMap(({ locales }) => Object.keys("default" in locales ? locales.default : locales));
  const configuredLocale = config.public.has("i18n.defaultLocale") ? config.public.get("i18n.defaultLocale") : config.get("i18n.defaultLocale");
  const defaultLocale = (typeof configuredLocale === "string" ? resolveSupportedLocale(configuredLocale, [
    DEFAULT_LOCALE,
    ...applicationLocales
  ]) : void 0) ?? DEFAULT_LOCALE;
  const supportedLocales = [...applicationLocales, defaultLocale];
  const storedLocale = readStoredLocale();
  const initialLocale = (storedLocale === void 0 ? void 0 : resolveSupportedLocale(storedLocale, supportedLocales)) ?? defaultLocale;
  return createAppI18nRuntime({
    contributions: localeContributions,
    defaultLocale,
    initialLocale
  });
}
async function collectLocaleContributions(definition) {
  const sources = [];
  if (definition.locales) {
    sources.push({
      packageName: definition.packageName,
      source: "application",
      locales: definition.locales
    });
  }
  for (const plugin of definition.plugins.plugins) {
    if (plugin.locales) {
      sources.push({
        packageName: plugin.packageName,
        source: "plugin",
        locales: plugin.locales
      });
    }
  }
  const contributions = await Promise.all(sources.map(async ({ packageName, source, locales }) => ({
    packageName,
    source,
    locales: await resolveLocalesContribution(locales)
  })));
  return Object.freeze(contributions);
}
function registerServiceProviders(packageName, source, Providers, options) {
  return Providers.map((Provider) => Object.freeze({
    Provider,
    context: Object.freeze({ packageName, source, options })
  }));
}
function collectSourceExtensionRouteOverrides(extensions) {
  const names = /* @__PURE__ */ new Set();
  return extensions.flatMap((extension) => {
    const name = extension.name.trim();
    if (!name) {
      throw new Error("A client source extension must define a non-empty name.");
    }
    if (names.has(name)) {
      throw new Error(`Client source extension "${name}" is registered more than once.`);
    }
    names.add(name);
    return extension.routeComponentOverrides ?? [];
  });
}
function resolveDeclaration(declaration, options) {
  return typeof declaration === "function" ? declaration(options) : declaration;
}
function resolveServiceProviders(declaration) {
  return resolveDeclaration(declaration, void 0) ?? [];
}
function normalizeRoutes(routes) {
  if (routes === void 0) {
    return Object.freeze([]);
  }
  return Object.freeze("parent" in routes ? [routes] : [...routes]);
}
function freezeOptionalList(value) {
  return isReadonlyArray(value) ? Object.freeze([...value]) : value;
}
function isReadonlyArray(value) {
  return Array.isArray(value);
}
function freezeRouteDeclarations(value) {
  if (value === void 0 || typeof value === "function") {
    return value;
  }
  return Object.freeze("parent" in value ? { ...value } : [...value]);
}
export {
  defineAppRuntime,
  readAppClientPublicConfig,
  readAppClientRuntimeConfig,
  resolveAppRuntime
};
//# sourceMappingURL=@nocobase_app-client_runtime.js.map
