import {
  Checkbox
} from "./chunk-LIZEN3LH.js";
import {
  useApiKeysApi
} from "./chunk-HXDMQ5Y6.js";
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from "./chunk-VRMMXDL4.js";
import {
  Input
} from "./chunk-CPZ2IEIR.js";
import {
  Skeleton
} from "./chunk-NLVAPOBZ.js";
import {
  API_KEYS_NAMESPACE
} from "./chunk-Y75KV22X.js";
import {
  loadKeyPermissionEditor
} from "./chunk-WQIE4DCF.js";
import {
  ChevronDown
} from "./chunk-LTCDQ2QN.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/permission-table.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var Editor = (0, import_react.lazy)(() => loadKeyPermissionEditor().then((module) => ({
  default: module.KeyPermissionEditor
})));
function PermissionTable(props) {
  return (0, import_jsx_runtime.jsx)(import_react.Suspense, { fallback: (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-64 w-full" }), children: (0, import_jsx_runtime.jsx)(Editor, { ...props }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/record-picker.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);
function RecordPicker({ business, value, onChange, readOnly = false, load, allowAll = true }) {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const api = useApiKeysApi();
  const [open, setOpen] = (0, import_react2.useState)(false);
  const [search, setSearch] = (0, import_react2.useState)("");
  const [opened, setOpened] = (0, import_react2.useState)(0);
  const query = `${String(opened)}:${search.trim()}`;
  const [listing, setListing] = (0, import_react2.useState)();
  const [loadingQuery, setLoadingQuery] = (0, import_react2.useState)();
  const current = (listing == null ? void 0 : listing.query) === query ? listing : void 0;
  const records = current == null ? void 0 : current.records;
  const hasMore = (current == null ? void 0 : current.hasMore) ?? false;
  const loading = loadingQuery === query;
  const fetchPage = (0, import_react2.useCallback)((text, page) => (load ?? (async (value2) => ({
    records: await api.objects(business, value2),
    hasMore: false
  })))(text, page), [api, business, load]);
  (0, import_react2.useEffect)(() => {
    if (!open)
      return;
    let active = true;
    const timer = setTimeout(() => {
      setLoadingQuery(query);
      fetchPage(search.trim() || void 0, 1).then((found) => {
        if (!active)
          return;
        setListing({
          query,
          records: found.records,
          pages: 1,
          hasMore: found.hasMore
        });
        setLoadingQuery(void 0);
      }, () => {
        if (!active)
          return;
        setListing({ query, records: [], pages: 0, hasMore: false });
        setLoadingQuery(void 0);
      });
    }, 200);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [fetchPage, search, open, query]);
  const more = () => {
    if (loading || !(current == null ? void 0 : current.hasMore))
      return;
    const asked = current;
    setLoadingQuery(query);
    fetchPage(search.trim() || void 0, asked.pages + 1).then((found) => {
      setListing((latest) => (latest == null ? void 0 : latest.query) === asked.query && latest.pages === asked.pages ? {
        query: asked.query,
        records: [...asked.records, ...found.records],
        pages: asked.pages + 1,
        hasMore: found.hasMore
      } : latest);
      setLoadingQuery(void 0);
    }, () => setLoadingQuery(void 0));
  };
  const label = value === void 0 ? t("create.allRecords") : value.length ? t("create.selectedRecords", { count: value.length }) : t("create.noneSelected");
  const trigger = (0, import_jsx_runtime2.jsx)("span", { "data-slot": "api-key-records", className: value !== void 0 && !value.length ? "text-destructive" : "text-foreground", children: label });
  return (0, import_jsx_runtime2.jsxs)("span", { className: "inline-flex min-w-0 flex-wrap items-center gap-1.5 text-xs text-muted-foreground", children: [t("create.records"), readOnly || !onChange ? trigger : (0, import_jsx_runtime2.jsxs)(Popover, { open, onOpenChange: (next) => {
    if (next)
      setOpened((count) => count + 1);
    setOpen(next);
  }, children: [(0, import_jsx_runtime2.jsxs)(PopoverTrigger, { className: "inline-flex items-center gap-0.5 rounded-full border bg-background px-2 leading-5 hover:border-primary", children: [trigger, (0, import_jsx_runtime2.jsx)(ChevronDown, { "aria-hidden": true, className: "size-3" })] }), (0, import_jsx_runtime2.jsxs)(PopoverContent, { align: "start", className: "grid w-72 gap-2", children: [allowAll ? (0, import_jsx_runtime2.jsxs)("label", { className: "flex items-center gap-2 text-sm", children: [(0, import_jsx_runtime2.jsx)(Checkbox, { checked: value === void 0, onCheckedChange: (on) => onChange(on ? void 0 : []) }), t("create.useAll")] }) : null, (0, import_jsx_runtime2.jsx)(Input, { value: search, placeholder: t("create.searchRecords"), "aria-label": t("create.searchRecords"), onChange: (event) => setSearch(event.target.value) }), (0, import_jsx_runtime2.jsxs)("div", { className: "grid max-h-56 gap-1 overflow-y-auto", children: [records === void 0 ? null : records.length === 0 ? (0, import_jsx_runtime2.jsx)("p", { className: "text-sm text-muted-foreground", children: t("create.noRecords") }) : records.map((record) => {
    const picked = (value == null ? void 0 : value.includes(record.id)) ?? false;
    return (0, import_jsx_runtime2.jsxs)("label", { className: "flex min-w-0 items-start gap-2 text-sm", children: [(0, import_jsx_runtime2.jsx)(Checkbox, { checked: picked, onCheckedChange: (on) => {
      const current2 = value ?? [];
      onChange(on ? [...current2, record.id] : current2.filter((id) => id !== record.id));
    } }), (0, import_jsx_runtime2.jsxs)("span", { className: "min-w-0", children: [(0, import_jsx_runtime2.jsx)("span", { className: "block break-words", children: record.title }), record.description ? (0, import_jsx_runtime2.jsx)("span", { className: "block text-xs text-muted-foreground", children: record.description }) : null] })] }, record.id);
  }), hasMore ? (0, import_jsx_runtime2.jsx)("button", { type: "button", disabled: loading, className: "justify-self-start text-xs text-primary hover:underline disabled:opacity-50", onClick: more, children: t("create.moreRecords") }) : null] })] })] })] });
}

export {
  PermissionTable,
  RecordPicker
};
//# sourceMappingURL=chunk-CNSTWRU3.js.map
