import {
  useRender
} from "./chunk-MC4DWAH6.js";
import {
  index_parts_exports
} from "./chunk-2X2NIWCL.js";
import {
  Input
} from "./chunk-2BD7M7UY.js";
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-JPU6OTG4.js";
import "./chunk-2Y4YY6PP.js";
import "./chunk-NODYUJX3.js";
import "./chunk-AA7ZCIPW.js";
import "./chunk-ZEFR6O4P.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-2JVJMQZO.js";
import "./chunk-3FPHE4II.js";
import {
  FOUNDATION_PACKAGE,
  pluginCommandName,
  usePlugins
} from "./chunk-4UUZMDAZ.js";
import "./chunk-K7EEFBYZ.js";
import "./chunk-EEA3677S.js";
import {
  Button
} from "./chunk-CVDRQ7NQ.js";
import {
  cva
} from "./chunk-TZX5Q67L.js";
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
import {
  mergeProps
} from "./chunk-TTCQWARG.js";
import {
  CircleAlert,
  Info,
  Search,
  X
} from "./chunk-LTCDQ2QN.js";
import {
  copyText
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

// node_modules/.pnpm/@nocobase+app-plugin-foundation@0.1.0-beta.24_2ea1859ab42cca7cd03f08f1d4c80f64/node_modules/@nocobase/app-plugin-foundation/dist/client/pages/plugins-page.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-foundation@0.1.0-beta.24_2ea1859ab42cca7cd03f08f1d4c80f64/node_modules/@nocobase/app-plugin-foundation/dist/client/components/ui/badge.js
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

// node_modules/.pnpm/@nocobase+app-plugin-foundation@0.1.0-beta.24_2ea1859ab42cca7cd03f08f1d4c80f64/node_modules/@nocobase/app-plugin-foundation/dist/client/components/ui/button.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-foundation@0.1.0-beta.24_2ea1859ab42cca7cd03f08f1d4c80f64/node_modules/@nocobase/app-plugin-foundation/dist/client/components/ui/button-variants.js
var buttonVariants = cva("group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:bg-primary/80",
      outline: "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
      secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
      ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
      destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
      link: "text-primary underline-offset-4 hover:underline"
    },
    size: {
      default: "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
      sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
      lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      icon: "size-8",
      "icon-xs": "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
      "icon-sm": "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
      "icon-lg": "size-9"
    }
  },
  defaultVariants: {
    variant: "default",
    size: "default"
  }
});

