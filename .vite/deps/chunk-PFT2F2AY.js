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

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/ui/empty.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Empty({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "empty", className: cn("flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-xl border-dashed p-6 text-center text-balance", className), ...props });
}
function EmptyHeader({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "empty-header", className: cn("flex max-w-sm flex-col items-center gap-2", className), ...props });
}
var emptyMediaVariantsBase = cva("mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function emptyMediaVariants(props) {
  return emptyMediaVariantsBase(props);
}
function EmptyMedia({ className, variant = "default", ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "empty-icon", "data-variant": variant, className: cn(emptyMediaVariants({ variant, className })), ...props });
}
function EmptyTitle({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "empty-title", className: cn("font-heading text-sm font-medium tracking-tight", className), ...props });
}
function EmptyDescription({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "empty-description", className: cn("text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", className), ...props });
}
function EmptyContent({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "empty-content", className: cn("flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance", className), ...props });
}

export {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent
};
//# sourceMappingURL=chunk-PFT2F2AY.js.map
