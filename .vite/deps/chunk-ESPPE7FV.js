import {
  Button,
  Input,
  MAIL_PLUGIN_NS,
  NativeSelect
} from "./chunk-V452PHRI.js";
import {
  ChevronLeft,
  ChevronRight
} from "./chunk-LTCDQ2QN.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-pagination.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var MAIL_PAGE_SIZE = 20;
var MAIL_PAGE_SIZES = [20, 50, 100];
function MailPagination({ page, pageSize, total, hasNext, maxPage, disabled, onPageChange, onPageSizeChange }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const [draft, setDraft] = (0, import_react.useState)();
  const pageCount = total === void 0 ? void 0 : Math.max(1, Math.ceil(total / pageSize));
  const lastPage = maxPage !== void 0 ? Math.min(maxPage, pageCount ?? maxPage) : pageCount ?? (hasNext ? void 0 : page);
  const value = (draft == null ? void 0 : draft.page) === page ? draft.value : String(page);
  const target = Number(value);
  const valid = Number.isSafeInteger(target) && target >= 1 && target <= Math.floor(Number.MAX_SAFE_INTEGER / pageSize) && (lastPage === void 0 || target <= lastPage);
  const pages = [
    .../* @__PURE__ */ new Set([
      1,
      page - 1,
      page,
      page + 1,
      ...pageCount === void 0 || lastPage !== void 0 && pageCount > lastPage ? [] : [pageCount]
    ])
  ].filter((number) => number >= 1 && number <= (lastPage ?? page + 1)).sort((a, b) => a - b);
  const changePage = (next) => {
    if (disabled || next === page)
      return;
    setDraft(void 0);
    onPageChange(next);
  };
  return (0, import_jsx_runtime.jsxs)("nav", { "aria-label": t("pagination.label", { defaultValue: "Pagination" }), className: "flex shrink-0 flex-wrap items-center justify-end gap-2 border-t p-3", children: [(0, import_jsx_runtime.jsxs)("span", { className: "mr-auto text-sm tabular-nums text-muted-foreground", role: "status", children: [(0, import_jsx_runtime.jsx)("span", { children: t("pagination.page", {
    defaultValue: `Page ${page} · ${pageSize} per page`,
    page,
    pageSize
  }) }), total !== void 0 ? ` · ${t("pagination.total", { defaultValue: `${total} records`, count: total })}` : null] }), (0, import_jsx_runtime.jsx)(NativeSelect, { "aria-label": t("pagination.pageSize", { defaultValue: "Rows per page" }), className: "w-auto", disabled, value: pageSize, onChange: (event) => {
    setDraft(void 0);
    onPageSizeChange(Number(event.target.value));
  }, children: MAIL_PAGE_SIZES.map((size) => (0, import_jsx_runtime.jsx)("option", { value: size, children: t("pagination.perPage", {
    defaultValue: `${size} per page`,
    count: size
  }) }, size)) }), (0, import_jsx_runtime.jsx)(Button, { variant: "outline", className: "h-8 min-w-8 px-2", "aria-label": t("workspace.previousPage", {
    defaultValue: "Previous page"
  }), disabled: disabled || page <= 1, onClick: () => changePage(page - 1), children: (0, import_jsx_runtime.jsx)(ChevronLeft, { "aria-hidden": "true", className: "size-4" }) }), pages.map((number, index) => (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-2", children: [index > 0 && number - pages[index - 1] > 1 ? (0, import_jsx_runtime.jsx)("span", { "aria-hidden": "true", className: "text-muted-foreground", children: "…" }) : null, (0, import_jsx_runtime.jsx)(Button, { variant: number === page ? "default" : "outline", className: "h-8 min-w-8 px-2", "aria-label": t("pagination.selectPage", {
    defaultValue: `Page ${number}`,
    page: number
  }), "aria-current": number === page ? "page" : void 0, disabled, onClick: () => changePage(number), children: number })] }, number)), (0, import_jsx_runtime.jsx)(Button, { variant: "outline", className: "h-8 min-w-8 px-2", "aria-label": t("workspace.nextPage", { defaultValue: "Next page" }), disabled: disabled || (pageCount === void 0 || maxPage !== void 0 ? !hasNext : page >= pageCount), onClick: () => changePage(page + 1), children: (0, import_jsx_runtime.jsx)(ChevronRight, { "aria-hidden": "true", className: "size-4" }) }), (0, import_jsx_runtime.jsxs)("form", { className: "flex items-center gap-2", onSubmit: (event) => {
    event.preventDefault();
    if (valid)
      changePage(target);
  }, children: [(0, import_jsx_runtime.jsx)(Input, { "aria-label": t("pagination.jumpTo", { defaultValue: "Go to page" }), className: "h-8 w-16", type: "number", min: 1, max: lastPage, step: 1, disabled, value, onChange: (event) => setDraft({ page, value: event.target.value }) }), (0, import_jsx_runtime.jsx)(Button, { type: "submit", variant: "outline", className: "h-8 min-w-8 px-2", disabled: disabled || !valid || target === page, children: t("pagination.go", { defaultValue: "Go" }) })] })] });
}

export {
  MAIL_PAGE_SIZE,
  MailPagination
};
//# sourceMappingURL=chunk-ESPPE7FV.js.map
