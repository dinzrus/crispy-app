import {
  Checkbox,
  MailMessageContent,
  htmlToPlainText,
  plainTextToMailHtml,
  sanitizeMailHtml
} from "./chunk-4QQB3N3J.js";
import {
  useMailExtensions
} from "./chunk-XURDXPJQ.js";
import {
  Button,
  Card,
  Input,
  MAIL_PLUGIN_NS,
  NativeSelect,
  mailErrorMessage,
  useMailClient
} from "./chunk-V452PHRI.js";
import {
  DayPicker,
  addDays,
  constructFrom,
  de,
  enUS,
  es,
  format,
  fr,
  getDefaultOptions,
  getISOWeek,
  getTimezoneOffsetInMilliseconds,
  getWeek,
  getWeekYear,
  id,
  ja,
  millisecondsInHour,
  millisecondsInMinute,
  millisecondsInSecond,
  ptBR,
  startOfISOWeek,
  startOfWeek,
  toDate,
  vi,
  zhCN,
  zhTW
} from "./chunk-ZJPP2PE2.js";
import {
  index_parts_exports as index_parts_exports4
} from "./chunk-J3RXX2DV.js";
import {
  index_parts_exports as index_parts_exports3
} from "./chunk-EU4FQC6R.js";
import {
  index_parts_exports as index_parts_exports2
} from "./chunk-2X2NIWCL.js";
import {
  index_parts_exports
} from "./chunk-5CJSOY3M.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  Archive,
  Bold,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Download,
  Ellipsis,
  Eraser,
  FileText,
  Folder,
  Forward,
  ImagePlus,
  Inbox,
  Italic,
  Link2,
  List,
  ListOrdered,
  LoaderCircle,
  Mail,
  MailOpen,
  Paperclip,
  PenLine,
  Plus,
  Redo2,
  Reply,
  Save,
  Send,
  ShieldAlert,
  SquareCheck,
  Star,
  StickyNote,
  Tag,
  Trash2,
  Underline,
  Undo2,
  Upload,
  X
} from "./chunk-LTCDQ2QN.js";
import {
  getAvatarInitials,
  realtimeClientToken,
  useService
} from "./chunk-6C2YBHAY.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  resolveAppUrl
} from "./chunk-5PPJBEGS.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __publicField,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/shared/realtime.js
var MAIL_REALTIME_TOPIC = "mail:messages";

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/hooks/use-mail-unread-count.js
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/subscription.js
var FOCUS_REFRESH_INTERVAL_MS = 3e4;
function subscribeToMailInvalidations(realtime, target, refresh, onFocus = refresh) {
  let lastFocusRefresh = Date.now();
  const handleFocus = () => {
    const now = Date.now();
    if (now - lastFocusRefresh < FOCUS_REFRESH_INTERVAL_MS)
      return;
    lastFocusRefresh = now;
    onFocus();
  };
  const subscription = realtime.watch(MAIL_REALTIME_TOPIC, {
    onReady: refresh,
    onEvent: (event) => {
      if (isMailChanged(event.payload))
        refresh();
    }
  });
  target.addEventListener("focus", handleFocus);
  return () => {
    target.removeEventListener("focus", handleFocus);
    subscription.close();
  };
}
function isMailChanged(payload) {
  return typeof payload === "object" && payload !== null && "kind" in payload && payload.kind === "mail.changed";
}
var MAIL_UNREAD_COUNT_CHANGED_EVENT = "nocobase:mail-unread-count-changed";

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/hooks/use-mail-unread-count.js
var REFRESH_INTERVAL_MS = 6e4;
function initialState() {
  return { unreadCount: void 0, loading: true, error: void 0 };
}
function useMailUnreadCount() {
  const mail = useMailClient();
  const realtime = useService(realtimeClientToken);
  const [state, setState] = (0, import_react.useState)(() => ({
    mail,
    realtime,
    result: initialState()
  }));
  if (state.mail !== mail || state.realtime !== realtime) {
    setState({ mail, realtime, result: initialState() });
  }
  (0, import_react.useEffect)(() => {
    let active = true;
    let pending = false;
    let inFlight = false;
    let debounce;
    const request = () => {
      if (!active || inFlight)
        return;
      pending = false;
      inFlight = true;
      void mail.getUnreadCount().then((unreadCount) => {
        if (active && !pending)
          setState({
            mail,
            realtime,
            result: { unreadCount, loading: false, error: void 0 }
          });
      }, (error) => {
        if (active && !pending)
          setState((current) => ({
            mail,
            realtime,
            result: {
              ...current.mail === mail && current.realtime === realtime ? current.result : initialState(),
              loading: false,
              error
            }
          }));
      }).finally(() => {
        inFlight = false;
        if (active && pending)
          schedule();
      });
    };
    const refresh = () => {
      if (!active || inFlight)
        return;
      setState((current) => ({
        mail,
        realtime,
        result: {
          ...current.mail === mail && current.realtime === realtime ? current.result : initialState(),
          loading: true
        }
      }));
      request();
    };
    const schedule = () => {
      if (!active)
        return;
      pending = true;
      window.clearTimeout(debounce);
      debounce = window.setTimeout(refresh, 100);
    };
    request();
    const unsubscribeRealtime = subscribeToMailInvalidations(realtime, window, schedule);
    const timer = window.setInterval(schedule, REFRESH_INTERVAL_MS);
    window.addEventListener(MAIL_UNREAD_COUNT_CHANGED_EVENT, schedule);
    return () => {
      active = false;
      window.clearInterval(timer);
      window.clearTimeout(debounce);
      unsubscribeRealtime();
      window.removeEventListener(MAIL_UNREAD_COUNT_CHANGED_EVENT, schedule);
    };
  }, [mail, realtime]);
  return state.mail === mail && state.realtime === realtime ? state.result : initialState();
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/shared/mail.js
var MAIL_LOCAL_DRAFT_FOLDER_ID = "__nocobase_local_drafts__";
var MAIL_LABEL_COLORS = [
  "slate",
  "red",
  "orange",
  "amber",
  "green",
  "sky",
  "blue",
  "violet",
  "pink"
];
var DEFAULT_MAIL_LABEL_COLOR = "blue";
var MAIL_VIRTUAL_FOLDER_IDS = {
  inbox: "__nocobase_default_inbox__",
  sent: "__nocobase_default_sent__",
  drafts: "__nocobase_default_drafts__",
  trash: "__nocobase_default_trash__",
  junk: "__nocobase_default_junk__",
  archive: "__nocobase_default_archive__"
};

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-label-manager.js
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-label.js
var COLOR_STYLES = {
  slate: {
    dot: "bg-slate-500",
    tag: "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
  },
  red: {
    dot: "bg-red-500",
    tag: "border-red-200 bg-red-50 text-red-700 dark:border-red-900/70 dark:bg-red-950/50 dark:text-red-200"
  },
  orange: {
    dot: "bg-orange-500",
    tag: "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900/70 dark:bg-orange-950/50 dark:text-orange-200"
  },
  amber: {
    dot: "bg-amber-500",
    tag: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-200"
  },
  green: {
    dot: "bg-green-500",
    tag: "border-green-200 bg-green-50 text-green-700 dark:border-green-900/70 dark:bg-green-950/50 dark:text-green-200"
  },
  sky: {
    dot: "bg-sky-500",
    tag: "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900/70 dark:bg-sky-950/50 dark:text-sky-200"
  },
  blue: {
    dot: "bg-blue-500",
    tag: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-200"
  },
  violet: {
    dot: "bg-violet-500",
    tag: "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-900/70 dark:bg-violet-950/50 dark:text-violet-200"
  },
  pink: {
    dot: "bg-pink-500",
    tag: "border-pink-200 bg-pink-50 text-pink-700 dark:border-pink-900/70 dark:bg-pink-950/50 dark:text-pink-200"
  }
};
function getMailLabelColorStyles(color) {
  return COLOR_STYLES[color ?? "blue"] ?? COLOR_STYLES.blue;
}
function mailLabelColorSwatch(color) {
  return getMailLabelColorStyles(color).dot;
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-label-tag.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function MailLabelTag({ label, className, size = "sm" }) {
  const styles = getMailLabelColorStyles(label.color);
  return (0, import_jsx_runtime.jsxs)("span", { className: cn("inline-flex max-w-full items-center gap-1.5 rounded-full border font-medium", styles.tag, size === "md" ? "px-2.5 py-1 text-xs" : "px-2 py-0.5 text-[11px]", className), title: label.name, children: [(0, import_jsx_runtime.jsx)("span", { "aria-hidden": "true", className: cn("size-1.5 shrink-0 rounded-full", styles.dot) }), (0, import_jsx_runtime.jsx)("span", { className: "min-w-0 truncate", children: label.name })] });
}
function MailLabelColorDot({ color, className, size = "sm" }) {
  const styles = getMailLabelColorStyles(color);
  return (0, import_jsx_runtime.jsx)("span", { "aria-hidden": "true", className: cn("shrink-0 rounded-full", size === "md" ? "size-2.5" : "size-2", styles.dot, className) });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-management-form-actions.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function MailManagementFormActions({ editing, busy, disabled, submitLabel, savingLabel, cancelLabel, onSubmit, onCancel }) {
  const SubmitIcon = busy ? LoaderCircle : editing ? Save : Plus;
  return (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-wrap items-center justify-end gap-2", children: [(0, import_jsx_runtime2.jsx)(Button, { disabled: busy, onClick: onCancel, type: "button", variant: "outline", children: cancelLabel }), (0, import_jsx_runtime2.jsxs)(Button, { disabled: busy || disabled, onClick: onSubmit, type: "button", children: [(0, import_jsx_runtime2.jsx)(SubmitIcon, { "aria-hidden": "true", className: busy ? "size-4 animate-spin" : "size-4" }), busy ? savingLabel : submitLabel] })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-management-list-item.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
function MailManagementListItem({ selected, onSelect, children, actions, ariaLabel }) {
  return (0, import_jsx_runtime3.jsxs)("div", { className: cn("flex min-w-0 items-center border-l-2 border-transparent transition-colors hover:bg-muted/30", selected && "border-b-transparent border-l-primary bg-primary/10 hover:bg-primary/15"), children: [(0, import_jsx_runtime3.jsx)(Button, { "aria-current": selected ? "true" : void 0, "aria-label": ariaLabel, className: "h-auto min-w-0 flex-1 justify-start gap-3 px-4 py-2.5 text-left text-sm hover:bg-transparent focus-visible:ring-2 focus-visible:ring-inset", onClick: onSelect, type: "button", variant: "ghost", children }), actions ? (0, import_jsx_runtime3.jsx)("div", { className: "flex shrink-0 items-center gap-1 pr-2", children: actions }) : null] });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/ui/dialog.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
function Dialog(props) {
  return (0, import_jsx_runtime4.jsx)(index_parts_exports2.Root, { "data-slot": "dialog", ...props });
}
function DialogPortal(props) {
  return (0, import_jsx_runtime4.jsx)(index_parts_exports2.Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogBackdrop(props) {
  return (0, import_jsx_runtime4.jsx)(index_parts_exports2.Backdrop, { className: "fixed inset-0 z-50 bg-black/45", "data-slot": "dialog-backdrop", ...props });
}
function DialogPopup({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)(index_parts_exports2.Popup, { className, "data-slot": "dialog-popup", ...props });
}
function DialogContent({ className, children, closeLabel = "Close", ...props }) {
  return (0, import_jsx_runtime4.jsxs)(DialogPortal, { children: [(0, import_jsx_runtime4.jsx)(DialogBackdrop, {}), (0, import_jsx_runtime4.jsxs)(DialogPopup, { "data-slot": "dialog-content", className: cn("fixed top-1/2 left-1/2 z-50 max-h-[90svh] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border bg-background p-6 shadow-2xl outline-none", className), ...props, children: [children, (0, import_jsx_runtime4.jsx)(index_parts_exports2.Close, { "data-slot": "dialog-close", render: (0, import_jsx_runtime4.jsx)(Button, { "aria-label": closeLabel, className: "absolute top-4 right-4 size-9 p-0", variant: "ghost" }), children: (0, import_jsx_runtime4.jsx)(X, { "aria-hidden": "true" }) })] })] });
}
function DialogHeader({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("div", { className: cn("space-y-1", className), ...props });
}
function DialogFooter({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("div", { className: cn("mt-6 flex justify-end gap-2", className), ...props });
}
function DialogTitle(props) {
  const { className, ...titleProps } = props;
  return (0, import_jsx_runtime4.jsx)(index_parts_exports2.Title, { className: cn("text-xl font-semibold", className), "data-slot": "dialog-title", ...titleProps });
}
function DialogDescription(props) {
  const { className, ...descriptionProps } = props;
  return (0, import_jsx_runtime4.jsx)(index_parts_exports2.Description, { className: cn("text-sm text-muted-foreground", className), "data-slot": "dialog-description", ...descriptionProps });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-label-manager.js
var DEFAULT_LABEL_COLOR = "blue";
var DEFAULT_COLOR_NAMES = {
  slate: "Slate",
  red: "Red",
  orange: "Orange",
  amber: "Amber",
  green: "Green",
  sky: "Sky",
  blue: "Blue",
  violet: "Violet",
  pink: "Pink"
};
function MailLabelManager() {
  const mail = useMailClient();
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const [labels, setLabels] = (0, import_react2.useState)([]);
  const [draft, setDraft] = (0, import_react2.useState)(() => emptyDraft());
  const [editingId, setEditingId] = (0, import_react2.useState)();
  const [labelToDelete, setLabelToDelete] = (0, import_react2.useState)();
  const [loading, setLoading] = (0, import_react2.useState)(false);
  const [busy, setBusy] = (0, import_react2.useState)(false);
  const [error, setError] = (0, import_react2.useState)();
  const showError = (0, import_react2.useCallback)((cause) => setError(mailErrorMessage(cause, t("errors.requestFailed", { defaultValue: "Mail request failed." }))), [t]);
  const refresh = (0, import_react2.useCallback)(() => {
    setLoading(true);
    setError(void 0);
    void mail.listLabels().then((nextLabels) => setLabels([...nextLabels].sort(compareLabels))).catch(showError).finally(() => setLoading(false));
  }, [mail, showError]);
  (0, import_react2.useEffect)(() => {
    void Promise.resolve().then(refresh);
  }, [refresh]);
  const resetDraft = () => {
    setEditingId(void 0);
    setDraft(emptyDraft());
    setError(void 0);
  };
  const edit = (label) => {
    setEditingId(label.id);
    setDraft({ name: label.name, color: label.color });
    setError(void 0);
  };
  const save = () => {
    const name = draft.name.trim();
    if (!name || busy)
      return;
    setBusy(true);
    setError(void 0);
    const request = editingId ? mail.updateLabel({ id: editingId, name, color: draft.color }) : mail.createLabel(name, draft.color);
    void request.then((label) => {
      setLabels((current) => [...current.filter((item) => item.id !== label.id), label].sort(compareLabels));
      resetDraft();
    }).catch(showError).finally(() => setBusy(false));
  };
  const confirmDelete = () => {
    const label = labelToDelete;
    if (!label || busy)
      return;
    setBusy(true);
    setError(void 0);
    void mail.deleteLabel(label.id).then(() => {
      setLabels((current) => current.filter((item) => item.id !== label.id));
      if (editingId === label.id)
        resetDraft();
      setLabelToDelete(void 0);
    }).catch(showError).finally(() => setBusy(false));
  };
  const colorName = (color) => t(`labels.colors.${color}`, {
    defaultValue: DEFAULT_COLOR_NAMES[color]
  });
  return (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [(0, import_jsx_runtime5.jsxs)("div", { className: "grid min-h-0 w-full gap-4 lg:h-full lg:grid-cols-[18rem_minmax(0,1fr)]", children: [(0, import_jsx_runtime5.jsxs)(Card, { className: "flex min-h-0 flex-col overflow-hidden rounded-2xl bg-background shadow-sm", children: [(0, import_jsx_runtime5.jsxs)("div", { className: "flex shrink-0 items-center justify-between gap-3 border-b bg-muted/20 px-4 py-3", children: [(0, import_jsx_runtime5.jsxs)("div", { className: "flex min-w-0 items-center gap-2", children: [(0, import_jsx_runtime5.jsx)("span", { className: "grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary", children: (0, import_jsx_runtime5.jsx)(Tag, { "aria-hidden": "true", className: "size-4" }) }), (0, import_jsx_runtime5.jsx)("span", { className: "sr-only", children: t("labels.list", { defaultValue: "Labels" }) })] }), (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-2", children: [(0, import_jsx_runtime5.jsx)("span", { className: "inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full border bg-background px-2 text-xs font-semibold", children: labels.length }), (0, import_jsx_runtime5.jsxs)(Button, { className: "h-8 shrink-0 px-3 text-xs", disabled: busy, onClick: resetDraft, type: "button", variant: "outline", children: [(0, import_jsx_runtime5.jsx)(Plus, { "aria-hidden": "true", className: "size-3.5" }), t("labels.new", { defaultValue: "New label" })] })] })] }), error ? (0, import_jsx_runtime5.jsx)("p", { className: "border-b border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive", children: error }) : null, loading ? (0, import_jsx_runtime5.jsx)("p", { className: "p-4 text-sm text-muted-foreground", children: t("labels.loading", { defaultValue: "Loading labels…" }) }) : labels.length === 0 ? (0, import_jsx_runtime5.jsx)("div", { className: "grid min-h-48 place-items-center p-4 text-center", children: (0, import_jsx_runtime5.jsxs)("div", { children: [(0, import_jsx_runtime5.jsx)("span", { className: "mx-auto grid size-10 place-items-center rounded-full bg-muted text-muted-foreground", children: (0, import_jsx_runtime5.jsx)(Tag, { "aria-hidden": "true", className: "size-4" }) }), (0, import_jsx_runtime5.jsx)("p", { className: "mt-3 text-sm font-medium", children: t("labels.empty", { defaultValue: "No labels yet." }) }), (0, import_jsx_runtime5.jsx)("p", { className: "mt-1 text-xs text-muted-foreground", children: t("labels.emptyHint", {
    defaultValue: "Create one to organize messages visually."
  }) })] }) }) : (0, import_jsx_runtime5.jsx)("div", { "aria-label": t("labels.list", { defaultValue: "Labels" }), className: "min-h-0 flex-1 divide-y overflow-y-auto overscroll-contain", role: "region", children: labels.map((label) => (0, import_jsx_runtime5.jsx)(MailManagementListItem, { ariaLabel: t("labels.editAction", {
    name: label.name,
    defaultValue: `Edit ${label.name}`
  }), onSelect: () => edit(label), selected: editingId === label.id, actions: (0, import_jsx_runtime5.jsx)(Button, { "aria-label": t("labels.deleteAction", {
    name: label.name,
    defaultValue: `Delete ${label.name}`
  }), className: "size-8 p-0", onClick: () => setLabelToDelete(label), type: "button", variant: "ghost", children: (0, import_jsx_runtime5.jsx)(Trash2, { "aria-hidden": "true", className: "size-3.5" }) }), children: (0, import_jsx_runtime5.jsx)(MailLabelTag, { label, size: "md" }) }, label.id)) })] }), (0, import_jsx_runtime5.jsxs)(Card, { className: "min-h-0 space-y-5 overflow-y-auto p-5", children: [(0, import_jsx_runtime5.jsx)("div", { className: "flex items-start justify-between gap-3", children: (0, import_jsx_runtime5.jsxs)("div", { children: [(0, import_jsx_runtime5.jsx)("p", { className: "text-xs font-medium tracking-wide text-muted-foreground uppercase", children: t("labels.formEyebrow", { defaultValue: "Label setup" }) }), (0, import_jsx_runtime5.jsx)("h2", { className: "mt-1 font-semibold", children: t(editingId ? "labels.edit" : "labels.new", {
    defaultValue: editingId ? "Edit label" : "New label"
  }) })] }) }), (0, import_jsx_runtime5.jsxs)("div", { className: "grid gap-2", children: [(0, import_jsx_runtime5.jsx)("label", { className: "text-sm font-medium", htmlFor: "mail-label-name", children: t("labels.name", { defaultValue: "Label name" }) }), (0, import_jsx_runtime5.jsx)(Input, { autoFocus: true, disabled: busy, id: "mail-label-name", onChange: (event) => setDraft((current) => ({
    ...current,
    name: event.target.value
  })), onKeyDown: (event) => {
    if (event.key === "Enter")
      save();
  }, placeholder: t("labels.namePlaceholder", {
    defaultValue: "e.g. Customers"
  }), value: draft.name })] }), (0, import_jsx_runtime5.jsxs)("fieldset", { children: [(0, import_jsx_runtime5.jsx)("legend", { className: "mb-2 text-sm font-medium", children: t("labels.color", { defaultValue: "Color" }) }), (0, import_jsx_runtime5.jsx)("div", { className: "grid grid-cols-3 gap-2", children: MAIL_LABEL_COLORS.map((color) => {
    const selected = draft.color === color;
    return (0, import_jsx_runtime5.jsxs)(Button, { "aria-label": t("labels.colorOption", {
      color: colorName(color),
      defaultValue: `Choose ${colorName(color)}`
    }), "aria-pressed": selected, className: cn("h-auto justify-start gap-2 rounded-lg border-border px-2.5 py-2 text-left text-xs font-normal hover:bg-muted", selected && "border-primary bg-primary/5 ring-2 ring-primary/20"), disabled: busy, onClick: () => setDraft((current) => ({ ...current, color })), type: "button", variant: "ghost", children: [(0, import_jsx_runtime5.jsx)("span", { "aria-hidden": "true", className: cn("size-4 shrink-0 rounded-full", mailLabelColorSwatch(color)) }), (0, import_jsx_runtime5.jsx)("span", { className: "min-w-0 flex-1 truncate", children: colorName(color) }), selected ? (0, import_jsx_runtime5.jsx)(Check, { "aria-hidden": "true", className: "size-3.5 shrink-0 text-primary" }) : null] }, color);
  }) })] }), (0, import_jsx_runtime5.jsxs)("div", { className: "rounded-xl border border-dashed bg-muted/20 p-3", children: [(0, import_jsx_runtime5.jsx)("p", { className: "mb-2 text-xs text-muted-foreground", children: t("labels.preview", { defaultValue: "Preview" }) }), (0, import_jsx_runtime5.jsx)(MailLabelTag, { label: {
    name: draft.name.trim() || t("labels.previewName", { defaultValue: "Label name" }),
    color: draft.color
  }, size: "md" })] }), (0, import_jsx_runtime5.jsx)(MailManagementFormActions, { editing: Boolean(editingId), busy, disabled: !draft.name.trim(), submitLabel: t(editingId ? "labels.save" : "labels.add", {
    defaultValue: editingId ? "Save label" : "Add label"
  }), savingLabel: t("labels.saving", { defaultValue: "Saving…" }), cancelLabel: t("labels.cancel", { defaultValue: "Cancel" }), onSubmit: save, onCancel: resetDraft })] })] }), (0, import_jsx_runtime5.jsx)(Dialog, { onOpenChange: (open) => {
    if (!open && !busy)
      setLabelToDelete(void 0);
  }, open: Boolean(labelToDelete), children: (0, import_jsx_runtime5.jsxs)(DialogContent, { closeLabel: t("labels.close", { defaultValue: "Close" }), children: [(0, import_jsx_runtime5.jsxs)(DialogHeader, { children: [(0, import_jsx_runtime5.jsx)(DialogTitle, { children: t("labels.deleteTitle", { defaultValue: "Delete label?" }) }), (0, import_jsx_runtime5.jsx)(DialogDescription, { children: t("labels.deleteDescription", {
    defaultValue: "This deletes the label and removes it from all messages. The messages will not be deleted."
  }) })] }), labelToDelete ? (0, import_jsx_runtime5.jsx)("div", { className: "mt-4", children: (0, import_jsx_runtime5.jsx)(MailLabelTag, { label: labelToDelete, size: "md" }) }) : null, (0, import_jsx_runtime5.jsxs)(DialogFooter, { children: [(0, import_jsx_runtime5.jsx)(Button, { disabled: busy, onClick: () => setLabelToDelete(void 0), type: "button", variant: "outline", children: t("labels.cancel", { defaultValue: "Cancel" }) }), (0, import_jsx_runtime5.jsxs)(Button, { disabled: busy, onClick: confirmDelete, type: "button", variant: "destructive", children: [(0, import_jsx_runtime5.jsx)(Trash2, { "aria-hidden": "true", className: "size-4" }), busy ? t("labels.deleting", { defaultValue: "Deleting…" }) : t("labels.delete", { defaultValue: "Delete label" })] })] })] }) })] });
}
function emptyDraft() {
  return { name: "", color: DEFAULT_LABEL_COLOR };
}
function compareLabels(left, right) {
  return left.name.localeCompare(right.name);
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-signature-manager.js
var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-editor-labels.js
function mailEditorLabels(t) {
  return {
    toolbar: t("workspace.editor.toolbar", { defaultValue: "Formatting" }),
    bold: t("workspace.editor.bold", { defaultValue: "Bold" }),
    italic: t("workspace.editor.italic", { defaultValue: "Italic" }),
    underline: t("workspace.editor.underline", { defaultValue: "Underline" }),
    bulletList: t("workspace.editor.bulletList", {
      defaultValue: "Bulleted list"
    }),
    numberedList: t("workspace.editor.numberedList", {
      defaultValue: "Numbered list"
    }),
    undo: t("workspace.editor.undo", { defaultValue: "Undo" }),
    redo: t("workspace.editor.redo", { defaultValue: "Redo" }),
    clearFormatting: t("workspace.editor.clearFormatting", {
      defaultValue: "Clear formatting"
    }),
    fontSize: t("workspace.editor.fontSize", { defaultValue: "Font size" }),
    heading: t("workspace.editor.heading", { defaultValue: "Heading level" }),
    link: t("workspace.editor.link", { defaultValue: "Insert link" }),
    deleteImage: t("workspace.deleteImage"),
    resizeImage: t("workspace.resizeImage"),
    uploadImage: t("workspace.uploadImage"),
    image: t("workspace.editor.image", { defaultValue: "Insert image" }),
    normal: t("workspace.editor.normal", { defaultValue: "Normal" }),
    heading1: t("workspace.editor.heading1", { defaultValue: "Heading 1" }),
    heading2: t("workspace.editor.heading2", { defaultValue: "Heading 2" }),
    heading3: t("workspace.editor.heading3", { defaultValue: "Heading 3" }),
    heading4: t("workspace.editor.heading4", { defaultValue: "Heading 4" }),
    heading5: t("workspace.editor.heading5", { defaultValue: "Heading 5" }),
    heading6: t("workspace.editor.heading6", { defaultValue: "Heading 6" }),
    fontSizeSmall: t("workspace.editor.fontSizeSmall", {
      defaultValue: "Small"
    }),
    fontSizeNormal: t("workspace.editor.fontSizeNormal", {
      defaultValue: "Normal"
    }),
    fontSizeLarge: t("workspace.editor.fontSizeLarge", {
      defaultValue: "Large"
    })
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-signature-manager.js
var import_react5 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-rich-text-editor.js
var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
var import_react4 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/shared/inline-images.js
function uploadedImageContentId(id2) {
  return `nocobase-${id2}@mail.inline`;
}
function isVisibleMailAttachment(attachment) {
  return !attachment.inline || !/^image\//iu.test(attachment.contentType);
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-editor-images.js
function editorImageHtml(html, sources) {
  var _a;
  const document2 = new DOMParser().parseFromString(sanitizeMailHtml(html), "text/html");
  for (const image of document2.querySelectorAll("img")) {
    const cid = image.getAttribute("src");
    if (!cid || !/^cid:/iu.test(cid))
      continue;
    image.setAttribute("data-mail-cid", cid);
    const normalize = (value) => {
      try {
        return decodeURIComponent(value).replace(/^cid:/iu, "").replace(/^<|>$/gu, "").toLowerCase();
      } catch {
        return value;
      }
    };
    const source = (_a = Object.entries(sources).find(([key]) => normalize(key) === normalize(cid))) == null ? void 0 : _a[1];
    if (source)
      image.setAttribute("src", source);
    else
      image.removeAttribute("src");
  }
  return document2.body.innerHTML;
}
function serializeEditorImages(editor) {
  const copy = editor.cloneNode(true);
  for (const image of copy.querySelectorAll("img[data-mail-cid]")) {
    const cid = image.getAttribute("data-mail-cid");
    if (cid && /^cid:/iu.test(cid))
      image.setAttribute("src", cid);
    image.removeAttribute("data-mail-cid");
  }
  return sanitizeMailHtml(copy.innerHTML);
}
function composerImageSources(accountId, messageId, uploads, retained) {
  const sources = {};
  for (const attachment of uploads)
    sources[`cid:${uploadedImageContentId(attachment.id)}`] = resolveAppUrl(`/api/mail/attachments/${encodeURIComponent(attachment.id)}`);
  if (messageId)
    for (const attachment of retained) {
      if (!attachment.inline || !attachment.contentId)
        continue;
      sources[`cid:${attachment.contentId.replace(/^<|>$/gu, "")}`] = resolveAppUrl(`/api/mail/accounts/${encodeURIComponent(accountId)}/messages/${encodeURIComponent(messageId)}/attachments/${encodeURIComponent(attachment.id)}`);
    }
  return sources;
}
function removeEditorImage(html, contentId) {
  if (!contentId)
    return html;
  const document2 = new DOMParser().parseFromString(html, "text/html");
  for (const image of document2.querySelectorAll("img")) {
    if (image.getAttribute("src") === `cid:${contentId.replace(/^<|>$/gu, "")}`)
      image.remove();
  }
  return document2.body.innerHTML;
}
function referencedImageIds(html) {
  const document2 = new DOMParser().parseFromString(html, "text/html");
  return new Set([...document2.querySelectorAll("img[src]")].flatMap((image) => {
    const source = image.getAttribute("src") ?? "";
    return /^cid:/iu.test(source) ? [normalizeImageId(source)] : [];
  }));
}
function normalizeImageId(value) {
  let id2 = value.replace(/^cid:/iu, "");
  try {
    id2 = decodeURIComponent(id2);
  } catch {
  }
  return id2.replace(/^<|>$/gu, "").trim().toLowerCase();
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-editor-headings.js
function setMailEditorHeading(editor, tag) {
  var _a;
  editor.focus();
  (_a = document.execCommand) == null ? void 0 : _a.call(document, "formatBlock", false, tag);
  const selection = window.getSelection();
  if (!(selection == null ? void 0 : selection.rangeCount))
    return;
  const range = selection.getRangeAt(0);
  if (!editor.contains(range.commonAncestorContainer))
    return;
  for (const block of editor.querySelectorAll("p,h1,h2,h3,h4,h5,h6")) {
    if (block.tagName.toLowerCase() !== tag || !range.intersectsNode(block))
      continue;
    for (const element of [
      block,
      ...block.querySelectorAll("*")
    ]) {
      element.style.removeProperty("font-size");
      element.style.removeProperty("line-height");
      if (element.tagName === "FONT")
        element.removeAttribute("size");
    }
  }
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-image-resizer.js
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
var import_react3 = __toESM(require_react(), 1);
function MailImageResizer({ editorRef, disabled, label, deleteLabel, onCommit }) {
  const [selected, setSelected] = (0, import_react3.useState)();
  const [box, setBox] = (0, import_react3.useState)();
  const sessionRef = (0, import_react3.useRef)(void 0);
  (0, import_react3.useEffect)(() => {
    const editor = editorRef.current;
    if (!editor || disabled)
      return;
    const select = (event) => {
      const image = event.target instanceof HTMLImageElement ? event.target : void 0;
      setSelected(image);
      if (image)
        setBox(imageBox(image, editor));
    };
    const outside = (event) => {
      var _a;
      if (event.target instanceof Node && !((_a = editor.parentElement) == null ? void 0 : _a.contains(event.target)))
        setSelected(void 0);
    };
    editor.addEventListener("click", select);
    document.addEventListener("pointerdown", outside);
    return () => {
      editor.removeEventListener("click", select);
      document.removeEventListener("pointerdown", outside);
    };
  }, [editorRef, disabled]);
  (0, import_react3.useEffect)(() => {
    const editor = editorRef.current;
    if (!selected || !editor || disabled)
      return;
    const measure = () => {
      if (!editor.contains(selected)) {
        setSelected(void 0);
        return;
      }
      setBox(imageBox(selected, editor));
    };
    const observer = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(measure);
    observer == null ? void 0 : observer.observe(editor);
    observer == null ? void 0 : observer.observe(selected);
    const mutation = new MutationObserver(measure);
    mutation.observe(editor, {
      childList: true,
      subtree: true,
      attributes: true
    });
    window.addEventListener("resize", measure);
    document.addEventListener("scroll", measure, true);
    selected.addEventListener("load", measure);
    return () => {
      observer == null ? void 0 : observer.disconnect();
      mutation.disconnect();
      window.removeEventListener("resize", measure);
      document.removeEventListener("scroll", measure, true);
      selected.removeEventListener("load", measure);
      restoreSize(selected, sessionRef.current);
      sessionRef.current = void 0;
    };
  }, [selected, editorRef, disabled]);
  const resize = (width, ratio) => {
    if (!selected || !box)
      return;
    const editor = editorRef.current;
    if (!(editor == null ? void 0 : editor.contains(selected)))
      return;
    const available = editor.clientWidth - 24;
    const bounded = Math.round(Math.max(16, Math.min(1e4, 1e4 * ratio, available > 0 ? available : 1e4, width)));
    selected.setAttribute("width", String(bounded));
    selected.setAttribute("height", String(Math.max(1, Math.round(bounded / ratio))));
    setBox({ ...box, width: bounded, height: bounded / ratio });
  };
  const cancel = () => {
    const current = sessionRef.current;
    sessionRef.current = void 0;
    if (!current || !selected)
      return;
    restoreSize(selected, current);
  };
  const remove = () => {
    var _a;
    if (!selected || !((_a = editorRef.current) == null ? void 0 : _a.contains(selected)))
      return;
    cancel();
    selected.remove();
    setSelected(void 0);
    onCommit();
    editorRef.current.focus();
  };
  if (disabled || !selected || !box || box.width <= 0 || box.height <= 0)
    return null;
  return (0, import_jsx_runtime6.jsxs)("div", { className: "pointer-events-none absolute z-10 border border-primary", style: box, children: [(0, import_jsx_runtime6.jsx)(Button, { type: "button", "aria-label": deleteLabel, title: deleteLabel, className: "pointer-events-auto absolute top-0 right-0 h-auto w-auto rounded bg-background px-2 py-1 text-xs text-destructive shadow-sm hover:bg-background", onMouseDown: (event) => event.preventDefault(), onClick: remove, variant: "ghost", children: deleteLabel }), (0, import_jsx_runtime6.jsx)(Button, { type: "button", "aria-label": label, title: label, className: "pointer-events-auto absolute -right-2 -bottom-2 h-4 w-4 touch-none cursor-nwse-resize rounded-sm border-2 border-background bg-primary p-0 shadow-sm hover:bg-primary focus-visible:outline-2 focus-visible:outline-ring", onPointerDown: (event) => {
    if (event.button !== 0)
      return;
    event.preventDefault();
    sessionRef.current = {
      x: event.clientX,
      y: event.clientY,
      width: box.width,
      height: box.height,
      originalWidth: selected.getAttribute("width"),
      originalHeight: selected.getAttribute("height")
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }, onPointerMove: (event) => {
    const current = sessionRef.current;
    if (!current)
      return;
    const dx = event.clientX - current.x;
    const dy = event.clientY - current.y;
    const ratio = current.width / current.height;
    resize(current.width + (Math.abs(dx) >= Math.abs(dy * ratio) ? dx : dy * ratio), ratio);
  }, onPointerUp: (event) => {
    if (!sessionRef.current)
      return;
    sessionRef.current = void 0;
    event.currentTarget.releasePointerCapture(event.pointerId);
    onCommit();
  }, onPointerCancel: cancel, onLostPointerCapture: cancel, onKeyDown: (event) => {
    var _a;
    if (event.key === "Delete" || event.key === "Backspace") {
      event.preventDefault();
      remove();
      return;
    }
    if (event.key === "Escape") {
      cancel();
      setSelected(void 0);
      (_a = editorRef.current) == null ? void 0 : _a.focus();
      return;
    }
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key))
      return;
    event.preventDefault();
    resize(box.width + (["ArrowLeft", "ArrowDown"].includes(event.key) ? -1 : 1) * (event.shiftKey ? 10 : 1), box.width / box.height);
    onCommit();
  }, variant: "ghost" })] });
}
function imageBox(image, editor) {
  const rect = image.getBoundingClientRect();
  const parent = editor.parentElement.getBoundingClientRect();
  return {
    left: rect.left - parent.left,
    top: rect.top - parent.top,
    width: rect.width,
    height: rect.height
  };
}
function restoreSize(image, session) {
  if (!session)
    return;
  for (const [name, value] of [
    ["width", session.originalWidth],
    ["height", session.originalHeight]
  ]) {
    if (value === null)
      image.removeAttribute(name);
    else
      image.setAttribute(name, value);
  }
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/ui/dropdown-menu.js
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
function DropdownMenu(props) {
  return (0, import_jsx_runtime7.jsx)(index_parts_exports3.Root, { ...props });
}
function DropdownMenuTrigger(props) {
  return (0, import_jsx_runtime7.jsx)(index_parts_exports3.Trigger, { ...props });
}
function DropdownMenuContent({ align = "start", side = "bottom", sideOffset = 4, className, ...props }) {
  return (0, import_jsx_runtime7.jsx)(index_parts_exports3.Portal, { children: (0, import_jsx_runtime7.jsx)(index_parts_exports3.Positioner, { align, side, sideOffset, className: "isolate z-50", children: (0, import_jsx_runtime7.jsx)(index_parts_exports3.Popup, { className: cn("max-h-(--available-height) min-w-48 overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10", className), ...props }) }) });
}
function DropdownMenuItem({ className, ...props }) {
  return (0, import_jsx_runtime7.jsx)(index_parts_exports3.Item, { className: cn("relative flex min-w-0 cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none select-none focus:bg-accent focus:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50", className), ...props });
}
function DropdownMenuCheckboxItem({ className, children, ...props }) {
  return (0, import_jsx_runtime7.jsxs)(index_parts_exports3.CheckboxItem, { className: cn("relative flex min-w-0 cursor-default items-center gap-2 rounded-md py-1.5 pr-8 pl-2 text-sm outline-none select-none focus:bg-accent focus:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50", className), ...props, children: [children, (0, import_jsx_runtime7.jsx)(index_parts_exports3.CheckboxItemIndicator, { className: "pointer-events-none absolute right-2", children: (0, import_jsx_runtime7.jsx)(Check, { "aria-hidden": "true", className: "size-4" }) })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-rich-text-editor.js
var COMMANDS = [
  ["bold", Bold, "bold"],
  ["italic", Italic, "italic"],
  ["underline", Underline, "underline"],
  ["insertUnorderedList", List, "bulletList"],
  ["insertOrderedList", ListOrdered, "numberedList"],
  ["undo", Undo2, "undo"],
  ["redo", Redo2, "redo"],
  ["removeFormat", Eraser, "clearFormatting"]
];
var FONT_SIZES = [10, 12, 14, 16, 18, 24, 32, 48];
function MailRichTextEditor({ ariaLabel, imageSources, onUploadImage, disabled = false, insertActions, labels, onChange, placeholder, value }) {
  const editorRef = (0, import_react4.useRef)(null);
  const imageInputRef = (0, import_react4.useRef)(null);
  const selectionRef = (0, import_react4.useRef)(void 0);
  const pendingFontSizeRef = (0, import_react4.useRef)("14");
  const [heading, setHeading] = (0, import_react4.useState)("p");
  (0, import_react4.useEffect)(() => {
    const syncHeading = () => {
      const editor = editorRef.current;
      const selection = window.getSelection();
      const node = selection == null ? void 0 : selection.focusNode;
      if (!editor || !node || !editor.contains(node))
        return;
      const element = node instanceof Element ? node : node.parentElement;
      const block = element == null ? void 0 : element.closest("h1,h2,h3,h4,h5,h6,p,div,li");
      setHeading(block && block !== editor && /^H[1-6]$/u.test(block.tagName) ? block.tagName.toLowerCase() : "p");
    };
    document.addEventListener("selectionchange", syncHeading);
    return () => document.removeEventListener("selectionchange", syncHeading);
  }, []);
  (0, import_react4.useEffect)(() => {
    const editor = editorRef.current;
    if (!editor)
      return;
    const sanitized = editorImageHtml(value, imageSources ?? {});
    if (editor.innerHTML === sanitized)
      return;
    const next = document.createElement("div");
    next.innerHTML = sanitized;
    const candidate = editor.cloneNode(true);
    const images = [...next.querySelectorAll("img")];
    const updateSources = (container) => {
      container.querySelectorAll("img").forEach((image, index) => {
        var _a;
        const source = (_a = images[index]) == null ? void 0 : _a.getAttribute("src");
        if (source === null || source === void 0)
          image.removeAttribute("src");
        else if (image.getAttribute("src") !== source)
          image.setAttribute("src", source);
      });
    };
    updateSources(candidate);
    if (candidate.innerHTML === sanitized) {
      updateSources(editor);
      return;
    }
    editor.innerHTML = sanitized;
  }, [value, imageSources]);
  const emitValue = () => {
    const editor = editorRef.current;
    if (!editor)
      return;
    for (const font of editor.querySelectorAll('font[size="7"]')) {
      font.style.fontSize = `${pendingFontSizeRef.current}px`;
      font.removeAttribute("size");
    }
    const html = serializeEditorImages(editor);
    onChange({ html, text: htmlToPlainText(html) });
  };
  const runCommand = (command, value2) => {
    var _a, _b;
    (_a = editorRef.current) == null ? void 0 : _a.focus();
    (_b = document.execCommand) == null ? void 0 : _b.call(document, command, false, value2);
    emitValue();
  };
  const insertSoftBreak = () => {
    var _a, _b;
    (_a = editorRef.current) == null ? void 0 : _a.focus();
    (_b = document.execCommand) == null ? void 0 : _b.call(document, "insertHTML", false, "<br>");
    emitValue();
  };
  const setFontSize = (size) => {
    var _a, _b;
    const editor = editorRef.current;
    if (!editor)
      return;
    pendingFontSizeRef.current = size;
    editor.focus();
    for (const font of editor.querySelectorAll('font[size="7"]')) {
      if (!font.style.fontSize)
        font.style.fontSize = "48px";
      font.removeAttribute("size");
    }
    (_a = document.execCommand) == null ? void 0 : _a.call(document, "styleWithCSS", false, "false");
    (_b = document.execCommand) == null ? void 0 : _b.call(document, "fontSize", false, "7");
    emitValue();
  };
  const insertLink = () => {
    const url = window.prompt(labels.link ?? "Insert link", "https://");
    if (url == null ? void 0 : url.trim())
      runCommand("createLink", url.trim());
  };
  const insertImage = () => {
    const url = window.prompt(labels.image ?? "Insert image", "https://");
    if (url == null ? void 0 : url.trim())
      runCommand("insertImage", url.trim());
  };
  const uploadImage = async (file) => {
    if (!onUploadImage)
      return;
    try {
      const image = await onUploadImage(file);
      const editor = editorRef.current;
      if (!editor)
        return;
      editor.focus();
      const selection = window.getSelection();
      const range = selectionRef.current;
      if (range && editor.contains(range.commonAncestorContainer)) {
        selection == null ? void 0 : selection.removeAllRanges();
        selection == null ? void 0 : selection.addRange(range);
      }
      const node = document.createElement("img");
      node.src = image.src;
      node.alt = file.name;
      node.setAttribute("data-mail-cid", image.cid);
      const insertion = (selection == null ? void 0 : selection.rangeCount) ? selection.getRangeAt(0) : void 0;
      if (insertion && editor.contains(insertion.commonAncestorContainer)) {
        insertion.deleteContents();
        insertion.insertNode(node);
        insertion.setStartAfter(node);
        insertion.collapse(true);
      } else
        editor.append(node);
      emitValue();
    } catch {
    } finally {
      if (imageInputRef.current)
        imageInputRef.current.value = "";
    }
  };
  return (0, import_jsx_runtime8.jsxs)("div", { className: "overflow-hidden rounded-lg border bg-background focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50", children: [(0, import_jsx_runtime8.jsxs)("div", { "aria-label": labels.toolbar, className: "flex flex-wrap items-center gap-1 border-b bg-muted/20 p-1", role: "toolbar", children: [(0, import_jsx_runtime8.jsxs)(NativeSelect, { "aria-label": labels.heading ?? "Heading level", className: "h-8 w-auto rounded-md border-0 bg-transparent px-1 pr-6 text-xs", value: heading, disabled, onChange: (event) => {
    if (!editorRef.current)
      return;
    setMailEditorHeading(editorRef.current, event.target.value);
    setHeading(event.target.value);
    emitValue();
  }, title: labels.heading ?? "Heading level", children: [(0, import_jsx_runtime8.jsx)("option", { value: "p", children: labels.normal ?? "Normal" }), (0, import_jsx_runtime8.jsx)("option", { value: "h1", children: labels.heading1 ?? "Heading 1" }), (0, import_jsx_runtime8.jsx)("option", { value: "h2", children: labels.heading2 ?? "Heading 2" }), (0, import_jsx_runtime8.jsx)("option", { value: "h3", children: labels.heading3 ?? "Heading 3" }), (0, import_jsx_runtime8.jsx)("option", { value: "h4", children: labels.heading4 ?? "Heading 4" }), (0, import_jsx_runtime8.jsx)("option", { value: "h5", children: labels.heading5 ?? "Heading 5" }), (0, import_jsx_runtime8.jsx)("option", { value: "h6", children: labels.heading6 ?? "Heading 6" })] }), (0, import_jsx_runtime8.jsx)(NativeSelect, { "aria-label": labels.fontSize ?? "Font size", className: "h-8 w-auto rounded-md border-0 bg-transparent px-1 pr-6 text-xs", defaultValue: "14", disabled, onChange: (event) => setFontSize(event.target.value), title: labels.fontSize ?? "Font size", children: FONT_SIZES.map((size) => (0, import_jsx_runtime8.jsx)("option", { value: String(size), children: size }, size)) }), COMMANDS.map(([command, Icon, label]) => (0, import_jsx_runtime8.jsx)(Button, { "aria-label": labels[label], className: "size-8 px-0", disabled, onMouseDown: (event) => event.preventDefault(), onClick: () => runCommand(command), title: labels[label], type: "button", variant: "ghost", children: (0, import_jsx_runtime8.jsx)(Icon, { "aria-hidden": "true", className: "size-4" }) }, command)), (0, import_jsx_runtime8.jsx)(Button, { "aria-label": labels.link ?? "Insert link", className: "size-8 px-0", disabled, onMouseDown: (event) => event.preventDefault(), onClick: insertLink, title: labels.link ?? "Insert link", type: "button", variant: "ghost", children: (0, import_jsx_runtime8.jsx)(Link2, { "aria-hidden": "true", className: "size-4" }) }), (0, import_jsx_runtime8.jsx)(Button, { "aria-label": labels.image ?? "Insert image", className: "size-8 px-0", disabled, onMouseDown: (event) => event.preventDefault(), onClick: insertImage, title: labels.image ?? "Insert image", type: "button", variant: "ghost", children: (0, import_jsx_runtime8.jsx)(ImagePlus, { "aria-hidden": "true", className: "size-4" }) }), onUploadImage ? (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [(0, import_jsx_runtime8.jsx)("input", { ref: imageInputRef, type: "file", accept: "image/png,image/jpeg,image/gif,image/webp", className: "sr-only", "aria-label": labels.uploadImage ?? "Upload image", disabled, onChange: (event) => {
    var _a;
    const file = (_a = event.target.files) == null ? void 0 : _a[0];
    if (file)
      void uploadImage(file);
  } }), (0, import_jsx_runtime8.jsx)(Button, { "aria-label": labels.uploadImage ?? "Upload image", title: labels.uploadImage ?? "Upload image", type: "button", variant: "ghost", className: "size-8 px-0", disabled, onMouseDown: (event) => event.preventDefault(), onClick: () => {
    var _a;
    const selection = window.getSelection();
    selectionRef.current = (selection == null ? void 0 : selection.rangeCount) ? selection.getRangeAt(0).cloneRange() : void 0;
    (_a = imageInputRef.current) == null ? void 0 : _a.click();
  }, children: (0, import_jsx_runtime8.jsx)(Upload, { "aria-hidden": "true", className: "size-4" }) })] }) : null, insertActions ? (0, import_jsx_runtime8.jsx)("span", { "aria-hidden": "true", className: "mx-1 h-5 w-px bg-border" }) : null, (insertActions == null ? void 0 : insertActions.signature) ? (0, import_jsx_runtime8.jsx)(MailRichTextInsertMenu, { icon: (0, import_jsx_runtime8.jsx)(PenLine, { "aria-hidden": "true", className: "size-3.5" }), menu: insertActions.signature, disabled }) : null, (insertActions == null ? void 0 : insertActions.template) ? (0, import_jsx_runtime8.jsx)(MailRichTextInsertMenu, { icon: (0, import_jsx_runtime8.jsx)(FileText, { "aria-hidden": "true", className: "size-3.5" }), menu: insertActions.template, disabled }) : null] }), (0, import_jsx_runtime8.jsxs)("div", { className: "relative", children: [(0, import_jsx_runtime8.jsx)("div", { "aria-label": ariaLabel, "aria-multiline": "true", className: "min-h-48 px-3 py-2 text-[14px] leading-6 outline-none empty:before:pointer-events-none empty:before:text-muted-foreground empty:before:content-[attr(data-placeholder)] [&>div]:my-0 [&>div+div]:mt-2 [&>p]:my-0 [&>p+p]:mt-2 [&_img]:h-auto [&_img]:max-w-full [&>:first-child]:mt-0 [&>:last-child]:mb-0 [&_h1]:my-2 [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:my-2 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:my-2 [&_h3]:text-xl [&_h3]:font-bold [&_h4]:my-2 [&_h4]:text-lg [&_h4]:font-bold [&_h5]:my-2 [&_h5]:text-base [&_h5]:font-bold [&_h6]:my-2 [&_h6]:text-sm [&_h6]:font-bold", contentEditable: !disabled, "data-placeholder": placeholder, onInput: disabled ? void 0 : emitValue, onKeyDown: disabled ? void 0 : (event) => {
    if (event.key !== "Enter" || !event.shiftKey)
      return;
    event.preventDefault();
    insertSoftBreak();
  }, onPaste: (event) => {
    var _a, _b;
    if (disabled)
      return;
    event.preventDefault();
    const html = sanitizeMailHtml(event.clipboardData.getData("text/html"));
    if (html)
      (_a = document.execCommand) == null ? void 0 : _a.call(document, "insertHTML", false, html);
    else
      (_b = document.execCommand) == null ? void 0 : _b.call(document, "insertText", false, event.clipboardData.getData("text/plain"));
    emitValue();
  }, ref: editorRef, role: "textbox", suppressContentEditableWarning: true }), (0, import_jsx_runtime8.jsx)(MailImageResizer, { editorRef, disabled, label: labels.resizeImage ?? "Resize image", deleteLabel: labels.deleteImage ?? "Delete image", onCommit: emitValue })] })] });
}
function MailRichTextInsertMenu({ disabled = false, icon, menu }) {
  return (0, import_jsx_runtime8.jsxs)(DropdownMenu, { children: [(0, import_jsx_runtime8.jsxs)(DropdownMenuTrigger, { onMouseDown: (event) => event.preventDefault(), disabled, render: (0, import_jsx_runtime8.jsx)(Button, { "aria-label": menu.label, className: "h-8 px-2 text-xs", disabled, title: menu.label, type: "button", variant: "ghost" }), children: [icon, (0, import_jsx_runtime8.jsx)("span", { children: menu.label })] }), (0, import_jsx_runtime8.jsx)(DropdownMenuContent, { align: "start", className: "max-w-72", children: menu.options.length === 0 ? (0, import_jsx_runtime8.jsx)(DropdownMenuItem, { disabled: true, children: menu.emptyLabel ?? menu.label }) : menu.options.map((option) => (0, import_jsx_runtime8.jsxs)(DropdownMenuItem, { onClick: () => menu.onSelect(option.id), children: [(0, import_jsx_runtime8.jsx)("span", { "aria-hidden": "true", className: "flex size-4 shrink-0 items-center justify-center text-primary", children: menu.selectedId === option.id ? "✓" : null }), (0, import_jsx_runtime8.jsx)("span", { className: "truncate", children: option.label })] }, option.id)) })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-signature-manager.js
var EMPTY_SIGNATURE = {
  name: "",
  text: "",
  html: "",
  isDefault: false
};
function MailSignatureManager({ accounts, onError }) {
  var _a;
  const mail = useMailClient();
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const [signaturesByAccount, setSignaturesByAccount] = (0, import_react5.useState)({});
  const [selectedAccountId, setSelectedAccountId] = (0, import_react5.useState)();
  const [draft, setDraft] = (0, import_react5.useState)(EMPTY_SIGNATURE);
  const [loading, setLoading] = (0, import_react5.useState)(false);
  const [busy, setBusy] = (0, import_react5.useState)(false);
  const [signatureToDelete, setSignatureToDelete] = (0, import_react5.useState)();
  const [deleteError, setDeleteError] = (0, import_react5.useState)();
  const [collapsedAccountIds, setCollapsedAccountIds] = (0, import_react5.useState)(() => /* @__PURE__ */ new Set());
  const showError = (0, import_react5.useCallback)((cause) => onError(mailErrorMessage(cause, t("errors.requestFailed", { defaultValue: "Mail request failed." }))), [onError, t]);
  const loadSignatures = (0, import_react5.useCallback)(() => {
    setLoading(true);
    void Promise.all(accounts.map(async (account) => [account.id, await mail.listSignatures(account.id)])).then((entries) => {
      setSignaturesByAccount(Object.fromEntries(entries));
    }).catch(showError).finally(() => setLoading(false));
  }, [accounts, mail, showError]);
  (0, import_react5.useEffect)(() => {
    void Promise.resolve().then(loadSignatures);
  }, [loadSignatures]);
  const activeAccountId = accounts.some((account) => account.id === selectedAccountId) ? selectedAccountId : (_a = accounts[0]) == null ? void 0 : _a.id;
  const selectedAccount = accounts.find((account) => account.id === activeAccountId);
  const selectedSignatures = selectedAccount ? signaturesByAccount[selectedAccount.id] ?? [] : [];
  const selectedSignature = draft.id ? selectedSignatures.find((signature) => signature.id === draft.id) : void 0;
  const isEditing = selectedSignature !== void 0;
  const signatureCount = accounts.reduce((count, account) => {
    var _a2;
    return count + (((_a2 = signaturesByAccount[account.id]) == null ? void 0 : _a2.length) ?? 0);
  }, 0);
  const resetDraft = () => {
    setDraft(EMPTY_SIGNATURE);
  };
  const toggleAccount = (accountId) => {
    setCollapsedAccountIds((current) => {
      const next = new Set(current);
      if (next.has(accountId)) {
        next.delete(accountId);
      } else {
        next.add(accountId);
      }
      return next;
    });
  };
  const selectAccount = (accountId) => {
    setSelectedAccountId(accountId);
    setDraft(EMPTY_SIGNATURE);
  };
  const selectSignature = (account, signature) => {
    setSelectedAccountId(account.id);
    setDraft({
      id: signature.id,
      name: signature.name,
      text: signature.text,
      html: signature.html ?? plainTextToMailHtml(signature.text),
      isDefault: signature.isDefault
    });
  };
  const updateSavedSignature = (accountId, saved) => {
    setSignaturesByAccount((current) => {
      const currentSignatures = current[accountId] ?? [];
      const nextSignatures = currentSignatures.some((signature) => signature.id === saved.id) ? currentSignatures.map((signature) => signature.id === saved.id ? saved : signature) : [...currentSignatures, saved];
      return {
        ...current,
        [accountId]: saved.isDefault ? nextSignatures.map((signature) => ({
          ...signature,
          isDefault: signature.id === saved.id
        })) : nextSignatures
      };
    });
  };
  const save = () => {
    if (!selectedAccount || !draft.name.trim() || busy)
      return;
    const isDefault = draft.isDefault;
    setBusy(true);
    const input = {
      accountId: selectedAccount.id,
      name: draft.name.trim(),
      text: draft.text,
      html: draft.html,
      isDefault,
      ...selectedSignature ? { id: selectedSignature.id } : {}
    };
    void mail.saveSignature(input).then((saved) => {
      updateSavedSignature(selectedAccount.id, saved);
      resetDraft();
      loadSignatures();
    }).catch(showError).finally(() => setBusy(false));
  };
  const toggleDefault = (account, signature) => {
    if (busy)
      return;
    setBusy(true);
    void mail.saveSignature({
      accountId: account.id,
      id: signature.id,
      name: signature.name,
      text: signature.text,
      html: signature.html,
      isDefault: !signature.isDefault
    }).then((saved) => {
      updateSavedSignature(account.id, saved);
      setDraft((current) => current.id === saved.id ? {
        id: saved.id,
        name: saved.name,
        text: saved.text,
        html: saved.html ?? plainTextToMailHtml(saved.text),
        isDefault: saved.isDefault
      } : current);
      loadSignatures();
    }).catch(showError).finally(() => setBusy(false));
  };
  const confirmDelete = () => {
    const signature = signatureToDelete;
    if (!signature || busy)
      return;
    setDeleteError(void 0);
    setBusy(true);
    void mail.deleteSignature(signature.accountId, signature.id).then(() => {
      if (draft.id === signature.id)
        resetDraft();
      setSignatureToDelete(void 0);
      loadSignatures();
    }).catch((cause) => setDeleteError(mailErrorMessage(cause, t("errors.requestFailed", { defaultValue: "Mail request failed." })))).finally(() => setBusy(false));
  };
  return (0, import_jsx_runtime9.jsxs)("div", { className: "grid min-h-0 w-full gap-4 lg:h-full lg:grid-cols-[18rem_minmax(0,1fr)]", children: [(0, import_jsx_runtime9.jsxs)(Card, { className: "flex min-h-0 flex-col overflow-hidden rounded-2xl bg-background shadow-sm", children: [(0, import_jsx_runtime9.jsxs)("div", { className: "flex shrink-0 items-center justify-between gap-3 border-b bg-muted/20 px-4 py-3", children: [(0, import_jsx_runtime9.jsxs)("div", { className: "flex min-w-0 items-center gap-2", children: [(0, import_jsx_runtime9.jsx)("span", { className: "grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary", children: (0, import_jsx_runtime9.jsx)(PenLine, { "aria-hidden": "true", className: "size-4" }) }), (0, import_jsx_runtime9.jsx)("span", { className: "sr-only", children: t("settings.identities.list", { defaultValue: "Signatures" }) })] }), (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center gap-2", children: [(0, import_jsx_runtime9.jsx)("span", { className: "inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full border bg-background px-2 text-xs font-semibold", children: signatureCount }), (0, import_jsx_runtime9.jsxs)(Button, { className: "h-8 shrink-0 px-3 text-xs", disabled: busy || !selectedAccount, onClick: resetDraft, type: "button", variant: "outline", children: [(0, import_jsx_runtime9.jsx)(Plus, { "aria-hidden": "true", className: "size-3.5" }), t("settings.identities.new", { defaultValue: "New signature" })] })] })] }), loading ? (0, import_jsx_runtime9.jsx)("p", { className: "p-4 text-sm text-muted-foreground", children: t("settings.identities.loading", {
    defaultValue: "Loading signatures…"
  }) }) : accounts.length === 0 ? (0, import_jsx_runtime9.jsx)("div", { className: "grid min-h-48 flex-1 place-items-center p-4 text-center", children: (0, import_jsx_runtime9.jsxs)("div", { children: [(0, import_jsx_runtime9.jsx)("span", { className: "mx-auto grid size-10 place-items-center rounded-full bg-muted text-muted-foreground", children: (0, import_jsx_runtime9.jsx)(PenLine, { "aria-hidden": "true", className: "size-4" }) }), (0, import_jsx_runtime9.jsx)("p", { className: "mt-3 text-sm font-medium", children: t("settings.accounts.emptyTitle", {
    defaultValue: "No accounts connected."
  }) })] }) }) : (0, import_jsx_runtime9.jsx)("div", { "aria-label": t("settings.identities.list", {
    defaultValue: "Signatures"
  }), className: "min-h-0 flex-1 divide-y overflow-y-auto overscroll-contain", role: "region", children: accounts.map((account) => {
    const signatures = signaturesByAccount[account.id] ?? [];
    const collapsed = collapsedAccountIds.has(account.id);
    const accountPanelId = `mail-signatures-account-${encodeURIComponent(account.id)}`;
    return (0, import_jsx_runtime9.jsxs)("div", { children: [(0, import_jsx_runtime9.jsxs)(Button, { "aria-controls": accountPanelId, "aria-expanded": !collapsed, className: "h-auto w-full justify-between gap-3 border-0 bg-muted/20 px-4 py-2.5 text-left font-normal hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-inset", onClick: () => toggleAccount(account.id), type: "button", variant: "ghost", children: [(0, import_jsx_runtime9.jsxs)("span", { className: "flex min-w-0 items-center gap-2", children: [(0, import_jsx_runtime9.jsx)("span", { className: "grid size-7 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary", children: (0, import_jsx_runtime9.jsx)(Mail, { "aria-hidden": "true", className: "size-3.5" }) }), (0, import_jsx_runtime9.jsxs)("span", { className: "min-w-0", children: [(0, import_jsx_runtime9.jsx)("span", { className: "block truncate text-xs font-medium", children: account.address }), (0, import_jsx_runtime9.jsx)("span", { className: "block truncate text-[11px] text-muted-foreground", children: account.displayName || account.provider.name })] })] }), (0, import_jsx_runtime9.jsxs)("span", { className: "flex shrink-0 items-center gap-2", children: [(0, import_jsx_runtime9.jsx)("span", { className: "text-xs text-muted-foreground", children: signatures.length }), (0, import_jsx_runtime9.jsx)(ChevronDown, { "aria-hidden": "true", className: cn("size-4 transition-transform", !collapsed && "rotate-180") })] })] }), (0, import_jsx_runtime9.jsx)("div", { className: "divide-y", hidden: collapsed, id: accountPanelId, children: signatures.length === 0 ? (0, import_jsx_runtime9.jsx)("p", { className: "px-4 py-3 text-xs text-muted-foreground", children: t("settings.identities.empty", {
      defaultValue: "No signatures yet."
    }) }) : signatures.map((signature) => {
      const selected = draft.id === signature.id;
      return (0, import_jsx_runtime9.jsxs)(MailManagementListItem, { onSelect: () => selectSignature(account, signature), selected, actions: (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [signature.isDefault ? (0, import_jsx_runtime9.jsx)(Button, { "aria-label": t("settings.identities.clearDefault", {
        defaultValue: "Clear default"
      }), className: "h-auto shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] text-primary hover:bg-primary/20 focus-visible:ring-2", disabled: busy, onClick: () => toggleDefault(account, signature), title: t("settings.identities.clearDefault", {
        defaultValue: "Clear default"
      }), type: "button", variant: "ghost", children: t("settings.identities.default", {
        defaultValue: "Default"
      }) }) : (0, import_jsx_runtime9.jsx)(Button, { className: "h-auto shrink-0 border-0 px-1 py-1 text-xs font-normal text-muted-foreground underline-offset-4 hover:bg-transparent hover:text-primary hover:underline", disabled: busy, onClick: () => toggleDefault(account, signature), type: "button", variant: "ghost", children: t("settings.identities.makeDefault", {
        defaultValue: "Make default"
      }) }), (0, import_jsx_runtime9.jsx)(Button, { "aria-label": t("settings.identities.delete", {
        defaultValue: "Delete signature"
      }), className: "size-8 shrink-0 p-0", disabled: busy, onClick: () => {
        setDeleteError(void 0);
        setSignatureToDelete(signature);
      }, type: "button", variant: "ghost", children: (0, import_jsx_runtime9.jsx)(Trash2, { "aria-hidden": "true", className: "size-3.5" }) })] }), children: [(0, import_jsx_runtime9.jsx)(PenLine, { "aria-hidden": "true", className: "size-3.5 shrink-0 text-muted-foreground" }), (0, import_jsx_runtime9.jsx)("span", { className: "min-w-0 flex-1 truncate text-sm font-medium", children: signature.name })] }, signature.id);
    }) })] }, account.id);
  }) })] }), (0, import_jsx_runtime9.jsxs)(Card, { className: "min-h-0 space-y-5 overflow-y-auto p-5", children: [(0, import_jsx_runtime9.jsx)("div", { className: "flex shrink-0 items-start justify-between gap-3", children: (0, import_jsx_runtime9.jsxs)("div", { children: [(0, import_jsx_runtime9.jsx)("p", { className: "text-xs font-medium tracking-wide text-muted-foreground uppercase", children: t("settings.identities.formEyebrow", {
    defaultValue: "Signature setup"
  }) }), (0, import_jsx_runtime9.jsx)("h2", { className: "mt-1 font-semibold", children: t(isEditing ? "settings.identities.edit" : "settings.identities.new", {
    defaultValue: isEditing ? "Edit signature" : "New signature"
  }) })] }) }), (0, import_jsx_runtime9.jsxs)("div", { className: "grid gap-2", children: [(0, import_jsx_runtime9.jsx)("label", { className: "text-sm font-medium", htmlFor: "mail-signature-account", children: t("settings.identities.account", {
    defaultValue: "Mail account"
  }) }), (0, import_jsx_runtime9.jsxs)(NativeSelect, { disabled: busy || accounts.length === 0, id: "mail-signature-account", onChange: (event) => selectAccount(event.target.value), value: activeAccountId ?? "", children: [(0, import_jsx_runtime9.jsx)("option", { disabled: true, value: "", children: t("settings.identities.chooseAccount", {
    defaultValue: "Select a mail account"
  }) }), accounts.map((account) => (0, import_jsx_runtime9.jsx)("option", { value: account.id, children: account.displayName ? `${account.displayName} · ${account.address}` : account.address }, account.id))] })] }), (0, import_jsx_runtime9.jsxs)("div", { className: "grid gap-2", children: [(0, import_jsx_runtime9.jsx)("label", { className: "text-sm font-medium", htmlFor: "mail-signature-name", children: t("settings.identities.name", {
    defaultValue: "Signature name"
  }) }), (0, import_jsx_runtime9.jsx)(Input, { disabled: busy || !selectedAccount, id: "mail-signature-name", onChange: (event) => setDraft((current) => ({
    ...current,
    name: event.target.value
  })), placeholder: t("settings.identities.name", {
    defaultValue: "Signature name"
  }), value: draft.name })] }), (0, import_jsx_runtime9.jsxs)("div", { className: "grid gap-2", children: [(0, import_jsx_runtime9.jsx)("label", { className: "text-sm font-medium", htmlFor: "mail-signature-editor", children: t("settings.identities.signatureFor", {
    defaultValue: "Signature content"
  }) }), (0, import_jsx_runtime9.jsx)(MailRichTextEditor, { ariaLabel: t("settings.identities.signatureFor", {
    defaultValue: "Signature content"
  }), disabled: busy || !selectedAccount, labels: mailEditorLabels(t), onChange: (value) => setDraft((current) => ({
    ...current,
    html: value.html,
    text: value.text
  })), placeholder: t("settings.identities.signaturePlaceholder", {
    defaultValue: "Signature appended to outgoing messages"
  }), value: draft.html })] }), (0, import_jsx_runtime9.jsx)(MailManagementFormActions, { editing: isEditing, busy, disabled: !selectedAccount || !draft.name.trim(), submitLabel: t(isEditing ? "settings.identities.save" : "settings.identities.add", {
    defaultValue: isEditing ? "Save signature" : "Add signature"
  }), savingLabel: t("settings.identities.saving", {
    defaultValue: "Saving…"
  }), cancelLabel: t("settings.identities.cancel", {
    defaultValue: "Cancel"
  }), onSubmit: save, onCancel: resetDraft })] }), (0, import_jsx_runtime9.jsx)(Dialog, { open: Boolean(signatureToDelete), onOpenChange: (open) => {
    if (!open && !busy)
      setSignatureToDelete(void 0);
  }, children: (0, import_jsx_runtime9.jsxs)(DialogContent, { closeLabel: t("settings.identities.close", { defaultValue: "Close" }), children: [(0, import_jsx_runtime9.jsxs)(DialogHeader, { children: [(0, import_jsx_runtime9.jsx)(DialogTitle, { children: t("settings.identities.deleteTitle", {
    defaultValue: "Delete signature?"
  }) }), (0, import_jsx_runtime9.jsx)(DialogDescription, { children: t("settings.identities.deleteDescription", {
    defaultValue: "This permanently deletes the signature. This action cannot be undone."
  }) })] }), (0, import_jsx_runtime9.jsx)("p", { className: "mt-4 text-sm font-medium break-words", children: signatureToDelete == null ? void 0 : signatureToDelete.name }), deleteError ? (0, import_jsx_runtime9.jsx)("p", { role: "alert", className: "mt-4 text-sm text-destructive", children: deleteError }) : null, (0, import_jsx_runtime9.jsxs)(DialogFooter, { children: [(0, import_jsx_runtime9.jsx)(Button, { disabled: busy, onClick: () => setSignatureToDelete(void 0), type: "button", variant: "outline", children: t("settings.identities.cancel", { defaultValue: "Cancel" }) }), (0, import_jsx_runtime9.jsxs)(Button, { disabled: busy, onClick: confirmDelete, type: "button", variant: "destructive", children: [(0, import_jsx_runtime9.jsx)(Trash2, { "aria-hidden": "true", className: "size-4" }), busy ? t("settings.identities.deleting", {
    defaultValue: "Deleting…"
  }) : t("settings.identities.delete", {
    defaultValue: "Delete signature"
  })] })] })] }) })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-template-manager.js
var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1);
var import_react6 = __toESM(require_react(), 1);
var EMPTY_TEMPLATE = {
  name: "",
  subject: "",
  text: "",
  html: ""
};
function MailTemplateManager() {
  const mail = useMailClient();
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const [templates, setTemplates] = (0, import_react6.useState)([]);
  const [draft, setDraft] = (0, import_react6.useState)(EMPTY_TEMPLATE);
  const [loading, setLoading] = (0, import_react6.useState)(false);
  const [busy, setBusy] = (0, import_react6.useState)(false);
  const [templateToDelete, setTemplateToDelete] = (0, import_react6.useState)();
  const [deleteError, setDeleteError] = (0, import_react6.useState)();
  const [error, setError] = (0, import_react6.useState)();
  const showError = (0, import_react6.useCallback)((cause) => setError(mailErrorMessage(cause, t("errors.requestFailed", { defaultValue: "Mail request failed." }))), [t]);
  const refresh = (0, import_react6.useCallback)(() => {
    setLoading(true);
    setError(void 0);
    void mail.listTemplates().then((nextTemplates) => setTemplates([...nextTemplates].sort(compareTemplates))).catch(showError).finally(() => setLoading(false));
  }, [mail, showError]);
  (0, import_react6.useEffect)(() => {
    void Promise.resolve().then(refresh);
  }, [refresh]);
  const save = () => {
    if (!draft.name.trim() || busy)
      return;
    setBusy(true);
    setError(void 0);
    void mail.saveTemplate(draft).then(() => {
      setDraft(EMPTY_TEMPLATE);
      refresh();
    }).catch(showError).finally(() => setBusy(false));
  };
  const confirmDelete = () => {
    const templateId = templateToDelete == null ? void 0 : templateToDelete.id;
    if (!templateId || busy)
      return;
    setBusy(true);
    setDeleteError(void 0);
    void mail.deleteTemplate(templateId).then(() => {
      if (draft.id === templateId)
        setDraft(EMPTY_TEMPLATE);
      setTemplateToDelete(void 0);
      refresh();
    }).catch((cause) => setDeleteError(mailErrorMessage(cause, t("errors.requestFailed", { defaultValue: "Mail request failed." })))).finally(() => setBusy(false));
  };
  const selectTemplate = (template) => {
    setDraft({
      id: template.id,
      name: template.name,
      subject: template.subject,
      text: template.text ?? "",
      html: template.html || plainTextToMailHtml(template.text ?? "")
    });
    setError(void 0);
  };
  const resetDraft = () => {
    setDraft(EMPTY_TEMPLATE);
    setError(void 0);
  };
  return (0, import_jsx_runtime10.jsxs)("div", { className: "grid min-h-0 w-full gap-4 lg:h-full lg:grid-cols-[18rem_minmax(0,1fr)]", children: [(0, import_jsx_runtime10.jsxs)(Card, { className: "flex min-h-0 flex-col overflow-hidden rounded-2xl bg-background shadow-sm", children: [(0, import_jsx_runtime10.jsxs)("div", { className: "flex shrink-0 items-center justify-between gap-3 border-b bg-muted/20 px-4 py-3", children: [(0, import_jsx_runtime10.jsxs)("div", { className: "flex min-w-0 items-center gap-2", children: [(0, import_jsx_runtime10.jsx)("span", { className: "grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary", children: (0, import_jsx_runtime10.jsx)(FileText, { "aria-hidden": "true", className: "size-4" }) }), (0, import_jsx_runtime10.jsx)("span", { className: "sr-only", children: t("templates.list", { defaultValue: "Templates" }) })] }), (0, import_jsx_runtime10.jsxs)("div", { className: "flex items-center gap-2", children: [(0, import_jsx_runtime10.jsx)("span", { className: "inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full border bg-background px-2 text-xs font-semibold", children: templates.length }), (0, import_jsx_runtime10.jsxs)(Button, { className: "h-8 shrink-0 px-3 text-xs", disabled: busy, onClick: resetDraft, type: "button", variant: "outline", children: [(0, import_jsx_runtime10.jsx)(Plus, { "aria-hidden": "true", className: "size-3.5" }), t("templates.new", { defaultValue: "New template" })] })] })] }), error ? (0, import_jsx_runtime10.jsx)("p", { className: "border-b border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive", children: error }) : null, loading ? (0, import_jsx_runtime10.jsx)("p", { className: "p-4 text-sm text-muted-foreground", children: t("templates.loading", { defaultValue: "Loading templates…" }) }) : templates.length === 0 ? (0, import_jsx_runtime10.jsx)("div", { className: "grid min-h-48 place-items-center p-4 text-center", children: (0, import_jsx_runtime10.jsxs)("div", { children: [(0, import_jsx_runtime10.jsx)("span", { className: "mx-auto grid size-10 place-items-center rounded-full bg-muted text-muted-foreground", children: (0, import_jsx_runtime10.jsx)(FileText, { "aria-hidden": "true", className: "size-4" }) }), (0, import_jsx_runtime10.jsx)("p", { className: "mt-3 text-sm font-medium", children: t("templates.empty", { defaultValue: "No templates yet." }) }), (0, import_jsx_runtime10.jsx)("p", { className: "mt-1 text-xs text-muted-foreground", children: t("templates.emptyHint", {
    defaultValue: "Create one to reuse it in the composer."
  }) })] }) }) : (0, import_jsx_runtime10.jsx)("div", { "aria-label": t("templates.list", { defaultValue: "Templates" }), className: "min-h-0 flex-1 divide-y overflow-y-auto overscroll-contain", role: "region", children: templates.map((template) => (0, import_jsx_runtime10.jsxs)(MailManagementListItem, { onSelect: () => selectTemplate(template), selected: draft.id === template.id, actions: (0, import_jsx_runtime10.jsx)(Button, { "aria-label": t("templates.deleteAction", {
    name: template.name,
    defaultValue: `Delete ${template.name}`
  }), className: "size-8 p-0", disabled: busy, onClick: () => {
    setDeleteError(void 0);
    setTemplateToDelete(template);
  }, type: "button", variant: "ghost", children: (0, import_jsx_runtime10.jsx)(Trash2, { "aria-hidden": "true", className: "size-3.5" }) }), children: [(0, import_jsx_runtime10.jsx)("span", { className: "grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground", children: (0, import_jsx_runtime10.jsx)(FileText, { "aria-hidden": "true", className: "size-4" }) }), (0, import_jsx_runtime10.jsxs)("span", { className: "min-w-0 flex-1", children: [(0, import_jsx_runtime10.jsx)("span", { className: "block truncate font-medium", children: template.name }), (0, import_jsx_runtime10.jsx)("span", { className: "block truncate text-xs text-muted-foreground", children: template.subject })] })] }, template.id)) })] }), (0, import_jsx_runtime10.jsxs)(Card, { className: "min-h-0 space-y-5 overflow-y-auto p-5", children: [(0, import_jsx_runtime10.jsx)("div", { className: "flex items-start justify-between gap-3", children: (0, import_jsx_runtime10.jsxs)("div", { children: [(0, import_jsx_runtime10.jsx)("p", { className: "text-xs font-medium tracking-wide text-muted-foreground uppercase", children: t("templates.formEyebrow", {
    defaultValue: "Template setup"
  }) }), (0, import_jsx_runtime10.jsx)("h2", { className: "mt-1 font-semibold", children: t(draft.id ? "templates.edit" : "templates.new", {
    defaultValue: draft.id ? "Edit template" : "New template"
  }) })] }) }), (0, import_jsx_runtime10.jsxs)("div", { className: "grid gap-2", children: [(0, import_jsx_runtime10.jsx)("label", { className: "text-sm font-medium", htmlFor: "mail-template-name", children: t("templates.name", { defaultValue: "Template name" }) }), (0, import_jsx_runtime10.jsx)(Input, { disabled: busy, id: "mail-template-name", onChange: (event) => setDraft((current) => ({
    ...current,
    name: event.target.value
  })), placeholder: t("templates.name", {
    defaultValue: "Template name"
  }), value: draft.name })] }), (0, import_jsx_runtime10.jsxs)("div", { className: "grid gap-2", children: [(0, import_jsx_runtime10.jsx)("label", { className: "text-sm font-medium", htmlFor: "mail-template-subject", children: t("workspace.subject", { defaultValue: "Subject" }) }), (0, import_jsx_runtime10.jsx)(Input, { disabled: busy, id: "mail-template-subject", onChange: (event) => setDraft((current) => ({
    ...current,
    subject: event.target.value
  })), placeholder: t("workspace.subject", { defaultValue: "Subject" }), value: draft.subject })] }), (0, import_jsx_runtime10.jsx)("p", { className: "text-xs text-muted-foreground", children: t("templates.variablesHelp", {
    defaultValue: "Use placeholders such as {{record.customer.name}}. The page embedding this component must provide the corresponding data; unmatched placeholders remain unchanged."
  }) }), (0, import_jsx_runtime10.jsx)(MailRichTextEditor, { ariaLabel: t("workspace.messageBodyLabel", {
    defaultValue: "Message body"
  }), disabled: busy, labels: mailEditorLabels(t), onChange: (value) => setDraft((current) => ({
    ...current,
    text: value.text,
    html: value.html
  })), placeholder: t("workspace.messageBody", {
    defaultValue: "Write a message…"
  }), value: draft.html }), (0, import_jsx_runtime10.jsx)(MailManagementFormActions, { editing: Boolean(draft.id), busy, disabled: !draft.name.trim(), submitLabel: t(draft.id ? "templates.save" : "templates.add", {
    defaultValue: draft.id ? "Save template" : "Add template"
  }), savingLabel: t("templates.saving", { defaultValue: "Saving…" }), cancelLabel: t("templates.cancel", { defaultValue: "Cancel" }), onSubmit: save, onCancel: resetDraft })] }), (0, import_jsx_runtime10.jsx)(Dialog, { open: Boolean(templateToDelete), onOpenChange: (open) => {
    if (!open && !busy)
      setTemplateToDelete(void 0);
  }, children: (0, import_jsx_runtime10.jsxs)(DialogContent, { closeLabel: t("templates.close", { defaultValue: "Close" }), children: [(0, import_jsx_runtime10.jsxs)(DialogHeader, { children: [(0, import_jsx_runtime10.jsx)(DialogTitle, { children: t("templates.deleteTitle", { defaultValue: "Delete template?" }) }), (0, import_jsx_runtime10.jsx)(DialogDescription, { children: t("templates.deleteDescription", {
    defaultValue: "This permanently deletes the template. This action cannot be undone."
  }) })] }), (0, import_jsx_runtime10.jsx)("p", { className: "mt-4 text-sm font-medium break-words", children: templateToDelete == null ? void 0 : templateToDelete.name }), deleteError ? (0, import_jsx_runtime10.jsx)("p", { role: "alert", className: "mt-4 text-sm text-destructive", children: deleteError }) : null, (0, import_jsx_runtime10.jsxs)(DialogFooter, { children: [(0, import_jsx_runtime10.jsx)(Button, { disabled: busy, onClick: () => setTemplateToDelete(void 0), type: "button", variant: "outline", children: t("templates.cancel", { defaultValue: "Cancel" }) }), (0, import_jsx_runtime10.jsxs)(Button, { disabled: busy, onClick: confirmDelete, type: "button", variant: "destructive", children: [(0, import_jsx_runtime10.jsx)(Trash2, { "aria-hidden": "true", className: "size-4" }), busy ? t("templates.deleting", { defaultValue: "Deleting…" }) : t("templates.delete", { defaultValue: "Delete template" })] })] })] }) })] });
}
function compareTemplates(left, right) {
  return left.name.localeCompare(right.name);
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-account-card.js
var import_jsx_runtime11 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-account-connector.js
var import_jsx_runtime12 = __toESM(require_jsx_runtime(), 1);
var import_react8 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-slot-boundary.js
var import_react7 = __toESM(require_react(), 1);
var MailSlotBoundary = class extends import_react7.Component {
  constructor() {
    super(...arguments);
    __publicField(this, "state", { failed: false });
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(_error, _info) {
    console.error("A component registered in a Mail slot failed to render.");
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
};

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-account-connector.js
function MailAccountConnector({ providers, credentialDefaults, connectedAccountCount, connectingProviderName, labels, onConnect, onConnectCredentials, receivedAfter = "", onConnected }) {
  const providerTypes = useMailExtensions().providerTypes;
  const titleOf = (provider) => {
    var _a;
    return ((_a = providerTypes.get(provider.type)) == null ? void 0 : _a.title) ?? provider.label;
  };
  const usernameDescriptionId = (0, import_react8.useId)();
  const [selectedKey, setSelectedKey] = (0, import_react8.useState)("");
  const [address, setAddress] = (0, import_react8.useState)("");
  const [username, setUsername] = (0, import_react8.useState)((credentialDefaults == null ? void 0 : credentialDefaults.username) ?? "");
  const [password, setPassword] = (0, import_react8.useState)((credentialDefaults == null ? void 0 : credentialDefaults.password) ?? "");
  const [displayName, setDisplayName] = (0, import_react8.useState)("");
  const selectedProvider = (0, import_react8.useMemo)(() => providers.find((provider) => providerKey(provider) === selectedKey), [providers, selectedKey]);
  const connecting = selectedProvider !== void 0 && selectedProvider.name === connectingProviderName;
  const providerConfigured = (selectedProvider == null ? void 0 : selectedProvider.configured) !== false;
  const capabilities = selectedProvider ? Object.entries(selectedProvider.capabilities).filter(([, enabled]) => enabled).map(([name]) => name) : [];
  const registered = selectedProvider ? providerTypes.get(selectedProvider.type) : void 0;
  const CustomConnect = providerConfigured ? registered == null ? void 0 : registered.connect : void 0;
  const Icon = registered == null ? void 0 : registered.icon;
  const usesCredentials = !CustomConnect && (selectedProvider == null ? void 0 : selectedProvider.connection) === "credentials";
  const credentialsReady = address.trim().length > 0 && password.length > 0 && onConnectCredentials !== void 0;
  return (0, import_jsx_runtime12.jsxs)("div", { className: "space-y-4", children: [(0, import_jsx_runtime12.jsxs)("div", { className: "grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end", children: [(0, import_jsx_runtime12.jsxs)("label", { className: "grid gap-2 text-sm font-medium", children: [(0, import_jsx_runtime12.jsx)("span", { children: labels.accountType }), (0, import_jsx_runtime12.jsxs)(NativeSelect, { onChange: (event) => {
    setSelectedKey(event.target.value);
    setAddress("");
    setUsername((credentialDefaults == null ? void 0 : credentialDefaults.username) ?? "");
    setPassword((credentialDefaults == null ? void 0 : credentialDefaults.password) ?? "");
    setDisplayName("");
  }, value: selectedKey, children: [(0, import_jsx_runtime12.jsx)("option", { value: "", children: labels.chooseAccountType }), providers.map((provider) => (0, import_jsx_runtime12.jsxs)("option", { value: providerKey(provider), children: [titleOf(provider), provider.name === provider.type ? "" : ` · ${provider.name}`, provider.configured === false ? ` · ${labels.configurationRequired}` : ""] }, providerKey(provider)))] })] }), CustomConnect ? null : (0, import_jsx_runtime12.jsxs)(Button, { disabled: !selectedProvider || !providerConfigured || connecting || usesCredentials && !credentialsReady, onClick: () => {
    if (!selectedProvider)
      return;
    if (usesCredentials) {
      onConnectCredentials == null ? void 0 : onConnectCredentials(selectedProvider, {
        address: address.trim(),
        username: username.trim(),
        password,
        displayName: displayName.trim() || void 0
      });
    } else {
      onConnect(selectedProvider);
    }
  }, children: [(0, import_jsx_runtime12.jsx)(Link2, { "aria-hidden": "true", className: "size-4" }), connecting ? labels.connecting : labels.connect] })] }), CustomConnect && selectedProvider ? (0, import_jsx_runtime12.jsx)(MailSlotBoundary, { children: (0, import_jsx_runtime12.jsx)(CustomConnect, { provider: selectedProvider, receivedAfter, onConnected: (account) => onConnected == null ? void 0 : onConnected(account) }) }) : null, usesCredentials && providerConfigured ? (0, import_jsx_runtime12.jsxs)("div", { className: "grid items-start gap-3 sm:grid-cols-2", children: [(0, import_jsx_runtime12.jsxs)("label", { className: "grid gap-2 text-sm font-medium", children: [(0, import_jsx_runtime12.jsx)("span", { children: labels.emailAddress ?? "Email address" }), (0, import_jsx_runtime12.jsx)(Input, { autoComplete: "email", onChange: (event) => setAddress(event.target.value), value: address })] }), (0, import_jsx_runtime12.jsxs)("div", { className: "grid gap-2", children: [(0, import_jsx_runtime12.jsxs)("label", { className: "grid gap-2 text-sm font-medium", children: [(0, import_jsx_runtime12.jsx)("span", { children: labels.username ?? "Username (optional)" }), (0, import_jsx_runtime12.jsx)(Input, { "aria-describedby": usernameDescriptionId, autoComplete: "username", onChange: (event) => setUsername(event.target.value), value: username })] }), (0, import_jsx_runtime12.jsx)("p", { className: "text-xs text-muted-foreground", id: usernameDescriptionId, children: labels.usernameDescription ?? "Usually your email address. Leave blank to use the email address you entered." })] }), (0, import_jsx_runtime12.jsxs)("label", { className: "grid gap-2 text-sm font-medium", children: [(0, import_jsx_runtime12.jsx)("span", { children: labels.password ?? "Password" }), (0, import_jsx_runtime12.jsx)(Input, { autoComplete: "current-password", onChange: (event) => setPassword(event.target.value), type: "password", value: password })] }), (0, import_jsx_runtime12.jsxs)("label", { className: "grid gap-2 text-sm font-medium", children: [(0, import_jsx_runtime12.jsx)("span", { children: labels.displayName ?? "Sender name (optional)" }), (0, import_jsx_runtime12.jsx)(Input, { autoComplete: "name", onChange: (event) => setDisplayName(event.target.value), value: displayName })] })] }) : null, selectedProvider ? (0, import_jsx_runtime12.jsx)("div", { className: "rounded-lg border bg-muted/20 p-4", children: (0, import_jsx_runtime12.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [(0, import_jsx_runtime12.jsxs)("div", { className: "flex items-center gap-3", children: [Icon ? (0, import_jsx_runtime12.jsx)(Icon, { className: "size-5 shrink-0 text-muted-foreground" }) : null, (0, import_jsx_runtime12.jsxs)("div", { children: [(0, import_jsx_runtime12.jsx)("p", { className: "font-medium", children: titleOf(selectedProvider) }), (0, import_jsx_runtime12.jsx)("p", { className: "text-xs text-muted-foreground", children: providerConfigured ? labels.connectedAccounts(connectedAccountCount(selectedProvider)) : labels.configurationRequired })] })] }), providerConfigured ? (0, import_jsx_runtime12.jsx)("div", { className: "flex flex-wrap justify-end gap-1.5", children: capabilities.map((capability) => (0, import_jsx_runtime12.jsx)("span", { className: "rounded-md border bg-background px-2 py-1 text-xs text-muted-foreground", children: labels.capability(capability) }, capability)) }) : null] }) }) : null] });
}
function providerKey(provider) {
  return `${provider.type}:${provider.name}`;
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-conversation-view.js
var import_jsx_runtime16 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-scheduled-status.js
var import_jsx_runtime13 = __toESM(require_jsx_runtime(), 1);
var import_react9 = __toESM(require_react(), 1);
function MailScheduledStatus({ message, variant = "compact", action }) {
  const { t, i18n } = useTranslation(MAIL_PLUGIN_NS);
  const [currentYear] = (0, import_react9.useState)(() => (/* @__PURE__ */ new Date()).getFullYear());
  const delivery = message.scheduledSend;
  if (!delivery)
    return null;
  const banner = variant === "banner";
  const pending = delivery.status === "pending";
  const failed = delivery.status === "failed";
  const scheduledAt = delivery.scheduledAt ? new Date(delivery.scheduledAt) : void 0;
  return (0, import_jsx_runtime13.jsxs)("div", { className: cn("relative flex flex-wrap items-center gap-x-3 gap-y-2", banner ? "mb-4 rounded-md border border-primary/20 bg-primary/10 px-3 py-2 text-sm" : "mt-2 text-xs", banner && failed && "border-destructive/20 bg-destructive/10"), children: [(0, import_jsx_runtime13.jsxs)("div", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-2", role: "status", children: [(0, import_jsx_runtime13.jsxs)("span", { className: cn("inline-flex shrink-0 items-center gap-1.5 font-medium", pending ? "text-primary" : "text-muted-foreground", failed && "text-destructive", !banner && "rounded bg-primary/10 px-1.5 py-0.5", !banner && !pending && "bg-muted", !banner && failed && "bg-destructive/10"), children: [(0, import_jsx_runtime13.jsx)(Clock, { "aria-hidden": "true", className: banner ? "size-4" : "size-3.5" }), pending ? t(banner ? "workspace.scheduledPending" : "workspace.scheduledPendingCompact", {
    defaultValue: "Scheduled"
  }) : t(`status.submission.${delivery.status}`, {
    defaultValue: delivery.status
  })] }), scheduledAt ? (0, import_jsx_runtime13.jsx)("time", { className: banner ? "font-semibold text-foreground" : "font-medium text-foreground", dateTime: delivery.scheduledAt, title: scheduledAt.toLocaleString(i18n.language, {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "long"
  }), children: scheduledAt.toLocaleString(i18n.language, {
    year: scheduledAt.getFullYear() !== currentYear ? "numeric" : void 0,
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }) }) : null, delivery.error ? (0, import_jsx_runtime13.jsx)("span", { className: "basis-full text-destructive", children: t(`errors.${delivery.error.code}`, {
    defaultValue: delivery.error.code
  }) }) : null] }), banner ? action : null] });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-conversation-view.js
var import_react10 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-address.js
function mailAddressName(value) {
  var _a;
  const address = (value == null ? void 0 : value.address.trim()) ?? "";
  const name = (_a = value == null ? void 0 : value.name) == null ? void 0 : _a.trim();
  return name && name.toLowerCase() !== address.toLowerCase() ? name : address;
}
function formatMailAddress(value) {
  const name = mailAddressName(value);
  const address = value.address.trim();
  return address && name !== address ? `${name} <${address}>` : name;
}
function formatMailAddresses(values) {
  return values.map(formatMailAddress).filter(Boolean).join(", ");
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/ui/tooltip.js
var import_jsx_runtime14 = __toESM(require_jsx_runtime(), 1);
function TooltipProvider({ delay = 0, ...props }) {
  return (0, import_jsx_runtime14.jsx)(index_parts_exports.Provider, { "data-slot": "tooltip-provider", delay, ...props });
}
function Tooltip(props) {
  return (0, import_jsx_runtime14.jsx)(index_parts_exports.Root, { "data-slot": "tooltip", ...props });
}
function TooltipTrigger(props) {
  return (0, import_jsx_runtime14.jsx)(index_parts_exports.Trigger, { "data-slot": "tooltip-trigger", ...props });
}
function TooltipContent({ className, side = "top", sideOffset = 4, align = "center", alignOffset = 0, children, ...props }) {
  return (0, import_jsx_runtime14.jsx)(index_parts_exports.Portal, { children: (0, import_jsx_runtime14.jsx)(index_parts_exports.Positioner, { align, alignOffset, className: "isolate z-50", side, sideOffset, children: (0, import_jsx_runtime14.jsxs)(index_parts_exports.Popup, { className: cn("z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background shadow-md data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), "data-slot": "tooltip-content", ...props, children: [children, (0, import_jsx_runtime14.jsx)(index_parts_exports.Arrow, { className: "z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground data-[side=bottom]:top-1 data-[side=inline-end]:top-1/2! data-[side=inline-end]:-left-1 data-[side=inline-end]:-translate-y-1/2 data-[side=inline-start]:top-1/2! data-[side=inline-start]:-right-1 data-[side=inline-start]:-translate-y-1/2 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5" })] }) }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/ui/textarea.js
var import_jsx_runtime15 = __toESM(require_jsx_runtime(), 1);
function Textarea({ className, ...props }) {
  return (0, import_jsx_runtime15.jsx)("textarea", { className: cn("min-h-24 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 dark:bg-input/30", className), "data-slot": "textarea", ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-conversation-view.js
function MailConversationView({ labels, loading = false, messages, nextCursor, onLoadMore, subject, actions, actionLabels, availableLabels = [] }) {
  var _a, _b;
  const { t, i18n } = useTranslation(MAIL_PLUGIN_NS);
  const noteTriggerRef = (0, import_react10.useRef)(null);
  const [noteEditor, setNoteEditor] = (0, import_react10.useState)();
  const noteMessage = messages.find((message) => message.id === (noteEditor == null ? void 0 : noteEditor.messageId));
  const editNoteLabel = labels.editNote ?? t("workspace.editNote", { defaultValue: "Edit note" });
  const addLabelText = labels.addLabel ?? t("workspace.addLabel", { defaultValue: "Add label" });
  const openNoteEditor = (message, trigger) => {
    noteTriggerRef.current = trigger;
    setNoteEditor({ messageId: message.id, value: message.note ?? "" });
  };
  const conversationKey = JSON.stringify([
    subject,
    (_a = messages[0]) == null ? void 0 : _a.accountId,
    (_b = messages[0]) == null ? void 0 : _b.conversationId
  ]);
  const [collapseState, setCollapseState] = (0, import_react10.useState)(() => ({
    conversationKey,
    messages: new Map(messages.map((message) => [message.id, message.read]))
  }));
  let messageCollapseStates = collapseState.messages;
  if (collapseState.conversationKey !== conversationKey || messages.some((message) => !collapseState.messages.has(message.id))) {
    messageCollapseStates = new Map(messages.map((message) => [
      message.id,
      collapseState.conversationKey === conversationKey ? collapseState.messages.get(message.id) ?? message.read : message.read
    ]));
    setCollapseState({ conversationKey, messages: messageCollapseStates });
  }
  const latestMessage = [...messages].reverse().find((message) => !message.draft);
  const canCollapse = messages.length > 1;
  const collapsedMessageIds = new Set(canCollapse ? messages.filter((message) => messageCollapseStates.get(message.id)).map((message) => message.id) : []);
  if (messages.length === 0) {
    return (0, import_jsx_runtime16.jsx)("section", { className: "grid h-full min-h-0 flex-1 place-items-center overflow-y-auto p-8 text-sm text-muted-foreground", children: loading ? null : labels.selectMessage });
  }
  return (0, import_jsx_runtime16.jsxs)("section", { "aria-busy": loading, className: "@container/conversation h-full min-h-0 flex-1 overflow-y-auto bg-card text-card-foreground", children: [(0, import_jsx_runtime16.jsxs)("header", { className: "flex flex-wrap items-baseline gap-x-3 gap-y-1 px-5 pt-5 pb-4", children: [(0, import_jsx_runtime16.jsx)("h2", { className: "min-w-0 text-xl leading-snug font-semibold wrap-anywhere", children: subject || labels.noSubject }), messages.length > 1 ? (0, import_jsx_runtime16.jsx)("span", { className: "shrink-0 text-xs text-muted-foreground", children: labels.conversation(messages.length) }) : null] }), (0, import_jsx_runtime16.jsxs)("div", { className: "px-5 pb-5", children: [nextCursor ? (0, import_jsx_runtime16.jsx)(Button, { className: "mb-4 w-full", disabled: loading, onClick: onLoadMore, variant: "outline", children: labels.loadMore }) : null, messages.map((message) => {
    var _a2, _b2;
    const visibleAttachments = message.attachments.filter(isVisibleMailAttachment);
    const sender = mailAddressName(message.from);
    const messageLabels = availableLabels.filter((label) => message.labelIds.includes(label.id));
    const canEditLabels = availableLabels.length > 0 && Boolean(actions == null ? void 0 : actions.toggleLabel);
    return (0, import_jsx_runtime16.jsxs)("article", { className: "py-4 first:pt-0 last:pb-0 [&+article]:border-t", children: [(0, import_jsx_runtime16.jsx)(MailScheduledStatus, { message, variant: "banner", action: message.scheduledSend && ["pending", "failed"].includes(message.scheduledSend.status) && (actions == null ? void 0 : actions.cancelScheduled) ? (0, import_jsx_runtime16.jsx)(Button, { className: "shrink-0 text-primary", variant: "ghost", onClick: () => {
      var _a3;
      return (_a3 = actions.cancelScheduled) == null ? void 0 : _a3.call(actions, message);
    }, children: t("workspace.cancelScheduled", {
      defaultValue: "Cancel scheduled send"
    }) }) : null }), (0, import_jsx_runtime16.jsxs)("header", { className: "relative isolate flex items-center gap-3", children: [canCollapse ? (0, import_jsx_runtime16.jsx)(Button, { "aria-expanded": !collapsedMessageIds.has(message.id), "aria-label": collapsedMessageIds.has(message.id) ? (actionLabels == null ? void 0 : actionLabels.expandMessage) ?? labels.expandMessage ?? "Expand message" : (actionLabels == null ? void 0 : actionLabels.collapseMessage) ?? labels.collapseMessage ?? "Collapse message", className: "absolute -inset-2 z-0 block h-auto w-auto cursor-pointer rounded-md border-0 bg-transparent p-0 transition-colors hover:bg-muted/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", onClick: () => setCollapseState((current) => {
      const next = new Map(current.messages);
      next.set(message.id, !next.get(message.id));
      return { conversationKey, messages: next };
    }), type: "button", variant: "ghost" }) : null, canCollapse ? (0, import_jsx_runtime16.jsx)("span", { className: "pointer-events-none relative text-muted-foreground", children: collapsedMessageIds.has(message.id) ? (0, import_jsx_runtime16.jsx)(ChevronRight, { "aria-hidden": "true", className: "size-4" }) : (0, import_jsx_runtime16.jsx)(ChevronDown, { "aria-hidden": "true", className: "size-4" }) }) : null, (0, import_jsx_runtime16.jsx)("span", { className: "pointer-events-none relative grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-semibold text-primary", children: getAvatarInitials(sender, {
      cjk: Boolean(((_a2 = message.from) == null ? void 0 : _a2.name) && sender !== message.from.address.trim()),
      fallback: sender.trim().charAt(0).toUpperCase() || "?"
    }) }), (0, import_jsx_runtime16.jsxs)("div", { className: "pointer-events-none relative min-w-0 flex-1", children: [(0, import_jsx_runtime16.jsx)("p", { "aria-label": t("workspace.senderLabel", {
      defaultValue: "From"
    }), title: message.from ? formatMailAddress(message.from) : void 0, className: "truncate text-sm font-medium", children: sender || labels.unknownSender }), ((_b2 = message.from) == null ? void 0 : _b2.address) && message.from.address.trim() !== sender ? (0, import_jsx_runtime16.jsx)("p", { className: "truncate text-xs text-muted-foreground", children: message.from.address }) : null] }), (0, import_jsx_runtime16.jsxs)("div", { className: "pointer-events-none relative flex max-w-2/3 shrink-0 flex-col items-end gap-1 @2xl/conversation:flex-row @2xl/conversation:items-center @2xl/conversation:gap-3", children: [(0, import_jsx_runtime16.jsx)("time", { className: "pointer-events-none relative max-w-full text-right text-xs text-muted-foreground", children: formatFullDate(message.receivedAt ?? message.sentAt, i18n.language) }), actions ? (0, import_jsx_runtime16.jsxs)("div", { className: "pointer-events-none relative flex max-w-full flex-wrap items-center justify-end gap-1 [&_button]:pointer-events-auto", children: [actionLabels ? (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [message.draft && actions.editDraft && (!message.scheduledSend || ["pending", "failed"].includes(message.scheduledSend.status)) ? (0, import_jsx_runtime16.jsx)(MessageActionButton, { "aria-label": message.scheduledSend ? t("workspace.cancelScheduledEdit", {
      defaultValue: "Cancel schedule and edit"
    }) : actionLabels.editDraft, title: message.scheduledSend ? t("workspace.cancelScheduledEdit", {
      defaultValue: "Cancel schedule and edit"
    }) : actionLabels.editDraft, className: "size-9 p-0 [&_svg]:size-4", onClick: () => {
      var _a3;
      return (_a3 = actions.editDraft) == null ? void 0 : _a3.call(actions, message);
    }, variant: "ghost", children: (0, import_jsx_runtime16.jsx)(PenLine, { "aria-hidden": "true" }) }) : null, !message.draft && actions.reply ? (0, import_jsx_runtime16.jsx)(MessageActionButton, { "aria-label": actionLabels.reply, title: actionLabels.reply, className: "size-9 p-0 [&_svg]:size-4", onClick: () => {
      var _a3;
      return (_a3 = actions.reply) == null ? void 0 : _a3.call(actions, message);
    }, variant: "ghost", children: (0, import_jsx_runtime16.jsx)(Reply, { "aria-hidden": "true" }) }) : null, !message.draft && actions.forward ? (0, import_jsx_runtime16.jsx)(MessageActionButton, { "aria-label": actionLabels.forward, title: actionLabels.forward, className: "size-9 p-0 [&_svg]:size-4", onClick: () => {
      var _a3;
      return (_a3 = actions.forward) == null ? void 0 : _a3.call(actions, message);
    }, variant: "ghost", children: (0, import_jsx_runtime16.jsx)(Forward, { "aria-hidden": "true" }) }) : null, (0, import_jsx_runtime16.jsx)(MessageActionButton, { "aria-label": message.starred ? actionLabels.unstar : actionLabels.star, title: message.starred ? actionLabels.unstar : actionLabels.star, className: "size-9 p-0 [&_svg]:size-4", onClick: () => actions.toggleStarred(message), variant: "ghost", children: (0, import_jsx_runtime16.jsx)(Star, { "aria-hidden": "true", fill: message.starred ? "currentColor" : "none" }) })] }) : null, canEditLabels ? (0, import_jsx_runtime16.jsxs)(DropdownMenu, { children: [(0, import_jsx_runtime16.jsx)(DropdownMenuTrigger, { render: (0, import_jsx_runtime16.jsx)(MessageActionButton, { "aria-label": addLabelText, title: addLabelText, className: "size-9 p-0 [&_svg]:size-4", variant: "ghost" }), children: (0, import_jsx_runtime16.jsx)(Tag, { "aria-hidden": "true" }) }), (0, import_jsx_runtime16.jsx)(DropdownMenuContent, { align: "end", "aria-label": labels.labels, className: "max-h-64 w-64 max-w-(--available-width)", children: availableLabels.map((label) => (0, import_jsx_runtime16.jsx)(DropdownMenuCheckboxItem, { label: label.name, checked: message.labelIds.includes(label.id), closeOnClick: false, onCheckedChange: (assigned) => {
      var _a3;
      return (_a3 = actions == null ? void 0 : actions.toggleLabel) == null ? void 0 : _a3.call(actions, message, label.id, assigned);
    }, children: (0, import_jsx_runtime16.jsx)(MailLabelTag, { label, size: "md" }) }, label.id)) })] }) : null, (0, import_jsx_runtime16.jsx)(MessageMoreActions, { actionLabels, actions, availableLabels, labels, message, noteOpen: (noteMessage == null ? void 0 : noteMessage.id) === message.id, onEditNote: (trigger) => openNoteEditor(message, trigger) }, `${message.id}:${message.note ?? ""}`)] }) : null] })] }), !collapsedMessageIds.has(message.id) ? (0, import_jsx_runtime16.jsx)("div", { className: "mt-2 space-y-1 text-xs text-muted-foreground", children: [
      ["to", "To", message.to],
      ["cc", "Cc", message.cc],
      ["bcc", "Bcc", message.bcc]
    ].map(([key, fallback, addresses]) => {
      const value = formatMailAddresses(addresses);
      const label = t(`workspace.${key}`, {
        defaultValue: fallback
      });
      return value ? (0, import_jsx_runtime16.jsxs)("p", { "aria-label": label, className: "wrap-anywhere", children: [label, ": ", value] }, key) : null;
    }) }) : null, collapsedMessageIds.has(message.id) ? (0, import_jsx_runtime16.jsx)("p", { className: "mt-3 truncate text-sm text-muted-foreground", children: message.preview ?? message.text ?? (message.html ? plainMessageBody(message) : "") }) : null, message.todo || !collapsedMessageIds.has(message.id) && messageLabels.length > 0 ? (0, import_jsx_runtime16.jsxs)("div", { className: "mt-3 flex flex-wrap items-center gap-1.5", children: [message.todo ? (0, import_jsx_runtime16.jsxs)("label", { className: "inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary has-disabled:cursor-default", children: [(0, import_jsx_runtime16.jsx)(Checkbox, { checked: false, disabled: !(actions == null ? void 0 : actions.toggleTodo), "aria-label": labels.completeTodo ?? t("workspace.completeTodo", {
      defaultValue: "Mark as completed"
    }), onCheckedChange: () => {
      var _a3;
      return (_a3 = actions == null ? void 0 : actions.toggleTodo) == null ? void 0 : _a3.call(actions, message);
    }, className: "size-3.5 accent-primary" }), labels.todo] }) : null, !collapsedMessageIds.has(message.id) ? messageLabels.map((label) => (0, import_jsx_runtime16.jsx)(MailLabelTag, { label, size: "md" }, label.id)) : null] }) : null, message.note ? (0, import_jsx_runtime16.jsxs)("div", { className: "mt-3 flex items-start gap-2 rounded-md bg-muted/50 px-3 py-2 text-sm", children: [(0, import_jsx_runtime16.jsx)(StickyNote, { "aria-hidden": "true", className: "mt-0.5 size-4 shrink-0 text-muted-foreground" }), (0, import_jsx_runtime16.jsx)("p", { "aria-label": labels.note, className: collapsedMessageIds.has(message.id) ? "min-w-0 flex-1 truncate" : "min-w-0 flex-1 whitespace-pre-wrap wrap-anywhere", children: message.note }), (actions == null ? void 0 : actions.saveNote) ? (0, import_jsx_runtime16.jsx)(MessageActionButton, { "aria-label": editNoteLabel, title: editNoteLabel, className: "size-7 shrink-0 self-center p-0 text-muted-foreground [&_svg]:size-4", onClick: (event) => openNoteEditor(message, event.currentTarget), variant: "ghost", children: (0, import_jsx_runtime16.jsx)(PenLine, { "aria-hidden": "true" }) }) : null] }) : null, !collapsedMessageIds.has(message.id) ? (0, import_jsx_runtime16.jsx)(MessageBody, { message, title: message.subject || labels.noSubject }) : null, !collapsedMessageIds.has(message.id) && visibleAttachments.length > 0 ? (0, import_jsx_runtime16.jsxs)("div", { className: "mt-4 border-t pt-3 text-xs text-muted-foreground", children: [(0, import_jsx_runtime16.jsxs)("div", { className: "mb-2 flex items-center gap-2", children: [(0, import_jsx_runtime16.jsx)(Paperclip, { "aria-hidden": "true", className: "size-3.5" }), labels.attachmentCount(visibleAttachments.length)] }), (0, import_jsx_runtime16.jsx)("div", { className: "flex flex-wrap gap-2", children: visibleAttachments.map((attachment) => (actions == null ? void 0 : actions.downloadAttachment) && actionLabels ? (0, import_jsx_runtime16.jsxs)(Button, { "aria-label": `${actionLabels.download} ${attachment.fileName}`, className: "h-auto max-w-full justify-start gap-2 px-3 py-2", onClick: () => {
      var _a3;
      return (_a3 = actions.downloadAttachment) == null ? void 0 : _a3.call(actions, message, attachment);
    }, variant: "outline", children: [(0, import_jsx_runtime16.jsx)(Download, { className: "size-3.5 shrink-0" }), (0, import_jsx_runtime16.jsx)("span", { className: "truncate", children: attachment.fileName })] }, attachment.id) : (0, import_jsx_runtime16.jsxs)("span", { className: "inline-flex max-w-full items-center gap-2 rounded-md border px-3 py-2", children: [(0, import_jsx_runtime16.jsx)(Paperclip, { className: "size-3.5 shrink-0" }), (0, import_jsx_runtime16.jsx)("span", { className: "truncate", children: attachment.fileName })] }, attachment.id)) })] }) : null] }, message.id);
  })] }), latestMessage && actionLabels && ((actions == null ? void 0 : actions.reply) || (actions == null ? void 0 : actions.forward)) ? (0, import_jsx_runtime16.jsxs)("footer", { className: "flex flex-wrap items-center gap-2 px-5 py-4", children: [actions.reply ? (0, import_jsx_runtime16.jsxs)(Button, { "aria-label": t("workspace.replyLatest", {
    defaultValue: "Reply to latest message"
  }), disabled: loading, onClick: () => {
    var _a2;
    return (_a2 = actions.reply) == null ? void 0 : _a2.call(actions, latestMessage);
  }, type: "button", variant: "outline", children: [(0, import_jsx_runtime16.jsx)(Reply, { "aria-hidden": "true", className: "size-4" }), actionLabels.reply] }) : null, actions.forward ? (0, import_jsx_runtime16.jsxs)(Button, { "aria-label": t("workspace.forwardLatest", {
    defaultValue: "Forward latest message"
  }), disabled: loading, onClick: () => {
    var _a2;
    return (_a2 = actions.forward) == null ? void 0 : _a2.call(actions, latestMessage);
  }, type: "button", variant: "outline", children: [(0, import_jsx_runtime16.jsx)(Forward, { "aria-hidden": "true", className: "size-4" }), actionLabels.forward] }) : null] }) : null, (0, import_jsx_runtime16.jsx)(Dialog, { open: Boolean(noteMessage), onOpenChange: (open) => {
    if (!open)
      setNoteEditor(void 0);
  }, children: (0, import_jsx_runtime16.jsxs)(DialogContent, { className: "max-w-lg", finalFocus: noteTriggerRef, closeLabel: labels.close ?? "Close", children: [(0, import_jsx_runtime16.jsx)(DialogHeader, { children: (0, import_jsx_runtime16.jsx)(DialogTitle, { children: labels.note }) }), (0, import_jsx_runtime16.jsx)(Textarea, { "aria-label": labels.note, autoFocus: true, className: "mt-4 min-h-28", onChange: (event) => {
    const value = event.target.value;
    setNoteEditor((current) => current ? { ...current, value } : current);
  }, placeholder: labels.notePlaceholder, value: (noteEditor == null ? void 0 : noteEditor.value) ?? "" }), (0, import_jsx_runtime16.jsx)(DialogFooter, { children: (0, import_jsx_runtime16.jsx)(Button, { disabled: (noteEditor == null ? void 0 : noteEditor.value) === ((noteMessage == null ? void 0 : noteMessage.note) ?? ""), onClick: () => {
    var _a2;
    if (noteMessage && noteEditor) {
      (_a2 = actions == null ? void 0 : actions.saveNote) == null ? void 0 : _a2.call(actions, noteMessage, noteEditor.value);
      setNoteEditor(void 0);
    }
  }, type: "button", children: labels.saveNote }) })] }) })] });
}
function MessageActionButton({ title, ...props }) {
  return (0, import_jsx_runtime16.jsx)(TooltipProvider, { delay: 200, children: (0, import_jsx_runtime16.jsxs)(Tooltip, { children: [(0, import_jsx_runtime16.jsx)(TooltipTrigger, { render: (0, import_jsx_runtime16.jsx)(Button, { ...props }) }), (0, import_jsx_runtime16.jsx)(TooltipContent, { className: "max-w-xs", side: "bottom", sideOffset: 4, children: title })] }) });
}
function MessageMoreActions({ actionLabels, actions, availableLabels, labels, message, noteOpen, onEditNote }) {
  var _a, _b;
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const moreButtonRef = (0, import_react10.useRef)(null);
  const deleteReasonId = (0, import_react10.useId)();
  const deleteDisabledReason = (_a = actions.deleteDisabledReason) == null ? void 0 : _a.call(actions, message);
  const [labelsOpen, setLabelsOpen] = (0, import_react10.useState)(false);
  const assignedLabelCount = availableLabels.filter((label) => message.labelIds.includes(label.id)).length;
  return (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [(0, import_jsx_runtime16.jsxs)(DropdownMenu, { children: [(0, import_jsx_runtime16.jsx)(DropdownMenuTrigger, { ref: moreButtonRef, render: (0, import_jsx_runtime16.jsx)(MessageActionButton, { "aria-label": labels.more ?? "More actions", title: labels.more ?? "More actions", className: "size-9 p-0 [&_svg]:size-4", variant: "ghost" }), children: (0, import_jsx_runtime16.jsx)(Ellipsis, { "aria-hidden": "true" }) }), (0, import_jsx_runtime16.jsxs)(DropdownMenuContent, { align: "end", finalFocus: !(noteOpen || labelsOpen), className: "[&_svg]:size-4 [&_svg]:shrink-0", children: [actions.saveNote ? (0, import_jsx_runtime16.jsxs)(DropdownMenuItem, { onClick: () => onEditNote(moreButtonRef.current), children: [(0, import_jsx_runtime16.jsx)(StickyNote, { "aria-hidden": "true" }), (0, import_jsx_runtime16.jsx)("span", { className: "flex-1", children: labels.note }), message.note ? (0, import_jsx_runtime16.jsx)(Check, { "aria-hidden": "true", className: "text-primary" }) : null] }) : null, actions.toggleTodo ? (0, import_jsx_runtime16.jsxs)(DropdownMenuItem, { role: "menuitemcheckbox", "aria-checked": Boolean(message.todo), onClick: () => {
    var _a2;
    return (_a2 = actions.toggleTodo) == null ? void 0 : _a2.call(actions, message);
  }, children: [(0, import_jsx_runtime16.jsx)(SquareCheck, { "aria-hidden": "true" }), (0, import_jsx_runtime16.jsx)("span", { className: "flex-1", children: message.todo ? labels.cancelTodo ?? t("workspace.cancelTodo", {
    defaultValue: "Remove to-do mark"
  }) : labels.markTodo ?? t("workspace.markTodo", {
    defaultValue: "Mark as to do"
  }) }), message.todo ? (0, import_jsx_runtime16.jsx)(Check, { "aria-hidden": "true", className: "text-primary" }) : null] }) : null, availableLabels.length > 0 && actions.toggleLabel ? (0, import_jsx_runtime16.jsxs)(DropdownMenuItem, { onClick: () => setLabelsOpen(true), children: [(0, import_jsx_runtime16.jsx)(Tag, { "aria-hidden": "true" }), (0, import_jsx_runtime16.jsx)("span", { className: "flex-1", children: labels.labels }), assignedLabelCount > 0 ? (0, import_jsx_runtime16.jsx)("span", { className: "text-xs text-muted-foreground", children: assignedLabelCount }) : null] }) : null, actions.downloadOriginal && ((_b = actions.canDownloadOriginal) == null ? void 0 : _b.call(actions, message)) ? (0, import_jsx_runtime16.jsxs)(DropdownMenuItem, { onClick: () => {
    var _a2;
    return (_a2 = actions.downloadOriginal) == null ? void 0 : _a2.call(actions, message);
  }, children: [(0, import_jsx_runtime16.jsx)(Download, { "aria-hidden": "true" }), t("workspace.downloadOriginal")] }) : null, actionLabels ? (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [actions.saveNote || actions.toggleTodo || availableLabels.length > 0 && actions.toggleLabel ? (0, import_jsx_runtime16.jsx)("div", { role: "separator", className: "my-1 h-px bg-border" }) : null, (0, import_jsx_runtime16.jsxs)(DropdownMenuItem, { onClick: () => actions.toggleRead(message), children: [message.read ? (0, import_jsx_runtime16.jsx)(Mail, { "aria-hidden": "true" }) : (0, import_jsx_runtime16.jsx)(MailOpen, { "aria-hidden": "true" }), message.read ? actionLabels.markUnread : actionLabels.markRead] }), actions.archive ? (0, import_jsx_runtime16.jsxs)(DropdownMenuItem, { onClick: () => {
    var _a2;
    return (_a2 = actions.archive) == null ? void 0 : _a2.call(actions, message);
  }, children: [(0, import_jsx_runtime16.jsx)(Archive, { "aria-hidden": "true" }), actionLabels.archive] }) : null, (0, import_jsx_runtime16.jsxs)(DropdownMenuItem, { "aria-describedby": deleteDisabledReason ? deleteReasonId : void 0, disabled: actions.canDelete ? !actions.canDelete(message) : false, className: "text-destructive focus:text-destructive", onClick: () => actions.delete(message), children: [(0, import_jsx_runtime16.jsx)(Trash2, { "aria-hidden": "true" }), actionLabels.delete] }), deleteDisabledReason ? (0, import_jsx_runtime16.jsx)("p", { className: "max-w-64 px-2 py-1 text-xs text-muted-foreground", role: "status", id: deleteReasonId, children: deleteDisabledReason }) : null] }) : null] })] }), (0, import_jsx_runtime16.jsx)(Dialog, { open: labelsOpen, onOpenChange: setLabelsOpen, children: (0, import_jsx_runtime16.jsxs)(DialogContent, { finalFocus: moreButtonRef, closeLabel: labels.close ?? "Close", children: [(0, import_jsx_runtime16.jsx)(DialogHeader, { children: (0, import_jsx_runtime16.jsx)(DialogTitle, { children: labels.labels }) }), (0, import_jsx_runtime16.jsxs)("fieldset", { className: "mt-4 grid gap-2", children: [(0, import_jsx_runtime16.jsx)("legend", { className: "sr-only", children: labels.labels }), availableLabels.map((label) => {
    const assigned = message.labelIds.includes(label.id);
    return (0, import_jsx_runtime16.jsxs)("label", { className: "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-muted/50", children: [(0, import_jsx_runtime16.jsx)(Checkbox, { checked: assigned, onCheckedChange: (checked) => {
      var _a2;
      return (_a2 = actions.toggleLabel) == null ? void 0 : _a2.call(actions, message, label.id, checked === true);
    } }), (0, import_jsx_runtime16.jsx)(MailLabelTag, { label, size: "md" })] }, label.id);
  })] })] }) })] });
}
function MessageBody({ message, title }) {
  return (0, import_jsx_runtime16.jsx)(MailMessageContent, { message, title });
}
function plainMessageBody(message) {
  var _a;
  if (message.text)
    return message.text;
  if (message.preview)
    return message.preview;
  if (!message.html)
    return "";
  if (typeof DOMParser === "undefined") {
    return message.html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  }
  const document2 = new DOMParser().parseFromString(message.html, "text/html");
  for (const element of document2.querySelectorAll("script, style")) {
    element.remove();
  }
  return ((_a = document2.body.textContent) == null ? void 0 : _a.trim()) ?? "";
}
function formatFullDate(value, locale) {
  if (!value)
    return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime()))
    return "";
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-dev-page-shell.js
var import_jsx_runtime17 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-message-list.js
var import_jsx_runtime18 = __toESM(require_jsx_runtime(), 1);
function MailMessageList({ availableLabels = [], labels, loading = false, messages, nextCursor, onLoadMore, onSelect, selectedMessageId }) {
  const { t, i18n } = useTranslation(MAIL_PLUGIN_NS);
  const groupedMessages = groupMessagesByConversation(messages);
  const labelsById = new Map(availableLabels.map((label) => [label.id, label]));
  return (0, import_jsx_runtime18.jsxs)("section", { "aria-busy": loading, "aria-label": labels.messages ?? "Messages", className: "h-full min-h-0 overflow-y-auto", children: [loading && groupedMessages.length === 0 ? (0, import_jsx_runtime18.jsxs)("div", { role: "status", className: "space-y-4 p-4", children: [(0, import_jsx_runtime18.jsx)("span", { className: "sr-only", children: labels.loading ?? "Loading messages…" }), [0, 1, 2, 3].map((row) => (0, import_jsx_runtime18.jsxs)("div", { "aria-hidden": "true", className: "space-y-2 motion-safe:animate-pulse", children: [(0, import_jsx_runtime18.jsx)("div", { className: "h-4 w-2/3 rounded bg-muted" }), (0, import_jsx_runtime18.jsx)("div", { className: "h-3 w-full rounded bg-muted" }), (0, import_jsx_runtime18.jsx)("div", { className: "h-3 w-4/5 rounded bg-muted" })] }, row))] }) : null, groupedMessages.length === 0 && !loading ? (0, import_jsx_runtime18.jsx)("p", { className: "p-8 text-center text-sm text-muted-foreground", children: labels.empty }) : null, (0, import_jsx_runtime18.jsx)("div", { className: "divide-y", children: groupedMessages.map(({ message, subjectCount }) => {
    var _a;
    const sender = mailAddressName(message.from);
    const recipients = message.to.map(mailAddressName).filter(Boolean).join(", ");
    const messageLabels = message.labelIds.map((labelId) => labelsById.get(labelId)).filter((label) => Boolean(label));
    return (0, import_jsx_runtime18.jsxs)(Button, { "aria-current": selectedMessageId === message.id ? "true" : void 0, className: cn("block h-auto w-full border-0 px-4 py-3 text-left font-normal whitespace-normal hover:bg-muted/60", selectedMessageId === message.id && "bg-primary/5", !message.read && "bg-muted/30"), onClick: () => onSelect(message), type: "button", variant: "ghost", children: [(0, import_jsx_runtime18.jsxs)("div", { className: "flex items-center gap-2", children: [(0, import_jsx_runtime18.jsx)("span", { "aria-label": t("workspace.senderLabel", {
      defaultValue: "From"
    }), title: message.from ? formatMailAddress(message.from) : void 0, className: cn("min-w-0 flex-1 truncate text-sm", !message.read && "font-semibold"), children: sender || labels.unknownSender }), message.starred ? (0, import_jsx_runtime18.jsx)(Star, { "aria-label": "Starred", className: "size-3.5 fill-amber-400 text-amber-500" }) : null, (0, import_jsx_runtime18.jsx)("time", { className: "shrink-0 text-xs text-muted-foreground", children: formatMessageDate(message.receivedAt ?? message.sentAt, i18n.language) })] }), recipients ? (0, import_jsx_runtime18.jsx)("p", { "aria-label": t("workspace.to", { defaultValue: "To" }), title: formatMailAddresses(message.to), className: "mt-1 truncate text-xs text-muted-foreground", children: recipients }) : null, (0, import_jsx_runtime18.jsxs)("div", { className: "mt-1 flex items-center gap-2", children: [(0, import_jsx_runtime18.jsx)("span", { className: cn("min-w-0 flex-1 truncate text-sm", !message.read && "font-medium"), children: message.subject || labels.noSubject }), subjectCount > 1 ? (0, import_jsx_runtime18.jsx)("span", { "aria-label": ((_a = labels.subjectCount) == null ? void 0 : _a.call(labels, subjectCount)) ?? `${subjectCount} messages in this conversation`, className: "shrink-0 rounded-full bg-primary/10 px-1.5 py-0.5 text-xs font-medium text-primary", children: subjectCount }) : null, message.hasAttachments ? (0, import_jsx_runtime18.jsx)(Paperclip, { "aria-label": "Has attachments", className: "size-3.5 text-muted-foreground" }) : null, message.note ? (0, import_jsx_runtime18.jsx)(StickyNote, { "aria-label": "Has note", className: "size-3.5 text-muted-foreground" }) : null, message.todo ? (0, import_jsx_runtime18.jsx)(SquareCheck, { "aria-label": "To do", className: "size-3.5 text-primary" }) : null] }), messageLabels.length > 0 ? (0, import_jsx_runtime18.jsx)("div", { className: "mt-2 flex min-w-0 flex-wrap gap-1.5", children: messageLabels.map((label) => (0, import_jsx_runtime18.jsx)(MailLabelTag, { label }, label.id)) }) : null, (0, import_jsx_runtime18.jsx)(MailScheduledStatus, { message }), message.preview ? (0, import_jsx_runtime18.jsx)("p", { className: "mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground", children: message.preview }) : null] }, message.id);
  }) }), nextCursor ? (0, import_jsx_runtime18.jsx)("div", { className: "p-3", children: (0, import_jsx_runtime18.jsx)(Button, { className: "w-full", disabled: loading, onClick: onLoadMore, variant: "outline", children: labels.loadMore }) }) : null] });
}
function groupMessagesByConversation(messages) {
  const groups = /* @__PURE__ */ new Map();
  for (const message of messages) {
    const key = messageGroupKey(message);
    const existing = groups.get(key);
    if (!existing) {
      groups.set(key, {
        message,
        loadedCount: 1,
        subjectCount: Math.max(1, message.subjectCount ?? 1)
      });
      continue;
    }
    groups.set(key, {
      message: mergeGroupedMessage(existing.message, message),
      loadedCount: existing.loadedCount + 1,
      subjectCount: Math.max(existing.subjectCount, existing.loadedCount + 1, message.subjectCount ?? 1)
    });
  }
  return [...groups.values()];
}
function messageGroupKey(message) {
  if (!message.draft && message.conversationId)
    return `${message.accountId}:conversation:${message.conversationId}`;
  return `${message.accountId}:message:${message.id}`;
}
function mergeGroupedMessage(representative, message) {
  return {
    ...representative,
    hasAttachments: representative.hasAttachments || message.hasAttachments,
    note: representative.note ?? message.note,
    read: representative.read && message.read,
    starred: representative.starred || message.starred,
    todo: representative.todo || message.todo,
    labelIds: [.../* @__PURE__ */ new Set([...representative.labelIds, ...message.labelIds])]
  };
}
function formatMessageDate(value, locale) {
  if (!value)
    return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime()))
    return "";
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric"
  }).format(date);
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-page-header.js
var import_jsx_runtime19 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-provider-card.js
var import_jsx_runtime20 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-navigation-icon.js
var import_jsx_runtime21 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-sync-policy-fields.js
var import_jsx_runtime24 = __toESM(require_jsx_runtime(), 1);
var import_react11 = __toESM(require_react(), 1);

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getISODay.js
function getISODay(date, options) {
  const day = toDate(date, options == null ? void 0 : options.in).getDay();
  return day === 0 ? 7 : day;
}

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/Setter.js
var Setter = class {
  constructor() {
    __publicField(this, "subPriority", 0);
  }
  validate(_utcDate, _options) {
    return true;
  }
};
var ValueSetter = class extends Setter {
  constructor(value, validateValue, setValue, priority, subPriority) {
    super();
    this.value = value;
    this.validateValue = validateValue;
    this.setValue = setValue;
    this.priority = priority;
    if (subPriority) {
      this.subPriority = subPriority;
    }
  }
  validate(date, options) {
    return this.validateValue(date, this.value, options);
  }
  set(date, flags, options) {
    return this.setValue(date, flags, this.value, options);
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/Parser.js
var Parser = class {
  run(dateString, token, match, options) {
    const result = this.parse(dateString, token, match, options);
    if (!result) {
      return null;
    }
    return {
      setter: new ValueSetter(
        result.value,
        this.validate,
        this.set,
        this.priority,
        this.subPriority
      ),
      rest: result.rest
    };
  }
  validate(_utcDate, _value, _options) {
    return true;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/EraParser.js
var EraParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 140);
    __publicField(this, "incompatibleTokens", ["R", "u", "t", "T"]);
  }
  parse(dateString, token, match) {
    switch (token) {
      // AD, BC
      case "G":
      case "GG":
      case "GGG":
        return match.era(dateString, { width: "abbreviated" }) || match.era(dateString, { width: "narrow" });
      // A, B
      case "GGGGG":
        return match.era(dateString, { width: "narrow" });
      // Anno Domini, Before Christ
      case "GGGG":
      default:
        return match.era(dateString, { width: "wide" }) || match.era(dateString, { width: "abbreviated" }) || match.era(dateString, { width: "narrow" });
    }
  }
  set(date, flags, value) {
    flags.era = value;
    date.setFullYear(value, 0, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/constants.js
var numericPatterns = {
  month: /^(1[0-2]|0?\d)/,
  // 0 to 12
  date: /^(3[0-1]|[0-2]?\d)/,
  // 0 to 31
  dayOfYear: /^(36[0-6]|3[0-5]\d|[0-2]?\d?\d)/,
  // 0 to 366
  week: /^(5[0-3]|[0-4]?\d)/,
  // 0 to 53
  hour23h: /^(2[0-3]|[0-1]?\d)/,
  // 0 to 23
  hour24h: /^(2[0-4]|[0-1]?\d)/,
  // 0 to 24
  hour11h: /^(1[0-1]|0?\d)/,
  // 0 to 11
  hour12h: /^(1[0-2]|0?\d)/,
  // 0 to 12
  minute: /^[0-5]?\d/,
  // 0 to 59
  second: /^[0-5]?\d/,
  // 0 to 59
  singleDigit: /^\d/,
  // 0 to 9
  twoDigits: /^\d{1,2}/,
  // 0 to 99
  threeDigits: /^\d{1,3}/,
  // 0 to 999
  fourDigits: /^\d{1,4}/,
  // 0 to 9999
  anyDigitsSigned: /^-?\d+/,
  singleDigitSigned: /^-?\d/,
  // 0 to 9, -0 to -9
  twoDigitsSigned: /^-?\d{1,2}/,
  // 0 to 99, -0 to -99
  threeDigitsSigned: /^-?\d{1,3}/,
  // 0 to 999, -0 to -999
  fourDigitsSigned: /^-?\d{1,4}/
  // 0 to 9999, -0 to -9999
};
var timezonePatterns = {
  basicOptionalMinutes: /^([+-])(\d{2})(\d{2})?|Z/,
  basic: /^([+-])(\d{2})(\d{2})|Z/,
  basicOptionalSeconds: /^([+-])(\d{2})(\d{2})((\d{2}))?|Z/,
  extended: /^([+-])(\d{2}):(\d{2})|Z/,
  extendedOptionalSeconds: /^([+-])(\d{2}):(\d{2})(:(\d{2}))?|Z/
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/utils.js
function mapValue(parseFnResult, mapFn) {
  if (!parseFnResult) {
    return parseFnResult;
  }
  return {
    value: mapFn(parseFnResult.value),
    rest: parseFnResult.rest
  };
}
function parseNumericPattern(pattern, dateString) {
  const matchResult = dateString.match(pattern);
  if (!matchResult) {
    return null;
  }
  return {
    value: parseInt(matchResult[0], 10),
    rest: dateString.slice(matchResult[0].length)
  };
}
function parseTimezonePattern(pattern, dateString) {
  const matchResult = dateString.match(pattern);
  if (!matchResult) {
    return null;
  }
  if (matchResult[0] === "Z") {
    return {
      value: 0,
      rest: dateString.slice(1)
    };
  }
  const sign = matchResult[1] === "+" ? 1 : -1;
  const hours = matchResult[2] ? parseInt(matchResult[2], 10) : 0;
  const minutes = matchResult[3] ? parseInt(matchResult[3], 10) : 0;
  const seconds = matchResult[5] ? parseInt(matchResult[5], 10) : 0;
  return {
    value: sign * (hours * millisecondsInHour + minutes * millisecondsInMinute + seconds * millisecondsInSecond),
    rest: dateString.slice(matchResult[0].length)
  };
}
function parseAnyDigitsSigned(dateString) {
  return parseNumericPattern(numericPatterns.anyDigitsSigned, dateString);
}
function parseNDigits(n, dateString) {
  switch (n) {
    case 1:
      return parseNumericPattern(numericPatterns.singleDigit, dateString);
    case 2:
      return parseNumericPattern(numericPatterns.twoDigits, dateString);
    case 3:
      return parseNumericPattern(numericPatterns.threeDigits, dateString);
    case 4:
      return parseNumericPattern(numericPatterns.fourDigits, dateString);
    default:
      return parseNumericPattern(new RegExp("^\\d{1," + n + "}"), dateString);
  }
}
function parseNDigitsSigned(n, dateString) {
  switch (n) {
    case 1:
      return parseNumericPattern(numericPatterns.singleDigitSigned, dateString);
    case 2:
      return parseNumericPattern(numericPatterns.twoDigitsSigned, dateString);
    case 3:
      return parseNumericPattern(numericPatterns.threeDigitsSigned, dateString);
    case 4:
      return parseNumericPattern(numericPatterns.fourDigitsSigned, dateString);
    default:
      return parseNumericPattern(new RegExp("^-?\\d{1," + n + "}"), dateString);
  }
}
function dayPeriodEnumToHours(dayPeriod) {
  switch (dayPeriod) {
    case "morning":
      return 4;
    case "evening":
      return 17;
    case "pm":
    case "noon":
    case "afternoon":
      return 12;
    case "am":
    case "midnight":
    case "night":
    default:
      return 0;
  }
}
function normalizeTwoDigitYear(twoDigitYear, currentYear) {
  const isCommonEra = currentYear > 0;
  const absCurrentYear = isCommonEra ? currentYear : 1 - currentYear;
  let result;
  if (absCurrentYear <= 50) {
    result = twoDigitYear || 100;
  } else {
    const rangeEnd = absCurrentYear + 50;
    const rangeEndCentury = Math.trunc(rangeEnd / 100) * 100;
    const isPreviousCentury = twoDigitYear >= rangeEnd % 100;
    result = twoDigitYear + rangeEndCentury - (isPreviousCentury ? 100 : 0);
  }
  return isCommonEra ? result : 1 - result;
}
function isLeapYearIndex(year) {
  return year % 400 === 0 || year % 4 === 0 && year % 100 !== 0;
}

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/YearParser.js
var YearParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 130);
    __publicField(this, "incompatibleTokens", ["Y", "R", "u", "w", "I", "i", "e", "c", "t", "T"]);
  }
  parse(dateString, token, match) {
    const valueCallback = (year) => ({
      year,
      isTwoDigitYear: token === "yy"
    });
    switch (token) {
      case "y":
        return mapValue(parseNDigits(4, dateString), valueCallback);
      case "yo":
        return mapValue(
          match.ordinalNumber(dateString, {
            unit: "year"
          }),
          valueCallback
        );
      default:
        return mapValue(parseNDigits(token.length, dateString), valueCallback);
    }
  }
  validate(_date, value) {
    return value.isTwoDigitYear || value.year > 0;
  }
  set(date, flags, value) {
    const currentYear = date.getFullYear();
    if (value.isTwoDigitYear) {
      const normalizedTwoDigitYear = normalizeTwoDigitYear(
        value.year,
        currentYear
      );
      date.setFullYear(normalizedTwoDigitYear, 0, 1);
      date.setHours(0, 0, 0, 0);
      return date;
    }
    const year = !("era" in flags) || flags.era === 1 ? value.year : 1 - value.year;
    date.setFullYear(year, 0, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/LocalWeekYearParser.js
var LocalWeekYearParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 130);
    __publicField(this, "incompatibleTokens", [
      "y",
      "R",
      "u",
      "Q",
      "q",
      "M",
      "L",
      "I",
      "d",
      "D",
      "i",
      "t",
      "T"
    ]);
  }
  parse(dateString, token, match) {
    const valueCallback = (year) => ({
      year,
      isTwoDigitYear: token === "YY"
    });
    switch (token) {
      case "Y":
        return mapValue(parseNDigits(4, dateString), valueCallback);
      case "Yo":
        return mapValue(
          match.ordinalNumber(dateString, {
            unit: "year"
          }),
          valueCallback
        );
      default:
        return mapValue(parseNDigits(token.length, dateString), valueCallback);
    }
  }
  validate(_date, value) {
    return value.isTwoDigitYear || value.year > 0;
  }
  set(date, flags, value, options) {
    const currentYear = getWeekYear(date, options);
    if (value.isTwoDigitYear) {
      const normalizedTwoDigitYear = normalizeTwoDigitYear(
        value.year,
        currentYear
      );
      date.setFullYear(
        normalizedTwoDigitYear,
        0,
        options.firstWeekContainsDate
      );
      date.setHours(0, 0, 0, 0);
      return startOfWeek(date, options);
    }
    const year = !("era" in flags) || flags.era === 1 ? value.year : 1 - value.year;
    date.setFullYear(year, 0, options.firstWeekContainsDate);
    date.setHours(0, 0, 0, 0);
    return startOfWeek(date, options);
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/ISOWeekYearParser.js
var ISOWeekYearParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 130);
    __publicField(this, "incompatibleTokens", [
      "G",
      "y",
      "Y",
      "u",
      "Q",
      "q",
      "M",
      "L",
      "w",
      "d",
      "D",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(dateString, token) {
    if (token === "R") {
      return parseNDigitsSigned(4, dateString);
    }
    return parseNDigitsSigned(token.length, dateString);
  }
  set(date, _flags, value) {
    const firstWeekOfYear = constructFrom(date, 0);
    firstWeekOfYear.setFullYear(value, 0, 4);
    firstWeekOfYear.setHours(0, 0, 0, 0);
    return startOfISOWeek(firstWeekOfYear);
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/ExtendedYearParser.js
var ExtendedYearParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 130);
    __publicField(this, "incompatibleTokens", ["G", "y", "Y", "R", "w", "I", "i", "e", "c", "t", "T"]);
  }
  parse(dateString, token) {
    if (token === "u") {
      return parseNDigitsSigned(4, dateString);
    }
    return parseNDigitsSigned(token.length, dateString);
  }
  set(date, _flags, value) {
    date.setFullYear(value, 0, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/QuarterParser.js
var QuarterParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 120);
    __publicField(this, "incompatibleTokens", [
      "Y",
      "R",
      "q",
      "M",
      "L",
      "w",
      "I",
      "d",
      "D",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(dateString, token, match) {
    switch (token) {
      // 1, 2, 3, 4
      case "Q":
      case "QQ":
        return parseNDigits(token.length, dateString);
      // 1st, 2nd, 3rd, 4th
      case "Qo":
        return match.ordinalNumber(dateString, { unit: "quarter" });
      // Q1, Q2, Q3, Q4
      case "QQQ":
        return match.quarter(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.quarter(dateString, {
          width: "narrow",
          context: "formatting"
        });
      // 1, 2, 3, 4 (narrow quarter; could be not numerical)
      case "QQQQQ":
        return match.quarter(dateString, {
          width: "narrow",
          context: "formatting"
        });
      // 1st quarter, 2nd quarter, ...
      case "QQQQ":
      default:
        return match.quarter(dateString, {
          width: "wide",
          context: "formatting"
        }) || match.quarter(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.quarter(dateString, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 4;
  }
  set(date, _flags, value) {
    date.setMonth((value - 1) * 3, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/StandAloneQuarterParser.js
var StandAloneQuarterParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 120);
    __publicField(this, "incompatibleTokens", [
      "Y",
      "R",
      "Q",
      "M",
      "L",
      "w",
      "I",
      "d",
      "D",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(dateString, token, match) {
    switch (token) {
      // 1, 2, 3, 4
      case "q":
      case "qq":
        return parseNDigits(token.length, dateString);
      // 1st, 2nd, 3rd, 4th
      case "qo":
        return match.ordinalNumber(dateString, { unit: "quarter" });
      // Q1, Q2, Q3, Q4
      case "qqq":
        return match.quarter(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match.quarter(dateString, {
          width: "narrow",
          context: "standalone"
        });
      // 1, 2, 3, 4 (narrow quarter; could be not numerical)
      case "qqqqq":
        return match.quarter(dateString, {
          width: "narrow",
          context: "standalone"
        });
      // 1st quarter, 2nd quarter, ...
      case "qqqq":
      default:
        return match.quarter(dateString, {
          width: "wide",
          context: "standalone"
        }) || match.quarter(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match.quarter(dateString, {
          width: "narrow",
          context: "standalone"
        });
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 4;
  }
  set(date, _flags, value) {
    date.setMonth((value - 1) * 3, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/MonthParser.js
var MonthParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "incompatibleTokens", [
      "Y",
      "R",
      "q",
      "Q",
      "L",
      "w",
      "I",
      "D",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
    __publicField(this, "priority", 110);
  }
  parse(dateString, token, match) {
    const valueCallback = (value) => value - 1;
    switch (token) {
      // 1, 2, ..., 12
      case "M":
        return mapValue(
          parseNumericPattern(numericPatterns.month, dateString),
          valueCallback
        );
      // 01, 02, ..., 12
      case "MM":
        return mapValue(parseNDigits(2, dateString), valueCallback);
      // 1st, 2nd, ..., 12th
      case "Mo":
        return mapValue(
          match.ordinalNumber(dateString, {
            unit: "month"
          }),
          valueCallback
        );
      // Jan, Feb, ..., Dec
      case "MMM":
        return match.month(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.month(dateString, { width: "narrow", context: "formatting" });
      // J, F, ..., D
      case "MMMMM":
        return match.month(dateString, {
          width: "narrow",
          context: "formatting"
        });
      // January, February, ..., December
      case "MMMM":
      default:
        return match.month(dateString, { width: "wide", context: "formatting" }) || match.month(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.month(dateString, { width: "narrow", context: "formatting" });
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 11;
  }
  set(date, _flags, value) {
    date.setMonth(value, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/StandAloneMonthParser.js
var StandAloneMonthParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 110);
    __publicField(this, "incompatibleTokens", [
      "Y",
      "R",
      "q",
      "Q",
      "M",
      "w",
      "I",
      "D",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(dateString, token, match) {
    const valueCallback = (value) => value - 1;
    switch (token) {
      // 1, 2, ..., 12
      case "L":
        return mapValue(
          parseNumericPattern(numericPatterns.month, dateString),
          valueCallback
        );
      // 01, 02, ..., 12
      case "LL":
        return mapValue(parseNDigits(2, dateString), valueCallback);
      // 1st, 2nd, ..., 12th
      case "Lo":
        return mapValue(
          match.ordinalNumber(dateString, {
            unit: "month"
          }),
          valueCallback
        );
      // Jan, Feb, ..., Dec
      case "LLL":
        return match.month(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match.month(dateString, { width: "narrow", context: "standalone" });
      // J, F, ..., D
      case "LLLLL":
        return match.month(dateString, {
          width: "narrow",
          context: "standalone"
        });
      // January, February, ..., December
      case "LLLL":
      default:
        return match.month(dateString, { width: "wide", context: "standalone" }) || match.month(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match.month(dateString, { width: "narrow", context: "standalone" });
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 11;
  }
  set(date, _flags, value) {
    date.setMonth(value, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setWeek.js
function setWeek(date, week, options) {
  const date_ = toDate(date, options == null ? void 0 : options.in);
  const diff = getWeek(date_, options) - week;
  date_.setDate(date_.getDate() - diff * 7);
  return toDate(date_, options == null ? void 0 : options.in);
}

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/LocalWeekParser.js
var LocalWeekParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 100);
    __publicField(this, "incompatibleTokens", [
      "y",
      "R",
      "u",
      "q",
      "Q",
      "M",
      "L",
      "I",
      "d",
      "D",
      "i",
      "t",
      "T"
    ]);
  }
  parse(dateString, token, match) {
    switch (token) {
      case "w":
        return parseNumericPattern(numericPatterns.week, dateString);
      case "wo":
        return match.ordinalNumber(dateString, { unit: "week" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 53;
  }
  set(date, _flags, value, options) {
    return startOfWeek(setWeek(date, value, options), options);
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setISOWeek.js
function setISOWeek(date, week, options) {
  const _date = toDate(date, options == null ? void 0 : options.in);
  const diff = getISOWeek(_date, options) - week;
  _date.setDate(_date.getDate() - diff * 7);
  return _date;
}

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/ISOWeekParser.js
var ISOWeekParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 100);
    __publicField(this, "incompatibleTokens", [
      "y",
      "Y",
      "u",
      "q",
      "Q",
      "M",
      "L",
      "w",
      "d",
      "D",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(dateString, token, match) {
    switch (token) {
      case "I":
        return parseNumericPattern(numericPatterns.week, dateString);
      case "Io":
        return match.ordinalNumber(dateString, { unit: "week" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 53;
  }
  set(date, _flags, value) {
    return startOfISOWeek(setISOWeek(date, value));
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/DateParser.js
var DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
var DAYS_IN_MONTH_LEAP_YEAR = [
  31,
  29,
  31,
  30,
  31,
  30,
  31,
  31,
  30,
  31,
  30,
  31
];
var DateParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 90);
    __publicField(this, "subPriority", 1);
    __publicField(this, "incompatibleTokens", [
      "Y",
      "R",
      "q",
      "Q",
      "w",
      "I",
      "D",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(dateString, token, match) {
    switch (token) {
      case "d":
        return parseNumericPattern(numericPatterns.date, dateString);
      case "do":
        return match.ordinalNumber(dateString, { unit: "date" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(date, value) {
    const year = date.getFullYear();
    const isLeapYear2 = isLeapYearIndex(year);
    const month = date.getMonth();
    if (isLeapYear2) {
      return value >= 1 && value <= DAYS_IN_MONTH_LEAP_YEAR[month];
    } else {
      return value >= 1 && value <= DAYS_IN_MONTH[month];
    }
  }
  set(date, _flags, value) {
    date.setDate(value);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/DayOfYearParser.js
var DayOfYearParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 90);
    __publicField(this, "subpriority", 1);
    __publicField(this, "incompatibleTokens", [
      "Y",
      "R",
      "q",
      "Q",
      "M",
      "L",
      "w",
      "I",
      "d",
      "E",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(dateString, token, match) {
    switch (token) {
      case "D":
      case "DD":
        return parseNumericPattern(numericPatterns.dayOfYear, dateString);
      case "Do":
        return match.ordinalNumber(dateString, { unit: "date" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(date, value) {
    const year = date.getFullYear();
    const isLeapYear2 = isLeapYearIndex(year);
    if (isLeapYear2) {
      return value >= 1 && value <= 366;
    } else {
      return value >= 1 && value <= 365;
    }
  }
  set(date, _flags, value) {
    date.setMonth(0, value);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setDay.js
function setDay(date, day, options) {
  var _a, _b, _c, _d;
  const defaultOptions = getDefaultOptions();
  const weekStartsOn = (options == null ? void 0 : options.weekStartsOn) ?? ((_b = (_a = options == null ? void 0 : options.locale) == null ? void 0 : _a.options) == null ? void 0 : _b.weekStartsOn) ?? defaultOptions.weekStartsOn ?? ((_d = (_c = defaultOptions.locale) == null ? void 0 : _c.options) == null ? void 0 : _d.weekStartsOn) ?? 0;
  const date_ = toDate(date, options == null ? void 0 : options.in);
  const currentDay = date_.getDay();
  const remainder = day % 7;
  const dayIndex = (remainder + 7) % 7;
  const delta = 7 - weekStartsOn;
  const diff = day < 0 || day > 6 ? day - (currentDay + delta) % 7 : (dayIndex + delta) % 7 - (currentDay + delta) % 7;
  return addDays(date_, diff, options);
}

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/DayParser.js
var DayParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 90);
    __publicField(this, "incompatibleTokens", ["D", "i", "e", "c", "t", "T"]);
  }
  parse(dateString, token, match) {
    switch (token) {
      // Tue
      case "E":
      case "EE":
      case "EEE":
        return match.day(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.day(dateString, { width: "short", context: "formatting" }) || match.day(dateString, { width: "narrow", context: "formatting" });
      // T
      case "EEEEE":
        return match.day(dateString, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "EEEEEE":
        return match.day(dateString, { width: "short", context: "formatting" }) || match.day(dateString, { width: "narrow", context: "formatting" });
      // Tuesday
      case "EEEE":
      default:
        return match.day(dateString, { width: "wide", context: "formatting" }) || match.day(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.day(dateString, { width: "short", context: "formatting" }) || match.day(dateString, { width: "narrow", context: "formatting" });
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 6;
  }
  set(date, _flags, value, options) {
    date = setDay(date, value, options);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/LocalDayParser.js
var LocalDayParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 90);
    __publicField(this, "incompatibleTokens", [
      "y",
      "R",
      "u",
      "q",
      "Q",
      "M",
      "L",
      "I",
      "d",
      "D",
      "E",
      "i",
      "c",
      "t",
      "T"
    ]);
  }
  parse(dateString, token, match, options) {
    const valueCallback = (value) => {
      const wholeWeekDays = Math.floor((value - 1) / 7) * 7;
      return (value + options.weekStartsOn + 6) % 7 + wholeWeekDays;
    };
    switch (token) {
      // 3
      case "e":
      case "ee":
        return mapValue(parseNDigits(token.length, dateString), valueCallback);
      // 3rd
      case "eo":
        return mapValue(
          match.ordinalNumber(dateString, {
            unit: "day"
          }),
          valueCallback
        );
      // Tue
      case "eee":
        return match.day(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.day(dateString, { width: "short", context: "formatting" }) || match.day(dateString, { width: "narrow", context: "formatting" });
      // T
      case "eeeee":
        return match.day(dateString, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "eeeeee":
        return match.day(dateString, { width: "short", context: "formatting" }) || match.day(dateString, { width: "narrow", context: "formatting" });
      // Tuesday
      case "eeee":
      default:
        return match.day(dateString, { width: "wide", context: "formatting" }) || match.day(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.day(dateString, { width: "short", context: "formatting" }) || match.day(dateString, { width: "narrow", context: "formatting" });
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 6;
  }
  set(date, _flags, value, options) {
    date = setDay(date, value, options);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/StandAloneLocalDayParser.js
var StandAloneLocalDayParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 90);
    __publicField(this, "incompatibleTokens", [
      "y",
      "R",
      "u",
      "q",
      "Q",
      "M",
      "L",
      "I",
      "d",
      "D",
      "E",
      "i",
      "e",
      "t",
      "T"
    ]);
  }
  parse(dateString, token, match, options) {
    const valueCallback = (value) => {
      const wholeWeekDays = Math.floor((value - 1) / 7) * 7;
      return (value + options.weekStartsOn + 6) % 7 + wholeWeekDays;
    };
    switch (token) {
      // 3
      case "c":
      case "cc":
        return mapValue(parseNDigits(token.length, dateString), valueCallback);
      // 3rd
      case "co":
        return mapValue(
          match.ordinalNumber(dateString, {
            unit: "day"
          }),
          valueCallback
        );
      // Tue
      case "ccc":
        return match.day(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match.day(dateString, { width: "short", context: "standalone" }) || match.day(dateString, { width: "narrow", context: "standalone" });
      // T
      case "ccccc":
        return match.day(dateString, {
          width: "narrow",
          context: "standalone"
        });
      // Tu
      case "cccccc":
        return match.day(dateString, { width: "short", context: "standalone" }) || match.day(dateString, { width: "narrow", context: "standalone" });
      // Tuesday
      case "cccc":
      default:
        return match.day(dateString, { width: "wide", context: "standalone" }) || match.day(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match.day(dateString, { width: "short", context: "standalone" }) || match.day(dateString, { width: "narrow", context: "standalone" });
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 6;
  }
  set(date, _flags, value, options) {
    date = setDay(date, value, options);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/setISODay.js
function setISODay(date, day, options) {
  const date_ = toDate(date, options == null ? void 0 : options.in);
  const currentDay = getISODay(date_, options);
  const diff = day - currentDay;
  return addDays(date_, diff, options);
}

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/ISODayParser.js
var ISODayParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 90);
    __publicField(this, "incompatibleTokens", [
      "y",
      "Y",
      "u",
      "q",
      "Q",
      "M",
      "L",
      "w",
      "d",
      "D",
      "E",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(dateString, token, match) {
    const valueCallback = (value) => {
      if (value === 0) {
        return 7;
      }
      return value;
    };
    switch (token) {
      // 2
      case "i":
      case "ii":
        return parseNDigits(token.length, dateString);
      // 2nd
      case "io":
        return match.ordinalNumber(dateString, { unit: "day" });
      // Tue
      case "iii":
        return mapValue(
          match.day(dateString, {
            width: "abbreviated",
            context: "formatting"
          }) || match.day(dateString, {
            width: "short",
            context: "formatting"
          }) || match.day(dateString, {
            width: "narrow",
            context: "formatting"
          }),
          valueCallback
        );
      // T
      case "iiiii":
        return mapValue(
          match.day(dateString, {
            width: "narrow",
            context: "formatting"
          }),
          valueCallback
        );
      // Tu
      case "iiiiii":
        return mapValue(
          match.day(dateString, {
            width: "short",
            context: "formatting"
          }) || match.day(dateString, {
            width: "narrow",
            context: "formatting"
          }),
          valueCallback
        );
      // Tuesday
      case "iiii":
      default:
        return mapValue(
          match.day(dateString, {
            width: "wide",
            context: "formatting"
          }) || match.day(dateString, {
            width: "abbreviated",
            context: "formatting"
          }) || match.day(dateString, {
            width: "short",
            context: "formatting"
          }) || match.day(dateString, {
            width: "narrow",
            context: "formatting"
          }),
          valueCallback
        );
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 7;
  }
  set(date, _flags, value) {
    date = setISODay(date, value);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/AMPMParser.js
var AMPMParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 80);
    __publicField(this, "incompatibleTokens", ["b", "B", "H", "k", "t", "T"]);
  }
  parse(dateString, token, match) {
    switch (token) {
      case "a":
      case "aa":
      case "aaa":
        return match.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaaa":
        return match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaa":
      default:
        return match.dayPeriod(dateString, {
          width: "wide",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  set(date, _flags, value) {
    date.setHours(dayPeriodEnumToHours(value), 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/AMPMMidnightParser.js
var AMPMMidnightParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 80);
    __publicField(this, "incompatibleTokens", ["a", "B", "H", "k", "t", "T"]);
  }
  parse(dateString, token, match) {
    switch (token) {
      case "b":
      case "bb":
      case "bbb":
        return match.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbbb":
        return match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbb":
      default:
        return match.dayPeriod(dateString, {
          width: "wide",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  set(date, _flags, value) {
    date.setHours(dayPeriodEnumToHours(value), 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/DayPeriodParser.js
var DayPeriodParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 80);
    __publicField(this, "incompatibleTokens", ["a", "b", "t", "T"]);
  }
  parse(dateString, token, match) {
    switch (token) {
      case "B":
      case "BB":
      case "BBB":
        return match.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBBB":
        return match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBB":
      default:
        return match.dayPeriod(dateString, {
          width: "wide",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  set(date, _flags, value) {
    date.setHours(dayPeriodEnumToHours(value), 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/Hour1to12Parser.js
var Hour1to12Parser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 70);
    __publicField(this, "incompatibleTokens", ["H", "K", "k", "t", "T"]);
  }
  parse(dateString, token, match) {
    switch (token) {
      case "h":
        return parseNumericPattern(numericPatterns.hour12h, dateString);
      case "ho":
        return match.ordinalNumber(dateString, { unit: "hour" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 12;
  }
  set(date, _flags, value) {
    const isPM = date.getHours() >= 12;
    if (isPM && value < 12) {
      date.setHours(value + 12, 0, 0, 0);
    } else if (!isPM && value === 12) {
      date.setHours(0, 0, 0, 0);
    } else {
      date.setHours(value, 0, 0, 0);
    }
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/Hour0to23Parser.js
var Hour0to23Parser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 70);
    __publicField(this, "incompatibleTokens", ["a", "b", "h", "K", "k", "t", "T"]);
  }
  parse(dateString, token, match) {
    switch (token) {
      case "H":
        return parseNumericPattern(numericPatterns.hour23h, dateString);
      case "Ho":
        return match.ordinalNumber(dateString, { unit: "hour" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 23;
  }
  set(date, _flags, value) {
    date.setHours(value, 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/Hour0To11Parser.js
var Hour0To11Parser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 70);
    __publicField(this, "incompatibleTokens", ["h", "H", "k", "t", "T"]);
  }
  parse(dateString, token, match) {
    switch (token) {
      case "K":
        return parseNumericPattern(numericPatterns.hour11h, dateString);
      case "Ko":
        return match.ordinalNumber(dateString, { unit: "hour" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 11;
  }
  set(date, _flags, value) {
    const isPM = date.getHours() >= 12;
    if (isPM && value < 12) {
      date.setHours(value + 12, 0, 0, 0);
    } else {
      date.setHours(value, 0, 0, 0);
    }
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/Hour1To24Parser.js
var Hour1To24Parser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 70);
    __publicField(this, "incompatibleTokens", ["a", "b", "h", "H", "K", "t", "T"]);
  }
  parse(dateString, token, match) {
    switch (token) {
      case "k":
        return parseNumericPattern(numericPatterns.hour24h, dateString);
      case "ko":
        return match.ordinalNumber(dateString, { unit: "hour" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 24;
  }
  set(date, _flags, value) {
    const hours = value <= 24 ? value % 24 : value;
    date.setHours(hours, 0, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/MinuteParser.js
var MinuteParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 60);
    __publicField(this, "incompatibleTokens", ["t", "T"]);
  }
  parse(dateString, token, match) {
    switch (token) {
      case "m":
        return parseNumericPattern(numericPatterns.minute, dateString);
      case "mo":
        return match.ordinalNumber(dateString, { unit: "minute" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 59;
  }
  set(date, _flags, value) {
    date.setMinutes(value, 0, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/SecondParser.js
var SecondParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 50);
    __publicField(this, "incompatibleTokens", ["t", "T"]);
  }
  parse(dateString, token, match) {
    switch (token) {
      case "s":
        return parseNumericPattern(numericPatterns.second, dateString);
      case "so":
        return match.ordinalNumber(dateString, { unit: "second" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 59;
  }
  set(date, _flags, value) {
    date.setSeconds(value, 0);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/FractionOfSecondParser.js
var FractionOfSecondParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 30);
    __publicField(this, "incompatibleTokens", ["t", "T"]);
  }
  parse(dateString, token) {
    const valueCallback = (value) => Math.trunc(value * Math.pow(10, -token.length + 3));
    return mapValue(parseNDigits(token.length, dateString), valueCallback);
  }
  set(date, _flags, value) {
    date.setMilliseconds(value);
    return date;
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/ISOTimezoneWithZParser.js
var ISOTimezoneWithZParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 10);
    __publicField(this, "incompatibleTokens", ["t", "T", "x"]);
  }
  parse(dateString, token) {
    switch (token) {
      case "X":
        return parseTimezonePattern(
          timezonePatterns.basicOptionalMinutes,
          dateString
        );
      case "XX":
        return parseTimezonePattern(timezonePatterns.basic, dateString);
      case "XXXX":
        return parseTimezonePattern(
          timezonePatterns.basicOptionalSeconds,
          dateString
        );
      case "XXXXX":
        return parseTimezonePattern(
          timezonePatterns.extendedOptionalSeconds,
          dateString
        );
      case "XXX":
      default:
        return parseTimezonePattern(timezonePatterns.extended, dateString);
    }
  }
  set(date, flags, value) {
    if (flags.timestampIsSet) return date;
    return constructFrom(
      date,
      date.getTime() - getTimezoneOffsetInMilliseconds(date) - value
    );
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/ISOTimezoneParser.js
var ISOTimezoneParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 10);
    __publicField(this, "incompatibleTokens", ["t", "T", "X"]);
  }
  parse(dateString, token) {
    switch (token) {
      case "x":
        return parseTimezonePattern(
          timezonePatterns.basicOptionalMinutes,
          dateString
        );
      case "xx":
        return parseTimezonePattern(timezonePatterns.basic, dateString);
      case "xxxx":
        return parseTimezonePattern(
          timezonePatterns.basicOptionalSeconds,
          dateString
        );
      case "xxxxx":
        return parseTimezonePattern(
          timezonePatterns.extendedOptionalSeconds,
          dateString
        );
      case "xxx":
      default:
        return parseTimezonePattern(timezonePatterns.extended, dateString);
    }
  }
  set(date, flags, value) {
    if (flags.timestampIsSet) return date;
    return constructFrom(
      date,
      date.getTime() - getTimezoneOffsetInMilliseconds(date) - value
    );
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/TimestampSecondsParser.js
var TimestampSecondsParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 40);
    __publicField(this, "incompatibleTokens", "*");
  }
  parse(dateString) {
    return parseAnyDigitsSigned(dateString);
  }
  set(date, _flags, value) {
    return [constructFrom(date, value * 1e3), { timestampIsSet: true }];
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers/TimestampMillisecondsParser.js
var TimestampMillisecondsParser = class extends Parser {
  constructor() {
    super(...arguments);
    __publicField(this, "priority", 20);
    __publicField(this, "incompatibleTokens", "*");
  }
  parse(dateString) {
    return parseAnyDigitsSigned(dateString);
  }
  set(date, _flags, value) {
    return [constructFrom(date, value), { timestampIsSet: true }];
  }
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parse/_lib/parsers.js
var parsers = {
  G: new EraParser(),
  y: new YearParser(),
  Y: new LocalWeekYearParser(),
  R: new ISOWeekYearParser(),
  u: new ExtendedYearParser(),
  Q: new QuarterParser(),
  q: new StandAloneQuarterParser(),
  M: new MonthParser(),
  L: new StandAloneMonthParser(),
  w: new LocalWeekParser(),
  I: new ISOWeekParser(),
  d: new DateParser(),
  D: new DayOfYearParser(),
  E: new DayParser(),
  e: new LocalDayParser(),
  c: new StandAloneLocalDayParser(),
  i: new ISODayParser(),
  a: new AMPMParser(),
  b: new AMPMMidnightParser(),
  B: new DayPeriodParser(),
  h: new Hour1to12Parser(),
  H: new Hour0to23Parser(),
  K: new Hour0To11Parser(),
  k: new Hour1To24Parser(),
  m: new MinuteParser(),
  s: new SecondParser(),
  S: new FractionOfSecondParser(),
  X: new ISOTimezoneWithZParser(),
  x: new ISOTimezoneParser(),
  t: new TimestampSecondsParser(),
  T: new TimestampMillisecondsParser()
};

// node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/parseISO.js
function parseISO(argument, options) {
  const invalidDate = () => constructFrom(options == null ? void 0 : options.in, NaN);
  const additionalDigits = (options == null ? void 0 : options.additionalDigits) ?? 2;
  const dateStrings = splitDateString(argument);
  let date;
  if (dateStrings.date) {
    const parseYearResult = parseYear(dateStrings.date, additionalDigits);
    date = parseDate(parseYearResult.restDateString, parseYearResult.year);
  }
  if (!date || isNaN(+date)) return invalidDate();
  const timestamp = +date;
  let time = 0;
  let offset;
  if (dateStrings.time) {
    time = parseTime(dateStrings.time);
    if (isNaN(time)) return invalidDate();
  }
  if (dateStrings.timezone) {
    offset = parseTimezone(dateStrings.timezone);
    if (isNaN(offset)) return invalidDate();
  } else {
    const tmpDate = new Date(timestamp + time);
    const result = toDate(0, options == null ? void 0 : options.in);
    result.setFullYear(
      tmpDate.getUTCFullYear(),
      tmpDate.getUTCMonth(),
      tmpDate.getUTCDate()
    );
    result.setHours(
      tmpDate.getUTCHours(),
      tmpDate.getUTCMinutes(),
      tmpDate.getUTCSeconds(),
      tmpDate.getUTCMilliseconds()
    );
    return result;
  }
  return toDate(timestamp + time + offset, options == null ? void 0 : options.in);
}
var patterns = {
  dateTimeDelimiter: /[T ]/,
  timeZoneDelimiter: /[Z ]/i,
  timezone: /([Z+-].*)$/
};
var dateRegex = /^-?(?:(\d{3})|(\d{2})(?:-?(\d{2}))?|W(\d{2})(?:-?(\d{1}))?|)$/;
var timeRegex = /^(\d{2}(?:[.,]\d*)?)(?::?(\d{2}(?:[.,]\d*)?))?(?::?(\d{2}(?:[.,]\d*)?))?$/;
var timezoneRegex = /^([+-])(\d{2})(?::?(\d{2}))?$/;
function splitDateString(dateString) {
  const dateStrings = {};
  const array = dateString.split(patterns.dateTimeDelimiter);
  let timeString;
  if (array.length > 2) {
    return dateStrings;
  }
  if (/:/.test(array[0])) {
    timeString = array[0];
  } else {
    dateStrings.date = array[0];
    timeString = array[1];
    if (patterns.timeZoneDelimiter.test(dateStrings.date)) {
      dateStrings.date = dateString.split(patterns.timeZoneDelimiter)[0];
      timeString = dateString.substr(
        dateStrings.date.length,
        dateString.length
      );
    }
  }
  if (timeString) {
    const token = patterns.timezone.exec(timeString);
    if (token) {
      dateStrings.time = timeString.replace(token[1], "");
      dateStrings.timezone = token[1];
    } else {
      dateStrings.time = timeString;
    }
  }
  return dateStrings;
}
function parseYear(dateString, additionalDigits) {
  const regex = new RegExp(
    "^(?:(\\d{4}|[+-]\\d{" + (4 + additionalDigits) + "})|(\\d{2}|[+-]\\d{" + (2 + additionalDigits) + "})$)"
  );
  const captures = dateString.match(regex);
  if (!captures) return { year: NaN, restDateString: "" };
  const year = captures[1] ? parseInt(captures[1]) : null;
  const century = captures[2] ? parseInt(captures[2]) : null;
  return {
    year: century === null ? year : century * 100,
    restDateString: dateString.slice((captures[1] || captures[2]).length)
  };
}
function parseDate(dateString, year) {
  if (year === null) return /* @__PURE__ */ new Date(NaN);
  const captures = dateString.match(dateRegex);
  if (!captures) return /* @__PURE__ */ new Date(NaN);
  const isWeekDate = !!captures[4];
  const dayOfYear = parseDateUnit(captures[1]);
  const month = parseDateUnit(captures[2]) - 1;
  const day = parseDateUnit(captures[3]);
  const week = parseDateUnit(captures[4]);
  const dayOfWeek = parseDateUnit(captures[5]) - 1;
  if (isWeekDate) {
    if (!validateWeekDate(year, week, dayOfWeek)) {
      return /* @__PURE__ */ new Date(NaN);
    }
    return dayOfISOWeekYear(year, week, dayOfWeek);
  } else {
    const date = /* @__PURE__ */ new Date(0);
    if (!validateDate(year, month, day) || !validateDayOfYearDate(year, dayOfYear)) {
      return /* @__PURE__ */ new Date(NaN);
    }
    date.setUTCFullYear(year, month, Math.max(dayOfYear, day));
    return date;
  }
}
function parseDateUnit(value) {
  return value ? parseInt(value) : 1;
}
function parseTime(timeString) {
  const captures = timeString.match(timeRegex);
  if (!captures) return NaN;
  const hours = parseTimeUnit(captures[1]);
  const minutes = parseTimeUnit(captures[2]);
  const seconds = parseTimeUnit(captures[3]);
  if (!validateTime(hours, minutes, seconds)) {
    return NaN;
  }
  return hours * millisecondsInHour + minutes * millisecondsInMinute + seconds * 1e3;
}
function parseTimeUnit(value) {
  return value && parseFloat(value.replace(",", ".")) || 0;
}
function parseTimezone(timezoneString) {
  if (timezoneString === "Z") return 0;
  const captures = timezoneString.match(timezoneRegex);
  if (!captures) return 0;
  const sign = captures[1] === "+" ? -1 : 1;
  const hours = parseInt(captures[2]);
  const minutes = captures[3] && parseInt(captures[3]) || 0;
  if (!validateTimezone(hours, minutes)) {
    return NaN;
  }
  return sign * (hours * millisecondsInHour + minutes * millisecondsInMinute);
}
function dayOfISOWeekYear(isoWeekYear, week, day) {
  const date = /* @__PURE__ */ new Date(0);
  date.setUTCFullYear(isoWeekYear, 0, 4);
  const fourthOfJanuaryDay = date.getUTCDay() || 7;
  const diff = (week - 1) * 7 + day + 1 - fourthOfJanuaryDay;
  date.setUTCDate(date.getUTCDate() + diff);
  return date;
}
var daysInMonths = [31, null, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function isLeapYearIndex2(year) {
  return year % 400 === 0 || year % 4 === 0 && year % 100 !== 0;
}
function validateDate(year, month, date) {
  return month >= 0 && month <= 11 && date >= 1 && date <= (daysInMonths[month] || (isLeapYearIndex2(year) ? 29 : 28));
}
function validateDayOfYearDate(year, dayOfYear) {
  return dayOfYear >= 1 && dayOfYear <= (isLeapYearIndex2(year) ? 366 : 365);
}
function validateWeekDate(_year, week, day) {
  return week >= 1 && week <= 53 && day >= 0 && day <= 6;
}
function validateTime(hours, minutes, seconds) {
  if (hours === 24) {
    return minutes === 0 && seconds === 0;
  }
  return seconds >= 0 && seconds < 60 && minutes >= 0 && minutes < 60 && hours >= 0 && hours < 25;
}
function validateTimezone(_hours, minutes) {
  return minutes >= 0 && minutes <= 59;
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/ui/calendar.js
var import_jsx_runtime22 = __toESM(require_jsx_runtime(), 1);
function Calendar({ locale, selected, onSelect }) {
  return (0, import_jsx_runtime22.jsx)(DayPicker, { mode: "single", locale, selected, onSelect, showOutsideDays: true, className: "w-fit p-1 text-sm", classNames: {
    months: "relative flex flex-col gap-4",
    month: "relative flex w-full flex-col gap-4",
    month_caption: "flex h-8 w-full items-center justify-center px-8 font-medium",
    nav: "absolute inset-x-0 top-0 z-10 flex h-8 w-full items-center justify-between px-1",
    button_previous: "inline-flex size-8 items-center justify-center rounded-md hover:bg-muted",
    button_next: "inline-flex size-8 items-center justify-center rounded-md hover:bg-muted",
    month_grid: "w-full border-collapse",
    weekdays: "flex",
    weekday: "w-9 rounded-md text-center text-xs font-normal text-muted-foreground",
    week: "mt-1 flex w-full",
    day: "size-9 p-0 text-center",
    day_button: "inline-flex size-9 items-center justify-center rounded-md text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    selected: "[&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:hover:bg-primary",
    today: "[&>button]:bg-accent [&>button]:text-accent-foreground",
    outside: "[&>button]:text-muted-foreground/50",
    disabled: "[&>button]:opacity-50"
  } });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/ui/popover.js
var import_jsx_runtime23 = __toESM(require_jsx_runtime(), 1);
function Popover({ ...props }) {
  return (0, import_jsx_runtime23.jsx)(index_parts_exports4.Root, { "data-slot": "popover", ...props });
}
function PopoverTrigger({ ...props }) {
  return (0, import_jsx_runtime23.jsx)(index_parts_exports4.Trigger, { "data-slot": "popover-trigger", ...props });
}
function PopoverContent({ className, align = "center", alignOffset = 0, side = "bottom", sideOffset = 4, ...props }) {
  return (0, import_jsx_runtime23.jsx)(index_parts_exports4.Portal, { children: (0, import_jsx_runtime23.jsx)(index_parts_exports4.Positioner, { align, alignOffset, side, sideOffset, className: "isolate z-50", children: (0, import_jsx_runtime23.jsx)(index_parts_exports4.Popup, { "data-slot": "popover-content", className: cn("z-50 flex w-72 origin-(--transform-origin) flex-col gap-2.5 rounded-lg bg-popover p-2.5 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props }) }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-sync-policy-fields.js
var calendarLocales = {
  "en-US": enUS,
  "zh-CN": zhCN,
  "zh-TW": zhTW,
  "ja-JP": ja,
  "es-ES": es,
  "pt-BR": ptBR,
  "fr-FR": fr,
  "de-DE": de,
  "vi-VN": vi,
  "id-ID": id
};
function MailSyncPolicyFields({ value, labels, disabled = false, onChange }) {
  const { t, i18n } = useTranslation(MAIL_PLUGIN_NS);
  const [open, setOpen] = (0, import_react11.useState)(false);
  const locale = calendarLocales[i18n.language ?? "en-US"] ?? enUS;
  const selected = value.receivedAfter ? parseISO(value.receivedAfter) : void 0;
  return (0, import_jsx_runtime24.jsxs)("div", { className: "grid max-w-sm gap-2 text-sm font-medium", children: [(0, import_jsx_runtime24.jsx)("span", { children: labels.receivedAfter }), (0, import_jsx_runtime24.jsxs)(Popover, { open, onOpenChange: setOpen, children: [(0, import_jsx_runtime24.jsxs)(PopoverTrigger, { render: (0, import_jsx_runtime24.jsx)(Button, { variant: "outline", disabled }), className: "w-full justify-start text-left font-normal", "aria-label": labels.receivedAfter, children: [(0, import_jsx_runtime24.jsx)(CalendarDays, { className: "size-4", "aria-hidden": "true" }), selected ? format(selected, "PPP", { locale }) : (0, import_jsx_runtime24.jsx)("span", { className: "text-muted-foreground", children: t("settings.initialSync.pickDate", {
    defaultValue: "Pick a date"
  }) })] }), (0, import_jsx_runtime24.jsx)(PopoverContent, { align: "start", className: "w-auto p-2", children: (0, import_jsx_runtime24.jsx)(Calendar, { locale, selected, onSelect: (date) => {
    onChange({
      ...value,
      receivedAfter: date ? format(date, "yyyy-MM-dd") : ""
    });
    setOpen(false);
  } }) })] })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mailbox-sidebar.js
var import_jsx_runtime25 = __toESM(require_jsx_runtime(), 1);
var import_react12 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-folders.js
var STANDARD_FOLDER_ALIASES = {
  inbox: "inbox",
  sent: "sent",
  sent_items: "sent",
  sent_mail: "sent",
  sent_messages: "sent",
  draft: "drafts",
  drafts: "drafts",
  draft_messages: "drafts",
  trash: "trash",
  deleted: "trash",
  deleted_items: "trash",
  deleted_messages: "trash",
  bin: "trash",
  recycle_bin: "trash",
  junk: "junk",
  junk_email: "junk",
  spam: "junk",
  bulk_mail: "junk",
  archive: "archive",
  archived: "archive"
};
var SYSTEM_FOLDER_DEFINITIONS = {
  all: { name: "allMail", order: 0 },
  all_mail: { name: "allMail", order: 0 },
  chat: { name: "chat", order: 1 },
  chats: { name: "chat", order: 1 },
  important: { name: "important", order: 2 },
  starred: { name: "starred", order: 3 },
  unread: { name: "unread", order: 4 },
  category_personal: { name: "personal", order: 5 },
  category_social: { name: "social", order: 6 },
  category_promotions: { name: "promotions", order: 7 },
  category_updates: { name: "updates", order: 8 },
  category_forums: { name: "forums", order: 9 }
};
var STANDARD_FOLDER_ORDER = {
  inbox: 0,
  sent: 1,
  drafts: 2,
  archive: 3,
  junk: 4,
  trash: 5
};
var folderNameCollator = new Intl.Collator(void 0, {
  numeric: true,
  sensitivity: "base"
});
function getMailFolderDisplayName(folder, defaultNames, systemNames) {
  const alias = normalizeFolderAlias(folder.name);
  const inferredType = STANDARD_FOLDER_ALIASES[alias];
  const type = folder.type === "custom" ? inferredType : folder.type;
  if (type && Object.hasOwn(defaultNames, type)) {
    return defaultNames[type];
  }
  const systemFolder = SYSTEM_FOLDER_DEFINITIONS[alias];
  return systemFolder ? systemNames[systemFolder.name] : folder.name;
}
function getMailFolderDisplayItems(folders, defaultNames, systemNames) {
  const sorted = [...folders].sort((left, right) => {
    const leftAlias = normalizeFolderAlias(left.name);
    const rightAlias = normalizeFolderAlias(right.name);
    const leftRank = getFolderOrder(left, leftAlias);
    const rightRank = getFolderOrder(right, rightAlias);
    return leftRank - rightRank || folderNameCollator.compare(getMailFolderDisplayName(left, defaultNames, systemNames), getMailFolderDisplayName(right, defaultNames, systemNames)) || folderNameCollator.compare(left.name, right.name) || left.providerFolderId.localeCompare(right.providerFolderId);
  });
  const localizedNames = sorted.map((folder) => getMailFolderDisplayName(folder, defaultNames, systemNames));
  const counts = /* @__PURE__ */ new Map();
  for (const name of localizedNames) {
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  const occurrences = /* @__PURE__ */ new Map();
  return sorted.map((folder, index) => {
    const name = localizedNames[index];
    if ((counts.get(name) ?? 0) < 2)
      return { folder, name };
    const occurrence = (occurrences.get(name) ?? 0) + 1;
    occurrences.set(name, occurrence);
    const originalName = folder.name.trim();
    return {
      folder,
      name: folderNameCollator.compare(name, originalName) === 0 ? `${name} (${occurrence})` : `${name} · ${originalName}`
    };
  });
}
function getFolderOrder(folder, alias) {
  var _a;
  const type = folder.type === "custom" ? STANDARD_FOLDER_ALIASES[alias] : folder.type;
  if (type && Object.hasOwn(STANDARD_FOLDER_ORDER, type)) {
    return STANDARD_FOLDER_ORDER[type];
  }
  const systemOrder = (_a = SYSTEM_FOLDER_DEFINITIONS[alias]) == null ? void 0 : _a.order;
  return systemOrder === void 0 ? 100 : 6 + systemOrder;
}
function normalizeFolderAlias(name) {
  const leaf = name.trim().split(/[\\/.:>]/u).at(-1) ?? name;
  return leaf.toLocaleLowerCase().replace(/[\s-]+/gu, "_");
}
var DEFAULT_FOLDER_DEFINITIONS = [
  {
    type: "inbox",
    providerFolderId: MAIL_VIRTUAL_FOLDER_IDS.inbox,
    virtualProviderFolderId: MAIL_VIRTUAL_FOLDER_IDS.inbox,
    key: "inbox"
  },
  {
    type: "sent",
    providerFolderId: MAIL_VIRTUAL_FOLDER_IDS.sent,
    virtualProviderFolderId: MAIL_VIRTUAL_FOLDER_IDS.sent,
    key: "sent"
  },
  {
    type: "drafts",
    providerFolderId: MAIL_LOCAL_DRAFT_FOLDER_ID,
    virtualProviderFolderId: MAIL_VIRTUAL_FOLDER_IDS.drafts,
    key: "drafts"
  },
  {
    type: "trash",
    providerFolderId: MAIL_VIRTUAL_FOLDER_IDS.trash,
    virtualProviderFolderId: MAIL_VIRTUAL_FOLDER_IDS.trash,
    key: "trash"
  },
  {
    type: "junk",
    providerFolderId: MAIL_VIRTUAL_FOLDER_IDS.junk,
    virtualProviderFolderId: MAIL_VIRTUAL_FOLDER_IDS.junk,
    key: "junk"
  },
  {
    type: "archive",
    providerFolderId: MAIL_VIRTUAL_FOLDER_IDS.archive,
    virtualProviderFolderId: MAIL_VIRTUAL_FOLDER_IDS.archive,
    key: "archive"
  }
];
function getVirtualMailFolders(names) {
  return DEFAULT_FOLDER_DEFINITIONS.filter((definition) => definition.type === "inbox" || definition.type === "sent" || definition.type === "drafts").map((definition) => ({
    id: `__all__:${definition.virtualProviderFolderId}`,
    accountId: "__all__",
    providerFolderId: definition.virtualProviderFolderId,
    type: definition.type,
    name: names[definition.key],
    kind: "folder"
  }));
}
function getMailFolderSections(accountId, folders, names) {
  const selectedStandardFolderIds = /* @__PURE__ */ new Set();
  const standardFolders = DEFAULT_FOLDER_DEFINITIONS.map((definition) => {
    const existing = folders.find((folder) => folder.type === definition.type);
    if (existing) {
      selectedStandardFolderIds.add(existing.providerFolderId);
      return existing;
    }
    return {
      id: `${accountId}:${definition.providerFolderId}`,
      accountId,
      providerFolderId: definition.providerFolderId,
      type: definition.type,
      name: names[definition.key],
      kind: "folder"
    };
  });
  const additionalStandardFolders = folders.filter((folder) => folder.type !== "custom" && !selectedStandardFolderIds.has(folder.providerFolderId));
  const customFolders = folders.filter((folder) => folder.type === "custom" && !isCoreFolderAlias(folder.providerFolderId) && !isCoreFolderAlias(folder.name));
  return {
    standard: standardFolders,
    other: [...additionalStandardFolders, ...customFolders]
  };
}
function isCoreFolderAlias(value) {
  const normalized = value.trim().toLowerCase();
  const leaf = normalized.split(/[\\/.:>]/u).at(-1) ?? normalized;
  return [
    "inbox",
    "sent",
    "sent items",
    "sent mail",
    "sent messages",
    "draft",
    "drafts",
    "trash",
    "deleted",
    "deleted items",
    "bin",
    "junk",
    "junk email",
    "spam",
    "archive",
    "archived"
  ].includes(leaf);
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mailbox-sidebar.js
var folderIcons = {
  inbox: Inbox,
  sent: Send,
  drafts: FileText,
  trash: Trash2,
  junk: ShieldAlert,
  archive: Archive,
  custom: Folder
};
function MailboxSidebar({ accounts, accountId, folderId, folderAccountId, folders, accountFolderGroups, labelId, customLabels, labels, onAccountChange, onFolderChange, onLabelChange, onSmartViewChange, smartView }) {
  const [collapsedAccountIds, setCollapsedAccountIds] = (0, import_react12.useState)(() => /* @__PURE__ */ new Set());
  const orderedFolders = getMailFolderDisplayItems(folders, labels.folderNames, labels.systemFolderNames);
  const inboxFolderItem = orderedFolders.find(({ folder }) => folder.type === "inbox");
  const otherFolderItems = orderedFolders.filter(({ folder }) => folder.type !== "inbox");
  const visibleAccountFolderGroups = accountFolderGroups.filter((group) => !accountId || group.accountId === accountId);
  const renderFolderButton = (folder, ownerAccountId, ownerAccountLabel, displayName) => {
    const Icon = folderIcons[folder.type] ?? Folder;
    const selected = folderId === folder.providerFolderId && folderAccountId === ownerAccountId || folder.type === "inbox" && folderId === MAIL_VIRTUAL_FOLDER_IDS.inbox && !folderAccountId && (!ownerAccountId || ownerAccountId === accountId);
    return (0, import_jsx_runtime25.jsx)(SidebarButton, { accountLabel: ownerAccountLabel, active: selected, icon: Icon, label: displayName ?? folder.name, onClick: () => {
      if (selected)
        return;
      onSmartViewChange("all");
      onFolderChange(folder.providerFolderId, ownerAccountId);
    } }, `${ownerAccountId ?? accountId}:${folder.id}`);
  };
  return (0, import_jsx_runtime25.jsxs)("aside", { className: "flex h-full min-h-0 flex-col overflow-y-auto border-r bg-muted/20 p-3", children: [(0, import_jsx_runtime25.jsxs)("label", { className: "grid gap-2 text-xs font-medium text-muted-foreground", children: [labels.account, (0, import_jsx_runtime25.jsxs)(NativeSelect, { className: "bg-background", onChange: (event) => onAccountChange(event.target.value), value: accountId, children: [(0, import_jsx_runtime25.jsx)("option", { value: "", children: labels.allAccounts }), accounts.map((account) => (0, import_jsx_runtime25.jsxs)("option", { value: account.id, children: [account.address, labels.needsReauthorization && (account.status === "reauthorizationRequired" || account.status === "revoked") ? ` — ${labels.needsReauthorization}` : ""] }, account.id))] })] }), (0, import_jsx_runtime25.jsxs)("nav", { "aria-label": labels.folders, className: "mt-4 space-y-1", children: [inboxFolderItem ? renderFolderButton(inboxFolderItem.folder, accountId || void 0, void 0, inboxFolderItem.name) : null, (0, import_jsx_runtime25.jsx)(SidebarButton, { active: !folderId && !labelId && smartView === "unread", icon: MailOpen, label: labels.unread, onClick: () => {
    onFolderChange(void 0);
    onLabelChange(void 0);
    onSmartViewChange("unread");
  } }), (0, import_jsx_runtime25.jsx)(SidebarButton, { active: !folderId && !labelId && smartView === "starred", icon: Star, label: labels.starred, onClick: () => {
    onFolderChange(void 0);
    onLabelChange(void 0);
    onSmartViewChange("starred");
  } })] }), accountId ? accounts.length > 0 ? (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [(0, import_jsx_runtime25.jsx)("p", { className: "mt-6 px-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase", children: labels.folders }), (0, import_jsx_runtime25.jsxs)("nav", { "aria-label": labels.folders, className: "mt-2 space-y-1", children: [otherFolderItems.map(({ folder, name }) => renderFolderButton(folder, accountId, void 0, name)), visibleAccountFolderGroups.flatMap((group) => getMailFolderDisplayItems(group.folders, labels.folderNames, labels.systemFolderNames).map(({ folder, name }) => renderFolderButton(folder, group.accountId, group.accountLabel, name)))] })] }) : null : (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [otherFolderItems.length > 0 ? (0, import_jsx_runtime25.jsx)("nav", { "aria-label": labels.folders, className: "mt-1 space-y-1", children: otherFolderItems.map(({ folder, name }) => renderFolderButton(folder, void 0, void 0, name)) }) : null, accounts.length > 0 ? (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [(0, import_jsx_runtime25.jsx)("p", { className: "mt-6 px-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase", children: labels.accounts }), (0, import_jsx_runtime25.jsx)("nav", { "aria-label": labels.accounts, className: "mt-2 space-y-1", children: visibleAccountFolderGroups.map((group) => {
    const expanded = !collapsedAccountIds.has(group.accountId);
    const Chevron = expanded ? ChevronDown : ChevronRight;
    return (0, import_jsx_runtime25.jsxs)("div", { children: [(0, import_jsx_runtime25.jsxs)(Button, { "aria-expanded": expanded, className: "w-full justify-between gap-2 rounded-lg px-2.5 text-left text-sm font-medium", onClick: () => setCollapsedAccountIds((current) => {
      const next = new Set(current);
      if (next.has(group.accountId)) {
        next.delete(group.accountId);
      } else {
        next.add(group.accountId);
      }
      return next;
    }), type: "button", variant: "ghost", children: [(0, import_jsx_runtime25.jsx)(Chevron, { "aria-hidden": "true", className: "size-4 shrink-0 text-muted-foreground" }), (0, import_jsx_runtime25.jsx)("span", { className: "min-w-0 flex-1 truncate", title: group.accountLabel, children: group.accountLabel })] }), expanded ? (0, import_jsx_runtime25.jsx)("div", { "aria-label": group.accountLabel, className: "ml-3 space-y-1 border-l pl-2", role: "group", children: getMailFolderDisplayItems(group.folders, labels.folderNames, labels.systemFolderNames).map(({ folder, name }) => renderFolderButton(folder, group.accountId, group.accountLabel, name)) }) : null] }, group.accountId);
  }) })] }) : null] }), customLabels.length > 0 ? (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [(0, import_jsx_runtime25.jsx)("p", { className: "mt-6 px-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase", children: labels.labels }), (0, import_jsx_runtime25.jsx)("nav", { "aria-label": labels.labels, className: "mt-2 space-y-1", children: customLabels.map((label) => (0, import_jsx_runtime25.jsx)(SidebarButton, { active: labelId === label.id, color: label.color, label: label.name, onClick: () => {
    onSmartViewChange("all");
    onLabelChange(labelId === label.id ? void 0 : label.id);
  } }, label.id)) })] }) : null] });
}
function SidebarButton({ accountLabel, active, color, icon: Icon, label, onClick }) {
  return (0, import_jsx_runtime25.jsxs)(Button, { "aria-label": accountLabel ? `${label} — ${accountLabel}` : void 0, "aria-current": active ? "page" : void 0, className: cn("h-9 w-full justify-start gap-2 rounded-lg px-2.5 text-left text-sm", active && "bg-primary/10 font-medium text-primary hover:bg-primary/15"), onClick, type: "button", variant: "ghost", children: [color ? (0, import_jsx_runtime25.jsx)(MailLabelColorDot, { color }) : Icon ? (0, import_jsx_runtime25.jsx)(Icon, { "aria-hidden": "true", className: "size-4 shrink-0" }) : null, (0, import_jsx_runtime25.jsx)("span", { className: "min-w-0 flex-1 truncate", children: label })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/shared/mail-sync-date.js
function mailSyncDateMonthsAgo(months, now = /* @__PURE__ */ new Date()) {
  const value = new Date(now);
  const day = value.getUTCDate();
  value.setUTCDate(1);
  value.setUTCMonth(value.getUTCMonth() - months);
  const lastDay = new Date(Date.UTC(value.getUTCFullYear(), value.getUTCMonth() + 1, 0)).getUTCDate();
  value.setUTCDate(Math.min(day, lastDay));
  return value.toISOString().slice(0, 10);
}

export {
  MAIL_REALTIME_TOPIC,
  subscribeToMailInvalidations,
  MAIL_UNREAD_COUNT_CHANGED_EVENT,
  useMailUnreadCount,
  uploadedImageContentId,
  composerImageSources,
  removeEditorImage,
  referencedImageIds,
  normalizeImageId,
  mailEditorLabels,
  MailSlotBoundary,
  MailRichTextEditor,
  Dialog,
  DialogPortal,
  DialogPopup,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  MailAccountConnector,
  MAIL_LABEL_COLORS,
  DEFAULT_MAIL_LABEL_COLOR,
  MAIL_VIRTUAL_FOLDER_IDS,
  MailConversationView,
  MailMessageList,
  MailLabelManager,
  MailSignatureManager,
  MailSyncPolicyFields,
  MailTemplateManager,
  getMailFolderDisplayName,
  getVirtualMailFolders,
  getMailFolderSections,
  MailboxSidebar,
  mailSyncDateMonthsAgo
};
//# sourceMappingURL=chunk-BWCAVYB5.js.map
