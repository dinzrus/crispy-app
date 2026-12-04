import {
  Skeleton
} from "./chunk-EAWW7HH2.js";
import {
  index_parts_exports as index_parts_exports2
} from "./chunk-Y447CCHF.js";
import {
  index_parts_exports
} from "./chunk-QHUJBAPK.js";
import {
  Input
} from "./chunk-2BD7M7UY.js";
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
  Check,
  ChevronDown,
  ChevronUp
} from "./chunk-LTCDQ2QN.js";
import {
  ApiClientError
} from "./chunk-6C2YBHAY.js";
import {
  Link,
  useLocation,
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

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/ui/button.js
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
      sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-sm in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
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

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/shared.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/hooks/use-table-url-state.js
var import_react = __toESM(require_react(), 1);
var ListRecoveryError = class extends Error {
};
var sizes = [10, 20, 50, 100];
function readTableUrlState(params, { defaultPageSize = 10, pageSizeOptions = sizes, sortColumns, defaultSorting = [], sortFormat = "sort-order" }) {
  const page = Number(params.get("page"));
  const size = Number(params.get("pageSize"));
  const fallback = defaultSorting.filter((sort) => sortColumns.includes(sort.id));
  const fields = sortFormat === "orderBy" ? (params.get("orderBy") ?? "").split(",").map((part) => {
    const [id, direction = "asc", ...rest] = part.trim().split(/\s+/u);
    return { id, direction: rest.length ? "" : direction };
  }) : [
    {
      id: params.get("sort") ?? sortColumns[0],
      direction: params.get("order")
    }
  ];
  const valid = fields.every(({ id, direction }) => id && sortColumns.includes(id) && (direction === "asc" || direction === "desc"));
  const sortingState = valid ? fields.filter((field, index) => fields.findIndex((other) => other.id === field.id) === index).map(({ id, direction }) => ({ id, desc: direction === "desc" })) : fallback;
  return {
    paginationState: {
      pageIndex: Number.isSafeInteger(page) && page > 0 ? page - 1 : 0,
      pageSize: pageSizeOptions.includes(size) ? size : defaultPageSize
    },
    sortingState
  };
}
function useTableUrlState({ defaultPageSize = 10, pageSizeOptions = sizes, sortColumns, rowCount, active = true, revision = 0, defaultSorting = [], sortFormat = "sort-order" }) {
  const [params, setParams] = useSearchParams();
  const { paginationState, sortingState } = readTableUrlState(params, {
    defaultPageSize,
    pageSizeOptions,
    sortColumns,
    defaultSorting,
    sortFormat
  });
  const { pageIndex, pageSize } = paginationState;
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const contextParams = new URLSearchParams(params);
  contextParams.delete("page");
  const context = JSON.stringify([
    pathname,
    contextParams.toString(),
    revision
  ]);
  const correctionsRef = (0, import_react.useRef)({ context, attempts: 0, expectedPage: -1 });
  const [blocked, setBlocked] = (0, import_react.useState)();
  const onPaginationChange = (updater) => {
    const next = typeof updater === "function" ? updater(paginationState) : updater;
    setParams((old) => {
      const result = new URLSearchParams(old);
      const size = pageSizeOptions.includes(next.pageSize) ? next.pageSize : defaultPageSize;
      const index = size !== pageSize || !Number.isSafeInteger(next.pageIndex) || next.pageIndex < 0 ? 0 : next.pageIndex;
      result.set("page", String(index + 1));
      result.set("pageSize", String(size));
      return result;
    }, { replace: false });
  };
  const onSortingChange = (updater) => {
    const next = typeof updater === "function" ? updater(sortingState) : updater;
    setParams((old) => {
      const result = new URLSearchParams(old);
      result.delete("page");
      if (sortFormat === "orderBy") {
        const valid = next.filter((sort) => sortColumns.includes(sort.id));
        if (valid.length)
          result.set("orderBy", valid.map((sort) => `${sort.id}${sort.desc ? " desc" : ""}`).join(","));
        else
          result.delete("orderBy");
      } else if (next[0] && sortColumns.includes(next[0].id)) {
        result.set("sort", next[0].id);
        result.set("order", next[0].desc ? "desc" : "asc");
      } else {
        result.delete("sort");
        result.delete("order");
      }
      return result;
    }, { replace: true });
  };
  (0, import_react.useEffect)(() => {
    if (!active || rowCount === void 0 || !Number.isSafeInteger(rowCount) || rowCount < 0)
      return;
    if (correctionsRef.current.context !== context || correctionsRef.current.expectedPage !== -1 && correctionsRef.current.expectedPage !== pageIndex)
      correctionsRef.current = { context, attempts: 0, expectedPage: -1 };
    const lastPage = Math.max(0, Math.ceil(rowCount / pageSize) - 1);
    if (pageIndex <= lastPage) {
      correctionsRef.current.attempts = 0;
      return;
    }
    if (correctionsRef.current.attempts >= 2) {
      setBlocked(`${context}:${pageIndex}`);
      return;
    }
    correctionsRef.current.attempts += 1;
    correctionsRef.current.expectedPage = lastPage;
    setParams((old) => {
      const result = new URLSearchParams(old);
      result.set("page", String(lastPage + 1));
      return result;
    }, { replace: true });
  }, [rowCount, pageSize, pageIndex, setParams, active, context]);
  return {
    error: blocked === `${context}:${pageIndex}` ? new ListRecoveryError(t("settings.listChanged")) : void 0,
    paginationState,
    onPaginationChange,
    sortingState,
    onSortingChange,
    // Spread into DataTable, this limits its headers and sort menu to the columns the URL accepts.
    sortableColumns: sortColumns,
    pageSizeOptions
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/ui/alert.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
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
  return (0, import_jsx_runtime2.jsx)("div", { "data-slot": "alert", role: "alert", className: cn(alertVariants({ variant }), className), ...props });
}
function AlertDescription({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)("div", { "data-slot": "alert-description", className: cn("text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/ui/alert-dialog.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
function AlertDialog({ ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports2.Root, { "data-slot": "alert-dialog", ...props });
}
function AlertDialogPortal({ ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports2.Portal, { "data-slot": "alert-dialog-portal", ...props });
}
function AlertDialogOverlay({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports2.Backdrop, { "data-slot": "alert-dialog-overlay", className: cn("fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0", className), ...props });
}
function AlertDialogContent({ className, size = "default", ...props }) {
  return (0, import_jsx_runtime3.jsxs)(AlertDialogPortal, { children: [(0, import_jsx_runtime3.jsx)(AlertDialogOverlay, { forceRender: true }), (0, import_jsx_runtime3.jsx)(index_parts_exports2.Popup, { "data-slot": "alert-dialog-content", "data-size": size, className: cn("group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto rounded-xl bg-popover p-6 text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none max-w-[calc(100%-2rem)] data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", size === "sm" ? "sm:max-w-sm" : "sm:max-w-lg", className), ...props })] });
}
function AlertDialogHeader({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)("div", { "data-slot": "alert-dialog-header", className: cn("grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]", className), ...props });
}
function AlertDialogFooter({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)("div", { "data-slot": "alert-dialog-footer", className: cn("-mx-6 -mb-6 flex flex-col-reverse gap-3 rounded-b-xl border-t bg-muted/30 px-6 py-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end", className), ...props });
}
function AlertDialogTitle({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports2.Title, { "data-slot": "alert-dialog-title", className: cn("font-heading text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2", className), ...props });
}
function AlertDialogDescription({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports2.Description, { "data-slot": "alert-dialog-description", className: cn("text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", className), ...props });
}
function AlertDialogAction({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)(Button2, { "data-slot": "alert-dialog-action", className: cn(className), ...props });
}
function AlertDialogCancel({ className, variant = "outline", size = "default", ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports2.Close, { "data-slot": "alert-dialog-cancel", className: cn(className), render: (0, import_jsx_runtime3.jsx)(Button2, { variant, size }), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/shared.js
function SettingsError({ error, retry, inline = false }) {
  const { t } = useTranslation();
  if (!error)
    return null;
  const status = typeof error === "object" && error !== null ? Reflect.get(error, "status") : void 0;
  const content = (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [error instanceof ListRecoveryError ? error.message : t(status === 400 ? "settings.invalidRequest" : status === 401 ? "settings.sessionEnded" : status === 403 ? "settings.denied" : status === 404 ? "settings.missing" : status === 409 ? error instanceof ApiClientError && error.reason === "USER_IDENTITY_CONFLICT" ? "settings.identityConflict" : "settings.conflict" : "settings.failed"), status === 401 && (0, import_jsx_runtime4.jsx)(Button2, { variant: "outline", nativeButton: false, render: (0, import_jsx_runtime4.jsx)(Link, { to: "/login" }), children: t("settings.signInAgain") }), retry && ![400, 401, 403, 404, 409].includes(Number(status)) && (0, import_jsx_runtime4.jsx)(Button2, { variant: "outline", size: "sm", onClick: retry, children: t("settings.retry") })] });
  return inline ? content : (0, import_jsx_runtime4.jsx)(Alert, { variant: "destructive", children: (0, import_jsx_runtime4.jsx)(AlertDescription, { children: content }) });
}
function SettingsLoading() {
  const { t } = useTranslation();
  return (0, import_jsx_runtime4.jsxs)("div", { "aria-label": t("settings.loading"), className: "flex flex-col gap-3", children: [(0, import_jsx_runtime4.jsx)(Skeleton, { className: "h-10 w-full" }), (0, import_jsx_runtime4.jsx)(Skeleton, { className: "h-20 w-full" }), (0, import_jsx_runtime4.jsx)(Skeleton, { className: "h-20 w-full" })] });
}
function ConfirmAction({ open, title, description, confirmLabel, error, busy, onCancel, onConfirm }) {
  const { t } = useTranslation();
  return (0, import_jsx_runtime4.jsx)(AlertDialog, { open, onOpenChange: (value) => {
    if (!value && !busy)
      onCancel();
  }, children: (0, import_jsx_runtime4.jsxs)(AlertDialogContent, { children: [(0, import_jsx_runtime4.jsxs)(AlertDialogHeader, { children: [(0, import_jsx_runtime4.jsx)(AlertDialogTitle, { children: title }), (0, import_jsx_runtime4.jsx)(AlertDialogDescription, { children: description }), error] }), (0, import_jsx_runtime4.jsxs)(AlertDialogFooter, { children: [(0, import_jsx_runtime4.jsx)(AlertDialogCancel, { disabled: busy, children: t("settings.cancel") }), (0, import_jsx_runtime4.jsx)(Button2, { variant: "destructive", disabled: busy, onClick: onConfirm, children: busy ? t("settings.saving") : confirmLabel ?? t("settings.confirm") })] })] }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/ui/input.js
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
function Input2({ className, type, ...props }) {
  return (0, import_jsx_runtime5.jsx)(Input, { type, "data-slot": "input", className: cn("h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/ui/select.js
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
var Select = index_parts_exports.Root;
function SelectGroup({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports.Group, { "data-slot": "select-group", className: cn("scroll-my-1 p-1", className), ...props });
}
function SelectValue({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports.Value, { "data-slot": "select-value", className: cn("flex flex-1 text-left", className), ...props });
}
function SelectTrigger({ className, size = "default", children, ...props }) {
  return (0, import_jsx_runtime6.jsxs)(index_parts_exports.Trigger, { "data-slot": "select-trigger", "data-size": size, className: cn("flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: [children, (0, import_jsx_runtime6.jsx)(index_parts_exports.Icon, { render: (0, import_jsx_runtime6.jsx)(ChevronDown, { className: "pointer-events-none size-4 text-muted-foreground" }) })] });
}
function SelectContent({ className, children, side = "bottom", sideOffset = 4, align = "center", alignOffset = 0, alignItemWithTrigger = true, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports.Portal, { children: (0, import_jsx_runtime6.jsx)(index_parts_exports.Positioner, { side, sideOffset, align, alignOffset, alignItemWithTrigger, className: "isolate z-50", children: (0, import_jsx_runtime6.jsxs)(index_parts_exports.Popup, { "data-slot": "select-content", "data-align-trigger": alignItemWithTrigger, className: cn("relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props, children: [(0, import_jsx_runtime6.jsx)(SelectScrollUpButton, {}), (0, import_jsx_runtime6.jsx)(index_parts_exports.List, { children }), (0, import_jsx_runtime6.jsx)(SelectScrollDownButton, {})] }) }) });
}
function SelectItem({ className, children, ...props }) {
  return (0, import_jsx_runtime6.jsxs)(index_parts_exports.Item, { "data-slot": "select-item", className: cn("relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", className), ...props, children: [(0, import_jsx_runtime6.jsx)(index_parts_exports.ItemText, { className: "flex flex-1 shrink-0 gap-2 whitespace-nowrap", children }), (0, import_jsx_runtime6.jsx)(index_parts_exports.ItemIndicator, { render: (0, import_jsx_runtime6.jsx)("span", { className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center" }), children: (0, import_jsx_runtime6.jsx)(Check, { className: "pointer-events-none" }) })] });
}
function SelectScrollUpButton({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports.ScrollUpArrow, { "data-slot": "select-scroll-up-button", className: cn("top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: (0, import_jsx_runtime6.jsx)(ChevronUp, {}) });
}
function SelectScrollDownButton({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports.ScrollDownArrow, { "data-slot": "select-scroll-down-button", className: cn("bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: (0, import_jsx_runtime6.jsx)(ChevronDown, {}) });
}

export {
  useTableUrlState,
  Button2 as Button,
  Alert,
  AlertDescription,
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
  SettingsError,
  SettingsLoading,
  ConfirmAction,
  Input2 as Input,
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectItem
};
//# sourceMappingURL=chunk-J7DYEUUH.js.map
