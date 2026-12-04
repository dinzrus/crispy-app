import {
  AUTHORIZATION_NAMESPACE
} from "./chunk-XTU7SWA5.js";
import {
  newRuleResources,
  ruleResources
} from "./chunk-XW36FZX7.js";
import {
  useAuthorizationClient,
  useAuthorizationRevision,
  useAuthorizationSettings
} from "./chunk-AASDBMAI.js";
import {
  DEFAULT_ACCESS_RULES,
  RESTRICTION_RULES,
  SHARING_RULES
} from "./chunk-3EGH5Q6J.js";
import {
  useApiClient
} from "./chunk-6C2YBHAY.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  SYSTEM_SETTINGS_ROUTE_PATH
} from "./chunk-MN5O5DO6.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/localized-text.js
function useLocalizedText() {
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  return (value) => typeof value === "string" ? value : t(value.key, {
    ns: value.ns,
    defaultValue: value.defaultValue ?? value.key
  });
}
function pageTabHref(tab) {
  return `${SYSTEM_SETTINGS_ROUTE_PATH}${tab.path}`;
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/readable-rule-tabs.js
var import_react = __toESM(require_react(), 1);
var RULE_PATHS = {
  "default-access": "/default-access",
  "sharing-rules": "/sharing-rules",
  "restriction-rules": "/restriction-rules"
};
function ruleTabHref(key, search = {}) {
  const path = RULE_PATHS[key];
  const query = new URLSearchParams(path ? search : { rule: key, ...search });
  const suffix = query.toString() ? `?${query}` : "";
  return `${SYSTEM_SETTINGS_ROUTE_PATH}${path ?? RULE_PATHS["default-access"]}${suffix}`;
}
function ruleKeyOfPath(pathname) {
  return Object.keys(RULE_PATHS).find((key) => pathname.replace(/\/+$/, "").endsWith(RULE_PATHS[key] ?? ""));
}
function ruleKindOfAddress(pathname, search) {
  const prefix = `${SYSTEM_SETTINGS_ROUTE_PATH}/`;
  if (!pathname.startsWith(prefix))
    return void 0;
  const segment = `/${pathname.slice(prefix.length).split("/")[0]}`;
  const kind = Object.keys(RULE_PATHS).find((key) => RULE_PATHS[key] === segment);
  if (kind !== "default-access")
    return kind;
  return new URLSearchParams(search).get("rule") ?? kind;
}
function useReadableRuleTabs() {
  const settings = useAuthorizationSettings();
  const tabs = (0, import_react.useSyncExternalStore)(settings.ruleTabs.subscribe, settings.ruleTabs.list);
  const api = useApiClient();
  const client = useAuthorizationClient();
  const revision = useAuthorizationRevision();
  const [answer, setAnswer] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    const controller = new AbortController();
    void Promise.all(tabs.map(async (tab) => {
      if (tab.authz && !await client.can(tab.authz).catch(() => false))
        return false;
      const kind = [
        DEFAULT_ACCESS_RULES,
        SHARING_RULES,
        RESTRICTION_RULES
      ].find((item) => item.key === tab.key);
      if (!kind)
        return true;
      const path = `authorization/${kind.path}`;
      try {
        const catalog = await api.request({ path: `${path}/options`, signal: controller.signal });
        const resources = ruleResources(catalog.data, settings.workspace);
        if (newRuleResources(resources, settings.workspace).length > 0)
          return true;
        const rules = await api.request({
          path,
          signal: controller.signal
        });
        return rules.data.length > 0;
      } catch {
        return true;
      }
    })).then((answers) => {
      if (!controller.signal.aborted)
        setAnswer({
          tabs,
          revision,
          readable: tabs.filter((_, index) => answers[index])
        });
    });
    return () => {
      controller.abort();
    };
  }, [api, client, revision, settings, tabs]);
  return (answer == null ? void 0 : answer.tabs) === tabs && answer.revision === revision ? answer.readable : void 0;
}

export {
  useLocalizedText,
  pageTabHref,
  ruleTabHref,
  ruleKeyOfPath,
  ruleKindOfAddress,
  useReadableRuleTabs
};
//# sourceMappingURL=chunk-ZG3RMIH5.js.map
