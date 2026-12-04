import {
  LoadState,
  failureMessage,
  useLoaded,
  useNotificationPreferenceSections,
  useNotificationText,
  useSettingsApi
} from "./chunk-OFLV7RCG.js";
import {
  index_parts_exports
} from "./chunk-7HUN26NV.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  Lock
} from "./chunk-LTCDQ2QN.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/preferences/notification-preferences-page.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/components/ui/switch.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Switch({ className, size = "default", ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Root, { "data-slot": "switch", "data-size": size, className: cn("peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-unchecked:bg-input dark:data-unchecked:bg-input/80 data-disabled:cursor-not-allowed data-disabled:opacity-50", className), ...props, children: (0, import_jsx_runtime.jsx)(index_parts_exports.Thumb, { "data-slot": "switch-thumb", className: "pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] dark:data-checked:bg-primary-foreground group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0 dark:data-unchecked:bg-foreground" }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/preferences/notification-preferences-page.js
var textKey = (value) => typeof value === "string" ? value : `${value.ns}:${value.key}`;
function NotificationPreferencesPage() {
  const api = useSettingsApi();
  const { t, text } = useNotificationText();
  const sections = useNotificationPreferenceSections().list();
  const [loaded, reload] = useLoaded(() => api.preferences(), "preferences");
  const [saved, setSaved] = (0, import_react.useState)();
  const [saving, setSaving] = (0, import_react.useState)(null);
  const [error, setError] = (0, import_react.useState)(null);
  const view = saved ?? (loaded.state === "ready" ? loaded.data : void 0);
  const toggle = (kind, channelType, enabled) => {
    const id = `${kind}:${channelType}`;
    setSaving(id);
    setError(null);
    api.savePreferences([{ kind, channelType, enabled }]).then((next) => {
      setSaved(next);
      setSaving(null);
    }, (cause) => {
      setSaving(null);
      setError({
        id,
        message: failureMessage(cause, t("preferences.saveFailed"))
      });
    });
  };
  const columns = view ? [
    ...view.channelTypes.filter((type) => type === "in-app"),
    ...view.channelTypes.filter((type) => type !== "in-app")
  ] : [];
  const groups = view ? [
    ...new Map(view.kinds.map((kind) => [textKey(kind.category), kind.category]))
  ].map(([key, category]) => ({
    key,
    label: text(category),
    kinds: view.kinds.filter((kind) => textKey(kind.category) === key)
  })) : [];
  const columnName = (type) => t(`channelTypes.${type}`, { defaultValue: type });
  return (0, import_jsx_runtime2.jsxs)("div", { className: "w-full min-w-0 space-y-6 p-4 sm:p-6", children: [(0, import_jsx_runtime2.jsxs)("header", { className: "space-y-1", children: [(0, import_jsx_runtime2.jsx)("h1", { className: "text-xl font-semibold", children: t("preferences.title") }), (0, import_jsx_runtime2.jsx)("p", { className: "text-sm text-muted-foreground", children: t("preferences.description") })] }), !view ? (0, import_jsx_runtime2.jsx)(LoadState, { loaded, onRetry: reload }) : view.kinds.length ? (0, import_jsx_runtime2.jsxs)("section", { className: "space-y-2", children: [(0, import_jsx_runtime2.jsx)("div", { className: "overflow-x-auto rounded-lg border", children: (0, import_jsx_runtime2.jsxs)("table", { className: "w-full text-sm", children: [(0, import_jsx_runtime2.jsx)("thead", { className: "text-xs text-muted-foreground", children: (0, import_jsx_runtime2.jsxs)("tr", { className: "border-b", children: [(0, import_jsx_runtime2.jsx)("th", { className: "px-3 py-2 text-left font-medium", children: t("preferences.notification") }), columns.map((type) => (0, import_jsx_runtime2.jsxs)("th", { className: "px-3 py-2 text-center font-medium", children: [columnName(type), type === "email" && view.email && (0, import_jsx_runtime2.jsx)("small", { className: "block font-normal", children: view.email })] }, type))] }) }), (0, import_jsx_runtime2.jsx)("tbody", { children: groups.map((group) => (0, import_jsx_runtime2.jsxs)(import_react.Fragment, { children: [(0, import_jsx_runtime2.jsx)("tr", { className: "border-b bg-muted/40", children: (0, import_jsx_runtime2.jsx)("th", { scope: "rowgroup", colSpan: columns.length + 1, className: "px-3 py-1.5 text-left text-xs font-medium text-muted-foreground", children: group.label }) }), group.kinds.map((kind) => (0, import_jsx_runtime2.jsxs)("tr", { className: "border-b last:border-b-0", children: [(0, import_jsx_runtime2.jsxs)("th", { scope: "row", className: "px-3 py-2 text-left font-normal", children: [(0, import_jsx_runtime2.jsx)("span", { className: "font-medium", children: text(kind.name) }), kind.trigger && (0, import_jsx_runtime2.jsx)("p", { className: "mt-0.5 text-xs text-muted-foreground", children: text(kind.trigger) })] }), columns.map((type) => {
    const channel = kind.channels.find((item) => item.type === type);
    const label = `${text(kind.name)} · ${columnName(type)}`;
    return (0, import_jsx_runtime2.jsxs)("td", { className: "px-3 py-2 text-center", children: [!channel ? (0, import_jsx_runtime2.jsx)("span", { className: "text-muted-foreground", children: "—" }) : channel.adjustable ? (0, import_jsx_runtime2.jsx)(Switch, { "aria-label": label, checked: channel.enabled, disabled: saving !== null, onCheckedChange: (checked) => toggle(kind.id, type, checked) }) : (0, import_jsx_runtime2.jsxs)("span", { className: "inline-flex items-center gap-1 text-xs text-muted-foreground", title: t("preferences.required"), children: [(0, import_jsx_runtime2.jsx)(Lock, { "aria-hidden": true, className: "size-3" }), (0, import_jsx_runtime2.jsx)("span", { children: t("preferences.required") })] }), (error == null ? void 0 : error.id) === `${kind.id}:${type}` && (0, import_jsx_runtime2.jsx)("p", { role: "alert", className: "mt-1 text-xs text-destructive", children: error.message })] }, type);
  })] }, kind.id))] }, group.key)) })] }) }), (0, import_jsx_runtime2.jsx)("p", { className: "text-xs text-muted-foreground", children: [
    t("preferences.requiredHint"),
    columns.includes("email") ? t("preferences.emailHint") : null,
    columns.includes("web-push") ? t("preferences.pushHint") : null
  ].filter(Boolean).join(" ") })] }) : (0, import_jsx_runtime2.jsx)("p", { role: "status", className: "rounded-lg border p-8 text-center text-sm text-muted-foreground", children: t("preferences.empty") }), sections.map((section) => (0, import_jsx_runtime2.jsx)(section.component, {}, section.key))] });
}
var notification_preferences_page_default = NotificationPreferencesPage;

export {
  NotificationPreferencesPage,
  notification_preferences_page_default
};
//# sourceMappingURL=chunk-EQRUOVJE.js.map
