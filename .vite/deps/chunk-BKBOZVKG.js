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

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/ui/sheet.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Sheet({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Root, { "data-slot": "sheet", ...props });
}
function SheetPortal({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Portal, { "data-slot": "sheet-portal", ...props });
}
function SheetOverlay({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Backdrop, { "data-slot": "sheet-overlay", className: cn("fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs", className), ...props });
}
function SheetContent({ className, children, side = "right", showCloseButton = true, ...props }) {
  const { t } = useTranslation();
  return (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [(0, import_jsx_runtime.jsx)(SheetOverlay, {}), (0, import_jsx_runtime.jsxs)(index_parts_exports.Popup, { "data-slot": "sheet-content", "data-side": side, className: cn("fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm", className), ...props, children: [children, showCloseButton && (0, import_jsx_runtime.jsxs)(index_parts_exports.Close, { "data-slot": "sheet-close", render: (0, import_jsx_runtime.jsx)(Button, { variant: "ghost", className: "absolute top-3 right-3", size: "icon-sm" }), children: [(0, import_jsx_runtime.jsx)(X, {}), (0, import_jsx_runtime.jsx)("span", { className: "sr-only", children: t("actions.close") })] })] })] });
}
function SheetHeader({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "sheet-header", className: cn("flex flex-col gap-0.5 p-4", className), ...props });
}
function SheetFooter({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "sheet-footer", className: cn("mt-auto flex flex-col gap-2 p-4", className), ...props });
}
function SheetTitle({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Title, { "data-slot": "sheet-title", className: cn("font-heading text-base font-medium text-foreground", className), ...props });
}
function SheetDescription({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Description, { "data-slot": "sheet-description", className: cn("text-sm text-muted-foreground", className), ...props });
}

export {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription
};
//# sourceMappingURL=chunk-BKBOZVKG.js.map
