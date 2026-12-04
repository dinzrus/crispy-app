import {
  I18nextProvider,
  useTranslation
} from "./chunk-Y2MOJ5G5.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+i18n@2.0.0-beta.3_hono@4.13.23_react-i18next@17.1.13_i18next@27.2.10_typescri_3c8f72215fd8a997464bf8b9742d9fd1/node_modules/@nocobase/i18n/dist/client/context.js
var import_react = __toESM(require_react(), 1);
var RuntimeContext = (0, import_react.createContext)(void 0);
var NamespaceContext = (0, import_react.createContext)(void 0);
function I18nProvider({ runtime, children }) {
  return (0, import_react.createElement)(RuntimeContext.Provider, { value: runtime }, (0, import_react.createElement)(I18nextProvider, { i18n: runtime.i18n }, children));
}
function useI18nRuntime() {
  const runtime = useOptionalI18nRuntime();
  if (!runtime) {
    throw new Error("No i18n runtime in context. Render the tree inside <I18nProvider>.");
  }
  return runtime;
}
function useOptionalI18nRuntime() {
  return (0, import_react.useContext)(RuntimeContext);
}
function NamespaceScope({ ns, children }) {
  const runtime = useOptionalI18nRuntime();
  const resolved = (0, import_react.useMemo)(() => (runtime == null ? void 0 : runtime.registry.resolveNamespace(ns)) ?? ns, [runtime, ns]);
  const chain = (0, import_react.useMemo)(() => runtime ? [resolved, ...runtime.registry.getFallbackNamespaces(resolved)] : [resolved], [runtime, resolved]);
  if (!runtime)
    return (0, import_react.createElement)(import_react.Fragment, null, children);
  return (0, import_react.createElement)(NamespaceContext.Provider, { value: resolved }, (0, import_react.createElement)(I18nextProvider, { i18n: runtime.i18n, defaultNS: chain }, children));
}
function useNamespace() {
  return (0, import_react.useContext)(NamespaceContext);
}
function withNamespace(ns, Component) {
  const Wrapped = (props) => (0, import_react.createElement)(NamespaceScope, { ns }, (0, import_react.createElement)(Component, props));
  Wrapped.displayName = `withNamespace(${Component.displayName ?? Component.name ?? "Component"})`;
  return Wrapped;
}
function isNamespaceList(value) {
  return Array.isArray(value) && value.every((entry) => typeof entry === "string");
}
function resolveNamespaces(runtime, namespaces) {
  const requested = typeof namespaces === "string" ? [namespaces] : namespaces;
  const primary = requested.map((namespace) => runtime.registry.resolveNamespace(namespace));
  const fallbacks = requested.flatMap((namespace) => runtime.getNamespaceChain(namespace).slice(1));
  return [.../* @__PURE__ */ new Set([...primary, ...fallbacks])];
}
function resolveTranslationOptions(runtime, value) {
  if (typeof value !== "object" || value === null || !("ns" in value)) {
    return value;
  }
  const options = value;
  if (typeof options.ns !== "string" && !isNamespaceList(options.ns)) {
    return value;
  }
  return {
    ...value,
    ns: resolveNamespaces(runtime, options.ns)
  };
}
function useTranslation2(ns, options) {
  const runtime = useOptionalI18nRuntime();
  const resolvedNamespaces = (0, import_react.useMemo)(() => runtime && ns ? resolveNamespaces(runtime, ns) : ns, [runtime, ns]);
  const response = useTranslation(resolvedNamespaces, options);
  const underlyingT = response.t;
  const t = (0, import_react.useCallback)(((key, optionsOrDefaultValue, trailingOptions) => {
    if (!runtime) {
      return underlyingT(key, optionsOrDefaultValue, trailingOptions);
    }
    if (typeof optionsOrDefaultValue === "string") {
      return underlyingT(key, optionsOrDefaultValue, resolveTranslationOptions(runtime, trailingOptions));
    }
    return underlyingT(key, resolveTranslationOptions(runtime, optionsOrDefaultValue));
  }), [runtime, underlyingT]);
  return (0, import_react.useMemo)(() => Object.assign([t, response.i18n, response.ready], {
    t,
    i18n: response.i18n,
    ready: response.ready
  }), [response.i18n, response.ready, t]);
}

// node_modules/.pnpm/@nocobase+i18n@2.0.0-beta.3_hono@4.13.23_react-i18next@17.1.13_i18next@27.2.10_typescri_3c8f72215fd8a997464bf8b9742d9fd1/node_modules/@nocobase/i18n/dist/client/locale.js
var import_react2 = __toESM(require_react(), 1);
function useLocale() {
  const runtime = useOptionalI18nRuntime();
  const [locale, setCurrentLocale] = (0, import_react2.useState)(() => (runtime == null ? void 0 : runtime.getLocale()) ?? "");
  const [switching, setSwitching] = (0, import_react2.useState)(false);
  const [error, setError] = (0, import_react2.useState)();
  (0, import_react2.useEffect)(() => {
    if (!runtime)
      return;
    const handleChange = (next) => setCurrentLocale(next);
    runtime.i18n.on("languageChanged", handleChange);
    setCurrentLocale(runtime.getLocale());
    return () => {
      runtime.i18n.off("languageChanged", handleChange);
    };
  }, [runtime]);
  const setLocale = (0, import_react2.useCallback)(async (next) => {
    if (!runtime || next === runtime.getLocale())
      return;
    setSwitching(true);
    setError(void 0);
    try {
      await runtime.changeLanguage(next);
    } catch (cause) {
      setError(cause instanceof Error ? cause : new Error(String(cause)));
      throw cause;
    } finally {
      setSwitching(false);
    }
  }, [runtime]);
  return {
    locale,
    locales: (runtime == null ? void 0 : runtime.getLocaleDefinitions()) ?? [],
    setLocale,
    switching,
    error
  };
}
function applyDocumentLocale(runtime) {
  if (typeof document === "undefined")
    return;
  const locale = runtime.getLocale();
  const definition = runtime.getLocaleDefinitions().find((candidate) => candidate.locale === locale);
  document.documentElement.lang = locale;
  document.documentElement.dir = (definition == null ? void 0 : definition.direction) ?? "ltr";
}

export {
  I18nProvider,
  useI18nRuntime,
  useOptionalI18nRuntime,
  NamespaceScope,
  useNamespace,
  withNamespace,
  useTranslation2 as useTranslation,
  useLocale,
  applyDocumentLocale
};
//# sourceMappingURL=chunk-JDB2SGBJ.js.map
