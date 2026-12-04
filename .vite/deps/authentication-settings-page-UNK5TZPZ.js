import {
  Button,
  HowToChange,
  Panel,
  SettingHeader,
  SettingRow,
  SettingsLoadError,
  SettingsPage,
  SourceBadge,
  Spinner,
  StatusBadge,
  useAuthenticationSettings,
  useAuthenticationTranslation,
  useDuration
} from "./chunk-HG73FZKB.js";
import {
  index_parts_exports
} from "./chunk-4ECSGUJR.js";
import "./chunk-BOCVUING.js";
import "./chunk-MC4DWAH6.js";
import "./chunk-DEUVDA5S.js";
import "./chunk-IBOS5OVG.js";
import "./chunk-ZVW3UY4E.js";
import "./chunk-4TROLXU5.js";
import "./chunk-ZEFR6O4P.js";
import "./chunk-46SCIE4L.js";
import "./chunk-2JVJMQZO.js";
import "./chunk-GAIP74ZH.js";
import "./chunk-EEA3677S.js";
import "./chunk-CVDRQ7NQ.js";
import {
  cva
} from "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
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
import {
  authenticationClientSettingsToken
} from "./chunk-2P42ZE4E.js";
import "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import {
  Check,
  TriangleAlert,
  X
} from "./chunk-LTCDQ2QN.js";
import {
  useService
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
import "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/authentication-settings-page.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/sign-in-entries.js
function providerEntries(methods, signInButtons) {
  const configured = methods.filter((method) => method.status === "enabled").flatMap((method) => method.providers);
  const buttons = new Set(signInButtons);
  return {
    shown: configured.filter((id) => buttons.has(id)),
    withoutButton: configured.filter((id) => !buttons.has(id))
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/components/ui/tabs.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Tabs({ className, orientation = "horizontal", ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Root, { "data-slot": "tabs", "data-orientation": orientation, className: cn("group/tabs flex gap-2 data-horizontal:flex-col", className), ...props });
}
var tabsListVariantsBase = cva("group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none", {
  variants: {
    variant: {
      default: "bg-muted",
      line: "gap-1 bg-transparent"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function tabsListVariants(props) {
  return tabsListVariantsBase(props);
}
function TabsList({ className, variant = "default", ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.List, { "data-slot": "tabs-list", "data-variant": variant, className: cn(tabsListVariants({ variant }), className), ...props });
}
function TabsTrigger({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Tab, { "data-slot": "tabs-trigger", className: cn("relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent", "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground", "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100", className), ...props });
}
function TabsContent({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Panel, { "data-slot": "tabs-content", className: cn("flex-1 text-sm outline-none", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/authentication-settings-page.js
var GUIDE_PATHS = {
  sso: "sso?type=sso",
  social: "sso?type=social",
  twoFactor: "two-factor",
  passkey: "passkey"
};
var TABS = ["methods", "registration", "password", "session"];
var ISSUE_TABS = {
  passwordResetUnavailable: "password",
  publicOriginMissing: "password",
  registrationFeedback: "registration"
};
function AuthenticationSettingsPage() {
  const { t } = useAuthenticationTranslation();
  const settings = useAuthenticationSettings();
  const [params, setParams] = useSearchParams();
  const requested = params.get("tab");
  const tab = TABS.includes(requested) ? requested : "methods";
  const select = (next) => setParams((current) => {
    const copy = new URLSearchParams(current);
    if (next === "methods")
      copy.delete("tab");
    else
      copy.set("tab", next);
    return copy;
  }, { replace: true });
  return (0, import_jsx_runtime2.jsx)(SettingsPage, { title: t("settings.title"), description: t("settings.description"), children: settings.isPending ? (0, import_jsx_runtime2.jsx)("div", { className: "flex justify-center py-12", children: (0, import_jsx_runtime2.jsx)(Spinner, {}) }) : settings.data ? (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsx)(Issues, { settings: settings.data, onOpen: select }), (0, import_jsx_runtime2.jsxs)(Tabs, { value: tab, onValueChange: (value) => select(value), children: [(0, import_jsx_runtime2.jsx)("div", { className: "-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0", children: (0, import_jsx_runtime2.jsx)(TabsList, { variant: "line", children: TABS.map((name) => (0, import_jsx_runtime2.jsx)(TabsTrigger, { value: name, children: t(`settings.tabs.${name}`) }, name)) }) }), (0, import_jsx_runtime2.jsx)(TabsContent, { value: "methods", className: "mt-4 space-y-4", children: (0, import_jsx_runtime2.jsx)(MethodsTab, { settings: settings.data }) }), (0, import_jsx_runtime2.jsx)(TabsContent, { value: "registration", className: "mt-4 space-y-4", children: (0, import_jsx_runtime2.jsx)(RegistrationTab, { settings: settings.data }) }), (0, import_jsx_runtime2.jsx)(TabsContent, { value: "password", className: "mt-4 space-y-4", children: (0, import_jsx_runtime2.jsx)(PasswordTab, { settings: settings.data }) }), (0, import_jsx_runtime2.jsx)(TabsContent, { value: "session", className: "mt-4 space-y-4", children: (0, import_jsx_runtime2.jsx)(SessionTab, { settings: settings.data }) })] })] }) : (0, import_jsx_runtime2.jsx)(SettingsLoadError, { onRetry: settings.refetch }) });
}
function Issues({ settings, onOpen }) {
  const { t } = useAuthenticationTranslation();
  if (!settings.issues.length)
    return null;
  return (0, import_jsx_runtime2.jsxs)("div", { role: "status", className: "rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-200", children: [(0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-2 font-semibold", children: [(0, import_jsx_runtime2.jsx)(TriangleAlert, { className: "size-4", "aria-hidden": true }), t("settings.issues.title", { count: settings.issues.length })] }), (0, import_jsx_runtime2.jsx)("ul", { className: "mt-2 space-y-1.5", children: settings.issues.map((issue) => (0, import_jsx_runtime2.jsxs)("li", { className: "flex flex-wrap items-baseline gap-x-2", children: [(0, import_jsx_runtime2.jsx)("span", { children: t(`settings.issues.${issue.code}`) }), (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "font-medium underline underline-offset-2", onClick: () => onOpen(ISSUE_TABS[issue.code]), children: t("settings.issues.view") })] }, issue.code)) })] });
}
function methodText(t, text) {
  return text ? t(text.key, { ns: text.ns, defaultValue: text.defaultValue }) : "";
}
function MethodsTab({ settings }) {
  const { t } = useAuthenticationTranslation();
  const page = settings.signInPage;
  const providers = providerEntries(settings.methods, useService(authenticationClientSettingsToken).signInButtons);
  return (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsxs)(Panel, { children: [(0, import_jsx_runtime2.jsxs)("div", { className: "hidden gap-4 border-b bg-muted/40 px-4 py-2 text-xs font-semibold text-muted-foreground lg:grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1.2fr)_8rem_9rem_7rem]", children: [(0, import_jsx_runtime2.jsx)("div", { children: t("settings.columns.method") }), (0, import_jsx_runtime2.jsx)("div", { children: t("settings.columns.config") }), (0, import_jsx_runtime2.jsx)("div", { children: t("settings.columns.status") }), (0, import_jsx_runtime2.jsx)("div", { children: t("settings.columns.source") }), (0, import_jsx_runtime2.jsx)("div", {})] }), settings.methods.map((method) => (0, import_jsx_runtime2.jsxs)("div", { "data-testid": `sign-in-method-${method.id}`, className: "grid gap-2 border-t px-4 py-3 first:border-t-0 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1.2fr)_8rem_9rem_7rem] lg:items-center lg:gap-4", children: [(0, import_jsx_runtime2.jsxs)("div", { className: "min-w-0", children: [(0, import_jsx_runtime2.jsx)("div", { className: "text-sm font-semibold", children: methodText(t, method.title) }), method.description ? (0, import_jsx_runtime2.jsx)("div", { className: "text-xs text-muted-foreground", children: methodText(t, method.description) }) : null, method.providers.length ? (0, import_jsx_runtime2.jsx)("div", { className: "mt-1 text-xs text-muted-foreground", children: method.providers.join(", ") }) : null] }), (0, import_jsx_runtime2.jsx)("div", { className: "min-w-0", children: method.config ? (0, import_jsx_runtime2.jsx)("code", { className: "rounded bg-muted px-1.5 py-0.5 text-xs break-words", children: method.config }) : null }), (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center gap-2 lg:contents", children: [(0, import_jsx_runtime2.jsx)("div", { children: (0, import_jsx_runtime2.jsx)(StatusBadge, { on: method.status === "enabled", children: t(`settings.status.${method.status}`) }) }), (0, import_jsx_runtime2.jsx)("div", { children: method.origin ? (0, import_jsx_runtime2.jsx)(SourceBadge, { origin: method.origin }) : (0, import_jsx_runtime2.jsx)("span", { className: "text-muted-foreground", children: "—" }) })] }), (0, import_jsx_runtime2.jsx)("div", { className: "lg:text-right", children: method.detailsPath ? (0, import_jsx_runtime2.jsx)(Button, { size: "sm", variant: "outline", render: (0, import_jsx_runtime2.jsx)(Link, { to: method.detailsPath }), nativeButton: false, children: t("settings.methods.details") }) : method.status === "notConfigured" && method.guide ? (0, import_jsx_runtime2.jsx)(Button, { size: "sm", variant: "outline", render: (0, import_jsx_runtime2.jsx)(Link, { to: GUIDE_PATHS[method.guide] }), nativeButton: false, children: t("settings.methods.howToEnable") }) : null })] }, method.id))] }), (0, import_jsx_runtime2.jsx)(Panel, { title: t("settings.signInPage.title"), children: (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap gap-2 px-4 py-3", children: [(0, import_jsx_runtime2.jsx)(Entry, { on: page.password, children: t("settings.signInPage.password") }), (0, import_jsx_runtime2.jsx)(Entry, { on: page.signUp, children: t("settings.signInPage.signUp") }), (0, import_jsx_runtime2.jsx)(Entry, { on: page.forgotPassword, children: t("settings.signInPage.forgotPassword") }), providers.shown.length ? (0, import_jsx_runtime2.jsx)(Entry, { on: true, children: t("settings.signInPage.providers", {
    names: providers.shown.join(", ")
  }) }) : null, providers.withoutButton.length ? (0, import_jsx_runtime2.jsx)(Entry, { on: false, note: t("settings.signInPage.noButton"), children: t("settings.signInPage.providers", {
    names: providers.withoutButton.join(", ")
  }) }) : null, providers.shown.length || providers.withoutButton.length ? null : (0, import_jsx_runtime2.jsx)(Entry, { on: false, children: t("settings.signInPage.noProviders") })] }) }), (0, import_jsx_runtime2.jsxs)("ul", { className: "list-disc space-y-1 pl-5 text-sm text-muted-foreground", children: [(0, import_jsx_runtime2.jsx)("li", { children: t("settings.methods.noteRedeploy") }), (0, import_jsx_runtime2.jsx)("li", { children: t("settings.methods.noteUsers") })] })] });
}
function Entry({ on, note, children }) {
  const { t } = useAuthenticationTranslation();
  return (0, import_jsx_runtime2.jsxs)("span", { className: on ? "rounded-full border px-3 py-0.5 text-sm" : "rounded-full border border-dashed px-3 py-0.5 text-sm text-muted-foreground", children: [children, on ? null : ` (${note ?? t("settings.signInPage.hidden")})`] });
}
function yesNo(t, value) {
  return value ? t("settings.yes") : t("settings.no");
}
function snippet(yaml, origins) {
  const variables = origins.filter((origin) => origin.env);
  return [
    "# config.yml",
    yaml,
    ...variables.map((origin) => `# ${origin.path} is set by ${origin.env}; change it there.`)
  ].join("\n");
}
function RegistrationTab({ settings }) {
  const { t } = useAuthenticationTranslation();
  const registration = settings.registration;
  return (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsxs)(Panel, { children: [(0, import_jsx_runtime2.jsx)(SettingHeader, { title: t("settings.registration.title") }), (0, import_jsx_runtime2.jsx)(SettingRow, { label: t("settings.registration.selfSignUp"), hint: t("settings.registration.selfSignUpHint"), value: (0, import_jsx_runtime2.jsx)(StatusBadge, { on: registration.selfSignUp.value, children: registration.selfSignUp.value ? t("settings.registration.allowed") : t("settings.registration.notAllowed") }), origin: registration.selfSignUp.origin }), (0, import_jsx_runtime2.jsx)(SettingRow, { label: t("settings.registration.autoSignIn"), value: yesNo(t, registration.autoSignIn.value), origin: registration.autoSignIn.origin }), (0, import_jsx_runtime2.jsx)(SettingRow, { label: t("settings.registration.requireEmailVerification"), hint: t("settings.registration.requireEmailVerificationHint"), value: registration.requireEmailVerification.value ? t("settings.registration.required") : t("settings.registration.notRequired"), origin: registration.requireEmailVerification.origin }), (0, import_jsx_runtime2.jsx)(HowToChange, { snippet: snippet([
    "auth:",
    "  emailAndPassword:",
    "    disableSignUp: true # invitation only",
    "    autoSignIn: true"
  ].join("\n"), [registration.selfSignUp.origin, registration.autoSignIn.origin]) })] }), (0, import_jsx_runtime2.jsx)(Panel, { title: t("settings.registration.invite"), actions: (0, import_jsx_runtime2.jsx)(Button, { size: "sm", variant: "outline", render: (0, import_jsx_runtime2.jsx)(Link, { to: "/settings/users" }), nativeButton: false, children: t("settings.registration.inviteAction") }), children: (0, import_jsx_runtime2.jsx)("p", { className: "px-4 py-3 text-sm text-muted-foreground", children: t("settings.registration.inviteDescription") }) }), (0, import_jsx_runtime2.jsxs)("ul", { className: "list-disc space-y-1 pl-5 text-sm text-muted-foreground", children: [(0, import_jsx_runtime2.jsx)("li", { children: t("settings.registration.noteDisable") }), (0, import_jsx_runtime2.jsx)("li", { children: t("settings.registration.noteFeedback") })] })] });
}
function PasswordTab({ settings }) {
  const { t } = useAuthenticationTranslation();
  const { password, passwordReset: reset, app } = settings;
  const sender = reset.sender;
  const senderName = sender.kind === "mailer" ? t("settings.reset.senderMailer", { name: sender.mailer }) : sender.kind === "inline" ? t("settings.reset.senderInline", { provider: sender.provider ?? "" }) : t(`settings.reset.sender_${sender.kind}`);
  const mailer = sender.kind === "mailer" && sender.mailer ? sender.mailer : "system";
  return (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsxs)(Panel, { children: [(0, import_jsx_runtime2.jsx)(SettingHeader, { title: t("settings.password.title") }), (0, import_jsx_runtime2.jsx)(SettingRow, { label: t("settings.password.length"), value: t("settings.password.lengthValue", {
    min: password.minLength.value,
    max: password.maxLength.value
  }), origin: password.minLength.origin }), password.username ? (0, import_jsx_runtime2.jsx)(SettingRow, { label: t("settings.password.username"), value: t("settings.password.usernameValue", {
    min: password.username.minLength,
    max: password.username.maxLength
  }), origin: password.username.origin }) : null, (0, import_jsx_runtime2.jsx)(HowToChange, { snippet: snippet(["auth:", "  emailAndPassword:", "    minPasswordLength: 10"].join("\n"), [password.minLength.origin]) })] }), (0, import_jsx_runtime2.jsxs)(Panel, { title: t("settings.reset.title"), meta: (0, import_jsx_runtime2.jsx)(StatusBadge, { on: reset.available, tone: "warning", children: reset.available ? t("settings.status.enabled") : t("settings.reset.off") }), children: [(0, import_jsx_runtime2.jsxs)("div", { className: "space-y-3 px-4 py-3", children: [reset.customSender ? (0, import_jsx_runtime2.jsx)("p", { className: "text-sm", children: t("settings.reset.custom") }) : (0, import_jsx_runtime2.jsxs)("ul", { className: "space-y-3", children: [(0, import_jsx_runtime2.jsx)(Check2, { ok: reset.enabled.value === true, title: t("settings.reset.enabled"), detail: (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsx)("code", { className: "rounded bg-muted px-1.5 py-0.5 text-xs", children: "auth.passwordReset.enabled" }), " ", reset.enabled.value === null ? t("settings.reset.notSet") : String(reset.enabled.value)] }), origin: reset.enabled.origin }), (0, import_jsx_runtime2.jsx)(Check2, { ok: sender.configured, title: t("settings.reset.sender"), detail: senderName }), (0, import_jsx_runtime2.jsx)(Check2, { ok: reset.publicOrigin, title: t("settings.reset.publicOrigin"), detail: (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsx)("code", { className: "rounded bg-muted px-1.5 py-0.5 text-xs", children: "app.publicOrigin" }), " ", app.publicOrigin.value ?? t("settings.reset.publicOriginMissing")] }), origin: app.publicOrigin.origin })] }), (0, import_jsx_runtime2.jsx)("p", { className: reset.available ? "rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-900 dark:text-emerald-200" : "rounded-lg bg-amber-500/10 px-3 py-2 text-sm text-amber-900 dark:text-amber-200", children: reset.available ? t("settings.reset.availableNote") : t("settings.reset.unavailableNote") })] }), (0, import_jsx_runtime2.jsx)(HowToChange, { snippet: snippet([
    "app:",
    "  publicOrigin: https://apps.example.com",
    "auth:",
    "  passwordReset:",
    "    enabled: true",
    `    mailer: ${mailer}`
  ].join("\n"), [reset.enabled.origin, app.publicOrigin.origin]) })] }), (0, import_jsx_runtime2.jsxs)("ul", { className: "list-disc space-y-1 pl-5 text-sm text-muted-foreground", children: [(0, import_jsx_runtime2.jsx)("li", { children: t("settings.reset.noteRateLimit") }), (0, import_jsx_runtime2.jsx)("li", { children: t("settings.reset.noteSessions") })] })] });
}
function Check2({ ok, title, detail, origin }) {
  return (0, import_jsx_runtime2.jsxs)("li", { className: "flex items-start gap-3", children: [(0, import_jsx_runtime2.jsx)("span", { className: ok ? "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300", children: ok ? (0, import_jsx_runtime2.jsx)(Check, { className: "size-3.5", "aria-label": "OK" }) : (0, import_jsx_runtime2.jsx)(X, { className: "size-3.5", "aria-label": "Missing" }) }), (0, import_jsx_runtime2.jsxs)("div", { className: "min-w-0 flex-1", children: [(0, import_jsx_runtime2.jsx)("div", { className: "text-sm font-semibold", children: title }), (0, import_jsx_runtime2.jsx)("div", { className: "text-xs break-words text-muted-foreground", children: detail })] }), origin ? (0, import_jsx_runtime2.jsx)(SourceBadge, { origin }) : null] });
}
function SessionTab({ settings }) {
  var _a;
  const { t } = useAuthenticationTranslation();
  const duration = useDuration();
  const { session, security } = settings;
  const keys = security.signingKeys;
  const older = keys.versions.filter((version) => version !== keys.currentVersion).length;
  return (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsxs)(Panel, { children: [(0, import_jsx_runtime2.jsx)(SettingHeader, { title: t("settings.session.title") }), (0, import_jsx_runtime2.jsx)(SettingRow, { label: t("settings.session.expiresIn"), hint: t("settings.session.expiresInHint"), value: duration(session.expiresIn.value), origin: session.expiresIn.origin }), (0, import_jsx_runtime2.jsx)(SettingRow, { label: t("settings.session.updateAge"), value: t("settings.session.updateAgeValue", {
    duration: duration(session.updateAge.value)
  }), origin: session.updateAge.origin }), (0, import_jsx_runtime2.jsx)(SettingRow, { label: t("settings.session.storage"), hint: t("settings.session.storageHint"), value: t(`settings.session.storage_${session.storage.value}`), origin: session.storage.origin }), (0, import_jsx_runtime2.jsx)(SettingRow, { label: t("settings.session.cookieCache"), hint: t("settings.session.cookieCacheHint"), value: yesNo(t, session.cookieCache.value), origin: session.cookieCache.origin }), (0, import_jsx_runtime2.jsx)(SettingRow, { label: t("settings.session.cookie"), value: [
    session.cookie.secure ? t("settings.session.httpsOnly") : t("settings.session.httpAndHttps"),
    `SameSite=${((_a = session.cookie.sameSite[0]) == null ? void 0 : _a.toUpperCase()) ?? ""}${session.cookie.sameSite.slice(1)}`,
    ...session.cookie.httpOnly ? ["HttpOnly"] : []
  ].join(" · "), origin: session.cookie.origin }), (0, import_jsx_runtime2.jsx)(HowToChange, { snippet: snippet([
    "auth:",
    "  session:",
    "    expiresIn: 604800 # seconds, 7 days",
    "    updateAge: 86400 # seconds, 1 day"
  ].join("\n"), [session.expiresIn.origin, session.updateAge.origin]) })] }), (0, import_jsx_runtime2.jsxs)(Panel, { children: [(0, import_jsx_runtime2.jsx)(SettingHeader, { title: t("settings.security.title") }), (0, import_jsx_runtime2.jsx)(SettingRow, { label: t("settings.security.signingKeys"), hint: t("settings.security.signingKeysHint"), value: keys.kind === "authSecret" ? t("settings.security.keys_authSecret") : t(`settings.security.keys_${keys.kind}`, {
    version: keys.currentVersion ?? "—",
    count: older
  }), origin: keys.origin }), (0, import_jsx_runtime2.jsx)(SettingRow, { label: t("settings.security.oauthTokens"), value: security.encryptOAuthTokens.value ? t("settings.security.encrypted") : t("settings.security.notEncrypted"), origin: security.encryptOAuthTokens.origin }), (0, import_jsx_runtime2.jsx)(SettingRow, { label: t("settings.security.rateLimit"), value: security.rateLimit.enabled ? t("settings.security.rateLimitOn", {
    max: security.rateLimit.max,
    window: duration(security.rateLimit.window)
  }) : t("settings.security.rateLimitOff"), origin: security.rateLimit.origin }), (0, import_jsx_runtime2.jsx)(HowToChange, { snippet: snippet([
    "auth:",
    "  rateLimit:",
    "    enabled: true",
    "    window: 10",
    "    max: 100"
  ].join("\n"), [security.rateLimit.origin]), note: t("settings.security.keysNote") })] }), (0, import_jsx_runtime2.jsx)(Panel, { title: t("settings.blocked.title"), children: (0, import_jsx_runtime2.jsxs)("dl", { className: "grid gap-x-4 gap-y-2 px-4 py-3 text-sm sm:grid-cols-[10rem_1fr]", children: [(0, import_jsx_runtime2.jsx)("dt", { className: "text-muted-foreground", children: t("settings.blocked.disabled") }), (0, import_jsx_runtime2.jsx)("dd", { children: t("settings.blocked.disabledDescription") }), (0, import_jsx_runtime2.jsx)("dt", { className: "text-muted-foreground", children: t("settings.blocked.service") }), (0, import_jsx_runtime2.jsx)("dd", { children: t("settings.blocked.serviceDescription") })] }) })] });
}
export {
  AuthenticationSettingsPage as default
};
//# sourceMappingURL=authentication-settings-page-UNK5TZPZ.js.map
