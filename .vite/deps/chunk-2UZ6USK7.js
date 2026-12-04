import {
  Button,
  ConfirmAction,
  Input
} from "./chunk-J7DYEUUH.js";
import {
  useCan
} from "./chunk-GEU5ZPXO.js";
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
  useUnsavedChanges
} from "./chunk-6C2YBHAY.js";
import {
  useLocation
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

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/hooks/use-data-changes.js
var import_react = __toESM(require_react(), 1);
var listeners = /* @__PURE__ */ new Set();
function scopesOverlap(a, b) {
  const left = a.split("/").filter(Boolean);
  const right = b.split("/").filter(Boolean);
  const length = Math.min(left.length, right.length);
  return length > 0 && left.slice(0, length).join("/") === right.slice(0, length).join("/");
}
function announceDataChange(change) {
  for (const listener of [...listeners])
    listener(change);
}
function useDataChange(scopes, onChange) {
  const latestRef = (0, import_react.useRef)({ scopes, onChange });
  (0, import_react.useEffect)(() => {
    latestRef.current = { scopes, onChange };
  });
  (0, import_react.useEffect)(() => {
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

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/hooks/use-list-data.js
var import_react2 = __toESM(require_react(), 1);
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
  const [revision, setRevision] = (0, import_react2.useState)(0);
  const key = (0, import_react2.useMemo)(() => ({ path, revision, active }), [path, revision, active]);
  const generationRef = (0, import_react2.useRef)(0);
  const controllerRef = (0, import_react2.useRef)(void 0);
  const [result, setResult] = (0, import_react2.useState)({ path });
  (0, import_react2.useEffect)(() => {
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
  const invalidate = (0, import_react2.useCallback)(() => {
    var _a;
    generationRef.current += 1;
    (_a = controllerRef.current) == null ? void 0 : _a.abort();
  }, []);
  const reload = (0, import_react2.useCallback)(() => {
    invalidate();
    setRevision((value) => value + 1);
  }, [invalidate]);
  const replaceData = (0, import_react2.useCallback)((data) => {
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

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/use-page-leave.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react3 = __toESM(require_react(), 1);
function usePageLeave(dirty, busy, onDiscard) {
  const { t } = useTranslation();
  const location = useLocation();
  const [asking, setAsking] = (0, import_react3.useState)(false);
  const stateRef = (0, import_react3.useRef)({ dirty, busy, onDiscard, allowed: false });
  const pendingRef = (0, import_react3.useRef)(void 0);
  const markSaved = useUnsavedChanges(dirty);
  (0, import_react3.useLayoutEffect)(() => {
    stateRef.current.dirty = dirty;
    stateRef.current.busy = busy;
    stateRef.current.onDiscard = onDiscard;
  }, [dirty, busy, onDiscard]);
  (0, import_react3.useLayoutEffect)(() => {
    stateRef.current.allowed = false;
  }, [location.key]);
  const decide = (0, import_react3.useCallback)((value) => {
    var _a, _b, _c;
    if (value) {
      (_b = (_a = stateRef.current).onDiscard) == null ? void 0 : _b.call(_a);
      stateRef.current.allowed = true;
    }
    (_c = pendingRef.current) == null ? void 0 : _c.call(pendingRef, value);
    pendingRef.current = void 0;
    setAsking(false);
  }, []);
  (0, import_react3.useEffect)(() => () => {
    var _a;
    return (_a = pendingRef.current) == null ? void 0 : _a.call(pendingRef, false);
  }, []);
  const guard = (0, import_react3.useCallback)(() => {
    var _a;
    const current = stateRef.current;
    if (current.allowed)
      return true;
    if (current.busy)
      return false;
    if (!current.dirty)
      return true;
    (_a = pendingRef.current) == null ? void 0 : _a.call(pendingRef, false);
    setAsking(true);
    return new Promise((resolve) => {
      pendingRef.current = resolve;
    });
  }, []);
  useNavigationGuard(guard);
  (0, import_react3.useEffect)(() => {
    if (!dirty)
      return;
    const handler = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);
  const allow = (0, import_react3.useCallback)(() => {
    stateRef.current.allowed = true;
    markSaved();
  }, [markSaved]);
  return {
    guard,
    allow,
    dialog: asking ? (0, import_jsx_runtime.jsx)(ConfirmAction, { open: true, title: t("settings.discardTitle"), description: t("settings.discardHint"), busy: false, onCancel: () => decide(false), onConfirm: () => decide(true) }) : null
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/hooks.js
function useRolePermission(action) {
  return useCan({
    resource: { type: "settings", id: "authorization.permission-sets" },
    action
  }).can;
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/ui/input-group.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/ui/textarea.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/ui/input-group.js
function InputGroup({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)("div", { "data-slot": "input-group", role: "group", className: cn("group/input-group relative flex h-8 w-full min-w-0 items-center rounded-lg border border-input transition-colors outline-none in-data-[slot=combobox-content]:focus-within:border-inherit in-data-[slot=combobox-content]:focus-within:ring-0 has-disabled:bg-input/50 has-disabled:opacity-50 has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-3 has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-3 has-[[data-slot][aria-invalid=true]]:ring-destructive/20 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto dark:bg-input/30 dark:has-disabled:bg-input/80 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40 has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5", className), ...props });
}
var inputGroupAddonVariants = cva("flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4", {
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
function InputGroupAddon({ className, align = "inline-start", ...props }) {
  return (0, import_jsx_runtime3.jsx)("div", { role: "group", "data-slot": "input-group-addon", "data-align": align, className: cn(inputGroupAddonVariants({ align }), className), onClick: (e) => {
    var _a, _b;
    if (e.target.closest("button")) {
      return;
    }
    (_b = (_a = e.currentTarget.parentElement) == null ? void 0 : _a.querySelector("input")) == null ? void 0 : _b.focus();
  }, ...props });
}
var inputGroupButtonVariants = cva("flex items-center gap-2 text-sm shadow-none", {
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
function InputGroupButton({ className, type = "button", variant = "ghost", size = "xs", ...props }) {
  return (0, import_jsx_runtime3.jsx)(Button, { type, "data-size": size, variant, className: cn(inputGroupButtonVariants({ size }), className), ...props });
}
function InputGroupInput({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)(Input, { "data-slot": "input-group-control", className: cn("flex-1 rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent", className), ...props });
}

export {
  announceDataChange,
  useListData,
  usePageLeave,
  useRolePermission,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput
};
//# sourceMappingURL=chunk-2UZ6USK7.js.map
