import {
  ScopeRecordPicker
} from "./chunk-HV3BZAOC.js";
import {
  Label,
  Textarea
} from "./chunk-ET3XOC22.js";
import {
  PermissionTable,
  RecordPicker
} from "./chunk-CNSTWRU3.js";
import "./chunk-LIZEN3LH.js";
import {
  useApiKeysApi
} from "./chunk-HXDMQ5Y6.js";
import {
  useApiKeysAdminApi
} from "./chunk-4EI6UKVG.js";
import "./chunk-VRMMXDL4.js";
import {
  Input
} from "./chunk-CPZ2IEIR.js";
import {
  Alert,
  AlertDescription,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Badge,
  ConfirmDialog,
  ErrorAlert,
  KeyExpiry,
  LastUsed,
  PageContainer,
  PageHeader,
  RotatedKeyDialog,
  Skeleton,
  formatDate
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
import {
  cn
} from "./chunk-EYDVHQZ3.js";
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
  Info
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

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/pages/system-key-detail.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var API_KEYS = { type: "settings", id: "apiKeys" };
function SystemKeyDetailPage() {
  var _a;
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const { identityId = "" } = useParams();
  const admin = useApiKeysAdminApi();
  const api = useApiKeysApi();
  const toaster = useToaster();
  const navigate = useNavigate();
  const outlet = useOutletContext();
  const { can: mayManage } = useCan({ resource: API_KEYS, action: "manage" });
  const { can: mayCheck } = useCan("unrestricted");
  const [key, setKey] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  const [revision, setRevision] = (0, import_react.useState)(0);
  const [tab, setTab] = (0, import_react.useState)("permissions");
  const [editing, setEditing] = (0, import_react.useState)(false);
  const [rotating, setRotating] = (0, import_react.useState)(false);
  const [rotated, setRotated] = (0, import_react.useState)();
  const [disabling, setDisabling] = (0, import_react.useState)(false);
  const [deleting, setDeleting] = (0, import_react.useState)(false);
  const [grantable, setGrantable] = (0, import_react.useState)();
  const reload = (0, import_react.useCallback)(() => {
    setError(void 0);
    setRevision((value) => value + 1);
    outlet == null ? void 0 : outlet.reload();
  }, [outlet]);
  (0, import_react.useEffect)(() => {
    let active = true;
    admin.systemKey(identityId).then((found) => {
      if (active)
        setKey(found);
    }, (failure) => {
      if (active)
        setError(failure);
    });
    return () => {
      active = false;
    };
  }, [admin, identityId, revision]);
  (0, import_react.useEffect)(() => {
    if (!mayManage)
      return;
    let active = true;
    api.grantable().then((found) => {
      if (active)
        setGrantable(found);
    }, () => void 0);
    return () => {
      active = false;
    };
  }, [api, mayManage]);
  const managed = (key == null ? void 0 : key.managedBy) ?? null;
  const act = async (run, done) => {
    try {
      await run();
      toaster.show({ type: "success", title: done });
      reload();
    } catch {
      toaster.show({ type: "error", title: t("system.failed") });
    }
  };
  return (0, import_jsx_runtime.jsxs)(PageContainer, { children: [(0, import_jsx_runtime.jsx)(PageHeader, { title: key ? (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex flex-wrap items-center gap-2", children: [key.name, key.enabled ? (0, import_jsx_runtime.jsx)(Badge, { className: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300", children: t("system.statusEnabled") }) : (0, import_jsx_runtime.jsx)(Badge, { variant: "secondary", children: t("common.disabled") }), managed ? (0, import_jsx_runtime.jsx)(Badge, { variant: "secondary", children: t("system.managedTag", { title: managed.title }) }) : null] }) : "", description: (key == null ? void 0 : key.description) ?? void 0, actions: key ? (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [mayCheck ? (0, import_jsx_runtime.jsx)(Button, { variant: "outline", nativeButton: false, render: (0, import_jsx_runtime.jsx)(Link, { to: `/settings/permission-check?as=systemKey&subject=${encodeURIComponent(key.id)}` }), children: t("system.detail.check") }) : null, mayManage && !managed ? (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [(0, import_jsx_runtime.jsx)(Button, { type: "button", variant: "outline", onClick: () => setEditing(true), children: t("system.detail.edit") }), (0, import_jsx_runtime.jsx)(Button, { type: "button", variant: "outline", onClick: () => setRotating(true), children: t("personal.rotate") })] }) : null, mayManage ? (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [key.enabled ? (0, import_jsx_runtime.jsx)(Button, { type: "button", variant: "outline", onClick: () => setDisabling(true), children: t("system.disable") }) : managed ? null : (0, import_jsx_runtime.jsx)(Button, { type: "button", variant: "outline", onClick: () => void act(() => admin.setEnabled(identityId, true), t("system.enabled")), children: t("system.enable") }), (0, import_jsx_runtime.jsx)(Button, { type: "button", variant: "outline", className: "text-destructive", onClick: () => setDeleting(true), children: t("system.delete") })] }) : null] }) : null }), error ? (0, import_jsx_runtime.jsx)(ErrorAlert, { error, onRetry: reload }) : !key ? (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-80 w-full" }) : (0, import_jsx_runtime.jsxs)("section", { className: "grid min-w-0 gap-4 rounded-xl border bg-card p-4 text-card-foreground sm:p-6", children: [(0, import_jsx_runtime.jsxs)("dl", { className: "grid min-w-0 grid-cols-[max-content_1fr] gap-x-4 gap-y-2 text-sm", children: [(0, import_jsx_runtime.jsx)("dt", { className: "text-muted-foreground", children: t("detail.key") }), (0, import_jsx_runtime.jsx)("dd", { children: (0, import_jsx_runtime.jsxs)("code", { className: "rounded bg-muted px-1.5 font-mono text-xs", children: [key.start ?? "—", "…"] }) }), (0, import_jsx_runtime.jsx)("dt", { className: "text-muted-foreground", children: t("system.create.owner") }), (0, import_jsx_runtime.jsx)("dd", { children: ((_a = key.owner) == null ? void 0 : _a.name) ?? t("system.noOwner") }), (0, import_jsx_runtime.jsx)("dt", { className: "text-muted-foreground", children: t("detail.expires") }), (0, import_jsx_runtime.jsx)("dd", { children: (0, import_jsx_runtime.jsx)(KeyExpiry, { expiresAt: key.expiresAt }) }), (0, import_jsx_runtime.jsx)("dt", { className: "text-muted-foreground", children: t("detail.lastUsed") }), (0, import_jsx_runtime.jsx)("dd", { children: (0, import_jsx_runtime.jsx)(LastUsed, { value: key.lastUsedAt }) })] }), managed ? (0, import_jsx_runtime.jsxs)(Alert, { children: [(0, import_jsx_runtime.jsx)(Info, { "aria-hidden": true }), (0, import_jsx_runtime.jsx)(AlertDescription, { children: t("system.detail.managed", { title: managed.title }) })] }) : null, (0, import_jsx_runtime.jsx)("div", { role: "tablist", "aria-label": key.name ?? "", className: "flex gap-4 border-b", children: ["permissions", "activity"].map((value) => (0, import_jsx_runtime.jsx)("button", { type: "button", role: "tab", "aria-selected": tab === value, onClick: () => setTab(value), className: cn("border-b-2 pb-2 text-sm", tab === value ? "border-foreground font-medium" : "border-transparent text-muted-foreground"), children: t(`system.detail.${value}`) }, value)) }), tab === "permissions" ? (0, import_jsx_runtime.jsx)(Permissions, { systemKey: key, editable: mayManage && !managed && grantable !== void 0, grantable, onSaved: reload }, revision) : (0, import_jsx_runtime.jsx)(Activity, { identityId, revision })] }), key ? (0, import_jsx_runtime.jsx)(EditDialog, { open: editing, systemKey: key, onClose: () => setEditing(false), onSaved: () => {
    setEditing(false);
    reload();
  } }) : null, (0, import_jsx_runtime.jsx)(ConfirmDialog, { open: rotating, title: t("personal.rotateTitle", { name: (key == null ? void 0 : key.name) ?? "" }), description: t("system.detail.rotateDescription"), action: t("personal.rotate"), onCancel: () => setRotating(false), onConfirm: async () => {
    try {
      setRotated(await admin.rotate(identityId));
      setRotating(false);
      reload();
    } catch {
      toaster.show({ type: "error", title: t("personal.rotateFailed") });
    }
  } }), (0, import_jsx_runtime.jsx)(RotatedKeyDialog, { created: rotated, onClose: () => setRotated(void 0) }), (0, import_jsx_runtime.jsx)(ConfirmDialog, { open: disabling, title: t("system.disableTitle", { name: (key == null ? void 0 : key.name) ?? "" }), description: managed ? t("system.disableManaged", { title: managed.title }) : t("system.disableDescription"), action: t("system.disable"), destructive: true, onCancel: () => setDisabling(false), onConfirm: async () => {
    await act(() => admin.setEnabled(identityId, false), t("system.disabled"));
    setDisabling(false);
  } }), (0, import_jsx_runtime.jsx)(ConfirmDialog, { open: deleting, title: t("system.deleteTitle", { name: (key == null ? void 0 : key.name) ?? "" }), description: managed ? t("system.deleteManaged", { title: managed.title }) : t("system.deleteDescription"), action: t("system.delete"), destructive: true, onCancel: () => setDeleting(false), onConfirm: async () => {
    try {
      await admin.remove(identityId);
      toaster.show({ type: "success", title: t("system.deleted") });
      setDeleting(false);
      outlet == null ? void 0 : outlet.reload();
      void navigate("..", { relative: "path" });
    } catch {
      toaster.show({ type: "error", title: t("system.failed") });
    }
  } })] });
}
function Permissions({ systemKey, editable, grantable, onSaved }) {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const admin = useApiKeysAdminApi();
  const toaster = useToaster();
  const [grants, setGrants] = (0, import_react.useState)(systemKey.permissions.grants);
  const [objects, setObjects] = (0, import_react.useState)(systemKey.permissions.objects ?? {});
  const [saving, setSaving] = (0, import_react.useState)(false);
  const dirty = JSON.stringify(grants) !== JSON.stringify(systemKey.permissions.grants) || JSON.stringify(objects) !== JSON.stringify(systemKey.permissions.objects ?? {});
  const sources = new Set((grantable == null ? void 0 : grantable.objectSources) ?? []);
  const granted = new Set(grants.map((grant) => grant.resource.id));
  const save = async () => {
    const picked = Object.fromEntries(Object.entries(objects).filter(([business]) => granted.has(business)));
    const permissions = {
      grants,
      ...Object.keys(picked).length ? { objects: picked } : {}
    };
    setSaving(true);
    try {
      await admin.setPermissions(systemKey.identityId, permissions);
      toaster.show({ type: "success", title: t("system.detail.saved") });
      onSaved();
    } catch {
      toaster.show({ type: "error", title: t("system.failed") });
    } finally {
      setSaving(false);
    }
  };
  return (0, import_jsx_runtime.jsxs)("div", { className: "grid min-w-0 gap-3", children: [(0, import_jsx_runtime.jsx)(PermissionTable, { value: grants, systemKey: true, scopeRecords: (props) => (0, import_jsx_runtime.jsx)(ScopeRecordPicker, { ...props }), readOnly: !editable, ...editable && grantable ? { onChange: setGrants, ceiling: grantable } : {}, objectExtra: (resource) => (editable ? sources.has(resource.id) && granted.has(resource.id) : objects[resource.id]) ? (0, import_jsx_runtime.jsx)(RecordPicker, { business: resource.id, value: objects[resource.id], readOnly: !editable, onChange: (next) => setObjects((current) => {
    const { [resource.id]: _removed, ...rest } = current;
    return next === void 0 ? rest : { ...rest, [resource.id]: next };
  }) }) : void 0 }), editable ? (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted-foreground", children: t("system.detail.saveHint") }), (0, import_jsx_runtime.jsx)("span", { className: "flex-1" }), dirty ? (0, import_jsx_runtime.jsx)(Button, { type: "button", variant: "outline", onClick: () => {
    setGrants(systemKey.permissions.grants);
    setObjects(systemKey.permissions.objects ?? {});
  }, children: t("system.detail.discard") }) : null, (0, import_jsx_runtime.jsx)(Button, { type: "button", disabled: !dirty || saving, onClick: () => void save(), children: t("system.detail.save") })] }) : null] });
}
function grantLines(value) {
  const grants = value && typeof value === "object" ? value.grants : void 0;
  if (!Array.isArray(grants))
    return [];
  return grants.map((grant) => {
    var _a;
    return `${((_a = grant.resource) == null ? void 0 : _a.id) ?? ""}: ${(grant.actions ?? []).map((entry) => entry.action).join(", ")}`;
  });
}
function Activity({ identityId, revision }) {
  const { t, i18n } = useTranslation(API_KEYS_NAMESPACE);
  const admin = useApiKeysAdminApi();
  const [events, setEvents] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    let active = true;
    admin.events(identityId).then((found) => {
      if (active)
        setEvents(found);
    }, (failure) => {
      if (active)
        setError(failure);
    });
    return () => {
      active = false;
    };
  }, [admin, identityId, revision]);
  if (error)
    return (0, import_jsx_runtime.jsx)(ErrorAlert, { error });
  if (!events)
    return (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-32 w-full" });
  return (0, import_jsx_runtime.jsx)("ol", { className: "grid min-w-0 gap-0", "data-slot": "system-key-activity", children: events.map((event) => {
    var _a, _b, _c;
    const before = grantLines((_a = event.details) == null ? void 0 : _a.before);
    const after = grantLines((_b = event.details) == null ? void 0 : _b.after);
    return (0, import_jsx_runtime.jsxs)("li", { className: "grid min-w-0 gap-1 border-t py-2 text-sm first:border-t-0 sm:grid-cols-[10rem_8rem_1fr] sm:gap-3", children: [(0, import_jsx_runtime.jsxs)("span", { className: "text-muted-foreground", children: [formatDate(event.createdAt, i18n.language), " ", new Date(event.createdAt).toLocaleTimeString(i18n.language, {
      hour: "2-digit",
      minute: "2-digit"
    })] }), (0, import_jsx_runtime.jsx)("span", { children: ((_c = event.actor) == null ? void 0 : _c.name) ?? t("system.activity.system") }), (0, import_jsx_runtime.jsxs)("span", { className: "min-w-0", children: [(0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: t(`system.activity.${event.action}`) }), event.action === "permissions" ? (0, import_jsx_runtime.jsxs)("span", { className: "mt-1 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2", children: [(0, import_jsx_runtime.jsxs)("span", { children: [(0, import_jsx_runtime.jsx)("span", { className: "block font-medium text-foreground", children: t("system.activity.before") }), before.length ? before.map((line) => (0, import_jsx_runtime.jsx)("span", { className: "block", children: line }, line)) : t("system.activity.nothing")] }), (0, import_jsx_runtime.jsxs)("span", { children: [(0, import_jsx_runtime.jsx)("span", { className: "block font-medium text-foreground", children: t("system.activity.after") }), after.length ? after.map((line) => (0, import_jsx_runtime.jsx)("span", { className: "block", children: line }, line)) : t("system.activity.nothing")] })] }) : null] })] }, event.id);
  }) });
}
function EditDialog({ open, systemKey, onClose, onSaved }) {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const admin = useApiKeysAdminApi();
  const toaster = useToaster();
  const [name, setName] = (0, import_react.useState)(systemKey.name ?? "");
  const [description, setDescription] = (0, import_react.useState)(systemKey.description ?? "");
  return (0, import_jsx_runtime.jsx)(AlertDialog, { open, onOpenChange: (next) => {
    if (!next)
      onClose();
  }, children: (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [(0, import_jsx_runtime.jsx)(AlertDialogHeader, { children: (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: t("system.detail.edit") }) }), (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-3", children: [(0, import_jsx_runtime.jsxs)("div", { className: "grid gap-1.5", children: [(0, import_jsx_runtime.jsx)(Label, { htmlFor: "edit-key-name", children: t("create.name") }), (0, import_jsx_runtime.jsx)(Input, { id: "edit-key-name", value: name, maxLength: 100, onChange: (event) => setName(event.target.value) })] }), (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-1.5", children: [(0, import_jsx_runtime.jsx)(Label, { htmlFor: "edit-key-description", children: t("create.description") }), (0, import_jsx_runtime.jsx)(Textarea, { id: "edit-key-description", value: description, rows: 2, maxLength: 500, onChange: (event) => setDescription(event.target.value) })] })] }), (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [(0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: t("common.cancel") }), (0, import_jsx_runtime.jsx)(AlertDialogAction, { disabled: !name.trim(), onClick: () => {
    void admin.updateSystemKey(systemKey.identityId, {
      name: name.trim(),
      description: description.trim() || null
    }).then(onSaved, () => toaster.show({ type: "error", title: t("system.failed") }));
  }, children: t("system.detail.save") })] })] }) });
}
export {
  SystemKeyDetailPage as default
};
//# sourceMappingURL=system-key-detail-YKWO4ZXM.js.map
