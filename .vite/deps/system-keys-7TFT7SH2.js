import {
  SYSTEM_KEYS_PAGE,
  useApiKeysAdminApi
} from "./chunk-4EI6UKVG.js";
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from "./chunk-VRMMXDL4.js";
import {
  Input
} from "./chunk-CPZ2IEIR.js";
import {
  Badge,
  ErrorAlert,
  KeyExpiry,
  KeyScopeSummary,
  LastUsed,
  PageContainer,
  PageHeader,
  Skeleton
} from "./chunk-NLVAPOBZ.js";
import {
  Button
} from "./chunk-5OPJABTX.js";
import "./chunk-Y447CCHF.js";
import "./chunk-MC4DWAH6.js";
import "./chunk-J3RXX2DV.js";
import "./chunk-2JZKZ3K3.js";
import "./chunk-2BD7M7UY.js";
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-JPU6OTG4.js";
import "./chunk-2Y4YY6PP.js";
import "./chunk-NODYUJX3.js";
import "./chunk-6Q4QJ4QW.js";
import "./chunk-AA7ZCIPW.js";
import "./chunk-ZEFR6O4P.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-2JVJMQZO.js";
import "./chunk-3FPHE4II.js";
import {
  API_KEYS_NAMESPACE
} from "./chunk-Y75KV22X.js";
import "./chunk-5Q3KG4YV.js";
import {
  useCan
} from "./chunk-GEU5ZPXO.js";
import "./chunk-ZG3RMIH5.js";
import "./chunk-XTU7SWA5.js";
import "./chunk-XW36FZX7.js";
import "./chunk-AASDBMAI.js";
import "./chunk-3EGH5Q6J.js";
import "./chunk-FDUMYB4X.js";
import "./chunk-YKAMWMJJ.js";
import "./chunk-YID3WGYT.js";
import "./chunk-PYLN743F.js";
import "./chunk-65DZRW64.js";
import "./chunk-GAIP74ZH.js";
import "./chunk-K7EEFBYZ.js";
import "./chunk-EEA3677S.js";
import "./chunk-CVDRQ7NQ.js";
import "./chunk-TZX5Q67L.js";
import "./chunk-EYDVHQZ3.js";
import "./chunk-RKW2L25S.js";
import "./chunk-NLKZUZEC.js";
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
import "./chunk-5KZEB4BS.js";
import "./chunk-MVBGH4SV.js";
import "./chunk-BHHZZKQF.js";
import "./chunk-2P42ZE4E.js";
import "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import "./chunk-XUQURBZE.js";
import "./chunk-KBOLBU3X.js";
import {
  ArrowUpRight,
  Ellipsis,
  Plus,
  SlidersHorizontal,
  Users
} from "./chunk-LTCDQ2QN.js";
import "./chunk-6C2YBHAY.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/pages/system-keys.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var PHONE_PLUS = "max-sm:size-8 max-sm:px-0 max-sm:has-data-[icon=inline-start]:pl-0 max-sm:has-data-[icon=inline-end]:pr-0";
var API_KEYS = { type: "settings", id: "apiKeys" };
function SystemKeysPage() {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const admin = useApiKeysAdminApi();
  const location = useLocation();
  const { can: mayManage } = useCan({ resource: API_KEYS, action: "manage" });
  const [search, setSearch] = (0, import_react.useState)("");
  const [keys, setKeys] = (0, import_react.useState)();
  const [page, setPage] = (0, import_react.useState)(1);
  const [total, setTotal] = (0, import_react.useState)(0);
  const [error, setError] = (0, import_react.useState)();
  const [revision, setRevision] = (0, import_react.useState)(0);
  const [moreOpen, setMoreOpen] = (0, import_react.useState)(false);
  const reload = (0, import_react.useCallback)(() => {
    setError(void 0);
    setRevision((value) => value + 1);
  }, []);
  (0, import_react.useEffect)(() => {
    let active = true;
    const timer = setTimeout(() => {
      admin.systemKeys({
        page,
        ...search.trim() ? { search: search.trim() } : {}
      }).then((found) => {
        if (!active)
          return;
        const lastPage = Math.max(1, Math.ceil(found.total / SYSTEM_KEYS_PAGE));
        if (page > lastPage) {
          setPage(lastPage);
          return;
        }
        setError(void 0);
        setKeys(found.data);
        setTotal(found.total);
      }, (failure) => {
        if (active)
          setError(failure);
      });
    }, 150);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [admin, search, page, revision, location.pathname]);
  const pages = Math.max(1, Math.ceil(total / SYSTEM_KEYS_PAGE));
  const shown = keys ?? [];
  return (0, import_jsx_runtime.jsxs)(PageContainer, { children: [(0, import_jsx_runtime.jsx)(PageHeader, { title: t("system.title"), description: t("system.description"), actions: (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [mayManage && (0, import_jsx_runtime.jsxs)(Button, { className: PHONE_PLUS, nativeButton: false, render: (0, import_jsx_runtime.jsx)(Link, { to: "create" }), "aria-label": t("system.newKey"), children: [(0, import_jsx_runtime.jsx)(Plus, { "aria-hidden": true, "data-icon": "inline-start" }), (0, import_jsx_runtime.jsx)("span", { className: "max-sm:sr-only", children: t("system.newKey") })] }), (0, import_jsx_runtime.jsxs)(Popover, { open: moreOpen, onOpenChange: setMoreOpen, children: [(0, import_jsx_runtime.jsx)(PopoverTrigger, { render: (0, import_jsx_runtime.jsx)(Button, { type: "button", variant: "outline", size: "icon", "aria-label": t("system.more"), title: t("system.more") }), children: (0, import_jsx_runtime.jsx)(Ellipsis, { "aria-hidden": true }) }), (0, import_jsx_runtime.jsxs)(PopoverContent, { align: "end", className: "w-auto min-w-36 gap-0 p-1", children: [(0, import_jsx_runtime.jsxs)(Button, { variant: "ghost", className: "justify-start", nativeButton: false, render: (0, import_jsx_runtime.jsx)(Link, { to: "members" }), onClick: () => setMoreOpen(false), children: [(0, import_jsx_runtime.jsx)(Users, { "aria-hidden": true }), t("system.memberReview")] }), (0, import_jsx_runtime.jsxs)(Button, { variant: "ghost", className: "justify-start", nativeButton: false, render: (0, import_jsx_runtime.jsx)(Link, { to: "rules" }), onClick: () => setMoreOpen(false), children: [(0, import_jsx_runtime.jsx)(SlidersHorizontal, { "aria-hidden": true }), t("system.keyRules")] })] })] })] }) }), (0, import_jsx_runtime.jsxs)("section", { className: "min-w-0 rounded-xl border bg-card text-card-foreground", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3", children: [(0, import_jsx_runtime.jsx)(Input, { value: search, placeholder: t("system.search"), "aria-label": t("system.search"), className: "max-w-60", onChange: (event) => {
    setSearch(event.target.value);
    setPage(1);
  } }), (0, import_jsx_runtime.jsxs)(Link, { to: "/me/api-keys", className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground hover:underline", children: [t("personal.myKeys"), (0, import_jsx_runtime.jsx)(ArrowUpRight, { "aria-hidden": true, className: "size-3.5" })] })] }), error ? (0, import_jsx_runtime.jsx)("div", { className: "p-4", children: (0, import_jsx_runtime.jsx)(ErrorAlert, { error, onRetry: reload }) }) : !keys ? (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-2 p-4", children: [(0, import_jsx_runtime.jsx)(Skeleton, { className: "h-12 w-full" }), (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-12 w-full" })] }) : shown.length === 0 ? (0, import_jsx_runtime.jsx)("p", { className: "px-4 py-8 text-center text-sm text-muted-foreground", children: search.trim() ? t("members.empty") : t("system.empty") }) : (0, import_jsx_runtime.jsxs)("div", { role: "table", className: "min-w-0", children: [(0, import_jsx_runtime.jsxs)("div", { role: "row", className: "hidden gap-3 bg-muted/40 px-4 py-2 text-xs font-medium text-muted-foreground md:grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.8fr)]", children: [(0, import_jsx_runtime.jsx)("span", { role: "columnheader", children: t("personal.columns.name") }), (0, import_jsx_runtime.jsx)("span", { role: "columnheader", children: t("personal.columns.scope") }), (0, import_jsx_runtime.jsx)("span", { role: "columnheader", children: t("system.columns.status") }), (0, import_jsx_runtime.jsx)("span", { role: "columnheader", children: t("personal.columns.lastUsed") })] }), shown.map((key) => (0, import_jsx_runtime.jsxs)("div", { role: "row", "data-slot": "system-key-row", className: "grid min-w-0 gap-2 border-t px-4 py-3 text-sm md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.8fr)] md:items-center md:gap-3", children: [(0, import_jsx_runtime.jsxs)("div", { role: "cell", className: "min-w-0", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime.jsx)(Link, { to: encodeURIComponent(key.identityId), className: "font-medium break-words hover:underline", children: key.name }), key.managedBy ? (0, import_jsx_runtime.jsx)(Badge, { variant: "secondary", children: t("system.managedTag", { title: key.managedBy.title }) }) : null] }), (0, import_jsx_runtime.jsxs)("div", { className: "text-xs text-muted-foreground", children: [key.owner ? t("system.ownedBy", { name: key.owner.name }) : t("system.noOwner"), " · ", (0, import_jsx_runtime.jsxs)("code", { className: "font-mono", children: [key.start ?? "—", "…"] })] })] }), (0, import_jsx_runtime.jsx)("div", { role: "cell", className: "flex min-w-0 flex-wrap items-center gap-2", children: (0, import_jsx_runtime.jsx)(KeyScopeSummary, { permissions: key.permissions }) }), (0, import_jsx_runtime.jsxs)("div", { role: "cell", className: "flex flex-wrap items-center gap-2", children: [key.enabled ? (0, import_jsx_runtime.jsx)(Badge, { className: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300", children: t("system.statusEnabled") }) : (0, import_jsx_runtime.jsx)(Badge, { variant: "secondary", children: t("common.disabled") }), key.enabled ? (0, import_jsx_runtime.jsx)(KeyExpiry, { expiresAt: key.expiresAt }) : null] }), (0, import_jsx_runtime.jsx)("div", { role: "cell", children: (0, import_jsx_runtime.jsx)(LastUsed, { value: key.lastUsedAt }) })] }, key.identityId)), pages > 1 ? (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-end gap-2 border-t px-4 py-3 text-sm", children: [(0, import_jsx_runtime.jsx)(Button, { type: "button", size: "sm", variant: "outline", disabled: page <= 1, onClick: () => setPage(page - 1), children: t("members.previous") }), (0, import_jsx_runtime.jsxs)("span", { className: "text-muted-foreground", children: [page, " / ", pages] }), (0, import_jsx_runtime.jsx)(Button, { type: "button", size: "sm", variant: "outline", disabled: page >= pages, onClick: () => setPage(page + 1), children: t("members.next") })] }) : null] })] }), (0, import_jsx_runtime.jsx)(Outlet, { context: { reload } })] });
}
export {
  SystemKeysPage as default
};
//# sourceMappingURL=system-keys-7TFT7SH2.js.map
