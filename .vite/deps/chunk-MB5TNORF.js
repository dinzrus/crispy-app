import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  MAIL_REALTIME_TOPIC,
  MailAccountConnector,
  MailLabelManager,
  MailSignatureManager,
  MailSyncPolicyFields,
  MailTemplateManager,
  mailSyncDateMonthsAgo
} from "./chunk-BWCAVYB5.js";
import {
  Checkbox,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle
} from "./chunk-4QQB3N3J.js";
import {
  MAIL_PAGE_SIZE,
  MailPagination
} from "./chunk-ESPPE7FV.js";
import {
  Button,
  Card,
  MAIL_PLUGIN_NS,
  MailStatusBadge,
  PageContainer,
  PageHeader,
  mailErrorMessage,
  useMailClient
} from "./chunk-V452PHRI.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  FileText,
  Link2,
  Mail,
  PenLine,
  RefreshCw,
  Tag
} from "./chunk-LTCDQ2QN.js";
import {
  ApiClientError,
  useRealtimeRefresh
} from "./chunk-6C2YBHAY.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/pages/mail-accounts-page.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react3 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-sync-folders-dialog.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
function MailSyncFoldersDialog({ account, providerLabel, defaultReceivedAfter, onClose, onSaved }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  return (0, import_jsx_runtime.jsx)(Dialog, { open: account !== void 0, onOpenChange: (open) => {
    if (!open)
      onClose();
  }, children: (0, import_jsx_runtime.jsx)(DialogContent, { className: "sm:max-w-lg", closeLabel: t("dev.closePanel", { defaultValue: "Close" }), children: account ? (0, import_jsx_runtime.jsx)(SyncFoldersForm, { account, defaultReceivedAfter, onClose, onSaved, providerLabel }, account.id) : null }) });
}
function SyncFoldersForm({ account, providerLabel, defaultReceivedAfter, onClose, onSaved }) {
  var _a;
  const mail = useMailClient();
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const choosing = ((_a = account.syncFolderIds) == null ? void 0 : _a.length) === 0;
  const savedAll = account.syncFolderIds === void 0;
  const [folders, setFolders] = (0, import_react.useState)();
  const [complete, setComplete] = (0, import_react.useState)(false);
  const [listingFailed, setListingFailed] = (0, import_react.useState)(false);
  const [initialSyncCompleted, setInitialSyncCompleted] = (0, import_react.useState)(false);
  const [retrying, setRetrying] = (0, import_react.useState)(false);
  const [scope, setScope] = (0, import_react.useState)(savedAll || choosing ? "all" : "some");
  const [selected, setSelected] = (0, import_react.useState)(() => new Set(account.syncFolderIds ?? []));
  const [removal, setRemoval] = (0, import_react.useState)();
  const [saving, setSaving] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)();
  const receivedAfter = account.initialSyncReceivedAfter ?? defaultReceivedAfter;
  const load = (0, import_react.useCallback)(async (signal) => {
    const choices = await mail.listFolderChoices(account.id);
    if (signal == null ? void 0 : signal.aborted)
      return;
    setFolders(choices.folders);
    setComplete(choices.complete);
    setListingFailed(choices.failed);
    setInitialSyncCompleted(choices.initialSyncCompleted);
    if (savedAll || choosing)
      setSelected((current) => /* @__PURE__ */ new Set([
        ...current,
        ...choices.folders.map((folder) => folder.providerFolderId)
      ]));
  }, [account.id, savedAll, choosing, mail]);
  (0, import_react.useEffect)(() => {
    const controller = new AbortController();
    void Promise.resolve().then(() => load(controller.signal)).catch((cause) => {
      if (!controller.signal.aborted)
        setError(mailErrorMessage(cause, t("errors.requestFailed", {
          defaultValue: "Mail request failed."
        })));
    });
    return () => controller.abort();
  }, [load, t]);
  useRealtimeRefresh(MAIL_REALTIME_TOPIC, load, {
    enabled: folders !== void 0 && !complete && !listingFailed,
    refreshIntervalMs: 5e3
  });
  const selection = (0, import_react.useMemo)(() => (folders ?? []).map((folder) => folder.providerFolderId).filter((id) => selected.has(id)), [folders, selected]);
  const listed = folders !== void 0 && complete && folders.length > 0;
  const allSelected = listed && selection.length === folders.length;
  const empty = scope === "some" && selection.length === 0;
  const sentUnselected = scope === "some" && !empty && (folders ?? []).some((folder) => folder.type === "sent" && !selected.has(folder.providerFolderId));
  const changed = choosing || (scope === "all" ? !savedAll : savedAll || !sameFolders(account.syncFolderIds ?? [], [...selected]));
  const ready = listed && !empty && !saving;
  const failure = (cause) => setError(mailErrorMessage(cause, t("errors.requestFailed", { defaultValue: "Mail request failed." })));
  const target = scope === "all" ? null : selection;
  const submittable = listed && !empty;
  const latestRef = (0, import_react.useRef)({ target, submittable, submit: () => {
  } });
  const openRef = (0, import_react.useRef)(false);
  (0, import_react.useEffect)(() => {
    openRef.current = true;
    return () => {
      openRef.current = false;
    };
  }, []);
  const save = (syncFolderIds) => (
    // Saving a new scope schedules the initial synchronization under it; no separate sync request follows.
    mail.updateAccount({ accountId: account.id, syncFolderIds }).then((saved) => {
      if (!openRef.current)
        return;
      const { syncRun, ...updated } = saved;
      onSaved({
        account: updated,
        scopeSaved: true,
        ...syncRun ? { run: syncRun } : {}
      });
    })
  );
  const confirmRemoval = (syncFolderIds) => {
    setSaving(true);
    setError(void 0);
    void save(syncFolderIds).catch(failure).finally(() => setSaving(false));
  };
  const submit = () => {
    setSaving(true);
    setError(void 0);
    if (!changed) {
      void mail.startSync({
        accountId: account.id,
        ...receivedAfter ? { receivedAfter } : {}
      }).then((run) => {
        if (openRef.current)
          onSaved({ account, scopeSaved: false, run });
      }).catch(failure).finally(() => setSaving(false));
      return;
    }
    const syncFolderIds = target;
    if (choosing || syncFolderIds === null) {
      void save(syncFolderIds).catch(failure).finally(() => setSaving(false));
      return;
    }
    let stale = false;
    void mail.previewSyncFolders(account.id, syncFolderIds).then(async ({ removedMessageCount }) => {
      if (!openRef.current)
        return;
      const now = latestRef.current.target;
      if (now === null || !sameFolders(syncFolderIds, now)) {
        stale = true;
        return;
      }
      if (removedMessageCount > 0) {
        setRemoval({ count: removedMessageCount, syncFolderIds });
        return;
      }
      await save(syncFolderIds);
    }).catch(failure).finally(() => {
      if (!openRef.current)
        return;
      setSaving(false);
      if (stale && latestRef.current.submittable)
        latestRef.current.submit();
    });
  };
  (0, import_react.useEffect)(() => {
    latestRef.current = { target, submittable, submit };
  });
  const retryListing = () => {
    setRetrying(true);
    setError(void 0);
    void mail.startSync({ accountId: account.id }).then(() => load()).catch(failure).finally(() => setRetrying(false));
  };
  const errorMessage = error ? (0, import_jsx_runtime.jsx)("p", { role: "alert", className: "text-sm text-destructive", children: error }) : null;
  if (removal !== void 0)
    return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [(0, import_jsx_runtime.jsxs)(DialogHeader, { children: [(0, import_jsx_runtime.jsx)(DialogTitle, { children: t("settings.syncFolders.removeTitle", {
      defaultValue: "Delete local messages outside the scope?"
    }) }), (0, import_jsx_runtime.jsx)(DialogDescription, { children: t("settings.syncFolders.removeDescription", {
      count: removal.count,
      defaultValue: "This change deletes {{count}} local messages and their local data. Messages on the mail server are not deleted, and messages still in a selected folder are kept."
    }) })] }), (0, import_jsx_runtime.jsx)("div", { className: "mt-4", children: errorMessage }), (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [(0, import_jsx_runtime.jsx)(Button, { disabled: saving, onClick: () => setRemoval(void 0), type: "button", variant: "outline", children: t("settings.syncFolders.back", { defaultValue: "Back" }) }), (0, import_jsx_runtime.jsx)(Button, { disabled: saving, onClick: () => confirmRemoval(removal.syncFolderIds), type: "button", variant: "destructive", children: saving ? t("settings.syncFolders.saving", { defaultValue: "Saving…" }) : t("settings.syncFolders.confirm", {
      defaultValue: "Delete local messages and sync"
    }) })] })] });
  const date = receivedAfter == null ? void 0 : receivedAfter.slice(0, 10);
  const outcome = !changed ? initialSyncCompleted ? t("settings.syncFolders.outcomeIncremental", {
    defaultValue: "Syncs new and changed messages since the last sync."
  }) : date ? t("settings.syncFolders.outcomeInitial", {
    date,
    defaultValue: "Syncs messages received since {{date}}."
  }) : void 0 : choosing ? date ? t("settings.syncFolders.outcomeInitial", {
    date,
    defaultValue: "Syncs messages received since {{date}}."
  }) : void 0 : t("settings.syncFolders.outcomeRescan", {
    defaultValue: "Syncs again with the new scope; existing messages are not added twice."
  });
  const scopeOption = (value, label, description) => (0, import_jsx_runtime.jsxs)("label", { className: cn("flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm transition-colors", scope === value ? "border-primary bg-primary/5" : "hover:bg-muted/40"), children: [(0, import_jsx_runtime.jsx)("input", { checked: scope === value, className: "mt-0.5 size-4 accent-primary", name: `mail-sync-scope-${account.id}`, onChange: () => setScope(value), type: "radio", value }), (0, import_jsx_runtime.jsxs)("span", { className: "min-w-0", children: [(0, import_jsx_runtime.jsx)("span", { className: "block font-medium", children: label }), (0, import_jsx_runtime.jsx)("span", { className: "mt-1 block text-xs text-muted-foreground", children: description })] })] });
  return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [(0, import_jsx_runtime.jsxs)(DialogHeader, { children: [(0, import_jsx_runtime.jsx)(DialogTitle, { children: t("settings.syncFolders.title", {
    defaultValue: "Confirm sync scope"
  }) }), (0, import_jsx_runtime.jsx)(DialogDescription, { children: choosing ? t("settings.syncFolders.descriptionFirst", {
    defaultValue: "The account is connected. Confirm the scope to start the first sync."
  }) : t("settings.syncFolders.description", {
    defaultValue: "Confirm the folders to sync. Automatic syncs will use the same scope."
  }) })] }), (0, import_jsx_runtime.jsxs)("div", { className: "mt-4 flex min-w-0 items-center gap-3 rounded-lg border bg-muted/20 px-3 py-2 text-sm", children: [(0, import_jsx_runtime.jsx)(Mail, { "aria-hidden": "true", className: "size-4 shrink-0 text-muted-foreground" }), (0, import_jsx_runtime.jsx)("span", { className: "min-w-0 truncate font-medium", children: account.address }), providerLabel ? (0, import_jsx_runtime.jsx)("span", { className: "ml-auto shrink-0 text-xs text-muted-foreground", children: providerLabel }) : null] }), (0, import_jsx_runtime.jsxs)("div", { className: "mt-4 space-y-3", children: [(0, import_jsx_runtime.jsxs)("fieldset", { className: "grid gap-2 sm:grid-cols-2", children: [(0, import_jsx_runtime.jsx)("legend", { className: "sr-only", children: t("settings.syncFolders.scope", { defaultValue: "Sync scope" }) }), scopeOption("all", t("settings.syncFolders.allFolders", {
    defaultValue: "Entire mailbox"
  }), t("settings.syncFolders.allFoldersHint", {
    defaultValue: "Syncs every folder, including folders created later."
  })), scopeOption("some", t("settings.syncFolders.someFolders", {
    defaultValue: "Selected folders"
  }), t("settings.syncFolders.someFoldersHint", {
    defaultValue: "Syncs only the checked folders; add new folders yourself."
  }))] }), !listed ? (0, import_jsx_runtime.jsxs)("p", { className: "rounded-lg border border-dashed bg-muted/20 p-4 text-sm text-muted-foreground", role: "status", children: [folders === void 0 ? t("settings.syncFolders.loading", {
    defaultValue: "Loading folders…"
  }) : listingFailed ? t("settings.syncFolders.listingFailed", {
    defaultValue: "The folder list could not be read from the mail server."
  }) : t("settings.syncFolders.waiting", {
    defaultValue: "Getting the folder list from the mail server…"
  }), folders !== void 0 && listingFailed ? (0, import_jsx_runtime.jsx)(Button, { className: "ml-3", disabled: retrying, onClick: retryListing, type: "button", variant: "outline", children: t("settings.syncFolders.retry", {
    defaultValue: "Try again"
  }) }) : null] }) : scope === "some" ? (0, import_jsx_runtime.jsxs)("div", { className: "rounded-lg border", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between gap-3 border-b px-3 py-2 text-xs text-muted-foreground", children: [(0, import_jsx_runtime.jsx)("span", { "aria-live": "polite", children: t("settings.syncFolders.selectedCount", {
    count: selection.length,
    total: folders.length,
    defaultValue: "{{count}} of {{total}} folders selected"
  }) }), (0, import_jsx_runtime.jsx)(Button, { className: "h-7 px-2 text-xs", onClick: () => setSelected(allSelected ? /* @__PURE__ */ new Set() : new Set(folders.map((folder) => folder.providerFolderId))), type: "button", variant: "ghost", children: allSelected ? t("settings.syncFolders.clearAll", {
    defaultValue: "Deselect all"
  }) : t("settings.syncFolders.selectAll", {
    defaultValue: "Select all"
  }) })] }), (0, import_jsx_runtime.jsx)("ul", { className: "max-h-64 space-y-1 overflow-y-auto p-2", children: folders.map((folder) => (0, import_jsx_runtime.jsx)("li", { children: (0, import_jsx_runtime.jsxs)("label", { className: "flex items-center gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-muted/40", children: [(0, import_jsx_runtime.jsx)(Checkbox, { checked: selected.has(folder.providerFolderId), onCheckedChange: (checked) => setSelected((current) => {
    const next = new Set(current);
    if (checked === true)
      next.add(folder.providerFolderId);
    else
      next.delete(folder.providerFolderId);
    return next;
  }) }), (0, import_jsx_runtime.jsx)("span", { className: "min-w-0 truncate", children: folder.name })] }) }, folder.providerFolderId)) })] }) : null, listed && empty ? (0, import_jsx_runtime.jsx)("p", { role: "alert", className: "text-sm text-destructive", children: t("settings.syncFolders.emptySelection", {
    defaultValue: "Select at least one folder."
  }) }) : null, listed && sentUnselected ? (0, import_jsx_runtime.jsx)("p", { className: "rounded-lg border border-amber-300/60 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300", children: t("settings.syncFolders.sentHint", {
    defaultValue: "Sent is not selected, so your own replies may be missing from conversations. Sending mail still works."
  }) }) : null, errorMessage, outcome ? (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-muted-foreground", children: outcome }) : null] }), (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [(0, import_jsx_runtime.jsx)(Button, { disabled: saving, onClick: onClose, type: "button", variant: "outline", children: t("settings.syncFolders.cancel", { defaultValue: "Cancel" }) }), (0, import_jsx_runtime.jsx)(Button, { disabled: !ready, onClick: submit, type: "button", children: saving ? t("settings.syncFolders.saving", { defaultValue: "Saving…" }) : t("settings.syncFolders.submit", {
    defaultValue: "Confirm and sync"
  }) })] })] });
}
function sameFolders(saved, selection) {
  const current = new Set(selection);
  return new Set(saved).size === current.size && saved.every((id) => current.has(id));
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/hooks/use-mail-table-page.js
var import_react2 = __toESM(require_react(), 1);
function useMailTablePage(rows) {
  const [requestedPage, setRequestedPage] = (0, import_react2.useState)(1);
  const [pageSize, setPageSize] = (0, import_react2.useState)(MAIL_PAGE_SIZE);
  const page = Math.min(requestedPage, Math.max(1, Math.ceil(rows.length / pageSize)));
  if (page !== requestedPage)
    setRequestedPage(page);
  return {
    rows: rows.slice((page - 1) * pageSize, page * pageSize),
    page,
    pageSize,
    total: rows.length,
    hasNext: page * pageSize < rows.length,
    onPageChange: setRequestedPage,
    onPageSizeChange: (size) => {
      setPageSize(size);
      setRequestedPage(1);
    }
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/pages/mail-accounts-page.js
function MailAccountsPage({ providerKeys, credentialDefaults, embedded = false } = {}) {
  const mail = useMailClient();
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const [providers, setProviders] = (0, import_react3.useState)([]);
  const [accounts, setAccounts] = (0, import_react3.useState)([]);
  const accountPage = useMailTablePage(accounts);
  const [loading, setLoading] = (0, import_react3.useState)(true);
  const [connectingProviderName, setConnectingProviderName] = (0, import_react3.useState)();
  const [syncing, setSyncing] = (0, import_react3.useState)();
  const [updatingAccountId, setUpdatingAccountId] = (0, import_react3.useState)();
  const [syncRuns, setSyncRuns] = (0, import_react3.useState)({});
  const syncRunsRef = (0, import_react3.useRef)({});
  const updateSyncRuns = (0, import_react3.useCallback)((update) => {
    syncRunsRef.current = update(syncRunsRef.current);
    setSyncRuns(syncRunsRef.current);
  }, []);
  const isFollowed = (run) => {
    var _a;
    return ((_a = syncRunsRef.current[run.accountId]) == null ? void 0 : _a.id) === run.id;
  };
  const [policy, setPolicy] = (0, import_react3.useState)(() => ({
    receivedAfter: mailSyncDateMonthsAgo(1)
  }));
  const [showConnector, setShowConnector] = (0, import_react3.useState)(false);
  const [showTemplates, setShowTemplates] = (0, import_react3.useState)(false);
  const [showLabels, setShowLabels] = (0, import_react3.useState)(false);
  const [showSignatures, setShowSignatures] = (0, import_react3.useState)(false);
  const [accountToRemove, setAccountToRemove] = (0, import_react3.useState)();
  const [folderAccount, setFolderAccount] = (0, import_react3.useState)();
  const [accountToDeactivate, setAccountToDeactivate] = (0, import_react3.useState)();
  const [removingAccountId, setRemovingAccountId] = (0, import_react3.useState)();
  const [error, setError] = (0, import_react3.useState)();
  const [authorizationNotice, setAuthorizationNotice] = (0, import_react3.useState)(readAuthorizationNotice);
  const refresh = (0, import_react3.useCallback)(() => {
    setLoading(true);
    setError(void 0);
    void Promise.all([mail.listProviders(), mail.listAccounts()]).then(([nextProviders, nextAccounts]) => {
      setProviders(nextProviders.filter((provider) => matchesProvider(provider, providerKeys)));
      setAccounts(nextAccounts.filter((account) => matchesProvider(account.provider, providerKeys)));
    }).catch((cause) => {
      setError(mailErrorMessage(cause, t("errors.requestFailed", {
        defaultValue: "Mail request failed."
      })));
    }).finally(() => setLoading(false));
  }, [mail, providerKeys, t]);
  (0, import_react3.useEffect)(() => {
    void Promise.resolve().then(refresh);
  }, [refresh]);
  const [offerFolderSelection, setOfferFolderSelection] = (0, import_react3.useState)(authorizationNotice === "success");
  (0, import_react3.useEffect)(() => {
    if (!offerFolderSelection || loading)
      return;
    const connectedId = readAuthorizedAccountId();
    const waiting = accounts.find((account) => {
      var _a;
      return account.id === connectedId && account.status === "active" && ((_a = account.syncFolderIds) == null ? void 0 : _a.length) === 0;
    });
    void Promise.resolve().then(() => {
      setOfferFolderSelection(false);
      if (waiting)
        setFolderAccount(waiting);
    });
  }, [accounts, loading, offerFolderSelection]);
  const syncRefresh = useRealtimeRefresh(MAIL_REALTIME_TOPIC, async (signal) => {
    const activeRuns = Object.values(syncRuns).filter((run) => run.status === "pending" || run.status === "running");
    if (activeRuns.length === 0)
      return void 0;
    await Promise.all(activeRuns.map((run) => mail.getSyncRun(run.id).then((nextRun) => {
      if (signal.aborted || !isFollowed(run))
        return;
      updateSyncRuns((current) => ({
        ...current,
        [nextRun.accountId]: nextRun
      }));
      if (nextRun.status !== "pending" && nextRun.status !== "running") {
        setSyncing((current) => current === nextRun.accountId ? void 0 : current);
      }
    }, (cause) => {
      if (signal.aborted || !isFollowed(run))
        return;
      setError(mailErrorMessage(cause, t("errors.requestFailed", {
        defaultValue: "Mail request failed."
      })));
      if (!(cause instanceof ApiClientError) || cause.status >= 500 || cause.status === 408 || cause.status === 429)
        throw cause;
      updateSyncRuns((current) => {
        const next = { ...current };
        delete next[run.accountId];
        return next;
      });
      setSyncing((current) => current === run.accountId ? void 0 : current);
    })));
  }, {
    enabled: Object.values(syncRuns).some((run) => run.status === "pending" || run.status === "running"),
    refreshIntervalMs: 6e4
  });
  const hasRemovingAccounts = accounts.some((account) => account.status === "removing");
  const removalRefresh = useRealtimeRefresh(MAIL_REALTIME_TOPIC, async (signal) => {
    const next = await mail.listAccounts();
    if (!signal.aborted)
      setAccounts(next.filter((account) => matchesProvider(account.provider, providerKeys)));
  }, { enabled: hasRemovingAccounts, refreshIntervalMs: 6e4 });
  const providerLabels = (0, import_react3.useMemo)(() => new Map(providers.map((provider) => [providerKey(provider), provider.label])), [providers]);
  const connect = (provider) => {
    setAuthorizationNotice(void 0);
    setConnectingProviderName(provider.name);
    setError(void 0);
    void mail.startAuthorization({
      type: provider.type,
      name: provider.name,
      initialSyncReceivedAfter: toSyncDate(policy.receivedAfter),
      // The folders are chosen once the account is connected and its folder list is known.
      syncFolderIds: []
    }).then((authorization) => {
      window.location.assign(authorization.authorizationUrl);
    }).catch((cause) => {
      setError(mailErrorMessage(cause, t("errors.authorizationFailed", {
        defaultValue: "Could not start mail authorization."
      })));
      setConnectingProviderName(void 0);
    });
  };
  const connectWithCredentials = (provider, credentials) => {
    setAuthorizationNotice(void 0);
    setConnectingProviderName(provider.name);
    setError(void 0);
    void mail.connectAccount({
      type: provider.type,
      name: provider.name,
      initialSyncReceivedAfter: toSyncDate(policy.receivedAfter),
      syncFolderIds: [],
      ...credentials
    }).then((account) => {
      setAuthorizationNotice("success");
      setConnectingProviderName(void 0);
      setShowConnector(false);
      setFolderAccount(account);
      refresh();
    }).catch((cause) => {
      setError(mailErrorMessage(cause, t("errors.authorizationFailed", {
        defaultValue: "Could not connect the mail account."
      })));
      setConnectingProviderName(void 0);
    });
  };
  const startSync = (account) => {
    setError(void 0);
    setFolderAccount(account);
  };
  const updateAccount = (account, change) => {
    setError(void 0);
    setUpdatingAccountId(account.id);
    void mail.updateAccount({ accountId: account.id, ...change }).then(() => {
      setAccountToDeactivate(void 0);
      refresh();
    }, (cause) => {
      setError(mailErrorMessage(cause, t("errors.requestFailed", {
        defaultValue: "Mail request failed."
      })));
    }).finally(() => setUpdatingAccountId(void 0));
  };
  const requestRemoveAccount = (account) => {
    setError(void 0);
    setAccountToRemove(account);
  };
  const confirmRemoveAccount = () => {
    const account = accountToRemove;
    if (!account)
      return;
    setRemovingAccountId(account.id);
    setError(void 0);
    void mail.removeAccount(account.id).then(() => {
      setRemovingAccountId(void 0);
      setAccountToRemove(void 0);
      setAccounts((current) => current.map((item) => item.id === account.id ? { ...item, status: "removing" } : item));
      updateSyncRuns((current) => {
        const next = { ...current };
        delete next[account.id];
        return next;
      });
      setSyncing((current) => current === account.id ? void 0 : current);
      refresh();
    }, (cause) => {
      setRemovingAccountId(void 0);
      setError(mailErrorMessage(cause, t("errors.requestFailed", { defaultValue: "Mail request failed." })));
    });
  };
  const reauthorizationAccounts = accounts.filter((account) => account.status === "reauthorizationRequired" || account.status === "revoked");
  return (0, import_jsx_runtime2.jsxs)(PageContainer, { className: cn("@container/accounts", embedded && "p-0 sm:p-0 md:p-0"), children: [(0, import_jsx_runtime2.jsx)(PageHeader, { actions: (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsxs)(Button, { onClick: () => {
    setShowConnector(true);
    setShowTemplates(false);
    setShowLabels(false);
    setShowSignatures(false);
  }, type: "button", variant: "default", children: [(0, import_jsx_runtime2.jsx)(Link2, { "aria-hidden": "true", className: "size-4" }), t("dev.associateAccount", {
    defaultValue: "Connect account"
  })] }), embedded ? null : (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsxs)(Button, { onClick: () => {
    setShowTemplates((current) => !current);
    setShowConnector(false);
    setShowLabels(false);
    setShowSignatures(false);
  }, type: "button", variant: showTemplates ? "default" : "outline", children: [(0, import_jsx_runtime2.jsx)(FileText, { "aria-hidden": "true", className: "size-4" }), t("dev.templateManagement", {
    defaultValue: showTemplates ? "Close templates" : "Templates"
  })] }), (0, import_jsx_runtime2.jsxs)(Button, { onClick: () => {
    setShowSignatures((current) => !current);
    setShowConnector(false);
    setShowTemplates(false);
    setShowLabels(false);
    setError(void 0);
  }, type: "button", variant: showSignatures ? "default" : "outline", children: [(0, import_jsx_runtime2.jsx)(PenLine, { "aria-hidden": "true", className: "size-4" }), t("dev.signatureManagement", { defaultValue: "Signatures" })] }), (0, import_jsx_runtime2.jsxs)(Button, { onClick: () => {
    setShowLabels((current) => !current);
    setShowConnector(false);
    setShowTemplates(false);
    setShowSignatures(false);
  }, type: "button", variant: showLabels ? "default" : "outline", children: [(0, import_jsx_runtime2.jsx)(Tag, { "aria-hidden": "true", className: "size-4" }), t("dev.labelManagement", { defaultValue: "Labels" })] })] }), (0, import_jsx_runtime2.jsxs)(Button, { disabled: loading, onClick: () => {
    refresh();
    syncRefresh.retry();
    removalRefresh.retry();
  }, variant: "outline", children: [(0, import_jsx_runtime2.jsx)(RefreshCw, { "aria-hidden": "true", className: `size-4 ${loading ? "animate-spin" : ""}` }), t("actions.refresh", { defaultValue: "Refresh" })] })] }), description: embedded ? void 0 : t("dev.accountsDescription", {
    defaultValue: "Connect and manage your mail accounts and choose when to start synchronizing messages."
  }), title: embedded ? null : t("nav.devAccounts", { defaultValue: "Mail accounts" }) }), reauthorizationAccounts.length > 0 ? (0, import_jsx_runtime2.jsxs)("div", { role: "alert", "data-slot": "mail-reauthorization-notice", className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive", children: [(0, import_jsx_runtime2.jsx)("span", { children: t("pages.accounts.reauthorizationNotice", {
    addresses: reauthorizationAccounts.map((account) => account.address).join(", "),
    defaultValue: "The authorization of {{addresses}} is no longer accepted: it does not synchronize or send until you connect it again with the same Provider."
  }) }), (0, import_jsx_runtime2.jsx)(Button, { onClick: () => {
    setShowConnector(true);
    setShowTemplates(false);
    setShowLabels(false);
    setShowSignatures(false);
  }, type: "button", variant: "outline", children: t("pages.accounts.reauthorize", {
    defaultValue: "Reconnect"
  }) })] }) : null, authorizationNotice ? (0, import_jsx_runtime2.jsx)("div", { role: authorizationNotice === "success" ? "status" : "alert", className: `rounded-xl border p-4 text-sm ${authorizationNotice === "success" ? "border-primary/30 bg-primary/10 text-primary" : "border-destructive/30 bg-destructive/5 text-destructive"}`, children: authorizationNotice === "success" ? t("settings.authorizationSuccess", {
    defaultValue: "Account connected. Choose the folders to sync to start importing messages. Initial synchronization may take some time; view progress in Sync logs."
  }) : t("settings.authorizationFailure", {
    defaultValue: "The mail account could not be connected. Try again."
  }) }) : null, error ? (0, import_jsx_runtime2.jsx)("div", { className: "rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive", children: error }) : null, (0, import_jsx_runtime2.jsxs)(Card, { className: "overflow-hidden rounded-2xl bg-background shadow-sm", children: [(0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-start justify-between gap-4 border-b bg-muted/20 px-6 py-5", children: [(0, import_jsx_runtime2.jsxs)("div", { children: [(0, import_jsx_runtime2.jsx)("h2", { className: "font-semibold", children: t("dev.connectedAccountsTitle", {
    defaultValue: "Connected accounts"
  }) }), (0, import_jsx_runtime2.jsx)("p", { className: "mt-1 max-w-2xl text-sm leading-6 text-muted-foreground", children: t("dev.connectedAccountsDescription", {
    defaultValue: "Manage mail accounts and their saved initial synchronization dates."
  }) })] }), (0, import_jsx_runtime2.jsx)("span", { className: "inline-flex h-7 min-w-7 items-center justify-center rounded-full border bg-background px-2 text-xs font-semibold", children: accounts.length })] }), loading ? (0, import_jsx_runtime2.jsx)("div", { className: "p-6", children: (0, import_jsx_runtime2.jsx)(LoadingState, { label: t("settings.loading", {
    defaultValue: "Loading mail configuration…"
  }) }) }) : accounts.length === 0 ? (0, import_jsx_runtime2.jsx)("div", { className: "p-6", children: (0, import_jsx_runtime2.jsx)(EmptyState, { description: t("dev.connectedAccountsEmptyDescription", {
    defaultValue: "Select Connect account to connect your first mailbox."
  }), title: t("settings.accounts.emptyTitle", {
    defaultValue: "No accounts connected"
  }) }) }) : (0, import_jsx_runtime2.jsx)("div", { className: "overflow-x-auto", children: (0, import_jsx_runtime2.jsxs)("table", { className: "min-w-[640px] w-full text-left text-sm", children: [(0, import_jsx_runtime2.jsx)("thead", { className: "bg-muted/20 text-xs text-muted-foreground", children: (0, import_jsx_runtime2.jsxs)("tr", { children: [(0, import_jsx_runtime2.jsx)("th", { className: "px-4 py-3 font-medium", children: t("dev.accountColumn", { defaultValue: "Account" }) }), (0, import_jsx_runtime2.jsx)("th", { className: "px-4 py-3 font-medium", children: t("dev.providerColumn", { defaultValue: "Provider" }) }), (0, import_jsx_runtime2.jsx)("th", { className: "px-4 py-3 font-medium", children: t("dev.statusColumn", { defaultValue: "Status" }) }), (0, import_jsx_runtime2.jsx)("th", { className: "px-4 py-3 font-medium", children: t("dev.initialSyncColumn", {
    defaultValue: "Initial sync start date"
  }) }), (0, import_jsx_runtime2.jsx)("th", { className: "px-4 py-3 text-right font-medium", children: t("dev.actionsColumn", { defaultValue: "Actions" }) })] }) }), (0, import_jsx_runtime2.jsx)("tbody", { className: "divide-y", children: accountPage.rows.map((account) => {
    const run = syncRuns[account.id];
    return (0, import_jsx_runtime2.jsxs)(import_react3.Fragment, { children: [(0, import_jsx_runtime2.jsx)(ConnectedAccountRow, { account, chooseFoldersLabel: t("settings.syncFolders.pending", {
      defaultValue: "Choose folders to start syncing"
    }), onChooseFolders: (account2) => {
      setError(void 0);
      setFolderAccount(account2);
    }, onSync: startSync, onRemove: requestRemoveAccount, onToggleStatus: (account2) => {
      if (account2.status === "suspended") {
        updateAccount(account2, { status: "active" });
      } else {
        setError(void 0);
        setAccountToDeactivate(account2);
      }
    }, providerLabel: providerLabels.get(providerKey(account.provider)) ?? account.provider.name, statusLabel: account.removalFailed ? t("settings.accounts.removalFailed", {
      defaultValue: "Removal failed; retrying automatically"
    }) : t(`status.account.${account.status}`, {
      defaultValue: account.status
    }), syncLabel: t("settings.accounts.sync", {
      defaultValue: "Sync"
    }), removeLabel: removingAccountId === account.id || account.status === "removing" ? t("settings.accounts.removing", {
      defaultValue: "Removing…"
    }) : t("settings.accounts.remove", {
      defaultValue: "Remove account"
    }), toggleStatusLabel: account.status === "suspended" ? t("settings.accounts.activate", {
      defaultValue: "Activate"
    }) : t("settings.accounts.deactivate", {
      defaultValue: "Deactivate"
    }), removing: removingAccountId === account.id || account.status === "removing", updating: updatingAccountId === account.id, syncing: syncing === account.id || run !== void 0 && (run.status === "pending" || run.status === "running") }), run ? (0, import_jsx_runtime2.jsx)("tr", { children: (0, import_jsx_runtime2.jsx)("td", { className: "px-6 py-3", colSpan: 5, children: (0, import_jsx_runtime2.jsx)(SyncProgress, { run }) }) }) : null] }, account.id);
  }) })] }) }), (0, import_jsx_runtime2.jsx)(MailPagination, { ...accountPage, disabled: loading || Boolean(removingAccountId) || Boolean(updatingAccountId) })] }), (0, import_jsx_runtime2.jsx)(Sheet, { open: showConnector, onOpenChange: setShowConnector, children: (0, import_jsx_runtime2.jsxs)(SheetContent, { className: "overflow-y-auto data-[side=right]:w-full data-[side=right]:sm:max-w-2xl", closeLabel: t("dev.closePanel", { defaultValue: "Close" }), side: "right", children: [(0, import_jsx_runtime2.jsxs)(SheetHeader, { className: "shrink-0 border-b bg-muted/20 pr-14", children: [(0, import_jsx_runtime2.jsx)(SheetTitle, { children: t("settings.providers.title", {
    defaultValue: "Add mail account"
  }) }), (0, import_jsx_runtime2.jsx)(SheetDescription, { children: t("settings.providers.description", {
    defaultValue: "Choose an account type, then authorize it or enter its mailbox credentials. After connecting, choose the folders to sync; messages are imported from the initial sync date. Initial sync may take some time, depending on the number of messages and network conditions. Check progress in Sync logs."
  }) })] }), (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-6 px-4 pb-6", children: [error ? (0, import_jsx_runtime2.jsx)("div", { role: "alert", className: "rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive", children: error }) : null, (0, import_jsx_runtime2.jsxs)("section", { className: "space-y-4 pt-2", children: [(0, import_jsx_runtime2.jsxs)("div", { children: [(0, import_jsx_runtime2.jsx)("h2", { className: "font-semibold", children: t("settings.initialSync.title", {
    defaultValue: "Initial sync date"
  }) }), (0, import_jsx_runtime2.jsx)("p", { className: "mt-1 text-sm leading-6 text-muted-foreground", children: t("settings.initialSync.description", {
    defaultValue: "Choose the initial sync start date for new accounts. Each account’s saved date is shown in the account list."
  }) })] }), (0, import_jsx_runtime2.jsx)(MailSyncPolicyFields, { labels: {
    receivedAfter: t("settings.initialSync.receivedAfter", {
      defaultValue: "Import messages received after"
    })
  }, onChange: setPolicy, value: policy })] }), (0, import_jsx_runtime2.jsx)("section", { className: "space-y-4 border-t pt-6", children: loading ? (0, import_jsx_runtime2.jsx)(LoadingState, { label: t("settings.loading", {
    defaultValue: "Loading mail configuration…"
  }) }) : providers.length === 0 ? (0, import_jsx_runtime2.jsx)(EmptyState, { description: t("settings.providers.emptyDescription", {
    defaultValue: "Ask an administrator to configure a Gmail, Microsoft, or IMAP/SMTP provider."
  }), title: t("settings.providers.emptyTitle", {
    defaultValue: "No mail providers configured"
  }) }) : (0, import_jsx_runtime2.jsx)(MailAccountConnector, { credentialDefaults, connectedAccountCount: (provider) => accounts.filter((account) => account.provider.type === provider.type && account.provider.name === provider.name).length, connectingProviderName, labels: {
    accountType: t("settings.providers.accountType", {
      defaultValue: "Mail account type"
    }),
    chooseAccountType: t("settings.providers.chooseAccountType", { defaultValue: "Select an account type" }),
    connect: t("settings.providers.connect", {
      defaultValue: "Connect account"
    }),
    connecting: t("settings.providers.connecting", {
      defaultValue: "Connecting…"
    }),
    connectedAccounts: (count) => t("settings.providers.connected", {
      count,
      defaultValue: "{{count}} connected"
    }),
    capability: (capability) => t(`capabilities.${capability}`, {
      defaultValue: capability
    }),
    configurationRequired: t("settings.providers.configurationRequired", {
      defaultValue: "Ask an administrator to configure this mail provider first"
    }),
    emailAddress: t("settings.providers.emailAddress", {
      defaultValue: "Email address"
    }),
    username: t("settings.providers.username", {
      defaultValue: "Username (optional)"
    }),
    usernameDescription: t("settings.providers.usernameDescription", {
      defaultValue: "Usually your email address. Leave blank to use the email address you entered."
    }),
    password: t("settings.providers.password", {
      defaultValue: "Password"
    }),
    displayName: t("settings.providers.displayName", {
      defaultValue: "Sender name (optional)"
    })
  }, onConnect: connect, onConnectCredentials: connectWithCredentials, onConnected: () => {
    setShowConnector(false);
    refresh();
  }, receivedAfter: toSyncDate(policy.receivedAfter), providers }) })] })] }) }), (0, import_jsx_runtime2.jsx)(Sheet, { open: showLabels, onOpenChange: setShowLabels, children: (0, import_jsx_runtime2.jsxs)(SheetContent, { className: "overflow-hidden data-[side=right]:w-full data-[side=right]:sm:max-w-4xl", closeLabel: t("dev.closePanel", { defaultValue: "Close" }), side: "right", children: [(0, import_jsx_runtime2.jsxs)(SheetHeader, { className: "shrink-0 border-b bg-muted/20 pr-14", children: [(0, import_jsx_runtime2.jsx)(SheetTitle, { children: t("dev.labelManagementTitle", {
    defaultValue: "Label management"
  }) }), (0, import_jsx_runtime2.jsx)(SheetDescription, { children: t("dev.labelManagementDescription", {
    defaultValue: "Create and review labels stored in NocoBase."
  }) })] }), (0, import_jsx_runtime2.jsx)("div", { className: "min-h-0 min-w-0 flex-1 overflow-y-auto p-4 pb-6 lg:overflow-hidden", children: (0, import_jsx_runtime2.jsx)(MailLabelManager, {}) })] }) }), (0, import_jsx_runtime2.jsx)(Sheet, { open: showTemplates, onOpenChange: setShowTemplates, children: (0, import_jsx_runtime2.jsxs)(SheetContent, { className: "overflow-hidden data-[side=right]:w-full data-[side=right]:sm:max-w-4xl", closeLabel: t("dev.closePanel", { defaultValue: "Close" }), side: "right", children: [(0, import_jsx_runtime2.jsxs)(SheetHeader, { className: "shrink-0 border-b bg-muted/20 pr-14", children: [(0, import_jsx_runtime2.jsx)(SheetTitle, { children: t("dev.templateManagementTitle", {
    defaultValue: "Template management"
  }) }), (0, import_jsx_runtime2.jsx)(SheetDescription, { children: t("dev.templateManagementDescription", {
    defaultValue: "Create reusable subjects and message bodies without leaving the account workspace."
  }) })] }), (0, import_jsx_runtime2.jsx)("div", { className: "min-h-0 min-w-0 flex-1 overflow-y-auto p-4 pb-6 lg:overflow-hidden", children: (0, import_jsx_runtime2.jsx)(MailTemplateManager, {}) })] }) }), (0, import_jsx_runtime2.jsx)(Sheet, { open: showSignatures, onOpenChange: (open) => {
    setShowSignatures(open);
    if (!open)
      setError(void 0);
  }, children: (0, import_jsx_runtime2.jsxs)(SheetContent, { className: "overflow-hidden data-[side=right]:w-full data-[side=right]:sm:max-w-4xl", closeLabel: t("dev.closePanel", { defaultValue: "Close" }), side: "right", children: [(0, import_jsx_runtime2.jsxs)(SheetHeader, { className: "shrink-0 border-b bg-muted/20 pr-14", children: [(0, import_jsx_runtime2.jsx)(SheetTitle, { children: t("dev.signatureManagementTitle", {
    defaultValue: "Signature management"
  }) }), (0, import_jsx_runtime2.jsx)(SheetDescription, { children: t("dev.signatureManagementDescription", {
    defaultValue: "Manage signatures for each connected account."
  }) })] }), (0, import_jsx_runtime2.jsxs)("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto p-4 pb-6 lg:overflow-hidden", children: [error ? (0, import_jsx_runtime2.jsx)("div", { className: "mb-4 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive", children: error }) : null, accounts.length === 0 ? (0, import_jsx_runtime2.jsx)(EmptyState, { description: t("dev.connectedAccountsEmptyDescription", {
    defaultValue: "Select Connect account to connect your first mailbox."
  }), title: t("settings.accounts.emptyTitle", {
    defaultValue: "No accounts connected"
  }) }) : (0, import_jsx_runtime2.jsx)(MailSignatureManager, { accounts, onError: setError })] })] }) }), (0, import_jsx_runtime2.jsx)(MailSyncFoldersDialog, { account: folderAccount, defaultReceivedAfter: toSyncDate(policy.receivedAfter), providerLabel: folderAccount ? providerLabels.get(providerKey(folderAccount.provider)) ?? folderAccount.provider.name : void 0, onClose: () => setFolderAccount(void 0), onSaved: ({ account, scopeSaved, run }) => {
    setFolderAccount(void 0);
    setAuthorizationNotice(void 0);
    if (run) {
      setSyncing(run.status === "pending" || run.status === "running" ? account.id : (current) => current === account.id ? void 0 : current);
      updateSyncRuns((current) => ({ ...current, [account.id]: run }));
    }
    if (!scopeSaved)
      return;
    setAccounts((current) => current.map((item) => item.id === account.id ? account : item));
    refresh();
  } }), (0, import_jsx_runtime2.jsx)(Dialog, { open: accountToDeactivate !== void 0, onOpenChange: (open) => {
    if (!open && updatingAccountId === void 0) {
      setAccountToDeactivate(void 0);
      setError(void 0);
    }
  }, children: (0, import_jsx_runtime2.jsxs)(DialogContent, { closeLabel: t("dev.closePanel", { defaultValue: "Close" }), children: [(0, import_jsx_runtime2.jsxs)(DialogHeader, { children: [(0, import_jsx_runtime2.jsx)(DialogTitle, { children: t("settings.accounts.deactivateTitle", {
    defaultValue: "Deactivate mail account?"
  }) }), (0, import_jsx_runtime2.jsx)(DialogDescription, { children: t("settings.accounts.deactivateDescription", {
    defaultValue: "This account will stop synchronizing and sending mail and will be hidden from the Mail center. Synchronized mail will remain available in Mail management. You can activate the account again later."
  }) })] }), (0, import_jsx_runtime2.jsx)("p", { className: "mt-5 text-sm font-medium", children: accountToDeactivate == null ? void 0 : accountToDeactivate.address }), error ? (0, import_jsx_runtime2.jsx)("p", { role: "alert", className: "mt-4 text-sm text-destructive", children: error }) : null, (0, import_jsx_runtime2.jsxs)(DialogFooter, { children: [(0, import_jsx_runtime2.jsx)(Button, { disabled: updatingAccountId !== void 0, onClick: () => {
    setAccountToDeactivate(void 0);
    setError(void 0);
  }, type: "button", variant: "outline", children: t("settings.accounts.deactivateCancel", {
    defaultValue: "Cancel"
  }) }), (0, import_jsx_runtime2.jsx)(Button, { disabled: updatingAccountId !== void 0, onClick: () => {
    if (accountToDeactivate && updatingAccountId === void 0) {
      updateAccount(accountToDeactivate, { status: "suspended" });
    }
  }, type: "button", children: updatingAccountId !== void 0 ? t("settings.accounts.deactivating", {
    defaultValue: "Deactivating…"
  }) : t("settings.accounts.deactivateConfirm", {
    defaultValue: "Deactivate account"
  }) })] })] }) }), (0, import_jsx_runtime2.jsx)(Dialog, { open: accountToRemove !== void 0, onOpenChange: (open) => {
    if (!open) {
      setAccountToRemove(void 0);
      setError(void 0);
    }
  }, children: (0, import_jsx_runtime2.jsxs)(DialogContent, { closeLabel: t("dev.closePanel", { defaultValue: "Close" }), children: [(0, import_jsx_runtime2.jsxs)(DialogHeader, { children: [(0, import_jsx_runtime2.jsx)(DialogTitle, { children: t("settings.accounts.removeTitle", {
    defaultValue: "Remove mail account?"
  }) }), (0, import_jsx_runtime2.jsx)(DialogDescription, { children: t("settings.accounts.removeDescription", {
    defaultValue: "This will delete synchronized mail, folders, signatures, sync records, and authorization data stored in this app. It will not delete mail from your provider."
  }) })] }), accountToRemove ? (0, import_jsx_runtime2.jsxs)("div", { className: "mt-5 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm", children: [(0, import_jsx_runtime2.jsx)("p", { className: "font-medium", children: accountToRemove.address }), (0, import_jsx_runtime2.jsx)("p", { className: "mt-1 text-muted-foreground", children: t("settings.accounts.removeLocalDataNotice", {
    defaultValue: "Only this application’s local account data will be removed."
  }) })] }) : null, error ? (0, import_jsx_runtime2.jsx)("p", { className: "mt-4 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive", children: error }) : null, (0, import_jsx_runtime2.jsxs)(DialogFooter, { children: [(0, import_jsx_runtime2.jsx)(Button, { disabled: removingAccountId !== void 0, onClick: () => setAccountToRemove(void 0), type: "button", variant: "outline", children: t("settings.accounts.removeCancel", {
    defaultValue: "Cancel"
  }) }), (0, import_jsx_runtime2.jsx)(Button, { disabled: removingAccountId !== void 0, onClick: confirmRemoveAccount, type: "button", variant: "destructive", children: removingAccountId !== void 0 ? t("settings.accounts.removing", {
    defaultValue: "Removing…"
  }) : t("settings.accounts.removeConfirm", {
    defaultValue: "Remove account"
  }) })] })] }) })] });
}
function ConnectedAccountRow({ account, chooseFoldersLabel, onChooseFolders, onSync, onRemove, onToggleStatus, providerLabel, statusLabel, syncLabel, syncing, removeLabel, removing, updating, toggleStatusLabel }) {
  var _a, _b;
  return (0, import_jsx_runtime2.jsxs)("tr", { className: "transition-colors hover:bg-muted/20", children: [(0, import_jsx_runtime2.jsx)("td", { className: "px-4 py-4", children: (0, import_jsx_runtime2.jsxs)("div", { className: "flex min-w-0 items-center gap-3", children: [(0, import_jsx_runtime2.jsx)("span", { className: "grid size-10 shrink-0 place-items-center rounded-xl border bg-muted/30 text-muted-foreground", children: (0, import_jsx_runtime2.jsx)(Mail, { "aria-hidden": "true", className: "size-5" }) }), (0, import_jsx_runtime2.jsxs)("div", { className: "min-w-0", children: [(0, import_jsx_runtime2.jsx)("p", { className: "truncate font-semibold", children: account.address }), account.displayName ? (0, import_jsx_runtime2.jsx)("p", { className: "truncate text-xs text-muted-foreground", children: account.displayName }) : null, ((_a = account.syncFolderIds) == null ? void 0 : _a.length) === 0 && account.status === "active" ? (0, import_jsx_runtime2.jsx)("button", { className: "mt-1 text-left text-xs font-medium text-amber-700 underline-offset-2 hover:underline dark:text-amber-400", onClick: () => onChooseFolders(account), type: "button", children: chooseFoldersLabel }) : null] })] }) }), (0, import_jsx_runtime2.jsx)("td", { className: "px-4 py-4", children: (0, import_jsx_runtime2.jsxs)("div", { className: "min-w-0", children: [(0, import_jsx_runtime2.jsx)("p", { className: "font-medium", children: providerLabel }), (0, import_jsx_runtime2.jsx)("p", { className: "mt-1 font-mono text-xs text-muted-foreground", children: account.provider.type })] }) }), (0, import_jsx_runtime2.jsx)("td", { className: "px-4 py-4", children: (0, import_jsx_runtime2.jsx)(MailStatusBadge, { label: statusLabel, tone: accountStatusTone(account.status) }) }), (0, import_jsx_runtime2.jsx)("td", { className: "px-4 py-4", children: account.initialSyncReceivedAfter ? (0, import_jsx_runtime2.jsx)("time", { dateTime: account.initialSyncReceivedAfter, children: account.initialSyncReceivedAfter.slice(0, 10) }) : (0, import_jsx_runtime2.jsx)("span", { className: "text-muted-foreground", children: "—" }) }), (0, import_jsx_runtime2.jsx)("td", { className: "px-4 py-4", children: (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap justify-end gap-2", children: [(0, import_jsx_runtime2.jsx)(
    Button,
    {
      // The scope dialog stays available during a run: an unchanged scope follows the active run, a changed one
      // replaces it.
      disabled: account.status !== "active",
      onClick: () => onSync(account),
      type: "button",
      variant: ((_b = account.syncFolderIds) == null ? void 0 : _b.length) === 0 ? "default" : "outline",
      children: syncLabel
    }
  ), (0, import_jsx_runtime2.jsx)(Button, { disabled: syncing || removing || updating, onClick: () => onToggleStatus(account), type: "button", variant: "outline", children: toggleStatusLabel }), (0, import_jsx_runtime2.jsx)(Button, { disabled: syncing || removing || updating, onClick: () => onRemove(account), type: "button", variant: "destructive", children: removeLabel })] }) })] });
}
function SyncProgress({ run }) {
  const { t } = useTranslation();
  return (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center gap-2 rounded-lg border bg-muted/20 px-4 py-3 text-sm", children: [(0, import_jsx_runtime2.jsx)(MailStatusBadge, { label: t(`status.sync.${run.status}`, { defaultValue: run.status }), tone: syncStatusTone(run.status) }), (0, import_jsx_runtime2.jsx)("span", { children: t("settings.accounts.syncProgress", {
    defaultValue: "{{messages}} messages in {{pages}} batches",
    messages: run.processedMessages,
    pages: run.processedPages
  }) }), (0, import_jsx_runtime2.jsxs)("span", { className: "text-muted-foreground", children: ["· ", t(`status.syncPhase.${run.phase}`, { defaultValue: run.phase })] })] });
}
function accountStatusTone(status) {
  if (status === "active")
    return "success";
  if (status === "connecting")
    return "info";
  if (status === "reauthorizationRequired")
    return "warning";
  return "danger";
}
function syncStatusTone(status) {
  if (status === "completed")
    return "success";
  if (status === "failed" || status === "cancelled")
    return "danger";
  return "info";
}
function LoadingState({ label }) {
  return (0, import_jsx_runtime2.jsx)("div", { className: "rounded-xl border border-dashed bg-muted/20 p-8 text-center text-sm text-muted-foreground", children: label });
}
function EmptyState({ title, description }) {
  return (0, import_jsx_runtime2.jsxs)("div", { className: "rounded-xl border border-dashed bg-muted/20 p-8 text-center", children: [(0, import_jsx_runtime2.jsx)("p", { className: "font-medium", children: title }), (0, import_jsx_runtime2.jsx)("p", { className: "mt-1 text-sm text-muted-foreground", children: description })] });
}
function providerKey(provider) {
  return `${provider.type}:${provider.name}`;
}
function matchesProvider(provider, providerKeys) {
  return providerKeys === void 0 || providerKeys.includes(providerKey(provider));
}
function readAuthorizationNotice() {
  const value = new URL(window.location.href).searchParams.get("mailAuthorization");
  return value === "success" || value === "failure" ? value : void 0;
}
function readAuthorizedAccountId() {
  return new URL(window.location.href).searchParams.get("mailAccountId") ?? void 0;
}
function toSyncDate(value) {
  return (/* @__PURE__ */ new Date(`${value ?? mailSyncDateMonthsAgo(1)}T00:00:00Z`)).toISOString();
}

export {
  MailAccountsPage
};
//# sourceMappingURL=chunk-MB5TNORF.js.map
