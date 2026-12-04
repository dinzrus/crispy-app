import {
  useRender
} from "./chunk-MC4DWAH6.js";
import {
  useCan
} from "./chunk-GEU5ZPXO.js";
import {
  Button
} from "./chunk-CVDRQ7NQ.js";
import {
  cva
} from "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  mergeProps
} from "./chunk-TTCQWARG.js";
import {
  ApiClientError,
  useApiClient,
  useClientApplication
} from "./chunk-6C2YBHAY.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  createServiceToken
} from "./chunk-2TJ5XQQR.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/shared/access.js
var NOTIFICATION_SETTINGS_ID = "notification";
var NOTIFICATION_SETTINGS_ACTIONS = ["read", "manage"];
var NOTIFICATION_SETTINGS_RESOURCE = { type: "settings", id: NOTIFICATION_SETTINGS_ID };

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/components/ui/button.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var buttonVariants = cva("group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:bg-primary/80",
      outline: "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
      secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
      ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
      destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
      link: "text-primary underline-offset-4 hover:underline"
    },
    size: {
      default: "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
      sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
      lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      icon: "size-8",
      "icon-xs": "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
      "icon-sm": "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
      "icon-lg": "size-9"
    }
  },
  defaultVariants: {
    variant: "default",
    size: "default"
  }
});
function Button2({ className, variant = "default", size = "default", ...props }) {
  return (0, import_jsx_runtime.jsx)(Button, { "data-slot": "button", className: cn(buttonVariants({ variant, size, className })), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/text.js
var NOTIFICATION_NAMESPACE = "@nocobase/app-plugin-notification";
function useNotificationText() {
  const { t, i18n } = useTranslation(NOTIFICATION_NAMESPACE);
  const translate = t;
  const text = (value) => typeof value === "string" ? value : translate(value.key, {
    ns: value.ns,
    defaultValue: value.defaultValue
  });
  return { t: translate, text, language: i18n.language };
}
function requestFailure(cause) {
  if (cause instanceof ApiClientError && cause.status === 403)
    return "forbidden";
  if (cause instanceof ApiClientError && cause.status === 404)
    return "notFound";
  return "failed";
}
function failureMessage(cause, fallback) {
  return cause instanceof ApiClientError && cause.message ? cause.message : fallback;
}
function formatTime(value, locale) {
  if (!value)
    return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString(locale || "en-US", {
    dateStyle: "medium",
    timeStyle: "medium"
  });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/settings/api.js
var DELIVERY_OUTCOMES = [
  "failed",
  "retrying",
  "unknown",
  "pending",
  "accepted"
];
var segment = (value) => encodeURIComponent(value);
function notificationSettingsApi(api) {
  const data = async (options) => (await api.request(options)).data;
  return {
    channels: () => api.request({ path: "notifications/channels" }),
    testChannel: (name) => data({
      path: `notifications/channels/${segment(name)}/test`,
      method: "POST"
    }),
    kinds: () => data({ path: "notifications/kinds" }),
    kind: (id) => data({ path: `notifications/kinds/${segment(id)}` }),
    previewKind: (id, locale) => data({
      path: `notifications/kinds/${segment(id)}/preview`,
      method: "POST",
      json: { locale }
    }),
    deliveries(filter, pageToken) {
      const query = { pageSize: 50 };
      for (const [key, value] of Object.entries(filter))
        if (typeof value === "string" && value)
          query[key] = value;
      if (pageToken)
        query.pageToken = pageToken;
      return api.request({ path: "notifications/deliveries", query });
    },
    delivery: (id) => data({ path: `notifications/deliveries/${segment(id)}` }),
    retryDelivery: (id, reason) => data({
      path: `notifications/deliveries/${segment(id)}/retry`,
      method: "POST",
      json: { reason }
    }),
    preferences: () => data({ path: "notifications/preferences" }),
    savePreferences: (items) => data({
      path: "notifications/preferences",
      method: "PUT",
      json: { items }
    })
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/extensions.js
var notificationChannelTypesToken = createServiceToken("@nocobase/app-plugin-notification/client/channel-types");
var notificationPreferenceSectionsToken = createServiceToken("@nocobase/app-plugin-notification/client/preference-sections");
function keyedRegistry(keyOf, what) {
  const entries = /* @__PURE__ */ new Map();
  return {
    register(entry) {
      const key = keyOf(entry);
      if (entries.has(key))
        throw new Error(`A notification ${what} "${key}" is registered.`);
      entries.set(key, entry);
      return () => {
        if (entries.get(key) === entry)
          entries.delete(key);
      };
    },
    get: (key) => entries.get(key),
    list: () => [...entries.values()]
  };
}
function createNotificationChannelTypeRegistry(initial = []) {
  const registry = keyedRegistry((display) => display.type, "channel type");
  for (const display of initial)
    registry.register(display);
  return registry;
}
function createNotificationPreferenceSectionRegistry() {
  const registry = keyedRegistry((section) => section.key, "preference section");
  return {
    register: (section) => registry.register(section),
    list: () => registry.list().map((section, index) => ({ section, index })).sort((a, b) => (a.section.order ?? 0) - (b.section.order ?? 0) || a.index - b.index).map(({ section }) => section)
  };
}
var emptyChannelTypes = createNotificationChannelTypeRegistry();
var emptySections = createNotificationPreferenceSectionRegistry();
function useNotificationChannelTypes() {
  const { services } = useClientApplication();
  return services.has(notificationChannelTypesToken) ? services.resolve(notificationChannelTypesToken) : emptyChannelTypes;
}
function useNotificationPreferenceSections() {
  const { services } = useClientApplication();
  return services.has(notificationPreferenceSectionsToken) ? services.resolve(notificationPreferenceSectionsToken) : emptySections;
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/settings/hooks.js
var import_react = __toESM(require_react(), 1);
function useSettingsApi() {
  const api = useApiClient();
  return (0, import_react.useMemo)(() => notificationSettingsApi(api), [api]);
}
function useCanManageNotifications() {
  return useCan({ resource: NOTIFICATION_SETTINGS_RESOURCE, action: "manage" }).can;
}
function useLoaded(load, key) {
  const [revision, setRevision] = (0, import_react.useState)(0);
  const [result, setResult] = (0, import_react.useState)();
  const reload = (0, import_react.useCallback)(() => setRevision((value) => value + 1), []);
  const id = `${key}#${revision}`;
  const loadRef = (0, import_react.useRef)(load);
  (0, import_react.useLayoutEffect)(() => {
    loadRef.current = load;
  });
  (0, import_react.useEffect)(() => {
    let current = true;
    loadRef.current().then((data) => {
      if (current)
        setResult({ key: id, value: { state: "ready", data } });
    }, (cause) => {
      if (current)
        setResult({
          key: id,
          value: { state: "error", error: requestFailure(cause) }
        });
    });
    return () => {
      current = false;
    };
  }, [id]);
  return [
    (result == null ? void 0 : result.key) === id ? result.value : { state: "loading" },
    reload
  ];
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/settings/shared.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/components/ui/badge.js
var badgeVariants = cva("group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
      secondary: "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
      destructive: "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
      outline: "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
      ghost: "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
      link: "text-primary underline-offset-4 hover:underline"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function Badge({ className, variant = "default", render, ...props }) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps({
      className: cn(badgeVariants({ variant }), className)
    }, props),
    render,
    state: {
      slot: "badge",
      variant
    }
  });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification@2.0.0-beta.14_b065ce1ce42168ae2b8a1eca1e255649/node_modules/@nocobase/app-plugin-notification/dist/client/settings/shared.js
function LoadState({ loaded, onRetry }) {
  const { t } = useNotificationText();
  if (loaded.state === "loading")
    return (0, import_jsx_runtime2.jsx)("p", { role: "status", className: "py-6 text-sm text-muted-foreground", children: t("settings.loading") });
  return (0, import_jsx_runtime2.jsxs)("div", { role: "alert", className: "space-y-3 rounded-lg border p-6 text-sm", children: [(0, import_jsx_runtime2.jsx)("p", { children: t(`settings.errors.${loaded.error}`) }), loaded.error === "failed" ? (0, import_jsx_runtime2.jsx)(Button2, { variant: "outline", onClick: onRetry, children: t("settings.retryLoad") }) : null] });
}
var STATUS_VARIANT = {
  accepted: "secondary",
  completed: "secondary",
  failed: "destructive",
  partial: "destructive",
  unknown: "outline",
  retrying: "outline"
};
function StatusBadge({ status }) {
  const { t } = useNotificationText();
  return (0, import_jsx_runtime2.jsx)(Badge, { variant: STATUS_VARIANT[status] ?? "outline", className: status === "retrying" || status === "unknown" ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300" : void 0, children: t(`status.${status}`, { defaultValue: status }) });
}

export {
  NOTIFICATION_SETTINGS_ID,
  NOTIFICATION_SETTINGS_ACTIONS,
  NOTIFICATION_SETTINGS_RESOURCE,
  Button2 as Button,
  Badge,
  useNotificationText,
  requestFailure,
  failureMessage,
  formatTime,
  DELIVERY_OUTCOMES,
  notificationSettingsApi,
  notificationChannelTypesToken,
  notificationPreferenceSectionsToken,
  createNotificationChannelTypeRegistry,
  createNotificationPreferenceSectionRegistry,
  useNotificationChannelTypes,
  useNotificationPreferenceSections,
  useSettingsApi,
  useCanManageNotifications,
  useLoaded,
  LoadState,
  StatusBadge
};
//# sourceMappingURL=chunk-OFLV7RCG.js.map
