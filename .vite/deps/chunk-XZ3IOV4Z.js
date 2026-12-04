import {
  useRender
} from "./chunk-MC4DWAH6.js";
import {
  index_parts_exports
} from "./chunk-QHUJBAPK.js";
import {
  index_parts_exports as index_parts_exports2
} from "./chunk-EU4FQC6R.js";
import {
  cva
} from "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  mergeProps
} from "./chunk-TTCQWARG.js";
import {
  Check,
  ChevronDown,
  ChevronUp
} from "./chunk-LTCDQ2QN.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/ui/select.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var Select = index_parts_exports.Root;
function SelectValue({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Value, { "data-slot": "select-value", className: cn("flex flex-1 text-left", className), ...props });
}
function SelectTrigger({ className, size = "default", children, ...props }) {
  return (0, import_jsx_runtime.jsxs)(index_parts_exports.Trigger, { "data-slot": "select-trigger", "data-size": size, className: cn("flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: [children, (0, import_jsx_runtime.jsx)(index_parts_exports.Icon, { render: (0, import_jsx_runtime.jsx)(ChevronDown, { className: "pointer-events-none size-4 text-muted-foreground" }) })] });
}
function SelectContent({ className, children, side = "bottom", sideOffset = 4, align = "center", alignOffset = 0, alignItemWithTrigger = true, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Portal, { children: (0, import_jsx_runtime.jsx)(index_parts_exports.Positioner, { side, sideOffset, align, alignOffset, alignItemWithTrigger, className: "isolate z-50", children: (0, import_jsx_runtime.jsxs)(index_parts_exports.Popup, { "data-slot": "select-content", "data-align-trigger": alignItemWithTrigger, className: cn("relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props, children: [(0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}), (0, import_jsx_runtime.jsx)(index_parts_exports.List, { children }), (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {})] }) }) });
}
function SelectItem({ className, children, ...props }) {
  return (0, import_jsx_runtime.jsxs)(index_parts_exports.Item, { "data-slot": "select-item", className: cn("relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", className), ...props, children: [(0, import_jsx_runtime.jsx)(index_parts_exports.ItemText, { className: "flex flex-1 shrink-0 gap-2 whitespace-nowrap", children }), (0, import_jsx_runtime.jsx)(index_parts_exports.ItemIndicator, { render: (0, import_jsx_runtime.jsx)("span", { className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center" }), children: (0, import_jsx_runtime.jsx)(Check, { className: "pointer-events-none" }) })] });
}
function SelectScrollUpButton({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.ScrollUpArrow, { "data-slot": "select-scroll-up-button", className: cn("top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: (0, import_jsx_runtime.jsx)(ChevronUp, {}) });
}
function SelectScrollDownButton({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.ScrollDownArrow, { "data-slot": "select-scroll-down-button", className: cn("bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: (0, import_jsx_runtime.jsx)(ChevronDown, {}) });
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/ui/dropdown-menu.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function DropdownMenu({ ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports2.Root, { "data-slot": "dropdown-menu", ...props });
}
function DropdownMenuTrigger({ ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports2.Trigger, { "data-slot": "dropdown-menu-trigger", ...props });
}
function DropdownMenuContent({ align = "start", alignOffset = 0, side = "bottom", sideOffset = 4, className, ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports2.Portal, { children: (0, import_jsx_runtime2.jsx)(index_parts_exports2.Positioner, { className: "isolate z-50 outline-none", align, alignOffset, side, sideOffset, children: (0, import_jsx_runtime2.jsx)(index_parts_exports2.Popup, { "data-slot": "dropdown-menu-content", className: cn("z-50 max-h-(--available-height) w-(--anchor-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:overflow-hidden data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props }) }) });
}
function DropdownMenuGroup({ ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports2.Group, { "data-slot": "dropdown-menu-group", ...props });
}
function DropdownMenuLabel({ className, inset, ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports2.GroupLabel, { "data-slot": "dropdown-menu-label", "data-inset": inset, className: cn("px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:pl-7", className), ...props });
}
function DropdownMenuItem({ className, inset, variant = "default", ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports2.Item, { "data-slot": "dropdown-menu-item", "data-inset": inset, "data-variant": variant, className: cn("group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive", className), ...props });
}
function DropdownMenuRadioGroup({ ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports2.RadioGroup, { "data-slot": "dropdown-menu-radio-group", ...props });
}
function DropdownMenuRadioItem({ className, children, inset, ...props }) {
  return (0, import_jsx_runtime2.jsxs)(index_parts_exports2.RadioItem, { "data-slot": "dropdown-menu-radio-item", "data-inset": inset, className: cn("relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: [(0, import_jsx_runtime2.jsx)("span", { className: "pointer-events-none absolute right-2 flex items-center justify-center", "data-slot": "dropdown-menu-radio-item-indicator", children: (0, import_jsx_runtime2.jsx)(index_parts_exports2.RadioItemIndicator, { children: (0, import_jsx_runtime2.jsx)(Check, {}) }) }), children] });
}
function DropdownMenuSeparator({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports2.Separator, { "data-slot": "dropdown-menu-separator", className: cn("-mx-1 my-1 h-px bg-border", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/ui/badge.js
var badgeVariantsBase = cva("group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
      secondary: "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
      destructive: "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
      outline: "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
      ghost: "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
      link: "text-primary underline-offset-4 hover:underline"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function badgeVariants(props) {
  return badgeVariantsBase(props);
}
function Badge({ className, variant = "default", render, ...props }) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps({
      className: cn(badgeVariants({ variant }), className)
    }, props),
    render,
    state: {
      slot: "badge",
      variant
    }
  });
}

export {
  Select,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectItem,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  Badge
};
//# sourceMappingURL=chunk-XZ3IOV4Z.js.map
