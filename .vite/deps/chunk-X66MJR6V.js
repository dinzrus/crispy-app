import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/ui/table.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Table({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "table-container", className: "relative w-full overflow-x-auto", children: (0, import_jsx_runtime.jsx)("table", { "data-slot": "table", className: cn("w-full caption-bottom text-sm", className), ...props }) });
}
function TableHeader({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("thead", { "data-slot": "table-header", className: cn("[&_tr]:border-b", className), ...props });
}
function TableBody({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("tbody", { "data-slot": "table-body", className: cn("[&_tr:last-child]:border-0", className), ...props });
}
function TableFooter({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("tfoot", { "data-slot": "table-footer", className: cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className), ...props });
}
function TableRow({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("tr", { "data-slot": "table-row", className: cn("border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted", className), ...props });
}
function TableHead({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("th", { "data-slot": "table-head", className: cn("h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0", className), ...props });
}
function TableCell({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("td", { "data-slot": "table-cell", className: cn("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0", className), ...props });
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell
};
//# sourceMappingURL=chunk-X66MJR6V.js.map
