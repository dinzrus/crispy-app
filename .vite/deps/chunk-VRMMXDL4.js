import {
  index_parts_exports
} from "./chunk-J3RXX2DV.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/ui/popover.js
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

export {
  Popover,
  PopoverTrigger,
  PopoverContent
};
//# sourceMappingURL=chunk-VRMMXDL4.js.map
