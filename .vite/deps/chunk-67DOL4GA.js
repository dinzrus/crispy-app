import {
  index_parts_exports
} from "./chunk-5CJSOY3M.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/ui/tooltip.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function TooltipProvider({ delay = 0, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Provider, { "data-slot": "tooltip-provider", delay, ...props });
}
function Tooltip({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Root, { "data-slot": "tooltip", ...props });
}
function TooltipTrigger({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Trigger, { "data-slot": "tooltip-trigger", ...props });
}
function TooltipContent({ className, side = "top", sideOffset = 4, align = "center", alignOffset = 0, children, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Portal, { children: (0, import_jsx_runtime.jsx)(index_parts_exports.Positioner, { align, alignOffset, side, sideOffset, className: "isolate z-50", children: (0, import_jsx_runtime.jsxs)(index_parts_exports.Popup, { "data-slot": "tooltip-content", className: cn("z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background has-data-[slot=kbd]:pr-1.5 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props, children: [children, (0, import_jsx_runtime.jsx)(index_parts_exports.Arrow, { className: "z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground data-[side=bottom]:top-1 data-[side=inline-end]:top-1/2! data-[side=inline-end]:-left-1 data-[side=inline-end]:-translate-y-1/2 data-[side=inline-start]:top-1/2! data-[side=inline-start]:-right-1 data-[side=inline-start]:-translate-y-1/2 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5" })] }) }) });
}

export {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent
};
//# sourceMappingURL=chunk-67DOL4GA.js.map
