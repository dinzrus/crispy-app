import {
  KeyOptionPicker
} from "./chunk-MHZWSPME.js";
import {
  KeyCreateActions
} from "./chunk-6QSXM7AP.js";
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
  ErrorAlert,
  KeySecret,
  PageContainer,
  PageHeader,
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
import {
  useAuthentication
} from "./chunk-BHHZZKQF.js";
import "./chunk-2P42ZE4E.js";
import "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import "./chunk-XUQURBZE.js";
import "./chunk-KBOLBU3X.js";
import "./chunk-LTCDQ2QN.js";
import {
  ApiClientError,
  useApiClient
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  useNavigate,
  useOutletContext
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

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/pages/system-key-create.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var EXPIRY_DAYS = [30, 90, 180, 365];
var NEVER = "never";
function SystemKeyCreatePage() {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const api = useApiKeysApi();
  const navigate = useNavigate();
  const outlet = useOutletContext();
  const [grantable, setGrantable] = (0, import_react.useState)();
  const [loadError, setLoadError] = (0, import_react.useState)();
  const [created, setCreated] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    let active = true;
    api.grantable().then((value) => {
      if (active)
        setGrantable(value);
    }, (error) => {
      if (active)
        setLoadError(error);
    });
    return () => {
      active = false;
    };
  }, [api]);
  const back = () => {
    outlet == null ? void 0 : outlet.reload();
    void navigate("..", { relative: "path" });
  };
  return (0, import_jsx_runtime.jsxs)(PageContainer, { children: [(0, import_jsx_runtime.jsx)(PageHeader, { title: created ? t("system.created.title") : t("system.create.title") }), loadError ? (0, import_jsx_runtime.jsx)(ErrorAlert, { error: loadError }) : !grantable ? (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-96 w-full" }) : created ? (0, import_jsx_runtime.jsxs)("section", { className: "grid min-w-0 gap-4 rounded-xl border bg-card p-4 text-card-foreground sm:p-6", children: [(0, import_jsx_runtime.jsx)(KeySecret, { secret: created.secret, details: [
    { label: t("created.name"), value: created.key.name },
    {
      label: t("created.identity"),
      value: t("system.created.identity")
    }
  ] }), (0, import_jsx_runtime.jsx)("div", { className: "flex justify-end gap-2", children: (0, import_jsx_runtime.jsx)(Button, { type: "button", onClick: () => {
    outlet == null ? void 0 : outlet.reload();
    void navigate(`../${encodeURIComponent(created.key.identityId)}`, {
      relative: "path"
    });
  }, children: t("created.done") }) })] }) : (0, import_jsx_runtime.jsx)(CreateForm, { grantable, onCreated: setCreated, onCancel: back })] });
}
function CreateForm({ grantable, onCreated, onCancel }) {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const admin = useApiKeysAdminApi();
  const client = useApiClient();
  const { session } = useAuthentication();
  const [name, setName] = (0, import_react.useState)("");
  const [description, setDescription] = (0, import_react.useState)("");
  const [ownerId, setOwnerId] = (0, import_react.useState)(session == null ? void 0 : session.user.id);
  const [expiry, setExpiry] = (0, import_react.useState)(365);
  const [grants, setGrants] = (0, import_react.useState)([]);
  const [objects, setObjects] = (0, import_react.useState)({});
  const [error, setError] = (0, import_react.useState)();
  const [submitting, setSubmitting] = (0, import_react.useState)(false);
  const sources = new Set(grantable.objectSources);
  const granted = new Set(grants.map((grant) => grant.resource.id));
  const searchUsers = (0, import_react.useCallback)(async (query) => {
    const answer = await client.request({
      path: "users",
      query: { ...query ? { q: query } : {}, pageSize: "10" }
    });
    return answer.data.map((user) => ({
      id: user.id,
      title: user.name,
      ...user.email ? { description: user.email } : {}
    }));
  }, [client]);
  const submit = async () => {
    setError(void 0);
    if (!name.trim()) {
      setError(t("create.errors.INVALID_NAME"));
      return;
    }
    const picked = Object.fromEntries(Object.entries(objects).filter(([business]) => granted.has(business)));
    setSubmitting(true);
    try {
      onCreated(await admin.createSystemKey({
        name: name.trim(),
        description: description.trim() || null,
        ownerId: ownerId ?? null,
        expiresInDays: expiry === NEVER ? null : expiry,
        permissions: {
          grants,
          ...Object.keys(picked).length ? { objects: picked } : {}
        }
      }));
    } catch (failure) {
      const reason = failure instanceof ApiClientError ? failure.reason : void 0;
      setError(reason ? t(`create.errors.${reason}`, { defaultValue: t("create.failed") }) : t("create.failed"));
    } finally {
      setSubmitting(false);
    }
  };
  return (0, import_jsx_runtime.jsxs)("form", { noValidate: true, className: "relative grid min-w-0 gap-6 rounded-xl border bg-card p-4 text-card-foreground sm:p-6", onSubmit: (event) => {
    event.preventDefault();
    void submit();
  }, children: [(0, import_jsx_runtime.jsx)(Row, { label: t("create.name"), htmlFor: "system-key-name", children: (0, import_jsx_runtime.jsx)(Input, { id: "system-key-name", value: name, maxLength: 100, placeholder: t("system.create.namePlaceholder"), className: "max-w-md", onChange: (event) => setName(event.target.value) }) }), (0, import_jsx_runtime.jsx)(Row, { label: t("create.description"), htmlFor: "system-key-description", children: (0, import_jsx_runtime.jsx)(Textarea, { id: "system-key-description", value: description, maxLength: 500, rows: 2, placeholder: t("system.create.descriptionPlaceholder"), className: "max-w-md", onChange: (event) => setDescription(event.target.value) }) }), (0, import_jsx_runtime.jsx)(Row, { label: t("system.create.owner"), children: (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-1.5", children: [(0, import_jsx_runtime.jsx)(KeyOptionPicker, { value: ownerId ?? "", onChange: setOwnerId, search: searchUsers, label: t("system.create.owner") }), (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-muted-foreground", children: t("system.create.ownerHint") })] }) }), (0, import_jsx_runtime.jsx)(Row, { label: t("create.expiry"), children: (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-1.5", children: [(0, import_jsx_runtime.jsx)("div", { role: "radiogroup", "aria-label": t("create.expiry"), className: "inline-flex w-fit flex-wrap overflow-hidden rounded-lg border", children: [...EXPIRY_DAYS, NEVER].map((choice) => {
    const checked = expiry === choice;
    return (0, import_jsx_runtime.jsx)("button", { type: "button", role: "radio", "aria-checked": checked, onClick: () => setExpiry(choice), className: `border-l px-3 py-1.5 text-sm first:border-l-0 ${checked ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`, children: choice === NEVER ? t("create.never") : t("create.days", { count: choice }) }, choice);
  }) }), (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-muted-foreground", children: t("system.create.expiryHint") })] }) }), (0, import_jsx_runtime.jsxs)("div", { className: "grid min-w-0 gap-2", children: [(0, import_jsx_runtime.jsx)(PermissionTable, { value: grants, onChange: setGrants, ceiling: grantable, systemKey: true, scopeRecords: (props) => (0, import_jsx_runtime.jsx)(ScopeRecordPicker, { ...props }), objectExtra: (resource) => sources.has(resource.id) && granted.has(resource.id) ? (0, import_jsx_runtime.jsx)(RecordPicker, { business: resource.id, value: objects[resource.id], onChange: (next) => setObjects((current) => {
    const { [resource.id]: _removed, ...rest } = current;
    return next === void 0 ? rest : { ...rest, [resource.id]: next };
  }) }) : void 0 }), (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-muted-foreground", children: t("system.create.dataRules") })] }), error ? (0, import_jsx_runtime.jsx)("p", { role: "alert", className: "text-sm text-destructive", children: error }) : null, (0, import_jsx_runtime.jsx)(KeyCreateActions, { submitting, onCancel })] });
}
function Row({ label, htmlFor, children }) {
  return (0, import_jsx_runtime.jsxs)("div", { className: "grid min-w-0 gap-1.5 md:grid-cols-[8rem_1fr] md:gap-4", children: [htmlFor ? (0, import_jsx_runtime.jsx)(Label, { htmlFor, className: "md:pt-2", children: label }) : (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium md:pt-2", children: label }), (0, import_jsx_runtime.jsx)("div", { className: "min-w-0", children })] });
}
export {
  SystemKeyCreatePage as default
};
//# sourceMappingURL=system-key-create-UDWT6AAU.js.map
