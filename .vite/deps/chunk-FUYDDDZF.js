import {
  Alert,
  Button
} from "./chunk-J7DYEUUH.js";
import {
  index_parts_exports as index_parts_exports2
} from "./chunk-EU4FQC6R.js";
import {
  index_parts_exports
} from "./chunk-5CJSOY3M.js";
import {
  cva
} from "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  Check,
  CircleAlert,
  EllipsisVertical,
  Inbox,
  LockKeyhole,
  LogIn,
  RefreshCw,
  SearchX,
  X
} from "./chunk-LTCDQ2QN.js";
import {
  usePendingFeedback
} from "./chunk-6C2YBHAY.js";
import {
  Link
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

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/row-actions.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/ui/dropdown-menu.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function DropdownMenu({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports2.Root, { "data-slot": "dropdown-menu", ...props });
}
function DropdownMenuTrigger({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports2.Trigger, { "data-slot": "dropdown-menu-trigger", ...props });
}
function DropdownMenuContent({ align = "start", alignOffset = 0, side = "bottom", sideOffset = 4, className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports2.Portal, { children: (0, import_jsx_runtime.jsx)(index_parts_exports2.Positioner, { className: "isolate z-50 outline-none", align, alignOffset, side, sideOffset, children: (0, import_jsx_runtime.jsx)(index_parts_exports2.Popup, { "data-slot": "dropdown-menu-content", className: cn("z-50 max-h-(--available-height) w-(--anchor-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:overflow-hidden data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props }) }) });
}
function DropdownMenuGroup({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports2.Group, { "data-slot": "dropdown-menu-group", ...props });
}
function DropdownMenuLabel({ className, inset, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports2.GroupLabel, { "data-slot": "dropdown-menu-label", "data-inset": inset, className: cn("px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:pl-7", className), ...props });
}
function DropdownMenuItem({ className, inset, variant = "default", ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports2.Item, { "data-slot": "dropdown-menu-item", "data-inset": inset, "data-variant": variant, className: cn("group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive", className), ...props });
}
function DropdownMenuRadioGroup({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports2.RadioGroup, { "data-slot": "dropdown-menu-radio-group", ...props });
}
function DropdownMenuRadioItem({ className, children, inset, ...props }) {
  return (0, import_jsx_runtime.jsxs)(index_parts_exports2.RadioItem, { "data-slot": "dropdown-menu-radio-item", "data-inset": inset, className: cn("relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: [(0, import_jsx_runtime.jsx)("span", { className: "pointer-events-none absolute right-2 flex items-center justify-center", "data-slot": "dropdown-menu-radio-item-indicator", children: (0, import_jsx_runtime.jsx)(index_parts_exports2.RadioItemIndicator, { children: (0, import_jsx_runtime.jsx)(Check, {}) }) }), children] });
}
function DropdownMenuSeparator({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports2.Separator, { "data-slot": "dropdown-menu-separator", className: cn("-mx-1 my-1 h-px bg-border", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/row-actions.js
function stop(event) {
  event.stopPropagation();
}
function RowActions({ label, actions, exposed = [] }) {
  const available = actions.filter((action) => Boolean(action));
  const outside = available.filter((action) => exposed.includes(action.key));
  const inside = available.filter((action) => !exposed.includes(action.key));
  const regular = inside.filter((action) => !action.destructive);
  const destructive = inside.filter((action) => action.destructive);
  if (available.length === 0)
    return null;
  return (0, import_jsx_runtime2.jsxs)("div", { "data-slot": "row-actions", className: "flex items-center justify-end gap-1 whitespace-nowrap", onClick: stop, children: [outside.map((action) => (0, import_jsx_runtime2.jsx)(Button, { variant: action.destructive ? "destructive" : "ghost", size: "sm", disabled: action.disabled, onClick: action.onClick, ...action.render ? { render: action.render, nativeButton: false } : {}, children: action.label }, action.key)), inside.length > 0 ? (0, import_jsx_runtime2.jsxs)(DropdownMenu, { children: [(0, import_jsx_runtime2.jsx)(DropdownMenuTrigger, { render: (0, import_jsx_runtime2.jsx)(Button, { variant: "ghost", size: "icon-sm", "aria-label": label }), children: (0, import_jsx_runtime2.jsx)(EllipsisVertical, {}) }), (0, import_jsx_runtime2.jsxs)(DropdownMenuContent, { align: "end", className: "w-auto min-w-40", children: [regular.length > 0 ? (0, import_jsx_runtime2.jsx)(DropdownMenuGroup, { children: regular.map((action) => (0, import_jsx_runtime2.jsx)(RowActionItem, { action }, action.key)) }) : null, regular.length > 0 && destructive.length > 0 ? (0, import_jsx_runtime2.jsx)(DropdownMenuSeparator, {}) : null, destructive.length > 0 ? (0, import_jsx_runtime2.jsx)(DropdownMenuGroup, { children: destructive.map((action) => (0, import_jsx_runtime2.jsx)(RowActionItem, { action }, action.key)) }) : null] })] }) : (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": "true", className: "size-7 shrink-0" })] });
}
function RowActionItem({ action }) {
  return (0, import_jsx_runtime2.jsx)(DropdownMenuItem, { variant: action.destructive ? "destructive" : "default", disabled: action.disabled, onClick: action.onClick, render: action.render, children: action.label });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/list-feedback.js
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/loading.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/brand-loading-mark.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/brand-mark-geometry.js
var BRAND_MARK_TRANSLATE = "translate(0 -6.401886463165283)";
var BRAND_MARK_PATH = "M99.876 55.369c-.025-.045-.076-.072-.109-.111-.066-.078-.125-.168-.217-.221l-.014-.008-.001-.002h-.001L80.368 43.648v-24.67a.92.92 0 0 0-.124-.459c-.026-.045-.075-.072-.108-.111-.066-.08-.126-.168-.218-.221l-.014-.008-.001-.002h-.002L60.286 6.531a.92.92 0 0 0-.94 0L20.099 29.834h-.002l-.001.002-.014.006c-.092.055-.151.143-.218.221-.033.041-.082.068-.108.113a.907.907 0 0 0-.124.457v1.361L.466 43.373H.465l-.001.002c-.098.055-.162.143-.23.227-.034.041-.084.068-.109.113a.898.898 0 0 0-.125.457v25.195c0 .324.171.625.45.791l39.264 23.311c.002.002.006 0 .008.002l.007.008a.924.924 0 0 0 .911 0c.003-.002.004-.006.008-.008.001-.002.005 0 .007-.002l19.161-11.377 19.162 11.377c.002.002.006 0 .008.002.004.002.004.006.007.008a.924.924 0 0 0 .911 0c.003-.002.004-.006.008-.008.002-.002.005 0 .007-.002L99.55 81.812a.916.916 0 0 0 .45-.791V55.828a.92.92 0 0 0-.124-.459zM41.104 65.867V42.812l37.424-22.219v23.055L41.104 65.867zM59.815 8.391l17.83 10.588L59.82 29.561 40.185 41.219l-17.83-10.586 37.46-22.242zM39.264 42.812V65.866L21.472 55.305V32.248l17.792 10.564z";

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/brand-loading-mark.js
function BrandLoadingMark({ className, ...props }) {
  return (0, import_jsx_runtime3.jsxs)("svg", { "aria-hidden": "true", focusable: "false", viewBox: "0 0 64 64", className: cn("size-12 shrink-0 text-primary", className), fill: "none", ...props, children: [(0, import_jsx_runtime3.jsx)("circle", { cx: "32", cy: "32", r: "28", stroke: "currentColor", strokeWidth: "2", opacity: ".12" }), (0, import_jsx_runtime3.jsx)("g", { className: "origin-center motion-safe:animate-spin", children: (0, import_jsx_runtime3.jsx)("path", { d: "M32 4a28 28 0 0 1 28 28", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round" }) }), (0, import_jsx_runtime3.jsx)("g", { transform: "translate(15 17.176475219726562) scale(.34)", fill: "currentColor", children: (0, import_jsx_runtime3.jsx)("g", { transform: BRAND_MARK_TRANSLATE, children: (0, import_jsx_runtime3.jsx)("path", { d: BRAND_MARK_PATH }) }) })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/loading.js
function Loading({ className, fullscreen = false, pending = true, identity, label, longWaitLabel, ...props }) {
  const { t } = useTranslation();
  const feedback2 = usePendingFeedback(pending, identity);
  const loadingLabel = label ?? t("status.loading", { defaultValue: "Loading" });
  const waitingLabel = longWaitLabel ?? t("pendingFeedback.longWait", {
    defaultValue: "This is taking longer than usual. You can keep waiting."
  });
  const message = feedback2.longWaiting ? waitingLabel : loadingLabel;
  return (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("div", { ...props, "data-slot": "loading", "aria-busy": pending, className: cn("flex flex-col items-center justify-center", fullscreen && "min-h-svh w-full bg-background", className), children: (0, import_jsx_runtime4.jsxs)("div", { "aria-hidden": "true", className: cn("flex flex-col items-center gap-3 text-center", !feedback2.visible && "invisible"), children: [(0, import_jsx_runtime4.jsx)(BrandLoadingMark, {}), (0, import_jsx_runtime4.jsxs)("span", { className: "grid text-sm text-muted-foreground", children: [(0, import_jsx_runtime4.jsx)("span", { className: cn("col-start-1 row-start-1", feedback2.longWaiting && "invisible"), children: loadingLabel }), (0, import_jsx_runtime4.jsx)("span", { className: cn("col-start-1 row-start-1", !feedback2.longWaiting && "invisible"), children: waitingLabel })] })] }) }), feedback2.visible && (0, import_jsx_runtime4.jsx)("span", { role: "status", "aria-live": "polite", "aria-label": message, className: "sr-only", children: message })] });
}
function RefreshIndicator({ pending, identity, label, longWaitLabel, className }) {
  const { t } = useTranslation();
  const feedback2 = usePendingFeedback(pending, identity);
  if (!feedback2.visible)
    return null;
  const message = feedback2.longWaiting ? longWaitLabel ?? t("pendingFeedback.longWait", {
    defaultValue: "This is taking longer than usual. You can keep waiting."
  }) : label ?? t("status.refreshing", { defaultValue: "Refreshing" });
  return (0, import_jsx_runtime4.jsxs)("div", { "data-slot": "refresh-indicator", className: cn("pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-col items-end", className), children: [(0, import_jsx_runtime4.jsx)("div", { "aria-hidden": "true", className: "h-0.5 w-full bg-primary/70 motion-safe:animate-pulse" }), feedback2.longWaiting && (0, import_jsx_runtime4.jsx)("span", { "aria-hidden": "true", className: "m-2 max-w-[calc(100%-1rem)] rounded-md border border-border bg-popover px-2 py-1 text-xs text-muted-foreground shadow-sm", children: message }), (0, import_jsx_runtime4.jsx)("span", { role: "status", "aria-live": "polite", "aria-label": message, className: "sr-only", children: message })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/pending-button.js
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
function PendingButton({ busy, identity, pendingLabel, longWaitLabel, children, ref, disabled, className, "aria-label": ariaLabel, ...props }) {
  const { t } = useTranslation();
  const anchorRef = (0, import_react.useRef)(null);
  (0, import_react.useImperativeHandle)(ref, () => anchorRef.current, []);
  const feedback2 = usePendingFeedback(busy, identity);
  const label = pendingLabel ?? t("pendingFeedback.working", { defaultValue: "Working…" });
  const message = feedback2.longWaiting ? longWaitLabel ?? t("pendingFeedback.longWait", {
    defaultValue: "This is taking longer than usual. You can keep waiting."
  }) : label;
  return (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [(0, import_jsx_runtime5.jsx)(Button, { ...props, ref: anchorRef, disabled: disabled || busy, "aria-busy": busy, "aria-label": feedback2.visible ? label : ariaLabel, className: cn("motion-reduce:transition-none", className), children: (0, import_jsx_runtime5.jsxs)("span", { className: "grid", children: [(0, import_jsx_runtime5.jsx)("span", { className: cn("col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5", feedback2.visible && "invisible"), "aria-hidden": feedback2.visible || void 0, children }), (0, import_jsx_runtime5.jsxs)("span", { className: cn("col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5", !feedback2.visible && "invisible"), "aria-hidden": "true", children: [(0, import_jsx_runtime5.jsx)(BrandLoadingMark, { className: "size-4 text-current" }), label] })] }) }), (0, import_jsx_runtime5.jsx)(index_parts_exports.Root, { open: feedback2.longWaiting, children: (0, import_jsx_runtime5.jsx)(index_parts_exports.Portal, { children: (0, import_jsx_runtime5.jsx)(index_parts_exports.Positioner, {
    anchor: anchorRef,
    side: "top",
    sideOffset: 8,
    collisionPadding: 12,
    // The hint only explains the wait; it must not block the controls it covers.
    className: "pointer-events-none z-50",
    children: (0, import_jsx_runtime5.jsx)(index_parts_exports.Popup, { "data-slot": "pending-hint", "aria-hidden": "true", className: "max-w-64 rounded-md bg-foreground px-3 py-2 text-xs text-background shadow-md", children: message })
  }) }) }), feedback2.visible && (0, import_jsx_runtime5.jsx)("span", { className: "sr-only", role: "status", "aria-live": "polite", children: message })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/ui/empty.js
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
function Empty({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)("div", { "data-slot": "empty", className: cn("flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-xl border-dashed p-6 text-center text-balance", className), ...props });
}
var emptyMediaVariants = cva("mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function EmptyMedia({ className, variant = "default", ...props }) {
  return (0, import_jsx_runtime6.jsx)("div", { "data-slot": "empty-icon", "data-variant": variant, className: cn(emptyMediaVariants({ variant, className })), ...props });
}
function EmptyTitle({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)("div", { "data-slot": "empty-title", className: cn("font-heading text-sm font-medium tracking-tight", className), ...props });
}
function EmptyDescription({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)("div", { "data-slot": "empty-description", className: cn("text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", className), ...props });
}
function EmptyContent({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)("div", { "data-slot": "empty-content", className: cn("flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/list-feedback.js
var feedback = {
  empty: ["listFeedback.empty", "No data yet", Inbox],
  "no-results": ["listFeedback.noResults", "No results", SearchX],
  forbidden: ["listFeedback.forbidden", "Access denied", LockKeyhole],
  unauthenticated: ["listFeedback.unauthenticated", "Session expired", LogIn],
  failed: ["listFeedback.failed", "Unable to load list", CircleAlert]
};
function ListFeedbackActions({ state, onClear, filtered = false, onRetry, busy = false }) {
  const { t } = useTranslation();
  const clear = onClear && (state === "no-results" || filtered && state !== "forbidden" && state !== "unauthenticated") ? (0, import_jsx_runtime7.jsxs)(Button, { variant: "outline", onClick: onClear, children: [(0, import_jsx_runtime7.jsx)(X, { "aria-hidden": "true" }), t("listFeedback.clear", { defaultValue: "Clear filters" })] }) : null;
  if ((state === "failed" || state === "refresh-failed") && onRetry) {
    return (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [clear, (0, import_jsx_runtime7.jsxs)(PendingButton, { variant: "outline", busy, pendingLabel: t("listFeedback.retrying", {
      defaultValue: "Retrying…"
    }), onClick: onRetry, children: [(0, import_jsx_runtime7.jsx)(RefreshCw, { "aria-hidden": "true" }), t("listFeedback.retry", { defaultValue: "Retry" })] })] });
  }
  if (state === "unauthenticated") {
    return (0, import_jsx_runtime7.jsxs)(Button, { variant: "outline", nativeButton: false, render: (0, import_jsx_runtime7.jsx)(Link, { to: "/login" }), children: [(0, import_jsx_runtime7.jsx)(LogIn, { "aria-hidden": "true" }), t("listFeedback.signIn", { defaultValue: "Sign in" })] });
  }
  return clear;
}
function ListFeedback({ state, children, empty, emptyAction, identity }) {
  const { t } = useTranslation();
  if (state === "ready") {
    return (0, import_jsx_runtime7.jsx)(import_react2.Fragment, { children }, "list-feedback-content");
  }
  if (state === "refresh-failed") {
    return (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [(0, import_jsx_runtime7.jsxs)(Alert, { className: "flex min-w-0 items-center gap-2 border-border px-3 py-2 text-sm", role: "alert", children: [(0, import_jsx_runtime7.jsx)(CircleAlert, { "aria-hidden": "true", className: "size-4 shrink-0 text-destructive" }), (0, import_jsx_runtime7.jsx)("p", { className: "min-w-0 flex-1 wrap-anywhere", children: t("listFeedback.refreshFailed", {
      defaultValue: "Refresh failed; showing previous data"
    }) })] }), (0, import_jsx_runtime7.jsx)(import_react2.Fragment, { children }, "list-feedback-content")] });
  }
  if (state === "loading") {
    return (0, import_jsx_runtime7.jsx)(Loading, { identity, label: t("listFeedback.loading", { defaultValue: "Loading" }), className: "min-h-24 px-4 py-4" });
  }
  const [key, fallback, Icon] = feedback[state];
  const isError = state === "failed" || state === "forbidden" || state === "unauthenticated";
  const showCustomEmpty = state === "empty" && (empty !== void 0 || emptyAction !== void 0);
  return (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [(0, import_jsx_runtime7.jsxs)(Empty, { role: isError ? "alert" : "status", className: "min-h-24 flex-row flex-none gap-2 rounded-none border-0 px-4 py-6 text-pretty text-card-foreground", children: [(0, import_jsx_runtime7.jsx)(EmptyMedia, { className: "mb-0 size-4 text-muted-foreground", children: (0, import_jsx_runtime7.jsx)(Icon, { "aria-hidden": "true", className: "size-4" }) }), (0, import_jsx_runtime7.jsx)(EmptyTitle, { className: "text-sm font-medium text-muted-foreground", children: t(key, { defaultValue: fallback }) })] }), showCustomEmpty ? (0, import_jsx_runtime7.jsxs)(EmptyContent, { className: "max-w-full px-4 pb-4 text-center", children: [empty !== void 0 ? (0, import_jsx_runtime7.jsx)(EmptyDescription, { className: "max-w-md wrap-anywhere", children: empty }) : null, emptyAction] }) : null] });
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  RowActions,
  BrandLoadingMark,
  RefreshIndicator,
  ListFeedbackActions,
  ListFeedback
};
//# sourceMappingURL=chunk-FUYDDDZF.js.map
