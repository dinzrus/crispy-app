import {
  index_parts_exports
} from "./chunk-Y447CCHF.js";
import {
  Button
} from "./chunk-42UAENNV.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/ui/alert-dialog.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function AlertDialog({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Root, { "data-slot": "alert-dialog", ...props });
}
function AlertDialogPortal({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Portal, { "data-slot": "alert-dialog-portal", ...props });
}
function AlertDialogOverlay({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Backdrop, { "data-slot": "alert-dialog-overlay", className: cn("fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0", className), ...props });
}
function AlertDialogContent({ className, size = "default", nested = false, ...props }) {
  return (0, import_jsx_runtime.jsxs)(AlertDialogPortal, { children: [(0, import_jsx_runtime.jsx)(AlertDialogOverlay, { forceRender: nested }), (0, import_jsx_runtime.jsx)(index_parts_exports.Popup, { "data-slot": "alert-dialog-content", "data-size": size, className: cn("group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props })] });
}
function AlertDialogHeader({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "alert-dialog-header", className: cn("grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]", className), ...props });
}
function AlertDialogFooter({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "alert-dialog-footer", className: cn("-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end", className), ...props });
}
function AlertDialogTitle({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Title, { "data-slot": "alert-dialog-title", className: cn("font-heading text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2", className), ...props });
}
function AlertDialogDescription({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Description, { "data-slot": "alert-dialog-description", className: cn("text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", className), ...props });
}
function AlertDialogAction({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(Button, { "data-slot": "alert-dialog-action", className: cn(className), ...props });
}
function AlertDialogCancel({ className, variant = "outline", size = "default", ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Close, { "data-slot": "alert-dialog-cancel", className: cn(className), render: (0, import_jsx_runtime.jsx)(Button, { variant, size }), ...props });
}

export {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel
};
//# sourceMappingURL=chunk-SP3ZXCGV.js.map
