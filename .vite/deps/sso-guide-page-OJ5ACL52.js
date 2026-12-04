import {
  PromptBox,
  guideContext,
  providerPrompt,
  ssoCallbackUrl,
  variablePrefix
} from "./chunk-Z45KTL4Y.js";
import {
  Input,
  Label
} from "./chunk-MHVCCAH7.js";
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
import {
  RadioGroup,
  index_parts_exports
} from "./chunk-GFEKRIKE.js";
import "./chunk-BOCVUING.js";
import "./chunk-MC4DWAH6.js";
import "./chunk-TZHG5GQ5.js";
import "./chunk-2BD7M7UY.js";
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-2Y4YY6PP.js";
import "./chunk-NODYUJX3.js";
import "./chunk-OF6TMT5X.js";
import "./chunk-ZVW3UY4E.js";
import "./chunk-4TROLXU5.js";
import "./chunk-ZEFR6O4P.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-46SCIE4L.js";
import "./chunk-2JVJMQZO.js";
import "./chunk-3FPHE4II.js";
import "./chunk-EEA3677S.js";
import "./chunk-CVDRQ7NQ.js";
import "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import "./chunk-NLKZUZEC.js";
import "./chunk-Y4YCJFYT.js";
import "./chunk-TIW5G2LZ.js";
import "./chunk-YNMB35EM.js";
import "./chunk-4UHXERBE.js";
import "./chunk-3F5WKFPA.js";
import "./chunk-W6Y7MVLX.js";
import "./chunk-2QL3ZOJ5.js";
import "./chunk-QSZXY45J.js";
import "./chunk-A24SJTFL.js";
import "./chunk-TTCQWARG.js";
import "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import {
  Copy
} from "./chunk-LTCDQ2QN.js";
import {
  copyText,
  useClientApplication,
  useToaster
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  Link,
  useSearchParams
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-YXE6DXVM.js";
import "./chunk-JDB2SGBJ.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/sso-guide-page.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/components/ui/radio-group.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function RadioGroup2({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(RadioGroup, { "data-slot": "radio-group", className: cn("grid w-full gap-2", className), ...props });
}
function RadioGroupItem({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Root, { "data-slot": "radio-group-item", className: cn("group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-input outline-none group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary", className), ...props, children: (0, import_jsx_runtime.jsx)(index_parts_exports.Indicator, { "data-slot": "radio-group-indicator", className: "flex size-4 items-center justify-center", children: (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground" }) }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/sso-guide-page.js
var OIDC_PRESETS = [
  { id: "feishu", name: "Feishu" },
  { id: "dingtalk", name: "DingTalk" },
  { id: "wecom", name: "WeCom" },
  {
    id: "okta",
    name: "Okta",
    discoveryUrl: "https://<okta-domain>/.well-known/openid-configuration"
  },
  {
    id: "entra",
    name: "Microsoft Entra ID",
    discoveryUrl: "https://login.microsoftonline.com/<tenant-id>/v2.0/.well-known/openid-configuration"
  },
  { id: "oidc", name: "OIDC", other: true }
];
var SOCIAL_PRESETS = [
  { id: "github", name: "GitHub" },
  { id: "google", name: "Google" },
  { id: "microsoft", name: "Microsoft" },
  { id: "apple", name: "Apple" },
  { id: "custom", name: "Other", other: true }
];
function SsoGuidePage() {
  var _a, _b, _c;
  const { t } = useAuthenticationTranslation();
  const settings = useAuthenticationSettings();
  const [params] = useSearchParams();
  const type = params.get("type") === "social" ? "social" : "sso";
  const presets = type === "social" ? SOCIAL_PRESETS : OIDC_PRESETS;
  const [preset, setPreset] = (0, import_react.useState)(presets[0]);
  const [providerId, setProviderId] = (0, import_react.useState)(presets[0].id);
  const [signUp, setSignUp] = (0, import_react.useState)("create");
  const fieldId = (0, import_react.useId)();
  const toaster = useToaster();
  const choose = (next) => {
    setPreset(next);
    setProviderId(next.id);
  };
  const locked = type === "social" && !preset.other;
  const id = locked ? preset.id : providerId.trim() || preset.id;
  const name = preset.other ? id : preset.name;
  const context = guideContext({
    configuredTitle: useClientApplication().config.get("app.title"),
    documentTitle: document.title,
    publicOrigin: ((_a = settings.data) == null ? void 0 : _a.app.publicOrigin.value) ?? null,
    browserOrigin: window.location.origin
  });
  const authBase = ((_b = settings.data) == null ? void 0 : _b.app.authBaseUrl) ?? `${window.location.origin}${((_c = settings.data) == null ? void 0 : _c.app.authBasePath) ?? "/api/auth"}`;
  const callback = ssoCallbackUrl(authBase, id);
  const prefix = variablePrefix(id);
  const promptType = type === "social" && preset.other ? "oauth" : type;
  const prompt = settings.data ? providerPrompt(t, {
    type: promptType,
    id,
    name,
    discoveryUrl: preset.discoveryUrl,
    signUp,
    callbackUrl: callback,
    appName: context.appName,
    origin: context.origin
  }) : "";
  const copy = (text) => {
    void copyText(text).then((copied) => {
      if (copied)
        toaster.show({ type: "success", title: t("sso.copied") });
    });
  };
  return (0, import_jsx_runtime2.jsx)(SettingsPage, { eyebrow: (0, import_jsx_runtime2.jsx)(Link, { to: "..", relative: "path", className: "hover:underline", children: t("settings.title") }), title: type === "social" ? t("sso.socialTitle") : t("sso.title"), description: t("sso.description"), children: settings.isPending ? (0, import_jsx_runtime2.jsx)("div", { className: "flex justify-center py-12", children: (0, import_jsx_runtime2.jsx)(Spinner, {}) }) : settings.data === void 0 ? (0, import_jsx_runtime2.jsx)(SettingsLoadError, { onRetry: settings.refetch }) : (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-6 rounded-xl border bg-card p-4 sm:p-6", children: [(0, import_jsx_runtime2.jsx)(GuideStep, { label: t("sso.provider"), children: (0, import_jsx_runtime2.jsx)("div", { className: "flex flex-wrap gap-2", role: "group", "aria-label": t("sso.provider"), children: presets.map((item) => (0, import_jsx_runtime2.jsx)(Button, { size: "sm", variant: item.id === preset.id ? "default" : "outline", "aria-pressed": item.id === preset.id, onClick: () => choose(item), children: item.other && type === "social" ? t("sso.other") : item.name }, item.id)) }) }), (0, import_jsx_runtime2.jsxs)(GuideStep, { label: (0, import_jsx_runtime2.jsx)(Label, { htmlFor: fieldId, children: t("sso.id") }), children: [(0, import_jsx_runtime2.jsx)(Input, { id: fieldId, className: "max-w-md read-only:cursor-default read-only:bg-muted read-only:text-muted-foreground", value: locked ? preset.id : providerId, readOnly: locked, "aria-readonly": locked, onChange: (event) => setProviderId(event.target.value.replace(/[^a-z0-9-]/giu, "")) }), (0, import_jsx_runtime2.jsx)("p", { className: "mt-1 text-xs text-muted-foreground", children: locked ? t("sso.idLocked", { name }) : t("sso.idHint") })] }), (0, import_jsx_runtime2.jsxs)(GuideStep, { label: t("sso.createApp", { name }), children: [(0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-2 rounded-lg bg-zinc-900 px-3 py-2 font-mono text-sm text-zinc-100", children: [(0, import_jsx_runtime2.jsx)("span", { className: "min-w-0 flex-1 break-all", "data-testid": "sso-callback", children: callback }), (0, import_jsx_runtime2.jsxs)(Button, { size: "sm", variant: "outline", className: "text-foreground", onClick: () => copy(callback), children: [(0, import_jsx_runtime2.jsx)(Copy, { "aria-hidden": true }), t("sso.copy")] })] }), (0, import_jsx_runtime2.jsx)("p", { className: "mt-1 text-xs text-muted-foreground", children: t("sso.callbackHint", { name }) }), context.originConfigured ? null : (0, import_jsx_runtime2.jsx)(PublicOriginWarning, { children: t("sso.publicOriginMissing") })] }), (0, import_jsx_runtime2.jsx)(GuideStep, { label: t("sso.firstSignIn"), children: (0, import_jsx_runtime2.jsx)(RadioGroup2, { value: signUp, onValueChange: (value) => setSignUp(value), className: "max-w-2xl", children: ["create", "existing"].map((option) => (0, import_jsx_runtime2.jsxs)("label", { className: "flex cursor-pointer items-start gap-3 rounded-lg border p-3 has-data-checked:border-primary has-data-checked:bg-primary/5", children: [(0, import_jsx_runtime2.jsx)(RadioGroupItem, { value: option, className: "mt-0.5" }), (0, import_jsx_runtime2.jsxs)("span", { children: [(0, import_jsx_runtime2.jsx)("span", { className: "block text-sm font-medium", children: t(`sso.${option}`) }), (0, import_jsx_runtime2.jsx)("span", { className: "block text-xs text-muted-foreground", children: t(`sso.${option}Hint`, { name }) })] })] }, option)) }) }), (0, import_jsx_runtime2.jsx)(GuideStep, { label: t("sso.handOver"), children: (0, import_jsx_runtime2.jsx)(PromptBox, { prompt, hint: t("sso.promptHint") }) }), (0, import_jsx_runtime2.jsx)(GuideStep, { label: t("sso.deploy"), children: (0, import_jsx_runtime2.jsx)("p", { className: "text-sm text-muted-foreground", children: t("sso.deployDescription", { prefix, name }) }) }), (0, import_jsx_runtime2.jsx)("div", { className: "flex justify-end border-t pt-4", children: (0, import_jsx_runtime2.jsx)(Button, { variant: "outline", render: (0, import_jsx_runtime2.jsx)(Link, { to: "..", relative: "path" }), nativeButton: false, children: t("sso.back") }) })] }) });
}
export {
  SsoGuidePage as default
};
//# sourceMappingURL=sso-guide-page-OJ5ACL52.js.map
