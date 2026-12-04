import {
  createInstance
} from "./chunk-2PVH5CB2.js";
import {
  __publicField
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+i18n@2.0.0-beta.3_hono@4.13.23_react-i18next@17.1.13_i18next@27.2.10_typescri_3c8f72215fd8a997464bf8b9742d9fd1/node_modules/@nocobase/i18n/dist/core/contribution.js
async function resolveLocalesContribution(contribution) {
  return typeof contribution === "function" ? contribution() : contribution;
}

// node_modules/.pnpm/@nocobase+i18n@2.0.0-beta.3_hono@4.13.23_react-i18next@17.1.13_i18next@27.2.10_typescri_3c8f72215fd8a997464bf8b9742d9fd1/node_modules/@nocobase/i18n/dist/core/locales.js
var RTL_LANGUAGE_PATTERN = /^(ar|fa|he|ku|ur|yi)(-|$)/i;
function getLocaleDirection(locale) {
  return RTL_LANGUAGE_PATTERN.test(locale) ? "rtl" : "ltr";
}
function getLocaleLabel(locale, siblings = []) {
  const language = locale.split("-")[0];
  const sharesLanguage = siblings.some((candidate) => candidate !== locale && candidate.split("-")[0] === language);
  try {
    const names = new Intl.DisplayNames([locale], { type: "language" });
    if (!sharesLanguage) {
      const short = names.of(language);
      if (short && short !== language)
        return short;
    }
    return names.of(locale) ?? locale;
  } catch {
    return locale;
  }
}
function describeLocale(locale, label, siblings = []) {
  return Object.freeze({
    locale,
    label: label ?? getLocaleLabel(locale, siblings),
    direction: getLocaleDirection(locale)
  });
}
function resolveSupportedLocale(requested, supported) {
  if (!requested)
    return void 0;
  const normalized = requested.toLowerCase();
  const exact = supported.find((candidate) => candidate.toLowerCase() === normalized);
  if (exact)
    return exact;
  const language = normalized.split("-")[0];
  const sameLanguage = supported.filter((candidate) => candidate.toLowerCase().split("-")[0] === language);
  if (language === "zh" && sameLanguage.length > 1) {
    const traditional = isTraditionalChinese(normalized);
    const sameScript = sameLanguage.find((candidate) => isTraditionalChinese(candidate.toLowerCase()) === traditional);
    if (sameScript)
      return sameScript;
  }
  return sameLanguage[0];
}
function isTraditionalChinese(tag) {
  const subtags = tag.split("-").slice(1);
  if (subtags.includes("hant"))
    return true;
  if (subtags.includes("hans"))
    return false;
  return subtags.some((subtag) => TRADITIONAL_CHINESE_REGIONS.has(subtag));
}
var TRADITIONAL_CHINESE_REGIONS = /* @__PURE__ */ new Set(["tw", "hk", "mo"]);

// node_modules/.pnpm/@nocobase+i18n@2.0.0-beta.3_hono@4.13.23_react-i18next@17.1.13_i18next@27.2.10_typescri_3c8f72215fd8a997464bf8b9742d9fd1/node_modules/@nocobase/i18n/dist/core/registry.js
var BASE_NAMESPACE = "@nocobase/i18n";
var BASE_LOCALE = "en-US";
var APP_NS = "@nocobase/i18n/application";
function hasDefaultExport(module) {
  return "default" in module && module.default !== void 0;
}
function unwrapLocaleModule(module) {
  return hasDefaultExport(module) ? module.default : module;
}
function unwrapLocalesModule(module) {
  return hasDefaultExport(module) ? module.default : module;
}
function splitOverrides(module) {
  const { overrides, ...resource } = module;
  return {
    resource,
    overrides: overrides ?? {}
  };
}
var I18nRegistry = class {
  constructor() {
    __publicField(this, "namespaces", /* @__PURE__ */ new Map());
    __publicField(this, "applicationNamespace");
  }
  /**
   * Registers a namespace's loaders. Registering the same namespace again merges the loaders, so a package can declare
   * additional locales after the initial registration.
   */
  register(namespace, loaders) {
    const existing = this.namespaces.get(namespace);
    if (!existing) {
      this.namespaces.set(namespace, {
        namespace,
        loaders: { ...loaders },
        loaded: /* @__PURE__ */ new Map(),
        pending: /* @__PURE__ */ new Map()
      });
      return;
    }
    this.namespaces.set(namespace, {
      ...existing,
      loaders: { ...existing.loaders, ...loaders }
    });
  }
  /** Registers a namespace from a `locales/index.ts` module, accepting either a default export or the object itself. */
  registerModule(namespace, module) {
    this.register(namespace, unwrapLocalesModule(module));
  }
  /**
   * Marks which namespace belongs to the application, so the fallback chain can point at it and `APP_NS` can resolve.
   */
  setApplicationNamespace(namespace) {
    this.applicationNamespace = namespace;
  }
  getApplicationNamespace() {
    return this.applicationNamespace;
  }
  getNamespaces() {
    return [...this.namespaces.keys()];
  }
  hasNamespace(namespace) {
    return this.namespaces.has(namespace);
  }
  /**
   * The locales one namespace declares loaders for, in declaration order.
   *
   * This is what lets the runtime offer exactly the languages the application's own locale files provide, rather than
   * every language some installed plugin happens to translate. An unregistered namespace declares nothing.
   */
  getNamespaceLocales(namespace) {
    const entry = this.namespaces.get(namespace);
    return entry ? Object.keys(entry.loaders) : [];
  }
  /**
   * The fallback chain for a namespace: its own keys, then the application's, then the base package's.
   *
   * A plugin that writes `t('save')` without naming a namespace therefore reuses the application's wording, and only
   * falls through to the built-in term when the application has not defined one.
   */
  getFallbackNamespaces(namespace) {
    const resolved = this.resolveNamespace(namespace);
    const chain = [];
    if (this.applicationNamespace && this.applicationNamespace !== resolved) {
      chain.push(this.applicationNamespace);
    }
    if (resolved !== BASE_NAMESPACE) {
      chain.push(BASE_NAMESPACE);
    }
    return chain;
  }
  /**
   * Turns `APP_NS` into the application's actual package name, and leaves any other namespace as it is.
   *
   * With no application registered the sentinel has nothing to stand for, so it resolves to the base namespace and the
   * lookup still finds the built-in terms instead of failing.
   */
  resolveNamespace(namespace) {
    if (namespace !== APP_NS)
      return namespace;
    return this.applicationNamespace ?? BASE_NAMESPACE;
  }
  /** Every locale any registered namespace can produce. */
  getAvailableLocales() {
    const locales = /* @__PURE__ */ new Set();
    for (const entry of this.namespaces.values()) {
      for (const locale of Object.keys(entry.loaders))
        locales.add(locale);
    }
    return [...locales];
  }
  isLoaded(namespace, locale) {
    var _a;
    return ((_a = this.namespaces.get(namespace)) == null ? void 0 : _a.loaded.has(locale)) ?? false;
  }
  /**
   * Loads one namespace's resource for a locale, or resolves to `undefined` when that namespace does not translate it.
   *
   * Concurrent callers share one import, and a resolved locale is never imported twice.
   */
  async loadNamespace(namespace, locale) {
    const entry = this.namespaces.get(namespace);
    if (!entry)
      return void 0;
    const loaded = entry.loaded.get(locale);
    if (loaded)
      return loaded;
    const pending = entry.pending.get(locale);
    if (pending)
      return pending;
    const loader = entry.loaders[locale];
    if (!loader)
      return void 0;
    const request = loader().then((module) => {
      const resolved = unwrapLocaleModule(module);
      entry.loaded.set(locale, resolved);
      return resolved;
    }).finally(() => {
      entry.pending.delete(locale);
    });
    entry.pending.set(locale, request);
    return request;
  }
  /**
   * Loads a locale across every registered namespace in parallel.
   *
   * Loading is per locale rather than per namespace: the navigation renders labels owned by every plugin, so their
   * namespaces have to be present from the first frame anyway.
   */
  async loadLocale(locale) {
    const entries = await Promise.all([...this.namespaces.keys()].map(async (namespace) => {
      const module = await this.loadNamespace(namespace, locale);
      return module ? { namespace, module } : void 0;
    }));
    const resources = [];
    let overrides = {};
    for (const entry of entries) {
      if (!entry)
        continue;
      const split = splitOverrides(entry.module);
      resources.push({
        namespace: entry.namespace,
        locale,
        resource: split.resource
      });
      if (Object.keys(split.overrides).length > 0) {
        overrides = { ...overrides, ...split.overrides };
      }
    }
    return { locale, resources, overrides };
  }
};

// node_modules/.pnpm/@nocobase+i18n@2.0.0-beta.3_hono@4.13.23_react-i18next@17.1.13_i18next@27.2.10_typescri_3c8f72215fd8a997464bf8b9742d9fd1/node_modules/@nocobase/i18n/dist/core/runtime.js
var I18nRuntime = class {
  constructor(options) {
    __publicField(this, "options");
    __publicField(this, "registry", new I18nRegistry());
    __publicField(this, "i18n", createInstance());
    __publicField(this, "declaredLocales");
    __publicField(this, "locales");
    __publicField(this, "defaultLocale");
    __publicField(this, "initialized", false);
    __publicField(this, "localeLoads", /* @__PURE__ */ new Map());
    this.options = options;
    this.defaultLocale = options.defaultLocale;
    this.declaredLocales = options.locales;
    if (options.applicationNamespace) {
      this.registry.setApplicationNamespace(options.applicationNamespace);
    }
    this.locales = this.computeLocales();
  }
  /**
   * The languages on offer: whichever the application's own locale files declare, plus the default.
   *
   * A plugin's locale file supplies translations, not languages — an installed plugin that happens to ship `ja-JP`
   * must not put Japanese in the application's picker. The default is always present so a resolution has somewhere to
   * land even before any namespace has registered, and it is appended rather than prepended so changing it does not
   * reorder a language picker.
   */
  computeLocales() {
    const applicationNamespace = this.registry.getApplicationNamespace();
    const declared = this.declaredLocales ?? (applicationNamespace ? this.registry.getNamespaceLocales(applicationNamespace) : []);
    return [.../* @__PURE__ */ new Set([...declared, this.defaultLocale])];
  }
  getDefaultLocale() {
    return this.defaultLocale;
  }
  getLocales() {
    return this.locales;
  }
  getLocaleDefinitions() {
    return this.locales.map((locale) => describeLocale(locale, void 0, this.locales));
  }
  /** Resolves a requested locale to a supported one, falling back to the default when nothing matches. */
  resolveLocale(requested) {
    return resolveSupportedLocale(requested, this.locales) ?? this.defaultLocale;
  }
  /** Picks the first supported locale out of an ordered list of preferences, such as `Accept-Language`. */
  resolvePreferredLocale(requested) {
    for (const candidate of requested) {
      const resolved = resolveSupportedLocale(candidate, this.locales);
      if (resolved)
        return resolved;
    }
    return this.defaultLocale;
  }
  registerNamespace(namespace, module) {
    this.registry.registerModule(namespace, module);
  }
  registerApplicationNamespace(namespace, module) {
    this.registry.setApplicationNamespace(namespace);
    this.registry.registerModule(namespace, module);
    this.locales = this.computeLocales();
  }
  /**
   * Loads a locale across every namespace and feeds it into the instance, at most once per locale.
   *
   * Call this before translating into a locale that has not been used yet. Skipping it does not throw — translations
   * silently fall back to the key or the default language, which is hard to notice, so request handling calls it
   * automatically and code running outside a request must call it itself.
   *
   * The fallback languages are loaded alongside it. A namespace that has not translated the language in use is the
   * ordinary case rather than an error, and the fallback only produces a translation if its resources are present to
   * be read.
   */
  async ensureLocaleLoaded(locale) {
    const resolved = this.resolveLocale(locale);
    await Promise.all([.../* @__PURE__ */ new Set([resolved, this.defaultLocale, BASE_LOCALE])].map((entry) => this.loadOneLocale(entry)));
  }
  async loadOneLocale(locale) {
    const pending = this.localeLoads.get(locale);
    if (pending)
      return pending;
    const request = this.loadLocaleResources(locale);
    this.localeLoads.set(locale, request);
    try {
      await request;
    } catch (error) {
      this.localeLoads.delete(locale);
      throw error;
    }
  }
  async loadLocaleResources(locale) {
    const { resources, overrides } = await this.registry.loadLocale(locale);
    for (const entry of resources) {
      this.addResourceBundle(locale, entry.namespace, entry.resource);
    }
    for (const [namespace, resource] of Object.entries(overrides)) {
      if (resource)
        this.addResourceBundle(locale, namespace, resource);
    }
  }
  addResourceBundle(locale, namespace, resource) {
    this.i18n.addResourceBundle(locale, namespace, resource, true, true);
  }
  /**
   * Initializes the instance for a locale, loading that locale's resources first so the first render is already
   * translated and no loading state is needed.
   */
  async init(locale = this.defaultLocale) {
    if (this.initialized) {
      await this.changeLanguage(locale);
      return this.i18n;
    }
    const resolved = this.resolveLocale(locale);
    this.initialized = true;
    await this.i18n.init({
      lng: resolved,
      // A chain, not one language: the application's default first, then English. A plugin that has not translated
      // the language in use falls back to the application's default, and to English when it lacks that one too — which
      // is what an application defaulting to Chinese and adding Spanish leaves a plugin facing.
      fallbackLng: [.../* @__PURE__ */ new Set([this.defaultLocale, BASE_LOCALE])],
      defaultNS: this.registry.getApplicationNamespace() ?? BASE_NAMESPACE,
      // Keys nest, so `trigger.types.schedule` addresses a tree. Namespaces never travel inside the key: they are
      // passed through options, which keeps a colon in a key from being read as a namespace separator.
      keySeparator: ".",
      nsSeparator: false,
      // Resources are added by `ensureLocaleLoaded` rather than by a backend plugin, so there is nothing to defer and
      // `t()` is usable the moment `init` resolves.
      initAsync: false,
      // An explicitly empty translation suppresses the fallback text.
      returnEmptyString: true,
      interpolation: { escapeValue: false },
      react: {
        // Without this react-i18next keeps only the first namespace of the list it is given, which would drop the
        // fallback chain that `NamespaceScope` passes down and leave a plugin unable to reuse application wording.
        nsMode: "fallback"
      },
      ...this.options.initOptions
    });
    await this.ensureLocaleLoaded(resolved);
    return this.i18n;
  }
  getLocale() {
    return this.resolveLocale(this.i18n.resolvedLanguage ?? this.i18n.language);
  }
  /** Loads the locale's resources across every namespace, then switches, so the change lands everywhere at once. */
  async changeLanguage(locale) {
    const resolved = this.resolveLocale(locale);
    await this.ensureLocaleLoaded(resolved);
    await this.i18n.changeLanguage(resolved);
    return resolved;
  }
  /**
   * A translator bound to a namespace, and optionally to a locale.
   *
   * Pass `locale` explicitly for anything leaving the process — mail, notifications, queue jobs — because the language
   * of outbound content follows its recipient, not whoever triggered the work.
   */
  getFixedT(namespace, locale) {
    const chain = this.getNamespaceChain(namespace);
    const translate = locale === void 0 ? this.i18n.getFixedT(null, chain) : this.i18n.getFixedT(locale, chain);
    return (key, options) => {
      const namespaces = (options == null ? void 0 : options.ns) ? this.getNamespaceChain(options.ns) : void 0;
      return translate(key, {
        ...options,
        ...namespaces ? { ns: namespaces } : {}
      });
    };
  }
  /** A namespace followed by its fallbacks, with `APP_NS` resolved to the application's package name. */
  getNamespaceChain(namespace) {
    return [
      this.registry.resolveNamespace(namespace),
      ...this.registry.getFallbackNamespaces(namespace)
    ];
  }
};

export {
  resolveLocalesContribution,
  resolveSupportedLocale,
  BASE_NAMESPACE,
  APP_NS,
  I18nRuntime
};
//# sourceMappingURL=chunk-RTXMUGAR.js.map
