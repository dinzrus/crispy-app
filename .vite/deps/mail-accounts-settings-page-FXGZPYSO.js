import {
  MailPageTabs,
  useMailPageTab
} from "./chunk-APIAOCIB.js";
import {
  MailLogPagination,
  MailOwnSubmissionsTable,
  MailSyncRunsTable,
  useMailLogPage
} from "./chunk-S4BPAWWS.js";
import {
  MailAccountsPage
} from "./chunk-MB5TNORF.js";
import {
  MAIL_REALTIME_TOPIC,
  MailLabelManager,
  MailSignatureManager,
  MailTemplateManager
} from "./chunk-BWCAVYB5.js";
import "./chunk-4QQB3N3J.js";
import "./chunk-XURDXPJQ.js";
import "./chunk-ESPPE7FV.js";
import {
  Button,
  Card,
  MAIL_PLUGIN_NS,
  PageContainer,
  PageHeader,
  mailErrorMessage,
  useMailClient
} from "./chunk-V452PHRI.js";
import "./chunk-ZJPP2PE2.js";
import "./chunk-EPOBIX4Z.js";
import "./chunk-J3RXX2DV.js";
import "./chunk-EU4FQC6R.js";
import "./chunk-TZHG5GQ5.js";
import "./chunk-2JZKZ3K3.js";
import "./chunk-OBX4FE2X.js";
import "./chunk-2X2NIWCL.js";
import "./chunk-2BD7M7UY.js";
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-JPU6OTG4.js";
import "./chunk-77MR5EQN.js";
import "./chunk-2Y4YY6PP.js";
import "./chunk-NODYUJX3.js";
import "./chunk-3QVSVXQE.js";
import "./chunk-OF6TMT5X.js";
import "./chunk-ZVW3UY4E.js";
import "./chunk-4TROLXU5.js";
import "./chunk-6Q4QJ4QW.js";
import "./chunk-J5M4I3KQ.js";
import "./chunk-AA7ZCIPW.js";
import "./chunk-ZEFR6O4P.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-46SCIE4L.js";
import "./chunk-2JVJMQZO.js";
import "./chunk-3FPHE4II.js";
import "./chunk-5CJSOY3M.js";
import "./chunk-PYLN743F.js";
import "./chunk-EK4WHJ3E.js";
import "./chunk-65DZRW64.js";
import "./chunk-GAIP74ZH.js";
import "./chunk-K7EEFBYZ.js";
import "./chunk-EEA3677S.js";
import "./chunk-CVDRQ7NQ.js";
import "./chunk-TZX5Q67L.js";
import "./chunk-EYDVHQZ3.js";
import "./chunk-RKW2L25S.js";
import "./chunk-NLKZUZEC.js";
import "./chunk-OW2RBYZA.js";
import "./chunk-YKQCI5MW.js";
import "./chunk-Y4YCJFYT.js";
import "./chunk-TIW5G2LZ.js";
import "./chunk-3GCBF4TM.js";
import "./chunk-YNMB35EM.js";
import "./chunk-4UHXERBE.js";
import "./chunk-3F5WKFPA.js";
import "./chunk-W6Y7MVLX.js";
import "./chunk-2QL3ZOJ5.js";
import "./chunk-QSZXY45J.js";
import "./chunk-A24SJTFL.js";
import "./chunk-TTCQWARG.js";
import "./chunk-LTCDQ2QN.js";
import {
  useRealtimeRefresh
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

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/pages/mail-accounts-settings-page.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var TABS = [
  "accounts",
  "signatures",
  "templates",
  "labels",
  "activity"
];
function MailAccountsSettingsPage() {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const [tab, setTab] = useMailPageTab(TABS, "accounts");
  return (0, import_jsx_runtime.jsxs)(PageContainer, { children: [(0, import_jsx_runtime.jsx)(PageHeader, { title: t("pages.accounts.title", { defaultValue: "Mail accounts" }), description: t("pages.accounts.description", {
    defaultValue: "Connect your mailboxes to send and receive in Mail. Only you can see your mail; people with Team mail access can read it without changing it."
  }) }), (0, import_jsx_runtime.jsx)(MailPageTabs, { label: t("pages.accounts.title", { defaultValue: "Mail accounts" }), onChange: setTab, tabs: TABS.map((key) => ({
    key,
    label: t(`pages.accounts.tabs.${key}`, { defaultValue: key })
  })), value: tab }), tab === "accounts" ? (0, import_jsx_runtime.jsx)(MailAccountsPage, { embedded: true }) : null, tab === "signatures" ? (0, import_jsx_runtime.jsx)(SignaturesTab, {}) : null, tab === "templates" ? (0, import_jsx_runtime.jsx)(Card, { className: "p-4", children: (0, import_jsx_runtime.jsx)(MailTemplateManager, {}) }) : null, tab === "labels" ? (0, import_jsx_runtime.jsx)(Card, { className: "p-4", children: (0, import_jsx_runtime.jsx)(MailLabelManager, {}) }) : null, tab === "activity" ? (0, import_jsx_runtime.jsx)(ActivityTab, {}) : null] });
}
function useOwnAccounts() {
  const mail = useMailClient();
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const [accounts, setAccounts] = (0, import_react.useState)([]);
  const [error, setError] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    let active = true;
    void mail.listAccounts().then((next) => {
      if (active)
        setAccounts(next);
    }, (cause) => {
      if (active)
        setError(mailErrorMessage(cause, t("errors.requestFailed", {
          defaultValue: "Mail request failed."
        })));
    });
    return () => {
      active = false;
    };
  }, [mail, t]);
  return { accounts, error };
}
function SignaturesTab() {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const { accounts, error: loadError } = useOwnAccounts();
  const [error, setError] = (0, import_react.useState)();
  return (0, import_jsx_runtime.jsxs)(Card, { className: "space-y-4 p-4", children: [error || loadError ? (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-destructive", role: "alert", children: error ?? loadError }) : null, accounts.length === 0 ? (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted-foreground", children: t("dev.connectedAccountsEmptyDescription", {
    defaultValue: "Select Connect account to connect your first mailbox."
  }) }) : (0, import_jsx_runtime.jsx)(MailSignatureManager, { accounts, onError: setError })] });
}
function ActivityTab() {
  const mail = useMailClient();
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const { accounts } = useOwnAccounts();
  const [kind, setKind] = (0, import_react.useState)("sends");
  const [busyId, setBusyId] = (0, import_react.useState)();
  const [actionError, setActionError] = (0, import_react.useState)();
  const accountLabels = (0, import_react.useMemo)(() => new Map(accounts.map((account) => [account.id, account.address])), [accounts]);
  const loadSubmissions = (0, import_react.useCallback)((page, pageSize) => mail.listSubmissionsPage({ page, pageSize, groupByBatch: true }), [mail]);
  const loadRuns = (0, import_react.useCallback)((page, pageSize) => mail.listSyncRunsPage({ page, pageSize }), [mail]);
  const submissions = useMailLogPage(loadSubmissions);
  const runs = useMailLogPage(loadRuns);
  useRealtimeRefresh(MAIL_REALTIME_TOPIC, () => {
    submissions.reload();
    runs.reload();
  });
  const act = (id, action) => {
    setBusyId(id);
    setActionError(void 0);
    void action().then(() => kind === "sends" ? submissions.reload() : runs.reload()).catch((cause) => setActionError(mailErrorMessage(cause, t("errors.requestFailed", { defaultValue: "Mail request failed." })))).finally(() => setBusyId(void 0));
  };
  const accountLabel = (accountId) => accountLabels.get(accountId) ?? "—";
  const current = kind === "sends" ? submissions : runs;
  return (0, import_jsx_runtime.jsxs)(Card, { className: "overflow-hidden", children: [(0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap items-center gap-2 border-b px-4 py-3", children: ["sends", "syncs"].map((value) => (0, import_jsx_runtime.jsx)(Button, { "aria-pressed": kind === value, onClick: () => setKind(value), variant: kind === value ? "default" : "outline", children: t(`pages.activity.${value}`, { defaultValue: value }) }, value)) }), current.error || actionError ? (0, import_jsx_runtime.jsx)("p", { className: "px-4 pt-3 text-sm text-destructive", role: "alert", children: actionError ?? current.error }) : null, kind === "sends" ? (0, import_jsx_runtime.jsx)(MailOwnSubmissionsTable, { accountLabel, actions: {
    busyId,
    onRetry: (submission) => act(submission.id, () => mail.retrySubmission(submission.id)),
    onCancel: (submission) => act(submission.id, () => mail.cancelSubmission(submission.id))
  }, loading: submissions.loading, submissions: submissions.items }) : (0, import_jsx_runtime.jsx)(MailSyncRunsTable, { accountLabel, actions: {
    busyId,
    onRetry: (run) => act(run.id, () => mail.retrySyncRun(run.id)),
    onCancel: (run) => act(run.id, () => mail.cancelSyncRun(run.id))
  }, loading: runs.loading, runs: runs.items }), (0, import_jsx_runtime.jsx)(MailLogPagination, { loading: current.loading, onPageChange: current.setPage, onPageSizeChange: current.setPageSize, page: current.page, pageSize: current.pageSize, total: current.total })] });
}
export {
  MailAccountsSettingsPage as default
};
//# sourceMappingURL=mail-accounts-settings-page-FXGZPYSO.js.map
