import {
  MailLogPagination,
  formatMailDateTime,
  useMailLogPage
} from "./chunk-S4BPAWWS.js";
import {
  MAIL_ACCESS
} from "./chunk-2JT4JY4S.js";
import {
  parseMailParticipant
} from "./chunk-E33FSAZD.js";
import {
  Checkbox,
  MailMessageContent,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle
} from "./chunk-4QQB3N3J.js";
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
import "./chunk-EPOBIX4Z.js";
import "./chunk-2X2NIWCL.js";
import "./chunk-2BD7M7UY.js";
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-JPU6OTG4.js";
import "./chunk-77MR5EQN.js";
import "./chunk-2Y4YY6PP.js";
import "./chunk-NODYUJX3.js";
import "./chunk-AA7ZCIPW.js";
import "./chunk-ZEFR6O4P.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-46SCIE4L.js";
import "./chunk-2JVJMQZO.js";
import "./chunk-3FPHE4II.js";
import "./chunk-5Q3KG4YV.js";
import {
  useCan
} from "./chunk-GEU5ZPXO.js";
import "./chunk-ZG3RMIH5.js";
import "./chunk-XTU7SWA5.js";
import "./chunk-XW36FZX7.js";
import "./chunk-AASDBMAI.js";
import "./chunk-3EGH5Q6J.js";
import "./chunk-FDUMYB4X.js";
import "./chunk-YKAMWMJJ.js";
import "./chunk-YID3WGYT.js";
import "./chunk-K7EEFBYZ.js";
import "./chunk-EEA3677S.js";
import "./chunk-CVDRQ7NQ.js";
import "./chunk-TZX5Q67L.js";
import "./chunk-EYDVHQZ3.js";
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
import "./chunk-5KZEB4BS.js";
import "./chunk-MVBGH4SV.js";
import "./chunk-BHHZZKQF.js";
import "./chunk-2P42ZE4E.js";
import "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import "./chunk-XUQURBZE.js";
import "./chunk-KBOLBU3X.js";
import "./chunk-LTCDQ2QN.js";
import "./chunk-6C2YBHAY.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/pages/mail-team-page.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var BATCH_ACTIONS = [
  "markRead",
  "star",
  "archive"
];
function MailTeamPage() {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const mail = useMailClient();
  const { can: canProcess } = useCan(MAIL_ACCESS.teamProcess);
  const [accounts, setAccounts] = (0, import_react.useState)([]);
  const [userId, setUserId] = (0, import_react.useState)("");
  const [accountId, setAccountId] = (0, import_react.useState)("");
  const [participantInput, setParticipantInput] = (0, import_react.useState)("");
  const [queryInput, setQueryInput] = (0, import_react.useState)("");
  const [filters, setFilters] = (0, import_react.useState)({ participant: "", q: "" });
  const [selected, setSelected] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
  const [busy, setBusy] = (0, import_react.useState)(false);
  const [notice, setNotice] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  const [open, setOpen] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    let active = true;
    void mail.listManagementAccounts().then((next) => {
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
  (0, import_react.useEffect)(() => {
    const timer = window.setTimeout(() => {
      const participant = participantInput.trim();
      if (participant && !parseMailParticipant(participant))
        return;
      setFilters({ participant, q: queryInput.trim() });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [participantInput, queryInput]);
  const members = (0, import_react.useMemo)(() => {
    const names = /* @__PURE__ */ new Map();
    for (const account of accounts)
      names.set(account.userId, account.ownerName ?? account.userId);
    return [...names].sort((left, right) => left[1].localeCompare(right[1]));
  }, [accounts]);
  const accountById = (0, import_react.useMemo)(() => new Map(accounts.map((account) => [account.id, account])), [accounts]);
  const load = (0, import_react.useCallback)((page, pageSize) => mail.listManagedMessages({
    page,
    pageSize,
    ...userId ? { userId } : {},
    ...accountId ? { accountId } : {},
    ...filters.participant ? { participant: filters.participant } : {},
    ...filters.q ? { q: filters.q } : {}
  }), [accountId, filters, mail, userId]);
  const messages = useMailLogPage(load);
  const key = (message) => `${message.accountId}
${message.id}`;
  const allSelected = messages.items.length > 0 && messages.items.every((message) => selected.has(key(message)));
  const apply = (action) => {
    const items = messages.items.filter((message) => selected.has(key(message))).map((message) => ({
      accountId: message.accountId,
      messageId: message.id
    }));
    if (items.length === 0)
      return;
    setBusy(true);
    setError(void 0);
    setNotice(void 0);
    void mail.manageMessages({ action, items }).then((result) => {
      setSelected(/* @__PURE__ */ new Set());
      setNotice(t("pages.team.applied", {
        succeeded: result.succeeded,
        failed: result.failed,
        defaultValue: "{{succeeded}} updated, {{failed}} failed."
      }));
      messages.reload();
    }).catch((cause) => setError(mailErrorMessage(cause, t("errors.requestFailed", { defaultValue: "Mail request failed." })))).finally(() => setBusy(false));
  };
  const memberAccounts = userId ? accounts.filter((account) => account.userId === userId) : accounts;
  return (0, import_jsx_runtime.jsxs)(PageContainer, { children: [(0, import_jsx_runtime.jsx)(PageHeader, { title: t("pages.team.title", { defaultValue: "Team mail" }), description: t("pages.team.description", {
    defaultValue: "Read the mail members have synchronized, for handovers and compliance checks. Opening a message does not mark it read and you cannot reply."
  }) }), (0, import_jsx_runtime.jsxs)(Card, { className: "overflow-hidden", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-2 border-b px-4 py-3", children: [(0, import_jsx_runtime.jsxs)(NativeSelect, { "aria-label": t("pages.member", { defaultValue: "Member" }), className: "w-full sm:w-44", onChange: (event) => {
    setUserId(event.target.value);
    setAccountId("");
  }, value: userId, children: [(0, import_jsx_runtime.jsx)("option", { value: "", children: t("pages.allMembers", { defaultValue: "All members" }) }), members.map(([id, name]) => (0, import_jsx_runtime.jsx)("option", { value: id, children: name }, id))] }), (0, import_jsx_runtime.jsxs)(NativeSelect, { "aria-label": t("pages.team.account", { defaultValue: "Account" }), className: "w-full sm:w-52", onChange: (event) => setAccountId(event.target.value), value: accountId, children: [(0, import_jsx_runtime.jsx)("option", { value: "", children: t("pages.team.allAccounts", { defaultValue: "All accounts" }) }), memberAccounts.map((account) => (0, import_jsx_runtime.jsx)("option", { value: account.id, children: account.address }, account.id))] }), (0, import_jsx_runtime.jsx)(Input, { "aria-label": t("pages.team.participant", {
    defaultValue: "Address or @domain"
  }), className: "w-full sm:w-48", onChange: (event) => setParticipantInput(event.target.value), placeholder: t("pages.team.participant", {
    defaultValue: "Address or @domain"
  }), value: participantInput }), (0, import_jsx_runtime.jsx)(Input, { "aria-label": t("pages.team.keyword", {
    defaultValue: "Subject keyword"
  }), className: "w-full sm:w-44", onChange: (event) => setQueryInput(event.target.value), placeholder: t("pages.team.keyword", {
    defaultValue: "Subject keyword"
  }), value: queryInput }), canProcess ? (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2 sm:ml-auto", "data-slot": "mail-team-batch-actions", children: BATCH_ACTIONS.map((action) => (0, import_jsx_runtime.jsx)(Button, { disabled: busy || selected.size === 0, onClick: () => apply(action), variant: "outline", children: t(`pages.team.actions.${action}`, { defaultValue: action }) }, action)) }) : null] }), error || messages.error ? (0, import_jsx_runtime.jsx)("p", { className: "px-4 pt-3 text-sm text-destructive", role: "alert", children: error ?? messages.error }) : null, notice ? (0, import_jsx_runtime.jsx)("p", { className: "px-4 pt-3 text-sm text-muted-foreground", role: "status", children: notice }) : null, (0, import_jsx_runtime.jsx)("div", { className: "overflow-x-auto", children: (0, import_jsx_runtime.jsxs)("table", { className: "w-full min-w-[760px] text-left text-sm", children: [(0, import_jsx_runtime.jsx)("thead", { className: "border-b bg-muted/30 text-xs text-muted-foreground", children: (0, import_jsx_runtime.jsxs)("tr", { children: [canProcess ? (0, import_jsx_runtime.jsx)("th", { className: "w-10 px-4 py-3", children: (0, import_jsx_runtime.jsx)(Checkbox, { "aria-label": t("pages.team.selectAll", {
    defaultValue: "Select all on this page"
  }), checked: allSelected, onCheckedChange: (checked) => setSelected(checked ? new Set(messages.items.map(key)) : /* @__PURE__ */ new Set()) }) }) : null, (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: t("pages.logs.time", { defaultValue: "Time" }) }), (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: t("pages.team.memberAccount", {
    defaultValue: "Member · account"
  }) }), (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: t("pages.team.counterpart", { defaultValue: "With" }) }), (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3 font-medium", children: t("pages.logs.subject", { defaultValue: "Subject" }) }), (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3" })] }) }), (0, import_jsx_runtime.jsxs)("tbody", { className: "divide-y", children: [messages.items.map((message) => {
    var _a;
    const account = accountById.get(message.accountId);
    const counterpart = ((_a = message.from) == null ? void 0 : _a.address) === (account == null ? void 0 : account.address) ? message.to[0] : message.from;
    return (0, import_jsx_runtime.jsxs)("tr", { className: "align-top", "data-slot": "mail-team-row", children: [canProcess ? (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3", children: (0, import_jsx_runtime.jsx)(Checkbox, { "aria-label": message.subject, checked: selected.has(key(message)), onCheckedChange: (checked) => setSelected((current) => {
      const next = new Set(current);
      if (checked)
        next.add(key(message));
      else
        next.delete(key(message));
      return next;
    }) }) }) : null, (0, import_jsx_runtime.jsx)("td", { className: "whitespace-nowrap px-4 py-3 text-muted-foreground", children: formatMailDateTime(message.receivedAt ?? message.sentAt) }), (0, import_jsx_runtime.jsxs)("td", { className: "px-4 py-3", children: [(0, import_jsx_runtime.jsx)("p", { className: "font-medium", children: (account == null ? void 0 : account.ownerName) ?? (account == null ? void 0 : account.userId) ?? "—" }), (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-muted-foreground", children: account == null ? void 0 : account.address })] }), (0, import_jsx_runtime.jsx)("td", { className: "max-w-56 truncate px-4 py-3 text-muted-foreground", children: counterpart ? counterpart.name ? `${counterpart.name} <${counterpart.address}>` : counterpart.address : "—" }), (0, import_jsx_runtime.jsxs)("td", { className: "max-w-96 px-4 py-3", children: [(0, import_jsx_runtime.jsx)("p", { className: "truncate font-medium", children: message.subject || t("workspace.noSubject", {
      defaultValue: "(no subject)"
    }) }), (0, import_jsx_runtime.jsxs)("div", { className: "mt-1 flex flex-wrap gap-1.5", children: [message.read ? null : (0, import_jsx_runtime.jsx)(MailStatusBadge, { label: t("workspace.unreadOnly", {
      defaultValue: "Unread"
    }), tone: "info" }), message.starred ? (0, import_jsx_runtime.jsx)(MailStatusBadge, { label: t("workspace.starredOnly", {
      defaultValue: "Starred"
    }), tone: "warning" }) : null] })] }), (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-3 text-right", children: (0, import_jsx_runtime.jsx)(Button, { onClick: () => setOpen(message), variant: "outline", children: t("pages.team.view", { defaultValue: "View" }) }) })] }, key(message));
  }), messages.items.length === 0 ? (0, import_jsx_runtime.jsx)("tr", { children: (0, import_jsx_runtime.jsx)("td", { className: "px-4 py-10 text-center text-muted-foreground", colSpan: canProcess ? 6 : 5, children: messages.loading ? t("pages.loading", { defaultValue: "Loading…" }) : t("pages.team.empty", {
    defaultValue: "No synchronized mail matches."
  }) }) }) : null] })] }) }), (0, import_jsx_runtime.jsx)(MailLogPagination, { loading: messages.loading, onPageChange: (page) => {
    setSelected(/* @__PURE__ */ new Set());
    messages.setPage(page);
  }, onPageSizeChange: messages.setPageSize, page: messages.page, pageSize: messages.pageSize, total: messages.total })] }), (0, import_jsx_runtime.jsx)(TeamMessageSheet, { message: open, onClose: () => setOpen(void 0) })] });
}
function TeamMessageSheet({ message, onClose }) {
  var _a;
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const mail = useMailClient();
  const [loaded, setLoaded] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    if (!message)
      return;
    let active = true;
    void mail.getManagedMessage(message.accountId, message.id).then((detail2) => {
      if (active)
        setLoaded({ message, detail: detail2 });
    }, (cause) => {
      if (active)
        setLoaded({
          message,
          error: mailErrorMessage(cause, t("errors.messageNotFound", {
            defaultValue: "Mail message was not found."
          }))
        });
    });
    return () => {
      active = false;
    };
  }, [mail, message, t]);
  const current = (loaded == null ? void 0 : loaded.message) === message ? loaded : void 0;
  const detail = current == null ? void 0 : current.detail;
  const error = current == null ? void 0 : current.error;
  return (0, import_jsx_runtime.jsx)(Sheet, { open: Boolean(message), onOpenChange: (next) => {
    if (!next)
      onClose();
  }, children: (0, import_jsx_runtime.jsxs)(SheetContent, { className: "overflow-y-auto data-[side=right]:w-full data-[side=right]:sm:max-w-3xl", closeLabel: t("dev.closePanel", { defaultValue: "Close" }), side: "right", children: [(0, import_jsx_runtime.jsxs)(SheetHeader, { className: "border-b pr-14", children: [(0, import_jsx_runtime.jsx)(SheetTitle, { children: (message == null ? void 0 : message.subject) || t("workspace.noSubject", { defaultValue: "(no subject)" }) }), (0, import_jsx_runtime.jsx)(SheetDescription, { children: detail ? `${((_a = detail.from) == null ? void 0 : _a.address) ?? ""} → ${detail.to.map((address) => address.address).join(", ")} · ${formatMailDateTime(detail.receivedAt ?? detail.sentAt)}` : t("pages.team.readOnly", {
    defaultValue: "Read only. Opening it does not mark it read."
  }) })] }), (0, import_jsx_runtime.jsx)("div", { className: "p-4", children: error ? (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-destructive", role: "alert", children: error }) : detail ? (0, import_jsx_runtime.jsx)(MailMessageContent, { message: detail, title: detail.subject }) : (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted-foreground", children: t("pages.loading", { defaultValue: "Loading…" }) }) })] }) });
}
export {
  MailTeamPage as default
};
//# sourceMappingURL=mail-team-page-XREY6MUD.js.map
