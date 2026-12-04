import {
  Input,
  Label
} from "./chunk-MHVCCAH7.js";
import {
  Button,
  Panel,
  SettingsPage,
  Spinner,
  useAuthenticationProviders,
  useAuthenticationTranslation
} from "./chunk-HG73FZKB.js";
import "./chunk-MC4DWAH6.js";
import {
  index_parts_exports as index_parts_exports2
} from "./chunk-EPOBIX4Z.js";
import {
  index_parts_exports
} from "./chunk-2X2NIWCL.js";
import "./chunk-2BD7M7UY.js";
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-JPU6OTG4.js";
import "./chunk-2Y4YY6PP.js";
import "./chunk-NODYUJX3.js";
import "./chunk-AA7ZCIPW.js";
import "./chunk-ZEFR6O4P.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-46SCIE4L.js";
import "./chunk-2JVJMQZO.js";
import "./chunk-3FPHE4II.js";
import "./chunk-K7EEFBYZ.js";
import "./chunk-EEA3677S.js";
import "./chunk-CVDRQ7NQ.js";
import "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import "./chunk-OW2RBYZA.js";
import "./chunk-YKQCI5MW.js";
import "./chunk-Y4YCJFYT.js";
import "./chunk-TIW5G2LZ.js";
import "./chunk-3GCBF4TM.js";
import "./chunk-YNMB35EM.js";
import "./chunk-4UHXERBE.js";
import "./chunk-3F5WKFPA.js";
import "./chunk-W6Y7MVLX.js";
import "./chunk-2QL3ZOJ5.js";
import "./chunk-QSZXY45J.js";
import "./chunk-A24SJTFL.js";
import "./chunk-TTCQWARG.js";
import {
  useAuthentication
} from "./chunk-BHHZZKQF.js";
import "./chunk-2P42ZE4E.js";
import {
  useAuthenticationErrorResolver
} from "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import {
  Check,
  KeyRound,
  Laptop,
  Smartphone,
  Terminal,
  X
} from "./chunk-LTCDQ2QN.js";
import {
  useClientApplication,
  useToaster
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-YXE6DXVM.js";
import {
  useLocale,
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
  __publicField,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/account-security-page.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/components/ui/checkbox.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Checkbox({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports2.Root, { "data-slot": "checkbox", className: cn("peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input transition-colors outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary", className), ...props, children: (0, import_jsx_runtime.jsx)(index_parts_exports2.Indicator, { "data-slot": "checkbox-indicator", className: "grid place-content-center text-current transition-none [&>svg]:size-3.5", children: (0, import_jsx_runtime.jsx)(Check, {}) }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/components/ui/dialog.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function Dialog({ ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports.Root, { "data-slot": "dialog", ...props });
}
function DialogPortal({ ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports.Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogOverlay({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports.Backdrop, { "data-slot": "dialog-overlay", className: cn("fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0", className), ...props });
}
function DialogContent({ className, children, showCloseButton = true, ...props }) {
  const { t } = useTranslation();
  return (0, import_jsx_runtime2.jsxs)(DialogPortal, { children: [(0, import_jsx_runtime2.jsx)(DialogOverlay, {}), (0, import_jsx_runtime2.jsxs)(index_parts_exports.Popup, { "data-slot": "dialog-content", className: cn("fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props, children: [children, showCloseButton && (0, import_jsx_runtime2.jsxs)(index_parts_exports.Close, { "data-slot": "dialog-close", render: (0, import_jsx_runtime2.jsx)(Button, { variant: "ghost", className: "absolute top-2 right-2", size: "icon-sm" }), children: [(0, import_jsx_runtime2.jsx)(X, {}), (0, import_jsx_runtime2.jsx)("span", { className: "sr-only", children: t("actions.close") })] })] })] });
}
function DialogHeader({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)("div", { "data-slot": "dialog-header", className: cn("flex flex-col gap-2", className), ...props });
}
function DialogFooter({ className, showCloseButton = false, children, ...props }) {
  const { t } = useTranslation();
  return (0, import_jsx_runtime2.jsxs)("div", { "data-slot": "dialog-footer", className: cn("-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end", className), ...props, children: [children, showCloseButton && (0, import_jsx_runtime2.jsx)(index_parts_exports.Close, { render: (0, import_jsx_runtime2.jsx)(Button, { variant: "outline" }), children: t("actions.close") })] });
}
function DialogTitle({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports.Title, { "data-slot": "dialog-title", className: cn("font-heading text-base leading-none font-medium", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/device.js
var BROWSERS = [
  [/\bEdg(?:e|A|iOS)?\//u, "Edge"],
  [/\bOPR\//u, "Opera"],
  [/\bFirefox\/|\bFxiOS\//u, "Firefox"],
  [/Chrome\/|\bCriOS\//u, "Chrome"],
  [/\bSafari\//u, "Safari"]
];
var SYSTEMS = [
  [/\biPhone|\biPad|\biPod/u, "iOS"],
  [/\bAndroid/u, "Android"],
  [/\bWindows/u, "Windows"],
  [/\bMac OS X|\bMacintosh|\bdarwin\b/u, "macOS"],
  [/\bCrOS/u, "ChromeOS"],
  [/\bLinux|\blinux\b/u, "Linux"]
];
function describeDevice(userAgent) {
  var _a, _b;
  const agent = (userAgent == null ? void 0 : userAgent.trim()) ?? "";
  if (!agent)
    return { kind: "unknown", mobile: false };
  const os = (_a = SYSTEMS.find(([pattern]) => pattern.test(agent))) == null ? void 0 : _a[1];
  if (/\bnode\/\d/u.test(agent) && !/Mozilla\//u.test(agent))
    return {
      kind: "commandLine",
      client: agent.split("/")[0] || void 0,
      ...os ? { os } : {},
      mobile: false
    };
  const browser = (_b = BROWSERS.find(([pattern]) => pattern.test(agent))) == null ? void 0 : _b[1];
  if (!browser)
    return { kind: "unknown", ...os ? { os } : {}, mobile: false };
  return {
    kind: "browser",
    client: browser,
    ...os ? { os } : {},
    mobile: /\bMobile\b|\biPhone|\bAndroid/u.test(agent)
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/linked-accounts.js
function isUsable(account, available) {
  return account.providerId === "credential" ? available.password : available.providers.includes(account.providerId);
}
function canUnlink(target, accounts, available) {
  return accounts.some((account) => account.id !== target.id && isUsable(account, available));
}
function passwordSignInKnownOn(config) {
  return config.has("auth.emailAndPassword.enabled") && config.get("auth.emailAndPassword.enabled") !== false;
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/account-security-page.js
var AuthCallError = class extends Error {
  constructor(error) {
    super("Authentication request failed.");
    __publicField(this, "error");
    this.error = error;
  }
};
async function unwrap(request) {
  const result = await request;
  if (result.error)
    throw new AuthCallError(result.error);
  return result.data;
}
function useList(load) {
  const [state, setState] = (0, import_react.useState)({ failed: false });
  const [attempt, setAttempt] = (0, import_react.useState)(0);
  (0, import_react.useEffect)(() => {
    let active = true;
    load().then((items) => {
      if (active)
        setState({ items, failed: false });
    }, () => {
      if (active)
        setState((current) => ({ ...current, failed: true }));
    });
    return () => {
      active = false;
    };
  }, [attempt]);
  const reload = (0, import_react.useCallback)(() => setAttempt((value) => value + 1), []);
  return { ...state, reload };
}
function AccountSecurityPage() {
  var _a;
  const { t } = useAuthenticationTranslation();
  const { client, session } = useAuthentication();
  const sessions = useList(() => unwrap(client.listSessions()));
  const accounts = useList(() => unwrap(client.listAccounts()));
  const user = session == null ? void 0 : session.user;
  const [renewedToken, setRenewedToken] = (0, import_react.useState)();
  const currentToken = renewedToken ?? (session == null ? void 0 : session.session.token);
  const credential = (_a = accounts.items) == null ? void 0 : _a.find((account) => account.providerId === "credential");
  return (0, import_jsx_runtime3.jsxs)(SettingsPage, { title: t("account.title"), description: t("account.description"), children: [(0, import_jsx_runtime3.jsxs)(Panel, { title: t("account.signIn.title"), children: [(0, import_jsx_runtime3.jsxs)("dl", { className: "grid gap-x-4 gap-y-2 px-4 py-3 text-sm grid-cols-[6rem_minmax(0,1fr)] sm:grid-cols-[8rem_1fr]", children: [(user == null ? void 0 : user.username) ? (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [(0, import_jsx_runtime3.jsx)("dt", { className: "text-muted-foreground", children: t("account.signIn.username") }), (0, import_jsx_runtime3.jsx)("dd", { className: "break-all", children: user.username })] }) : null, (0, import_jsx_runtime3.jsx)("dt", { className: "text-muted-foreground", children: t("account.signIn.email") }), (0, import_jsx_runtime3.jsx)("dd", { className: "break-all", children: user == null ? void 0 : user.email })] }), (0, import_jsx_runtime3.jsx)("p", { className: "border-t px-4 py-2 text-xs text-muted-foreground", children: t("account.signIn.contactAdmin") })] }), (0, import_jsx_runtime3.jsx)(PasswordPanel, { client, hasPassword: accounts.items ? Boolean(credential) : true, changedAt: credential == null ? void 0 : credential.updatedAt, otherDevices: sessions.items ? sessions.items.filter((item) => item.token !== currentToken).length : void 0, onChanged: (token) => {
    if (token)
      setRenewedToken(token);
    sessions.reload();
    accounts.reload();
  } }), (0, import_jsx_runtime3.jsx)(DevicesPanel, { client, currentToken, sessions }), (0, import_jsx_runtime3.jsx)(LinkedAccountsPanel, { client, accounts })] });
}
function useDateTime() {
  const { locale } = useLocale();
  return (value) => new Date(value).toLocaleString(locale, {
    dateStyle: "medium",
    timeStyle: "short"
  });
}
function PasswordPanel({ client, hasPassword, changedAt, otherDevices, onChanged }) {
  const { t } = useAuthenticationTranslation();
  const format = useDateTime();
  const [open, setOpen] = (0, import_react.useState)(false);
  return (0, import_jsx_runtime3.jsxs)(Panel, { title: t("account.password.title"), meta: changedAt ? t("account.password.changedAt", { date: format(changedAt) }) : void 0, actions: hasPassword ? (0, import_jsx_runtime3.jsx)(Button, { size: "sm", variant: "outline", onClick: () => setOpen(true), children: t("account.password.change") }) : void 0, children: [hasPassword ? null : (0, import_jsx_runtime3.jsx)("p", { className: "px-4 py-3 text-sm text-muted-foreground", children: t("account.password.none") }), (0, import_jsx_runtime3.jsx)(ChangePasswordDialog, { client, open, onOpenChange: setOpen, otherDevices, onChanged })] });
}
function ChangePasswordDialog({ client, open, onOpenChange, otherDevices, onChanged }) {
  const { t } = useAuthenticationTranslation();
  const resolveError = useAuthenticationErrorResolver();
  const toaster = useToaster();
  const currentId = (0, import_react.useId)();
  const nextId = (0, import_react.useId)();
  const confirmId = (0, import_react.useId)();
  const [current, setCurrent] = (0, import_react.useState)("");
  const [next, setNext] = (0, import_react.useState)("");
  const [confirm, setConfirm] = (0, import_react.useState)("");
  const [revokeOthers, setRevokeOthers] = (0, import_react.useState)(true);
  const [error, setError] = (0, import_react.useState)();
  const [pending, setPending] = (0, import_react.useState)(false);
  const reset = () => {
    setCurrent("");
    setNext("");
    setConfirm("");
    setError(void 0);
    setRevokeOthers(true);
  };
  const submit = async (event) => {
    var _a;
    event.preventDefault();
    if (next !== confirm) {
      setError(t("account.password.mismatch"));
      return;
    }
    setPending(true);
    setError(void 0);
    try {
      const result = await unwrap(client.changePassword({
        currentPassword: current,
        newPassword: next,
        revokeOtherSessions: revokeOthers
      }));
      toaster.show({ type: "success", title: t("account.password.changed") });
      onOpenChange(false);
      reset();
      onChanged((result == null ? void 0 : result.token) ?? void 0);
    } catch (failure) {
      setError((_a = resolveError(failure)) == null ? void 0 : _a.message);
    } finally {
      setPending(false);
    }
  };
  return (0, import_jsx_runtime3.jsx)(Dialog, { open, onOpenChange: (value) => {
    onOpenChange(value);
    if (!value)
      reset();
  }, children: (0, import_jsx_runtime3.jsx)(DialogContent, { className: "sm:max-w-md", children: (0, import_jsx_runtime3.jsxs)("form", { className: "grid gap-4", onSubmit: (event) => void submit(event), children: [(0, import_jsx_runtime3.jsx)(DialogHeader, { children: (0, import_jsx_runtime3.jsx)(DialogTitle, { children: t("account.password.change") }) }), (0, import_jsx_runtime3.jsxs)("div", { className: "grid gap-2", children: [(0, import_jsx_runtime3.jsx)(Label, { htmlFor: currentId, children: t("account.password.current") }), (0, import_jsx_runtime3.jsx)(Input, { id: currentId, type: "password", autoComplete: "current-password", required: true, value: current, onChange: (event) => setCurrent(event.target.value) })] }), (0, import_jsx_runtime3.jsxs)("div", { className: "grid gap-2", children: [(0, import_jsx_runtime3.jsx)(Label, { htmlFor: nextId, children: t("account.password.new") }), (0, import_jsx_runtime3.jsx)(Input, { id: nextId, type: "password", autoComplete: "new-password", required: true, value: next, onChange: (event) => setNext(event.target.value) })] }), (0, import_jsx_runtime3.jsxs)("div", { className: "grid gap-2", children: [(0, import_jsx_runtime3.jsx)(Label, { htmlFor: confirmId, children: t("account.password.confirm") }), (0, import_jsx_runtime3.jsx)(Input, { id: confirmId, type: "password", autoComplete: "new-password", required: true, value: confirm, onChange: (event) => setConfirm(event.target.value) })] }), (0, import_jsx_runtime3.jsxs)(Label, { className: "flex items-center gap-2 font-normal", children: [(0, import_jsx_runtime3.jsx)(Checkbox, { checked: revokeOthers, onCheckedChange: (value) => setRevokeOthers(value) }), otherDevices === void 0 ? t("account.password.revokeOthers") : t("account.password.revokeOthersCount", {
    count: otherDevices
  })] }), error ? (0, import_jsx_runtime3.jsx)("p", { role: "alert", className: "text-sm text-destructive", children: error }) : null, (0, import_jsx_runtime3.jsxs)(DialogFooter, { children: [(0, import_jsx_runtime3.jsx)(Button, { type: "button", variant: "outline", onClick: () => onOpenChange(false), children: t("account.cancel") }), (0, import_jsx_runtime3.jsxs)(Button, { type: "submit", disabled: pending, children: [pending ? (0, import_jsx_runtime3.jsx)(Spinner, {}) : null, t("account.save")] })] })] }) }) });
}
function DevicesPanel({ client, currentToken, sessions }) {
  const { t } = useAuthenticationTranslation();
  const format = useDateTime();
  const toaster = useToaster();
  const resolveError = useAuthenticationErrorResolver();
  const [busy, setBusy] = (0, import_react.useState)();
  const items = [...sessions.items ?? []].sort((a, b) => a.token === currentToken ? -1 : b.token === currentToken ? 1 : new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  const others = items.filter((item) => item.token !== currentToken).length;
  const run = async (key, action, done) => {
    var _a;
    setBusy(key);
    try {
      await action();
      toaster.show({ type: "success", title: done });
      sessions.reload();
    } catch (failure) {
      toaster.show({
        type: "error",
        title: ((_a = resolveError(failure)) == null ? void 0 : _a.message) ?? t("account.failed")
      });
    } finally {
      setBusy(void 0);
    }
  };
  return (0, import_jsx_runtime3.jsxs)(Panel, { title: t("account.devices.title"), meta: sessions.items ? t("account.devices.count", { count: items.length }) : void 0, actions: others ? (0, import_jsx_runtime3.jsx)(Button, { size: "sm", variant: "outline", className: "text-destructive", disabled: busy !== void 0, onClick: () => void run("others", () => unwrap(client.revokeOtherSessions()), t("account.devices.signedOutOthers")), children: t("account.devices.signOutOthers") }) : void 0, children: [sessions.items === void 0 ? (0, import_jsx_runtime3.jsx)("div", { className: "flex justify-center py-6", children: sessions.failed ? (0, import_jsx_runtime3.jsx)(Button, { size: "sm", variant: "outline", onClick: sessions.reload, children: t("settings.retry") }) : (0, import_jsx_runtime3.jsx)(Spinner, {}) }) : (0, import_jsx_runtime3.jsx)("ul", { children: items.map((item) => {
    const device = describeDevice(item.userAgent);
    const current = item.token === currentToken;
    const Icon = device.kind === "commandLine" ? Terminal : device.mobile ? Smartphone : Laptop;
    const name = device.kind === "commandLine" ? t("account.devices.commandLine", {
      client: device.client ?? "CLI"
    }) : device.kind === "browser" ? [device.client, device.os].filter(Boolean).join(" · ") : t("account.devices.unknown");
    return (0, import_jsx_runtime3.jsxs)("li", { "data-testid": "device-session", className: "flex flex-wrap items-center gap-x-4 gap-y-1 border-t px-4 py-3 first:border-t-0", children: [(0, import_jsx_runtime3.jsx)(Icon, { className: "size-5 shrink-0 text-muted-foreground", "aria-hidden": true }), (0, import_jsx_runtime3.jsxs)("div", { className: "min-w-48 flex-1", children: [(0, import_jsx_runtime3.jsx)("div", { className: "text-sm font-semibold", children: name }), (0, import_jsx_runtime3.jsx)("div", { className: "text-xs text-muted-foreground", children: item.ipAddress || t("account.devices.noAddress") })] }), current ? (0, import_jsx_runtime3.jsx)("span", { className: "rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300", children: t("account.devices.current") }) : (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [(0, import_jsx_runtime3.jsx)("span", { className: "text-xs text-muted-foreground", children: t("account.devices.lastUsed", {
      date: format(item.updatedAt)
    }) }), (0, import_jsx_runtime3.jsx)(Button, { size: "sm", variant: "outline", disabled: busy !== void 0, onClick: () => void run(item.id, () => unwrap(client.revokeSession({ token: item.token })), t("account.devices.signedOut")), children: t("account.devices.signOut") })] })] }, item.id);
  }) }), (0, import_jsx_runtime3.jsx)("p", { className: "border-t px-4 py-2 text-xs text-muted-foreground", children: t("account.devices.note") })] });
}
function LinkedAccountsPanel({ client, accounts }) {
  var _a;
  const { t } = useAuthenticationTranslation();
  const providers = useAuthenticationProviders();
  const toaster = useToaster();
  const resolveError = useAuthenticationErrorResolver();
  const [busy, setBusy] = (0, import_react.useState)();
  const passwordSignIn = passwordSignInKnownOn(useClientApplication().config.public);
  if (!((_a = providers.data) == null ? void 0 : _a.length))
    return null;
  const linked = accounts.items ?? [];
  const available = {
    password: passwordSignIn,
    providers: providers.data.map((provider) => provider.id)
  };
  const link = async (provider) => {
    var _a2;
    setBusy(provider.id);
    try {
      const callbackURL = window.location.href;
      const result = await unwrap(client.linkSocial({ provider: provider.id, callbackURL }));
      const url = result == null ? void 0 : result.url;
      if (url)
        window.location.assign(url);
    } catch (failure) {
      toaster.show({
        type: "error",
        title: ((_a2 = resolveError(failure)) == null ? void 0 : _a2.message) ?? t("account.failed")
      });
      setBusy(void 0);
    }
  };
  const unlink = async (provider, account) => {
    var _a2;
    setBusy(provider.id);
    try {
      await unwrap(client.unlinkAccount({ accountId: account.id }));
      toaster.show({ type: "success", title: t("account.linked.unlinked") });
      accounts.reload();
    } catch (failure) {
      toaster.show({
        type: "error",
        title: ((_a2 = resolveError(failure)) == null ? void 0 : _a2.message) ?? t("account.failed")
      });
    } finally {
      setBusy(void 0);
    }
  };
  return (0, import_jsx_runtime3.jsxs)(Panel, { title: t("account.linked.title"), meta: t("account.linked.description"), children: [(0, import_jsx_runtime3.jsx)("ul", { children: providers.data.map((provider) => {
    const account = linked.find((item) => item.providerId === provider.id);
    return (0, import_jsx_runtime3.jsxs)("li", { "data-testid": `linked-account-${provider.id}`, className: "flex flex-wrap items-center gap-x-4 gap-y-1 border-t px-4 py-3 first:border-t-0", children: [(0, import_jsx_runtime3.jsx)(KeyRound, { className: "size-4 text-muted-foreground", "aria-hidden": true }), (0, import_jsx_runtime3.jsx)("div", { className: "min-w-32 flex-1 text-sm font-medium", children: provider.name }), (0, import_jsx_runtime3.jsx)("span", { className: "text-sm text-muted-foreground", children: account ? t("account.linked.linkedAs", { id: account.accountId }) : t("account.linked.notLinked") }), account ? (0, import_jsx_runtime3.jsx)(Button, { size: "sm", variant: "outline", disabled: busy !== void 0 || !canUnlink(account, linked, available), onClick: () => void unlink(provider, account), children: t("account.linked.unlink") }) : (0, import_jsx_runtime3.jsx)(Button, { size: "sm", variant: "outline", disabled: busy !== void 0, onClick: () => void link(provider), children: t("account.linked.link") })] }, provider.id);
  }) }), (0, import_jsx_runtime3.jsx)("p", { className: "border-t px-4 py-2 text-xs text-muted-foreground", children: t("account.linked.lastMethod") })] });
}
export {
  AccountSecurityPage as default
};
//# sourceMappingURL=account-security-page-JUSLUUP3.js.map
