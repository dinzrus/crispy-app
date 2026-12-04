import {
  Badge,
  Button,
  DELIVERY_OUTCOMES,
  LoadState,
  StatusBadge,
  failureMessage,
  formatTime,
  requestFailure,
  useCanManageNotifications,
  useLoaded,
  useNotificationChannelTypes,
  useNotificationText,
  useSettingsApi
} from "./chunk-OFLV7RCG.js";
import {
  index_parts_exports
} from "./chunk-4ECSGUJR.js";
import {
  index_parts_exports as index_parts_exports3
} from "./chunk-QHUJBAPK.js";
import {
  index_parts_exports as index_parts_exports2
} from "./chunk-2X2NIWCL.js";
import {
  Input
} from "./chunk-2BD7M7UY.js";
import {
  index_parts_exports as index_parts_exports4
} from "./chunk-77MR5EQN.js";
import {
  cva
} from "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Search,
  TriangleAlert,
  X
} from "./chunk-LTCDQ2QN.js";
import {
  ApiClientError,
  copyText,
  useApiClient
} from "./chunk-6C2YBHAY.js";
import {
  useSearchParams
} from "./chunk-62XVRVAV.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/settings/notification-settings-page.js
var import_jsx_runtime12 = __toESM(require_jsx_runtime(), 1);
var import_react4 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/components/templates.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/components/ui/input.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Input2({ className, type, ...props }) {
  return (0, import_jsx_runtime.jsx)(Input, { type, "data-slot": "input", className: cn("h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/components/ui/select.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var Select = index_parts_exports3.Root;
function SelectValue({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports3.Value, { "data-slot": "select-value", className: cn("flex flex-1 text-left", className), ...props });
}
function SelectTrigger({ className, size = "default", children, ...props }) {
  return (0, import_jsx_runtime2.jsxs)(index_parts_exports3.Trigger, { "data-slot": "select-trigger", "data-size": size, className: cn("flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: [children, (0, import_jsx_runtime2.jsx)(index_parts_exports3.Icon, { render: (0, import_jsx_runtime2.jsx)(ChevronDown, { className: "pointer-events-none size-4 text-muted-foreground" }) })] });
}
function SelectContent({ className, children, side = "bottom", sideOffset = 4, align = "center", alignOffset = 0, alignItemWithTrigger = true, ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports3.Portal, { children: (0, import_jsx_runtime2.jsx)(index_parts_exports3.Positioner, { side, sideOffset, align, alignOffset, alignItemWithTrigger, className: "isolate z-50", children: (0, import_jsx_runtime2.jsxs)(index_parts_exports3.Popup, { "data-slot": "select-content", "data-align-trigger": alignItemWithTrigger, className: cn("relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props, children: [(0, import_jsx_runtime2.jsx)(SelectScrollUpButton, {}), (0, import_jsx_runtime2.jsx)(index_parts_exports3.List, { children }), (0, import_jsx_runtime2.jsx)(SelectScrollDownButton, {})] }) }) });
}
function SelectItem({ className, children, ...props }) {
  return (0, import_jsx_runtime2.jsxs)(index_parts_exports3.Item, { "data-slot": "select-item", className: cn("relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", className), ...props, children: [(0, import_jsx_runtime2.jsx)(index_parts_exports3.ItemText, { className: "flex flex-1 shrink-0 gap-2 whitespace-nowrap", children }), (0, import_jsx_runtime2.jsx)(index_parts_exports3.ItemIndicator, { render: (0, import_jsx_runtime2.jsx)("span", { className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center" }), children: (0, import_jsx_runtime2.jsx)(Check, { className: "pointer-events-none" }) })] });
}
function SelectScrollUpButton({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports3.ScrollUpArrow, { "data-slot": "select-scroll-up-button", className: cn("top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: (0, import_jsx_runtime2.jsx)(ChevronUp, {}) });
}
function SelectScrollDownButton({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports3.ScrollDownArrow, { "data-slot": "select-scroll-down-button", className: cn("bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: (0, import_jsx_runtime2.jsx)(ChevronDown, {}) });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/components/ui/sheet.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
function Sheet({ ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports2.Root, { "data-slot": "sheet", ...props });
}
function SheetPortal({ ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports2.Portal, { "data-slot": "sheet-portal", ...props });
}
function SheetOverlay({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports2.Backdrop, { "data-slot": "sheet-overlay", className: cn("fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs", className), ...props });
}
function SheetContent({ className, children, side = "right", showCloseButton = true, ...props }) {
  return (0, import_jsx_runtime3.jsxs)(SheetPortal, { children: [(0, import_jsx_runtime3.jsx)(SheetOverlay, {}), (0, import_jsx_runtime3.jsxs)(index_parts_exports2.Popup, { "data-slot": "sheet-content", "data-side": side, className: cn("fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm", className), ...props, children: [children, showCloseButton && (0, import_jsx_runtime3.jsxs)(index_parts_exports2.Close, { "data-slot": "sheet-close", render: (0, import_jsx_runtime3.jsx)(Button, { variant: "ghost", className: "absolute top-3 right-3", size: "icon-sm" }), children: [(0, import_jsx_runtime3.jsx)(X, {}), (0, import_jsx_runtime3.jsx)("span", { className: "sr-only", children: "Close" })] })] })] });
}
function SheetHeader({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)("div", { "data-slot": "sheet-header", className: cn("flex flex-col gap-0.5 p-4", className), ...props });
}
function SheetTitle({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports2.Title, { "data-slot": "sheet-title", className: cn("font-heading text-base font-medium text-foreground", className), ...props });
}
function SheetDescription({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports2.Description, { "data-slot": "sheet-description", className: cn("text-sm text-muted-foreground", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/template-language.js
function pickPreviewLocale(locales, interfaceLocale) {
  const wanted = interfaceLocale.toLowerCase();
  const base = wanted.split("-")[0];
  return locales.find((locale) => locale.toLowerCase() === wanted) ?? locales.find((locale) => locale.toLowerCase().split("-")[0] === base) ?? locales[0] ?? "en-US";
}
function languageName(code, displayLocale) {
  try {
    return new Intl.DisplayNames([displayLocale || "en-US"], {
      type: "language"
    }).of(code) ?? code;
  } catch {
    return code;
  }
}
function listLanguages(names, displayLocale) {
  try {
    return new Intl.ListFormat([displayLocale || "en-US"], {
      type: "conjunction"
    }).format(names);
  } catch {
    return names.join(", ");
  }
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/components/templates.js
var namespace = "@nocobase/app-plugin-notification";
function useTemplateText() {
  const { t, i18n } = useTranslation(namespace);
  const translate = t;
  const text = (value) => typeof value === "string" ? value : translate(value.key, {
    ns: value.ns,
    defaultValue: value.defaultValue
  });
  return { text, t: translate, language: i18n.language };
}
var channelTypeLabel = (type) => ({
  ns: namespace,
  key: `channelTypes.${type}`,
  defaultValue: type
});
var textKey = (value) => typeof value === "string" ? value : `${value.ns}:${value.key}`;
var channelTypeText = (text, channel) => channel.typeLabel ? text(channel.typeLabel) : channel.type;
var channelText = (text, channel) => channel.label ? text(channel.label) : channel.name;
function NotificationKinds({ selectedId, onSelect }) {
  var _a, _b;
  const api = useApiClient();
  const { t, text } = useTemplateText();
  const [items, setItems] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)(null);
  const [revision, setRevision] = (0, import_react.useState)(0);
  const [search, setSearch] = (0, import_react.useState)("");
  const [category, setCategory] = (0, import_react.useState)("all");
  const [channel, setChannel] = (0, import_react.useState)("all");
  (0, import_react.useEffect)(() => {
    let current = true;
    void api.request({
      path: "notifications/kinds"
    }).then(({ data }) => {
      if (current)
        setItems(data);
    }).catch((cause) => {
      if (current)
        setError(cause instanceof ApiClientError && cause.status === 403 ? "forbidden" : "failed");
    });
    return () => {
      current = false;
    };
  }, [api, revision]);
  const categories = (0, import_react.useMemo)(() => {
    const entries = /* @__PURE__ */ new Map();
    for (const item of items ?? [])
      entries.set(textKey(item.category), item.category);
    return [...entries];
  }, [items]);
  const channels = (0, import_react.useMemo)(() => {
    const entries = /* @__PURE__ */ new Map();
    for (const entry of (items == null ? void 0 : items.flatMap((item) => item.channels)) ?? [])
      if (!entries.has(entry.type))
        entries.set(entry.type, entry);
    for (const policy of (items == null ? void 0 : items.flatMap((item) => item.policies ?? [])) ?? [])
      if (!entries.has(policy.type))
        entries.set(policy.type, {
          name: policy.type,
          type: policy.type,
          typeLabel: channelTypeLabel(policy.type),
          configured: false,
          enabled: null
        });
    return [...entries];
  }, [items]);
  const query = search.trim().toLowerCase();
  const visible = items == null ? void 0 : items.filter((item) => {
    var _a2;
    return (category === "all" || textKey(item.category) === category) && (channel === "all" || item.channels.some((entry) => entry.type === channel) || Boolean((_a2 = item.policies) == null ? void 0 : _a2.some((policy) => policy.type === channel))) && [
      text(item.name),
      text(item.category),
      text(item.trigger),
      text(item.recipients),
      item.contributorLabel ? text(item.contributorLabel) : "",
      item.id
    ].join(" ").toLowerCase().includes(query);
  });
  const groups = categories.map(([key, label]) => ({
    key,
    label: text(label),
    items: (visible == null ? void 0 : visible.filter((item) => textKey(item.category) === key)) ?? []
  })).filter((group) => group.items.length);
  const categoryLabel = (_a = categories.find(([key]) => key === category)) == null ? void 0 : _a[1];
  const channelEntry = (_b = channels.find(([key]) => key === channel)) == null ? void 0 : _b[1];
  return (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-5 min-w-0", children: [(0, import_jsx_runtime4.jsx)("p", { className: "text-sm text-muted-foreground", children: t("templates.coverage") }), error ? (0, import_jsx_runtime4.jsxs)("div", { role: "alert", className: "rounded-lg border p-6 space-y-3", children: [(0, import_jsx_runtime4.jsx)("p", { children: t(`templates.${error}`) }), error !== "forbidden" ? (0, import_jsx_runtime4.jsx)(Button, { variant: "outline", onClick: () => {
    setError(null);
    setRevision((value) => value + 1);
  }, children: t("templates.retry") }) : null] }) : !items ? (0, import_jsx_runtime4.jsx)("p", { role: "status", children: t("templates.loading") }) : (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsxs)("div", { role: "toolbar", "aria-label": t("templates.filters"), className: "flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime4.jsxs)("div", { className: "relative w-full sm:w-64", children: [(0, import_jsx_runtime4.jsx)(Search, { "aria-hidden": true, className: "pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" }), (0, import_jsx_runtime4.jsx)(Input2, { type: "search", className: "pl-8", "aria-label": t("templates.search"), placeholder: t("templates.search"), value: search, onChange: (event) => setSearch(event.target.value) })] }), (0, import_jsx_runtime4.jsxs)(Select, { value: category, onValueChange: (value) => setCategory(value ?? "all"), children: [(0, import_jsx_runtime4.jsxs)(SelectTrigger, { "aria-label": t("templates.category"), children: [(0, import_jsx_runtime4.jsx)("span", { className: "text-muted-foreground", children: t("templates.category") }), (0, import_jsx_runtime4.jsx)(SelectValue, { children: categoryLabel ? text(categoryLabel) : t("templates.all") })] }), (0, import_jsx_runtime4.jsxs)(SelectContent, { children: [(0, import_jsx_runtime4.jsx)(SelectItem, { value: "all", children: t("templates.all") }), categories.map(([key, label]) => (0, import_jsx_runtime4.jsx)(SelectItem, { value: key, children: text(label) }, key))] })] }), (0, import_jsx_runtime4.jsxs)(Select, { value: channel, onValueChange: (value) => setChannel(value ?? "all"), children: [(0, import_jsx_runtime4.jsxs)(SelectTrigger, { "aria-label": t("templates.channel"), children: [(0, import_jsx_runtime4.jsx)("span", { className: "text-muted-foreground", children: t("templates.channel") }), (0, import_jsx_runtime4.jsx)(SelectValue, { children: channelEntry ? channelTypeText(text, channelEntry) : t("templates.all") })] }), (0, import_jsx_runtime4.jsxs)(SelectContent, { children: [(0, import_jsx_runtime4.jsx)(SelectItem, { value: "all", children: t("templates.all") }), channels.map(([key, entry]) => (0, import_jsx_runtime4.jsx)(SelectItem, { value: key, children: channelTypeText(text, entry) }, key))] })] })] }), groups.length ? (0, import_jsx_runtime4.jsx)("div", { className: "overflow-x-auto rounded-lg border", children: (0, import_jsx_runtime4.jsxs)("table", { className: "w-full text-left text-sm", children: [(0, import_jsx_runtime4.jsx)("thead", { className: "border-b bg-muted/40 text-xs text-muted-foreground", children: (0, import_jsx_runtime4.jsxs)("tr", { children: [(0, import_jsx_runtime4.jsx)("th", { className: "p-3", children: t("preferences.notification") }), channels.map(([type, entry]) => (0, import_jsx_runtime4.jsx)("th", { className: "p-3", children: t(`channelTypes.${type}`, {
    defaultValue: channelTypeText(text, entry)
  }) }, type)), (0, import_jsx_runtime4.jsx)("th", { className: "p-3", children: t("deliveries.ranges.7d") })] }) }), groups.map((group, index) => (0, import_jsx_runtime4.jsxs)("tbody", { "aria-labelledby": `notification-template-group-${index}`, children: [(0, import_jsx_runtime4.jsx)("tr", { className: "bg-muted/50", children: (0, import_jsx_runtime4.jsx)("th", { id: `notification-template-group-${index}`, scope: "rowgroup", colSpan: channels.length + 2, className: "px-3 py-1.5 text-xs", children: group.label }) }), group.items.map((item) => (0, import_jsx_runtime4.jsxs)("tr", { className: "border-b last:border-0", children: [(0, import_jsx_runtime4.jsxs)("th", { scope: "row", className: "min-w-44 p-3 font-normal", children: [(0, import_jsx_runtime4.jsx)(Button, { variant: "link", className: "h-auto p-0 text-left font-medium", onClick: () => onSelect(item.id), children: text(item.name) }), (0, import_jsx_runtime4.jsx)("p", { className: "text-xs text-muted-foreground", children: text(item.trigger) })] }), channels.map(([type]) => {
    var _a2;
    const policy = (_a2 = item.policies) == null ? void 0 : _a2.find((entry) => entry.type === type);
    const direct = !item.policies && item.channels.some((entry) => entry.type === type);
    return (0, import_jsx_runtime4.jsx)("td", { className: "p-3", children: policy ? (0, import_jsx_runtime4.jsx)(Badge, { variant: policy.policy === "required" ? "secondary" : "outline", children: t(`kinds.policies.${policy.policy}`) }) : direct ? t("kinds.sentDirectly") : "—" }, type);
  }), (0, import_jsx_runtime4.jsx)("td", { className: "p-3 tabular-nums", children: item.sentLast7Days ?? "—" })] }, item.id))] }, group.key))] }) }) : (0, import_jsx_runtime4.jsx)("p", { role: "status", className: "rounded-lg border p-8 text-center text-muted-foreground", children: t(items.length ? "templates.noResults" : "templates.empty") })] }), (0, import_jsx_runtime4.jsx)(Sheet, { open: selectedId !== null, onOpenChange: (open) => {
    if (!open)
      onSelect(null);
  }, children: (0, import_jsx_runtime4.jsx)(SheetContent, { showCloseButton: false, className: "w-full gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-xl", children: selectedId ? (0, import_jsx_runtime4.jsx)(TemplateDetail, { id: selectedId, onClose: () => onSelect(null) }, selectedId) : null }) })] });
}
function TemplateDetail({ id, onClose }) {
  const api = useApiClient();
  const { t, text, language } = useTemplateText();
  const [detail, setDetail] = (0, import_react.useState)();
  const [chosenLocale, setChosenLocale] = (0, import_react.useState)("");
  const [preview, setPreview] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)(null);
  const [revision, setRevision] = (0, import_react.useState)(0);
  const failure = (cause) => cause instanceof ApiClientError && cause.status === 403 ? "forbidden" : cause instanceof ApiClientError && cause.status === 404 ? "notFound" : "failed";
  (0, import_react.useEffect)(() => {
    let current = true;
    void api.request({
      path: `notifications/kinds/${encodeURIComponent(id)}`
    }).then(({ data }) => {
      if (current)
        setDetail(data);
    }).catch((cause) => {
      if (current)
        setError(failure(cause));
    });
    return () => {
      current = false;
    };
  }, [api, id, revision]);
  const locale = !detail ? "" : detail.localeMode === "combined" ? detail.locales[0] ?? "en-US" : chosenLocale || pickPreviewLocale(detail.locales, language);
  (0, import_react.useEffect)(() => {
    if (!locale)
      return;
    let current = true;
    void api.request({
      path: `notifications/kinds/${encodeURIComponent(id)}/preview`,
      method: "POST",
      json: { locale }
    }).then(({ data }) => {
      if (current)
        setPreview(data);
    }).catch((cause) => {
      if (current)
        setError(failure(cause));
    });
    return () => {
      current = false;
    };
  }, [api, id, locale, revision]);
  const names = detail == null ? void 0 : detail.locales.map((code) => languageName(code, language));
  return (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsxs)(SheetHeader, { className: "border-b pr-12", children: [(0, import_jsx_runtime4.jsx)(SheetTitle, { className: "text-lg", children: detail ? text(detail.name) : t("templates.details") }), (0, import_jsx_runtime4.jsx)(SheetDescription, { children: detail ? [
    text(detail.category),
    detail.contributorLabel ? t("templates.providedBy", {
      name: text(detail.contributorLabel)
    }) : null
  ].filter(Boolean).join(" · ") : t("templates.loading") }), (0, import_jsx_runtime4.jsx)(Button, { variant: "ghost", size: "icon-sm", className: "absolute top-3 right-3", "aria-label": t("templates.close"), onClick: onClose, children: (0, import_jsx_runtime4.jsx)(X, {}) })] }), (0, import_jsx_runtime4.jsxs)("div", { className: "flex-1 space-y-6 overflow-y-auto p-4 sm:p-6", children: [error ? (0, import_jsx_runtime4.jsxs)("div", { role: "alert", className: "space-y-3", children: [(0, import_jsx_runtime4.jsx)("p", { children: t(`templates.${error}`) }), error === "failed" ? (0, import_jsx_runtime4.jsx)(Button, { variant: "outline", onClick: () => {
    setError(null);
    setRevision((value) => value + 1);
  }, children: t("templates.retry") }) : null] }) : null, detail && !error ? (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("dl", { className: "grid gap-4 text-sm", children: [
    ["trigger", detail.trigger],
    ["recipients", detail.recipients],
    ["businessRule", detail.businessRule]
  ].map(([key, value]) => (0, import_jsx_runtime4.jsxs)("div", { children: [(0, import_jsx_runtime4.jsx)("dt", { className: "font-medium", children: t(`templates.${key}`) }), (0, import_jsx_runtime4.jsx)("dd", { className: "mt-1 break-words text-muted-foreground", children: text(value) })] }, key)) }), detail.policies ? (0, import_jsx_runtime4.jsxs)("section", { className: "space-y-2", children: [(0, import_jsx_runtime4.jsx)("h3", { className: "text-sm font-medium", children: t("kinds.policyTitle") }), (0, import_jsx_runtime4.jsx)("ul", { className: "space-y-1.5 text-sm", children: detail.policies.map((policy) => (0, import_jsx_runtime4.jsxs)("li", { className: "flex flex-wrap items-center justify-between gap-2", children: [(0, import_jsx_runtime4.jsx)("span", { children: t(`channelTypes.${policy.type}`, {
    defaultValue: policy.type
  }) }), (0, import_jsx_runtime4.jsxs)("span", { className: "text-muted-foreground", children: [t(`kinds.policies.${policy.policy}`), policy.adjustable ? ` · ${t("kinds.personCanChange")}` : ""] })] }, policy.type)) })] }) : null, (0, import_jsx_runtime4.jsxs)("section", { className: "space-y-2", children: [(0, import_jsx_runtime4.jsx)("h3", { className: "text-sm font-medium", children: t("templates.status") }), (0, import_jsx_runtime4.jsx)("ul", { className: "space-y-2", children: detail.channels.map((entry) => (0, import_jsx_runtime4.jsxs)("li", { className: "flex flex-wrap items-center gap-2 text-sm", children: [(0, import_jsx_runtime4.jsx)("span", { className: "break-words", children: channelText(text, entry) }), (0, import_jsx_runtime4.jsx)(Badge, { variant: "outline", children: channelTypeText(text, entry) }), (0, import_jsx_runtime4.jsx)(Badge, { variant: entry.configured ? "secondary" : "outline", children: t(entry.configured ? "templates.configured" : "templates.unconfigured") }), entry.enabled === null ? null : (0, import_jsx_runtime4.jsx)(Badge, { variant: entry.enabled ? "secondary" : "outline", children: t(entry.enabled ? "templates.enabled" : "templates.disabled") })] }, entry.name)) }), (0, import_jsx_runtime4.jsx)("p", { className: "text-xs text-muted-foreground", children: t("templates.statusHelp") })] }), (0, import_jsx_runtime4.jsxs)("section", { className: "space-y-2", children: [(0, import_jsx_runtime4.jsx)("h3", { className: "text-sm font-medium", children: t("templates.languagePolicy") }), detail.localeMode === "combined" || detail.locales.length === 1 ? (0, import_jsx_runtime4.jsx)("p", { className: "text-sm", children: detail.localeMode === "combined" ? t("templates.combined", {
    languages: names ? listLanguages(names, language) : ""
  }) : t("templates.singleLocale", { language: names == null ? void 0 : names[0] }) }) : null, (0, import_jsx_runtime4.jsx)("p", { className: "text-sm text-muted-foreground", children: text(detail.languagePolicy) })] }), (0, import_jsx_runtime4.jsxs)("section", { className: "space-y-3", children: [(0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [(0, import_jsx_runtime4.jsx)("h3", { className: "text-sm font-medium", children: t("templates.preview") }), detail.localeMode === "separate" && detail.locales.length > 1 ? (0, import_jsx_runtime4.jsxs)(Select, { value: locale, onValueChange: (value) => {
    if (value) {
      setPreview(void 0);
      setError(null);
      setChosenLocale(value);
    }
  }, children: [(0, import_jsx_runtime4.jsxs)(SelectTrigger, { size: "sm", "aria-label": t("templates.language"), children: [(0, import_jsx_runtime4.jsx)("span", { className: "text-muted-foreground", children: t("templates.language") }), (0, import_jsx_runtime4.jsx)(SelectValue, { children: languageName(locale, language) })] }), (0, import_jsx_runtime4.jsx)(SelectContent, { children: detail.locales.map((value) => (0, import_jsx_runtime4.jsx)(SelectItem, { value, children: languageName(value, language) }, value)) })] }) : null] }), (0, import_jsx_runtime4.jsx)("p", { className: "text-xs text-muted-foreground", children: t("templates.synthetic") }), preview ? (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)(PreviewContent, { label: t("templates.preview"), content: preview.content }), (0, import_jsx_runtime4.jsxs)("details", { className: "rounded-lg border p-3", children: [(0, import_jsx_runtime4.jsx)("summary", { className: "cursor-pointer text-sm font-medium", children: t("templates.definition") }), (0, import_jsx_runtime4.jsx)("div", { className: "mt-3", children: (0, import_jsx_runtime4.jsx)(PreviewContent, { label: t("templates.definition"), content: preview.definition }) })] })] }) : (0, import_jsx_runtime4.jsx)("p", { role: "status", className: "text-sm", children: t("templates.loading") })] }), detail.variables.length ? (0, import_jsx_runtime4.jsxs)("section", { className: "space-y-2", children: [(0, import_jsx_runtime4.jsx)("h3", { className: "text-sm font-medium", children: t("templates.variables") }), (0, import_jsx_runtime4.jsx)("p", { className: "text-xs text-muted-foreground", children: t("templates.variablesHelp") }), (0, import_jsx_runtime4.jsx)("dl", { className: "grid gap-2 sm:grid-cols-2", children: detail.variables.map((variable) => (0, import_jsx_runtime4.jsxs)("div", { className: "text-sm", children: [(0, import_jsx_runtime4.jsx)("dt", { className: "font-mono text-xs", children: `{{${variable.name}}}` }), (0, import_jsx_runtime4.jsx)("dd", { className: "text-muted-foreground", children: text(variable.description) })] }, variable.name)) })] }) : null, (0, import_jsx_runtime4.jsxs)("details", { className: "rounded-lg border p-3 text-sm", children: [(0, import_jsx_runtime4.jsx)("summary", { className: "cursor-pointer font-medium", children: t("templates.technical") }), (0, import_jsx_runtime4.jsxs)("dl", { className: "mt-3 grid gap-2 text-muted-foreground", children: [(0, import_jsx_runtime4.jsxs)("div", { children: [(0, import_jsx_runtime4.jsx)("dt", { children: t("templates.templateId") }), (0, import_jsx_runtime4.jsx)("dd", { className: "font-mono text-xs break-all", children: detail.id })] }), (0, import_jsx_runtime4.jsxs)("div", { children: [(0, import_jsx_runtime4.jsx)("dt", { children: t("templates.package") }), (0, import_jsx_runtime4.jsx)("dd", { className: "font-mono text-xs break-all", children: detail.contributor })] }), (0, import_jsx_runtime4.jsxs)("div", { children: [(0, import_jsx_runtime4.jsx)("dt", { children: t("templates.channelNames") }), (0, import_jsx_runtime4.jsx)("dd", { className: "font-mono text-xs break-all", children: detail.channels.map((entry) => `${entry.name} (${entry.type})`).join(", ") })] })] })] })] }) : !error ? (0, import_jsx_runtime4.jsx)("p", { role: "status", children: t("templates.loading") }) : null] })] });
}
function PreviewContent({ label, content }) {
  const { t } = useTemplateText();
  return (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-2 min-w-0", role: "group", "aria-label": label, children: [(0, import_jsx_runtime4.jsx)("p", { className: "text-sm font-medium break-words", children: content.title }), (0, import_jsx_runtime4.jsx)("pre", { className: "rounded-lg bg-muted p-4 text-sm whitespace-pre-wrap break-words max-h-96 overflow-auto font-sans", children: content.body }), content.html ? (0, import_jsx_runtime4.jsxs)("details", { children: [(0, import_jsx_runtime4.jsx)("summary", { className: "cursor-pointer text-xs text-muted-foreground", children: t("templates.html") }), (0, import_jsx_runtime4.jsx)("pre", { className: "mt-2 rounded-lg bg-muted p-4 text-xs whitespace-pre-wrap break-all max-h-64 overflow-auto", "aria-label": t("templates.html"), children: content.html })] }) : null] });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/components/ui/tabs.js
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
function Tabs({ className, orientation = "horizontal", ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports.Root, { "data-slot": "tabs", "data-orientation": orientation, className: cn("group/tabs flex gap-2 data-horizontal:flex-col", className), ...props });
}
var tabsListVariants = cva("group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none", {
  variants: {
    variant: {
      default: "bg-muted",
      line: "gap-1 bg-transparent"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function TabsList({ className, variant = "default", ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports.List, { "data-slot": "tabs-list", "data-variant": variant, className: cn(tabsListVariants({ variant }), className), ...props });
}
function TabsTrigger({ className, ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports.Tab, { "data-slot": "tabs-trigger", className: cn("relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent", "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground", "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100", className), ...props });
}
function TabsContent({ className, ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports.Panel, { "data-slot": "tabs-content", className: cn("flex-1 text-sm outline-none", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/settings/channels-tab.js
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/components/ui/dialog.js
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
function Dialog({ ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports2.Root, { "data-slot": "dialog", ...props });
}
function DialogPortal({ ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports2.Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogOverlay({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports2.Backdrop, { "data-slot": "dialog-overlay", className: cn("fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0", className), ...props });
}
function DialogContent({ className, children, showCloseButton = true, ...props }) {
  const { t } = useTranslation("@nocobase/app-plugin-notification");
  return (0, import_jsx_runtime6.jsxs)(DialogPortal, { children: [(0, import_jsx_runtime6.jsx)(DialogOverlay, { forceRender: true }), (0, import_jsx_runtime6.jsxs)(index_parts_exports2.Popup, { "data-slot": "dialog-content", className: cn("fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto rounded-xl bg-popover p-6 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-lg data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props, children: [children, showCloseButton && (0, import_jsx_runtime6.jsxs)(index_parts_exports2.Close, { "data-slot": "dialog-close", render: (0, import_jsx_runtime6.jsx)(Button, { variant: "ghost", className: "absolute top-2 right-2", size: "icon-sm" }), children: [(0, import_jsx_runtime6.jsx)(X, {}), (0, import_jsx_runtime6.jsx)("span", { className: "sr-only", children: t("common.close") })] })] })] });
}
function DialogHeader({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)("div", { "data-slot": "dialog-header", className: cn("flex flex-col gap-2", className), ...props });
}
function DialogFooter({ className, showCloseButton = false, children, ...props }) {
  const { t } = useTranslation("@nocobase/app-plugin-notification");
  return (0, import_jsx_runtime6.jsxs)("div", { "data-slot": "dialog-footer", className: cn("-mx-6 -mb-6 flex flex-col-reverse gap-3 rounded-b-xl border-t bg-muted/30 px-6 py-4 sm:flex-row sm:justify-end", className), ...props, children: [children, showCloseButton && (0, import_jsx_runtime6.jsx)(index_parts_exports2.Close, { render: (0, import_jsx_runtime6.jsx)(Button, { variant: "outline" }), children: t("common.close") })] });
}
function DialogTitle({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports2.Title, { "data-slot": "dialog-title", className: cn("font-heading text-base leading-none font-medium", className), ...props });
}
function DialogDescription({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports2.Description, { "data-slot": "dialog-description", className: cn("text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/settings/channels-tab.js
function ChannelsTab({ onShowDeliveries, onShowTest, loaded, reload }) {
  const { t } = useNotificationText();
  const canManage = useCanManageNotifications();
  const [guide, setGuide] = (0, import_react2.useState)(false);
  const [testing, setTesting] = (0, import_react2.useState)(null);
  if (loaded.state !== "ready")
    return (0, import_jsx_runtime7.jsx)(LoadState, { loaded, onRetry: reload });
  const { data: channels, meta } = loaded.data;
  return (0, import_jsx_runtime7.jsxs)("div", { className: "min-w-0 space-y-6", children: [channels.length ? (0, import_jsx_runtime7.jsxs)("ul", { "aria-label": t("channels.title"), className: "divide-y rounded-lg border", children: [(0, import_jsx_runtime7.jsxs)("li", { "aria-hidden": true, className: "hidden gap-4 px-4 py-2 text-xs font-medium text-muted-foreground lg:grid lg:grid-cols-[minmax(9rem,1.2fr)_minmax(6rem,.8fr)_minmax(10rem,1.5fr)_minmax(6rem,1fr)_4rem]", children: [(0, import_jsx_runtime7.jsx)("span", { children: t("channels.columns.name") }), (0, import_jsx_runtime7.jsx)("span", { children: t("templates.recipients") }), (0, import_jsx_runtime7.jsx)("span", { children: t("channels.configuration") }), (0, import_jsx_runtime7.jsx)("span", { children: t("channels.columns.last24h") }), (0, import_jsx_runtime7.jsx)("span", {})] }), channels.map((channel) => (0, import_jsx_runtime7.jsx)(ChannelRow, { channel, canTest: canManage && channel.testable && channel.enabled, onFailures: () => onShowDeliveries(channel.name), onTest: () => setTesting(channel) }, channel.name))] }) : (0, import_jsx_runtime7.jsx)("p", { role: "status", className: "rounded-lg border p-8 text-center text-sm text-muted-foreground", children: t("channels.empty") }), (0, import_jsx_runtime7.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground", children: [(0, import_jsx_runtime7.jsxs)("span", { children: [meta.delivery.retry.maxAttempts === 1 ? t("channels.delivery.noRetry") : t("channels.delivery.retryValue", {
    count: meta.delivery.retry.maxAttempts,
    seconds: meta.delivery.retry.intervalMs / 1e3
  }), " ", "·", " ", t(meta.delivery.retry.configured ? "channels.fromConfig" : "channels.fromDefault")] }), (0, import_jsx_runtime7.jsx)(Button, { size: "sm", variant: "outline", onClick: () => setGuide(true), children: t("channels.guideTitle") })] }), guide && (0, import_jsx_runtime7.jsx)(ChannelGuide, { jobs: meta.delivery.jobs, onClose: () => setGuide(false) }), (0, import_jsx_runtime7.jsx)(TestDialog, { channel: testing, onShowTest, onClose: () => setTesting(null) }, (testing == null ? void 0 : testing.name) ?? "closed")] });
}
function ChannelRow({ channel, canTest, onFailures, onTest }) {
  const { t, text } = useNotificationText();
  const display = useNotificationChannelTypes().get(channel.type);
  const Icon = display == null ? void 0 : display.icon;
  const typeName = display ? text(display.title) : channel.typeLabel ? text(channel.typeLabel) : channel.type;
  const { accepted, failed } = channel.last24h;
  return (0, import_jsx_runtime7.jsxs)("li", { className: "grid gap-3 px-4 py-3 text-sm lg:grid-cols-[minmax(9rem,1.2fr)_minmax(6rem,.8fr)_minmax(10rem,1.5fr)_minmax(6rem,1fr)_4rem] lg:items-center lg:gap-4", children: [(0, import_jsx_runtime7.jsxs)("div", { className: "min-w-0", children: [(0, import_jsx_runtime7.jsxs)("p", { className: "flex items-center gap-2 font-medium", children: [Icon && (0, import_jsx_runtime7.jsx)(Icon, { "aria-hidden": true, className: "size-4" }), display ? typeName : t(`channelTypes.${channel.channelType}`, {
    defaultValue: typeName
  }), !channel.enabled && (0, import_jsx_runtime7.jsx)(Badge, { variant: "outline", children: t("channels.disabled") })] }), (0, import_jsx_runtime7.jsx)("code", { className: "block break-all text-xs text-muted-foreground", children: channel.name })] }), (0, import_jsx_runtime7.jsx)("span", { children: t(channel.reachesUsers ? "channels.reachesUsers" : "channels.groupOnly") }), (0, import_jsx_runtime7.jsx)("div", { className: "min-w-0 text-xs text-muted-foreground", children: (display == null ? void 0 : display.Summary) ? (0, import_jsx_runtime7.jsx)(display.Summary, { channel }) : channel.summary.length ? (0, import_jsx_runtime7.jsx)("dl", { className: "flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted-foreground", children: channel.summary.map((item) => (0, import_jsx_runtime7.jsxs)("div", { className: "flex min-w-0 gap-1", children: [(0, import_jsx_runtime7.jsx)("dt", { children: text(item.label) }), (0, import_jsx_runtime7.jsx)("dd", { className: "font-mono break-all text-foreground/80", children: item.value })] }, `${text(item.label)}:${item.value}`)) }) : channel.type === "in-app" ? t("channels.builtin") : typeName }), (0, import_jsx_runtime7.jsxs)("div", { className: "flex flex-wrap items-center gap-1.5", children: [(0, import_jsx_runtime7.jsxs)("span", { className: "text-xs text-muted-foreground lg:hidden", children: [t("channels.columns.last24h"), ":"] }), failed > 0 ? (0, import_jsx_runtime7.jsx)(Button, { variant: "link", size: "sm", className: "h-auto p-0 text-destructive", onClick: onFailures, children: t("channels.failedCount", { count: failed }) }) : null, (0, import_jsx_runtime7.jsxs)("span", { className: "text-xs", children: [t("channels.acceptedCount", { count: accepted }), channel.last24h.pending > 0 && ` · ${t("status.pending")} ${channel.last24h.pending}`, channel.last24h.unknown > 0 && ` · ${t("status.unknown")} ${channel.last24h.unknown}`] })] }), (0, import_jsx_runtime7.jsx)("div", { className: "lg:text-right", children: canTest ? (0, import_jsx_runtime7.jsx)(Button, { variant: "outline", size: "sm", onClick: onTest, children: t("channels.test") }) : null })] });
}
var guideTypes = [
  "email",
  "feishu-webhook",
  "dingtalk-webhook",
  "web-push",
  "sms",
  "retry"
];
var guideFields = {
  email: "notification.channels · type: email · mailer",
  "feishu-webhook": "notification.channels · type: feishu-webhook · webhookUrl",
  "dingtalk-webhook": "notification.channels · type: dingtalk-webhook · webhookUrl",
  "web-push": "notification.channels · type: web-push · WEB_PUSH_PRIVATE_KEY",
  sms: "notification.channels · type: sms · service · signName · templates · SMS_ALIYUN_ACCESS_KEY_SECRET",
  retry: "notification.retry.maxAttempts · notification.retry.intervalMs"
};
function ChannelGuide({ jobs, onClose }) {
  const { t } = useNotificationText();
  const [type, setType] = (0, import_react2.useState)("email");
  const [copied, setCopied] = (0, import_react2.useState)(null);
  const prompt = t(type === "retry" ? "channels.retryPrompt" : "channels.agentPrompt", { type: t(`channels.guideTypes.${type}`), fields: guideFields[type] });
  return (0, import_jsx_runtime7.jsx)(Dialog, { open: true, onOpenChange: (open) => {
    if (!open)
      onClose();
  }, children: (0, import_jsx_runtime7.jsxs)(DialogContent, { className: "sm:max-w-2xl", children: [(0, import_jsx_runtime7.jsxs)(DialogHeader, { children: [(0, import_jsx_runtime7.jsx)(DialogTitle, { children: t("channels.guideTitle") }), (0, import_jsx_runtime7.jsx)(DialogDescription, { children: t("channels.howToHint") })] }), (0, import_jsx_runtime7.jsx)(Tabs, { value: type, onValueChange: (value) => {
    setType(value);
    setCopied(null);
  }, children: (0, import_jsx_runtime7.jsx)(TabsList, { className: "h-auto max-w-full flex-wrap", children: guideTypes.map((item) => (0, import_jsx_runtime7.jsx)(TabsTrigger, { value: item, children: t(`channels.guideTypes.${item}`) }, item)) }) }), (0, import_jsx_runtime7.jsxs)("section", { className: "rounded-lg border", children: [(0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center justify-between gap-3 border-b bg-muted/50 px-3 py-2", children: [(0, import_jsx_runtime7.jsx)("h3", { className: "font-medium", children: t("channels.promptTitle") }), (0, import_jsx_runtime7.jsx)(Button, { variant: "outline", size: "sm", onClick: () => {
    copyText(prompt).then(setCopied, () => setCopied(false));
  }, children: t("channels.copyPrompt") })] }), (0, import_jsx_runtime7.jsx)("pre", { className: "whitespace-pre-wrap break-words p-3 font-sans text-sm leading-relaxed", children: prompt })] }), copied !== null && (0, import_jsx_runtime7.jsx)("span", { role: "status", children: t(copied ? "channels.copied" : "channels.manualCopy") }), type === "retry" && (0, import_jsx_runtime7.jsxs)("p", { className: "text-xs text-muted-foreground", children: [t("channels.delivery.jobs"), ": ", jobs ?? "jobs.default"] })] }) });
}
function TestDialog({ channel, onClose, onShowTest }) {
  const api = useSettingsApi();
  const { t, text } = useNotificationText();
  const display = useNotificationChannelTypes().get((channel == null ? void 0 : channel.type) ?? "");
  const [state, setState] = (0, import_react2.useState)({ state: "idle" });
  const close = () => {
    setState({ state: "idle" });
    onClose();
  };
  const send = () => {
    if (!channel)
      return;
    setState({ state: "sending" });
    api.testChannel(channel.name).then((result) => setState({
      state: "sent",
      notificationId: result.notificationId,
      status: result.status
    }), (cause) => setState({
      state: "failed",
      message: failureMessage(cause, t("channels.testFailed"))
    }));
  };
  return (0, import_jsx_runtime7.jsx)(Dialog, { open: channel !== null, onOpenChange: (open) => {
    if (!open)
      close();
  }, children: (0, import_jsx_runtime7.jsxs)(DialogContent, { showCloseButton: false, children: [(0, import_jsx_runtime7.jsxs)(DialogHeader, { children: [(0, import_jsx_runtime7.jsx)(DialogTitle, { children: t("channels.testTitle", { channel: (channel == null ? void 0 : channel.name) ?? "" }) }), (0, import_jsx_runtime7.jsx)(DialogDescription, { children: (display == null ? void 0 : display.testHint) ? text(display.testHint) : t((channel == null ? void 0 : channel.reachesUsers) ? "channels.testToYou" : "channels.testToGroup") })] }), state.state === "sent" ? (0, import_jsx_runtime7.jsxs)("p", { role: "status", className: "text-sm", children: [t("channels.testSent", { id: state.notificationId }), " ·", " ", t(`status.${state.status}`, { defaultValue: state.status })] }) : state.state === "failed" ? (0, import_jsx_runtime7.jsx)("p", { role: "alert", className: "text-sm text-destructive", children: state.message }) : null, (0, import_jsx_runtime7.jsxs)(DialogFooter, { children: [state.state === "sent" && channel && (0, import_jsx_runtime7.jsx)(Button, { variant: "link", onClick: () => {
    onShowTest(channel.name, state.notificationId);
    close();
  }, children: t("settings.tabs.deliveries") }), (0, import_jsx_runtime7.jsx)(Button, { variant: "outline", onClick: close, children: t(state.state === "sent" ? "common.close" : "common.cancel") }), state.state === "sent" ? null : (0, import_jsx_runtime7.jsx)(Button, { disabled: state.state === "sending", onClick: send, children: t("channels.testSend") })] })] }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/settings/deliveries-tab.js
var import_jsx_runtime11 = __toESM(require_jsx_runtime(), 1);
var import_react3 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/components/ui/alert.js
var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
var alertVariants = cva("group/alert relative grid w-full gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4", {
  variants: {
    variant: {
      default: "bg-card text-card-foreground",
      destructive: "bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 *:[svg]:text-current"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function Alert({ className, variant, ...props }) {
  return (0, import_jsx_runtime8.jsx)("div", { "data-slot": "alert", role: "alert", className: cn(alertVariants({ variant }), className), ...props });
}
function AlertDescription({ className, ...props }) {
  return (0, import_jsx_runtime8.jsx)("div", { "data-slot": "alert-description", className: cn("text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/components/ui/collapsible.js
var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);
function Collapsible({ ...props }) {
  return (0, import_jsx_runtime9.jsx)(index_parts_exports4.Root, { "data-slot": "collapsible", ...props });
}
function CollapsibleTrigger({ ...props }) {
  return (0, import_jsx_runtime9.jsx)(index_parts_exports4.Trigger, { "data-slot": "collapsible-trigger", ...props });
}
function CollapsibleContent({ ...props }) {
  return (0, import_jsx_runtime9.jsx)(index_parts_exports4.Panel, { "data-slot": "collapsible-content", ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/components/ui/textarea.js
var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1);
function Textarea({ className, ...props }) {
  return (0, import_jsx_runtime10.jsx)("textarea", { "data-slot": "textarea", className: cn("flex field-sizing-content min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/settings/deliveries-tab.js
var CHIPS = [
  "failed",
  "retrying",
  "unknown"
];
var RANGES = ["24h", "7d", "30d", "all"];
var RANGE_MS = {
  "24h": 24 * 60 * 60 * 1e3,
  "7d": 7 * 24 * 60 * 60 * 1e3,
  "30d": 30 * 24 * 60 * 60 * 1e3,
  all: null
};
function DeliveriesTab({ filter, onFilterChange, selectedId, onSelect }) {
  const api = useSettingsApi();
  const { t, text, language } = useNotificationText();
  const range = RANGES.includes(filter.range) ? filter.range : "7d";
  const [now] = (0, import_react3.useState)(() => Date.now());
  const span = RANGE_MS[range];
  const query = {
    ...filter.status ? { status: filter.status } : {},
    ...filter.channel ? { channel: filter.channel } : {},
    ...filter.kind ? { kind: filter.kind } : {},
    ...filter.q ? { q: filter.q } : {},
    ...span === null ? {} : { from: new Date(now - span).toISOString() }
  };
  const key = JSON.stringify(query);
  const [first, reload] = useLoaded(() => api.deliveries(query), key);
  const [more, setMore] = (0, import_react3.useState)({ key, pages: [], loading: false });
  const pages = more.key === key ? more.pages : [];
  const [channels] = useLoaded(() => api.channels(), "channels");
  const [kinds] = useLoaded(() => api.kinds(), "kinds");
  const [search, setSearch] = (0, import_react3.useState)(filter.q ?? "");
  const [searched, setSearched] = (0, import_react3.useState)(filter.q);
  if (searched !== filter.q) {
    setSearched(filter.q);
    setSearch(filter.q ?? "");
  }
  const set = (change) => onFilterChange({ ...filter, ...change });
  const last = pages.at(-1) ?? (first.state === "ready" ? first.data : void 0);
  const loadMore = () => {
    const token = last == null ? void 0 : last.meta.nextPageToken;
    if (!token)
      return;
    setMore({ key, pages, loading: true });
    api.deliveries(query, token).then((page) => setMore({ key, pages: [...pages, page], loading: false }), (cause) => setMore({
      key,
      pages,
      loading: false,
      error: failureMessage(cause, t("settings.errors.failed"))
    }));
  };
  const counts = first.state === "ready" ? first.data.meta.statusCounts : {};
  const rows = first.state === "ready" ? [first.data, ...pages].flatMap((page) => page.data) : [];
  const kindName = (id) => {
    if (!id)
      return void 0;
    const found = kinds.state === "ready" ? kinds.data.find((kind) => kind.id === id) : void 0;
    return found ? text(found.name) : id;
  };
  const submitSearch = (event) => {
    event.preventDefault();
    set({ q: search.trim() || void 0 });
  };
  const channelValue = filter.channel ?? "all";
  const kindValue = filter.kind ?? "all";
  return (0, import_jsx_runtime11.jsxs)("div", { className: "min-w-0 space-y-4", children: [(0, import_jsx_runtime11.jsxs)("div", { role: "toolbar", "aria-label": t("deliveries.filters"), className: "flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime11.jsxs)("div", { role: "group", "aria-label": t("deliveries.outcome"), className: "flex flex-wrap gap-1.5", children: [(0, import_jsx_runtime11.jsx)(Button, { size: "sm", variant: filter.status ? "outline" : "secondary", "aria-pressed": !filter.status, onClick: () => set({ status: void 0 }), children: t("deliveries.all") }), [
    ...CHIPS,
    ...DELIVERY_OUTCOMES.filter((item) => !CHIPS.includes(item))
  ].map((outcome) => (0, import_jsx_runtime11.jsxs)(Button, { size: "sm", variant: filter.status === outcome ? "secondary" : "outline", "aria-pressed": filter.status === outcome, onClick: () => set({ status: filter.status === outcome ? void 0 : outcome }), children: [t(`deliveries.outcomes.${outcome}`), (0, import_jsx_runtime11.jsx)("span", { className: "text-muted-foreground tabular-nums", children: counts[outcome] ?? 0 })] }, outcome))] }), (0, import_jsx_runtime11.jsxs)(Select, { value: channelValue, onValueChange: (value) => set({ channel: !value || value === "all" ? void 0 : value }), children: [(0, import_jsx_runtime11.jsxs)(SelectTrigger, { "aria-label": t("deliveries.channel"), size: "sm", children: [(0, import_jsx_runtime11.jsx)("span", { className: "text-muted-foreground", children: t("deliveries.channel") }), (0, import_jsx_runtime11.jsx)(SelectValue, { children: channelValue === "all" ? t("deliveries.all") : channelValue })] }), (0, import_jsx_runtime11.jsxs)(SelectContent, { children: [(0, import_jsx_runtime11.jsx)(SelectItem, { value: "all", children: t("deliveries.all") }), channels.state === "ready" ? channels.data.data.map((channel) => (0, import_jsx_runtime11.jsx)(SelectItem, { value: channel.name, children: channel.name }, channel.name)) : null] })] }), (0, import_jsx_runtime11.jsxs)(Select, { value: kindValue, onValueChange: (value) => set({ kind: !value || value === "all" ? void 0 : value }), children: [(0, import_jsx_runtime11.jsxs)(SelectTrigger, { "aria-label": t("deliveries.kind"), size: "sm", children: [(0, import_jsx_runtime11.jsx)("span", { className: "text-muted-foreground", children: t("deliveries.kind") }), (0, import_jsx_runtime11.jsx)(SelectValue, { children: kindValue === "all" ? t("deliveries.all") : kindName(kindValue) })] }), (0, import_jsx_runtime11.jsxs)(SelectContent, { children: [(0, import_jsx_runtime11.jsx)(SelectItem, { value: "all", children: t("deliveries.all") }), kinds.state === "ready" ? kinds.data.map((kind) => (0, import_jsx_runtime11.jsx)(SelectItem, { value: kind.id, children: text(kind.name) }, kind.id)) : null] })] }), (0, import_jsx_runtime11.jsxs)(Select, { value: range, onValueChange: (value) => set({ range: value ?? void 0 }), children: [(0, import_jsx_runtime11.jsx)(SelectTrigger, { "aria-label": t("deliveries.time"), size: "sm", children: (0, import_jsx_runtime11.jsx)(SelectValue, { children: t(`deliveries.ranges.${range}`) }) }), (0, import_jsx_runtime11.jsx)(SelectContent, { children: RANGES.map((value) => (0, import_jsx_runtime11.jsx)(SelectItem, { value, children: t(`deliveries.ranges.${value}`) }, value)) })] }), (0, import_jsx_runtime11.jsxs)("form", { role: "search", onSubmit: submitSearch, className: "relative w-full sm:w-64", children: [(0, import_jsx_runtime11.jsx)(Search, { "aria-hidden": true, className: "pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" }), (0, import_jsx_runtime11.jsx)(Input2, { type: "search", className: "pl-8", "aria-label": t("deliveries.search"), placeholder: t("deliveries.search"), value: search, onChange: (event) => setSearch(event.target.value), onBlur: () => {
    if ((filter.q ?? "") !== search.trim())
      set({ q: search.trim() || void 0 });
  } })] })] }), first.state !== "ready" ? (0, import_jsx_runtime11.jsx)(LoadState, { loaded: first, onRetry: reload }) : rows.length ? (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [(0, import_jsx_runtime11.jsx)("div", { className: "overflow-x-auto rounded-lg border", children: (0, import_jsx_runtime11.jsxs)("table", { className: "w-full min-w-[44rem] text-sm", children: [(0, import_jsx_runtime11.jsx)("thead", { className: "text-left text-xs text-muted-foreground", children: (0, import_jsx_runtime11.jsxs)("tr", { className: "border-b", children: [(0, import_jsx_runtime11.jsx)("th", { className: "px-3 py-2 font-medium", children: t("deliveries.columns.time") }), (0, import_jsx_runtime11.jsx)("th", { className: "px-3 py-2 font-medium", children: t("deliveries.columns.notification") }), (0, import_jsx_runtime11.jsx)("th", { className: "px-3 py-2 font-medium", children: t("deliveries.columns.channel") }), (0, import_jsx_runtime11.jsx)("th", { className: "px-3 py-2 font-medium", children: t("deliveries.columns.recipient") }), (0, import_jsx_runtime11.jsx)("th", { className: "px-3 py-2 font-medium", children: t("deliveries.columns.result") }), (0, import_jsx_runtime11.jsx)("th", { className: "px-3 py-2 text-right font-medium", children: t("deliveries.columns.attempts") })] }) }), (0, import_jsx_runtime11.jsx)("tbody", { className: "divide-y", children: rows.map((row) => (0, import_jsx_runtime11.jsxs)("tr", { "aria-current": selectedId === row.delivery.id ? "true" : void 0, className: "aria-[current=true]:bg-muted/60", children: [(0, import_jsx_runtime11.jsx)("td", { className: "px-3 py-2 whitespace-nowrap", children: (0, import_jsx_runtime11.jsx)(Button, { variant: "link", size: "sm", className: "h-auto p-0", onClick: () => onSelect(row.delivery.id), children: formatTime(row.delivery.createdAt, language) }) }), (0, import_jsx_runtime11.jsxs)("td", { className: "px-3 py-2", children: [(0, import_jsx_runtime11.jsx)("p", { className: "font-medium", children: kindName(row.kind) ?? t("deliveries.directSend") }), (0, import_jsx_runtime11.jsx)("p", { className: "text-xs break-all text-muted-foreground", children: [row.sourceType, row.sourceReferenceId].filter(Boolean).join(" · ") })] }), (0, import_jsx_runtime11.jsx)("td", { className: "px-3 py-2 break-all", children: row.delivery.channelName }), (0, import_jsx_runtime11.jsx)("td", { className: "px-3 py-2 font-mono text-xs break-all", children: row.delivery.recipientKey ?? "—" }), (0, import_jsx_runtime11.jsxs)("td", { className: "px-3 py-2", children: [(0, import_jsx_runtime11.jsx)(StatusBadge, { status: row.delivery.status }), row.delivery.status === "failed" && row.delivery.lastError && (0, import_jsx_runtime11.jsx)("p", { className: "mt-1 max-w-xs break-words text-xs text-destructive", children: row.delivery.lastError.message })] }), (0, import_jsx_runtime11.jsx)("td", { className: "px-3 py-2 text-right tabular-nums", children: row.delivery.attemptCount })] }, row.delivery.id)) })] }) }), more.key === key && more.error ? (0, import_jsx_runtime11.jsx)("p", { role: "alert", className: "text-sm text-destructive", children: more.error }) : null, (last == null ? void 0 : last.meta.nextPageToken) ? (0, import_jsx_runtime11.jsx)("div", { className: "flex justify-center", children: (0, import_jsx_runtime11.jsx)(Button, { variant: "outline", disabled: more.key === key && more.loading, onClick: loadMore, children: t("deliveries.loadMore") }) }) : null] }) : (0, import_jsx_runtime11.jsx)("p", { role: "status", className: "rounded-lg border p-8 text-center text-sm text-muted-foreground", children: t("deliveries.empty") }), (0, import_jsx_runtime11.jsx)(Sheet, { open: selectedId !== null, onOpenChange: (open) => {
    if (!open)
      onSelect(null);
  }, children: (0, import_jsx_runtime11.jsx)(SheetContent, { showCloseButton: false, className: "w-full gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-xl", children: selectedId ? (0, import_jsx_runtime11.jsx)(DeliveryDetail, { id: selectedId, kindName, onClose: () => onSelect(null), onRetried: reload }, selectedId) : null }) })] });
}
function DeliveryDetail({ id, kindName, onClose, onRetried }) {
  const api = useSettingsApi();
  const { t, language } = useNotificationText();
  const canManage = useCanManageNotifications();
  const [loaded, reload] = useLoaded(() => api.delivery(id), `delivery:${id}`);
  const detail = loaded.state === "ready" ? loaded.data : void 0;
  const status = detail == null ? void 0 : detail.delivery.status;
  return (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [(0, import_jsx_runtime11.jsxs)(SheetHeader, { className: "border-b pr-12", children: [(0, import_jsx_runtime11.jsx)(SheetTitle, { className: "text-lg", children: detail ? kindName(detail.kind) ?? t("deliveries.directSend") : t("deliveries.details") }), (0, import_jsx_runtime11.jsx)(SheetDescription, { children: detail ? formatTime(detail.delivery.createdAt, language) : null }), (0, import_jsx_runtime11.jsx)(Button, { variant: "ghost", size: "icon-sm", className: "absolute top-3 right-3", "aria-label": t("common.close"), onClick: onClose, children: (0, import_jsx_runtime11.jsx)(X, {}) })] }), (0, import_jsx_runtime11.jsx)("div", { className: "flex-1 space-y-6 overflow-y-auto p-4 sm:p-6", children: loaded.state !== "ready" ? (0, import_jsx_runtime11.jsx)(LoadState, { loaded, onRetry: reload }) : detail ? (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [(0, import_jsx_runtime11.jsxs)("div", { className: "flex flex-wrap items-center gap-2 text-sm", children: [(0, import_jsx_runtime11.jsx)(StatusBadge, { status: detail.delivery.status }), (0, import_jsx_runtime11.jsx)("span", { children: detail.delivery.channelName }), detail.delivery.recipientKey && (0, import_jsx_runtime11.jsx)("span", { className: "break-all text-muted-foreground", children: detail.delivery.recipientKey })] }), (0, import_jsx_runtime11.jsxs)("dl", { className: "grid gap-1 text-sm", children: [detail.delivery.lastError ? (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [(0, import_jsx_runtime11.jsx)("dt", { className: "text-muted-foreground", children: t("deliveries.lastError") }), (0, import_jsx_runtime11.jsxs)("dd", { className: "break-words text-destructive", children: [detail.delivery.lastError.code ? `${detail.delivery.lastError.code}: ` : "", detail.delivery.lastError.message] })] }) : null, detail.delivery.nextRunAt ? (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [(0, import_jsx_runtime11.jsx)("dt", { className: "text-muted-foreground", children: t("deliveries.nextRun") }), (0, import_jsx_runtime11.jsx)("dd", { children: formatTime(detail.delivery.nextRunAt, language) })] }) : null] }), status === "unknown" ? (0, import_jsx_runtime11.jsxs)(Alert, { children: [(0, import_jsx_runtime11.jsx)(TriangleAlert, {}), (0, import_jsx_runtime11.jsx)(AlertDescription, { children: t("deliveries.unknownHint") })] }) : null, (0, import_jsx_runtime11.jsxs)("section", { "aria-labelledby": "delivery-attempts", className: "space-y-2", children: [(0, import_jsx_runtime11.jsx)("h3", { id: "delivery-attempts", className: "text-sm font-medium", children: t("deliveries.attempts") }), detail.attempts.length ? (0, import_jsx_runtime11.jsx)("ol", { className: "space-y-2", children: detail.attempts.map((attempt) => (0, import_jsx_runtime11.jsxs)("li", { className: "rounded-lg border p-3 text-sm", children: [(0, import_jsx_runtime11.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime11.jsx)("span", { className: "font-medium", children: t("deliveries.attempt", {
    sequence: attempt.sequence
  }) }), (0, import_jsx_runtime11.jsx)(StatusBadge, { status: attempt.status }), (0, import_jsx_runtime11.jsx)("span", { className: "text-xs text-muted-foreground", children: formatTime(attempt.startedAt, language) })] }), attempt.error ? (0, import_jsx_runtime11.jsxs)("p", { className: "mt-1 text-xs break-words text-muted-foreground", children: [attempt.error.code ? `${attempt.error.code}: ` : "", attempt.error.message] }) : null] }, attempt.id)) }) : (0, import_jsx_runtime11.jsx)("p", { className: "text-sm text-muted-foreground", children: t("deliveries.noAttempts") })] }), detail.retryAudits.length ? (0, import_jsx_runtime11.jsxs)("section", { "aria-labelledby": "delivery-audits", className: "space-y-2", children: [(0, import_jsx_runtime11.jsx)("h3", { id: "delivery-audits", className: "text-sm font-medium", children: t("deliveries.audits") }), (0, import_jsx_runtime11.jsx)("ul", { className: "space-y-2", children: detail.retryAudits.map((audit) => (0, import_jsx_runtime11.jsxs)("li", { className: "rounded-lg border p-3 text-sm", children: [(0, import_jsx_runtime11.jsx)("p", { className: "break-words", children: audit.resolution.reason }), (0, import_jsx_runtime11.jsx)("p", { className: "text-xs text-muted-foreground", children: formatTime(audit.resolution.requestedAt, language) })] }, audit.id)) })] }) : null, canManage && status === "failed" ? (0, import_jsx_runtime11.jsx)(RetryForm, { deliveryId: id, channel: detail.delivery.channelName, onRetried: () => {
    reload();
    onRetried();
  } }) : null, (0, import_jsx_runtime11.jsxs)(Collapsible, { children: [(0, import_jsx_runtime11.jsx)(CollapsibleTrigger, { className: "text-sm text-muted-foreground underline", children: t("templates.technical") }), (0, import_jsx_runtime11.jsx)(CollapsibleContent, { children: (0, import_jsx_runtime11.jsxs)("dl", { className: "grid grid-cols-[8rem_1fr] gap-x-3 gap-y-2 text-sm", children: [(0, import_jsx_runtime11.jsx)("dt", { className: "text-muted-foreground", children: t("deliveries.source") }), (0, import_jsx_runtime11.jsx)("dd", { className: "break-all", children: [detail.sourceType, detail.sourceReferenceId].filter(Boolean).join(" · ") }), detail.idempotencyKey ? (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [(0, import_jsx_runtime11.jsx)("dt", { className: "text-muted-foreground", children: t("deliveries.idempotencyKey") }), (0, import_jsx_runtime11.jsx)("dd", { className: "font-mono text-xs break-all", children: detail.idempotencyKey })] }) : null] }) })] })] }) : null })] });
}
function RetryForm({ deliveryId, channel, onRetried }) {
  const api = useSettingsApi();
  const { t } = useNotificationText();
  const [reason, setReason] = (0, import_react3.useState)("");
  const [busy, setBusy] = (0, import_react3.useState)(false);
  const [error, setError] = (0, import_react3.useState)(null);
  const trimmed = reason.trim();
  const submit = () => {
    if (!trimmed)
      return;
    setBusy(true);
    setError(null);
    api.retryDelivery(deliveryId, trimmed).then(() => {
      setBusy(false);
      setReason("");
      onRetried();
    }, (cause) => {
      setBusy(false);
      setError(requestFailure(cause) === "forbidden" ? t("settings.errors.forbidden") : failureMessage(cause, t("deliveries.retryFailed")));
    });
  };
  return (0, import_jsx_runtime11.jsxs)("section", { className: "space-y-3 rounded-lg border bg-muted/30 p-4", children: [(0, import_jsx_runtime11.jsx)("h3", { className: "font-medium", children: t("deliveries.retryTitle") }), (0, import_jsx_runtime11.jsxs)("label", { className: "space-y-1.5 text-sm", children: [(0, import_jsx_runtime11.jsx)("span", { className: "font-medium", children: t("deliveries.reason") }), (0, import_jsx_runtime11.jsx)(Textarea, { value: reason, maxLength: 500, required: true, rows: 3, onChange: (event) => setReason(event.target.value) })] }), error ? (0, import_jsx_runtime11.jsx)("p", { role: "alert", className: "text-sm text-destructive", children: error }) : null, (0, import_jsx_runtime11.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [(0, import_jsx_runtime11.jsx)("span", { className: "text-xs text-muted-foreground", children: t("deliveries.retryDescription", { channel }) }), (0, import_jsx_runtime11.jsx)(Button, { disabled: !trimmed || busy, onClick: submit, children: t("deliveries.retry") })] })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/settings/notification-settings-page.js
var TABS = ["channels", "kinds", "deliveries"];
var FILTER_PARAMS = ["status", "channel", "kind", "q", "range"];
function NotificationSettingsPage() {
  const { t } = useNotificationText();
  const api = useSettingsApi();
  const [loaded, reload] = useLoaded(() => api.channels(), "channels");
  const failures = loaded.state === "ready" ? loaded.data.data.reduce((count, channel) => count + channel.last24h.failed, 0) : 0;
  const [params, setParams] = useSearchParams();
  const requested = params.get("tab");
  const tab = TABS.includes(requested) ? requested : "channels";
  const update = (0, import_react4.useCallback)((change) => setParams((current) => {
    const next = new URLSearchParams(current);
    change(next);
    return next;
  }, { replace: true }), [setParams]);
  const openTab = (value, extra) => update((next) => {
    for (const key of [...FILTER_PARAMS, "kindId", "delivery"])
      next.delete(key);
    if (value === "channels")
      next.delete("tab");
    else
      next.set("tab", value);
    for (const [key, item] of Object.entries(extra ?? {}))
      next.set(key, item);
  });
  const status = params.get("status");
  const filter = {
    ...DELIVERY_OUTCOMES.includes(status) ? { status } : {},
    ...Object.fromEntries(["channel", "kind", "q", "range"].map((key) => [key, params.get(key)]).filter(([, value]) => value))
  };
  return (0, import_jsx_runtime12.jsxs)("div", { className: "w-full min-w-0 space-y-5 p-4 sm:p-6", children: [(0, import_jsx_runtime12.jsxs)("header", { className: "space-y-1", children: [(0, import_jsx_runtime12.jsx)("h1", { className: "text-xl font-semibold", children: t("settings.title") }), (0, import_jsx_runtime12.jsx)("p", { className: "text-sm text-muted-foreground", children: t("settings.description") })] }), failures > 0 && (0, import_jsx_runtime12.jsxs)("div", { className: "flex flex-wrap items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-2 text-sm text-destructive", children: [t("channels.failureSummary", { count: failures }), (0, import_jsx_runtime12.jsx)(Button, { variant: "link", size: "sm", onClick: () => openTab("deliveries", { status: "failed", range: "24h" }), children: t("channels.showFailures") })] }), (0, import_jsx_runtime12.jsxs)(Tabs, { value: tab, onValueChange: (value) => openTab(value), className: "min-w-0", children: [(0, import_jsx_runtime12.jsx)(TabsList, { variant: "line", className: "h-auto max-w-full border-b pb-1", children: TABS.map((value) => (0, import_jsx_runtime12.jsxs)(TabsTrigger, { value, children: [t(`settings.tabs.${value}`), value === "deliveries" && failures > 0 && tab !== value && (0, import_jsx_runtime12.jsx)("span", { className: "rounded-full bg-destructive/10 px-1.5 text-xs text-destructive", children: failures })] }, value)) }), (0, import_jsx_runtime12.jsx)(TabsContent, { value: "channels", className: "pt-3", children: (0, import_jsx_runtime12.jsx)(ChannelsTab, { onShowTest: (channel, q) => openTab("deliveries", { channel, q, range: "24h" }), loaded, reload, onShowDeliveries: (channel) => openTab("deliveries", { channel, status: "failed", range: "24h" }) }) }), (0, import_jsx_runtime12.jsx)(TabsContent, { value: "kinds", className: "pt-3", children: (0, import_jsx_runtime12.jsx)(NotificationKinds, { selectedId: params.get("kindId"), onSelect: (id) => update((next) => {
    if (id)
      next.set("kindId", id);
    else
      next.delete("kindId");
  }) }) }), (0, import_jsx_runtime12.jsx)(TabsContent, { value: "deliveries", className: "pt-3", children: (0, import_jsx_runtime12.jsx)(DeliveriesTab, { filter, onFilterChange: (change) => update((next) => {
    for (const key of FILTER_PARAMS) {
      const value = change[key];
      if (value)
        next.set(key, value);
      else
        next.delete(key);
    }
  }), selectedId: params.get("delivery"), onSelect: (id) => update((next) => {
    if (id)
      next.set("delivery", id);
    else
      next.delete("delivery");
  }) }) })] })] });
}
var notification_settings_page_default = NotificationSettingsPage;

export {
  NotificationKinds,
  NotificationSettingsPage,
  notification_settings_page_default
};
//# sourceMappingURL=chunk-LMZ2Y75M.js.map
