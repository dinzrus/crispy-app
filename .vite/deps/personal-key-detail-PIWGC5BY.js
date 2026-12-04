import {
  PermissionTable,
  RecordPicker
} from "./chunk-CNSTWRU3.js";
import "./chunk-LIZEN3LH.js";
import {
  useApiKeysApi
} from "./chunk-HXDMQ5Y6.js";
import "./chunk-VRMMXDL4.js";
import "./chunk-CPZ2IEIR.js";
import {
  Alert,
  AlertDescription,
  ConfirmDialog,
  ErrorAlert,
  KeyExpiry,
  KeyScopeSummary,
  LastUsed,
  PageContainer,
  PageHeader,
  RotatedKeyDialog,
  Skeleton
} from "./chunk-NLVAPOBZ.js";
import {
  Button
} from "./chunk-5OPJABTX.js";
import "./chunk-Y447CCHF.js";
import "./chunk-MC4DWAH6.js";
import "./chunk-EPOBIX4Z.js";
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
import "./chunk-46SCIE4L.js";
import "./chunk-2JVJMQZO.js";
import "./chunk-3FPHE4II.js";
import {
  API_KEYS_NAMESPACE
} from "./chunk-Y75KV22X.js";
import "./chunk-WQIE4DCF.js";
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
  TriangleAlert
} from "./chunk-LTCDQ2QN.js";
import {
  useToaster
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  Link,
  useNavigate,
  useOutletContext,
  useParams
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

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/pages/personal-key-detail.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
function PersonalKeyDetailPage() {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const { keyId = "" } = useParams();
  const api = useApiKeysApi();
  const toaster = useToaster();
  const navigate = useNavigate();
  const outlet = useOutletContext();
  const [key, setKey] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  const [mayCreate, setMayCreate] = (0, import_react.useState)(false);
  const [revision, setRevision] = (0, import_react.useState)(0);
  const [revoking, setRevoking] = (0, import_react.useState)(false);
  const [rotating, setRotating] = (0, import_react.useState)(false);
  const [rotated, setRotated] = (0, import_react.useState)();
  const reload = (0, import_react.useCallback)(() => {
    setError(void 0);
    setRevision((value) => value + 1);
  }, []);
  (0, import_react.useEffect)(() => {
    let active = true;
    Promise.all([api.get(keyId), api.list()]).then(([detail, list]) => {
      if (!active)
        return;
      setKey(detail);
      setMayCreate(list.meta.mayCreate);
    }, (failure) => {
      if (active)
        setError(failure);
    });
    return () => {
      active = false;
    };
  }, [api, keyId, revision]);
  const { can: mayCheck } = useCan("unrestricted");
  const lapsedCount = ((key == null ? void 0 : key.lapsed) ?? []).reduce((total, grant) => total + grant.actions.length, 0);
  return (0, import_jsx_runtime.jsxs)(PageContainer, { children: [(0, import_jsx_runtime.jsx)(PageHeader, { title: (key == null ? void 0 : key.name) ?? (error ? t("detail.breadcrumb") : ""), description: (key == null ? void 0 : key.description) ?? void 0, actions: key ? (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [mayCheck ? (0, import_jsx_runtime.jsx)(Button, { variant: "outline", nativeButton: false, render: (0, import_jsx_runtime.jsx)(Link, { to: `/settings/permission-check?as=personalKey&subject=${encodeURIComponent(key.id)}` }), children: t("system.detail.check") }) : null, mayCreate ? (0, import_jsx_runtime.jsx)(Button, { type: "button", variant: "outline", onClick: () => setRotating(true), children: t("personal.rotate") }) : null, (0, import_jsx_runtime.jsx)(Button, { type: "button", variant: "outline", className: "text-destructive", onClick: () => setRevoking(true), children: t("personal.revoke") })] }) : null }), error ? (0, import_jsx_runtime.jsx)(ErrorAlert, { error, onRetry: reload }) : !key ? (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-80 w-full" }) : (0, import_jsx_runtime.jsxs)("section", { className: "grid min-w-0 gap-4 rounded-xl border bg-card p-4 text-card-foreground sm:p-6", children: [(0, import_jsx_runtime.jsxs)("dl", { className: "grid min-w-0 grid-cols-[max-content_1fr] gap-x-4 gap-y-2 text-sm", children: [(0, import_jsx_runtime.jsx)("dt", { className: "text-muted-foreground", children: t("detail.key") }), (0, import_jsx_runtime.jsx)("dd", { children: (0, import_jsx_runtime.jsxs)("code", { className: "rounded bg-muted px-1.5 font-mono text-xs", children: [key.start ?? "—", "…"] }) }), (0, import_jsx_runtime.jsx)("dt", { className: "text-muted-foreground", children: t("detail.expires") }), (0, import_jsx_runtime.jsx)("dd", { children: (0, import_jsx_runtime.jsx)(KeyExpiry, { expiresAt: key.expiresAt }) }), (0, import_jsx_runtime.jsx)("dt", { className: "text-muted-foreground", children: t("detail.lastUsed") }), (0, import_jsx_runtime.jsx)("dd", { children: (0, import_jsx_runtime.jsx)(LastUsed, { value: key.lastUsedAt }) })] }), lapsedCount > 0 ? (0, import_jsx_runtime.jsxs)(Alert, { className: "border-amber-500/40 bg-amber-500/5 text-amber-900 dark:text-amber-200", children: [(0, import_jsx_runtime.jsx)(TriangleAlert, { "aria-hidden": true }), (0, import_jsx_runtime.jsx)(AlertDescription, { className: "text-inherit", children: t("detail.lapsed", { count: lapsedCount }) })] }) : null, (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime.jsx)("h2", { className: "text-sm font-semibold", children: t("detail.what") }), (0, import_jsx_runtime.jsx)(KeyScopeSummary, { permissions: key.permissions ?? null })] }), key.permissions ? (0, import_jsx_runtime.jsx)(PermissionTable, { readOnly: true, catalogPath: `apiKeys/${encodeURIComponent(keyId)}/catalog`, value: key.permissions.grants.flatMap((grant) => {
    const lost = key.lapsed.find((entry) => entry.resource.type === grant.resource.type && entry.resource.id === grant.resource.id);
    const actions = grant.actions.filter((entry) => !(lost == null ? void 0 : lost.actions.some((item) => item.action === entry.action)));
    return actions.length ? [{ ...grant, actions }] : [];
  }), lapsed: key.lapsed, objectExtra: (resource) => {
    var _a, _b;
    const picked = (_b = (_a = key.permissions) == null ? void 0 : _a.objects) == null ? void 0 : _b[resource.id];
    return picked ? (0, import_jsx_runtime.jsx)(RecordPicker, { business: resource.id, value: picked, readOnly: true }) : void 0;
  } }) : (0, import_jsx_runtime.jsxs)(Alert, { className: "border-amber-500/40 bg-amber-500/5 text-amber-900 dark:text-amber-200", children: [(0, import_jsx_runtime.jsx)(TriangleAlert, { "aria-hidden": true }), (0, import_jsx_runtime.jsx)(AlertDescription, { className: "text-inherit", children: t("detail.sameAsMe") })] }), (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-muted-foreground", children: t("detail.fixed") })] }), (0, import_jsx_runtime.jsx)(ConfirmDialog, { open: revoking, title: t("personal.revokeTitle", { name: (key == null ? void 0 : key.name) ?? "" }), description: t("personal.revokeDescription"), action: t("personal.revoke"), destructive: true, onCancel: () => setRevoking(false), onConfirm: async () => {
    try {
      await api.revoke(keyId);
      toaster.show({ type: "success", title: t("personal.revoked") });
      setRevoking(false);
      outlet == null ? void 0 : outlet.reload();
      void navigate("..", { relative: "path" });
    } catch {
      toaster.show({ type: "error", title: t("personal.revokeFailed") });
    }
  } }), (0, import_jsx_runtime.jsx)(ConfirmDialog, { open: rotating, title: t("personal.rotateTitle", { name: (key == null ? void 0 : key.name) ?? "" }), description: t("personal.rotateDescription"), action: t("personal.rotate"), onCancel: () => setRotating(false), onConfirm: async () => {
    try {
      setRotated(await api.rotate(keyId));
      setRotating(false);
      reload();
      outlet == null ? void 0 : outlet.reload();
    } catch {
      toaster.show({ type: "error", title: t("personal.rotateFailed") });
    }
  } }), (0, import_jsx_runtime.jsx)(RotatedKeyDialog, { created: rotated, onClose: () => setRotated(void 0) })] });
}
export {
  PersonalKeyDetailPage as default
};
//# sourceMappingURL=personal-key-detail-PIWGC5BY.js.map
