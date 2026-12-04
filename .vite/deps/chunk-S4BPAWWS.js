import {
  MAIL_PAGE_SIZE,
  MailPagination
} from "./chunk-ESPPE7FV.js";
import {
  Button,
  MAIL_PLUGIN_NS,
  MailStatusBadge,
  mailErrorDescription,
  mailErrorMessage
} from "./chunk-V452PHRI.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-format.js
function formatMailDateTime(value) {
  if (!value)
    return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : new Intl.DateTimeFormat(void 0, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}
function mailWindowStart(window, now = Date.now()) {
  const hours = { day: 24, week: 24 * 7, month: 24 * 30, all: 0 }[window];
  return hours ? new Date(now - hours * 60 * 6e4).toISOString() : void 0;
}
var MAIL_TIME_WINDOWS = [
  "day",
  "week",
  "month",
  "all"
];

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-log-tables.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-log-tone.js
function syncRunTone(status) {
  switch (status) {
    case "completed":
      return "success";
    case "partial":
      return "warning";
    case "failed":
      return "danger";
    case "pending":
    case "running":
      return "info";
    default:
      return "neutral";
  }
}
function submissionTone(status) {
  switch (status) {
    case "accepted":
      return "success";
    case "failed":
      return "danger";
    case "unknown":
      return "warning";
    case "pending":
    case "submitting":
      return "info";
    default:
      return "neutral";
  }
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-log-tables.js
function MailErrorReason({ error }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  if (!error)
    return null;
  const description = mailErrorDescription(error);
  return (0, import_jsx_runtime.jsxs)("span", { className: "text-xs text-muted-foreground", children: [description ? t(description.key, { defaultValue: description.defaultValue }) : null, " ", (0, import_jsx_runtime.jsx)("code", { className: "rounded bg-muted px-1", children: error.code })] });
}
function LogTable({ headers, children, empty, loading }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  return (0, import_jsx_runtime.jsx)("div", { className: "overflow-x-auto", children: (0, import_jsx_runtime.jsxs)("table", { className: "w-full min-w-[720px] text-left text-sm", children: [(0, import_jsx_runtime.jsx)("thead", { className: "border-b bg-muted/30 text-xs text-muted-foreground", children: (0, import_jsx_runtime.jsx)("tr", { children: headers.map((header) => (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: header.label }, header.key)) }) }), (0, import_jsx_runtime.jsx)("tbody", { className: "divide-y", children: empty ? (0, import_jsx_runtime.jsx)("tr", { children: (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-10 text-center text-muted-foreground", colSpan: headers.length, children: loading ? t("pages.loading", { defaultValue: "Loading…" }) : t("pages.empty", { defaultValue: "Nothing to show." }) }) }) : children })] }) });
}
function LogActions({ busy, canRetry, canCancel, onRetry, onCancel }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  return (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-end gap-2", children: [canRetry ? (0, import_jsx_runtime.jsx)(Button, { disabled: busy, onClick: onRetry, variant: "outline", children: t("pages.logs.retry", { defaultValue: "Retry" }) }) : null, canCancel ? (0, import_jsx_runtime.jsx)(Button, { disabled: busy, onClick: onCancel, variant: "outline", children: t("pages.logs.cancel", { defaultValue: "Cancel" }) }) : null] });
}
function MailSyncRunsTable({ runs, accountLabel, loading, actions }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  return (0, import_jsx_runtime.jsx)(LogTable, { empty: runs.length === 0, headers: [
    {
      key: "started",
      label: t("pages.logs.started", { defaultValue: "Started" })
    },
    {
      key: "account",
      label: t("pages.logs.account", { defaultValue: "Account" })
    },
    { key: "mode", label: t("pages.logs.mode", { defaultValue: "Mode" }) },
    {
      key: "result",
      label: t("pages.logs.result", { defaultValue: "Result" })
    },
    {
      key: "detail",
      label: t("pages.logs.detail", { defaultValue: "Detail" })
    },
    { key: "actions", label: "" }
  ], loading, children: runs.map((run) => (0, import_jsx_runtime.jsxs)("tr", { className: "align-top", "data-slot": "mail-sync-run-row", children: [(0, import_jsx_runtime.jsx)("td", { className: "whitespace-nowrap px-4 py-3 text-muted-foreground", children: formatMailDateTime(run.createdAt) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: accountLabel(run.accountId) }), (0, import_jsx_runtime.jsx)("td", { className: "whitespace-nowrap px-4 py-3 text-muted-foreground", children: run.mode === "initial" ? t("pages.logs.initial", { defaultValue: "First sync" }) : t("pages.logs.incremental", { defaultValue: "Incremental" }) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: (0, import_jsx_runtime.jsx)(MailStatusBadge, { label: t(`status.sync.${run.status}`, {
    defaultValue: run.status
  }), tone: syncRunTone(run.status) }) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: run.error ? (0, import_jsx_runtime.jsx)(MailErrorReason, { error: run.error }) : (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted-foreground", children: t("pages.logs.processed", {
    count: run.processedMessages,
    defaultValue: "{{count}} messages"
  }) }) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: actions ? (0, import_jsx_runtime.jsx)(LogActions, { busy: actions.busyId === run.id, canCancel: run.canManage !== false && Boolean(actions.onCancel) && (run.status === "pending" || run.status === "running"), canRetry: run.canManage !== false && Boolean(actions.onRetry) && (run.status === "failed" || run.status === "cancelled"), onCancel: () => {
    var _a;
    return (_a = actions.onCancel) == null ? void 0 : _a.call(actions, run);
  }, onRetry: () => {
    var _a;
    return (_a = actions.onRetry) == null ? void 0 : _a.call(actions, run);
  } }) : null })] }, run.id)) });
}
function ownSubmissionEntries(submissions) {
  const entries = [];
  for (const submission of submissions) {
    const last = entries.at(-1);
    if (submission.batchId !== void 0 && (last == null ? void 0 : last.key) === `batch:${submission.batchId}`)
      last.submissions.push(submission);
    else
      entries.push({
        key: submission.batchId !== void 0 ? `batch:${submission.batchId}` : submission.id,
        submissions: [submission]
      });
  }
  return entries;
}
function MailOwnSubmissionsTable({ submissions, accountLabel, loading, actions }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const [expanded, setExpanded] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
  const toggle = (key) => setExpanded((current) => {
    const next = new Set(current);
    if (!next.delete(key))
      next.add(key);
    return next;
  });
  const row = (submission, nested = false) => (0, import_jsx_runtime.jsxs)("tr", { className: nested ? "align-top bg-muted/20" : "align-top", "data-slot": "mail-submission-row", children: [(0, import_jsx_runtime.jsx)("td", { className: "whitespace-nowrap px-4 py-3 text-muted-foreground", children: nested ? null : formatMailDateTime(submission.scheduledAt ?? submission.createdAt) }), (0, import_jsx_runtime.jsxs)("td", { className: "max-w-80 px-4 py-3", children: [nested ? null : (0, import_jsx_runtime.jsx)("p", { className: "truncate font-medium", children: submission.subject || t("workspace.noSubject", { defaultValue: "(no subject)" }) }), (0, import_jsx_runtime.jsx)(MailErrorReason, { error: submission.error })] }), (0, import_jsx_runtime.jsx)("td", { className: "max-w-60 truncate px-4 py-3 text-muted-foreground", children: (submission.recipients ?? []).map((recipient) => recipient.address).join(", ") || "—" }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: (0, import_jsx_runtime.jsx)(SubmissionStatus, { status: submission.status, scheduledAt: submission.scheduledAt }) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3 text-muted-foreground", children: nested ? null : accountLabel(submission.accountId) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: (0, import_jsx_runtime.jsx)(LogActions, { busy: actions.busyId === submission.id, canCancel: submission.canCancel === true, canRetry: submission.canRetry === true, onCancel: () => {
    var _a;
    return (_a = actions.onCancel) == null ? void 0 : _a.call(actions, submission);
  }, onRetry: () => {
    var _a;
    return (_a = actions.onRetry) == null ? void 0 : _a.call(actions, submission);
  } }) })] }, submission.id);
  return (0, import_jsx_runtime.jsx)(LogTable, { empty: submissions.length === 0, headers: [
    { key: "time", label: t("pages.logs.time", { defaultValue: "Time" }) },
    {
      key: "subject",
      label: t("pages.logs.subject", { defaultValue: "Subject" })
    },
    {
      key: "recipients",
      label: t("pages.logs.recipients", { defaultValue: "Recipients" })
    },
    {
      key: "result",
      label: t("pages.logs.result", { defaultValue: "Result" })
    },
    {
      key: "account",
      label: t("pages.logs.account", { defaultValue: "Account" })
    },
    { key: "actions", label: "" }
  ], loading, children: ownSubmissionEntries(submissions).flatMap((entry) => {
    const [first] = entry.submissions;
    if (first.batchId === void 0)
      return [row(first)];
    const open = expanded.has(entry.key);
    const statuses = /* @__PURE__ */ new Map();
    for (const submission of entry.submissions)
      if (!statuses.has(submission.status))
        statuses.set(submission.status, submission);
    return [
      (0, import_jsx_runtime.jsxs)("tr", { className: "align-top", "data-slot": "mail-submission-batch", children: [(0, import_jsx_runtime.jsx)("td", { className: "whitespace-nowrap px-4 py-3 text-muted-foreground", children: formatMailDateTime(first.scheduledAt ?? first.createdAt) }), (0, import_jsx_runtime.jsxs)("td", { className: "max-w-80 px-4 py-3", children: [(0, import_jsx_runtime.jsx)("p", { className: "truncate font-medium", children: first.subject || t("workspace.noSubject", { defaultValue: "(no subject)" }) }), (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-muted-foreground", children: t("pages.logs.bulk", { defaultValue: "Bulk send" }) })] }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3 text-muted-foreground", children: t("pages.logs.bulkCount", {
        defaultValue: `${entry.submissions.length} (bulk)`,
        count: entry.submissions.length
      }) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-1", children: [...statuses].map(([status, submission]) => (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-1", children: [(0, import_jsx_runtime.jsx)(SubmissionStatus, { status: submission.status, scheduledAt: submission.scheduledAt }), statuses.size > 1 ? (0, import_jsx_runtime.jsx)("span", { className: "text-xs tabular-nums text-muted-foreground", children: entry.submissions.filter((item) => item.status === status).length }) : null] }, status)) }) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3 text-muted-foreground", children: accountLabel(first.accountId) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: (0, import_jsx_runtime.jsx)("div", { className: "flex justify-end", children: (0, import_jsx_runtime.jsx)(Button, { "aria-expanded": open, onClick: () => toggle(entry.key), variant: "ghost", children: open ? t("pages.logs.hideRecipients", {
        defaultValue: "Hide recipients"
      }) : t("pages.logs.showRecipients", {
        defaultValue: "Show recipients"
      }) }) }) })] }, entry.key),
      ...open ? entry.submissions.map((submission) => row(submission, true)) : []
    ];
  }) });
}
function MailManagedSubmissionsTable({ submissions, accountLabel, loading, actions }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  return (0, import_jsx_runtime.jsx)(LogTable, { empty: submissions.length === 0, headers: [
    { key: "time", label: t("pages.logs.time", { defaultValue: "Time" }) },
    {
      key: "accountMember",
      label: t("pages.logs.accountMember", {
        defaultValue: "Account · member"
      })
    },
    {
      key: "recipientCount",
      label: t("pages.logs.recipientCount", { defaultValue: "Recipients" })
    },
    {
      key: "result",
      label: t("pages.logs.result", { defaultValue: "Result" })
    },
    {
      key: "reason",
      label: t("pages.logs.reason", { defaultValue: "Reason" })
    },
    { key: "actions", label: "" }
  ], loading, children: submissions.map((submission) => (0, import_jsx_runtime.jsxs)("tr", { className: "align-top", "data-slot": "mail-managed-submission-row", children: [(0, import_jsx_runtime.jsx)("td", { className: "whitespace-nowrap px-4 py-3 text-muted-foreground", children: formatMailDateTime(submission.scheduledAt ?? submission.createdAt) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: accountLabel(submission.accountId) }), (0, import_jsx_runtime.jsx)("td", { className: "whitespace-nowrap px-4 py-3 text-muted-foreground", children: submission.bulk ? t("pages.logs.bulkCount", {
    count: submission.recipientCount,
    defaultValue: "{{count}} (bulk)"
  }) : submission.recipientCount }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: (0, import_jsx_runtime.jsx)(SubmissionStatus, { status: submission.status, scheduledAt: submission.scheduledAt }) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: (0, import_jsx_runtime.jsx)(MailErrorReason, { error: submission.error }) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: (0, import_jsx_runtime.jsx)(LogActions, { busy: actions.busyId === submission.id, canCancel: submission.canCancel === true && Boolean(actions.onCancel), canRetry: submission.canRetry === true && Boolean(actions.onRetry), onCancel: () => {
    var _a;
    return (_a = actions.onCancel) == null ? void 0 : _a.call(actions, submission);
  }, onRetry: () => {
    var _a;
    return (_a = actions.onRetry) == null ? void 0 : _a.call(actions, submission);
  } }) })] }, submission.id)) });
}
function SubmissionStatus({ status, scheduledAt }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  return (0, import_jsx_runtime.jsx)(MailStatusBadge, { label: status === "pending" && scheduledAt ? t("pages.logs.scheduled", { defaultValue: "Scheduled" }) : t(`status.submission.${status}`, { defaultValue: status }), tone: submissionTone(status) });
}
function MailLogPagination({ page, pageSize, total, hasNext, maxPage, loading, onPageChange, onPageSizeChange }) {
  return (0, import_jsx_runtime.jsx)(MailPagination, { disabled: loading, hasNext: hasNext ?? page * pageSize < total, maxPage, onPageChange, onPageSizeChange, page, pageSize, total });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/hooks/use-mail-log-page.js
var import_react2 = __toESM(require_react(), 1);
function useMailLogPage(load) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const [paging, setPaging] = (0, import_react2.useState)({
    load,
    page: 1,
    pageSize: MAIL_PAGE_SIZE
  });
  if (paging.load !== load)
    setPaging({ ...paging, load, page: 1 });
  const [version, setVersion] = (0, import_react2.useState)(0);
  const request = (0, import_react2.useMemo)(() => ({ load, page: paging.page, pageSize: paging.pageSize, version }), [load, paging.page, paging.pageSize, version]);
  const [settled, setSettled] = (0, import_react2.useState)();
  const [shown, setShown] = (0, import_react2.useState)();
  (0, import_react2.useEffect)(() => {
    let active = true;
    void request.load(request.page, request.pageSize).then((result) => {
      if (!active)
        return;
      setSettled({ request, result });
      setShown(result);
    }, (cause) => {
      if (active)
        setSettled({
          request,
          error: mailErrorMessage(cause, t("errors.requestFailed", {
            defaultValue: "Mail request failed."
          }))
        });
    });
    return () => {
      active = false;
    };
  }, [request, t]);
  const current = (settled == null ? void 0 : settled.request) === request ? settled : void 0;
  return {
    items: (shown == null ? void 0 : shown.items) ?? [],
    total: (shown == null ? void 0 : shown.total) ?? 0,
    page: paging.page,
    pageSize: paging.pageSize,
    loading: !current,
    error: current == null ? void 0 : current.error,
    setPage: (0, import_react2.useCallback)((page) => setPaging((value) => ({ ...value, page })), []),
    setPageSize: (0, import_react2.useCallback)((pageSize) => setPaging((value) => ({ ...value, pageSize, page: 1 })), []),
    reload: (0, import_react2.useCallback)(() => setVersion((value) => value + 1), [])
  };
}
function useMailCursorLogPage(load) {
  var _a;
  const tokenMapsRef = (0, import_react2.useRef)(/* @__PURE__ */ new WeakMap());
  const [known, setKnown] = (0, import_react2.useState)(() => ({ load, reached: /* @__PURE__ */ new Map() }));
  if (known.load !== load)
    setKnown({ load, reached: /* @__PURE__ */ new Map() });
  const byPage = (0, import_react2.useCallback)(async (page, pageSize) => {
    let tokens = tokenMapsRef.current.get(load);
    if (!tokens) {
      tokens = /* @__PURE__ */ new Map();
      tokenMapsRef.current.set(load, tokens);
    }
    const key = (number) => `${pageSize}:${number}`;
    const remember = (number, nextCursor) => {
      if (tokens.get(key(number + 1)) === nextCursor)
        return;
      for (const known2 of [...tokens.keys()]) {
        const [size, at] = known2.split(":").map(Number);
        if (size === pageSize && at > number)
          tokens.delete(known2);
      }
      if (nextCursor)
        tokens.set(key(number + 1), nextCursor);
    };
    let from = page;
    while (from > 1 && !tokens.has(key(from)))
      from -= 1;
    let result = await load(from > 1 ? tokens.get(key(from)) : void 0, pageSize);
    remember(from, result.nextCursor);
    while (from < page && result.nextCursor) {
      from += 1;
      result = await load(result.nextCursor, pageSize);
      remember(from, result.nextCursor);
    }
    const reachedEnd = from < page;
    const furthest = reachedEnd ? from : page + (result.nextCursor ? 1 : 0);
    setKnown((current) => current.load === load ? {
      load,
      reached: new Map(current.reached).set(
        pageSize,
        // Where the list ends now is known exactly; otherwise pages reached before stay reachable.
        reachedEnd || !result.nextCursor ? furthest : Math.max(current.reached.get(pageSize) ?? 1, furthest)
      ),
      shown: {
        key: `${pageSize}:${page}`,
        hasNext: !reachedEnd && Boolean(result.nextCursor)
      }
    } : current);
    return {
      items: reachedEnd ? [] : result.items,
      total: result.total ?? result.items.length
    };
  }, [load]);
  const paged = useMailLogPage(byPage);
  const maxPage = known.reached.get(paged.pageSize) ?? 1;
  const { setPage } = paged;
  const clampedSetPage = (0, import_react2.useCallback)((page) => setPage(Math.max(1, Math.min(page, maxPage))), [maxPage, setPage]);
  return {
    ...paged,
    hasNext: ((_a = known.shown) == null ? void 0 : _a.key) === `${paged.pageSize}:${paged.page}` ? known.shown.hasNext : false,
    maxPage,
    setPage: clampedSetPage
  };
}

export {
  formatMailDateTime,
  mailWindowStart,
  MAIL_TIME_WINDOWS,
  MailSyncRunsTable,
  MailOwnSubmissionsTable,
  MailManagedSubmissionsTable,
  MailLogPagination,
  useMailLogPage,
  useMailCursorLogPage
};
//# sourceMappingURL=chunk-S4BPAWWS.js.map
