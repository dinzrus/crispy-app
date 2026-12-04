import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "./chunk-WZIM6742.js";
import {
  pageTabHref,
  ruleTabHref,
  useLocalizedText,
  useReadableRuleTabs
} from "./chunk-ZG3RMIH5.js";
import {
  AUTHORIZATION_NAMESPACE
} from "./chunk-XTU7SWA5.js";
import {
  useAuthorizationClient,
  useAuthorizationRevision,
  useAuthorizationSettings
} from "./chunk-AASDBMAI.js";
import {
  DATA_RULES_TAB
} from "./chunk-YKAMWMJJ.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  useNavigate
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/authorization-page.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/page-container.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function PageContainer({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("section", {
    // Tighter on phones, so the first screen reaches the page's content (mobile.md M1.1).
    className: cn("w-full space-y-4 p-4 sm:space-y-6 sm:p-6 md:p-8", className),
    ...props
  });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/page-header.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function PageHeader({ actions, description, eyebrow, note, title }) {
  const below = description || note;
  return (0, import_jsx_runtime2.jsxs)("header", { className: "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1 sm:gap-x-4 sm:gap-y-2", children: [(0, import_jsx_runtime2.jsxs)("div", { className: "min-w-0", children: [eyebrow ? (0, import_jsx_runtime2.jsx)("div", { className: "mb-1 hidden items-center gap-2 text-xs font-medium text-muted-foreground sm:flex", children: eyebrow }) : null, (0, import_jsx_runtime2.jsx)("h1", { className: "font-heading text-2xl font-semibold tracking-[-0.035em] break-words", children: title })] }), below ? (0, import_jsx_runtime2.jsxs)("div", { className: "col-span-2 row-start-2 min-w-0 sm:col-span-1", children: [description ? (0, import_jsx_runtime2.jsx)("p", { className: "line-clamp-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:line-clamp-none", children: description }) : null, note ? (0, import_jsx_runtime2.jsx)("div", { className: "mt-1 text-sm leading-6", children: note }) : null] }) : null, actions ? (0, import_jsx_runtime2.jsx)("div", { className: cn("col-start-2 row-start-1 flex max-w-full flex-wrap items-center justify-end gap-2 sm:flex-nowrap", below && "sm:row-span-2 sm:self-end"), children: actions }) : null] });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/authorization-page.js
function AuthorizationPage({ tab, description, actions, children }) {
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  const text = useLocalizedText();
  const settings = useAuthorizationSettings();
  const tabs = (0, import_react.useSyncExternalStore)(settings.pageTabs.subscribe, settings.pageTabs.list);
  const rules = useReadableRuleTabs();
  const { open, ready } = useOpenTabs(tabs, rules, tab);
  const navigate = useNavigate();
  const leave = ready && !open.some((item) => item.key === tab) ? open[0] ? pageTabHref(open[0]) : SYSTEM_SETTINGS_ROUTE_PATH : void 0;
  (0, import_react.useEffect)(() => {
    if (leave)
      void navigate(leave, { replace: true });
  }, [leave, navigate]);
  const heading = t("settings.permissionManagement");
  return (0, import_jsx_runtime3.jsxs)(PageContainer, { children: [(0, import_jsx_runtime3.jsx)(PageHeader, { title: heading, description, actions }), (0, import_jsx_runtime3.jsxs)(Tabs, { className: "gap-6", value: tab, onValueChange: (next) => {
    const target = tabs.find((candidate) => candidate.key === next);
    if (!target || target.key === tab)
      return;
    const rule = target.key === DATA_RULES_TAB ? rules == null ? void 0 : rules[0] : void 0;
    void navigate(rule ? ruleTabHref(rule.key) : pageTabHref(target));
  }, children: [open.length > 1 ? (0, import_jsx_runtime3.jsx)("div", { className: "-mx-1 max-w-full overflow-x-auto px-1", children: (0, import_jsx_runtime3.jsx)(TabsList, { variant: "line", "aria-label": heading, children: open.map((item) => (0, import_jsx_runtime3.jsx)(TabsTrigger, { value: item.key, children: text(item.title) }, item.key)) }) }) : null, (0, import_jsx_runtime3.jsx)(TabsContent, { value: tab, className: "space-y-6", children: typeof children === "function" ? children(rules) : children })] })] });
}
function useOpenTabs(tabs, rules, current) {
  const client = useAuthorizationClient();
  const revision = useAuthorizationRevision();
  const [allowed, setAllowed] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    let active = true;
    void Promise.all(tabs.map((tab) => tab.key === DATA_RULES_TAB ? Promise.resolve(false) : client.can(tab.authz).then((answer) => answer, () => false))).then((answers) => {
      if (!active)
        return;
      setAllowed({
        tabs,
        revision,
        keys: new Set(tabs.filter((_, i) => answers[i]).map((tab) => tab.key))
      });
    });
    return () => {
      active = false;
    };
  }, [client, revision, tabs]);
  const keys = (allowed == null ? void 0 : allowed.tabs) === tabs && allowed.revision === revision ? allowed.keys : void 0;
  return {
    open: tabs.filter((tab) => tab.key === DATA_RULES_TAB ? rules === void 0 ? tab.key === current : rules.length > 0 : tab.key === current || (keys == null ? void 0 : keys.has(tab.key))),
    ready: keys !== void 0 && rules !== void 0
  };
}

export {
  AuthorizationPage
};
//# sourceMappingURL=chunk-2NE5CFDZ.js.map
