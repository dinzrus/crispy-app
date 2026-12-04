import {
  Check,
  FolderOpen,
  LoaderCircle,
  Minus,
  TriangleAlert,
  X
} from "./chunk-LTCDQ2QN.js";
import {
  useApiClient,
  usePageBreadcrumb
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  Link,
  useLocation,
  useSearchParams
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-file@1.0.0-beta.37_3603357d6cc8bf6e9ec8562daea5c3ff/node_modules/@nocobase/app-plugin-file/dist/client/pages/file-storage/index.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-file@1.0.0-beta.37_3603357d6cc8bf6e9ec8562daea5c3ff/node_modules/@nocobase/app-plugin-file/dist/client/pages/file-storage/data.js
var import_react = __toESM(require_react(), 1);
function useFileStorage() {
  const api = useApiClient();
  const [reads, setReads] = (0, import_react.useState)(0);
  const [result, setResult] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    let active = true;
    api.request({ path: "/file/storage" }).then((response) => {
      if (active)
        setResult({ reads, data: response.data });
    }, (cause) => {
      if (active)
        setResult((previous) => ({
          reads,
          data: previous == null ? void 0 : previous.data,
          error: cause
        }));
    });
    return () => {
      active = false;
    };
  }, [api, reads]);
  const data = result == null ? void 0 : result.data;
  const error = result == null ? void 0 : result.error;
  const loading = (result == null ? void 0 : result.reads) !== reads;
  const reload = (0, import_react.useCallback)(() => setReads((value) => value + 1), []);
  const check = (0, import_react.useCallback)(async (disk) => {
    const response = await api.request({
      method: "POST",
      path: `/file/disks/${encodeURIComponent(disk)}/check`
    });
    const checked = response.data;
    setResult((previous) => (previous == null ? void 0 : previous.data) ? {
      ...previous,
      data: {
        ...previous.data,
        disks: previous.data.disks.map((item) => item.name === checked.disk ? { ...item, lastCheck: checked } : item)
      }
    } : previous);
    return checked;
  }, [api]);
  return { data, error, loading, reload, check };
}
function formatCount(value, locale) {
  return new Intl.NumberFormat(locale).format(value);
}
function formatBytes(bytes, locale) {
  const units = ["B", "KB", "MB", "GB", "TB"];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  const digits = unit === 0 ? 0 : 1;
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(value)} ${units[unit]}`;
}
function formatAgo(iso, locale, now = Date.now()) {
  const seconds = Math.round((new Date(iso).getTime() - now) / 1e3);
  const format = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const abs = Math.abs(seconds);
  if (abs < 60)
    return format.format(seconds, "second");
  if (abs < 3600)
    return format.format(Math.round(seconds / 60), "minute");
  if (abs < 86400)
    return format.format(Math.round(seconds / 3600), "hour");
  return format.format(Math.round(seconds / 86400), "day");
}

// node_modules/.pnpm/@nocobase+app-plugin-file@1.0.0-beta.37_3603357d6cc8bf6e9ec8562daea5c3ff/node_modules/@nocobase/app-plugin-file/dist/client/pages/file-storage/index.js
var NAMESPACE = "@nocobase/app-plugin-file";
function FileStoragePage() {
  const storage = useFileStorage();
  const [params] = useSearchParams();
  const { pathname } = useLocation();
  const disk = params.get("disk");
  const { t, i18n } = useStorageTranslation(storage.data);
  const locale = i18n.language || "en-US";
  usePageBreadcrumb(disk ? [{ label: t("storage.backToList"), to: pathname }, { label: disk }] : null);
  let body;
  if (!storage.data) {
    body = storage.error ? (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive", children: [(0, import_jsx_runtime.jsx)("span", { children: t("storage.loadFailed") }), (0, import_jsx_runtime.jsx)("button", { type: "button", className: buttonClass, onClick: storage.reload, children: t("storage.retry") })] }) : (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [(0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin", "aria-hidden": true }), t("storage.loading")] });
  } else if (disk !== null) {
    return (0, import_jsx_runtime.jsx)("section", { className: "w-full space-y-4 p-4 sm:space-y-6 sm:p-6 md:p-8", children: (0, import_jsx_runtime.jsx)(DiskDetail, { name: disk, view: storage.data, check: storage.check, t, locale }) });
  } else {
    body = (0, import_jsx_runtime.jsx)(Overview, { view: storage.data, tab: params.get("tab") === "usages" ? "usages" : "disks", t, locale });
  }
  return (0, import_jsx_runtime.jsxs)("section", { className: "w-full space-y-4 p-4 sm:space-y-6 sm:p-6 md:p-8", children: [(0, import_jsx_runtime.jsxs)("header", { className: "space-y-1", children: [(0, import_jsx_runtime.jsx)("h1", { className: "font-heading text-2xl font-semibold tracking-[-0.035em]", children: t("storage.title") }), (0, import_jsx_runtime.jsx)("p", { className: "max-w-4xl text-sm leading-6 text-muted-foreground", children: t("storage.description") })] }), body] });
}
function useStorageTranslation(view) {
  const namespaces = (0, import_react2.useMemo)(() => {
    const extra = /* @__PURE__ */ new Set();
    for (const usage of (view == null ? void 0 : view.usages) ?? [])
      if (typeof usage.title === "object" && usage.title.ns)
        extra.add(usage.title.ns);
    return [NAMESPACE, ...[...extra].sort()];
  }, [view]);
  const { t, i18n } = useTranslation(namespaces);
  return { t, i18n };
}
function Overview({ view, tab, t, locale }) {
  const [, setParams] = useSearchParams();
  return (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [tab === "disks" && (0, import_jsx_runtime.jsx)(Hints, { view, t }), (0, import_jsx_runtime.jsx)("div", { role: "tablist", className: "flex gap-5 border-b", "aria-label": t("storage.title"), children: ["disks", "usages"].map((name) => (0, import_jsx_runtime.jsxs)("button", { type: "button", role: "tab", "aria-selected": tab === name, className: `-mb-px border-b-2 py-2 text-sm whitespace-nowrap ${tab === name ? "border-foreground font-semibold text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`, onClick: () => setParams(name === "usages" ? { tab: "usages" } : {}, {
    replace: true
  }), children: [t(`storage.tabs.${name}`), name === "usages" && (0, import_jsx_runtime.jsx)("span", { className: "ml-1 text-xs text-muted-foreground", children: view.usages.length })] }, name)) }), tab === "disks" ? (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [(0, import_jsx_runtime.jsx)(DiskList, { view, t, locale }), (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted-foreground", children: t("storage.notes.changeDefault") })] }) : view.usages.length === 0 ? (0, import_jsx_runtime.jsx)(EmptyUsages, { view, t }) : (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [(0, import_jsx_runtime.jsx)(UsageList, { usages: view.usages, view, t, locale }), (0, import_jsx_runtime.jsx)(Notes, { t, items: ["readOnly", "publicLinks", "deleteRecords", "noBrowser"] })] })] });
}
function Hints({ view, t }) {
  const incomplete = view.disks.filter((disk) => !disk.complete);
  if (incomplete.length === 0)
    return null;
  return (0, import_jsx_runtime.jsxs)("div", { role: "status", className: "flex gap-2 rounded-lg border border-amber-500/30 bg-amber-500/5 px-3 py-2 text-sm text-amber-900 dark:text-amber-200", children: [(0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0", "aria-hidden": true }), (0, import_jsx_runtime.jsxs)("div", { className: "space-y-1", children: [(0, import_jsx_runtime.jsx)("p", { className: "font-semibold", children: t("storage.hints.title", { count: incomplete.length }) }), (0, import_jsx_runtime.jsx)("ul", { className: "list-disc space-y-1 pl-4", children: incomplete.map((disk) => (0, import_jsx_runtime.jsx)("li", { children: t("storage.hints.incomplete", {
    disk: disk.name,
    problems: problemsText(disk, t)
  }) }, disk.name)) })] })] });
}
var gridDisks = "md:grid md:grid-cols-[minmax(7rem,0.8fr)_minmax(12rem,1.6fr)_6rem_7rem_6rem_minmax(10rem,1.2fr)] md:items-center md:gap-3";
function DiskList({ view, t, locale }) {
  return (0, import_jsx_runtime.jsxs)("div", { className: "rounded-xl border bg-card text-card-foreground", children: [(0, import_jsx_runtime.jsxs)("div", { className: `hidden rounded-t-xl bg-muted/50 px-4 py-2 text-xs font-semibold text-muted-foreground ${gridDisks}`, children: [(0, import_jsx_runtime.jsx)("div", { children: t("storage.columns.name") }), (0, import_jsx_runtime.jsx)("div", { children: t("storage.columns.type") }), (0, import_jsx_runtime.jsx)("div", { children: t("storage.columns.visibility") }), (0, import_jsx_runtime.jsx)("div", { children: t("storage.columns.maxFileSize") }), (0, import_jsx_runtime.jsx)("div", { children: t("storage.columns.usages") }), (0, import_jsx_runtime.jsx)("div", { children: t("storage.columns.status") })] }), view.disks.map((disk) => {
    const count = view.usages.filter((usage) => usage.disk === disk.name).length;
    return (0, import_jsx_runtime.jsxs)(Link, { "data-disk": disk.name, to: { search: `?disk=${encodeURIComponent(disk.name)}` }, "aria-label": `${t("storage.details")} ${disk.name}`, className: `grid gap-1.5 border-t px-4 py-3 text-sm last:rounded-b-xl hover:bg-muted/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring ${gridDisks}`, children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime.jsx)("span", { className: "font-semibold", children: disk.name }), disk.isDefault && (0, import_jsx_runtime.jsx)(DefaultBadge, { t })] }), (0, import_jsx_runtime.jsxs)("div", { children: [(0, import_jsx_runtime.jsx)("div", { children: t(`storage.drivers.${disk.driver}`) }), (0, import_jsx_runtime.jsxs)("div", { className: "text-xs text-muted-foreground", children: [(0, import_jsx_runtime.jsx)("code", { className: codeClass, children: disk.driver }), " ·", " ", locationText(disk, t)] })] }), (0, import_jsx_runtime.jsx)(Cell, { label: t("storage.columns.visibility"), children: disk.visibility ? t(`storage.visibility.${disk.visibility}`) : t("storage.visibility.unknown") }), (0, import_jsx_runtime.jsx)(Cell, { label: t("storage.columns.maxFileSize"), children: t("storage.sizeMb", {
      size: formatCount(disk.maxFileSizeMb, locale)
    }) }), (0, import_jsx_runtime.jsx)(Cell, { label: t("storage.columns.usages"), children: t("storage.usageCount", { count }) }), (0, import_jsx_runtime.jsx)("div", { children: (0, import_jsx_runtime.jsx)(DiskStatus, { disk, t, locale }) })] }, disk.name);
  })] });
}
function Cell({ label, children }) {
  return (0, import_jsx_runtime.jsxs)("div", { children: [(0, import_jsx_runtime.jsxs)("span", { className: "mr-1 text-xs text-muted-foreground md:hidden", children: [label, ":"] }), children] });
}
function DiskStatus({ disk, t, locale }) {
  if (!disk.complete)
    return (0, import_jsx_runtime.jsxs)("div", { className: "space-y-0.5", children: [(0, import_jsx_runtime.jsxs)(Tag, { tone: "bad", children: [(0, import_jsx_runtime.jsx)(X, { className: "size-3", "aria-hidden": true }), t("storage.status.incomplete")] }), (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-muted-foreground", children: problemsText(disk, t) })] });
  if (!disk.lastCheck)
    return (0, import_jsx_runtime.jsx)(Tag, { tone: "muted", children: t("storage.status.unchecked") });
  return (0, import_jsx_runtime.jsxs)("div", { className: "space-y-0.5", children: [disk.lastCheck.ok ? (0, import_jsx_runtime.jsxs)(Tag, { tone: "good", children: [(0, import_jsx_runtime.jsx)(Check, { className: "size-3", "aria-hidden": true }), t("storage.status.ok")] }) : (0, import_jsx_runtime.jsxs)(Tag, { tone: "bad", children: [(0, import_jsx_runtime.jsx)(X, { className: "size-3", "aria-hidden": true }), t("storage.status.failed")] }), (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-muted-foreground", children: t("storage.status.checkedAgo", {
    time: formatAgo(disk.lastCheck.checkedAt, locale)
  }) })] });
}
var gridUsages = "md:grid md:grid-cols-[minmax(10rem,1fr)_minmax(9rem,1fr)_minmax(11rem,1.3fr)_9rem_minmax(9rem,1fr)] md:items-center md:gap-3";
function UsageList({ usages, view, t, locale, bare }) {
  const rows = (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [(0, import_jsx_runtime.jsxs)("div", { className: `hidden bg-muted/50 px-4 py-2 text-xs font-semibold text-muted-foreground ${bare ? "border-t" : "rounded-t-xl"} ${gridUsages}`, children: [(0, import_jsx_runtime.jsx)("div", { children: t("storage.columns.feature") }), (0, import_jsx_runtime.jsx)("div", { children: t("storage.columns.collection") }), (0, import_jsx_runtime.jsx)("div", { children: t("storage.columns.disk") }), (0, import_jsx_runtime.jsx)("div", { children: t("storage.columns.download") }), (0, import_jsx_runtime.jsx)("div", { children: t("storage.columns.files") })] }), usages.map((usage) => (0, import_jsx_runtime.jsxs)("div", { "data-usage": usage.id, className: `grid gap-1.5 border-t px-4 py-3 text-sm ${bare ? "" : "first:border-t-0 md:first:border-t"} ${gridUsages}`, children: [(0, import_jsx_runtime.jsxs)("div", { children: [(0, import_jsx_runtime.jsx)("div", { className: "font-semibold", children: usageTitle(usage, t) }), (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-muted-foreground", children: usage.plugin ? t("storage.plugin", { plugin: pluginName(usage.plugin) }) : t("storage.application") })] }), (0, import_jsx_runtime.jsx)("div", { children: (0, import_jsx_runtime.jsx)("code", { className: codeClass, children: usage.collection }) }), (0, import_jsx_runtime.jsx)(Cell, { label: t("storage.columns.disk"), children: usageDiskText(usage, view, t) }), (0, import_jsx_runtime.jsx)("div", { children: usage.download === "public" ? (0, import_jsx_runtime.jsx)(Tag, { tone: "warn", children: t("storage.download.public") }) : (0, import_jsx_runtime.jsx)(Tag, { tone: "good", children: t("storage.download.authenticated") }) }), (0, import_jsx_runtime.jsx)(Cell, { label: t("storage.columns.files"), children: (0, import_jsx_runtime.jsx)("span", { className: "text-muted-foreground", children: usage.stats ? t("storage.filesValue", {
    files: formatCount(usage.stats.files, locale),
    size: formatBytes(usage.stats.bytes, locale)
  }) : t("storage.filesUnavailable") }) })] }, usage.id))] });
  if (bare)
    return rows;
  return (0, import_jsx_runtime.jsx)("div", { className: "rounded-xl border bg-card text-card-foreground", children: rows });
}
function EmptyUsages({ view, t }) {
  return (0, import_jsx_runtime.jsxs)("div", { className: "space-y-3", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center gap-2 rounded-xl border bg-card px-5 py-10 text-center text-card-foreground", children: [(0, import_jsx_runtime.jsx)(FolderOpen, { className: "size-8 text-muted-foreground", "aria-hidden": true }), (0, import_jsx_runtime.jsx)("p", { className: "font-semibold", children: t("storage.empty.title") }), (0, import_jsx_runtime.jsx)("p", { className: "max-w-xl text-sm text-muted-foreground", children: t("storage.empty.description") })] }), (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted-foreground", children: t("storage.empty.defaultDisk", { disk: view.defaultDisk }) })] });
}
function DiskDetail({ name, view, check, t, locale }) {
  const disk = view.disks.find((item) => item.name === name);
  const usages = view.usages.filter((usage) => usage.disk === name);
  if (!disk)
    return (0, import_jsx_runtime.jsx)("p", { className: "text-sm", children: t("storage.notFound", { disk: name }) });
  const rows = [
    [
      t("storage.settings.driver"),
      `${t(`storage.drivers.${disk.driver}`)} (${disk.driver})`,
      disk.sources.driver
    ],
    [
      t("storage.settings.location"),
      locationText(disk, t),
      disk.sources.location
    ],
    [
      t("storage.settings.visibility"),
      disk.visibility ? t(`storage.visibility.${disk.visibility}Long`) : t("storage.visibility.unknown"),
      disk.sources.visibility
    ],
    [
      t("storage.settings.maxFileSize"),
      t("storage.sizeMb", { size: formatCount(disk.maxFileSizeMb, locale) }),
      disk.sources.maxFileSizeMb
    ],
    [
      t("storage.settings.urls"),
      t(`storage.urls.${disk.urls}`),
      disk.sources.visibility
    ]
  ];
  return (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [(0, import_jsx_runtime.jsxs)("div", { className: "space-y-1", children: [(0, import_jsx_runtime.jsxs)("h1", { className: "flex flex-wrap items-center gap-2 font-heading text-2xl font-semibold tracking-[-0.035em]", children: [disk.name, disk.isDefault && (0, import_jsx_runtime.jsx)(DefaultBadge, { t })] }), (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-muted-foreground", children: [t(`storage.drivers.${disk.driver}`), " ·", " ", disk.isDefault ? t("storage.defaultSubtitle") : t("storage.notDefaultSubtitle")] })] }), (0, import_jsx_runtime.jsxs)("div", { className: "rounded-xl border bg-card text-card-foreground", children: [(0, import_jsx_runtime.jsxs)("div", { className: "hidden rounded-t-xl bg-muted/50 px-4 py-2 text-xs font-semibold text-muted-foreground md:grid md:grid-cols-[minmax(8rem,1fr)_minmax(12rem,1.8fr)_8rem] md:gap-3", children: [(0, import_jsx_runtime.jsx)("div", { children: t("storage.columns.setting") }), (0, import_jsx_runtime.jsx)("div", { children: t("storage.columns.value") }), (0, import_jsx_runtime.jsx)("div", { children: t("storage.columns.source") })] }), rows.map(([label, value, source]) => (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-1 border-t px-4 py-3 text-sm first:border-t-0 md:grid-cols-[minmax(8rem,1fr)_minmax(12rem,1.8fr)_8rem] md:items-center md:gap-3 md:first:border-t", children: [(0, import_jsx_runtime.jsx)("div", { className: "font-semibold", children: label }), (0, import_jsx_runtime.jsx)("div", { children: value }), (0, import_jsx_runtime.jsx)("div", { children: (0, import_jsx_runtime.jsx)("span", { className: "rounded border px-1.5 text-xs text-muted-foreground", children: t(`storage.sources.${source}`) }) })] }, label)), (0, import_jsx_runtime.jsxs)("details", { className: "border-t px-4 py-3 text-sm", children: [(0, import_jsx_runtime.jsx)("summary", { className: "cursor-pointer text-primary", children: t("storage.howToChange") }), (0, import_jsx_runtime.jsx)("pre", { className: "mt-2 overflow-x-auto rounded-lg bg-muted p-3 text-xs", children: configSnippet(disk) }), (0, import_jsx_runtime.jsx)("p", { className: "mt-2 text-xs text-muted-foreground", children: (0, import_jsx_runtime.jsx)(CodeText, { text: t("storage.howToChangeNote") }) })] })] }), (0, import_jsx_runtime.jsx)(CheckPanel, { disk, canCheck: view.canCheck, check, t, locale }), (0, import_jsx_runtime.jsxs)("div", { className: "rounded-xl border bg-card text-card-foreground", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 px-4 py-3 text-sm", children: [(0, import_jsx_runtime.jsx)("span", { className: "font-semibold", children: t("storage.usedBy") }), (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted-foreground", children: t("storage.usageCount", { count: usages.length }) })] }), usages.length === 0 ? (0, import_jsx_runtime.jsx)("p", { className: "border-t px-4 py-3 text-sm text-muted-foreground", children: t("storage.noUsagesOnDisk") }) : (0, import_jsx_runtime.jsx)(UsageList, { usages, view, t, locale, bare: true })] })] });
}
function CheckPanel({ disk, canCheck, check, t, locale }) {
  const [running, setRunning] = (0, import_react2.useState)(false);
  const [failed, setFailed] = (0, import_react2.useState)(false);
  const result = disk.lastCheck ?? void 0;
  const run = () => {
    setRunning(true);
    setFailed(false);
    check(disk.name).then(() => void 0, () => setFailed(true)).finally(() => setRunning(false));
  };
  return (0, import_jsx_runtime.jsxs)("div", { className: "space-y-3 rounded-xl border bg-card p-4 text-sm text-card-foreground", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime.jsx)("span", { className: "font-semibold", children: t("storage.check.title") }), result && (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted-foreground", children: formatAgo(result.checkedAt, locale) }), (0, import_jsx_runtime.jsx)("span", { className: "flex-1" }), canCheck && (0, import_jsx_runtime.jsxs)("button", { type: "button", className: buttonClass, disabled: running, onClick: run, children: [running && (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin", "aria-hidden": true }), running ? t("storage.check.running") : result ? t("storage.check.rerun") : t("storage.check.run")] })] }), failed && (0, import_jsx_runtime.jsx)("p", { className: "text-destructive", children: t("storage.check.failed") }), result ? (0, import_jsx_runtime.jsx)("ol", { className: "space-y-2", children: result.steps.map((step) => (0, import_jsx_runtime.jsxs)("li", { className: "flex items-start gap-2.5", children: [(0, import_jsx_runtime.jsx)(StepIcon, { status: step.status }), (0, import_jsx_runtime.jsxs)("div", { children: [(0, import_jsx_runtime.jsx)("div", { className: "font-semibold", children: t(`storage.check.steps.${step.step}`) }), (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-muted-foreground", children: stepDetail(step, disk, t) })] })] }, step.step)) }) : (0, import_jsx_runtime.jsx)("p", { className: "text-muted-foreground", children: t("storage.check.never") }), (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-muted-foreground", children: (0, import_jsx_runtime.jsx)(CodeText, { text: t("storage.check.scope") }) })] });
}
function StepIcon({ status }) {
  const base = "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-xs";
  if (status === "passed")
    return (0, import_jsx_runtime.jsx)("span", { className: `${base} bg-emerald-500/10 text-emerald-700 dark:text-emerald-400`, children: (0, import_jsx_runtime.jsx)(Check, { className: "size-3", "aria-label": "passed" }) });
  if (status === "failed")
    return (0, import_jsx_runtime.jsx)("span", { className: `${base} bg-destructive/10 text-destructive`, children: (0, import_jsx_runtime.jsx)(X, { className: "size-3", "aria-label": "failed" }) });
  return (0, import_jsx_runtime.jsx)("span", { className: `${base} bg-muted text-muted-foreground`, children: (0, import_jsx_runtime.jsx)(Minus, { className: "size-3", "aria-label": "skipped" }) });
}
function stepDetail(step, disk, t) {
  if (step.status === "failed") {
    const reason = step.reason ?? "unknown";
    const detail = reason === "CONFIG_INCOMPLETE" ? problemsText(disk, t) : void 0;
    const text = t(`storage.check.reasons.${reason}`, {
      detail,
      defaultValue: t("storage.check.reasons.unknown")
    });
    return step.errorName ? `${text} (${step.errorName})` : text;
  }
  if (step.status === "skipped")
    return t("storage.check.details.skipped");
  switch (step.step) {
    case "write":
      return step.detail ?? "";
    case "read":
      return t("storage.check.details.bytes", { bytes: step.detail });
    case "url":
      return t(`storage.check.details.${step.detail ?? "APPLICATION"}`);
    default:
      return t("storage.check.details.deleted");
  }
}
function Notes({ t, items }) {
  return (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-muted-foreground", children: (0, import_jsx_runtime.jsx)("ul", { className: "list-disc space-y-1 pl-5", children: items.map((item) => (0, import_jsx_runtime.jsx)("li", { children: (0, import_jsx_runtime.jsx)(CodeText, { text: t(`storage.notes.${item}`) }) }, item)) }) });
}
function DefaultBadge({ t }) {
  return (0, import_jsx_runtime.jsx)("span", { className: "rounded bg-primary/10 px-1.5 text-xs font-medium text-primary", children: t("storage.default") });
}
function Tag({ tone, children }) {
  const tones = {
    good: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    bad: "bg-destructive/10 text-destructive",
    warn: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
    muted: "bg-muted text-muted-foreground"
  };
  return (0, import_jsx_runtime.jsx)("span", { className: `inline-flex w-fit items-center gap-1 rounded px-1.5 text-xs whitespace-nowrap ${tones[tone]}`, children });
}
function CodeText({ text }) {
  const parts = text.split("`").reduce((list, part, position) => {
    const previous = list.at(-1);
    const start = previous ? previous.start + previous.part.length + 1 : 0;
    return [...list, { part, code: position % 2 === 1, start }];
  }, []);
  return (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: parts.map(({ part, code, start }) => code ? (0, import_jsx_runtime.jsx)("code", { className: codeClass, children: part }, start) : (0, import_jsx_runtime.jsx)("span", { children: part }, start)) });
}
var codeClass = "rounded bg-muted px-1 py-px font-mono text-xs";
var buttonClass = "inline-flex items-center gap-1.5 rounded-md border bg-background px-2.5 py-1 text-sm font-medium whitespace-nowrap hover:bg-muted disabled:opacity-60";
function locationText(disk, t) {
  const { location } = disk;
  if (disk.driver === "fs") {
    if (location.outsideApp)
      return t("storage.location.outsideApp");
    return location.path ? t("storage.location.inApp", { path: location.path }) : t("storage.problems.LOCATION_MISSING");
  }
  if (disk.driver === "custom")
    return t("storage.location.unknown");
  return [
    location.bucket ?? t("storage.location.bucketMissing"),
    location.region,
    location.endpointHost
  ].filter(Boolean).join(" · ");
}
function problemsText(disk, t) {
  return disk.problems.map((problem) => t(`storage.problems.${problem}`)).join(", ");
}
function usageTitle(usage, t) {
  if (typeof usage.title === "string")
    return usage.title;
  return t(usage.title.key, {
    ns: usage.title.ns ?? NAMESPACE,
    defaultValue: usage.title.defaultValue ?? usage.title.key
  });
}
function usageDiskText(usage, view, t) {
  if (usage.diskSource === "config" && usage.configPath)
    return usage.followsDefault ? t("storage.diskConfigDefault", {
      path: usage.configPath,
      disk: view.defaultDisk
    }) : t("storage.diskConfig", { path: usage.configPath, disk: usage.disk });
  if (usage.diskSource === "default")
    return t("storage.diskDefault", { disk: usage.disk });
  return usage.disk;
}
function pluginName(plugin) {
  return plugin.replace(/^@nocobase\/app-plugin-/, "");
}
function configSnippet(disk) {
  const lines = [
    "# config.yml",
    "drive:",
    `  default: ${disk.name}        # later uploads go here; existing files are not moved`,
    "  disks:",
    `    ${disk.name}:`,
    "      maxFileSizeMb: 50    # max size of one file, in MB"
  ];
  if (disk.driver === "s3")
    lines.push("      bucket: my-bucket", "      region: us-east-1", "      credentials:         # supply through environment variables, never commit them", "        accessKeyId: ...", "        secretAccessKey: ...");
  if (disk.driver === "oss")
    lines.push("      bucket: my-bucket", "      region: oss-cn-hangzhou # always oss-<region>", "      credentials:         # access keys, or provider: aliyun-ecs-ram-role; never both", "        accessKeyId: ...", "        accessKeySecret: ...");
  return lines.join("\n");
}
export {
  FileStoragePage as default
};
//# sourceMappingURL=file-storage-YQ24NO4I.js.map
