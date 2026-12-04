import {
  index_parts_exports
} from "./chunk-2X2NIWCL.js";
import {
  Button
} from "./chunk-42UAENNV.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  X
} from "./chunk-LTCDQ2QN.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/ui/dialog.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Dialog({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Root, { "data-slot": "dialog", ...props });
}
function DialogPortal({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogClose({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Close, { "data-slot": "dialog-close", ...props });
}
function DialogOverlay({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Backdrop, { "data-slot": "dialog-overlay", className: cn("fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0", className), ...props });
}
function DialogContent({ className, children, showCloseButton = true, ...props }) {
  const { t } = useTranslation();
  return (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [(0, import_jsx_runtime.jsx)(DialogOverlay, {}), (0, import_jsx_runtime.jsxs)(index_parts_exports.Popup, { "data-slot": "dialog-content", className: cn("fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props, children: [children, showCloseButton && (0, import_jsx_runtime.jsxs)(index_parts_exports.Close, { "data-slot": "dialog-close", render: (0, import_jsx_runtime.jsx)(Button, { variant: "ghost", className: "absolute top-2 right-2", size: "icon-sm" }), children: [(0, import_jsx_runtime.jsx)(X, {}), (0, import_jsx_runtime.jsx)("span", { className: "sr-only", children: t("actions.close") })] })] })] });
}
function DialogHeader({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "dialog-header", className: cn("flex flex-col gap-2", className), ...props });
}
function DialogFooter({ className, showCloseButton = false, children, ...props }) {
  const { t } = useTranslation();
  return (0, import_jsx_runtime.jsxs)("div", { "data-slot": "dialog-footer", className: cn("-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end", className), ...props, children: [children, showCloseButton && (0, import_jsx_runtime.jsx)(index_parts_exports.Close, { render: (0, import_jsx_runtime.jsx)(Button, { variant: "outline" }), children: t("actions.close") })] });
}
function DialogTitle({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Title, { "data-slot": "dialog-title", className: cn("font-heading text-base leading-none font-medium", className), ...props });
}
function DialogDescription({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Description, { "data-slot": "dialog-description", className: cn("text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", className), ...props });
}

export {
  Dialog,
  DialogPortal,
  DialogClose,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription
};
//# sourceMappingURL=chunk-6FXOOV6Y.js.map
