import {
  useApiKeysAdminApi
} from "./chunk-4EI6UKVG.js";
import {
  Input
} from "./chunk-CPZ2IEIR.js";
import {
  Badge,
  ConfirmDialog,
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
import "./chunk-2BD7M7UY.js";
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
import "./chunk-5KZEB4BS.js";
import "./chunk-MVBGH4SV.js";
import "./chunk-BHHZZKQF.js";
import "./chunk-2P42ZE4E.js";
import "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import "./chunk-XUQURBZE.js";
import "./chunk-KBOLBU3X.js";
import "./chunk-LTCDQ2QN.js";
import {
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

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/pages/member-keys.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var API_KEYS = { type: "settings", id: "apiKeys" };
var IDLE_DAYS = 90;
function MemberKeysPage() {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const admin = useApiKeysAdminApi();
  const toaster = useToaster();
  const { can: mayManage } = useCan({ resource: API_KEYS, action: "manage" });
  const [search, setSearch] = (0, import_react.useState)("");
  const [filter, setFilter] = (0, import_react.useState)("all");
  const [page, setPage] = (0, import_react.useState)(1);
  const [found, setFound] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  const [revision, setRevision] = (0, import_react.useState)(0);
  const [revoking, setRevoking] = (0, import_react.useState)();
  const reload = (0, import_react.useCallback)(() => {
    setError(void 0);
    setRevision((value) => value + 1);
  }, []);
  (0, import_react.useEffect)(() => {
    let active = true;
    const timer = setTimeout(() => {
      admin.memberKeys({
        ...search.trim() ? { search: search.trim() } : {},
        ...filter === "sameAsMember" ? { sameAsMember: true } : {},
        ...filter === "idle" ? { idleDays: IDLE_DAYS } : {},
        page
      }).then((answer) => {
        if (active)
          setFound(answer);
      }, (failure) => {
        if (active)
          setError(failure);
      });
    }, 150);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [admin, search, filter, page, revision]);
  const pageSize = 20;
  const pages = found ? Math.max(1, Math.ceil(found.total / pageSize)) : 1;
  return (0, import_jsx_runtime.jsxs)(PageContainer, { children: [(0, import_jsx_runtime.jsx)(PageHeader, { title: t("system.memberReview") }), (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted-foreground", children: t("members.hint") }), (0, import_jsx_runtime.jsxs)("section", { className: "min-w-0 rounded-xl border bg-card text-card-foreground", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-2 border-b px-4 py-3", children: [(0, import_jsx_runtime.jsx)(Input, { value: search, placeholder: t("members.search"), "aria-label": t("members.search"), className: "max-w-60", onChange: (event) => {
    setSearch(event.target.value);
    setPage(1);
  } }), (0, import_jsx_runtime.jsx)("div", { role: "radiogroup", "aria-label": t("members.filter"), className: "inline-flex flex-wrap overflow-hidden rounded-lg border", children: ["all", "sameAsMember", "idle"].map((value) => (0, import_jsx_runtime.jsx)("button", { type: "button", role: "radio", "aria-checked": filter === value, onClick: () => {
    setFilter(value);
    setPage(1);
  }, className: cn("border-l px-3 py-1.5 text-sm first:border-l-0", filter === value ? "bg-primary text-primary-foreground" : "hover:bg-muted"), children: t(`members.filters.${value}`, { count: IDLE_DAYS }) }, value)) })] }), error ? (0, import_jsx_runtime.jsx)("div", { className: "p-4", children: (0, import_jsx_runtime.jsx)(ErrorAlert, { error, onRetry: reload }) }) : !found ? (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-2 p-4", children: [(0, import_jsx_runtime.jsx)(Skeleton, { className: "h-12 w-full" }), (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-12 w-full" })] }) : found.data.length === 0 ? (0, import_jsx_runtime.jsx)("p", { className: "px-4 py-8 text-center text-sm text-muted-foreground", children: t("members.empty") }) : (0, import_jsx_runtime.jsxs)("div", { role: "table", className: "min-w-0", children: [(0, import_jsx_runtime.jsxs)("div", { role: "row", className: "hidden gap-3 bg-muted/40 px-4 py-2 text-xs font-medium text-muted-foreground md:grid md:grid-cols-[minmax(10rem,1.2fr)_minmax(9rem,1fr)_minmax(12rem,1.6fr)_8rem_7rem]", children: [(0, import_jsx_runtime.jsx)("span", { role: "columnheader", children: t("personal.columns.name") }), (0, import_jsx_runtime.jsx)("span", { role: "columnheader", children: t("members.columns.member") }), (0, import_jsx_runtime.jsx)("span", { role: "columnheader", children: t("personal.columns.scope") }), (0, import_jsx_runtime.jsx)("span", { role: "columnheader", children: t("personal.columns.lastUsed") }), (0, import_jsx_runtime.jsx)("span", { role: "columnheader", className: "sr-only", children: t("personal.revoke") })] }), found.data.map((key) => (0, import_jsx_runtime.jsxs)("div", { role: "row", "data-slot": "member-key-row", className: "grid min-w-0 gap-2 border-t px-4 py-3 text-sm md:grid-cols-[minmax(10rem,1.2fr)_minmax(9rem,1fr)_minmax(12rem,1.6fr)_8rem_7rem] md:items-center md:gap-3", children: [(0, import_jsx_runtime.jsxs)("div", { role: "cell", className: "min-w-0", children: [(0, import_jsx_runtime.jsx)("span", { className: "font-medium break-words", children: key.name }), (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-muted-foreground", children: (0, import_jsx_runtime.jsx)(KeyExpiry, { expiresAt: key.expiresAt }) })] }), (0, import_jsx_runtime.jsxs)("div", { role: "cell", className: "min-w-0 break-words", children: [key.member.name, key.member.disabled ? (0, import_jsx_runtime.jsx)(Badge, { variant: "secondary", className: "ml-2", children: t("common.disabled") }) : null] }), (0, import_jsx_runtime.jsx)("div", { role: "cell", className: "flex min-w-0 flex-wrap items-center gap-2", children: (0, import_jsx_runtime.jsx)(KeyScopeSummary, { permissions: key.permissions ?? null }) }), (0, import_jsx_runtime.jsx)("div", { role: "cell", children: (0, import_jsx_runtime.jsx)(LastUsed, { value: key.lastUsedAt }) }), (0, import_jsx_runtime.jsx)("div", { role: "cell", className: "md:text-right", children: mayManage ? (0, import_jsx_runtime.jsx)(Button, { type: "button", size: "sm", variant: "outline", className: "text-destructive", onClick: () => setRevoking(key), children: t("personal.revoke") }) : null })] }, key.id)), pages > 1 ? (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-end gap-2 border-t px-4 py-3 text-sm", children: [(0, import_jsx_runtime.jsx)(Button, { type: "button", size: "sm", variant: "outline", disabled: page <= 1, onClick: () => setPage(page - 1), children: t("members.previous") }), (0, import_jsx_runtime.jsxs)("span", { className: "text-muted-foreground", children: [page, " / ", pages] }), (0, import_jsx_runtime.jsx)(Button, { type: "button", size: "sm", variant: "outline", disabled: page >= pages, onClick: () => setPage(page + 1), children: t("members.next") })] }) : null] })] }), (0, import_jsx_runtime.jsx)(ConfirmDialog, { open: revoking !== void 0, title: t("members.revokeTitle", {
    name: (revoking == null ? void 0 : revoking.name) ?? "",
    member: (revoking == null ? void 0 : revoking.member.name) ?? ""
  }), description: t("members.revokeDescription", {
    member: (revoking == null ? void 0 : revoking.member.name) ?? ""
  }), action: t("personal.revoke"), destructive: true, onCancel: () => setRevoking(void 0), onConfirm: async () => {
    if (!revoking)
      return;
    try {
      await admin.revokeMemberKey(revoking.id);
      toaster.show({ type: "success", title: t("members.revoked") });
      reload();
    } catch {
      toaster.show({ type: "error", title: t("system.failed") });
    }
    setRevoking(void 0);
  } })] });
}
export {
  MemberKeysPage as default
};
//# sourceMappingURL=member-keys-KQLNSQOD.js.map
