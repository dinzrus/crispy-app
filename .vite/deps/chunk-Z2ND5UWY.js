import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from "./chunk-PFT2F2AY.js";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle
} from "./chunk-2EWUZALA.js";
import {
  Skeleton
} from "./chunk-3NAL7OK5.js";
import {
  Button
} from "./chunk-42UAENNV.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  CircleAlert
} from "./chunk-LTCDQ2QN.js";
import {
  ApiClientError
} from "./chunk-6C2YBHAY.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/ag-states.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function AgListSkeleton({ rows = 4, className }) {
  const { t } = useTranslation();
  return (0, import_jsx_runtime.jsx)("div", { role: "status", "aria-label": t("common.loading"), className: cn("space-y-2 rounded-lg border bg-card p-3", className), children: Array.from({ length: rows }, (_, index) => (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-7 w-full" }, index)) });
}
function AgLoadError({ title, error, onRetry }) {
  const { t } = useTranslation();
  const status = error instanceof ApiClientError ? error.status : void 0;
  return (0, import_jsx_runtime.jsxs)(Alert, { variant: "destructive", children: [(0, import_jsx_runtime.jsx)(CircleAlert, {}), (0, import_jsx_runtime.jsx)(AlertTitle, { children: title }), (0, import_jsx_runtime.jsx)(AlertDescription, { children: status === 403 ? t("common.forbidden") : status === 404 ? t("common.notFound") : t("common.requestFailed") }), onRetry && status !== 403 ? (0, import_jsx_runtime.jsx)(AlertAction, { children: (0, import_jsx_runtime.jsx)(Button, { variant: "outline", size: "sm", onClick: onRetry, children: t("common.retry") }) }) : null] });
}
function AgEmpty({ icon, title, description, action }) {
  return (0, import_jsx_runtime.jsxs)(Empty, { className: "min-h-48 border border-dashed", children: [(0, import_jsx_runtime.jsxs)(EmptyHeader, { children: [(0, import_jsx_runtime.jsx)(EmptyMedia, { variant: "icon", children: icon }), (0, import_jsx_runtime.jsx)(EmptyTitle, { children: title }), description ? (0, import_jsx_runtime.jsx)(EmptyDescription, { children: description }) : null] }), action ? (0, import_jsx_runtime.jsx)(EmptyContent, { children: action }) : null] });
}
function SectionHeading({ id, title, description, actions }) {
  return (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-end justify-between gap-3", children: [(0, import_jsx_runtime.jsxs)("div", { className: "min-w-0", children: [(0, import_jsx_runtime.jsx)("h2", { id, className: "font-heading text-sm font-semibold", children: title }), description ? (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted-foreground", children: description }) : null] }), actions ? (0, import_jsx_runtime.jsx)("div", { className: "flex shrink-0 items-center gap-2", children: actions }) : null] });
}

export {
  AgListSkeleton,
  AgLoadError,
  AgEmpty,
  SectionHeading
};
//# sourceMappingURL=chunk-Z2ND5UWY.js.map
