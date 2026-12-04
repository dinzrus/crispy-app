import {
  Input
} from "./chunk-2BD7M7UY.js";
import {
  Button
} from "./chunk-CVDRQ7NQ.js";
import {
  cva
} from "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  ChevronDown
} from "./chunk-LTCDQ2QN.js";
import {
  ApiClientError,
  useService
} from "./chunk-6C2YBHAY.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  createServiceToken
} from "./chunk-2TJ5XQQR.js";
import {
  __publicField,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/runtime.js
var mailClientToken = createServiceToken("@nocobase/app-plugin-mail/client");
function useMailClient() {
  return useService(mailClientToken);
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/page-container.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function PageContainer({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)("section", { className: cn("w-full space-y-6 p-4 sm:p-6 md:p-8", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/page-header.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function PageHeader({ actions, description, title }) {
  return (0, import_jsx_runtime2.jsxs)("header", { className: "flex shrink-0 flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between", children: [title || description ? (0, import_jsx_runtime2.jsxs)("div", { className: "min-w-0", children: [title ? (0, import_jsx_runtime2.jsx)("h1", { className: "font-heading text-2xl font-semibold tracking-[-0.035em]", children: title }) : null, description ? (0, import_jsx_runtime2.jsx)("p", { className: "mt-2 max-w-2xl text-sm leading-6 text-muted-foreground", children: description }) : null] }) : (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": "true" }), actions ? (0, import_jsx_runtime2.jsx)("div", { className: "flex min-w-0 max-w-full shrink-0 flex-wrap items-center gap-2", children: actions }) : null] });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/mail-client.js
var MailClient = class {
  constructor(client) {
    __publicField(this, "client");
    this.client = client;
  }
  listProviders() {
    return this.client.request({
      path: "mail/providers"
    }).then((response) => response.data);
  }
  listAccounts() {
    return this.client.request({
      path: "mail/accounts"
    }).then((response) => response.data);
  }
  /** Update an account; a changed folder selection answers the initial run it scheduled as `syncRun`. */
  updateAccount(input) {
    const { accountId, ...json } = input;
    return this.client.request({
      path: `mail/accounts/${encodeURIComponent(accountId)}`,
      method: "PATCH",
      json
    }).then((response) => response.data);
  }
  /** Count the local messages saving this folder selection with {@link updateAccount} would delete. */
  previewSyncFolders(accountId, syncFolderIds) {
    return this.post(`mail/accounts/${encodeURIComponent(accountId)}/previewSyncFolders`, { syncFolderIds });
  }
  /**
   * Start removing an account. The server answers 202 with the account in its `removing` state, or with no body when
   * the removal already finished.
   */
  removeAccount(accountId) {
    return this.client.request({
      path: `mail/accounts/${encodeURIComponent(accountId)}`,
      method: "DELETE"
    }).then((response) => response == null ? void 0 : response.data);
  }
  /** Every member's accounts for the Mail settings page (`settings:mail.admin/read`). */
  listManagedAccounts(request = {}) {
    var _a;
    return this.client.request({
      path: "mail/settings/accounts",
      query: {
        status: ((_a = request.statuses) == null ? void 0 : _a.length) ? request.statuses.join(",") : void 0,
        provider: request.provider,
        userId: request.userId,
        q: request.q
      }
    }).then((response) => response.data);
  }
  /** Every member's accounts for Team mail's filters (`mail:mail.management/view`). */
  listManagementAccounts() {
    return this.client.request({
      path: "mail/management/accounts"
    }).then((response) => response.data);
  }
  /** Providers, account totals and the runtime configuration for the Mail settings page. */
  getSettingsOverview() {
    return this.client.request({
      path: "mail/settings/overview"
    }).then((response) => response.data);
  }
  listManagedFolders(accountId) {
    return this.client.request({
      path: `mail/management/accounts/${encodeURIComponent(accountId)}/folders`
    }).then((response) => response.data);
  }
  /** Every member's sync runs, for administrators, paged by `pageToken`. */
  listManagedSyncRunsPage(request = {}) {
    return this.client.request({
      path: "mail/settings/syncRuns",
      query: managedLogsQuery(request)
    }).then(toCursorPage);
  }
  /** Every member's submissions, for administrators, without their content. */
  listManagedSubmissionsPage(request = {}) {
    return this.client.request({
      path: "mail/settings/submissions",
      query: managedLogsQuery(request)
    }).then(toCursorPage);
  }
  /** Retry any member's run; needs `settings:mail.admin/manage`. */
  retryManagedSyncRun(syncRunId) {
    return this.post(`mail/settings/syncRuns/${encodeURIComponent(syncRunId)}/retry`, {});
  }
  /** Cancel any member's run; needs `settings:mail.admin/manage`. */
  cancelManagedSyncRun(syncRunId) {
    return this.post(`mail/settings/syncRuns/${encodeURIComponent(syncRunId)}/cancel`, {});
  }
  /** Retry any member's submission; needs `settings:mail.admin/manage`. */
  retryManagedSubmission(submissionId) {
    return this.post(`mail/settings/submissions/${encodeURIComponent(submissionId)}/retry`, {});
  }
  /** Cancel any member's submission; needs `settings:mail.admin/manage`. */
  cancelManagedSubmission(submissionId) {
    return this.post(`mail/settings/submissions/${encodeURIComponent(submissionId)}/cancel`, {});
  }
  getUnreadCount() {
    return this.client.request({ path: "mail/messages/countUnread" }).then((response) => response.data);
  }
  startAuthorization(input) {
    return this.post("mail/authorizations", input);
  }
  connectAccount(input) {
    const { type, name, ...json } = input;
    return this.post("mail/accounts/connect", {
      type,
      name,
      ...json
    });
  }
  listIdentities(accountId) {
    return this.client.request({
      path: `mail/accounts/${encodeURIComponent(accountId)}/identities`
    }).then((response) => response.data);
  }
  updateIdentity(input) {
    const { accountId, identityId, ...json } = input;
    return this.client.request({
      path: `mail/accounts/${encodeURIComponent(accountId)}/identities/${encodeURIComponent(identityId)}`,
      method: "PATCH",
      json
    }).then((response) => response.data);
  }
  listSignatures(accountId) {
    return this.client.request({
      path: `mail/accounts/${encodeURIComponent(accountId)}/signatures`
    }).then((response) => response.data);
  }
  saveSignature(input) {
    const { id, accountId, ...json } = input;
    return this.client.request({
      path: `mail/accounts/${encodeURIComponent(accountId)}/signatures${id ? `/${encodeURIComponent(id)}` : ""}`,
      method: id ? "PATCH" : "POST",
      json
    }).then((response) => response.data);
  }
  deleteSignature(accountId, signatureId) {
    return this.client.request({
      path: `mail/accounts/${encodeURIComponent(accountId)}/signatures/${encodeURIComponent(signatureId)}`,
      method: "DELETE"
    });
  }
  /**
   * The account's synchronized folders. `includeUnsynced` also lists the folders it does not synchronize, each with
   * `synced`, for choosing the synchronized folders.
   */
  listFolders(accountId, options = {}) {
    return this.client.request({
      path: `mail/accounts/${encodeURIComponent(accountId)}/folders`,
      ...options.includeUnsynced ? { query: { includeUnsynced: "true" } } : {}
    }).then((response) => response.data);
  }
  /**
   * Every folder of the account for choosing its synchronized folders, each with `synced`. `complete` is false until a
   * synchronization run has read the whole folder list; a selection waits for it. `failed` means that listing stopped
   * and has to be started again with {@link startSync}. `initialSyncCompleted` tells whether a sync that keeps the
   * selection runs incrementally.
   */
  listFolderChoices(accountId) {
    return this.client.request({
      path: `mail/accounts/${encodeURIComponent(accountId)}/folders`,
      query: { includeUnsynced: "true" }
    }).then((response) => {
      var _a, _b, _c;
      return {
        folders: response.data,
        complete: ((_a = response.meta) == null ? void 0 : _a.complete) !== false,
        failed: ((_b = response.meta) == null ? void 0 : _b.failed) === true,
        initialSyncCompleted: ((_c = response.meta) == null ? void 0 : _c.initialSyncCompleted) === true
      };
    });
  }
  listLabels() {
    return this.client.request({
      path: "mail/labels"
    }).then((response) => response.data);
  }
  createLabel(name, color) {
    return this.post("mail/labels", { name, color });
  }
  updateLabel(input) {
    const { id, ...json } = input;
    return this.client.request({
      path: `mail/labels/${encodeURIComponent(id)}`,
      method: "PATCH",
      json
    }).then((response) => response.data);
  }
  deleteLabel(labelId) {
    return this.client.request({
      path: `mail/labels/${encodeURIComponent(labelId)}`,
      method: "DELETE"
    });
  }
  startSync(input) {
    const { accountId, ...body } = input;
    return this.post(`mail/accounts/${encodeURIComponent(accountId)}/sync`, body);
  }
  getSyncRun(syncRunId) {
    return this.client.request({
      path: `mail/syncRuns/${encodeURIComponent(syncRunId)}`
    }).then((response) => response.data);
  }
  listSyncRunsPage(request = {}) {
    return this.client.request({
      path: "mail/syncRuns",
      query: { page: request.page, pageSize: request.pageSize }
    }).then(toOffsetPage);
  }
  listSubmissionsPage(request = {}) {
    return this.client.request({
      path: "mail/submissions",
      query: {
        bulkOnly: request.bulkOnly,
        groupByBatch: request.groupByBatch,
        page: request.page,
        pageSize: request.pageSize
      }
    }).then(toOffsetPage);
  }
  retrySyncRun(syncRunId) {
    return this.post(`mail/syncRuns/${encodeURIComponent(syncRunId)}/retry`, {});
  }
  cancelSyncRun(syncRunId) {
    return this.post(`mail/syncRuns/${encodeURIComponent(syncRunId)}/cancel`, {});
  }
  retrySubmission(submissionId) {
    return this.post(`mail/submissions/${encodeURIComponent(submissionId)}/retry`, {});
  }
  cancelSubmission(submissionId) {
    return this.post(`mail/submissions/${encodeURIComponent(submissionId)}/cancel`, {});
  }
  listMessages(input = {}) {
    return this.client.request({
      path: "mail/messages",
      query: { ...input }
    }).then(toCursorPage);
  }
  listManagedMessages(input = {}) {
    return this.client.request({
      path: "mail/management/messages",
      query: { ...input }
    }).then(toOffsetPage);
  }
  manageMessages(input) {
    return this.post("mail/management/messages/batchApply", input);
  }
  getManagedMessage(accountId, messageId) {
    return this.client.request({
      path: `mail/management/accounts/${encodeURIComponent(accountId)}/messages/${encodeURIComponent(messageId)}`
    }).then((response) => response.data);
  }
  downloadManagedAttachment(accountId, messageId, attachmentId) {
    return this.client.stream({
      path: `mail/management/accounts/${encodeURIComponent(accountId)}/messages/${encodeURIComponent(messageId)}/attachments/${encodeURIComponent(attachmentId)}`
    });
  }
  retryMessageContent(accountId, messageId) {
    return this.post(`mail/accounts/${encodeURIComponent(accountId)}/messages/${encodeURIComponent(messageId)}/retryContent`, {});
  }
  getMessage(accountId, messageId) {
    return this.client.request({
      path: `mail/accounts/${encodeURIComponent(accountId)}/messages/${encodeURIComponent(messageId)}`
    }).then((response) => response.data);
  }
  downloadOriginalMessage(accountId, messageId, signal) {
    return this.client.stream({
      path: `mail/accounts/${encodeURIComponent(accountId)}/messages/${encodeURIComponent(messageId)}/original`,
      signal
    });
  }
  downloadAttachment(accountId, messageId, attachmentId) {
    return this.client.stream({
      path: `mail/accounts/${encodeURIComponent(accountId)}/messages/${encodeURIComponent(messageId)}/attachments/${encodeURIComponent(attachmentId)}`
    });
  }
  listConversationMessages(accountId, conversationId, input = {}) {
    return this.client.request({
      path: `mail/accounts/${encodeURIComponent(accountId)}/conversations/${encodeURIComponent(conversationId)}/messages`,
      query: { ...input }
    }).then(toCursorPage);
  }
  sendMessage(input) {
    return this.post("mail/messages/send", input);
  }
  sendBulk(input) {
    return this.post("mail/messages/sendBulk", input);
  }
  uploadAttachment(file) {
    const body = new FormData();
    body.append("file", file);
    return this.client.request({
      path: "mail/attachments",
      method: "POST",
      body
    }).then((response) => response.data);
  }
  listTemplates() {
    return this.client.request({
      path: "mail/templates"
    }).then((response) => response.data);
  }
  saveTemplate(input) {
    const { id, ...json } = input;
    return this.client.request({
      path: id ? `mail/templates/${encodeURIComponent(id)}` : "mail/templates",
      method: id ? "PATCH" : "POST",
      json
    }).then((response) => response.data);
  }
  deleteTemplate(templateId) {
    return this.client.request({
      path: `mail/templates/${encodeURIComponent(templateId)}`,
      method: "DELETE"
    }).then(() => void 0);
  }
  saveDraft(input) {
    return this.post("mail/messages/saveDraft", input);
  }
  resolveDraftConflict(input) {
    const { accountId, messageId, action } = input;
    return this.post(`mail/accounts/${encodeURIComponent(accountId)}/messages/${encodeURIComponent(messageId)}/resolveDraftConflict`, { action });
  }
  updateMessage(input) {
    const { accountId, messageId, ...json } = input;
    return this.client.request({
      path: `mail/accounts/${encodeURIComponent(accountId)}/messages/${encodeURIComponent(messageId)}`,
      method: "PATCH",
      json
    }).then((response) => response.data);
  }
  updateMessageLabels(input) {
    const { accountId, messageId, ...json } = input;
    return this.client.request({
      path: `mail/accounts/${encodeURIComponent(accountId)}/messages/${encodeURIComponent(messageId)}/modifyLabels`,
      method: "POST",
      json
    }).then((response) => response.data);
  }
  moveMessage(input) {
    const { accountId, messageId, ...json } = input;
    return this.client.request({
      path: `mail/accounts/${encodeURIComponent(accountId)}/messages/${encodeURIComponent(messageId)}/move`,
      method: "POST",
      json
    }).then((response) => response.data);
  }
  deleteMessage(accountId, messageId, permanently = false, options) {
    return this.client.request({
      path: `mail/accounts/${encodeURIComponent(accountId)}/messages/${encodeURIComponent(messageId)}`,
      method: "DELETE",
      query: { permanently, ...options }
    });
  }
  post(path, body) {
    return this.client.request({
      path,
      method: "POST",
      json: body
    }).then((response) => response.data);
  }
};
function mailErrorMessage(cause, fallback) {
  if (cause instanceof ApiClientError) {
    const localized = readLocalizedMessage(cause.payload);
    return (localized == null ? void 0 : localized.trim()) ? localized : fallback;
  }
  return cause instanceof Error && cause.message.trim() ? cause.message : fallback;
}
function readLocalizedMessage(payload) {
  if (!payload || typeof payload !== "object")
    return void 0;
  const error = payload.error;
  if (!error || typeof error !== "object")
    return void 0;
  const localized = error.localizedMessage;
  if (!localized || typeof localized !== "object")
    return void 0;
  const message = localized.message;
  return typeof message === "string" ? message : void 0;
}
function managedLogsQuery(request) {
  var _a;
  return {
    pageSize: request.pageSize,
    pageToken: request.pageToken,
    userId: request.userId,
    accountId: request.accountId,
    status: ((_a = request.statuses) == null ? void 0 : _a.length) ? request.statuses.join(",") : void 0,
    from: request.from,
    to: request.to
  };
}
function toOffsetPage(response) {
  var _a;
  return {
    items: response.data,
    total: ((_a = response.meta) == null ? void 0 : _a.total) ?? response.data.length
  };
}
function toCursorPage(response) {
  var _a, _b;
  return {
    items: response.data,
    ...((_a = response.meta) == null ? void 0 : _a.total) !== void 0 ? { total: response.meta.total } : {},
    ...((_b = response.meta) == null ? void 0 : _b.nextPageToken) ? { nextCursor: response.meta.nextPageToken } : {}
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/namespace.js
var MAIL_PLUGIN_NS = "@nocobase/app-plugin-mail";

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/ui/button.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var buttonVariants = cva("inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-transparent px-4 text-sm font-medium transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:bg-primary/80",
      outline: "border-border bg-background hover:bg-muted hover:text-foreground dark:bg-input/30 dark:hover:bg-input/50",
      ghost: "hover:bg-muted hover:text-foreground",
      destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20"
    }
  },
  defaultVariants: { variant: "default" }
});
function Button2({ className, variant = "default", ...props }) {
  return (0, import_jsx_runtime3.jsx)(Button, { className: cn(buttonVariants({ variant, className })), "data-slot": "button", ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/ui/native-select.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
function NativeSelect({ className, children, ...props }) {
  return (0, import_jsx_runtime4.jsxs)("span", { className: "relative block", children: [(0, import_jsx_runtime4.jsx)("select", { className: cn("h-9 w-full appearance-none rounded-lg border border-input bg-transparent px-3 pr-9 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 dark:bg-input/30", className), "data-slot": "native-select", ...props, children }), (0, import_jsx_runtime4.jsx)(ChevronDown, { "aria-hidden": "true", className: "pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/ui/input.js
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
function Input2({ className, type, ...props }) {
  return (0, import_jsx_runtime5.jsx)(Input, { className: cn("h-9 w-full min-w-0 rounded-lg border border-input bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 disabled:pointer-events-none disabled:opacity-50 dark:bg-input/30", className), "data-slot": "input", type, ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-status-badge.js
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
var toneClasses = {
  neutral: "border-border bg-muted text-muted-foreground",
  success: "border-primary/30 bg-primary/10 text-primary",
  warning: "border-accent bg-accent text-accent-foreground",
  danger: "border-destructive/30 bg-destructive/10 text-destructive",
  info: "border-secondary bg-secondary text-secondary-foreground"
};
function MailStatusBadge({ label, tone = "neutral" }) {
  return (0, import_jsx_runtime6.jsx)("span", { className: `inline-flex items-center whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium ${toneClasses[tone]}`, children: label });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/ui/card.js
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
function Card({ className, ...props }) {
  return (0, import_jsx_runtime7.jsx)("div", { className: cn("rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10", className), "data-slot": "card", ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-error-description.js
var descriptions = {
  gmailRateLimitExceeded: {
    key: "errors.gmailRateLimitExceeded",
    defaultValue: "Gmail is temporarily limiting requests for this mailbox. Wait before retrying; reconnecting will not help."
  },
  gmailUserRateLimitExceeded: {
    key: "errors.gmailUserRateLimitExceeded",
    defaultValue: "This mailbox has reached Gmail's per-user request limit. Wait before retrying; reconnecting will not resolve the limit."
  },
  gmailDailyLimitExceeded: {
    key: "errors.gmailDailyLimitExceeded",
    defaultValue: "The Gmail API daily quota has been reached. Wait for the quota to reset or ask your Google Workspace administrator to review the project quota."
  },
  gmailDomainPolicy: {
    key: "errors.gmailDomainPolicy",
    defaultValue: "Your Google Workspace administrator is blocking this Gmail operation. Ask them to review the domain policy for this app."
  },
  gmailInsufficientPermissions: {
    key: "errors.gmailInsufficientPermissions",
    defaultValue: "This Google account has not granted the required Gmail permissions. Reconnect it and approve the requested access."
  },
  gmailAuthError: {
    key: "errors.gmailAuthError",
    defaultValue: "Google rejected the mailbox credentials. Reconnect the Google account and try again."
  },
  gmailApiNotEnabled: {
    key: "errors.gmailApiNotEnabled",
    defaultValue: "The Gmail API is not enabled for this Google project. Ask the app administrator to enable it."
  }
};
var categoryDescriptions = {
  authentication: {
    key: "errors.authentication",
    defaultValue: "The mail account authorization is invalid or expired. Reconnect the account and try again."
  },
  configuration: {
    key: "errors.configuration",
    defaultValue: "The mail provider configuration is incomplete or invalid. Ask the mail administrator to check the account settings."
  },
  recipient: {
    key: "errors.recipient",
    defaultValue: "The mail provider rejected one or more recipients. Check the addresses and recipient policy."
  },
  content: {
    key: "errors.content",
    defaultValue: "The provider rejected the message content. Check the message size, format, and attachments."
  },
  rate_limit: {
    key: "errors.rateLimit",
    defaultValue: "The mail provider is temporarily limiting requests. Wait before retrying; reconnecting will not resolve the limit."
  },
  network: {
    key: "errors.network",
    defaultValue: "The mail service could not be reached. Check the network connection and retry."
  },
  timeout: {
    key: "errors.timeout",
    defaultValue: "The mail service did not respond in time. Check the mailbox state before retrying."
  },
  provider: {
    key: "errors.provider",
    defaultValue: "The mail provider rejected the operation. Check the provider settings and the error code below."
  },
  unknown: {
    key: "errors.unknown",
    defaultValue: "The mail operation failed for an unexpected reason. Share the error code below with the mail administrator."
  }
};
function isKnownReasonCode(reasonCode) {
  return Object.hasOwn(descriptions, reasonCode);
}
function isKnownCategory(category) {
  return Object.hasOwn(categoryDescriptions, category);
}
function mailErrorDescription(error) {
  if (error.reasonCode && isKnownReasonCode(error.reasonCode)) {
    return descriptions[error.reasonCode];
  }
  if (isKnownCategory(error.category)) {
    return categoryDescriptions[error.category];
  }
  return categoryDescriptions.unknown;
}

export {
  mailClientToken,
  useMailClient,
  PageContainer,
  PageHeader,
  mailErrorDescription,
  MailClient,
  mailErrorMessage,
  MAIL_PLUGIN_NS,
  Button2 as Button,
  NativeSelect,
  Input2 as Input,
  MailStatusBadge,
  Card
};
//# sourceMappingURL=chunk-V452PHRI.js.map
