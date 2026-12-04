import {
  Checkbox
} from "./chunk-LIZEN3LH.js";
import {
  useApiKeysAdminApi
} from "./chunk-4EI6UKVG.js";
import {
  Alert,
  AlertDescription,
  ErrorAlert,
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
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-JPU6OTG4.js";
import "./chunk-NODYUJX3.js";
import "./chunk-AA7ZCIPW.js";
import "./chunk-ZEFR6O4P.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-46SCIE4L.js";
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
  Link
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

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/pages/key-rules.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var API_KEYS = { type: "settings", id: "apiKeys" };
var MAX_CHOICES = [30, 90, 180, 365];
var DEFAULT_CHOICES = [7, 30, 90, 180, 365];
var IDLE_CHOICES = [30, 60, 90, 180];
function KeyRulesPage() {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const admin = useApiKeysAdminApi();
  const toaster = useToaster();
  const { can: mayManage } = useCan({ resource: API_KEYS, action: "manage" });
  const [rules, setRules] = (0, import_react.useState)();
  const [draft, setDraft] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  const [saving, setSaving] = (0, import_react.useState)(false);
  const [revision, setRevision] = (0, import_react.useState)(0);
  const reload = (0, import_react.useCallback)(() => {
    setError(void 0);
    setRevision((value) => value + 1);
  }, []);
  (0, import_react.useEffect)(() => {
    let active = true;
    admin.rules().then((found) => {
      if (!active)
        return;
      setRules(found);
      setDraft({
        allowSameAsMe: found.allowSameAsMe,
        personalMaxDays: found.personalMaxDays,
        personalDefaultDays: found.personalDefaultDays,
        idleDisableDays: found.idleDisableDays
      });
    }, (failure) => {
      if (active)
        setError(failure);
    });
    return () => {
      active = false;
    };
  }, [admin, revision]);
  const dirty = rules !== void 0 && draft !== void 0 && (draft.allowSameAsMe !== rules.allowSameAsMe || draft.personalMaxDays !== rules.personalMaxDays || draft.personalDefaultDays !== rules.personalDefaultDays || draft.idleDisableDays !== rules.idleDisableDays);
  const save = async () => {
    if (!draft)
      return;
    setSaving(true);
    try {
      const saved = await admin.saveRules(draft);
      setRules(saved);
      toaster.show({ type: "success", title: t("rules.saved") });
    } catch {
      toaster.show({ type: "error", title: t("rules.failed") });
    } finally {
      setSaving(false);
    }
  };
  const update = (patch) => setDraft((current) => {
    if (!current)
      return current;
    const next = { ...current, ...patch };
    if (next.personalMaxDays !== null && next.personalDefaultDays > next.personalMaxDays)
      return { ...next, personalDefaultDays: next.personalMaxDays };
    return next;
  });
  const readOnly = !mayManage;
  return (0, import_jsx_runtime.jsxs)(PageContainer, { children: [(0, import_jsx_runtime.jsx)(PageHeader, { title: t("system.keyRules") }), error ? (0, import_jsx_runtime.jsx)(ErrorAlert, { error, onRetry: reload }) : !draft ? (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-80 w-full" }) : (0, import_jsx_runtime.jsxs)("section", { className: "grid min-w-0 gap-5 rounded-xl border bg-card p-4 text-card-foreground sm:p-6", children: [(0, import_jsx_runtime.jsxs)(Alert, { children: [(0, import_jsx_runtime.jsx)(Info, { "aria-hidden": true }), (0, import_jsx_runtime.jsxs)(AlertDescription, { children: [t("rules.newKeysOnly"), " ", (0, import_jsx_runtime.jsx)(Link, { to: "/settings/roles", className: "underline", children: t("rules.whoMay") })] })] }), (0, import_jsx_runtime.jsx)(Rule, { title: t("rules.sameAsMe.title"), description: t("rules.sameAsMe.description"), children: (0, import_jsx_runtime.jsxs)("label", { className: "inline-flex items-center gap-2 text-sm", children: [(0, import_jsx_runtime.jsx)(Checkbox, { checked: draft.allowSameAsMe, disabled: readOnly, onCheckedChange: (checked) => update({ allowSameAsMe: checked }) }), t("rules.sameAsMe.allow")] }) }), (0, import_jsx_runtime.jsx)(Rule, { title: t("rules.maxDays.title"), description: t("rules.maxDays.description"), children: (0, import_jsx_runtime.jsx)(Choices, { label: t("rules.maxDays.title"), value: draft.personalMaxDays, choices: [...MAX_CHOICES, null], disabled: readOnly, format: (value) => value === null ? t("rules.noLimit") : t("create.days", { count: value }), onChange: (value) => update({ personalMaxDays: value }) }) }), (0, import_jsx_runtime.jsx)(Rule, { title: t("rules.defaultDays.title"), description: t("rules.defaultDays.description"), children: (0, import_jsx_runtime.jsx)(Choices, { label: t("rules.defaultDays.title"), value: draft.personalDefaultDays, choices: DEFAULT_CHOICES.filter((value) => draft.personalMaxDays === null || value <= draft.personalMaxDays), disabled: readOnly, format: (value) => t("create.days", { count: value }), onChange: (value) => update({ personalDefaultDays: value }) }) }), (0, import_jsx_runtime.jsx)(Rule, { title: t("rules.idle.title"), description: t("rules.idle.description"), children: (0, import_jsx_runtime.jsx)(Choices, { label: t("rules.idle.title"), value: draft.idleDisableDays, choices: [null, ...IDLE_CHOICES], disabled: readOnly, format: (value) => value === null ? t("rules.idle.off") : t("create.days", { count: value }), onChange: (value) => update({ idleDisableDays: value }) }) }), mayManage ? (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap justify-end gap-2 border-t pt-4", children: [dirty && rules ? (0, import_jsx_runtime.jsx)(Button, { type: "button", variant: "outline", onClick: () => setDraft({
    allowSameAsMe: rules.allowSameAsMe,
    personalMaxDays: rules.personalMaxDays,
    personalDefaultDays: rules.personalDefaultDays,
    idleDisableDays: rules.idleDisableDays
  }), children: t("system.detail.discard") }) : null, (0, import_jsx_runtime.jsx)(Button, { type: "button", disabled: !dirty || saving, onClick: () => void save(), children: t("system.detail.save") })] }) : (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-muted-foreground", children: t("rules.readOnly") })] })] });
}
function Rule({ title, description, children }) {
  return (0, import_jsx_runtime.jsxs)("div", { className: "grid min-w-0 gap-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-6", children: [(0, import_jsx_runtime.jsxs)("div", { className: "grid gap-1", children: [(0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium", children: title }), (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted-foreground", children: description })] }), (0, import_jsx_runtime.jsx)("div", { className: "min-w-0", children })] });
}
function Choices({ label, value, choices, disabled, format, onChange }) {
  return (0, import_jsx_runtime.jsx)("div", { role: "radiogroup", "aria-label": label, className: "inline-flex w-fit max-w-full flex-wrap overflow-hidden rounded-lg border", children: choices.map((choice) => {
    const checked = choice === value;
    return (0, import_jsx_runtime.jsx)("button", { type: "button", role: "radio", "aria-checked": checked, disabled, onClick: () => onChange(choice), className: `border-l px-3 py-1.5 text-sm first:border-l-0 disabled:cursor-not-allowed ${checked ? "bg-primary text-primary-foreground" : "hover:bg-muted disabled:hover:bg-transparent"}`, children: format(choice) }, String(choice));
  }) });
}
export {
  KeyRulesPage as default
};
//# sourceMappingURL=key-rules-THZ4P7ED.js.map
