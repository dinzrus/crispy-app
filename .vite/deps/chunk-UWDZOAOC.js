import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/ag-section.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function AgSection({ id, title, description, actions, children, className }) {
  return (0, import_jsx_runtime.jsxs)("section", { className: cn("max-w-2xl space-y-3", className), "aria-labelledby": id, children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [(0, import_jsx_runtime.jsxs)("div", { className: "min-w-0 space-y-1", children: [(0, import_jsx_runtime.jsx)("h2", { id, className: "font-heading text-sm font-semibold", children: title }), description ? (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted-foreground", children: description }) : null] }), actions ? (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2", children: actions }) : null] }), children] });
}

export {
  AgSection
};
//# sourceMappingURL=chunk-UWDZOAOC.js.map
