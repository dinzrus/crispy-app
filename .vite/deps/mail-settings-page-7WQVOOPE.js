import {
  MailPageTabs,
  useMailPageTab
} from "./chunk-APIAOCIB.js";
import {
  MAIL_TIME_WINDOWS,
  MailLogPagination,
  MailManagedSubmissionsTable,
  MailSyncRunsTable,
  formatMailDateTime,
  mailWindowStart,
  useMailCursorLogPage
} from "./chunk-S4BPAWWS.js";
import {
  useMailExtensions
} from "./chunk-XURDXPJQ.js";
import "./chunk-ESPPE7FV.js";
import {
  Button,
  Card,
  Input,
  MAIL_PLUGIN_NS,
  MailStatusBadge,
  NativeSelect,
  PageContainer,
  PageHeader,
  mailErrorMessage,
  useMailClient
} from "./chunk-V452PHRI.js";
import "./chunk-2BD7M7UY.js";
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-2Y4YY6PP.js";
import "./chunk-NODYUJX3.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-3FPHE4II.js";
import "./chunk-EEA3677S.js";
import "./chunk-CVDRQ7NQ.js";
import "./chunk-TZX5Q67L.js";
import "./chunk-EYDVHQZ3.js";
import "./chunk-TIW5G2LZ.js";
import "./chunk-YNMB35EM.js";
import "./chunk-4UHXERBE.js";
import "./chunk-3F5WKFPA.js";
import "./chunk-W6Y7MVLX.js";
import "./chunk-2QL3ZOJ5.js";
import "./chunk-QSZXY45J.js";
import "./chunk-A24SJTFL.js";
import "./chunk-TTCQWARG.js";
import {
  Copy
} from "./chunk-LTCDQ2QN.js";
import {
  copyText
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-YXE6DXVM.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import "./chunk-Y2MOJ5G5.js";
import "./chunk-PGNBNOZM.js";
import "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import "./chunk-MN5O5DO6.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/pages/mail-settings-page.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var TABS = [
  "providers",
  "accounts",
  "syncRuns",
  "submissions",
  "runtime"
];
var ATTENTION = ["reauthorizationRequired", "revoked"];
function MailSettingsPage() {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const mail = useMailClient();
  const [tab, setTab] = useMailPageTab(TABS, "providers");
  const [overview, setOverview] = (0, import_react.useState)();
  const [accounts, setAccounts] = (0, import_react.useState)([]);
  const [error, setError] = (0, import_react.useState)();
  const [accountFilter, setAccountFilter] = (0, import_react.useState)();
  const [version, setVersion] = (0, import_react.useState)(0);
  (0, import_react.useEffect)(() => {
    let active = true;
    void Promise.all([mail.getSettingsOverview(), mail.listManagedAccounts()]).then(([nextOverview, nextAccounts]) => {
      if (!active)
        return;
      setOverview(nextOverview);
      setAccounts(nextAccounts);
      setError(void 0);
    }).catch((cause) => {
      if (active)
        setError(mailErrorMessage(cause, t("errors.requestFailed", {
          defaultValue: "Mail request failed."
        })));
    });
    return () => {
      active = false;
    };
  }, [mail, t, version]);
  const accountLabel = (0, import_react.useCallback)((accountId) => {
    const account = accounts.find((item) => item.id === accountId);
    if (!account)
      return "—";
    return (0, import_jsx_runtime.jsxs)("span", { className: "grid", children: [(0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: account.address }), account.ownerName ? (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted-foreground", children: account.ownerName }) : null] });
  }, [accounts]);
  const members = (0, import_react.useMemo)(() => {
    const names = /* @__PURE__ */ new Map();
    for (const account of accounts)
      names.set(account.userId, account.ownerName ?? account.userId);
    return [...names].sort((left, right) => left[1].localeCompare(right[1]));
  }, [accounts]);
  return (0, import_jsx_runtime.jsxs)(PageContainer, { children: [(0, import_jsx_runtime.jsx)(PageHeader, { title: t("pages.settings.title", {
    defaultValue: "Mailbox connections"
  }), description: t("pages.settings.description", {
    defaultValue: "The mail Providers members can connect, and the connection, synchronization and sending status of every account. No message content is shown here. System notification emails are configured in Notifications."
  }) }), (0, import_jsx_runtime.jsx)(MailPageTabs, { label: t("pages.settings.title", {
    defaultValue: "Mailbox connections"
  }), onChange: (key) => {
    setAccountFilter(void 0);
    setTab(key);
  }, tabs: TABS.map((key) => ({
    key,
    label: t(`pages.settings.tabs.${key}`, { defaultValue: key })
  })), value: tab }), error ? (0, import_jsx_runtime.jsx)("p", { className: "rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive", role: "alert", children: error }) : null, tab === "providers" ? (0, import_jsx_runtime.jsx)(ProvidersTab, { overview }) : null, tab === "accounts" ? (0, import_jsx_runtime.jsx)(AccountsTab, { members, onShowRuns: (accountId) => {
    setAccountFilter(accountId);
    setTab("syncRuns");
  }, overview }) : null, tab === "syncRuns" ? (0, import_jsx_runtime.jsx)(SyncRunsTab, { accountFilter, accountLabel, members, onChanged: () => setVersion((value) => value + 1) }) : null, tab === "submissions" ? (0, import_jsx_runtime.jsx)(SubmissionsTab, { accountLabel, members }) : null, tab === "runtime" ? (0, import_jsx_runtime.jsx)(RuntimeTab, { overview }) : null] });
}
function SourceBadge({ source }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  return (0, import_jsx_runtime.jsx)(MailStatusBadge, { label: t(`pages.settings.sources.${source}`, { defaultValue: source }), tone: source === "default" ? "neutral" : "info" });
}
function ProviderTypeLabel({ provider }) {
  const registered = useMailExtensions().providerTypes.get(provider.type);
  const Icon = registered == null ? void 0 : registered.icon;
  return (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex min-w-0 items-center gap-2", children: [Icon ? (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 shrink-0" }) : null, (registered == null ? void 0 : registered.title) ?? provider.label, provider.connection === "oauth" ? " (OAuth)" : ""] });
}
function ProviderCapabilities({ provider }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  return (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-1.5", children: Object.entries(provider.capabilities).filter(([name, enabled]) => enabled && name !== "receive" && name !== "send").map(([name]) => (0, import_jsx_runtime.jsx)("span", { className: "rounded-md border bg-background px-2 py-0.5 text-xs text-muted-foreground", children: t(`capabilities.${name}`, { defaultValue: name }) }, name)) });
}
function ProviderAttention({ provider }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  if (provider.attentionCount <= 0)
    return null;
  return (0, import_jsx_runtime.jsx)(MailStatusBadge, { label: t("pages.settings.providers.attention", {
    count: provider.attentionCount,
    defaultValue: "{{count}} need reauthorization"
  }), tone: "danger" });
}
function ProvidersTab({ overview }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const callbackUrl = (overview == null ? void 0 : overview.runtime.oauthCallbackUrl.value) ?? "";
  const providers = (overview == null ? void 0 : overview.providers) ?? [];
  const empty = overview && providers.length === 0 ? t("settings.providers.emptyTitle", {
    defaultValue: "No mail providers configured"
  }) : null;
  const accountsLabel = t("pages.settings.providers.accounts", {
    defaultValue: "Accounts"
  });
  const sourceLabel = t("pages.settings.providers.source", {
    defaultValue: "Source"
  });
  return (0, import_jsx_runtime.jsxs)(Card, { className: "overflow-hidden", children: [(0, import_jsx_runtime.jsxs)("ul", { className: "divide-y md:hidden", "data-slot": "mail-provider-cards", children: [providers.map((provider) => (0, import_jsx_runtime.jsxs)("li", { className: "space-y-3 px-4 py-4 text-sm", "data-slot": "mail-provider-card", children: [(0, import_jsx_runtime.jsxs)("div", { className: "min-w-0 space-y-1", children: [(0, import_jsx_runtime.jsx)("p", { className: "break-words font-medium", children: provider.name }), (0, import_jsx_runtime.jsx)("p", { className: "text-muted-foreground", children: (0, import_jsx_runtime.jsx)(ProviderTypeLabel, { provider }) })] }), (0, import_jsx_runtime.jsx)(ProviderCapabilities, { provider }), (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground", children: [(0, import_jsx_runtime.jsxs)("span", { className: "inline-flex flex-wrap items-center gap-2", children: [accountsLabel, (0, import_jsx_runtime.jsx)("span", { className: "font-medium text-foreground", children: provider.accountCount }), (0, import_jsx_runtime.jsx)(ProviderAttention, { provider })] }), (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex items-center gap-2", children: [sourceLabel, (0, import_jsx_runtime.jsx)(SourceBadge, { source: provider.source })] })] })] }, `${provider.type}:${provider.name}`)), empty ? (0, import_jsx_runtime.jsx)("li", { className: "px-4 py-10 text-center text-sm text-muted-foreground", children: empty }) : null] }), (0, import_jsx_runtime.jsx)("div", { className: "hidden overflow-x-auto md:block", children: (0, import_jsx_runtime.jsxs)("table", { className: "w-full min-w-[720px] text-left text-sm", children: [(0, import_jsx_runtime.jsx)("thead", { className: "border-b bg-muted/30 text-xs text-muted-foreground", children: (0, import_jsx_runtime.jsxs)("tr", { children: [(0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: t("pages.settings.providers.name", { defaultValue: "Name" }) }), (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: t("pages.settings.providers.type", { defaultValue: "Type" }) }), (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: t("pages.settings.providers.capabilities", {
    defaultValue: "Capabilities"
  }) }), (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: accountsLabel }), (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: sourceLabel })] }) }), (0, import_jsx_runtime.jsxs)("tbody", { className: "divide-y", children: [providers.map((provider) => (0, import_jsx_runtime.jsxs)("tr", { className: "align-top", "data-slot": "mail-provider-row", children: [(0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3 font-medium", children: provider.name }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3 text-muted-foreground", children: (0, import_jsx_runtime.jsx)(ProviderTypeLabel, { provider }) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: (0, import_jsx_runtime.jsx)(ProviderCapabilities, { provider }) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex flex-wrap items-center gap-2", children: [provider.accountCount, (0, import_jsx_runtime.jsx)(ProviderAttention, { provider })] }) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: (0, import_jsx_runtime.jsx)(SourceBadge, { source: provider.source }) })] }, `${provider.type}:${provider.name}`)), empty ? (0, import_jsx_runtime.jsx)("tr", { children: (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-10 text-center text-muted-foreground", colSpan: 5, children: empty }) }) : null] })] }) }), (0, import_jsx_runtime.jsxs)("details", { className: "border-t px-4 py-3 text-sm", children: [(0, import_jsx_runtime.jsx)("summary", { className: "cursor-pointer font-medium", children: t("pages.settings.providers.howTo", {
    defaultValue: "How to add a Provider"
  }) }), (0, import_jsx_runtime.jsx)("p", { className: "mt-2 text-muted-foreground", children: t("pages.settings.providers.howToDescription", {
    defaultValue: "Add an entry under mail.providers in the application configuration and keep secrets in environment variables. Restart the application to apply it."
  }) }), (0, import_jsx_runtime.jsx)("pre", { className: "mt-2 overflow-x-auto rounded-lg bg-muted p-3 text-xs", children: `mail:
  providers:
    gmail:
      type: gmail
      clientId: \${GMAIL_CLIENT_ID}
      clientSecret: \${GMAIL_CLIENT_SECRET}` }), callbackUrl ? (0, import_jsx_runtime.jsxs)("p", { className: "mt-2 text-muted-foreground", children: [t("pages.settings.providers.callbackHint", {
    defaultValue: "Register this OAuth redirect URL with Google or Microsoft:"
  }), " ", (0, import_jsx_runtime.jsx)("code", { className: "break-all rounded bg-muted px-1", children: callbackUrl })] }) : null] })] });
}
function AccountsTab({ members, overview, onShowRuns }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const mail = useMailClient();
  const [status, setStatus] = (0, import_react.useState)("all");
  const [provider, setProvider] = (0, import_react.useState)("");
  const [userId, setUserId] = (0, import_react.useState)("");
  const [query, setQuery] = (0, import_react.useState)("");
  const [accounts, setAccounts] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      void mail.listManagedAccounts({
        ...status === "attention" ? { statuses: ATTENTION } : status === "suspended" ? { statuses: ["suspended"] } : {},
        ...provider ? { provider } : {},
        ...userId ? { userId } : {},
        ...query.trim() ? { q: query.trim() } : {}
      }).then((next) => {
        if (active) {
          setAccounts(next);
          setError(void 0);
        }
      }).catch((cause) => {
        if (active)
          setError(mailErrorMessage(cause, t("errors.requestFailed", {
            defaultValue: "Mail request failed."
          })));
      });
    }, 200);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [mail, provider, query, status, t, userId]);
  const counts = overview == null ? void 0 : overview.accounts;
  return (0, import_jsx_runtime.jsxs)(Card, { className: "overflow-hidden", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-2 border-b px-4 py-3", children: [[
    ["all", counts == null ? void 0 : counts.total],
    ["attention", counts == null ? void 0 : counts.reauthorizationRequired],
    ["suspended", counts == null ? void 0 : counts.suspended]
  ].map(([value, count]) => (0, import_jsx_runtime.jsxs)(Button, { "aria-pressed": status === value, onClick: () => setStatus(value), variant: status === value ? "default" : "outline", children: [t(`pages.settings.accounts.filter.${value}`, {
    defaultValue: value
  }), count !== void 0 ? ` ${count}` : ""] }, value)), (0, import_jsx_runtime.jsxs)(NativeSelect, { "aria-label": t("pages.settings.accounts.provider", {
    defaultValue: "Provider"
  }), className: "w-auto", onChange: (event) => setProvider(event.target.value), value: provider, children: [(0, import_jsx_runtime.jsx)("option", { value: "", children: t("pages.settings.accounts.allProviders", {
    defaultValue: "All Providers"
  }) }), ((overview == null ? void 0 : overview.providers) ?? []).map((item) => (0, import_jsx_runtime.jsx)("option", { value: item.name, children: item.name }, `${item.type}:${item.name}`))] }), (0, import_jsx_runtime.jsx)(MemberSelect, { members, onChange: setUserId, value: userId }), (0, import_jsx_runtime.jsx)(Input, { "aria-label": t("pages.settings.accounts.search", {
    defaultValue: "Member or address"
  }), className: "w-full sm:w-56", onChange: (event) => setQuery(event.target.value), placeholder: t("pages.settings.accounts.search", {
    defaultValue: "Member or address"
  }), value: query })] }), error ? (0, import_jsx_runtime.jsx)("p", { className: "px-4 pt-3 text-sm text-destructive", role: "alert", children: error }) : null, (0, import_jsx_runtime.jsx)("div", { className: "overflow-x-auto", children: (0, import_jsx_runtime.jsxs)("table", { className: "w-full min-w-[720px] text-left text-sm", children: [(0, import_jsx_runtime.jsx)("thead", { className: "border-b bg-muted/30 text-xs text-muted-foreground", children: (0, import_jsx_runtime.jsxs)("tr", { children: [(0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: t("pages.logs.accountMember", {
    defaultValue: "Account · member"
  }) }), (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: t("pages.settings.accounts.provider", {
    defaultValue: "Provider"
  }) }), (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: t("pages.settings.accounts.lastSynced", {
    defaultValue: "Last synchronized"
  }) }), (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: t("pages.settings.accounts.status", {
    defaultValue: "Status"
  }) }), (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3" })] }) }), (0, import_jsx_runtime.jsxs)("tbody", { className: "divide-y", children: [(accounts ?? []).map((account) => (0, import_jsx_runtime.jsxs)("tr", { className: "align-top", "data-slot": "mail-admin-account-row", children: [(0, import_jsx_runtime.jsxs)("td", { className: "px-4 py-3", children: [(0, import_jsx_runtime.jsx)("p", { className: "font-medium", children: account.address }), (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-muted-foreground", children: account.ownerName ?? account.userId })] }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3 text-muted-foreground", children: account.provider.name }), (0, import_jsx_runtime.jsx)("td", { className: "whitespace-nowrap px-4 py-3 text-muted-foreground", children: formatMailDateTime(account.lastSyncedAt) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: (0, import_jsx_runtime.jsx)(MailStatusBadge, { label: account.removalFailed ? t("status.account.removalFailed", {
    defaultValue: "Removal failed"
  }) : t(`status.account.${account.status}`, {
    defaultValue: account.status
  }), tone: ATTENTION.includes(account.status) ? "danger" : account.status === "active" ? "success" : "warning" }) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3 text-right", children: (0, import_jsx_runtime.jsx)(Button, { onClick: () => onShowRuns(account.id), variant: "outline", children: t("pages.settings.accounts.showRuns", {
    defaultValue: "Sync runs"
  }) }) })] }, account.id)), (accounts == null ? void 0 : accounts.length) === 0 ? (0, import_jsx_runtime.jsx)("tr", { children: (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-10 text-center text-muted-foreground", colSpan: 5, children: t("pages.empty", { defaultValue: "Nothing to show." }) }) }) : null] })] }) }), (0, import_jsx_runtime.jsx)("p", { className: "border-t px-4 py-3 text-xs text-muted-foreground", children: t("pages.settings.accounts.note", {
    defaultValue: "Administrators cannot authorize or remove members’ accounts. A member reconnects their own account in Personal settings › Mail accounts."
  }) })] });
}
function MemberSelect({ members, value, onChange }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  return (0, import_jsx_runtime.jsxs)(NativeSelect, { "aria-label": t("pages.member", { defaultValue: "Member" }), className: "w-auto", onChange: (event) => onChange(event.target.value), value, children: [(0, import_jsx_runtime.jsx)("option", { value: "", children: t("pages.allMembers", { defaultValue: "All members" }) }), members.map(([id, name]) => (0, import_jsx_runtime.jsx)("option", { value: id, children: name }, id))] });
}
function LogFilters({ statuses, status, onStatusChange, members, userId, onUserChange, window: timeWindow, onWindowChange, statusLabel }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  return (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-2 border-b px-4 py-3", children: [(0, import_jsx_runtime.jsxs)(NativeSelect, { "aria-label": t("pages.logs.result", { defaultValue: "Result" }), className: "w-auto", onChange: (event) => onStatusChange(event.target.value), value: status, children: [(0, import_jsx_runtime.jsx)("option", { value: "", children: t("pages.logs.allResults", { defaultValue: "All results" }) }), statuses.map((value) => (0, import_jsx_runtime.jsx)("option", { value, children: statusLabel(value) }, value))] }), (0, import_jsx_runtime.jsx)(MemberSelect, { members, onChange: onUserChange, value: userId }), (0, import_jsx_runtime.jsx)(NativeSelect, { "aria-label": t("pages.logs.window", { defaultValue: "Time" }), className: "w-auto", onChange: (event) => onWindowChange(event.target.value), value: timeWindow, children: MAIL_TIME_WINDOWS.map((value) => (0, import_jsx_runtime.jsx)("option", { value, children: t(`pages.logs.windows.${value}`, { defaultValue: value }) }, value)) })] });
}
function SyncRunsTab({ accountFilter, accountLabel, members, onChanged }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const mail = useMailClient();
  const [status, setStatus] = (0, import_react.useState)("");
  const [userId, setUserId] = (0, import_react.useState)("");
  const [timeWindow, setTimeWindow] = (0, import_react.useState)("week");
  const [busyId, setBusyId] = (0, import_react.useState)();
  const [actionError, setActionError] = (0, import_react.useState)();
  const load = (0, import_react.useCallback)((pageToken, pageSize) => mail.listManagedSyncRunsPage({
    pageToken,
    pageSize,
    ...status ? {
      statuses: status === "running" ? ["pending", "running"] : [status]
    } : {},
    ...userId ? { userId } : {},
    ...accountFilter ? { accountId: accountFilter } : {},
    from: mailWindowStart(timeWindow)
  }), [accountFilter, mail, status, timeWindow, userId]);
  const runs = useMailCursorLogPage(load);
  const act = (id, action) => {
    setBusyId(id);
    setActionError(void 0);
    void action().then(() => {
      runs.reload();
      onChanged();
    }).catch((cause) => setActionError(mailErrorMessage(cause, t("errors.requestFailed", { defaultValue: "Mail request failed." })))).finally(() => setBusyId(void 0));
  };
  return (0, import_jsx_runtime.jsxs)(Card, { className: "overflow-hidden", children: [(0, import_jsx_runtime.jsx)(LogFilters, { members, onStatusChange: setStatus, onUserChange: setUserId, onWindowChange: setTimeWindow, status, statusLabel: (value) => t(`status.sync.${value}`, { defaultValue: value }), statuses: ["failed", "running", "completed", "partial", "cancelled"], userId, window: timeWindow }), runs.error || actionError ? (0, import_jsx_runtime.jsx)("p", { className: "px-4 pt-3 text-sm text-destructive", role: "alert", children: actionError ?? runs.error }) : null, (0, import_jsx_runtime.jsx)(MailSyncRunsTable, { accountLabel, actions: {
    busyId,
    onRetry: (run) => act(run.id, () => mail.retryManagedSyncRun(run.id)),
    onCancel: (run) => act(run.id, () => mail.cancelManagedSyncRun(run.id))
  }, loading: runs.loading, runs: runs.items }), (0, import_jsx_runtime.jsx)(MailLogPagination, { hasNext: runs.hasNext, loading: runs.loading, maxPage: runs.maxPage, onPageChange: runs.setPage, onPageSizeChange: runs.setPageSize, page: runs.page, pageSize: runs.pageSize, total: runs.total })] });
}
function SubmissionsTab({ accountLabel, members }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const mail = useMailClient();
  const [status, setStatus] = (0, import_react.useState)("");
  const [userId, setUserId] = (0, import_react.useState)("");
  const [timeWindow, setTimeWindow] = (0, import_react.useState)("week");
  const [busyId, setBusyId] = (0, import_react.useState)();
  const [actionError, setActionError] = (0, import_react.useState)();
  const load = (0, import_react.useCallback)((pageToken, pageSize) => mail.listManagedSubmissionsPage({
    pageToken,
    pageSize,
    ...status ? { statuses: [status] } : {},
    ...userId ? { userId } : {},
    from: mailWindowStart(timeWindow)
  }), [mail, status, timeWindow, userId]);
  const submissions = useMailCursorLogPage(load);
  const act = (id, action) => {
    setBusyId(id);
    setActionError(void 0);
    void action().then(() => submissions.reload()).catch((cause) => setActionError(mailErrorMessage(cause, t("errors.requestFailed", { defaultValue: "Mail request failed." })))).finally(() => setBusyId(void 0));
  };
  return (0, import_jsx_runtime.jsxs)(Card, { className: "overflow-hidden", children: [(0, import_jsx_runtime.jsx)(LogFilters, { members, onStatusChange: setStatus, onUserChange: setUserId, onWindowChange: setTimeWindow, status, statusLabel: (value) => t(`status.submission.${value}`, { defaultValue: value }), statuses: ["failed", "unknown", "pending", "accepted", "cancelled"], userId, window: timeWindow }), submissions.error || actionError ? (0, import_jsx_runtime.jsx)("p", { className: "px-4 pt-3 text-sm text-destructive", role: "alert", children: actionError ?? submissions.error }) : null, (0, import_jsx_runtime.jsx)(MailManagedSubmissionsTable, { accountLabel, actions: {
    busyId,
    onRetry: (submission) => act(submission.id, () => mail.retryManagedSubmission(submission.id)),
    onCancel: (submission) => act(submission.id, () => mail.cancelManagedSubmission(submission.id))
  }, loading: submissions.loading, submissions: submissions.items }), (0, import_jsx_runtime.jsx)(MailLogPagination, { hasNext: submissions.hasNext, loading: submissions.loading, maxPage: submissions.maxPage, onPageChange: submissions.setPage, onPageSizeChange: submissions.setPageSize, page: submissions.page, pageSize: submissions.pageSize, total: submissions.total })] });
}
function RuntimeTab({ overview }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const [copied, setCopied] = (0, import_react.useState)(false);
  if (!overview)
    return (0, import_jsx_runtime.jsx)(Card, { className: "p-6 text-sm text-muted-foreground", children: t("pages.loading", { defaultValue: "Loading…" }) });
  const runtime = overview.runtime;
  const rows = [
    [
      "automaticSyncInterval",
      runtime.automaticSyncIntervalMinutes,
      t("pages.settings.runtime.minutes", {
        count: runtime.automaticSyncIntervalMinutes.value,
        defaultValue: "{{count}} minutes"
      })
    ],
    ["syncBatchSize", runtime.syncBatchSize, runtime.syncBatchSize.value],
    [
      "oauthCallbackUrl",
      runtime.oauthCallbackUrl,
      (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime.jsx)("code", { className: "break-all rounded bg-muted px-1", children: runtime.oauthCallbackUrl.value }), (0, import_jsx_runtime.jsxs)(Button, { onClick: () => {
        void copyText(runtime.oauthCallbackUrl.value).then(setCopied);
      }, variant: "outline", children: [(0, import_jsx_runtime.jsx)(Copy, { "aria-hidden": "true", className: "size-4" }), copied ? t("pages.settings.runtime.copied", { defaultValue: "Copied" }) : t("pages.settings.runtime.copy", { defaultValue: "Copy" })] })] }, "value")
    ],
    [
      "oauthReturnUrl",
      runtime.oauthReturnUrl,
      (0, import_jsx_runtime.jsx)("code", { className: "break-all rounded bg-muted px-1", children: runtime.oauthReturnUrl.value }, "value")
    ],
    [
      "pushWebhook",
      runtime.pushWebhookUrl,
      runtime.pushWebhookUrl.value ? (0, import_jsx_runtime.jsxs)("span", { className: "grid gap-1", children: [(0, import_jsx_runtime.jsx)("code", { className: "break-all rounded bg-muted px-1", children: runtime.pushWebhookUrl.value }), (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted-foreground", children: runtime.pushWebhookSecretConfigured.value ? t("pages.settings.runtime.secretConfigured", {
        defaultValue: "Secret configured"
      }) : t("pages.settings.runtime.secretMissing", {
        defaultValue: "No secret configured"
      }) })] }, "value") : t("pages.settings.runtime.notConfigured", {
        defaultValue: "Not configured"
      })
    ],
    [
      "jobs",
      runtime.jobs,
      runtime.jobs.value ?? t("pages.settings.runtime.jobsDefault", {
        defaultValue: "Follows jobs.default"
      })
    ],
    [
      "logRetention",
      runtime.logRetentionDays,
      runtime.logRetentionDays.value > 0 ? t("pages.settings.runtime.days", {
        count: runtime.logRetentionDays.value,
        defaultValue: "{{count}} days"
      }) : t("pages.settings.runtime.keepForever", {
        defaultValue: "Kept forever"
      })
    ],
    [
      "credentialVault",
      runtime.credentialVault,
      runtime.credentialVault.value === "application" ? t("pages.settings.runtime.vaultApplication", {
        defaultValue: "Registered by the application"
      }) : t("pages.settings.runtime.vaultBuiltin", {
        defaultValue: "Built in, in the application database"
      })
    ]
  ];
  return (0, import_jsx_runtime.jsxs)(Card, { className: "overflow-hidden", children: [(0, import_jsx_runtime.jsx)("div", { className: "overflow-x-auto", children: (0, import_jsx_runtime.jsxs)("table", { className: "w-full min-w-[640px] text-left text-sm", children: [(0, import_jsx_runtime.jsx)("thead", { className: "border-b bg-muted/30 text-xs text-muted-foreground", children: (0, import_jsx_runtime.jsxs)("tr", { children: [(0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: t("pages.settings.runtime.setting", {
    defaultValue: "Setting"
  }) }), (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: t("pages.settings.runtime.value", {
    defaultValue: "Current value"
  }) }), (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: t("pages.settings.runtime.effect", {
    defaultValue: "What it affects"
  }) })] }) }), (0, import_jsx_runtime.jsx)("tbody", { className: "divide-y", children: rows.map(([key, setting, value]) => (0, import_jsx_runtime.jsxs)("tr", { className: "align-top", "data-slot": "mail-runtime-row", children: [(0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3 font-medium", children: t(`pages.settings.runtime.${key}`, { defaultValue: key }) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: (0, import_jsx_runtime.jsxs)("span", { className: "inline-flex flex-wrap items-center gap-2", children: [value, (0, import_jsx_runtime.jsx)(SourceBadge, { source: setting.source })] }) }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3 text-muted-foreground", children: t(`pages.settings.runtime.${key}Effect`, {
    defaultValue: ""
  }) })] }, key)) })] }) }), (0, import_jsx_runtime.jsx)("p", { className: "border-t px-4 py-3 text-xs text-muted-foreground", children: t("pages.settings.runtime.readOnly", {
    defaultValue: "Read only: these settings come from config.yml and MAIL_* environment variables and apply after a restart."
  }) })] });
}
export {
  MailSettingsPage as default
};
//# sourceMappingURL=mail-settings-page-7WQVOOPE.js.map
