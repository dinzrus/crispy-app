import {
  KeyCreateActions
} from "./chunk-6QSXM7AP.js";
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
import "./chunk-VRMMXDL4.js";
import {
  Input
} from "./chunk-CPZ2IEIR.js";
import {
  Alert,
  AlertDescription,
  ConfirmDialog,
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
import {
  index_parts_exports
} from "./chunk-QHUJBAPK.js";
import "./chunk-IBOS5OVG.js";
import "./chunk-NLW2K27X.js";
import "./chunk-EPOBIX4Z.js";
import "./chunk-J3RXX2DV.js";
import "./chunk-2JZKZ3K3.js";
import "./chunk-2BD7M7UY.js";
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-JPU6OTG4.js";
import "./chunk-2Y4YY6PP.js";
import "./chunk-NODYUJX3.js";
import "./chunk-3QVSVXQE.js";
import "./chunk-OF6TMT5X.js";
import "./chunk-4TROLXU5.js";
import "./chunk-6Q4QJ4QW.js";
import "./chunk-J5M4I3KQ.js";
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
import {
  useAuthentication
} from "./chunk-BHHZZKQF.js";
import "./chunk-2P42ZE4E.js";
import "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import "./chunk-XUQURBZE.js";
import "./chunk-KBOLBU3X.js";
import {
  Check,
  ChevronDown,
  ChevronUp,
  TriangleAlert
} from "./chunk-LTCDQ2QN.js";
import {
  ApiClientError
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

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/pages/personal-key-create.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/ui/select.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var Select = index_parts_exports.Root;
function SelectGroup({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Group, { "data-slot": "select-group", className: cn("scroll-my-1 p-1", className), ...props });
}
function SelectValue({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Value, { "data-slot": "select-value", className: cn("flex flex-1 text-left", className), ...props });
}
function SelectTrigger({ className, size = "default", children, ...props }) {
  return (0, import_jsx_runtime.jsxs)(index_parts_exports.Trigger, { "data-slot": "select-trigger", "data-size": size, className: cn("flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: [children, (0, import_jsx_runtime.jsx)(index_parts_exports.Icon, { render: (0, import_jsx_runtime.jsx)(ChevronDown, { className: "pointer-events-none size-4 text-muted-foreground" }) })] });
}
function SelectContent({ className, children, side = "bottom", sideOffset = 4, align = "center", alignOffset = 0, alignItemWithTrigger = true, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Portal, { children: (0, import_jsx_runtime.jsx)(index_parts_exports.Positioner, { side, sideOffset, align, alignOffset, alignItemWithTrigger, className: "isolate z-50", children: (0, import_jsx_runtime.jsxs)(index_parts_exports.Popup, { "data-slot": "select-content", "data-align-trigger": alignItemWithTrigger, className: cn("relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props, children: [(0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}), (0, import_jsx_runtime.jsx)(index_parts_exports.List, { children }), (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {})] }) }) });
}
function SelectItem({ className, children, ...props }) {
  return (0, import_jsx_runtime.jsxs)(index_parts_exports.Item, { "data-slot": "select-item", className: cn("relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", className), ...props, children: [(0, import_jsx_runtime.jsx)(index_parts_exports.ItemText, { className: "flex flex-1 shrink-0 gap-2 whitespace-nowrap", children }), (0, import_jsx_runtime.jsx)(index_parts_exports.ItemIndicator, { render: (0, import_jsx_runtime.jsx)("span", { className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center" }), children: (0, import_jsx_runtime.jsx)(Check, { className: "pointer-events-none" }) })] });
}
function SelectScrollUpButton({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.ScrollUpArrow, { "data-slot": "select-scroll-up-button", className: cn("top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: (0, import_jsx_runtime.jsx)(ChevronUp, {}) });
}
function SelectScrollDownButton({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.ScrollDownArrow, { "data-slot": "select-scroll-down-button", className: cn("bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: (0, import_jsx_runtime.jsx)(ChevronDown, {}) });
}

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/pages/personal-key-create.js
var EXPIRY_DAYS = [30, 90, 180, 365];
var NEVER = "never";
function everything(grantable, risky = /* @__PURE__ */ new Set()) {
  return grantable.grants.flatMap((grant) => {
    const key = `${grant.resource.type}:${grant.resource.id}`;
    const actions = grant.actions.filter((action) => action.humanOnly === null && action.risk !== "high" && !risky.has(`${key}/${action.action}`)).map((action) => action.policy ? { action: action.action, policy: action.policy } : { action: action.action });
    return actions.length ? [{ resource: grant.resource, actions }] : [];
  });
}
function PersonalKeyCreatePage() {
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
  const close = () => {
    outlet == null ? void 0 : outlet.reload();
    void navigate("..", { relative: "path" });
  };
  return (0, import_jsx_runtime2.jsxs)(PageContainer, { children: [(0, import_jsx_runtime2.jsx)(PageHeader, { title: created ? t("created.title") : t("create.title") }), loadError ? (0, import_jsx_runtime2.jsx)(ErrorAlert, { error: loadError }) : !grantable ? (0, import_jsx_runtime2.jsx)(Skeleton, { className: "h-96 w-full" }) : !grantable.mayCreate && !created ? (0, import_jsx_runtime2.jsx)(Alert, { variant: "destructive", children: (0, import_jsx_runtime2.jsx)(AlertDescription, { children: t("create.errors.API_KEY_CREATION_FORBIDDEN") }) }) : created ? (0, import_jsx_runtime2.jsx)(CreatedKey, { created, onDone: close }) : (0, import_jsx_runtime2.jsx)(CreateForm, { grantable, onCreated: setCreated, onCancel: () => void navigate("..", { relative: "path" }) })] });
}
function CreatedKey({ created, onDone }) {
  const { t, i18n } = useTranslation(API_KEYS_NAMESPACE);
  const { session } = useAuthentication();
  const expires = created.key.expiresAt;
  return (0, import_jsx_runtime2.jsxs)("section", { className: "grid min-w-0 gap-4 rounded-xl border bg-card p-4 text-card-foreground sm:p-6", children: [(0, import_jsx_runtime2.jsx)(KeySecret, { secret: created.secret, details: [
    { label: t("created.name"), value: created.key.name },
    {
      label: t("created.identity"),
      value: t("created.you", { name: (session == null ? void 0 : session.user.name) ?? "" })
    },
    {
      label: t("created.expires"),
      value: expires ? new Intl.DateTimeFormat(i18n.language, {
        dateStyle: "medium"
      }).format(new Date(expires)) : t("common.never")
    }
  ] }), (0, import_jsx_runtime2.jsx)("div", { className: "flex justify-end", children: (0, import_jsx_runtime2.jsx)(Button, { type: "button", onClick: onDone, children: t("created.done") }) })] });
}
function CreateForm({ grantable, onCreated, onCancel }) {
  const { t, i18n } = useTranslation(API_KEYS_NAMESPACE);
  const api = useApiKeysApi();
  const text = (value) => typeof value === "string" ? value : t(value.key, {
    ns: value.ns,
    defaultValue: value.key
  });
  const max = grantable.maxScopedKeyDays;
  const [name, setName] = (0, import_react.useState)("");
  const [description, setDescription] = (0, import_react.useState)("");
  const [mode, setMode] = (0, import_react.useState)("custom");
  const [expiry, setExpiry] = (0, import_react.useState)(grantable.defaultExpiresInDays);
  const [grants, setGrants] = (0, import_react.useState)(() => everything(grantable));
  const [objects, setObjects] = (0, import_react.useState)({});
  const [template, setTemplate] = (0, import_react.useState)("");
  const [risky, setRisky] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
  const [touched, setTouched] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)();
  const [submitting, setSubmitting] = (0, import_react.useState)(false);
  const scoped = mode === "custom";
  const choices = EXPIRY_DAYS.filter((days) => max === null || days <= max);
  const neverAllowed = !scoped || max === null;
  const shownExpiry = expiry === NEVER ? neverAllowed ? NEVER : grantable.defaultExpiresInDays : expiry;
  const sources = (0, import_react.useMemo)(() => new Set(grantable.objectSources), [grantable.objectSources]);
  const granted = new Set(grants.map((grant) => grant.resource.id));
  const readOnlyTemplate = grantable.templates.find((entry) => entry.id === "read-only");
  const riskyIn = (id) => {
    const found = grantable.templates.find((entry) => entry.id === id);
    if (!found)
      return [];
    return found.permissions.grants.flatMap((grant) => {
      const key = `${grant.resource.type}:${grant.resource.id}`;
      const offered = grantable.grants.find((entry) => entry.resource.type === grant.resource.type && entry.resource.id === grant.resource.id);
      return grant.actions.filter(({ action }) => risky.has(`${key}/${action}`) || (offered == null ? void 0 : offered.actions.some((entry) => entry.action === action && entry.risk === "high"))).map(({ action }) => {
        var _a;
        const title = (_a = offered == null ? void 0 : offered.actions.find((entry) => entry.action === action)) == null ? void 0 : _a.title;
        return title ? text(title) : action;
      });
    });
  };
  const [confirming, setConfirming] = (0, import_react.useState)();
  const chooseTemplate = (id) => {
    const actions = riskyIn(id);
    if (actions.length)
      setConfirming({ id, actions });
    else
      applyTemplate(id);
  };
  const applyTemplate = (id) => {
    const found = grantable.templates.find((entry) => entry.id === id);
    if (!found)
      return;
    setTemplate(id);
    setTouched(true);
    setGrants(found.permissions.grants);
    setObjects(found.permissions.objects ?? {});
    if (found.expiresInDays !== null)
      setExpiry(max === null ? found.expiresInDays : Math.min(found.expiresInDays, max));
  };
  const submit = async () => {
    setError(void 0);
    if (!name.trim()) {
      setError(t("create.errors.INVALID_NAME"));
      return;
    }
    let permissions = null;
    if (scoped) {
      if (!grants.length) {
        setError(t("create.nothingSelected"));
        return;
      }
      const picked = Object.fromEntries(Object.entries(objects).filter(([business]) => granted.has(business)));
      const missing = Object.entries(picked).find(([, ids]) => !ids.length);
      if (missing) {
        setError(t("create.pickRequired", { name: missing[0] }));
        return;
      }
      permissions = {
        grants,
        ...Object.keys(picked).length ? { objects: picked } : {}
      };
    }
    setSubmitting(true);
    try {
      onCreated(await api.create({
        name: name.trim(),
        description: description.trim() || null,
        expiresInDays: shownExpiry === NEVER ? null : shownExpiry,
        permissions
      }));
    } catch (failure) {
      const reason = failure instanceof ApiClientError ? failure.reason : void 0;
      setError(reason ? t(`create.errors.${reason}`, { defaultValue: t("create.failed") }) : t("create.failed"));
    } finally {
      setSubmitting(false);
    }
  };
  const quick = (0, import_jsx_runtime2.jsxs)("div", { className: "flex min-w-0 flex-wrap items-center gap-2", children: [(0, import_jsx_runtime2.jsxs)(Select, { items: grantable.templates.map((entry) => ({
    value: entry.id,
    label: text(entry.title)
  })), value: template || null, onValueChange: (next) => {
    if (next)
      chooseTemplate(next);
  }, children: [(0, import_jsx_runtime2.jsx)(SelectTrigger, { size: "sm", "aria-label": t("create.template"), className: "min-w-48", children: (0, import_jsx_runtime2.jsx)(SelectValue, { placeholder: t("create.template") }) }), (0, import_jsx_runtime2.jsx)(SelectContent, { children: (0, import_jsx_runtime2.jsx)(SelectGroup, { children: grantable.templates.map((entry) => (0, import_jsx_runtime2.jsx)(SelectItem, { value: entry.id, children: text(entry.title) }, entry.id)) }) })] }), (0, import_jsx_runtime2.jsx)("span", { className: "ml-auto text-xs text-muted-foreground", children: t("create.quick") }), (0, import_jsx_runtime2.jsx)(Button, { type: "button", size: "sm", variant: "outline", onClick: () => {
    setTemplate("");
    setTouched(true);
    setGrants(everything(grantable, risky));
    setObjects({});
  }, children: t("create.everything") }), readOnlyTemplate ? (0, import_jsx_runtime2.jsx)(Button, { type: "button", size: "sm", variant: "outline", onClick: () => chooseTemplate(readOnlyTemplate.id), children: t("create.readOnly") }) : null, (0, import_jsx_runtime2.jsx)(Button, { type: "button", size: "sm", variant: "outline", onClick: () => {
    setTemplate("");
    setTouched(true);
    setGrants([]);
    setObjects({});
  }, children: t("create.clear") })] });
  return (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsx)(ConfirmDialog, { open: confirming !== void 0, title: t("create.riskyTemplateTitle"), description: t("create.riskyTemplate", {
    actions: new Intl.ListFormat(i18n.language, {
      type: "conjunction"
    }).format((confirming == null ? void 0 : confirming.actions) ?? [])
  }), action: t("create.riskyTemplateApply"), destructive: true, onCancel: () => setConfirming(void 0), onConfirm: () => {
    if (confirming)
      applyTemplate(confirming.id);
    setConfirming(void 0);
    return Promise.resolve();
  } }), (0, import_jsx_runtime2.jsxs)("form", { noValidate: true, className: "relative grid min-w-0 gap-6 rounded-xl border bg-card p-4 text-card-foreground sm:p-6", onSubmit: (event) => {
    event.preventDefault();
    void submit();
  }, children: [(0, import_jsx_runtime2.jsx)(Field, { label: t("create.name"), htmlFor: "api-key-name", children: (0, import_jsx_runtime2.jsx)(Input, { id: "api-key-name", value: name, maxLength: 100, placeholder: t("create.namePlaceholder"), className: "max-w-md", onChange: (event) => setName(event.target.value) }) }), (0, import_jsx_runtime2.jsx)(Field, { label: t("create.description"), htmlFor: "api-key-description", children: (0, import_jsx_runtime2.jsx)(Textarea, { id: "api-key-description", value: description, maxLength: 500, rows: 2, placeholder: t("create.descriptionPlaceholder"), className: "max-w-md", onChange: (event) => setDescription(event.target.value) }) }), (0, import_jsx_runtime2.jsx)(Field, { label: t("create.scope"), children: (0, import_jsx_runtime2.jsxs)("div", { role: "radiogroup", "aria-label": t("create.scope"), className: "grid max-w-2xl gap-2", children: [(0, import_jsx_runtime2.jsx)(Choice, { checked: mode === "custom", title: t("create.custom"), hint: t("create.customHint"), onSelect: () => setMode("custom") }), (0, import_jsx_runtime2.jsx)(Choice, { checked: mode === "sameAsMe", disabled: !grantable.allowSameAsMe, title: t("create.sameAsMe"), hint: grantable.allowSameAsMe ? t("create.sameAsMeHint") : t("create.sameAsMeOff"), onSelect: () => setMode("sameAsMe") })] }) }), (0, import_jsx_runtime2.jsx)(Field, { label: t("create.expiry"), children: (0, import_jsx_runtime2.jsxs)("div", { className: "grid gap-1.5", children: [(0, import_jsx_runtime2.jsx)("div", { role: "radiogroup", "aria-label": t("create.expiry"), className: "inline-flex w-fit flex-wrap overflow-hidden rounded-lg border", children: [...choices, NEVER].map((choice) => {
    const disabled = choice === NEVER && !neverAllowed;
    const checked = shownExpiry === choice;
    return (0, import_jsx_runtime2.jsx)("button", { type: "button", role: "radio", "aria-checked": checked, disabled, onClick: () => setExpiry(choice), className: `border-l px-3 py-1.5 text-sm first:border-l-0 disabled:cursor-not-allowed disabled:opacity-40 ${checked ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`, children: choice === NEVER ? t("create.never") : t("create.days", { count: choice }) }, choice);
  }) }), (0, import_jsx_runtime2.jsx)("p", { className: "text-xs text-muted-foreground", children: scoped && max !== null ? t("create.maxDays", { count: max }) : t("create.neverDiscouraged") })] }) }), scoped ? (0, import_jsx_runtime2.jsxs)("div", { className: "grid min-w-0 gap-2", children: [(0, import_jsx_runtime2.jsx)("span", { className: "text-sm font-medium", children: t("detail.what") }), (0, import_jsx_runtime2.jsx)(PermissionTable, { value: grants, onChange: (next) => {
    setTemplate("");
    setTouched(true);
    setGrants(next);
  }, onRisky: (actions) => {
    const next = new Set(actions.map((entry) => `${entry.resource.type}:${entry.resource.id}/${entry.action}`));
    setRisky(next);
    if (!touched)
      setGrants(everything(grantable, next));
  }, ceiling: grantable, header: quick, objectExtra: (resource) => sources.has(resource.id) && granted.has(resource.id) ? (0, import_jsx_runtime2.jsx)(RecordPicker, { business: resource.id, value: objects[resource.id], onChange: (next) => setObjects((current) => {
    const { [resource.id]: _removed, ...rest } = current;
    return next === void 0 ? rest : { ...rest, [resource.id]: next };
  }) }) : void 0 }), (0, import_jsx_runtime2.jsx)("p", { className: "text-xs text-muted-foreground", children: t("create.dataRules") })] }) : (0, import_jsx_runtime2.jsxs)(Alert, { variant: "destructive", children: [(0, import_jsx_runtime2.jsx)(TriangleAlert, { "aria-hidden": true }), (0, import_jsx_runtime2.jsx)(AlertDescription, { children: t("create.sameAsMeWarning") })] }), error ? (0, import_jsx_runtime2.jsx)("p", { role: "alert", className: "text-sm text-destructive", children: error }) : null, (0, import_jsx_runtime2.jsx)(KeyCreateActions, { submitting, onCancel })] })] });
}
function Field({ label, htmlFor, children }) {
  return (0, import_jsx_runtime2.jsxs)("div", { className: "grid min-w-0 gap-1.5 md:grid-cols-[8rem_1fr] md:gap-4", children: [htmlFor ? (0, import_jsx_runtime2.jsx)(Label, { htmlFor, className: "md:pt-2", children: label }) : (0, import_jsx_runtime2.jsx)("span", { className: "text-sm font-medium md:pt-2", children: label }), (0, import_jsx_runtime2.jsx)("div", { className: "min-w-0", children })] });
}
function Choice({ checked, disabled = false, title, hint, onSelect }) {
  return (0, import_jsx_runtime2.jsxs)("button", { type: "button", role: "radio", "aria-checked": checked, disabled, onClick: onSelect, className: `flex min-w-0 items-start gap-3 rounded-lg border p-3 text-left disabled:cursor-not-allowed disabled:opacity-60 ${checked ? "border-primary bg-primary/5" : "hover:bg-muted/50"}`, children: [(0, import_jsx_runtime2.jsx)("span", { "aria-hidden": true, className: `mt-0.5 size-4 shrink-0 rounded-full border ${checked ? "border-4 border-primary" : ""}` }), (0, import_jsx_runtime2.jsxs)("span", { className: "grid min-w-0 gap-0.5", children: [(0, import_jsx_runtime2.jsx)("span", { className: "text-sm font-medium", children: title }), (0, import_jsx_runtime2.jsx)("span", { className: "text-xs text-muted-foreground", children: hint })] })] });
}
export {
  PersonalKeyCreatePage as default
};
//# sourceMappingURL=personal-key-create-PYHB2C4N.js.map
