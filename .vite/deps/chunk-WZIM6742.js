import {
  index_parts_exports
} from "./chunk-4ECSGUJR.js";
import {
  cva
} from "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/ui/tabs.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Tabs({ className, orientation = "horizontal", ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Root, { "data-slot": "tabs", "data-orientation": orientation, className: cn("group/tabs flex gap-2 data-horizontal:flex-col", className), ...props });
}
var tabsListVariants = cva("group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none", {
  variants: {
    variant: {
      default: "bg-muted",
      folder: "gap-1 rounded-none p-0",
      line: "gap-1 bg-transparent"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function TabsList({ className, variant = "default", ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.List, { "data-slot": "tabs-list", "data-variant": variant, className: cn(tabsListVariants({ variant }), className), ...props });
}
function TabsTrigger({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Tab, { "data-slot": "tabs-trigger", className: cn("relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent", "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground", "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100", "group-data-[variant=folder]/tabs-list:h-full group-data-[variant=folder]/tabs-list:rounded-t-lg group-data-[variant=folder]/tabs-list:rounded-b-none group-data-[variant=folder]/tabs-list:px-3 group-data-[variant=folder]/tabs-list:focus-visible:-outline-offset-4", "group-data-[variant=folder]/tabs-list:data-active:border-border group-data-[variant=folder]/tabs-list:data-active:border-b-card group-data-[variant=folder]/tabs-list:data-active:bg-card group-data-[variant=folder]/tabs-list:data-active:font-semibold group-data-[variant=folder]/tabs-list:data-active:text-primary", className), ...props });
}
function TabsContent({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Panel, { "data-slot": "tabs-content", className: cn("flex-1 text-sm outline-none", className), ...props });
}

export {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent
};
//# sourceMappingURL=chunk-WZIM6742.js.map
