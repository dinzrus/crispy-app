import {
  PromptBox,
  guideContext,
  methodPrompt
} from "./chunk-Z45KTL4Y.js";
import {
  Button,
  GuideStep,
  PublicOriginWarning,
  SettingsLoadError,
  SettingsPage,
  Spinner,
  useAuthenticationSettings,
  useAuthenticationTranslation
} from "./chunk-HG73FZKB.js";
import "./chunk-MC4DWAH6.js";
import "./chunk-CVDRQ7NQ.js";
import "./chunk-TZX5Q67L.js";
import "./chunk-EYDVHQZ3.js";
import "./chunk-W6Y7MVLX.js";
import "./chunk-2QL3ZOJ5.js";
import "./chunk-QSZXY45J.js";
import "./chunk-A24SJTFL.js";
import "./chunk-TTCQWARG.js";
import "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import {
  Info
} from "./chunk-LTCDQ2QN.js";
import {
  useClientApplication
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  Link
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-JDB2SGBJ.js";
import "./chunk-Y2MOJ5G5.js";
import "./chunk-PGNBNOZM.js";
import "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import "./chunk-MN5O5DO6.js";
import "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/method-guide-page.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var NOTES = {
  twoFactor: ["note1"],
  passkey: ["note1", "note2"]
};
function MethodGuidePage({ method }) {
  var _a;
  const { t } = useAuthenticationTranslation();
  const settings = useAuthenticationSettings();
  const context = guideContext({
    configuredTitle: useClientApplication().config.get("app.title"),
    documentTitle: document.title,
    publicOrigin: ((_a = settings.data) == null ? void 0 : _a.app.publicOrigin.value) ?? null,
    browserOrigin: window.location.origin
  });
  const prompt = settings.data ? methodPrompt(t, {
    method,
    appName: context.appName,
    origin: context.origin
  }) : "";
  return (0, import_jsx_runtime.jsx)(SettingsPage, { eyebrow: (0, import_jsx_runtime.jsx)(Link, { to: "..", relative: "path", className: "hover:underline", children: t("settings.title") }), title: t(`guide.${method}.title`), description: t(`guide.${method}.description`), children: settings.isPending ? (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center py-12", children: (0, import_jsx_runtime.jsx)(Spinner, {}) }) : settings.data === void 0 ? (0, import_jsx_runtime.jsx)(SettingsLoadError, { onRetry: settings.refetch }) : (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 rounded-xl border bg-card p-4 sm:p-6", children: [(0, import_jsx_runtime.jsxs)(GuideStep, { label: t("guide.handOver"), children: [(0, import_jsx_runtime.jsx)(PromptBox, { prompt, hint: t("guide.promptHint") }), context.originConfigured ? null : (0, import_jsx_runtime.jsx)(PublicOriginWarning, { children: t("guide.publicOriginMissing", { origin: context.origin }) })] }), (0, import_jsx_runtime.jsx)(GuideStep, { label: t("guide.notes"), children: (0, import_jsx_runtime.jsx)("ul", { className: "space-y-2", children: NOTES[method].map((note) => (0, import_jsx_runtime.jsxs)("li", { className: "flex items-start gap-2 rounded-lg bg-primary/5 px-3 py-2 text-sm", children: [(0, import_jsx_runtime.jsx)(Info, { className: "mt-0.5 size-4 shrink-0 text-primary", "aria-hidden": true }), t(`guide.${method}.${note}`)] }, note)) }) }), (0, import_jsx_runtime.jsx)(GuideStep, { label: t("guide.after"), children: (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted-foreground", children: t(`guide.${method}.after`) }) }), (0, import_jsx_runtime.jsx)("div", { className: "flex justify-end border-t pt-4", children: (0, import_jsx_runtime.jsx)(Button, { variant: "outline", render: (0, import_jsx_runtime.jsx)(Link, { to: "..", relative: "path" }), nativeButton: false, children: t("sso.back") }) })] }) });
}
function TwoFactorGuidePage() {
  return (0, import_jsx_runtime.jsx)(MethodGuidePage, { method: "twoFactor" });
}
function PasskeyGuidePage() {
  return (0, import_jsx_runtime.jsx)(MethodGuidePage, { method: "passkey" });
}
export {
  PasskeyGuidePage,
  TwoFactorGuidePage
};
//# sourceMappingURL=method-guide-page-KTECYAT7.js.map