// node_modules/.pnpm/@nocobase+app-plugin-foundation@0.1.0-beta.24_2ea1859ab42cca7cd03f08f1d4c80f64/node_modules/@nocobase/app-plugin-foundation/dist/client/components/ui/button.js
function Button2({ className, variant = "default", size = "default", ...props }) {
  return (0, import_jsx_runtime.jsx)(Button, { "data-slot": "button", className: cn(buttonVariants({ variant, size, className })), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-foundation@0.1.0-beta.24_2ea1859ab42cca7cd03f08f1d4c80f64/node_modules/@nocobase/app-plugin-foundation/dist/client/components/ui/dialog.js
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
  return (0, import_jsx_runtime2.jsxs)(DialogPortal, { children: [(0, import_jsx_runtime2.jsx)(DialogOverlay, {}), (0, import_jsx_runtime2.jsxs)(index_parts_exports.Popup, { "data-slot": "dialog-content", className: cn("fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props, children: [children, showCloseButton && (0, import_jsx_runtime2.jsxs)(index_parts_exports.Close, { "data-slot": "dialog-close", render: (0, import_jsx_runtime2.jsx)(Button2, { variant: "ghost", className: "absolute top-2 right-2", size: "icon-sm" }), children: [(0, import_jsx_runtime2.jsx)(X, {}), (0, import_jsx_runtime2.jsx)("span", { className: "sr-only", children: "Close" })] })] })] });
}
function DialogHeader({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)("div", { "data-slot": "dialog-header", className: cn("flex flex-col gap-2", className), ...props });
}
function DialogFooter({ className, showCloseButton = false, children, ...props }) {
  return (0, import_jsx_runtime2.jsxs)("div", { "data-slot": "dialog-footer", className: cn("-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end", className), ...props, children: [children, showCloseButton && (0, import_jsx_runtime2.jsx)(index_parts_exports.Close, { render: (0, import_jsx_runtime2.jsx)(Button2, { variant: "outline" }), children: "Close" })] });
}
function DialogTitle({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports.Title, { "data-slot": "dialog-title", className: cn("text-base leading-none font-medium", className), ...props });
}
function DialogDescription({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports.Description, { "data-slot": "dialog-description", className: cn("text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-foundation@0.1.0-beta.24_2ea1859ab42cca7cd03f08f1d4c80f64/node_modules/@nocobase/app-plugin-foundation/dist/client/components/ui/input.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
function Input2({ className, type, ...props }) {
  return (0, import_jsx_runtime3.jsx)(Input, { type, "data-slot": "input", className: cn("h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-foundation@0.1.0-beta.24_2ea1859ab42cca7cd03f08f1d4c80f64/node_modules/@nocobase/app-plugin-foundation/dist/client/model.js
function localize(text, locale) {
  var _a;
  if (text === void 0 || typeof text === "string")
    return text;
  const language = locale.split("-")[0];
  return text[locale] ?? ((_a = Object.entries(text).find(([key]) => key.split("-")[0] === language)) == null ? void 0 : _a[1]) ?? text["en-US"] ?? text.en ?? Object.values(text)[0];
}
function attentionOf(plugin) {
  const reasons = [];
  if (plugin.issues.includes("PARTIALLY_REGISTERED"))
    reasons.push({ kind: "partial" });
  if (plugin.issues.includes("REGISTERED_DEV_DEPENDENCY"))
    reasons.push({ kind: "devDependency" });
  if (plugin.issues.some((code) => code !== "PARTIALLY_REGISTERED" && code !== "REGISTERED_DEV_DEPENDENCY"))
    reasons.push({ kind: "other" });
  if (plugin.enabled && plugin.missingRequires.length > 0)
    reasons.push({ kind: "missingRequires", packages: plugin.missingRequires });
  return reasons;
}
function statusOf(plugin, attention) {
  if (plugin.enabled)
    return attention.length > 0 ? "enabledAttention" : plugin.skillsOnly ? "skillsOnly" : "enabled";
  if (attention.length > 0)
    return "disabledAttention";
  if (plugin.registrationUnknown)
    return "unknown";
  return "disabled";
}
function pluginRows(plugins, locale) {
  const rows = plugins.map((plugin) => {
    const attention = attentionOf(plugin);
    const description = localize(plugin.description, locale);
    return {
      plugin,
      title: localize(plugin.title, locale) ?? plugin.name,
      ...description ? { description } : {},
      enabled: plugin.enabled,
      status: statusOf(plugin, attention),
      attention
    };
  });
  const rank = (row) => (row.enabled ? 0 : 2) + (row.attention.length > 0 ? 0 : 1);
  return rows.map((row, index) => ({ row, index })).sort((left, right) => rank(left.row) - rank(right.row) || left.index - right.index).map(({ row }) => row);
}
function titleOf(packageName, rows) {
  var _a;
  return ((_a = rows.find((row) => row.plugin.packageName === packageName)) == null ? void 0 : _a.title) ?? pluginCommandName(packageName);
}
function registrationOrder(row, rows) {
  const byPackage = new Map(rows.map((item) => [item.plugin.packageName, item]));
  const order = [];
  const visiting = /* @__PURE__ */ new Set();
  const visit = (packageName) => {
    var _a;
    if (order.includes(packageName) || visiting.has(packageName))
      return;
    visiting.add(packageName);
    for (const required of ((_a = byPackage.get(packageName)) == null ? void 0 : _a.plugin.missingRequires) ?? [])
      visit(required);
    order.push(packageName);
  };
  visit(row.plugin.packageName);
  return order;
}
function registerCommand(packages) {
  return `pnpm nocobase plugin register ${packages.map(pluginCommandName).join(" ")}`;
}
function dependentsOf(row, rows) {
  const { packageName } = row.plugin;
  const dependents = rows.filter((item) => item.enabled && item.plugin.requires.includes(packageName));
  return {
    required: dependents.filter((item) => !item.plugin.optionalRequires.includes(packageName)),
    optional: dependents.filter((item) => item.plugin.optionalRequires.includes(packageName))
  };
}
function matchesSearch(row, search) {
  const needle = search.trim().toLowerCase();
  if (!needle)
    return true;
  return [row.title, row.plugin.packageName, row.plugin.name].some((value) => value.toLowerCase().includes(needle));
}

// node_modules/.pnpm/@nocobase+app-plugin-foundation@0.1.0-beta.24_2ea1859ab42cca7cd03f08f1d4c80f64/node_modules/@nocobase/app-plugin-foundation/dist/client/pages/plugins-page.js
function useFoundationTranslation() {
  const { t, i18n } = useTranslation(FOUNDATION_PACKAGE);
  return { t, locale: i18n.language };
}
var GRID = "grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-2 sm:grid-cols-[minmax(0,1fr)_9rem_13rem_8rem] sm:items-center";
function PluginsPage() {
  var _a;
  const { t, locale } = useFoundationTranslation();
  const query = usePlugins();
  const [filter, setFilter] = (0, import_react.useState)("all");
  const [search, setSearch] = (0, import_react.useState)("");
  const [open, setOpen] = (0, import_react.useState)();
  const rows = (0, import_react.useMemo)(() => query.data ? pluginRows(query.data.data, locale) : [], [query.data, locale]);
  const counts = {
    all: rows.length,
    enabled: rows.filter((row) => row.enabled).length,
    disabled: rows.filter((row) => !row.enabled).length,
    attention: rows.filter((row) => row.attention.length > 0).length
  };
  const visible = rows.filter((row) => matchesSearch(row, search) && (filter === "all" || filter === "enabled" && row.enabled || filter === "disabled" && !row.enabled || filter === "attention" && row.attention.length > 0));
  const groups = [
    { key: "enabled", rows: visible.filter((row) => row.enabled) },
    { key: "disabled", rows: visible.filter((row) => !row.enabled) }
  ].filter((group) => group.rows.length > 0);
  const filters = counts.attention > 0 ? ["all", "enabled", "disabled", "attention"] : ["all", "enabled", "disabled"];
  return (0, import_jsx_runtime4.jsxs)("section", { className: "w-full space-y-4 p-4 sm:space-y-6 sm:p-6 md:p-8", children: [(0, import_jsx_runtime4.jsxs)("header", { children: [(0, import_jsx_runtime4.jsx)("h1", { className: "font-heading text-2xl font-semibold tracking-[-0.035em]", children: t("page.title") }), (0, import_jsx_runtime4.jsx)("p", { className: "mt-1 max-w-3xl text-sm leading-6 text-muted-foreground sm:mt-2", children: t("page.description") })] }), ((_a = query.data) == null ? void 0 : _a.meta.deployed) ? (0, import_jsx_runtime4.jsx)(Notice, { tone: "info", children: t("page.deployed") }) : null, counts.attention > 0 ? (0, import_jsx_runtime4.jsx)(Notice, { tone: "warning", children: t("page.attention", { count: counts.attention }) }) : null, query.isError ? (0, import_jsx_runtime4.jsxs)("div", { role: "alert", className: "flex items-center gap-3 text-sm", children: [(0, import_jsx_runtime4.jsx)("span", { className: "text-destructive", children: t("page.loadFailed") }), (0, import_jsx_runtime4.jsx)(Button2, { variant: "outline", size: "sm", onClick: () => void query.refetch(), children: t("page.retry") })] }) : query.isPending ? (0, import_jsx_runtime4.jsx)("p", { role: "status", className: "text-sm text-muted-foreground", children: t("page.loading") }) : (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center", children: [(0, import_jsx_runtime4.jsx)("div", { role: "group", "aria-label": t("filters.label"), className: "flex flex-wrap gap-2", children: filters.map((key) => (0, import_jsx_runtime4.jsx)(Button2, { size: "sm", variant: filter === key ? "secondary" : "outline", "aria-pressed": filter === key, className: "rounded-full", onClick: () => setFilter(key), children: t(`filters.${key}`, { count: counts[key] }) }, key)) }), (0, import_jsx_runtime4.jsxs)("div", { className: "relative sm:ml-auto sm:w-64", children: [(0, import_jsx_runtime4.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" }), (0, import_jsx_runtime4.jsx)(Input2, { type: "search", value: search, onChange: (event) => setSearch(event.target.value), placeholder: t("page.search"), "aria-label": t("page.search"), className: "pl-8" })] })] }), (0, import_jsx_runtime4.jsxs)("div", { className: "overflow-hidden rounded-xl border bg-card text-sm", children: [(0, import_jsx_runtime4.jsxs)("div", { "aria-hidden": true, className: cn(GRID, "hidden border-b px-4 py-2 text-xs font-medium text-muted-foreground sm:grid"), children: [(0, import_jsx_runtime4.jsx)("span", { children: t("columns.plugin") }), (0, import_jsx_runtime4.jsx)("span", { children: t("columns.version") }), (0, import_jsx_runtime4.jsx)("span", { children: t("columns.status") }), (0, import_jsx_runtime4.jsx)("span", { className: "sr-only", children: t("columns.actions") })] }), groups.length === 0 ? (0, import_jsx_runtime4.jsx)("p", { className: "px-4 py-6 text-muted-foreground", children: t("page.empty") }) : groups.map((group) => (0, import_jsx_runtime4.jsxs)("section", { "aria-label": t(`groups.${group.key}`, {
    count: group.rows.length
  }), children: [(0, import_jsx_runtime4.jsx)("h2", { className: "border-b bg-muted/50 px-4 py-2 text-xs font-medium text-muted-foreground", children: t(`groups.${group.key}`, { count: group.rows.length }) }), (0, import_jsx_runtime4.jsx)("ul", { className: "divide-y", children: group.rows.map((row) => (0, import_jsx_runtime4.jsx)(PluginListItem, { row, rows, onOpen: (kind) => setOpen({ kind, row }) }, row.plugin.packageName)) })] }, group.key))] })] }), (0, import_jsx_runtime4.jsx)(CommandDialog, { open, rows, onClose: () => setOpen(void 0) })] });
}
function Notice({ tone, children }) {
  const Icon = tone === "warning" ? CircleAlert : Info;
  return (0, import_jsx_runtime4.jsxs)("p", { role: "status", className: cn("flex items-start gap-2 rounded-lg border px-3 py-2 text-sm", tone === "warning" ? "border-amber-500/30 bg-amber-500/10 text-amber-900 dark:text-amber-200" : "bg-muted/50 text-muted-foreground"), children: [(0, import_jsx_runtime4.jsx)(Icon, { className: "mt-0.5 size-4 shrink-0" }), (0, import_jsx_runtime4.jsx)("span", { children })] });
}
var STATUS_STYLES = {
  enabled: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-transparent",
  skillsOnly: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-transparent",
  enabledAttention: "bg-amber-500/15 text-amber-800 dark:text-amber-200 border-transparent",
  disabledAttention: "bg-amber-500/15 text-amber-800 dark:text-amber-200 border-transparent",
  disabled: "bg-muted text-muted-foreground border-transparent",
  unknown: "bg-muted text-muted-foreground border-transparent"
};
function attentionText(t, row, attention, rows) {
  if (attention.kind === "missingRequires")
    return t("reasons.missingRequires", {
      title: row.title,
      names: attention.packages.map((name) => titleOf(name, rows)).join(", ")
    });
  return t(`reasons.${attention.kind}`);
}
function PluginListItem({ row, rows, onOpen }) {
  const { t } = useFoundationTranslation();
  const unknown = row.status === "unknown";
  const missing = row.enabled || unknown ? [] : row.plugin.missingRequires;
  return (0, import_jsx_runtime4.jsxs)("li", { className: cn(GRID, "px-4 py-3"), "data-package": row.plugin.packageName, children: [(0, import_jsx_runtime4.jsxs)("div", { className: "min-w-0", children: [(0, import_jsx_runtime4.jsx)("div", { className: "font-medium break-words", children: row.title }), row.description ? (0, import_jsx_runtime4.jsx)("div", { className: "text-xs text-muted-foreground", children: row.description }) : null] }), (0, import_jsx_runtime4.jsx)("span", { className: "hidden font-mono text-xs text-muted-foreground tabular-nums sm:block", children: row.plugin.version ?? "—" }), (0, import_jsx_runtime4.jsx)("span", { className: "justify-self-end sm:justify-self-start", children: (0, import_jsx_runtime4.jsx)(Badge, { variant: "outline", className: STATUS_STYLES[row.status], children: t(`status.${row.status}`) }) }), (0, import_jsx_runtime4.jsxs)("span", { className: "col-span-2 flex items-center gap-3 sm:col-span-1 sm:justify-self-end", children: [(0, import_jsx_runtime4.jsx)("span", { className: "font-mono text-xs text-muted-foreground tabular-nums sm:hidden", children: row.plugin.version }), unknown ? null : (0, import_jsx_runtime4.jsx)(Button2, { size: "sm", variant: "outline", "aria-label": t(row.enabled ? "actions.commandsFor" : "actions.enableFor", {
    title: row.title
  }), onClick: () => onOpen(row.enabled ? "commands" : "enable"), children: t(row.enabled ? "actions.commands" : "actions.enable") })] }), unknown ? (0, import_jsx_runtime4.jsxs)("p", { className: "col-span-full flex items-start gap-1.5 rounded-md bg-muted px-2 py-1.5 text-xs text-muted-foreground", children: [(0, import_jsx_runtime4.jsx)(Info, { className: "mt-px size-3.5 shrink-0" }), (0, import_jsx_runtime4.jsx)("span", { children: t("reasons.unknown") })] }) : null, row.attention.map((attention) => (0, import_jsx_runtime4.jsxs)("p", { className: "col-span-full flex items-start gap-1.5 rounded-md bg-amber-500/10 px-2 py-1.5 text-xs text-amber-900 dark:text-amber-200", children: [(0, import_jsx_runtime4.jsx)(CircleAlert, { className: "mt-px size-3.5 shrink-0" }), (0, import_jsx_runtime4.jsx)("span", { children: attentionText(t, row, attention, rows) })] }, attention.kind)), missing.length > 0 ? (0, import_jsx_runtime4.jsx)("p", { className: "col-span-full rounded-md bg-muted px-2 py-1.5 text-xs text-muted-foreground", children: t("reasons.requiresFirst", {
    names: missing.map((name) => titleOf(name, rows)).join(", ")
  }) }) : null] });
}
function CommandDialog({ open, rows, onClose }) {
  const { t } = useFoundationTranslation();
  const contentRef = (0, import_react.useRef)(null);
  const [copied, setCopied] = (0, import_react.useState)();
  const row = open == null ? void 0 : open.row;
  let title = "";
  let commands = [];
  let body = null;
  if (row && open.kind === "commands") {
    const dependents = dependentsOf(row, rows);
    title = t("commands.title", { title: row.title });
    commands = [
      ...row.attention.length > 0 ? [
        {
          line: registerCommand(registrationOrder(row, rows)),
          note: t("commands.fix")
        }
      ] : [],
      {
        line: `pnpm nocobase plugin update ${row.plugin.name}`,
        note: t("commands.update")
      },
      {
        line: `pnpm nocobase plugin unregister ${row.plugin.name}`,
        note: t("commands.unregister")
      }
    ];
    const names = (items) => items.map((item) => item.title).join(", ");
    body = (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsxs)("p", { className: cn("flex items-start gap-2 rounded-lg px-3 py-2 text-xs", dependents.required.length > 0 ? "bg-amber-500/10 text-amber-900 dark:text-amber-200" : "bg-muted text-muted-foreground"), children: [(0, import_jsx_runtime4.jsx)(Info, { className: "mt-px size-3.5 shrink-0" }), (0, import_jsx_runtime4.jsx)("span", { children: dependents.required.length > 0 ? t("commands.dependents", {
      names: names(dependents.required)
    }) : t("commands.noDependents") })] }), dependents.optional.length > 0 ? (0, import_jsx_runtime4.jsxs)("p", { className: "flex items-start gap-2 rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground", children: [(0, import_jsx_runtime4.jsx)(Info, { className: "mt-px size-3.5 shrink-0" }), (0, import_jsx_runtime4.jsx)("span", { children: t("commands.optionalDependents", {
      names: names(dependents.optional)
    }) })] }) : null] });
  } else if (row) {
    const order = registrationOrder(row, rows);
    const required = order.filter((name) => name !== row.plugin.packageName);
    title = t("enable.title", { title: row.title });
    commands = [{ line: registerCommand(order) }];
    body = (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [required.length > 0 ? (0, import_jsx_runtime4.jsxs)("p", { className: "flex items-start gap-2 rounded-lg bg-amber-500/10 px-3 py-2 text-xs text-amber-900 dark:text-amber-200", children: [(0, import_jsx_runtime4.jsx)(CircleAlert, { className: "mt-px size-3.5 shrink-0" }), (0, import_jsx_runtime4.jsx)("span", { children: t("enable.requires", {
      title: row.title,
      names: required.map((name) => titleOf(name, rows)).join(", ")
    }) })] }) : null, (0, import_jsx_runtime4.jsxs)("ol", { className: "list-decimal space-y-1 pl-5 text-xs text-muted-foreground", children: [(0, import_jsx_runtime4.jsx)("li", { children: t("enable.development") }), (0, import_jsx_runtime4.jsx)("li", { children: t("enable.live") }), (0, import_jsx_runtime4.jsx)("li", { children: t("enable.data") })] })] });
  }
  const text = commands.map(({ line }) => line).join("\n");
  return (0, import_jsx_runtime4.jsx)(Dialog, { open: open !== void 0, onOpenChange: (next) => {
    if (!next) {
      setCopied(void 0);
      onClose();
    }
  }, children: (0, import_jsx_runtime4.jsxs)(DialogContent, { ref: contentRef, className: "gap-3 sm:max-w-xl", children: [(0, import_jsx_runtime4.jsxs)(DialogHeader, { children: [(0, import_jsx_runtime4.jsx)(DialogTitle, { children: title }), (0, import_jsx_runtime4.jsx)(DialogDescription, { children: (open == null ? void 0 : open.kind) === "enable" ? t("enable.description") : t("commands.description") })] }), (0, import_jsx_runtime4.jsx)("div", { className: "space-y-2 rounded-lg bg-muted px-3 py-2 font-mono text-xs", children: commands.map(({ line, note }) => (0, import_jsx_runtime4.jsxs)("div", { children: [(0, import_jsx_runtime4.jsx)("code", { className: "block break-words whitespace-pre-wrap select-all", children: line }), note ? (0, import_jsx_runtime4.jsx)("div", { className: "font-sans text-muted-foreground", children: note }) : null] }, line)) }), body, copied === "failed" ? (0, import_jsx_runtime4.jsx)("p", { role: "alert", className: "text-xs text-destructive", children: t("dialog.copyFailed") }) : null, (0, import_jsx_runtime4.jsxs)(DialogFooter, { children: [(0, import_jsx_runtime4.jsx)(Button2, { variant: "outline", onClick: () => {
    void copyText(text, {
      container: contentRef.current ?? void 0
    }).then((done) => setCopied(done ? "copied" : "failed"));
  }, children: copied === "copied" ? t("dialog.copied") : t("dialog.copy") }), (0, import_jsx_runtime4.jsx)(Button2, { onClick: () => {
    setCopied(void 0);
    onClose();
  }, children: t("dialog.close") })] })] }) });
}
export {
  PluginsPage as default
};
//# sourceMappingURL=plugins-page-FJTX2KL4.js.map
