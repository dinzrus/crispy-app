import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/page-container.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function PageContainer({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("section", { className: cn("w-full space-y-6 p-4 sm:p-6 md:p-8", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/page-header.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function PageHeader({ actions, description, title }) {
  return (0, import_jsx_runtime2.jsxs)("header", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [(0, import_jsx_runtime2.jsxs)("div", { className: "min-w-0", children: [(0, import_jsx_runtime2.jsx)("h1", { className: "font-heading text-2xl font-semibold tracking-tight", children: title }), description ? (0, import_jsx_runtime2.jsx)("p", { className: "mt-1.5 max-w-3xl text-sm text-muted-foreground", children: description }) : null] }), actions ? (0, import_jsx_runtime2.jsx)("div", { className: "flex shrink-0 items-center gap-2", children: actions }) : null] });
}

export {
  PageContainer,
  PageHeader
};
//# sourceMappingURL=chunk-D4F6KA43.js.map
