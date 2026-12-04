import {
  Button,
  ContributorScope,
  INBOX_INFO_KIND,
  INBOX_PAGE_SIZE,
  INBOX_VIEWS,
  IN_APP_NOTIFICATION_CLIENT_NAMESPACE,
  IN_APP_NOTIFICATION_REALTIME_TOPIC,
  InboxDetail,
  InboxDetailHeader,
  InboxItemCard,
  InboxList,
  InboxPage,
  InboxRail,
  InboxRegistryContext,
  InboxRegistryProvider,
  InboxTypeIcon,
  Kbd,
  Spinner,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  activeCollection,
  categoriesOf,
  categoriesOfRegistry,
  categoryOf,
  collectionCategories,
  combineInboxSources,
  createInboxExtensionList,
  decisionCategory,
  defaultInboxCategories,
  defaultInboxRegistry,
  defaultInboxSource,
  defineInboxFeed,
  defineInboxRenderer,
  entriesOf,
  entryCategories,
  entryLink,
  entryUrl,
  fallbackRenderer,
  fetchInbox,
  fetchUnreadByCategory,
  fetchUnreadCount,
  freshIds,
  groupEntries,
  inboxFilterParams,
  inboxKeys,
  inboxRenderersToken,
  inboxSourceKeys,
  inboxSourcesToken,
  infoCategory,
  isSettled,
  isToday,
  kindOf,
  kindsOf,
  markInboxRead,
  mergeWaiting,
  mutateInboxItem,
  readInboxFilter,
  relativeTime,
  rendererFor,
  rendererKey,
  shownEntries,
  shownGroups,
  stepSelection,
  todayCategory,
  unreadByCategory,
  useFeedItems,
  useInboxActions,
  useInboxCategories,
  useInboxCategoryLabel,
  useInboxItems,
  useInboxNotices,
  useInboxPending,
  useInboxReadiness,
  useInboxRefresh,
  useInboxRegistry,
  useInboxRenderers,
  useInboxSource,
  useInboxUnreadByCategory,
  useInboxUnreadCount,
  useInboxWaiting,
  useProvidedInboxRegistry,
  useRendererOf,
  waitingByCategory
} from "./chunk-QGFV45U7.js";
import "./chunk-TQBUKRSU.js";
import "./chunk-QHUJBAPK.js";
import "./chunk-IBOS5OVG.js";
import "./chunk-NLW2K27X.js";
import {
  index_parts_exports
} from "./chunk-J3RXX2DV.js";
import "./chunk-EU4FQC6R.js";
import "./chunk-TZHG5GQ5.js";
import "./chunk-2JZKZ3K3.js";
import "./chunk-OBX4FE2X.js";
import "./chunk-2Y4YY6PP.js";
import "./chunk-NODYUJX3.js";
import "./chunk-3QVSVXQE.js";
import "./chunk-OF6TMT5X.js";
import "./chunk-ZVW3UY4E.js";
import "./chunk-4TROLXU5.js";
import "./chunk-6Q4QJ4QW.js";
import "./chunk-J5M4I3KQ.js";
import "./chunk-AA7ZCIPW.js";
import "./chunk-ZEFR6O4P.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-46SCIE4L.js";
import "./chunk-2JVJMQZO.js";
import "./chunk-3FPHE4II.js";
import "./chunk-5CJSOY3M.js";
import "./chunk-PYLN743F.js";
import "./chunk-EK4WHJ3E.js";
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
import {
  Inbox,
  Send
} from "./chunk-LTCDQ2QN.js";
import {
  createRealtimeRefresh
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  Link,
  useNavigate
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  ServiceProvider
} from "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-YXE6DXVM.js";
import {
  NamespaceScope,
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import "./chunk-Y2MOJ5G5.js";
import "./chunk-PGNBNOZM.js";
import "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import {
  defineAppRoutes,
  defineClientPlugin
} from "./chunk-MN5O5DO6.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __publicField,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/subscription.js
function subscribeToInboxInvalidations(realtime, target, refresh) {
  const scheduled = createRealtimeRefresh(refresh);
  const subscription = realtime.watch(IN_APP_NOTIFICATION_REALTIME_TOPIC, {
    onReady: scheduled.retry,
    onEvent: (event) => {
      if (isInboxChanged(event.payload))
        scheduled.request();
    }
  });
  target.addEventListener("focus", scheduled.request);
  return () => {
    target.removeEventListener("focus", scheduled.request);
    subscription.close();
    scheduled.close();
  };
}
function isInboxChanged(payload) {
  return typeof payload === "object" && payload !== null && "kind" in payload && payload.kind === "inbox.changed";
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/inbox-button.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/inbox-badge.js
var import_react = __toESM(require_react(), 1);
function usePendingTotal() {
  const source = useInboxSource();
  const pending = useInboxPending(source).data;
  return (0, import_react.useMemo)(() => Object.values(pending ?? {}).reduce((sum, count) => sum + (Number.isFinite(count) && count > 0 ? count : 0), 0), [pending]);
}
function useInboxBadge() {
  const source = useInboxSource();
  useInboxRefresh(source.refreshTopics);
  const pending = usePendingTotal();
  const unread = useInboxUnreadCount().data ?? 0;
  if (pending > 0)
    return { count: pending, tone: "attention" };
  return unread > 0 ? { count: unread } : void 0;
}
function createInboxButton(options) {
  function InboxHeaderButton() {
    return (0, import_react.createElement)(NamespaceScope, { ns: IN_APP_NOTIFICATION_CLIENT_NAMESPACE }, (0, import_react.createElement)(InboxButton, options));
  }
  return InboxHeaderButton;
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/ui/popover.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Popover({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Root, { "data-slot": "popover", ...props });
}
function PopoverTrigger({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Trigger, { "data-slot": "popover-trigger", ...props });
}
function PopoverContent({ className, align = "center", alignOffset = 0, side = "bottom", sideOffset = 4, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Portal, { children: (0, import_jsx_runtime.jsx)(index_parts_exports.Positioner, { align, alignOffset, side, sideOffset, className: "isolate z-50", children: (0, import_jsx_runtime.jsx)(index_parts_exports.Popup, { "data-slot": "popover-content", className: cn("z-50 flex w-72 origin-(--transform-origin) flex-col gap-2.5 rounded-lg bg-popover p-2.5 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props }) }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/inbox-button.js
var RECENT_COUNT = 6;
function InboxButton({ path }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = (0, import_react2.useState)(false);
  const navigate = useNavigate();
  const pending = usePendingTotal();
  const unread = useInboxUnreadCount().data ?? 0;
  const label = pending > 0 ? t("inboxButton.pending", { count: pending }) : unread > 0 ? t("inboxButton.unread", { count: unread }) : t("inboxButton.title");
  const pageUrl = (params) => params ? `${path}?${new URLSearchParams(params).toString()}` : path;
  const openItem = (item) => {
    setOpen(false);
    void navigate(pageUrl({ item: item.id }));
  };
  return (0, import_jsx_runtime2.jsxs)(Popover, { open, onOpenChange: setOpen, children: [(0, import_jsx_runtime2.jsxs)(Tooltip, { disabled: open, children: [(0, import_jsx_runtime2.jsx)(TooltipTrigger, { render: (0, import_jsx_runtime2.jsx)(PopoverTrigger, { render: (0, import_jsx_runtime2.jsx)(Button, { variant: "outline", size: "icon", className: "size-10 rounded-xl border-border bg-background/60 text-foreground", "aria-label": label, "data-testid": "inbox-header-button" }) }), children: (0, import_jsx_runtime2.jsx)(Inbox, {}) }), (0, import_jsx_runtime2.jsx)(TooltipContent, { side: "bottom", children: label })] }), (0, import_jsx_runtime2.jsx)(PopoverContent, { align: "end", className: "w-[min(22rem,calc(100vw-1rem))] gap-0 p-0", "aria-label": t("inboxButton.title"), children: open ? (0, import_jsx_runtime2.jsx)(InboxPopoverBody, { pending, unread, locale: i18n.language, onOpenItem: openItem, pendingUrl: pageUrl({ view: "todo" }), pageUrl: pageUrl(), onLeave: () => setOpen(false) }) : null })] });
}
function InboxPopoverBody({ pending, unread, locale, onOpenItem, pendingUrl, pageUrl, onLeave }) {
  var _a, _b;
  const { t } = useTranslation();
  const items = useInboxItems(RECENT_COUNT);
  const actions = useInboxActions();
  const recent = ((_b = (_a = items.data) == null ? void 0 : _a.pages[0]) == null ? void 0 : _b.data) ?? [];
  return (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col", "data-testid": "inbox-header-popover", children: [(0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center justify-between gap-2 border-b px-3 py-2", children: [(0, import_jsx_runtime2.jsx)("span", { className: "font-medium", children: t("inboxButton.title") }), (0, import_jsx_runtime2.jsx)(Button, { variant: "ghost", size: "sm", disabled: unread === 0 || actions.pending, onClick: () => void actions.readAll().catch(() => void 0), children: t("inbox.readAll") })] }), pending > 0 ? (0, import_jsx_runtime2.jsxs)(Link, { to: pendingUrl, onClick: onLeave, className: "flex items-center justify-between gap-2 border-b bg-amber-50 px-3 py-2 text-amber-900 hover:bg-amber-100 dark:bg-amber-950/40 dark:text-amber-200", children: [(0, import_jsx_runtime2.jsx)("span", { children: t("inbox.views.todo") }), (0, import_jsx_runtime2.jsx)("span", { className: "rounded-full bg-amber-500 px-1.5 text-xs font-medium text-white tabular-nums", children: pending })] }) : null, (0, import_jsx_runtime2.jsx)("div", { className: "max-h-80 overflow-y-auto", "aria-label": t("inboxButton.recent"), children: items.isPending ? (0, import_jsx_runtime2.jsx)("p", { className: "px-3 py-6 text-center text-muted-foreground", children: t("common.loading") }) : recent.length === 0 ? (0, import_jsx_runtime2.jsx)("p", { className: "px-3 py-6 text-center text-muted-foreground", children: t("inboxButton.empty") }) : (0, import_jsx_runtime2.jsx)("ul", { className: "divide-y", children: recent.map((item) => (0, import_jsx_runtime2.jsx)("li", { children: (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "flex w-full items-start gap-2 px-3 py-2 text-left hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:outline-none", onClick: () => onOpenItem(item), children: [(0, import_jsx_runtime2.jsx)("span", { "aria-hidden": true, className: cn("mt-1.5 size-2 shrink-0 rounded-full", item.readAt ? "bg-transparent" : "bg-primary") }), (0, import_jsx_runtime2.jsxs)("span", { className: "min-w-0 flex-1", children: [(0, import_jsx_runtime2.jsx)("span", { className: cn("block truncate", item.readAt ? "text-muted-foreground" : "font-medium"), children: item.title }), (0, import_jsx_runtime2.jsx)("span", { className: "block text-xs text-muted-foreground", children: relativeTime(item.createdAt, locale) })] })] }) }, item.id)) }) }), (0, import_jsx_runtime2.jsx)(Link, { to: pageUrl, onClick: onLeave, className: "border-t px-3 py-2 text-center text-primary hover:bg-muted/60", children: t("inboxButton.viewAll") })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/decision-actions-bar.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
var import_react3 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/ui/textarea.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
function Textarea({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)("textarea", { "data-slot": "textarea", className: cn("flex field-sizing-content min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/decision-actions-bar.js
function DecisionActionsBar({ itemTitle, pending, disabled, onRun, labels }) {
  const { t } = useTranslation();
  const [commenting, setCommenting] = (0, import_react3.useState)(null);
  const [comment, setComment] = (0, import_react3.useState)("");
  const label = (decision) => (labels == null ? void 0 : labels[decision]) ?? (decision === "approve" ? t("inbox.request.approve", { defaultValue: "Approve" }) : t("inbox.request.reject", { defaultValue: "Reject" }));
  function reset() {
    setCommenting(null);
    setComment("");
  }
  function send() {
    if (!commenting || !comment.trim())
      return;
    onRun(commenting, comment.trim());
    reset();
  }
  if (commenting)
    return (0, import_jsx_runtime4.jsxs)("div", { className: "w-full space-y-2", "data-commenting": commenting, children: [(0, import_jsx_runtime4.jsx)(Textarea, { value: comment, rows: 3, autoFocus: true, placeholder: t("inbox.request.commentPlaceholder", {
      defaultValue: "Write something…"
    }), "aria-label": t("inbox.request.commentFor", {
      action: label(commenting),
      title: itemTitle,
      defaultValue: "{{action}}: {{title}}"
    }), onChange: (event) => setComment(event.target.value), onKeyDown: (event) => {
      if (isSubmitEnter(event)) {
        event.preventDefault();
        send();
      }
      if (event.key === "Escape") {
        event.stopPropagation();
        reset();
      }
    } }), (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center justify-end gap-2", children: [(0, import_jsx_runtime4.jsx)(SubmitHint, {}), (0, import_jsx_runtime4.jsx)(Button, { variant: "outline", onClick: reset, children: t("inbox.cancel", { defaultValue: "Cancel" }) }), (0, import_jsx_runtime4.jsxs)(Button, { disabled: disabled || !comment.trim(), onClick: send, children: [(0, import_jsx_runtime4.jsx)(Send, { "data-icon": "inline-start" }), label(commenting)] })] })] });
  return (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime4.jsxs)(Button, { disabled: disabled || pending !== null, "data-action": "approve", onClick: () => onRun("approve", ""), children: [pending === "approve" ? (0, import_jsx_runtime4.jsx)(Spinner, { "data-icon": "inline-start" }) : null, label("approve")] }), (0, import_jsx_runtime4.jsxs)(Button, { variant: "outline", disabled: disabled || pending !== null, "data-action": "reject", onClick: () => setCommenting("reject"), children: [pending === "reject" ? (0, import_jsx_runtime4.jsx)(Spinner, { "data-icon": "inline-start" }) : null, label("reject")] })] });
}
function isSubmitEnter(event) {
  return event.key === "Enter" && !event.shiftKey && !event.altKey && !event.nativeEvent.isComposing && event.keyCode !== 229;
}
function SubmitHint() {
  const { t } = useTranslation();
  return (0, import_jsx_runtime4.jsxs)("span", { className: "mr-auto inline-flex items-center gap-1 text-xs text-muted-foreground", children: [(0, import_jsx_runtime4.jsx)(Kbd, { children: "Enter" }), t("inbox.request.quickSend", { defaultValue: "to send" }), (0, import_jsx_runtime4.jsx)(Kbd, { className: "ml-2", children: "Shift" }), (0, import_jsx_runtime4.jsx)(Kbd, { children: "Enter" }), t("inbox.request.newLine", { defaultValue: "for a new line" })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/locales/index.js
var locales = {
  "en-US": () => import("./en-US-LTWB7MKM.js"),
  "zh-CN": () => import("./zh-CN-ADVJTE2W.js"),
  "zh-TW": () => import("./zh-TW-B6QYQW5T.js"),
  "ja-JP": () => import("./ja-JP-HDG5Q3JW.js"),
  "es-ES": () => import("./es-ES-F2BGGXF6.js"),
  "pt-BR": () => import("./pt-BR-YE23YF2K.js"),
  "fr-FR": () => import("./fr-FR-GO4X4FCR.js"),
  "de-DE": () => import("./de-DE-TKDVUVSX.js"),
  "vi-VN": () => import("./vi-VN-F4ENV3QS.js"),
  "id-ID": () => import("./id-ID-L7JBWWVU.js"),
  "ru-RU": () => import("./ru-RU-A6TXFNUM.js"),
  "ko-KR": () => import("./ko-KR-FRCJILDV.js")
};
var locales_default = locales;

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/service-provider.js
var InAppNotificationClientServiceProvider = class extends ServiceProvider {
  constructor() {
    super(...arguments);
    __publicField(this, "name", "@nocobase/app-plugin-notification-in-app/client");
  }
  register() {
    this.app.container.singleton(inboxRenderersToken, () => createInboxExtensionList());
    this.app.container.singleton(inboxSourcesToken, () => createInboxExtensionList());
  }
};
var serviceProviders = [
  InAppNotificationClientServiceProvider
];
var service_provider_default = serviceProviders;

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/plugin.js
var INBOX_ROUTE_NAME = "inbox";
var INBOX_ROUTE_ID = "@nocobase/app-plugin-notification-in-app:inbox";
var INBOX_HEADER_ACTION_NAME = "inbox";
var DEFAULT_INBOX_PATH = "/inbox";
function inboxPath(options) {
  return (options == null ? void 0 : options.inboxPath) ?? DEFAULT_INBOX_PATH;
}
var notificationInApp = defineClientPlugin({
  packageName: "@nocobase/app-plugin-notification-in-app",
  locales: locales_default,
  serviceProviders: service_provider_default,
  routes: (options) => defineAppRoutes([
    {
      // Each person's own messages only: the API answers nobody else's, so the page needs no grant of its own.
      auth: "required",
      authz: "skip",
      name: INBOX_ROUTE_NAME,
      path: inboxPath(options),
      componentLoader: () => import("./inbox-RLO2IOQN.js")
    }
  ], { disabled: options.inboxRoute === false }),
  headerActions: (options) => options.headerButton === false ? [] : [
    {
      name: INBOX_HEADER_ACTION_NAME,
      order: 100,
      component: createInboxButton({ path: inboxPath(options) }),
      badge: useInboxBadge
    }
  ]
});
var plugin_default = notificationInApp;
export {
  ContributorScope,
  DecisionActionsBar,
  INBOX_HEADER_ACTION_NAME,
  INBOX_INFO_KIND,
  INBOX_PAGE_SIZE,
  INBOX_ROUTE_ID,
  INBOX_ROUTE_NAME,
  INBOX_VIEWS,
  IN_APP_NOTIFICATION_CLIENT_NAMESPACE,
  InAppNotificationClientServiceProvider,
  InboxButton,
  InboxDetail,
  InboxDetailHeader,
  InboxItemCard,
  InboxList,
  InboxPage,
  InboxRail,
  InboxRegistryContext,
  InboxRegistryProvider,
  InboxTypeIcon,
  activeCollection,
  categoriesOf,
  categoriesOfRegistry,
  categoryOf,
  collectionCategories,
  combineInboxSources,
  createInboxButton,
  createInboxExtensionList,
  decisionCategory,
  plugin_default as default,
  defaultInboxCategories,
  defaultInboxRegistry,
  defaultInboxSource,
  defineInboxFeed,
  defineInboxRenderer,
  entriesOf,
  entryCategories,
  entryLink,
  entryUrl,
  fallbackRenderer,
  fetchInbox,
  fetchUnreadByCategory,
  fetchUnreadCount,
  freshIds,
  groupEntries,
  inboxFilterParams,
  inboxKeys,
  inboxRenderersToken,
  inboxSourceKeys,
  inboxSourcesToken,
  infoCategory,
  isSettled,
  isToday,
  kindOf,
  kindsOf,
  markInboxRead,
  mergeWaiting,
  mutateInboxItem,
  readInboxFilter,
  relativeTime,
  rendererFor,
  rendererKey,
  shownEntries,
  shownGroups,
  stepSelection,
  subscribeToInboxInvalidations,
  todayCategory,
  unreadByCategory,
  useFeedItems,
  useInboxActions,
  useInboxBadge,
  useInboxCategories,
  useInboxCategoryLabel,
  useInboxItems,
  useInboxNotices,
  useInboxPending,
  useInboxReadiness,
  useInboxRefresh,
  useInboxRegistry,
  useInboxRenderers,
  useInboxSource,
  useInboxUnreadByCategory,
  useInboxUnreadCount,
  useInboxWaiting,
  usePendingTotal,
  useProvidedInboxRegistry,
  useRendererOf,
  waitingByCategory
};
//# sourceMappingURL=@nocobase_app-plugin-notification-in-app_client.js.map
