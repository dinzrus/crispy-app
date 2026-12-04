import {
  AuthorizationPage
} from "./chunk-2NE5CFDZ.js";
import {
  Tabs,
  TabsList,
  TabsTrigger
} from "./chunk-WZIM6742.js";
import {
  Skeleton
} from "./chunk-EAWW7HH2.js";
import "./chunk-4ECSGUJR.js";
import "./chunk-BOCVUING.js";
import "./chunk-DEUVDA5S.js";
import "./chunk-IBOS5OVG.js";
import "./chunk-ZVW3UY4E.js";
import "./chunk-4TROLXU5.js";
import "./chunk-ZEFR6O4P.js";
import "./chunk-46SCIE4L.js";
import "./chunk-2JVJMQZO.js";
import {
  ruleKeyOfPath,
  ruleTabHref,
  useLocalizedText
} from "./chunk-ZG3RMIH5.js";
import {
  AUTHORIZATION_NAMESPACE
} from "./chunk-XTU7SWA5.js";
import "./chunk-XW36FZX7.js";
import "./chunk-AASDBMAI.js";
import "./chunk-3EGH5Q6J.js";
import {
  DATA_RULES_TAB
} from "./chunk-YKAMWMJJ.js";
import "./chunk-YID3WGYT.js";
import "./chunk-GAIP74ZH.js";
import "./chunk-EEA3677S.js";
import "./chunk-TZX5Q67L.js";
import "./chunk-EYDVHQZ3.js";
import "./chunk-NLKZUZEC.js";
import "./chunk-YKQCI5MW.js";
import "./chunk-TIW5G2LZ.js";
import "./chunk-4UHXERBE.js";
import "./chunk-3F5WKFPA.js";
import "./chunk-W6Y7MVLX.js";
import "./chunk-2QL3ZOJ5.js";
import "./chunk-QSZXY45J.js";
import "./chunk-A24SJTFL.js";
import "./chunk-TTCQWARG.js";
import "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  Outlet,
  useLocation,
  useNavigate,
  useSearchParams
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-YXE6DXVM.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import "./chunk-Y2MOJ5G5.js";
import "./chunk-PGNBNOZM.js";
import "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import "./chunk-MN5O5DO6.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/data-rules.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var modules = /* @__PURE__ */ new WeakMap();
function loadRule(tab) {
  let module = modules.get(tab.component);
  if (!module) {
    module = tab.component();
    modules.set(tab.component, module);
  }
  return module;
}
function RuleContent({ tab }) {
  return (0, import_react.createElement)((0, import_react.use)(loadRule(tab)).default);
}
function DataRulesPage() {
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  return (0, import_jsx_runtime.jsx)(AuthorizationPage, { tab: DATA_RULES_TAB, description: t("settings.dataRulesDescription"), children: (tabs) => (0, import_jsx_runtime.jsx)(RulePanels, { tabs }) });
}
function RulePanels({ tabs }) {
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  const text = useLocalizedText();
  const [params] = useSearchParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const requested = params.get("rule") ?? ruleKeyOfPath(pathname);
  const current = (tabs == null ? void 0 : tabs.find((tab) => tab.key === requested)) ?? ((tabs == null ? void 0 : tabs.length) ? tabs[0] : void 0);
  const moveTo = current && requested !== null && requested !== current.key ? ruleTabHref(current.key) : void 0;
  (0, import_react.useEffect)(() => {
    if (moveTo)
      void navigate(moveTo, { replace: true });
  }, [moveTo, navigate]);
  return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [tabs && tabs.length > 0 && current ? (0, import_jsx_runtime.jsx)(Tabs, { value: current.key, onValueChange: (next) => {
    if (typeof next !== "string" || next === current.key)
      return;
    void navigate(ruleTabHref(next));
  }, children: (0, import_jsx_runtime.jsx)(TabsList, { "aria-label": t("settings.dataRules"), children: tabs.map((tab) => (0, import_jsx_runtime.jsx)(TabsTrigger, { value: tab.key, children: text(tab.title) }, tab.key)) }) }) : null, tabs === void 0 || moveTo ? (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-64 w-full" }) : current ? (0, import_jsx_runtime.jsx)(import_react.Suspense, { fallback: (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-64 w-full" }), children: (0, import_jsx_runtime.jsx)(RuleContent, { tab: current }, current.key) }) : (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted-foreground", children: t("settings.noDataRules") }), (0, import_jsx_runtime.jsx)(Outlet, {})] });
}
export {
  DataRulesPage as default
};
//# sourceMappingURL=data-rules-QTCSHTI7.js.map
