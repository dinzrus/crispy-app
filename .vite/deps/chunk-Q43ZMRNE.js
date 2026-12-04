import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from "./chunk-4JI7GKT4.js";
import {
  BrandLoadingMark,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  ListFeedback,
  ListFeedbackActions,
  RefreshIndicator,
  RowActions
} from "./chunk-FUYDDDZF.js";
import {
  FeedbackForm,
  PermissionFilter,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  permissionFilterLabels,
  useIsPhone
} from "./chunk-AOWB65XB.js";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "./chunk-FHQQ4GHK.js";
import {
  useListData,
  usePageLeave
} from "./chunk-2UZ6USK7.js";
import {
  Badge,
  Label
} from "./chunk-Y4LJF3QJ.js";
import {
  Alert,
  AlertDescription,
  Button,
  ConfirmAction,
  Input,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SettingsError,
  SettingsLoading,
  useTableUrlState
} from "./chunk-J7DYEUUH.js";
import {
  index_parts_exports
} from "./chunk-2X2NIWCL.js";
import {
  useCan
} from "./chunk-GEU5ZPXO.js";
import {
  RESERVED_RULE_KEYS,
  actionKey,
  editableRule,
  newRuleResources,
  replaceRuleScope,
  resourceKey,
  ruleResourceLabels,
  ruleResources,
  ruleScopes,
  suggestRuleKey
} from "./chunk-XW36FZX7.js";
import {
  permissionFilterFieldLabel,
  useAuthorizationClient,
  useAuthorizationSettings
} from "./chunk-AASDBMAI.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  useAuthentication
} from "./chunk-BHHZZKQF.js";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUpDown,
  EyeOff,
  Funnel,
  Plus,
  X
} from "./chunk-LTCDQ2QN.js";
import {
  ApiClientError,
  resolveListState,
  useApiClient,
  useSubmission,
  useToaster
} from "./chunk-6C2YBHAY.js";
import {
  Link,
  useLocation,
  useOutlet,
  useResolvedPath,
  useSearchParams
} from "./chunk-62XVRVAV.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/data-rule-list.js
var import_jsx_runtime14 = __toESM(require_jsx_runtime(), 1);
var import_react9 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/data-table/data-table.js
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/data-table/filters.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/ui/sheet.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Sheet({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Root, { "data-slot": "sheet", ...props });
}
function SheetTrigger({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Trigger, { "data-slot": "sheet-trigger", ...props });
}
function SheetPortal({ ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Portal, { "data-slot": "sheet-portal", ...props });
}
function SheetOverlay({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Backdrop, { "data-slot": "sheet-overlay", className: cn("fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs", className), ...props });
}
function SheetContent({ className, children, side = "right", showCloseButton = true, ...props }) {
  const { t } = useTranslation();
  return (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [(0, import_jsx_runtime.jsx)(SheetOverlay, { forceRender: true }), (0, import_jsx_runtime.jsxs)(index_parts_exports.Popup, { "data-slot": "sheet-content", "data-side": side, className: cn("fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm", className), ...props, children: [children, showCloseButton && (0, import_jsx_runtime.jsxs)(index_parts_exports.Close, { "data-slot": "sheet-close", render: (0, import_jsx_runtime.jsx)(Button, { variant: "ghost", className: "absolute top-3 right-3", size: "icon-sm" }), children: [(0, import_jsx_runtime.jsx)(X, {}), (0, import_jsx_runtime.jsx)("span", { className: "sr-only", children: t("actions.close") })] })] })] });
}
function SheetHeader({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "sheet-header", className: cn("flex flex-col gap-0.5 p-4", className), ...props });
}
function SheetFooter({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("div", { "data-slot": "sheet-footer", className: cn("mt-auto flex flex-col gap-2 p-4", className), ...props });
}
function SheetTitle({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Title, { "data-slot": "sheet-title", className: cn("font-heading text-base font-medium text-foreground", className), ...props });
}
function SheetDescription({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Description, { "data-slot": "sheet-description", className: cn("text-sm text-muted-foreground", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/data-table/filters.js
var FilterPlacementContext = (0, import_react.createContext)("inline");
function DataTableInlineFilters({ children }) {
  return (0, import_jsx_runtime2.jsx)(FilterPlacementContext.Provider, { value: "inline", children });
}
function DataTableFilterSheet({ count, children }) {
  const { t } = useTranslation();
  const [open, setOpen] = (0, import_react.useState)(false);
  const title = t("dataTable.filters", { defaultValue: "Filters" });
  return (0, import_jsx_runtime2.jsxs)(Sheet, { open, onOpenChange: setOpen, children: [(0, import_jsx_runtime2.jsxs)(SheetTrigger, { render: (0, import_jsx_runtime2.jsx)(Button, { variant: "outline", size: "icon", className: "relative shrink-0", "aria-label": count > 0 ? t("dataTable.filtersApplied", {
    count,
    defaultValue: "Filters · {{count}}"
  }) : title }), children: [(0, import_jsx_runtime2.jsx)(Funnel, {}), count > 0 ? (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": "true", className: "absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground tabular-nums", children: count }) : null] }), (0, import_jsx_runtime2.jsxs)(SheetContent, { side: "bottom", className: "max-h-[calc(100dvh-2rem)] gap-0", children: [(0, import_jsx_runtime2.jsx)(SheetHeader, { children: (0, import_jsx_runtime2.jsx)(SheetTitle, { children: title }) }), (0, import_jsx_runtime2.jsx)("div", { className: "flex min-h-0 flex-col gap-4 overflow-y-auto px-4 pb-[max(1rem,env(safe-area-inset-bottom))]", children: (0, import_jsx_runtime2.jsx)(FilterPlacementContext.Provider, { value: "sheet", children }) })] })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/data-table/pagination.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var DEFAULT_PAGE_SIZE_OPTIONS = [10, 20, 30, 40, 50];
function DataTablePagination({ table, pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS, showSelectedCount = true, disabled = false, countPending = false, className, ...props }) {
  const { t } = useTranslation();
  const { pageIndex, pageSize } = table.getState().pagination;
  const pageCount = Math.max(table.getPageCount(), 1);
  const selected = table.getFilteredSelectedRowModel().rows.length;
  const total = table.getFilteredRowModel().rows.length;
  const options = pageSizeOptions.includes(pageSize) ? pageSizeOptions : [...pageSizeOptions, pageSize].sort((a, b) => a - b);
  return (0, import_jsx_runtime3.jsxs)("div", { className: cn("flex flex-wrap items-center justify-between gap-4 px-2", className), ...props, children: [(0, import_jsx_runtime3.jsx)("div", { className: cn("flex-1 text-sm text-muted-foreground", countPending && "invisible"), "aria-hidden": countPending || void 0, children: showSelectedCount ? t("dataTable.selectedCount", {
    defaultValue: "{{selected}} of {{total}} row(s) selected.",
    selected,
    total
  }) : null }), (0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-0 flex-wrap items-center justify-end gap-x-6 gap-y-3 lg:gap-x-8", children: [(0, import_jsx_runtime3.jsxs)("div", { className: "flex shrink-0 items-center gap-2", children: [(0, import_jsx_runtime3.jsx)("p", { className: "text-sm font-medium whitespace-nowrap", children: t("dataTable.rowsPerPage", { defaultValue: "Rows per page" }) }), (0, import_jsx_runtime3.jsxs)(Select, { disabled, value: String(pageSize), onValueChange: (value) => {
    if (value)
      table.setPageSize(Number(value));
  }, children: [(0, import_jsx_runtime3.jsx)(SelectTrigger, { size: "sm", className: "w-[70px] shrink-0", "aria-label": t("dataTable.rowsPerPage", {
    defaultValue: "Rows per page"
  }), children: (0, import_jsx_runtime3.jsx)(SelectValue, {}) }), (0, import_jsx_runtime3.jsx)(SelectContent, { side: "top", className: "w-auto max-w-[min(var(--container-sm),var(--available-width))] min-w-(--anchor-width) [&_[data-slot=select-item]>:first-child]:whitespace-normal", children: options.map((size) => (0, import_jsx_runtime3.jsx)(SelectItem, { value: String(size), children: size }, size)) })] })] }), (0, import_jsx_runtime3.jsx)("div", { className: cn("shrink-0 text-sm font-medium whitespace-nowrap tabular-nums", countPending && "invisible"), "aria-hidden": countPending || void 0, children: t("dataTable.pageOf", {
    defaultValue: "Page {{page}} of {{pageCount}}",
    page: pageIndex + 1,
    pageCount
  }) }), (0, import_jsx_runtime3.jsxs)("div", { className: "flex shrink-0 items-center gap-2", children: [(0, import_jsx_runtime3.jsxs)(Button, { variant: "outline", size: "icon-sm", className: "hidden lg:flex", onClick: () => table.setPageIndex(0), disabled: disabled || !table.getCanPreviousPage(), children: [(0, import_jsx_runtime3.jsx)("span", { className: "sr-only", children: t("dataTable.firstPage", { defaultValue: "Go to first page" }) }), (0, import_jsx_runtime3.jsx)(ChevronsLeft, {})] }), (0, import_jsx_runtime3.jsxs)(Button, { variant: "outline", size: "icon-sm", onClick: () => table.previousPage(), disabled: disabled || !table.getCanPreviousPage(), children: [(0, import_jsx_runtime3.jsx)("span", { className: "sr-only", children: t("dataTable.previousPage", {
    defaultValue: "Go to previous page"
  }) }), (0, import_jsx_runtime3.jsx)(ChevronLeft, {})] }), (0, import_jsx_runtime3.jsxs)(Button, { variant: "outline", size: "icon-sm", onClick: () => table.nextPage(), disabled: disabled || !table.getCanNextPage(), children: [(0, import_jsx_runtime3.jsx)("span", { className: "sr-only", children: t("dataTable.nextPage", { defaultValue: "Go to next page" }) }), (0, import_jsx_runtime3.jsx)(ChevronRight, {})] }), (0, import_jsx_runtime3.jsxs)(Button, { variant: "outline", size: "icon-sm", className: "hidden lg:flex", onClick: () => table.setPageIndex(pageCount - 1), disabled: disabled || !table.getCanNextPage(), children: [(0, import_jsx_runtime3.jsx)("span", { className: "sr-only", children: t("dataTable.lastPage", { defaultValue: "Go to last page" }) }), (0, import_jsx_runtime3.jsx)(ChevronsRight, {})] })] })] })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/data-table/sort-menu.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
function DataTableSortMenu({ table, className, compact = false, getColumnLabel }) {
  const { t } = useTranslation();
  const columns = table.getAllColumns().filter((column) => column.getCanSort());
  if (columns.length === 0)
    return null;
  const [current] = table.getState().sorting;
  const value = current ? `${current.desc ? "desc" : "asc"}:${current.id}` : "";
  return (0, import_jsx_runtime4.jsxs)(DropdownMenu, { children: [(0, import_jsx_runtime4.jsxs)(DropdownMenuTrigger, { render: compact ? (0, import_jsx_runtime4.jsx)(Button, { variant: "outline", size: "icon", "aria-label": t("dataTable.sort", { defaultValue: "Sort" }), className: cn("relative shrink-0", className) }) : (0, import_jsx_runtime4.jsx)(Button, { variant: "outline", size: "sm", className: cn("h-8", className) }), children: [(0, import_jsx_runtime4.jsx)(ArrowUpDown, {}), compact ? current ? (0, import_jsx_runtime4.jsx)("span", { "aria-hidden": "true", className: "absolute top-1 right-1 size-1.5 rounded-full bg-primary" }) : null : t("dataTable.sort", { defaultValue: "Sort" })] }), (0, import_jsx_runtime4.jsx)(DropdownMenuContent, { align: "end", className: "w-auto min-w-40", children: (0, import_jsx_runtime4.jsxs)(DropdownMenuGroup, { children: [(0, import_jsx_runtime4.jsx)(DropdownMenuLabel, { children: t("dataTable.sortBy", { defaultValue: "Sort by" }) }), (0, import_jsx_runtime4.jsx)(DropdownMenuSeparator, {}), (0, import_jsx_runtime4.jsx)(DropdownMenuRadioGroup, { value, onValueChange: (next) => {
    const separator = next.indexOf(":");
    table.setSorting([
      {
        id: next.slice(separator + 1),
        desc: next.slice(0, separator) === "desc"
      }
    ]);
  }, children: columns.flatMap((column) => {
    const label = getColumnLabel(column);
    return ["asc", "desc"].map((direction) => (0, import_jsx_runtime4.jsxs)(DropdownMenuRadioItem, { value: `${direction}:${column.id}`, children: [label, " ·", " ", direction === "asc" ? t("dataTable.sortAscending", { defaultValue: "Asc" }) : t("dataTable.sortDescending", { defaultValue: "Desc" })] }, `${direction}:${column.id}`));
  }) })] }) })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/data-table/data-table.js
function columnId(column) {
  if (column.id)
    return column.id;
  if ("accessorKey" in column && typeof column.accessorKey === "string")
    return column.accessorKey.replaceAll(".", "_");
  return typeof column.header === "string" ? column.header : void 0;
}
function limitSorting(columns, sortable) {
  return columns.map((column) => {
    const id = columnId(column);
    const limited = {
      ...column,
      enableSorting: column.enableSorting !== false && id !== void 0 && sortable.includes(id)
    };
    return "columns" in column && column.columns ? { ...limited, columns: limitSorting(column.columns, sortable) } : limited;
  });
}
function DataTable({ columns, data, className, toolbar, emptyMessage, pagination = true, pageSize = 10, pageSizeOptions, getRowId, onRowClick, manualPagination = false, rowCount, paginationState, onPaginationChange, manualSorting = false, sortingState, onSortingChange, showSelectedCount = true, loading, loadingIdentity, listState, onRetry, onClearFilters, filtered = false, emptyAction, search, filters, filterCount = 0, summary, getColumnLabel, renderCard, actionsColumnId = "actions", selectionColumnId = "select", sortableColumns }) {
  var _a;
  const { t } = useTranslation();
  const phone = useIsPhone(renderCard !== void 0 || filters !== void 0);
  const cards = phone && renderCard;
  const tableData = (0, import_react2.useMemo)(() => [...data], [data]);
  const sortableKey = sortableColumns == null ? void 0 : sortableColumns.join("\0");
  const tableColumns = (0, import_react2.useMemo)(() => sortableKey === void 0 ? columns : limitSorting(columns, sortableKey ? sortableKey.split("\0") : []), [columns, sortableKey]);
  const [sorting, setSorting] = (0, import_react2.useState)([]);
  const [columnFilters, setColumnFilters] = (0, import_react2.useState)([]);
  const [columnVisibility, setColumnVisibility] = (0, import_react2.useState)({});
  const [rowSelection, setRowSelection] = (0, import_react2.useState)({});
  const table = useReactTable({
    data: tableData,
    columns: tableColumns,
    manualPagination,
    // Controlled hosts own URL page resets and correction after writes.
    autoResetPageIndex: paginationState === void 0,
    rowCount,
    manualSorting,
    ...onPaginationChange ? { onPaginationChange } : {},
    getRowId,
    state: {
      sorting: sortingState ?? sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      ...paginationState ? { pagination: paginationState } : {}
    },
    initialState: { pagination: { pageSize } },
    onSortingChange: onSortingChange ?? setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    ...!manualSorting ? { getSortedRowModel: getSortedRowModel() } : {},
    getFilteredRowModel: getFilteredRowModel(),
    ...pagination && !manualPagination ? { getPaginationRowModel: getPaginationRowModel() } : {}
  });
  const rows = table.getRowModel().rows;
  const phoneSort = cards && getColumnLabel !== void 0 ? getColumnLabel : void 0;
  const selectionHeader = cards ? (_a = table.getHeaderGroups().at(-1)) == null ? void 0 : _a.headers.find((header) => header.column.id === selectionColumnId && header.column.getIsVisible()) : void 0;
  const requestedState = (listState === "ready" && rows.length === 0 ? columnFilters.length > 0 ? "no-results" : "empty" : listState) ?? (loading && data.length === 0 ? "loading" : rows.length ? "ready" : columnFilters.length ? "no-results" : "empty");
  const state = (requestedState === "empty" || requestedState === "no-results") && (manualPagination && columnFilters.length === 0 && (rowCount ?? 0) > 0 || !manualPagination && table.getPrePaginationRowModel().rows.length > 0) ? "loading" : requestedState;
  const clearFilters = () => {
    table.resetColumnFilters();
    table.setPageIndex(0);
    onClearFilters == null ? void 0 : onClearFilters();
  };
  const clearsWithResults = filtered && onClearFilters !== void 0;
  const hasStateActions = state === "no-results" && (columnFilters.length > 0 || onClearFilters !== void 0) || clearsWithResults && state !== "forbidden" && state !== "unauthenticated" || (state === "failed" || state === "refresh-failed") && onRetry !== void 0 || state === "unauthenticated";
  const showRows = rows.length > 0 && (state === "ready" || state === "refresh-failed");
  const showFeedback = !showRows || state === "refresh-failed";
  const feedbackColumnCount = Math.max(1, table.getVisibleLeafColumns().length);
  const showPagination = pagination && (state === "ready" || state === "refresh-failed" && rows.length > 0);
  const bodyRef = (0, import_react2.useRef)(null);
  const cardListRef = (0, import_react2.useRef)(null);
  const footerRef = (0, import_react2.useRef)(null);
  const [reserved, setReserved] = (0, import_react2.useState)();
  if (!showRows && state !== "loading" && reserved !== void 0)
    setReserved(void 0);
  (0, import_react2.useEffect)(() => {
    const body = bodyRef.current ?? cardListRef.current;
    if (!showRows || !body || typeof ResizeObserver === "undefined")
      return;
    const footer = footerRef.current;
    const observer = new ResizeObserver(() => {
      const next = {
        body: body.offsetHeight,
        footer: (footer == null ? void 0 : footer.offsetHeight) ?? 0
      };
      setReserved((old) => (old == null ? void 0 : old.body) === next.body && old.footer === next.footer ? old : next);
    });
    observer.observe(body);
    if (footer)
      observer.observe(footer);
    return () => observer.disconnect();
  }, [showRows, showPagination, cards]);
  const reserving = state === "loading" && reserved !== void 0;
  return (0, import_jsx_runtime5.jsxs)("div", { className: cn("flex flex-col gap-4", className), children: [toolbar || hasStateActions || search !== void 0 || filters !== void 0 || summary != null || phoneSort ? (0, import_jsx_runtime5.jsxs)("div", { "data-slot": "data-table-toolbar", className: "flex flex-wrap items-center gap-2", children: [search !== void 0 ? (0, import_jsx_runtime5.jsx)("div", { className: "flex min-w-0 flex-1 basis-40 md:max-w-sm", children: search }) : null, filters === void 0 ? null : phone ? (0, import_jsx_runtime5.jsx)(DataTableFilterSheet, { count: filterCount, children: filters }) : (0, import_jsx_runtime5.jsx)(DataTableInlineFilters, { children: filters }), phoneSort ? (0, import_jsx_runtime5.jsx)(DataTableSortMenu, { table, compact: true, getColumnLabel: phoneSort }) : null, toolbar == null ? void 0 : toolbar(table), summary != null ? (0, import_jsx_runtime5.jsx)("span", { "data-slot": "data-table-summary", className: "ml-auto hidden text-sm text-muted-foreground md:inline", children: summary }) : null, (0, import_jsx_runtime5.jsx)(ListFeedbackActions, { state, onClear: columnFilters.length > 0 || onClearFilters ? clearFilters : void 0, filtered: clearsWithResults, onRetry, busy: loading })] }) : null, cards ? (0, import_jsx_runtime5.jsxs)("div", { className: "relative", children: [(0, import_jsx_runtime5.jsx)(RefreshIndicator, { pending: Boolean(loading && showRows && state !== "refresh-failed"), identity: loadingIdentity }), showFeedback ? (0, import_jsx_runtime5.jsx)("div", { className: "rounded-lg border", style: reserving && reserved.body > 0 ? { height: reserved.body } : void 0, children: state !== "loading" || loading !== false ? (0, import_jsx_runtime5.jsx)(ListFeedback, { state, identity: loadingIdentity, empty: emptyMessage, emptyAction }) : null }) : null, showRows && selectionHeader ? (0, import_jsx_runtime5.jsxs)("label", { "data-slot": "data-table-card-select-all", className: "mb-2 flex items-center gap-3 rounded-lg border px-4 py-2 text-sm", children: [flexRender(selectionHeader.column.columnDef.header, selectionHeader.getContext()), (0, import_jsx_runtime5.jsx)("span", { "aria-hidden": "true", children: t("dataTable.selectPage", {
    defaultValue: "Select all on this page"
  }) })] }) : null, showRows ? (0, import_jsx_runtime5.jsx)("ul", { ref: cardListRef, "aria-busy": loading, className: cn("flex flex-col gap-2", showFeedback && "mt-2"), children: rows.map((row) => (0, import_jsx_runtime5.jsx)(DataTableCard, { row, render: cards, actionsColumnId }, row.id)) }) : null] }) : (0, import_jsx_runtime5.jsxs)("div", { className: "relative overflow-hidden rounded-lg border", children: [(0, import_jsx_runtime5.jsx)(RefreshIndicator, { pending: Boolean(loading && showRows && state !== "refresh-failed"), identity: loadingIdentity }), (0, import_jsx_runtime5.jsxs)(Table, { "aria-busy": loading && showRows, children: [(0, import_jsx_runtime5.jsx)(TableHeader, { children: table.getHeaderGroups().map((headerGroup) => (0, import_jsx_runtime5.jsx)(TableRow, { children: headerGroup.headers.map((header) => (0, import_jsx_runtime5.jsx)(TableHead, { colSpan: header.colSpan, "aria-sort": header.column.getCanSort() ? header.column.getIsSorted() === "asc" ? "ascending" : header.column.getIsSorted() === "desc" ? "descending" : "none" : void 0, children: header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext()) }, header.id)) }, headerGroup.id)) }), (0, import_jsx_runtime5.jsxs)(TableBody, { ref: bodyRef, children: [showFeedback ? (0, import_jsx_runtime5.jsx)(TableRow, { children: (0, import_jsx_runtime5.jsx)(TableCell, { colSpan: feedbackColumnCount, className: "p-0", style: reserving && reserved.body > 0 ? { height: reserved.body } : void 0, children: state !== "loading" || loading !== false ? (0, import_jsx_runtime5.jsx)(ListFeedback, { state, identity: loadingIdentity, empty: emptyMessage, emptyAction }) : null }) }) : null, showRows ? rows.map((row) => (0, import_jsx_runtime5.jsx)(TableRow, { "data-state": row.getIsSelected() ? "selected" : void 0, className: onRowClick ? "cursor-pointer" : void 0, onClick: onRowClick ? () => onRowClick(row) : void 0, children: row.getVisibleCells().map((cell) => (0, import_jsx_runtime5.jsx)(TableCell, { children: flexRender(cell.column.columnDef.cell, cell.getContext()) }, cell.id)) }, row.id)) : null] })] })] }), summary != null && showRows ? (0, import_jsx_runtime5.jsx)("p", { className: "text-sm text-muted-foreground md:hidden", children: summary }) : null, showPagination || pagination && reserving ? (0, import_jsx_runtime5.jsx)("div", { ref: footerRef, "data-slot": "data-table-footer", children: (0, import_jsx_runtime5.jsx)(DataTablePagination, { table, pageSizeOptions, showSelectedCount, disabled: loading || !showPagination, countPending: !showPagination }) }) : null] });
}
function DataTableCard({ row, render, actionsColumnId }) {
  const cell = actionsColumnId === null ? void 0 : row.getVisibleCells().find((candidate) => candidate.column.id === actionsColumnId);
  const actions = cell ? (0, import_jsx_runtime5.jsx)("div", { "data-slot": "data-table-card-actions", className: "flex shrink-0 items-center gap-1 [&_button]:min-h-8 [&_button]:min-w-8 [&_a]:min-h-8", children: flexRender(cell.column.columnDef.cell, cell.getContext()) }) : null;
  let placed = actions === null;
  const content = render(row, {
    get actions() {
      placed = true;
      return actions;
    }
  });
  return (0, import_jsx_runtime5.jsxs)("li", { "data-slot": "data-table-card", "data-state": row.getIsSelected() ? "selected" : void 0, className: placed ? void 0 : "relative [&>*:first-child]:pr-14", children: [content, placed ? null : (0, import_jsx_runtime5.jsx)("div", { className: "absolute top-2 right-2", children: actions })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/data-table/column-header.js
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
function SortIcon({ direction }) {
  if (direction === "desc")
    return (0, import_jsx_runtime6.jsx)(ArrowDown, {});
  if (direction === "asc")
    return (0, import_jsx_runtime6.jsx)(ArrowUp, {});
  return (0, import_jsx_runtime6.jsx)(ChevronsUpDown, {});
}
function DataTableColumnHeader({ column, title, className, ...props }) {
  const { t } = useTranslation();
  if (!column.getCanSort()) {
    return (0, import_jsx_runtime6.jsx)("div", { className: cn(className), ...props, children: title });
  }
  return (0, import_jsx_runtime6.jsx)("div", { className: cn("flex items-center gap-2", className), ...props, children: (0, import_jsx_runtime6.jsxs)(DropdownMenu, { children: [(0, import_jsx_runtime6.jsxs)(DropdownMenuTrigger, { render: (0, import_jsx_runtime6.jsx)(Button, { variant: "ghost", size: "sm", className: "-ml-3 h-8" }), children: [(0, import_jsx_runtime6.jsx)("span", { children: title }), (0, import_jsx_runtime6.jsx)(SortIcon, { direction: column.getIsSorted() })] }), (0, import_jsx_runtime6.jsxs)(DropdownMenuContent, { align: "start", className: "w-auto min-w-40", children: [(0, import_jsx_runtime6.jsxs)(DropdownMenuItem, { onClick: () => column.toggleSorting(false), children: [(0, import_jsx_runtime6.jsx)(ArrowUp, {}), t("dataTable.sortAscending", { defaultValue: "Asc" })] }), (0, import_jsx_runtime6.jsxs)(DropdownMenuItem, { onClick: () => column.toggleSorting(true), children: [(0, import_jsx_runtime6.jsx)(ArrowDown, {}), t("dataTable.sortDescending", { defaultValue: "Desc" })] }), column.getCanHide() ? (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [(0, import_jsx_runtime6.jsx)(DropdownMenuSeparator, {}), (0, import_jsx_runtime6.jsxs)(DropdownMenuItem, { onClick: () => column.toggleVisibility(false), children: [(0, import_jsx_runtime6.jsx)(EyeOff, {}), t("dataTable.hideColumn", { defaultValue: "Hide" })] })] }) : null] })] }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/data-table/view-options.js
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/data-table/search.js
var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
var import_react3 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/record-link.js
var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);
function RecordLink({ className, ...props }) {
  return (0, import_jsx_runtime9.jsx)(Link, { ...props, "data-slot": "record-link", className: cn("cursor-pointer font-medium text-foreground no-underline decoration-1 underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", className) });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/brand-spinner.js
var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1);
function BrandSpinner({ className, ...props }) {
  const { t } = useTranslation();
  return (0, import_jsx_runtime10.jsx)(BrandLoadingMark, { "data-slot": "spinner", role: "status", "aria-hidden": void 0, "aria-label": t("status.loading", { defaultValue: "Loading" }), className: cn("size-5 text-current", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/hooks/use-list-location.js
var import_react4 = __toESM(require_react(), 1);
function useListLocation() {
  const location = useLocation();
  const listPath = useResolvedPath(".").pathname;
  const child = useOutlet();
  const [current, setParams] = useSearchParams();
  const active = listPath === "/" && child === null || location.pathname.replace(/\/$/u, "") === listPath.replace(/\/$/u, "");
  const [last, setLast] = (0, import_react4.useState)(current);
  if (active && last !== current)
    setLast(current);
  return { params: active ? current : last, setParams, active };
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/data-rule-editor.js
var import_jsx_runtime13 = __toESM(require_jsx_runtime(), 1);
var import_react8 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/default-access-editor.js
var import_jsx_runtime11 = __toESM(require_jsx_runtime(), 1);
var import_react5 = __toESM(require_react(), 1);
function DefaultAccessEditor({ ruleKey, resource, resources, scopes, existing = false, readOnly = false, keyError, resourceError, labels, onKeyChange, onResourceChange, onScopeChange }) {
  const id = (0, import_react5.useId)();
  const groups = /* @__PURE__ */ new Map();
  for (const scope of scopes) {
    const key = scope.actionId ?? scope.action;
    const group = groups.get(key);
    if (group)
      group.scopes.push(scope);
    else
      groups.set(key, { action: scope.action, scopes: [scope] });
  }
  return (0, import_jsx_runtime11.jsxs)("div", { className: "flex min-w-0 flex-col gap-6", children: [(0, import_jsx_runtime11.jsxs)("div", { className: "grid gap-4 sm:grid-cols-2", children: [(0, import_jsx_runtime11.jsxs)("div", { className: "flex min-w-0 flex-col gap-2", children: [(0, import_jsx_runtime11.jsxs)(Label, { htmlFor: `${id}-resource`, children: [labels.resource, " *"] }), (0, import_jsx_runtime11.jsxs)(Select, { value: resource, items: resources, disabled: existing || readOnly, onValueChange: (value) => {
    if (value !== null)
      onResourceChange(value);
  }, children: [(0, import_jsx_runtime11.jsx)(SelectTrigger, { id: `${id}-resource`, "data-field-path": "resource", className: "w-full", "aria-invalid": Boolean(resourceError), "aria-describedby": resourceError ? `${id}-resource-error` : void 0, children: (0, import_jsx_runtime11.jsx)(SelectValue, { placeholder: labels.chooseResource }) }), (0, import_jsx_runtime11.jsx)(SelectContent, { className: "w-auto max-w-[min(var(--container-sm),var(--available-width))] min-w-(--anchor-width) [&_[data-slot=select-item]>:first-child]:whitespace-normal", children: (0, import_jsx_runtime11.jsx)(SelectGroup, { children: resources.map((option) => (0, import_jsx_runtime11.jsx)(SelectItem, { value: option.value, children: option.label }, option.value)) }) })] }), resourceError && (0, import_jsx_runtime11.jsx)("p", { "data-feedback-field-error": true, id: `${id}-resource-error`, className: "text-sm text-destructive", children: resourceError })] }), (0, import_jsx_runtime11.jsxs)("div", { className: "flex min-w-0 flex-col gap-2", children: [(0, import_jsx_runtime11.jsx)(Label, { htmlFor: `${id}-key`, children: labels.key }), (0, import_jsx_runtime11.jsx)(Input, { id: `${id}-key`, name: "ruleKey", "data-field-path": "key", value: ruleKey, required: true, disabled: existing || readOnly, "aria-invalid": Boolean(keyError), "aria-describedby": keyError ? `${id}-key-error` : labels.keyHint && !existing ? `${id}-key-hint` : void 0, onChange: (event) => onKeyChange(event.target.value) }), !keyError && labels.keyHint && !existing && (0, import_jsx_runtime11.jsx)("p", { id: `${id}-key-hint`, className: "text-xs text-muted-foreground", children: labels.keyHint }), keyError && (0, import_jsx_runtime11.jsx)("p", { "data-feedback-field-error": true, id: `${id}-key-error`, className: "text-sm text-destructive", children: keyError })] })] }), (0, import_jsx_runtime11.jsx)("div", { className: "grid min-w-0 gap-3", children: scopes.length ? [...groups].map(([key, group]) => (0, import_jsx_runtime11.jsxs)("section", { "aria-labelledby": `${id}-action-${encodeURIComponent(key)}`, className: "grid min-w-0 gap-3 rounded-lg border bg-card p-3 sm:p-4", children: [(0, import_jsx_runtime11.jsx)("h3", { id: `${id}-action-${encodeURIComponent(key)}`, className: "text-sm font-medium break-words", children: group.action }), (0, import_jsx_runtime11.jsx)("div", { className: "grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] items-start gap-3", children: group.scopes.map((scope) => (0, import_jsx_runtime11.jsxs)("div", { className: "grid min-w-0 gap-2", children: [(0, import_jsx_runtime11.jsx)(Label, { htmlFor: `${id}-${scope.id}`, className: "text-xs text-muted-foreground", children: scope.scope || labels.scope }), (0, import_jsx_runtime11.jsxs)(Select, { value: scope.value, items: scope.options, disabled: readOnly, onValueChange: (value) => {
    if (value !== null)
      onScopeChange(scope.id, value);
  }, children: [(0, import_jsx_runtime11.jsx)(SelectTrigger, { id: `${id}-${scope.id}`, className: "w-full", "aria-label": `${scope.action} · ${scope.scope || labels.scope}`, "aria-invalid": Boolean(scope.error), "aria-describedby": scope.error ? `${id}-${scope.id}-error` : void 0, children: (0, import_jsx_runtime11.jsx)(SelectValue, {}) }), (0, import_jsx_runtime11.jsx)(SelectContent, { className: "w-auto max-w-[min(var(--container-sm),var(--available-width))] min-w-(--anchor-width) [&_[data-slot=select-item]>:first-child]:whitespace-normal", children: (0, import_jsx_runtime11.jsx)(SelectGroup, { children: scope.options.map((option) => (0, import_jsx_runtime11.jsx)(SelectItem, { value: option.value, children: option.label }, option.value)) }) })] }), scope.error && (0, import_jsx_runtime11.jsx)("p", { "data-feedback-field-error": true, id: `${id}-${scope.id}-error`, className: "text-sm text-destructive", children: scope.error }), scope.configuration] }, scope.id)) })] }, key)) : (0, import_jsx_runtime11.jsx)("p", { className: "rounded-lg border p-4 text-sm text-muted-foreground", children: labels.noScopes }) })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/data-rule-subject-titles.js
var import_react6 = __toESM(require_react(), 1);
var subjectKey = (subject) => `${subject.type}:${subject.id}`;
function useText() {
  const { t } = useTranslation();
  return (0, import_react6.useCallback)((value) => value === void 0 ? "" : typeof value === "string" ? value : t(value.key, {
    ns: value.ns,
    defaultValue: value.defaultValue ?? value.key
  }), [t]);
}
function useSubjectTitles(path, subjects, catalog) {
  const authz = useAuthorizationClient();
  const text = useText();
  const [titles, setTitles] = (0, import_react6.useState)(() => /* @__PURE__ */ new Map());
  const wanted = subjects.map(subjectKey).sort().join("\n");
  (0, import_react6.useEffect)(() => {
    if (!catalog || !wanted)
      return;
    let active = true;
    const byType = /* @__PURE__ */ new Map();
    for (const line of wanted ? wanted.split("\n") : []) {
      const at = line.indexOf(":");
      const type = line.slice(0, at);
      const ids = byType.get(type) ?? [];
      ids.push(line.slice(at + 1));
      byType.set(type, ids);
    }
    void (async () => {
      const next = /* @__PURE__ */ new Map();
      await Promise.all([...byType].map(async ([type, ids]) => {
        const option = catalog.subjectTypes.find((candidate) => candidate.type === type);
        if (!option)
          return;
        if (option.selection.type === "fixed") {
          for (const id of ids)
            next.set(subjectKey({ type, id }), text(option.title));
          return;
        }
        for (let start = 0; start < ids.length; start += 100) {
          const found = await authz.resolveSubjects(path, type, ids.slice(start, start + 100)).catch(() => []);
          for (const item of found)
            next.set(subjectKey({ type, id: item.id }), text(item.title));
        }
      }));
      if (active)
        setTitles(next);
    })();
    return () => {
      active = false;
    };
  }, [authz, catalog, path, text, wanted]);
  return titles;
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/data-rule-subjects.js
var import_jsx_runtime12 = __toESM(require_jsx_runtime(), 1);
var import_react7 = __toESM(require_react(), 1);
var PAGE_SIZE = 20;
function RuleSubjects({ kind, catalog, value, titles, readOnly, error, onChange }) {
  const { t } = useTranslation();
  const text = useText();
  const [adding, setAdding] = (0, import_react7.useState)(false);
  const typeTitle = (type) => {
    const option = catalog.subjectTypes.find((item) => item.type === type);
    return option ? text(option.title) : type;
  };
  const chosen = new Set(value.map(subjectKey));
  return (0, import_jsx_runtime12.jsxs)("div", { className: "flex flex-col gap-1.5", children: [(0, import_jsx_runtime12.jsx)(Label, { id: `${kind.key}-subjects`, children: t(`settings.${kind.texts}.subjects`) }), (0, import_jsx_runtime12.jsxs)("div", { role: "list", "aria-labelledby": `${kind.key}-subjects`, "aria-invalid": error ? true : void 0, tabIndex: error ? -1 : void 0, className: "flex min-h-9 flex-wrap items-center gap-1.5 rounded-md border px-2 py-1.5 aria-invalid:border-destructive", children: [value.map((subject) => (0, import_jsx_runtime12.jsxs)(Badge, { role: "listitem", variant: "secondary", className: "gap-1", children: [(0, import_jsx_runtime12.jsx)("span", { className: "text-muted-foreground", children: typeTitle(subject.type) }), titles.get(subjectKey(subject)) ?? subject.id, !readOnly && (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "rounded-sm opacity-70 hover:opacity-100", "aria-label": t("settings.ruleSubjects.removeSubject", {
    name: titles.get(subjectKey(subject)) ?? subject.id
  }), onClick: () => onChange(value.filter((item) => subjectKey(item) !== subjectKey(subject))), children: (0, import_jsx_runtime12.jsx)(X, { className: "size-3" }) })] }, subjectKey(subject))), !readOnly && (0, import_jsx_runtime12.jsxs)(Button, { type: "button", size: "sm", variant: "ghost", className: "h-6 px-2", onClick: () => setAdding(true), children: [(0, import_jsx_runtime12.jsx)(Plus, {}), t("settings.ruleSubjects.addSubject")] })] }), error && (0, import_jsx_runtime12.jsx)("p", { className: "text-sm text-destructive", children: error }), adding && (0, import_jsx_runtime12.jsx)(AddSubjects, { path: kind.path, catalog, chosen, onAdd: (subject) => onChange([...value, subject]), onClose: () => setAdding(false) })] });
}
function AddSubjects({ path, catalog, chosen, onAdd, onClose }) {
  var _a;
  const { t } = useTranslation();
  const text = useText();
  const authz = useAuthorizationClient();
  const types = catalog.subjectTypes;
  const [type, setType] = (0, import_react7.useState)(((_a = types[0]) == null ? void 0 : _a.type) ?? "");
  const [query, setQuery] = (0, import_react7.useState)("");
  const [result, setResult] = (0, import_react7.useState)();
  const [error, setError] = (0, import_react7.useState)();
  const option = types.find((item) => item.type === type);
  const fixed = (option == null ? void 0 : option.selection.type) === "fixed" ? option.selection : void 0;
  const search = query.trim();
  const key = `${type}
${search}`;
  (0, import_react7.useEffect)(() => {
    if (!type || fixed)
      return;
    let active = true;
    const timer = setTimeout(() => {
      authz.listSubjects(path, type, {
        ...search ? { search } : {},
        page: 1,
        pageSize: PAGE_SIZE
      }).then((page) => {
        if (!active)
          return;
        setError(void 0);
        setResult({ key, items: page.items });
      }, (next) => {
        if (active)
          setError(next);
      });
    }, 250);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [authz, fixed, key, path, search, type]);
  const row = (subject, title, description) => {
    const added = chosen.has(subjectKey(subject));
    return (0, import_jsx_runtime12.jsxs)("li", { className: "flex items-center justify-between gap-3 px-3 py-2", children: [(0, import_jsx_runtime12.jsxs)("div", { className: "min-w-0", children: [(0, import_jsx_runtime12.jsx)("div", { className: "truncate text-sm font-medium", children: title }), description && (0, import_jsx_runtime12.jsx)("div", { className: "truncate text-xs text-muted-foreground", children: description })] }), (0, import_jsx_runtime12.jsx)(Button, { type: "button", size: "sm", variant: "outline", disabled: added, "aria-label": t("settings.ruleSubjects.addNamed", { name: title }), onClick: () => onAdd(subject), children: added ? t("settings.ruleSubjects.added") : t("settings.ruleSubjects.add") })] }, subjectKey(subject));
  };
  return (0, import_jsx_runtime12.jsx)(Dialog, { open: true, onOpenChange: (open) => {
    if (!open)
      onClose();
  }, children: (0, import_jsx_runtime12.jsxs)(DialogContent, { className: "sm:max-w-lg", children: [(0, import_jsx_runtime12.jsxs)(DialogHeader, { children: [(0, import_jsx_runtime12.jsx)(DialogTitle, { children: t("settings.ruleSubjects.addSubjectTitle") }), (0, import_jsx_runtime12.jsx)(DialogDescription, { children: t("settings.ruleSubjects.addSubjectDescription") })] }), (0, import_jsx_runtime12.jsxs)("div", { className: "flex flex-col gap-3", children: [types.length > 1 && (0, import_jsx_runtime12.jsx)("div", { role: "group", "aria-label": t("settings.ruleSubjects.subjectType"), className: "flex flex-wrap gap-1", children: types.map((item) => (0, import_jsx_runtime12.jsx)(Button, { type: "button", size: "sm", variant: item.type === type ? "secondary" : "ghost", "aria-pressed": item.type === type, onClick: () => setType(item.type), children: text(item.title) }, item.type)) }), fixed ? (0, import_jsx_runtime12.jsx)("ul", { className: "divide-y rounded-lg border", children: row({ type, id: fixed.id }, text(option == null ? void 0 : option.title)) }) : (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [(0, import_jsx_runtime12.jsx)(Input, { type: "search", autoFocus: true, value: query, placeholder: t("settings.ruleSubjects.searchSubjects"), "aria-label": t("settings.ruleSubjects.searchSubjects"), onChange: (event) => setQuery(event.target.value) }), (0, import_jsx_runtime12.jsx)(SettingsError, { error }), !result || result.key !== key ? error ? null : (0, import_jsx_runtime12.jsx)(SettingsLoading, {}) : result.items.length === 0 ? (0, import_jsx_runtime12.jsx)("p", { className: "py-6 text-center text-sm text-muted-foreground", children: t("settings.ruleSubjects.noSubjects") }) : (0, import_jsx_runtime12.jsx)("ul", { className: "max-h-80 divide-y overflow-y-auto rounded-lg border", children: result.items.map((item) => row({ type, id: item.id }, text(item.title), item.description === void 0 ? void 0 : text(item.description))) })] })] })] }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/data-rule-editor.js
var EMPTY_RULE = {
  key: "",
  resource: { type: "", id: "" },
  actions: []
};
function DataRuleEditor({ kind, rule: initial, rules, catalog, preview, onClose, onSaved, onDeleted, onStale }) {
  var _a;
  const creating = initial === void 0;
  const { t } = useTranslation();
  const k = (name, values) => t(`settings.${kind.texts}.${name}`, values);
  const settings = useAuthorizationSettings();
  const api = useApiClient();
  const toaster = useToaster();
  const settingsResource = { type: "settings", id: kind.settings };
  const canWrite = useCan({
    resource: settingsResource,
    action: creating ? "create" : "update"
  }).can;
  const canDelete = useCan({
    resource: settingsResource,
    action: "delete"
  }).can;
  const [draft, setDraft] = (0, import_react8.useState)();
  const { session } = useAuthentication();
  const submission = useSubmission({
    scope: `${session == null ? void 0 : session.user.id}:settings:${kind.key}:${(initial == null ? void 0 : initial.key) ?? ""}`
  });
  const [requestBusy, setRequestBusy] = (0, import_react8.useState)(false);
  const busy = requestBusy || submission.submitting;
  const [error, setError] = (0, import_react8.useState)();
  const [message, setMessage] = (0, import_react8.useState)();
  const [submitted, setSubmitted] = (0, import_react8.useState)(false);
  const [fieldErrors, setFieldErrors] = (0, import_react8.useState)({});
  const [scopeErrors, setScopeErrors] = (0, import_react8.useState)({});
  const [editing, setEditing] = (0, import_react8.useState)();
  const [removing, setRemoving] = (0, import_react8.useState)(false);
  const formRef = (0, import_react8.useRef)(null);
  const value = draft ?? initial ?? EMPTY_RULE;
  const [keyEdited, setKeyEdited] = (0, import_react8.useState)(false);
  const withKey = (next) => !creating || keyEdited ? next : {
    ...next,
    key: suggestRuleKey(typeof next.title === "string" ? next.title : "", next.resource.id, rules.map((rule) => rule.key))
  };
  const dirty = draft !== void 0 && JSON.stringify(draft) !== JSON.stringify(initial);
  const leave = usePageLeave(dirty, busy);
  const subjectTitles = useSubjectTitles(kind.path, value.subjects ?? [], catalog);
  const text = (item) => typeof item === "string" ? item : t(item.key, {
    ns: item.ns,
    defaultValue: item.defaultValue ?? item.key
  });
  const catalogResources = ruleResources(catalog, settings.workspace);
  const resources = creating ? newRuleResources(catalogResources, settings.workspace, kind.onePerResource ? rules : []) : catalogResources;
  const resource = resources.find((entry) => resourceKey(entry) === resourceKey(value.resource));
  const scopes = ruleScopes(resource, catalog, settings.workspace);
  const supported = creating ? scopes.length > 0 : editableRule(value, scopes, catalog);
  const readOnly = !canWrite || busy || !creating && !supported;
  const resourceLabels = ruleResourceLabels(resources, text, (title, type) => t("settings.defaultAccess.kindLabel", {
    title,
    kind: t(type === "table" ? "settings.defaultAccess.kindTable" : "settings.defaultAccess.kindBusiness")
  }));
  const options = resources.map((entry) => ({
    value: resourceKey(entry),
    label: resourceLabels.get(resourceKey(entry)) ?? text(entry.title)
  }));
  if (!creating && !options.some((option) => option.value === resourceKey(value.resource)))
    options.push({
      value: resourceKey(value.resource),
      label: value.resource.id
    });
  const invalidKey = !value.key.trim() || RESERVED_RULE_KEYS.includes(value.key.trim());
  const noSubjects = kind.subjects && !((_a = value.subjects) == null ? void 0 : _a.length);
  const fieldLabels = {
    name: t("settings.defaultAccess.fieldLabels.name"),
    id: t("settings.defaultAccess.fieldLabels.id")
  };
  const filterLabels = {
    ...permissionFilterLabels((label, fallback) => t(label, { defaultValue: fallback ?? label })),
    description: t("settings.defaultAccess.filterDescription")
  };
  const controls = scopes.map((scope) => {
    var _a2;
    const selected = (_a2 = value.actions.find((entry) => actionKey(entry) === scope.id)) == null ? void 0 : _a2.selection;
    const selectedValue = selected ? JSON.stringify(selected) : "";
    const choices = [
      { value: "", label: k("none") },
      ...kind.allowAll && !scope.recordAccess.includes("allRecords") ? [
        {
          value: JSON.stringify({ type: "all" }),
          label: t("settings.defaultAccess.all")
        }
      ] : [],
      ...scope.recordAccess.filter((preset) => kind.allowAll || preset !== "allRecords").map((preset) => {
        var _a3;
        return {
          value: JSON.stringify({ type: "recordAccess", key: preset }),
          label: text(((_a3 = catalog.recordAccess.find((entry) => entry.key === preset)) == null ? void 0 : _a3.title) ?? preset)
        };
      })
    ];
    if (selected && !choices.some((choice) => choice.value === selectedValue))
      choices.push({
        value: selectedValue,
        label: selected.type === "all" ? t("settings.defaultAccess.all") : selected.type === "records" ? t("settings.defaultAccess.records", {
          count: selected.ids.length
        }) : selected.key === "customFilter" ? t("settings.defaultAccess.custom") : t("settings.defaultAccess.retained")
      });
    const custom = (selected == null ? void 0 : selected.type) === "recordAccess" && selected.key === "customFilter";
    const params = custom && selected.params && typeof selected.params === "object" ? Reflect.get(selected.params, "filter") : void 0;
    return {
      id: scope.id,
      error: scopeErrors[scope.id],
      action: text(scope.actionTitle),
      actionId: scope.action,
      scope: text(scope.title),
      value: selectedValue,
      options: choices,
      configuration: custom || editing === scope.id ? (0, import_jsx_runtime13.jsx)(PermissionFilter, { open: editing === scope.id, onOpenChange: (open) => setEditing(open ? scope.id : void 0), value: params, fields: scope.fields.map((field) => ({
        value: field,
        label: fieldLabels[field] ?? permissionFilterFieldLabel(scope.collection, field, (key, fallback) => t(key, { defaultValue: fallback ?? key }), settings.workspace)
      })), labels: filterLabels, disabled: readOnly, onApply: (filter) => {
        setDraft(replaceRuleScope(value, scope, {
          type: "recordAccess",
          key: "customFilter",
          params: { filter }
        }));
        setScopeErrors((old) => ({ ...old, [scope.id]: "" }));
        setEditing(void 0);
      } }) : void 0
    };
  });
  for (const action of value.actions)
    if (!scopes.some((scope) => scope.id === actionKey(action)))
      controls.push({
        id: actionKey(action),
        action: action.action,
        actionId: action.action,
        scope: action.scopeKey ?? value.resource.id,
        value: JSON.stringify(action.selection),
        options: [
          {
            value: JSON.stringify(action.selection),
            label: t("settings.defaultAccess.retained")
          }
        ]
      });
  const focusInvalid = () => {
    requestAnimationFrame(() => {
      var _a2, _b;
      return (_b = (_a2 = formRef.current) == null ? void 0 : _a2.querySelector('[aria-invalid="true"]')) == null ? void 0 : _b.focus();
    });
  };
  const unchanged = async () => {
    const latest = await api.request({
      path: `authorization/${kind.path}`
    });
    return JSON.stringify(latest.data.find((rule) => rule.key === (initial == null ? void 0 : initial.key))) === JSON.stringify(initial);
  };
  const body = () => {
    var _a2;
    const title = typeof value.title === "string" ? value.title.trim() : value.title;
    const reason = (_a2 = value.reason) == null ? void 0 : _a2.trim();
    if (creating)
      return {
        key: value.key.trim(),
        resource: value.resource,
        actions: value.actions,
        ...kind.subjects ? {
          subjects: value.subjects ?? [],
          ...title ? { title } : {},
          ...reason ? { reason } : {}
        } : {}
      };
    if (!kind.subjects)
      return { actions: value.actions };
    return {
      actions: value.actions,
      subjects: value.subjects ?? [],
      title: title || null,
      reason: reason || null
    };
  };
  const save = async () => {
    setSubmitted(true);
    setFieldErrors({});
    setScopeErrors({});
    setMessage(void 0);
    setError(void 0);
    if (invalidKey || !resource || noSubjects || !supported || !canWrite || busy) {
      focusInvalid();
      return;
    }
    setRequestBusy(true);
    try {
      const saved = await submission.run({ creating, key: initial == null ? void 0 : initial.key, value }, async (idempotencyKey, _signal, _snapshot, recovering) => {
        if (!creating && !recovering && !await unchanged()) {
          setMessage(k("changed"));
          return void 0;
        }
        return api.request({
          path: creating ? `authorization/${kind.path}` : `authorization/${kind.path}/${encodeURIComponent(initial.key)}`,
          headers: { "Idempotency-Key": idempotencyKey },
          method: creating ? "POST" : "PATCH",
          json: body()
        });
      });
      if (!saved)
        return;
      toaster.show({
        type: "success",
        title: k("saved", { name: value.key })
      });
      leave.allow();
      onSaved(saved.data);
      onClose();
    } catch (next) {
      if (next instanceof ApiClientError && next.payload && typeof next.payload === "object") {
        const detail = Reflect.get(next.payload, "error");
        const violations = detail && typeof detail === "object" ? Reflect.get(detail, "fieldViolations") : void 0;
        if (Array.isArray(violations)) {
          const errors = {};
          const nextScopeErrors = {};
          for (const violation of violations) {
            const field = violation && typeof violation === "object" ? Reflect.get(violation, "field") : void 0;
            if (field === "key")
              errors.key = t("settings.defaultAccess.keyRequired");
            else if (typeof field === "string" && field.startsWith("resource"))
              errors.resource = t("settings.defaultAccess.resourceRequired");
            else if (typeof field === "string") {
              const index = /^actions\.(\d+)(?:\.|$)/.exec(field);
              const entry = index ? value.actions[Number(index[1])] : void 0;
              if (entry)
                nextScopeErrors[actionKey(entry)] = t("settings.defaultAccess.scopeInvalid");
            }
          }
          setFieldErrors(errors);
          setScopeErrors(nextScopeErrors);
          focusInvalid();
        }
      }
      const reason = next && typeof next === "object" ? Reflect.get(next, "reason") : void 0;
      if (reason === "DEFAULT_ACCESS_CONFLICT" || reason === "RULE_ALREADY_EXISTS")
        setMessage(k("duplicate"));
      else if (reason === "INVALID_AUTHORIZATION_INPUT" || reason === "INVALID_INPUT")
        setMessage(t("settings.defaultAccess.invalid"));
      else
        setError(next);
    } finally {
      setRequestBusy(false);
    }
  };
  const remove = async () => {
    if (!initial || busy)
      return;
    setRequestBusy(true);
    setError(void 0);
    try {
      const outcome = await submission.run({ delete: initial.key }, async (idempotencyKey, _signal, _snapshot, recovering) => {
        if (!recovering && !await unchanged()) {
          setRemoving(false);
          setMessage(t("settings.defaultAccess.deleteChanged"));
          return void 0;
        }
        await api.request({
          path: `authorization/${kind.path}/${encodeURIComponent(initial.key)}`,
          method: "DELETE",
          headers: { "Idempotency-Key": idempotencyKey }
        });
        return true;
      });
      if (!outcome)
        return;
      setRemoving(false);
      toaster.show({
        type: "success",
        title: k("deleted", { name: initial.key })
      });
      leave.allow();
      onDeleted(initial);
      onClose();
    } catch (next) {
      setError(next);
    } finally {
      setRequestBusy(false);
    }
  };
  const titleValue = typeof value.title === "string" ? value.title : value.title ? text(value.title) : "";
  return (0, import_jsx_runtime13.jsx)(Sheet, { open: true, onOpenChange: (open) => {
    if (!open && !busy)
      onClose();
  }, children: (0, import_jsx_runtime13.jsxs)(SheetContent, { side: "right", className: "flex w-full flex-col gap-0 p-0 sm:max-w-xl", "data-slot": "data-rule-editor", children: [(0, import_jsx_runtime13.jsxs)(SheetHeader, { className: "border-b", children: [(0, import_jsx_runtime13.jsx)(SheetTitle, { children: k(creating ? "new" : "edit") }), (0, import_jsx_runtime13.jsx)(SheetDescription, { children: k("description") })] }), (0, import_jsx_runtime13.jsxs)(FeedbackForm, { submitting: busy, error, errorContent: (0, import_jsx_runtime13.jsx)(SettingsError, { error, inline: true }), ref: formRef, noValidate: true, className: "flex min-h-0 flex-1 flex-col", onSubmit: (event) => {
    event.preventDefault();
    void save();
  }, children: [(0, import_jsx_runtime13.jsxs)("div", { className: "flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-4", children: [message && (0, import_jsx_runtime13.jsx)(Alert, { variant: "destructive", children: (0, import_jsx_runtime13.jsxs)(AlertDescription, { children: [message, !creating && (0, import_jsx_runtime13.jsx)(Button, { type: "button", variant: "outline", onClick: () => {
    setDraft(void 0);
    setMessage(void 0);
    onStale();
  }, children: t("settings.defaultAccess.reload") })] }) }), !creating && !supported && (0, import_jsx_runtime13.jsx)("p", { className: "text-sm text-muted-foreground", children: t("settings.defaultAccess.unsupported") }), creating && !options.length && (0, import_jsx_runtime13.jsx)("p", { className: "text-sm text-muted-foreground", children: k("noResources") }), kind.subjects && (0, import_jsx_runtime13.jsxs)("div", { className: "flex flex-col gap-1.5", children: [(0, import_jsx_runtime13.jsx)(Label, { htmlFor: `${kind.key}-title`, children: k("name") }), (0, import_jsx_runtime13.jsx)(Input, { id: `${kind.key}-title`, value: titleValue, placeholder: k("namePlaceholder"), disabled: readOnly, onChange: (event) => setDraft(withKey({ ...value, title: event.target.value })) })] }), (0, import_jsx_runtime13.jsx)(DefaultAccessEditor, { ruleKey: value.key, resource: value.resource.type ? resourceKey(value.resource) : "", resources: options, scopes: controls, existing: !creating, readOnly, keyError: submitted && invalidKey ? t("settings.defaultAccess.keyRequired") : fieldErrors.key, resourceError: submitted && !resource ? t("settings.defaultAccess.resourceRequired") : fieldErrors.resource, labels: {
    key: t("settings.key"),
    keyHint: t(kind.subjects ? "settings.defaultAccess.keyFromName" : "settings.defaultAccess.keyFromResource"),
    resource: t("settings.defaultAccess.resource"),
    chooseResource: t("settings.defaultAccess.chooseResource"),
    action: t("settings.defaultAccess.action"),
    scope: k("scope"),
    noScopes: t("settings.defaultAccess.chooseResource")
  }, onKeyChange: (key) => {
    setKeyEdited(key !== "");
    setDraft({ ...value, key });
    setFieldErrors((old) => {
      const { key: _key, ...next } = old;
      return next;
    });
  }, onResourceChange: (selected) => {
    const next = resources.find((entry) => resourceKey(entry) === selected);
    if (next) {
      setDraft(withKey({
        ...value,
        resource: { type: next.type, id: next.id },
        actions: []
      }));
      setEditing(void 0);
      setFieldErrors({});
      setScopeErrors({});
    }
  }, onScopeChange: (id, next) => {
    const scope = scopes.find((item) => item.id === id);
    if (!scope)
      return;
    setScopeErrors((old) => ({ ...old, [id]: "" }));
    const selection = next ? JSON.parse(next) : void 0;
    if ((selection == null ? void 0 : selection.type) === "recordAccess" && selection.key === "customFilter" && !("params" in selection))
      setEditing(id);
    else
      setDraft(replaceRuleScope(value, scope, selection));
  } }), (0, import_jsx_runtime13.jsx)("p", { className: "-mt-3 text-xs text-muted-foreground", children: k("scopeHint") }), kind.subjects && (0, import_jsx_runtime13.jsx)(RuleSubjects, { kind, catalog, value: value.subjects ?? [], titles: subjectTitles, readOnly, error: submitted && noSubjects ? k("subjectsRequired") : void 0, onChange: (subjects) => setDraft({ ...value, subjects }) }), kind.subjects && (0, import_jsx_runtime13.jsxs)("div", { className: "flex flex-col gap-1.5", children: [(0, import_jsx_runtime13.jsx)(Label, { htmlFor: `${kind.key}-reason`, children: k("reason") }), (0, import_jsx_runtime13.jsx)(Input, { id: `${kind.key}-reason`, value: value.reason ?? "", placeholder: k("reasonPlaceholder"), disabled: readOnly, onChange: (event) => setDraft({ ...value, reason: event.target.value }) })] }), kind.subjects && value.resource.type ? (0, import_jsx_runtime13.jsxs)("div", { className: "rounded-lg border bg-muted/40 px-3 py-2 text-sm", "data-slot": "data-rule-preview", children: [(0, import_jsx_runtime13.jsx)("div", { className: "text-xs text-muted-foreground", children: t("settings.ruleSubjects.preview") }), preview(value, subjectTitles)] }) : null] }), (0, import_jsx_runtime13.jsxs)(SheetFooter, { className: "flex-row flex-wrap justify-end border-t", children: [!creating && canDelete && (0, import_jsx_runtime13.jsx)(Button, { type: "button", variant: "ghost", className: "me-auto text-destructive", disabled: busy, onClick: () => setRemoving(true), children: t("settings.defaultAccess.delete") }), (0, import_jsx_runtime13.jsx)(Button, { type: "button", variant: "outline", disabled: busy, onClick: onClose, children: t("settings.cancel") }), canWrite && (0, import_jsx_runtime13.jsx)(Button, { type: "submit", disabled: busy || !dirty || !supported, children: t(busy ? "settings.saving" : "settings.save") })] })] }), (0, import_jsx_runtime13.jsx)(ConfirmAction, { error: (0, import_jsx_runtime13.jsx)(SettingsError, { error }), open: removing, title: k("deleteTitle", { name: (initial == null ? void 0 : initial.key) ?? "" }), description: k("deleteHint"), confirmLabel: t("settings.defaultAccess.delete"), busy, onCancel: () => {
    setRemoving(false);
    setError(void 0);
  }, onConfirm: () => void remove() }), leave.dialog] }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/data-rule-list.js
function editorSearch(params, open) {
  const next = new URLSearchParams(params);
  next.delete("create");
  next.delete("edit");
  if (open && "create" in open)
    next.set("create", "1");
  else if (open)
    next.set("edit", open.edit);
  const search = next.toString();
  return search ? `?${search}` : "";
}
function DataRuleList({ kind }) {
  var _a, _b;
  const { t, i18n } = useTranslation();
  const k = (name2, values) => t(`settings.${kind.texts}.${name2}`, values);
  const settings = useAuthorizationSettings();
  const api = useApiClient();
  const authorization = useAuthorizationClient();
  const toaster = useToaster();
  const { params, setParams, active } = useListLocation();
  const search = params.get("q") ?? "";
  const searchRef = (0, import_react9.useRef)(null);
  const rules = useListData(`authorization/${kind.path}`, { active });
  const catalog = useListData(`authorization/${kind.path}/options`);
  const settingsResource = { type: "settings", id: kind.settings };
  const createPermission = useCan({
    resource: settingsResource,
    action: "create"
  });
  const canCreate = createPermission.can && !createPermission.isPending;
  const canDelete = useCan({
    resource: settingsResource,
    action: "delete"
  }).can;
  const [removing, setRemoving] = (0, import_react9.useState)();
  const [busy, setBusy] = (0, import_react9.useState)(false);
  const [error, setError] = (0, import_react9.useState)();
  const [conflict, setConflict] = (0, import_react9.useState)(false);
  const text = (value) => typeof value === "string" ? value : t(value.key, {
    ns: value.ns,
    defaultValue: value.defaultValue ?? value.key
  });
  const resources = catalog.data ? ruleResources(catalog.data.data, settings.workspace) : [];
  const labels = ruleResourceLabels(resources, text, (title, type) => type === "table" ? t("settings.defaultAccess.kindLabel", {
    title,
    kind: t("settings.defaultAccess.kindTable")
  }) : title);
  const all = ((_a = rules.data) == null ? void 0 : _a.data) ?? [];
  const subjectTitles = useSubjectTitles(kind.path, kind.subjects ? all.flatMap((rule) => rule.subjects ?? []) : [], (_b = catalog.data) == null ? void 0 : _b.data);
  const resourceName = (rule) => labels.get(resourceKey(rule.resource)) ?? rule.resource.id;
  const name = (rule) => {
    if (!kind.subjects)
      return resourceName(rule);
    if (rule.title === void 0)
      return rule.key;
    return text(rule.title) || rule.key;
  };
  const scopesSummary = (rule) => {
    const resource = resources.find((entry) => resourceKey(entry) === resourceKey(rule.resource));
    const scopes = catalog.data ? ruleScopes(resource, catalog.data.data, settings.workspace) : [];
    return rule.actions.map((entry) => {
      var _a2, _b2;
      const scope = scopes.find((item) => item.id === actionKey(entry));
      const label = entry.selection.type === "all" ? t("settings.defaultAccess.all") : entry.selection.type === "records" ? t("settings.defaultAccess.records", {
        count: entry.selection.ids.length
      }) : text(((_b2 = (_a2 = catalog.data) == null ? void 0 : _a2.data.recordAccess.find((item) => entry.selection.type === "recordAccess" && item.key === entry.selection.key)) == null ? void 0 : _b2.title) ?? entry.selection.key);
      return `${text((scope == null ? void 0 : scope.actionTitle) ?? entry.action)}${scope ? ` · ${text(scope.title)}` : entry.scopeKey ? ` · ${entry.scopeKey}` : ""}: ${label}`;
    }).join("; ");
  };
  const subjectsSummary = (rule, titles = subjectTitles) => (rule.subjects ?? []).map((subject) => titles.get(subjectKey(subject)) ?? subject.id).join(", ");
  const sentence = (rule, titles = subjectTitles) => {
    const scopes = scopesSummary(rule);
    if (!kind.subjects)
      return scopes || t("settings.defaultAccess.none");
    return k("sentence", {
      resource: resourceName(rule),
      scopes: scopes || k("none"),
      subjects: subjectsSummary(rule, titles) || k("nobody")
    });
  };
  const nameCell = (rule) => (0, import_jsx_runtime14.jsxs)("div", { className: "flex min-w-0 flex-col", children: [(0, import_jsx_runtime14.jsx)(RecordLink, { to: { search: editorSearch(params, { edit: rule.key }) }, children: name(rule) }), kind.subjects && (0, import_jsx_runtime14.jsx)("span", { className: "truncate text-xs text-muted-foreground", children: resourceName(rule) }), (0, import_jsx_runtime14.jsx)("code", { className: "max-w-56 truncate font-mono text-xs text-muted-foreground", title: rule.key, children: rule.key })] });
  const nameColumn = kind.subjects ? "name" : "resource";
  const columns = [
    {
      id: nameColumn,
      accessorFn: name,
      sortingFn: (a, b) => name(a.original).localeCompare(name(b.original), i18n.language),
      header: ({ column }) => (0, import_jsx_runtime14.jsx)(DataTableColumnHeader, { column, title: kind.subjects ? k("rule") : t("settings.defaultAccess.resource") }),
      cell: ({ row }) => nameCell(row.original)
    },
    ...kind.subjects ? [
      {
        id: "subjects",
        header: t("settings.ruleSubjects.appliesTo"),
        enableSorting: false,
        cell: ({ row }) => {
          const subjects = row.original.subjects ?? [];
          return subjects.length ? (0, import_jsx_runtime14.jsx)("span", { className: "flex max-w-72 flex-wrap gap-1", children: subjects.map((subject) => (0, import_jsx_runtime14.jsx)("span", { className: "rounded bg-muted px-1.5 text-xs leading-5", children: subjectTitles.get(subjectKey(subject)) ?? subject.id }, subjectKey(subject))) }) : (0, import_jsx_runtime14.jsx)("span", { className: "text-muted-foreground", children: k("nobody") });
        }
      }
    ] : [],
    {
      id: "summary",
      header: kind.subjects ? k("sentenceHeader") : t("settings.defaultAccess.scopes"),
      enableSorting: false,
      // The sentence is what the list is read for, so it wraps over two lines instead of being cut short.
      cell: ({ row }) => (0, import_jsx_runtime14.jsx)("span", { className: "line-clamp-2 min-w-64 whitespace-normal", title: sentence(row.original), children: sentence(row.original) })
    },
    ...kind.subjects ? [
      {
        id: "reason",
        header: k("reason"),
        enableSorting: false,
        cell: ({ row }) => (0, import_jsx_runtime14.jsx)("span", { className: "block max-w-48 truncate text-muted-foreground", title: row.original.reason, children: row.original.reason })
      }
    ] : [],
    {
      id: "actions",
      enableSorting: false,
      header: () => (0, import_jsx_runtime14.jsx)("span", { className: "sr-only", children: t("settings.actions") }),
      cell: ({ row }) => (0, import_jsx_runtime14.jsx)(RowActions, { label: t("settings.actionsFor", { name: name(row.original) }), actions: [
        {
          key: "open",
          label: t("settings.defaultAccess.open"),
          render: (0, import_jsx_runtime14.jsx)(Link, { to: {
            search: editorSearch(params, { edit: row.original.key })
          } })
        },
        canDelete && {
          key: "delete",
          label: t("settings.defaultAccess.delete"),
          destructive: true,
          onClick: () => {
            setError(void 0);
            setRemoving(row.original);
          }
        }
      ] })
    }
  ];
  const needle = search.toLocaleLowerCase();
  const rows = all.filter((rule) => [
    name(rule),
    rule.key,
    ...kind.subjects ? [resourceName(rule), subjectsSummary(rule), rule.reason ?? ""] : []
  ].join(" ").toLocaleLowerCase().includes(needle)).sort((a, b) => name(a).localeCompare(name(b), i18n.language));
  const tableState = useTableUrlState({
    active,
    revision: rules.revision,
    defaultPageSize: 20,
    sortColumns: [nameColumn],
    rowCount: rules.data && !rules.loading && !rules.error && catalog.data && !catalog.loading && !catalog.error ? rows.length : void 0
  });
  const listError = [rules.error, catalog.error].find((next) => next instanceof ApiClientError && [401, 403].includes(next.status)) ?? tableState.error ?? rules.error ?? catalog.error;
  const listData = rules.data && catalog.data ? rows : void 0;
  const listState = resolveListState({
    data: listData,
    error: listError,
    isPending: !listData && (rules.loading || catalog.loading)
  }, rows.length, Boolean(search.trim()));
  const canShowCreate = canCreate && (listState === "empty" || listState === "ready" || listState === "no-results" || listState === "refresh-failed");
  const clearSearch = () => setParams((old) => {
    const next = new URLSearchParams(old);
    next.delete("q");
    next.delete("page");
    return next;
  }, { replace: true });
  const eligible = newRuleResources(resources, settings.workspace, kind.onePerResource ? all : []).length > 0;
  const create = canCreate && rules.data && catalog.data ? eligible ? (0, import_jsx_runtime14.jsxs)(Button, { nativeButton: false, render: (0, import_jsx_runtime14.jsx)(Link, { to: { search: editorSearch(params, { create: true }) } }), children: [(0, import_jsx_runtime14.jsx)(Plus, {}), k("new")] }) : (0, import_jsx_runtime14.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime14.jsx)("span", { className: "text-sm text-muted-foreground", children: t("settings.defaultAccess.noResourcesShort") }), (0, import_jsx_runtime14.jsxs)(Button, { disabled: true, children: [(0, import_jsx_runtime14.jsx)(Plus, {}), k("new")] })] }) : null;
  const afterDelete = () => {
    rules.reload();
    if (all.length === 1 && !newRuleResources(resources, settings.workspace).length)
      authorization.invalidate();
  };
  const submission = useSubmission();
  const remove = async () => {
    if (!removing || busy || !canDelete)
      return;
    setBusy(true);
    setError(void 0);
    let submitted = false;
    try {
      const outcome = await submission.run({ key: removing.key }, async (idempotencyKey, _signal, _snapshot, recovering) => {
        if (!recovering) {
          const latest = await api.request({
            path: `authorization/${kind.path}`
          });
          if (JSON.stringify(latest.data.find((rule) => rule.key === removing.key)) !== JSON.stringify(removing)) {
            rules.reload();
            setRemoving(void 0);
            setConflict(true);
            requestAnimationFrame(() => {
              var _a2;
              return (_a2 = searchRef.current) == null ? void 0 : _a2.focus();
            });
            return void 0;
          }
        }
        submitted = true;
        await api.request({
          path: `authorization/${kind.path}/${encodeURIComponent(removing.key)}`,
          method: "DELETE",
          headers: { "Idempotency-Key": idempotencyKey }
        });
        return true;
      });
      if (!outcome)
        return;
      toaster.show({
        type: "success",
        title: k("deleted", { name: name(removing) })
      });
      setRemoving(void 0);
      afterDelete();
      requestAnimationFrame(() => {
        var _a2;
        return (_a2 = searchRef.current) == null ? void 0 : _a2.focus();
      });
    } catch (next) {
      setError(next);
      if (submitted && (!(next instanceof ApiClientError) || next.status >= 500)) {
        rules.reload();
      }
    } finally {
      setBusy(false);
    }
  };
  const editKey = params.get("edit");
  const editing = editKey === null ? void 0 : all.find((rule) => rule.key === editKey);
  const creating = params.get("create") === "1";
  const closeEditor = () => setParams((old) => new URLSearchParams(editorSearch(old, void 0)), {
    replace: true
  });
  const replace = (updated, previous) => {
    rules.replaceData({
      data: [
        ...all.filter((rule) => rule.key !== updated.key && rule.key !== previous),
        updated
      ]
    });
    rules.reload();
  };
  return (0, import_jsx_runtime14.jsxs)("div", { className: "space-y-6", children: [(0, import_jsx_runtime14.jsx)("p", { className: "text-sm text-muted-foreground", children: k("description") }), (0, import_jsx_runtime14.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime14.jsx)(Input, { ref: searchRef, className: "sm:max-w-xs", value: search, placeholder: k("search"), "aria-label": k("search"), onChange: (event) => setParams((old) => {
    const next = new URLSearchParams(old);
    next.delete("page");
    if (event.target.value)
      next.set("q", event.target.value);
    else
      next.delete("q");
    return next;
  }, { replace: true }) }), search && listState !== "no-results" && (0, import_jsx_runtime14.jsx)(Button, { variant: "ghost", onClick: clearSearch, children: t("settings.clear") }), active && (rules.loading || catalog.loading) && (rules.data || catalog.data) ? (0, import_jsx_runtime14.jsx)(BrandSpinner, { className: "text-muted-foreground" }) : null, canShowCreate && create ? (0, import_jsx_runtime14.jsx)("div", { className: "ms-auto", children: create }) : null] }), conflict && (0, import_jsx_runtime14.jsx)(Alert, { variant: "destructive", children: (0, import_jsx_runtime14.jsx)(AlertDescription, { children: t("settings.defaultAccess.deleteChanged") }) }), (0, import_jsx_runtime14.jsx)(SettingsError, { error: !removing && error }), (0, import_jsx_runtime14.jsx)(DataTable, { ...tableState, columns, data: rows, getRowId: (rule) => rule.key, showSelectedCount: false, pageSize: 20, loading: active && (rules.loading || catalog.loading), listState, onRetry: () => {
    rules.reload();
    catalog.reload();
  }, onClearFilters: clearSearch, renderCard: (row) => {
    var _a2;
    return (0, import_jsx_runtime14.jsxs)("div", { className: "flex min-w-0 flex-col gap-2", children: [nameCell(row.original), kind.subjects && ((_a2 = row.original.subjects) == null ? void 0 : _a2.length) ? (0, import_jsx_runtime14.jsxs)("span", { className: "text-xs text-muted-foreground", children: [t("settings.ruleSubjects.appliesTo"), ":", " ", subjectsSummary(row.original)] }) : null, (0, import_jsx_runtime14.jsx)("span", { className: "line-clamp-3 text-sm", children: sentence(row.original) })] });
  } }), (0, import_jsx_runtime14.jsx)(ConfirmAction, { error: (0, import_jsx_runtime14.jsx)(SettingsError, { error }), open: Boolean(removing), title: k("deleteTitle", { name: removing ? name(removing) : "" }), description: k("deleteHint"), confirmLabel: t("settings.defaultAccess.delete"), busy, onCancel: () => {
    setRemoving(void 0);
    setError(void 0);
  }, onConfirm: () => {
    void remove();
  } }), rules.data && catalog.data && (creating || editing) ? (0, import_jsx_runtime14.jsx)(
    DataRuleEditor,
    { kind, rule: editing, rules: all, catalog: catalog.data.data, preview: sentence, onClose: closeEditor, onSaved: (saved) => replace(saved, editing == null ? void 0 : editing.key), onDeleted: afterDelete, onStale: () => rules.reload() },
    (editing == null ? void 0 : editing.key) ?? "\ncreate"
  ) : null] });
}

export {
  DataRuleList
};
//# sourceMappingURL=chunk-Q43ZMRNE.js.map
