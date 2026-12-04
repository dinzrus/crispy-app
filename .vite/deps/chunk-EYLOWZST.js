import {
  Button,
  Input
} from "./chunk-EOQGOHKV.js";
import {
  index_parts_exports as index_parts_exports2
} from "./chunk-Y447CCHF.js";
import {
  useCan
} from "./chunk-GEU5ZPXO.js";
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
  ApiClientError,
  useApiClient,
  useNavigationGuard,
  usePendingFeedback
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
  __publicField,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/namespace.js
var USERS_NAMESPACE = "@nocobase/app-plugin-users";

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/hooks/use-table-url-state.js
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
  const { t } = useTranslation(USERS_NAMESPACE);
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
    error: blocked === `${context}:${pageIndex}` ? new ListRecoveryError(t("management.listChanged")) : void 0,
    paginationState,
    onPaginationChange,
    sortingState,
    onSortingChange,
    // Spread into DataTable, this limits its headers and sort menu to the columns the URL accepts.
    sortableColumns: sortColumns,
    pageSizeOptions
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/pending-button.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/brand-loading-mark.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/brand-mark-geometry.js
var BRAND_MARK_TRANSLATE = "translate(0 -6.401886463165283)";
var BRAND_MARK_PATH = "M99.876 55.369c-.025-.045-.076-.072-.109-.111-.066-.078-.125-.168-.217-.221l-.014-.008-.001-.002h-.001L80.368 43.648v-24.67a.92.92 0 0 0-.124-.459c-.026-.045-.075-.072-.108-.111-.066-.08-.126-.168-.218-.221l-.014-.008-.001-.002h-.002L60.286 6.531a.92.92 0 0 0-.94 0L20.099 29.834h-.002l-.001.002-.014.006c-.092.055-.151.143-.218.221-.033.041-.082.068-.108.113a.907.907 0 0 0-.124.457v1.361L.466 43.373H.465l-.001.002c-.098.055-.162.143-.23.227-.034.041-.084.068-.109.113a.898.898 0 0 0-.125.457v25.195c0 .324.171.625.45.791l39.264 23.311c.002.002.006 0 .008.002l.007.008a.924.924 0 0 0 .911 0c.003-.002.004-.006.008-.008.001-.002.005 0 .007-.002l19.161-11.377 19.162 11.377c.002.002.006 0 .008.002.004.002.004.006.007.008a.924.924 0 0 0 .911 0c.003-.002.004-.006.008-.008.002-.002.005 0 .007-.002L99.55 81.812a.916.916 0 0 0 .45-.791V55.828a.92.92 0 0 0-.124-.459zM41.104 65.867V42.812l37.424-22.219v23.055L41.104 65.867zM59.815 8.391l17.83 10.588L59.82 29.561 40.185 41.219l-17.83-10.586 37.46-22.242zM39.264 42.812V65.866L21.472 55.305V32.248l17.792 10.564z";

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/brand-loading-mark.js
function BrandLoadingMark({ className, ...props }) {
  return (0, import_jsx_runtime.jsxs)("svg", { "aria-hidden": "true", focusable: "false", viewBox: "0 0 64 64", className: cn("size-12 shrink-0 text-primary", className), fill: "none", ...props, children: [(0, import_jsx_runtime.jsx)("circle", { cx: "32", cy: "32", r: "28", stroke: "currentColor", strokeWidth: "2", opacity: ".12" }), (0, import_jsx_runtime.jsx)("g", { className: "origin-center motion-safe:animate-spin", children: (0, import_jsx_runtime.jsx)("path", { d: "M32 4a28 28 0 0 1 28 28", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round" }) }), (0, import_jsx_runtime.jsx)("g", { transform: "translate(15 17.176475219726562) scale(.34)", fill: "currentColor", children: (0, import_jsx_runtime.jsx)("g", { transform: BRAND_MARK_TRANSLATE, children: (0, import_jsx_runtime.jsx)("path", { d: BRAND_MARK_PATH }) }) })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/pending-button.js
function PendingButton({ busy, identity, pendingLabel, longWaitLabel, children, ref, disabled, className, "aria-label": ariaLabel, ...props }) {
  const { t } = useTranslation(USERS_NAMESPACE);
  const anchorRef = (0, import_react2.useRef)(null);
  (0, import_react2.useImperativeHandle)(ref, () => anchorRef.current, []);
  const feedback = usePendingFeedback(busy, identity);
  const label = pendingLabel ?? t("pendingFeedback.working", { defaultValue: "Working…" });
  const message = feedback.longWaiting ? longWaitLabel ?? t("pendingFeedback.longWait", {
    defaultValue: "This is taking longer than usual. You can keep waiting."
  }) : label;
  return (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsx)(Button, { ...props, ref: anchorRef, disabled: disabled || busy, "aria-busy": busy, "aria-label": feedback.visible ? label : ariaLabel, className: cn("motion-reduce:transition-none", className), children: (0, import_jsx_runtime2.jsxs)("span", { className: "grid", children: [(0, import_jsx_runtime2.jsx)("span", { className: cn("col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5", feedback.visible && "invisible"), "aria-hidden": feedback.visible || void 0, children }), (0, import_jsx_runtime2.jsxs)("span", { className: cn("col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5", !feedback.visible && "invisible"), "aria-hidden": "true", children: [(0, import_jsx_runtime2.jsx)(BrandLoadingMark, { className: "size-4 text-current" }), label] })] }) }), (0, import_jsx_runtime2.jsx)(index_parts_exports.Root, { open: feedback.longWaiting, children: (0, import_jsx_runtime2.jsx)(index_parts_exports.Portal, { children: (0, import_jsx_runtime2.jsx)(index_parts_exports.Positioner, {
    anchor: anchorRef,
    side: "top",
    sideOffset: 8,
    collisionPadding: 12,
    // The hint only explains the wait; it must not block the controls it covers.
    className: "pointer-events-none z-50",
    children: (0, import_jsx_runtime2.jsx)(index_parts_exports.Popup, { "data-slot": "pending-hint", "aria-hidden": "true", className: "max-w-64 rounded-md bg-foreground px-3 py-2 text-xs text-background shadow-md", children: message })
  }) }) }), feedback.visible && (0, import_jsx_runtime2.jsx)("span", { className: "sr-only", role: "status", "aria-live": "polite", children: message })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/hooks/use-list-data.js
var import_react4 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/hooks/use-data-changes.js
var import_react3 = __toESM(require_react(), 1);
var listeners = /* @__PURE__ */ new Set();
function scopesOverlap(a, b) {
  const left = a.split("/").filter(Boolean);
  const right = b.split("/").filter(Boolean);
  const length = Math.min(left.length, right.length);
  return length > 0 && left.slice(0, length).join("/") === right.slice(0, length).join("/");
}
function useDataChange(scopes, onChange) {
  const latestRef = (0, import_react3.useRef)({ scopes, onChange });
  (0, import_react3.useEffect)(() => {
    latestRef.current = { scopes, onChange };
  });
  (0, import_react3.useEffect)(() => {
    const listener = (change) => {
      const { scopes: own, onChange: notify } = latestRef.current;
      if (own == null ? void 0 : own.some((scope) => change.scopes.some((changed) => scopesOverlap(scope, changed))))
        notify(change);
    };
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/hooks/use-list-data.js
function removedError(path) {
  return new ApiClientError("The record no longer exists.", {
    status: 404,
    reason: "RECORD_REMOVED",
    method: "GET",
    url: path
  });
}
function useListData(path, options = false) {
  const { keepPreviousData = false, active = true, scopes, merge } = typeof options === "boolean" ? { keepPreviousData: options } : options;
  const api = useApiClient();
  const [revision, setRevision] = (0, import_react4.useState)(0);
  const key = (0, import_react4.useMemo)(() => ({ path, revision, active }), [path, revision, active]);
  const generationRef = (0, import_react4.useRef)(0);
  const controllerRef = (0, import_react4.useRef)(void 0);
  const [result, setResult] = (0, import_react4.useState)({ path });
  (0, import_react4.useEffect)(() => {
    if (!active)
      return;
    const request = new AbortController();
    controllerRef.current = request;
    const ticket = generationRef.current;
    void api.request({ path, signal: request.signal }).then((data) => {
      if (!request.signal.aborted && ticket === generationRef.current)
        setResult({ path, key, data });
    }, (error) => {
      if (request.signal.aborted || ticket !== generationRef.current)
        return;
      setResult((old) => ({
        ...old.path === path && !(error instanceof ApiClientError && [401, 403, 404].includes(error.status)) ? old : {},
        path,
        key,
        error
      }));
    });
    return () => request.abort();
  }, [api, path, key, active]);
  const invalidate = (0, import_react4.useCallback)(() => {
    var _a;
    generationRef.current += 1;
    (_a = controllerRef.current) == null ? void 0 : _a.abort();
  }, []);
  const reload = (0, import_react4.useCallback)(() => {
    invalidate();
    setRevision((value) => value + 1);
  }, [invalidate]);
  const replaceData = (0, import_react4.useCallback)((data) => {
    invalidate();
    setResult({ path, key, data });
  }, [path, key, invalidate]);
  useDataChange(scopes, (change) => {
    var _a;
    const exact = (scopes == null ? void 0 : scopes.length) === 1 ? (_a = change.results) == null ? void 0 : _a[scopes[0]] : void 0;
    if (exact !== void 0) {
      if (exact !== null)
        replaceData(exact);
      else {
        invalidate();
        setResult({ path, key, error: removedError(path) });
      }
      return;
    }
    if (merge) {
      invalidate();
      setResult((old) => {
        const current = old.path === path && !old.error ? old.data : void 0;
        const merged = current === void 0 ? void 0 : merge(current, change);
        return merged === void 0 ? old : { ...old, data: merged };
      });
    }
    reload();
  });
  return {
    path: result.path,
    data: result.path === path || keepPreviousData ? result.data : void 0,
    loading: !active || result.path !== path || result.key !== key,
    error: result.path === path ? result.error : void 0,
    revision,
    reload,
    replaceData
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/pages/users/shared.js
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/ui/alert.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var alertVariantsBase = cva("group/alert relative grid w-full gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4", {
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
function alertVariants(props) {
  return alertVariantsBase(props);
}
function Alert({ className, variant, ...props }) {
  return (0, import_jsx_runtime3.jsx)("div", { "data-slot": "alert", role: "alert", className: cn(alertVariants({ variant }), className), ...props });
}
function AlertDescription({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)("div", { "data-slot": "alert-description", className: cn("text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/ui/skeleton.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
function Skeleton({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("div", { "data-slot": "skeleton", className: cn("animate-pulse rounded-md bg-muted", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/ui/alert-dialog.js
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
function AlertDialog({ ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports2.Root, { "data-slot": "alert-dialog", ...props });
}
function AlertDialogPortal({ ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports2.Portal, { "data-slot": "alert-dialog-portal", ...props });
}
function AlertDialogOverlay({ className, ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports2.Backdrop, { "data-slot": "alert-dialog-overlay", className: cn("fixed inset-0 isolate z-50 bg-foreground/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0", className), ...props });
}
function AlertDialogContent({ className, size = "default", ...props }) {
  return (0, import_jsx_runtime5.jsxs)(AlertDialogPortal, { children: [(0, import_jsx_runtime5.jsx)(AlertDialogOverlay, { forceRender: true }), (0, import_jsx_runtime5.jsx)(index_parts_exports2.Popup, { "data-slot": "alert-dialog-content", "data-size": size, className: cn("group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto rounded-xl bg-popover p-6 text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none max-w-[calc(100%-2rem)] data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", size === "sm" ? "sm:max-w-sm" : "sm:max-w-lg", className), ...props })] });
}
function AlertDialogHeader({ className, ...props }) {
  return (0, import_jsx_runtime5.jsx)("div", { "data-slot": "alert-dialog-header", className: cn("grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]", className), ...props });
}
function AlertDialogFooter({ className, ...props }) {
  return (0, import_jsx_runtime5.jsx)("div", { "data-slot": "alert-dialog-footer", className: cn("-mx-6 -mb-6 flex flex-col-reverse gap-3 rounded-b-xl border-t bg-muted/30 px-6 py-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end", className), ...props });
}
function AlertDialogTitle({ className, ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports2.Title, { "data-slot": "alert-dialog-title", className: cn("font-heading text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2", className), ...props });
}
function AlertDialogDescription({ className, ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports2.Description, { "data-slot": "alert-dialog-description", className: cn("text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", className), ...props });
}
function AlertDialogCancel({ className, variant = "outline", size = "default", ...props }) {
  return (0, import_jsx_runtime5.jsx)(index_parts_exports2.Close, { "data-slot": "alert-dialog-cancel", className: cn(className), render: (0, import_jsx_runtime5.jsx)(Button, { variant, size }), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/pages/users/shared.js
function SettingsError({ error, retry, inline = false }) {
  const { t } = useTranslation(USERS_NAMESPACE);
  if (!error)
    return null;
  const status = typeof error === "object" && error !== null ? Reflect.get(error, "status") : void 0;
  const content = (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [error instanceof ListRecoveryError ? error.message : t(status === 400 ? "management.invalidRequest" : status === 401 ? "management.sessionEnded" : status === 403 ? "management.denied" : status === 404 ? "management.missing" : status === 409 ? error instanceof ApiClientError && error.reason === "USER_IDENTITY_CONFLICT" ? "management.identityConflict" : "management.conflict" : "management.failed"), status === 401 && (0, import_jsx_runtime6.jsx)(Button, { variant: "outline", nativeButton: false, render: (0, import_jsx_runtime6.jsx)(Link, { to: "/login" }), children: t("management.signInAgain") }), retry && ![400, 401, 403, 404, 409].includes(Number(status)) && (0, import_jsx_runtime6.jsx)(Button, { variant: "outline", size: "sm", onClick: retry, children: t("management.retry") })] });
  return inline ? content : (0, import_jsx_runtime6.jsx)(Alert, { variant: "destructive", children: (0, import_jsx_runtime6.jsx)(AlertDescription, { children: content }) });
}
function SettingsLoading() {
  const { t } = useTranslation(USERS_NAMESPACE);
  return (0, import_jsx_runtime6.jsxs)("div", { "aria-label": t("management.loading"), className: "flex flex-col gap-3", children: [(0, import_jsx_runtime6.jsx)(Skeleton, { className: "h-10 w-full" }), (0, import_jsx_runtime6.jsx)(Skeleton, { className: "h-20 w-full" }), (0, import_jsx_runtime6.jsx)(Skeleton, { className: "h-20 w-full" })] });
}
function ConfirmAction({ open, title, description, confirmLabel, error, busy, onCancel, onConfirm }) {
  const { t } = useTranslation(USERS_NAMESPACE);
  return (0, import_jsx_runtime6.jsx)(AlertDialog, { open, onOpenChange: (value) => {
    if (!value && !busy)
      onCancel();
  }, children: (0, import_jsx_runtime6.jsxs)(AlertDialogContent, { children: [(0, import_jsx_runtime6.jsxs)(AlertDialogHeader, { children: [(0, import_jsx_runtime6.jsx)(AlertDialogTitle, { children: title }), (0, import_jsx_runtime6.jsx)(AlertDialogDescription, { children: description }), error] }), (0, import_jsx_runtime6.jsxs)(AlertDialogFooter, { children: [(0, import_jsx_runtime6.jsx)(AlertDialogCancel, { disabled: busy, children: t("management.cancel") }), (0, import_jsx_runtime6.jsx)(Button, { variant: "destructive", disabled: busy, onClick: onConfirm, children: busy ? t("management.saving") : confirmLabel ?? t("management.confirm") })] })] }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/hooks/use-page-leave.js
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
var import_react5 = __toESM(require_react(), 1);
var LeaveController = class {
  constructor(show) {
    __publicField(this, "show");
    __publicField(this, "dirty", false);
    __publicField(this, "busy", false);
    __publicField(this, "allowed", false);
    __publicField(this, "onDiscard");
    __publicField(this, "pending");
    __publicField(this, "guard", () => {
      if (this.allowed)
        return true;
      if (this.busy)
        return false;
      if (!this.dirty)
        return true;
      if (!this.pending) {
        let resolve;
        const promise = new Promise((done) => {
          resolve = done;
        });
        this.pending = { promise, resolve };
        this.show(true);
      }
      return this.pending.promise;
    });
    /** Lets the next navigation through, such as closing the form after a successful save. */
    __publicField(this, "allow", () => {
      this.allowed = true;
    });
    this.show = show;
  }
  update(dirty, busy, onDiscard) {
    this.dirty = dirty;
    this.busy = busy;
    this.onDiscard = onDiscard;
  }
  decide(value) {
    var _a, _b;
    if (value)
      (_a = this.onDiscard) == null ? void 0 : _a.call(this);
    this.allowed = value;
    (_b = this.pending) == null ? void 0 : _b.resolve(value);
    this.pending = void 0;
    this.show(false);
  }
  reset() {
    this.allowed = false;
  }
  cancel() {
    if (this.pending)
      this.decide(false);
  }
};
function usePageLeave(dirty, busy, onDiscard) {
  const { t } = useTranslation(USERS_NAMESPACE);
  const location = useLocation();
  const [open, setOpen] = (0, import_react5.useState)(false);
  const [controller] = (0, import_react5.useState)(() => new LeaveController(setOpen));
  useNavigationGuard(controller.guard);
  (0, import_react5.useLayoutEffect)(() => {
    controller.update(dirty, busy, onDiscard);
  }, [controller, dirty, busy, onDiscard]);
  (0, import_react5.useLayoutEffect)(() => {
    controller.reset();
  }, [controller, location.key]);
  (0, import_react5.useLayoutEffect)(() => () => controller.cancel(), [controller]);
  (0, import_react5.useEffect)(() => {
    if (!dirty)
      return;
    const handler = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);
  return {
    guard: controller.guard,
    allow: controller.allow,
    dialog: open ? (0, import_jsx_runtime7.jsx)(ConfirmAction, { open: true, title: t("management.discardTitle"), description: t("management.discardHint"), busy: false, onCancel: () => controller.decide(false), onConfirm: () => controller.decide(true) }) : null
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/pages/users/hooks.js
function useUserPermission(action, id = "*") {
  return useCan({ resource: { type: "user", id }, action }).can;
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/ui/input-group.js
var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/ui/textarea.js
var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/ui/input-group.js
function InputGroup({ className, ...props }) {
  return (0, import_jsx_runtime9.jsx)("div", { "data-slot": "input-group", role: "group", className: cn("group/input-group relative flex h-8 w-full min-w-0 items-center rounded-lg border border-input transition-colors outline-none in-data-[slot=combobox-content]:focus-within:border-inherit in-data-[slot=combobox-content]:focus-within:ring-0 has-disabled:bg-input/50 has-disabled:opacity-50 has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-3 has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-3 has-[[data-slot][aria-invalid=true]]:ring-destructive/20 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto dark:bg-input/30 dark:has-disabled:bg-input/80 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40 has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5", className), ...props });
}
var inputGroupAddonVariantsBase = cva("flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4", {
  variants: {
    align: {
      "inline-start": "order-first pl-2 has-[>button]:ml-[-0.3rem] has-[>kbd]:ml-[-0.15rem]",
      "inline-end": "order-last pr-2 has-[>button]:mr-[-0.3rem] has-[>kbd]:mr-[-0.15rem]",
      "block-start": "order-first w-full justify-start px-2.5 pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2",
      "block-end": "order-last w-full justify-start px-2.5 pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2"
    }
  },
  defaultVariants: {
    align: "inline-start"
  }
});
function inputGroupAddonVariants(props) {
  return inputGroupAddonVariantsBase(props);
}
function InputGroupAddon({ className, align = "inline-start", ...props }) {
  return (0, import_jsx_runtime9.jsx)("div", { role: "group", "data-slot": "input-group-addon", "data-align": align, className: cn(inputGroupAddonVariants({ align }), className), onClick: (e) => {
    var _a, _b;
    if (e.target.closest("button")) {
      return;
    }
    (_b = (_a = e.currentTarget.parentElement) == null ? void 0 : _a.querySelector("input")) == null ? void 0 : _b.focus();
  }, ...props });
}
var inputGroupButtonVariantsBase = cva("flex items-center gap-2 text-sm shadow-none", {
  variants: {
    size: {
      xs: "h-6 gap-1 rounded-[calc(var(--radius)-3px)] px-1.5 [&>svg:not([class*='size-'])]:size-3.5",
      sm: "",
      "icon-xs": "size-6 rounded-[calc(var(--radius)-3px)] p-0 has-[>svg]:p-0",
      "icon-sm": "size-8 p-0 has-[>svg]:p-0"
    }
  },
  defaultVariants: {
    size: "xs"
  }
});
function inputGroupButtonVariants(props) {
  return inputGroupButtonVariantsBase(props);
}
function InputGroupButton({ className, type = "button", variant = "ghost", size = "xs", ...props }) {
  return (0, import_jsx_runtime9.jsx)(Button, { type, "data-size": size, variant, className: cn(inputGroupButtonVariants({ size }), className), ...props });
}
function InputGroupInput({ className, ...props }) {
  return (0, import_jsx_runtime9.jsx)(Input, { "data-slot": "input-group-control", className: cn("flex-1 rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent", className), ...props });
}

export {
  USERS_NAMESPACE,
  readTableUrlState,
  useTableUrlState,
  Alert,
  BrandLoadingMark,
  PendingButton,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  useListData,
  SettingsError,
  SettingsLoading,
  ConfirmAction,
  usePageLeave,
  useUserPermission
};
//# sourceMappingURL=chunk-EYLOWZST.js.map
