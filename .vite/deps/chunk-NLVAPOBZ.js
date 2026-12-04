import {
  Button
} from "./chunk-5OPJABTX.js";
import {
  index_parts_exports
} from "./chunk-Y447CCHF.js";
import {
  useRender
} from "./chunk-MC4DWAH6.js";
import {
  API_KEYS_NAMESPACE
} from "./chunk-Y75KV22X.js";
import {
  cva
} from "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  mergeProps
} from "./chunk-TTCQWARG.js";
import {
  Check,
  Copy,
  TriangleAlert
} from "./chunk-LTCDQ2QN.js";
import {
  ApiClientError,
  copyText,
  useClientApplication,
  useToaster
} from "./chunk-6C2YBHAY.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  resolveAppUrl
} from "./chunk-5PPJBEGS.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/page-container.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function PageContainer({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("section", {
    // Tighter on phones, so the first screen reaches the page's content (mobile.md M1.1).
    className: cn("w-full space-y-4 p-4 sm:space-y-6 sm:p-6 md:p-8", className),
    ...props
  });
}

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/page-header.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function PageHeader({ actions, description, eyebrow, title }) {
  return (0, import_jsx_runtime2.jsxs)("header", { className: "flex flex-wrap items-start justify-between gap-3 sm:flex-nowrap sm:items-end sm:gap-4", children: [(0, import_jsx_runtime2.jsxs)("div", { className: "min-w-48 flex-1 sm:min-w-0 sm:flex-initial", children: [eyebrow ? (0, import_jsx_runtime2.jsx)("div", { className: "mb-1 hidden items-center gap-2 text-xs font-medium text-muted-foreground sm:flex", children: eyebrow }) : null, (0, import_jsx_runtime2.jsx)("h1", { className: "font-heading text-2xl font-semibold tracking-[-0.035em] break-words", children: title }), description ? (0, import_jsx_runtime2.jsx)("p", { className: "mt-1 line-clamp-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:mt-2 sm:line-clamp-none", children: description }) : null] }), actions ? (0, import_jsx_runtime2.jsx)("div", { className: "flex max-w-full flex-wrap items-center gap-2 sm:shrink-0 sm:flex-nowrap", children: actions }) : null] });
}

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/ui/alert.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var alertVariants = cva("group/alert relative grid w-full gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4", {
  variants: {
    variant: {
      default: "bg-card text-card-foreground",
      destructive: "bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 *:[svg]:text-current"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function Alert({ className, variant, ...props }) {
  return (0, import_jsx_runtime3.jsx)("div", { "data-slot": "alert", role: "alert", className: cn(alertVariants({ variant }), className), ...props });
}
function AlertDescription({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)("div", { "data-slot": "alert-description", className: cn("text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/ui/badge.js
var badgeVariants = cva("group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
      secondary: "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
      destructive: "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
      outline: "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
      ghost: "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
      link: "text-primary underline-offset-4 hover:underline"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function Badge({ className, variant = "default", render, ...props }) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps({
      className: cn(badgeVariants({ variant }), className)
    }, props),
    render,
    state: {
      slot: "badge",
      variant
    }
  });
}

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/ui/skeleton.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
function Skeleton({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("div", { "data-slot": "skeleton", className: cn("animate-pulse rounded-md bg-muted", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/ui/alert-dialog.js
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
function AlertDialog({ ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports.Root, { "data-slot": "alert-dialog", ...props });
}
function AlertDialogPortal({ ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports.Portal, { "data-slot": "alert-dialog-portal", ...props });
}
function AlertDialogOverlay({ className, ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports.Backdrop, { "data-slot": "alert-dialog-overlay", className: cn("fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0", className), ...props });
}
function AlertDialogContent({ className, size = "default", ...props }) {
  return (0, import_jsx_runtime5.jsxs)(AlertDialogPortal, { children: [(0, import_jsx_runtime5.jsx)(AlertDialogOverlay, { forceRender: true }), (0, import_jsx_runtime5.jsx)(index_parts_exports.Popup, { "data-slot": "alert-dialog-content", "data-size": size, className: cn("group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto rounded-xl bg-popover p-6 text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none max-w-[calc(100%-2rem)] data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", size === "sm" ? "sm:max-w-sm" : "sm:max-w-lg", className), ...props })] });
}
function AlertDialogHeader({ className, ...props }) {
  return (0, import_jsx_runtime5.jsx)("div", { "data-slot": "alert-dialog-header", className: cn("grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]", className), ...props });
}
function AlertDialogFooter({ className, ...props }) {
  return (0, import_jsx_runtime5.jsx)("div", { "data-slot": "alert-dialog-footer", className: cn("-mx-6 -mb-6 flex flex-col-reverse gap-3 rounded-b-xl border-t bg-muted/30 px-6 py-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end", className), ...props });
}
function AlertDialogTitle({ className, ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports.Title, { "data-slot": "alert-dialog-title", className: cn("font-heading text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2", className), ...props });
}
function AlertDialogDescription({ className, ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports.Description, { "data-slot": "alert-dialog-description", className: cn("text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", className), ...props });
}
function AlertDialogAction({ className, ...props }) {
  return (0, import_jsx_runtime5.jsx)(Button, { "data-slot": "alert-dialog-action", className: cn(className), ...props });
}
function AlertDialogCancel({ className, variant = "outline", size = "default", ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports.Close, { "data-slot": "alert-dialog-cancel", className: cn(className), render: (0, import_jsx_runtime5.jsx)(Button, { variant, size }), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/lib/format.js
var DAY = 864e5;
function daysLeft(expiresAt, now = /* @__PURE__ */ new Date()) {
  if (!expiresAt)
    return null;
  return Math.ceil((new Date(expiresAt).getTime() - now.getTime()) / DAY);
}
function idleDays(key, now = /* @__PURE__ */ new Date()) {
  const since = new Date(key.lastUsedAt ?? key.createdAt).getTime();
  return Math.floor((now.getTime() - since) / DAY);
}
function relativeTime(value, locale, now = /* @__PURE__ */ new Date()) {
  const format = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const seconds = Math.round((new Date(value).getTime() - now.getTime()) / 1e3);
  const steps = [
    ["second", 60],
    ["minute", 60],
    ["hour", 24],
    ["day", 30],
    ["month", 12],
    ["year", Number.POSITIVE_INFINITY]
  ];
  let amount = seconds;
  for (const [unit, size] of steps) {
    if (Math.abs(amount) < size)
      return format.format(amount, unit);
    amount = Math.round(amount / size);
  }
  return format.format(amount, "year");
}
function formatDate(value, locale) {
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(new Date(value));
}
function permissionCounts(permissions) {
  const objects = Object.values(permissions.objects ?? {});
  return {
    actions: permissions.grants.reduce((total, grant) => total + grant.actions.length, 0),
    resources: permissions.grants.length,
    records: objects.length ? objects.reduce((total, ids) => total + ids.length, 0) : null
  };
}
var IDLE_REMINDER_DAYS = 90;

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/key-secret.js
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/lib/use-copy.js
var import_react = __toESM(require_react(), 1);
function useCopy() {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const toaster = useToaster();
  const [copied, setCopied] = (0, import_react.useState)(false);
  const copy = async (text) => {
    const done = await copyText(text).catch(() => false);
    if (!done) {
      toaster.show({ type: "error", title: t("common.copyFailed") });
      return;
    }
    setCopied(true);
    toaster.show({ type: "success", title: t("common.copied") });
    setTimeout(() => setCopied(false), 2e3);
  };
  return { copied, copy };
}

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/key-secret.js
function useApiBase() {
  const app = useClientApplication();
  const base = app.config.get("api.baseURL") ?? resolveAppUrl("/api");
  return new URL(base, window.location.href).toString().replace(/\/+$/u, "");
}
function KeySecret({ secret, details }) {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const { copied, copy } = useCopy();
  const example = `curl -H 'x-api-key: ${secret}' ${useApiBase()}/auth/get-session`;
  return (0, import_jsx_runtime6.jsxs)("div", { className: "grid min-w-0 gap-4", children: [(0, import_jsx_runtime6.jsxs)(Alert, { className: "border-amber-500/40 bg-amber-500/5 text-amber-900 dark:text-amber-200", children: [(0, import_jsx_runtime6.jsx)(TriangleAlert, { "aria-hidden": true }), (0, import_jsx_runtime6.jsx)(AlertDescription, { className: "text-inherit", children: t("created.onceOnly") })] }), (0, import_jsx_runtime6.jsxs)("div", { className: "grid min-w-0 gap-1.5", children: [(0, import_jsx_runtime6.jsx)("span", { className: "text-sm font-medium", children: t("created.secret") }), (0, import_jsx_runtime6.jsxs)("div", { className: "flex min-w-0 items-center gap-2 rounded-lg border bg-muted/40 p-2", children: [(0, import_jsx_runtime6.jsx)("code", { "data-slot": "api-key-secret", className: "min-w-0 flex-1 font-mono text-sm break-all select-all", children: secret }), (0, import_jsx_runtime6.jsxs)(Button, { type: "button", size: "sm", variant: "outline", onClick: () => void copy(secret), children: [copied ? (0, import_jsx_runtime6.jsx)(Check, { "aria-hidden": true }) : (0, import_jsx_runtime6.jsx)(Copy, { "aria-hidden": true }), copied ? t("common.copied") : t("common.copy")] })] })] }), (details == null ? void 0 : details.length) ? (0, import_jsx_runtime6.jsx)("dl", { className: "grid min-w-0 grid-cols-[max-content_1fr] gap-x-4 gap-y-1.5 text-sm", children: details.map((row) => (0, import_jsx_runtime6.jsxs)("div", { className: "contents", children: [(0, import_jsx_runtime6.jsx)("dt", { className: "text-muted-foreground", children: row.label }), (0, import_jsx_runtime6.jsx)("dd", { className: "min-w-0 break-words", children: row.value })] }, row.label)) }) : null, (0, import_jsx_runtime6.jsxs)("div", { className: "grid min-w-0 gap-1.5", children: [(0, import_jsx_runtime6.jsx)("span", { className: "text-sm font-medium", children: t("created.example") }), (0, import_jsx_runtime6.jsx)("pre", { className: "overflow-x-auto rounded-lg bg-muted px-3 py-2 font-mono text-xs", children: example })] })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/key-parts.js
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);
var EXPIRES_SOON_DAYS = 7;
function KeyScopeSummary({ permissions }) {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  if (!permissions)
    return (0, import_jsx_runtime7.jsx)(Badge, { className: "bg-amber-500/15 text-amber-800 dark:text-amber-300", children: t("common.sameAsMe") });
  const counts = permissionCounts(permissions);
  return (0, import_jsx_runtime7.jsxs)("span", { className: "inline-flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1", children: [(0, import_jsx_runtime7.jsx)(Badge, { variant: "secondary", children: t("common.custom") }), (0, import_jsx_runtime7.jsxs)("span", { className: "text-muted-foreground", children: [t("common.permissionsCount", { count: counts.actions }), " ", t("common.objectsCount", { count: counts.resources }), counts.records !== null ? ` · ${t("common.recordsLimited", { count: counts.records })}` : ""] })] });
}
function KeyExpiry({ expiresAt }) {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const days = daysLeft(expiresAt);
  if (days === null)
    return (0, import_jsx_runtime7.jsx)("span", { className: "text-muted-foreground", children: t("common.never") });
  if (days <= 0)
    return (0, import_jsx_runtime7.jsx)(Badge, { variant: "destructive", children: t("common.expired") });
  if (days <= EXPIRES_SOON_DAYS)
    return (0, import_jsx_runtime7.jsx)(Badge, { variant: "destructive", children: t("common.expiresSoon", { count: days }) });
  return (0, import_jsx_runtime7.jsx)("span", { className: "text-muted-foreground", title: expiresAt ?? void 0, children: t("common.daysLeft", { count: days }) });
}
function LastUsed({ value }) {
  const { t, i18n } = useTranslation(API_KEYS_NAMESPACE);
  return (0, import_jsx_runtime7.jsx)("span", { className: "text-muted-foreground", title: value ? formatDate(value, i18n.language) : void 0, children: value ? relativeTime(value, i18n.language) : t("common.neverUsed") });
}
function ErrorAlert({ error, onRetry }) {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const notFound = error instanceof ApiClientError && error.status === 404;
  return (0, import_jsx_runtime7.jsx)(Alert, { variant: "destructive", children: (0, import_jsx_runtime7.jsxs)(AlertDescription, { className: "flex flex-wrap items-center gap-3", children: [(0, import_jsx_runtime7.jsx)("span", { children: notFound ? t("common.notFound") : t("common.loadFailed") }), onRetry && !notFound ? (0, import_jsx_runtime7.jsx)(Button, { type: "button", size: "sm", variant: "outline", onClick: onRetry, children: t("common.retry") }) : null] }) });
}
function ConfirmDialog({ open, title, description, action, destructive = false, onCancel, onConfirm }) {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const [busy, setBusy] = (0, import_react2.useState)(false);
  return (0, import_jsx_runtime7.jsx)(AlertDialog, { open, onOpenChange: (next) => {
    if (!next && !busy)
      onCancel();
  }, children: (0, import_jsx_runtime7.jsxs)(AlertDialogContent, { size: "sm", children: [(0, import_jsx_runtime7.jsxs)(AlertDialogHeader, { children: [(0, import_jsx_runtime7.jsx)(AlertDialogTitle, { children: title }), (0, import_jsx_runtime7.jsx)(AlertDialogDescription, { children: description })] }), (0, import_jsx_runtime7.jsxs)(AlertDialogFooter, { children: [(0, import_jsx_runtime7.jsx)(AlertDialogCancel, { disabled: busy, children: t("common.cancel") }), (0, import_jsx_runtime7.jsx)(AlertDialogAction, { variant: destructive ? "destructive" : "default", disabled: busy, onClick: () => {
    setBusy(true);
    void onConfirm().finally(() => setBusy(false));
  }, children: action })] })] }) });
}
function RotatedKeyDialog({ created, onClose }) {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  return (0, import_jsx_runtime7.jsx)(AlertDialog, { open: created !== void 0, onOpenChange: (next) => {
    if (!next)
      onClose();
  }, children: (0, import_jsx_runtime7.jsxs)(AlertDialogContent, { className: "sm:max-w-xl", children: [(0, import_jsx_runtime7.jsx)(AlertDialogHeader, { children: (0, import_jsx_runtime7.jsx)(AlertDialogTitle, { children: t("personal.rotated", { name: (created == null ? void 0 : created.key.name) ?? "" }) }) }), created ? (0, import_jsx_runtime7.jsx)(KeySecret, { secret: created.secret }) : null, (0, import_jsx_runtime7.jsx)(AlertDialogFooter, { children: (0, import_jsx_runtime7.jsx)(AlertDialogAction, { onClick: onClose, children: t("created.done") }) })] }) });
}

export {
  PageContainer,
  PageHeader,
  Alert,
  AlertDescription,
  Badge,
  Skeleton,
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogAction,
  AlertDialogCancel,
  idleDays,
  formatDate,
  IDLE_REMINDER_DAYS,
  KeySecret,
  KeyScopeSummary,
  KeyExpiry,
  LastUsed,
  ErrorAlert,
  ConfirmDialog,
  RotatedKeyDialog
};
//# sourceMappingURL=chunk-NLVAPOBZ.js.map
