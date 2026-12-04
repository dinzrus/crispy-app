import {
  useApiKeysApi
} from "./chunk-HXDMQ5Y6.js";
import {
  Alert,
  AlertDescription,
  Badge,
  ConfirmDialog,
  ErrorAlert,
  IDLE_REMINDER_DAYS,
  KeyExpiry,
  KeyScopeSummary,
  LastUsed,
  PageContainer,
  PageHeader,
  RotatedKeyDialog,
  Skeleton,
  formatDate,
  idleDays
} from "./chunk-NLVAPOBZ.js";
import {
  Button
} from "./chunk-5OPJABTX.js";
import "./chunk-Y447CCHF.js";
import "./chunk-MC4DWAH6.js";
import "./chunk-JPU6OTG4.js";
import "./chunk-AA7ZCIPW.js";
import "./chunk-ZEFR6O4P.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-2JVJMQZO.js";
import {
  API_KEYS_NAMESPACE
} from "./chunk-Y75KV22X.js";
import "./chunk-K7EEFBYZ.js";
import "./chunk-EEA3677S.js";
import "./chunk-CVDRQ7NQ.js";
import "./chunk-TZX5Q67L.js";
import "./chunk-EYDVHQZ3.js";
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
  Plus,
  TriangleAlert
} from "./chunk-LTCDQ2QN.js";
import {
  useToaster
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  Link,
  Outlet,
  useLocation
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

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/pages/personal-keys.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var PHONE_PLUS = "max-sm:size-8 max-sm:px-0 max-sm:has-data-[icon=inline-start]:pl-0 max-sm:has-data-[icon=inline-end]:pr-0";
function PersonalKeysPage() {
  var _a;
  const { t, i18n } = useTranslation(API_KEYS_NAMESPACE);
  const api = useApiKeysApi();
  const toaster = useToaster();
  const location = useLocation();
  const [state, setState] = (0, import_react.useState)({});
  const [revision, setRevision] = (0, import_react.useState)(0);
  const reload = (0, import_react.useCallback)(() => setRevision((value) => value + 1), []);
  const [revoking, setRevoking] = (0, import_react.useState)();
  const [rotating, setRotating] = (0, import_react.useState)();
  const [rotated, setRotated] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    let active = true;
    api.list().then((result) => {
      if (active)
        setState({ keys: result.data, meta: result.meta });
    }, (error) => {
      if (active)
        setState((current) => ({ ...current, error }));
    });
    return () => {
      active = false;
    };
  }, [api, revision, location.pathname]);
  const keys = state.keys;
  const mayCreate = ((_a = state.meta) == null ? void 0 : _a.mayCreate) ?? false;
  const reminders = [];
  for (const key of keys ?? []) {
    if (key.permissions === null)
      reminders.push(t("personal.reminderSameAsMe", { name: key.name ?? "" }));
    else if (idleDays(key) >= IDLE_REMINDER_DAYS)
      reminders.push(t("personal.reminderIdle", {
        name: key.name ?? "",
        days: idleDays(key)
      }));
  }
  return (0, import_jsx_runtime.jsxs)(PageContainer, { children: [(0, import_jsx_runtime.jsx)(PageHeader, { title: t("personal.title"), description: t("personal.description"), actions: mayCreate ? (0, import_jsx_runtime.jsxs)(Button, { className: PHONE_PLUS, nativeButton: false, render: (0, import_jsx_runtime.jsx)(Link, { to: "create" }), "aria-label": t("personal.newKey"), children: [(0, import_jsx_runtime.jsx)(Plus, { "aria-hidden": true, "data-icon": "inline-start" }), (0, import_jsx_runtime.jsx)("span", { className: "max-sm:sr-only", children: t("personal.newKey") })] }) : null }), state.error ? (0, import_jsx_runtime.jsx)(ErrorAlert, { error: state.error, onRetry: reload }) : !keys || !state.meta ? (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-2", "aria-busy": true, children: [(0, import_jsx_runtime.jsx)(Skeleton, { className: "h-14 w-full" }), (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-14 w-full" })] }) : (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [!mayCreate && keys.length > 0 && (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted-foreground", children: t("personal.cannotCreate") }), (0, import_jsx_runtime.jsxs)("section", { "data-slot": "api-key-list", className: "min-w-0 rounded-xl border bg-card text-card-foreground", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 border-b px-4 py-3", children: [(0, import_jsx_runtime.jsx)("h2", { className: "text-sm font-semibold", children: t("personal.myKeys") }), (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted-foreground", children: t("personal.count", { count: keys.length }) })] }), keys.length === 0 ? (0, import_jsx_runtime.jsx)("p", { className: "px-4 py-8 text-center text-sm text-muted-foreground", children: mayCreate ? t("personal.empty") : t("personal.emptyCannotCreate") }) : (0, import_jsx_runtime.jsxs)("div", { role: "table", className: "min-w-0", children: [(0, import_jsx_runtime.jsxs)("div", { role: "row", className: "hidden gap-3 bg-muted/40 px-4 py-2 text-xs font-medium text-muted-foreground md:grid md:grid-cols-[minmax(10rem,1.3fr)_minmax(12rem,1.6fr)_8rem_8rem_10rem]", children: [(0, import_jsx_runtime.jsx)("span", { role: "columnheader", children: t("personal.columns.name") }), (0, import_jsx_runtime.jsx)("span", { role: "columnheader", children: t("personal.columns.scope") }), (0, import_jsx_runtime.jsx)("span", { role: "columnheader", children: t("personal.columns.expiry") }), (0, import_jsx_runtime.jsx)("span", { role: "columnheader", children: t("personal.columns.lastUsed") }), (0, import_jsx_runtime.jsx)("span", { role: "columnheader", className: "sr-only", children: t("personal.open") })] }), keys.map((key) => (0, import_jsx_runtime.jsxs)("div", { role: "row", "data-slot": "api-key-row", className: "grid min-w-0 gap-2 border-t px-4 py-3 text-sm md:grid-cols-[minmax(10rem,1.3fr)_minmax(12rem,1.6fr)_8rem_8rem_10rem] md:items-center md:gap-3", children: [(0, import_jsx_runtime.jsxs)("div", { role: "cell", className: "min-w-0", children: [(0, import_jsx_runtime.jsx)(Link, { to: encodeURIComponent(key.id), className: "font-medium break-words hover:underline", children: key.name }), (0, import_jsx_runtime.jsxs)("div", { className: "text-xs text-muted-foreground", children: [(0, import_jsx_runtime.jsxs)("code", { className: "font-mono", children: [key.start ?? "—", "…"] }), " · ", t("common.createdOn", {
    date: formatDate(key.createdAt, i18n.language)
  })] })] }), (0, import_jsx_runtime.jsx)("div", { role: "cell", className: "min-w-0", children: (0, import_jsx_runtime.jsx)(KeyScopeSummary, { permissions: key.permissions ?? null }) }), (0, import_jsx_runtime.jsx)(Cell, { label: t("personal.columns.expiry"), children: key.enabled ? (0, import_jsx_runtime.jsx)(KeyExpiry, { expiresAt: key.expiresAt }) : (0, import_jsx_runtime.jsx)(Badge, { variant: "secondary", children: t("common.disabled") }) }), (0, import_jsx_runtime.jsx)(Cell, { label: t("personal.columns.lastUsed"), children: (0, import_jsx_runtime.jsx)(LastUsed, { value: key.lastUsedAt }) }), (0, import_jsx_runtime.jsxs)("div", { role: "cell", className: "flex flex-wrap gap-2 md:justify-end", children: [mayCreate && (0, import_jsx_runtime.jsx)(Button, { type: "button", size: "sm", variant: "outline", onClick: () => setRotating(key), children: t("personal.rotate") }), (0, import_jsx_runtime.jsx)(Button, { type: "button", size: "sm", variant: "outline", className: "text-destructive", onClick: () => setRevoking(key), children: t("personal.revoke") })] })] }, key.id))] })] }), reminders.map((reminder) => (0, import_jsx_runtime.jsxs)(Alert, { className: "border-amber-500/40 bg-amber-500/5 text-amber-900 dark:text-amber-200", children: [(0, import_jsx_runtime.jsx)(TriangleAlert, { "aria-hidden": true }), (0, import_jsx_runtime.jsx)(AlertDescription, { className: "text-inherit", children: reminder })] }, reminder))] }), (0, import_jsx_runtime.jsx)(ConfirmDialog, { open: revoking !== void 0, title: t("personal.revokeTitle", { name: (revoking == null ? void 0 : revoking.name) ?? "" }), description: t("personal.revokeDescription"), action: t("personal.revoke"), destructive: true, onCancel: () => setRevoking(void 0), onConfirm: async () => {
    if (!revoking)
      return;
    try {
      await api.revoke(revoking.id);
      toaster.show({ type: "success", title: t("personal.revoked") });
      setRevoking(void 0);
      reload();
    } catch {
      toaster.show({ type: "error", title: t("personal.revokeFailed") });
    }
  } }), (0, import_jsx_runtime.jsx)(ConfirmDialog, { open: rotating !== void 0, title: t("personal.rotateTitle", { name: (rotating == null ? void 0 : rotating.name) ?? "" }), description: t("personal.rotateDescription"), action: t("personal.rotate"), onCancel: () => setRotating(void 0), onConfirm: async () => {
    if (!rotating)
      return;
    try {
      setRotated(await api.rotate(rotating.id));
      setRotating(void 0);
      reload();
    } catch {
      toaster.show({ type: "error", title: t("personal.rotateFailed") });
    }
  } }), (0, import_jsx_runtime.jsx)(RotatedKeyDialog, { created: rotated, onClose: () => setRotated(void 0) }), (0, import_jsx_runtime.jsx)(Outlet, { context: { reload } })] });
}
function Cell({ label, children }) {
  return (0, import_jsx_runtime.jsxs)("div", { role: "cell", className: "flex min-w-0 items-center gap-2", children: [(0, import_jsx_runtime.jsx)("span", { className: "w-20 shrink-0 text-xs text-muted-foreground md:hidden", children: label }), children] });
}
export {
  PersonalKeysPage as default
};
//# sourceMappingURL=personal-keys-CHVOWWQX.js.map
