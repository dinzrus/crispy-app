import {
  AgentLine,
  ChatWorkspace,
  ConversationAssociationsProvider,
  ConversationHeader,
  ConversationHeading,
  ConversationMetadata,
  ConversationView,
  DeleteConversationDialog,
  HeaderChoiceSlotContext,
  LoadError,
  PAGE_COLUMN,
  Pulse,
  ShareConversation,
  replaceable,
  useChatMode,
  useChatTranslation,
  useConversationSources
} from "./chunk-LSX7I4HR.js";
import {
  useAgentText
} from "./chunk-ETVVPCUD.js";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "./chunk-MUB5NSZ7.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "./chunk-YGNYN3QR.js";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from "./chunk-6FXOOV6Y.js";
import {
  Input
} from "./chunk-OYFAT4QU.js";
import {
  useFormatters
} from "./chunk-XWICTW5Q.js";
import {
  Skeleton
} from "./chunk-3NAL7OK5.js";
import {
  AgentsOptionsContext,
  CapturingPageDraftContext,
  PageDraftStoreContext,
  useChatPages
} from "./chunk-OYCTS65F.js";
import {
  CHAT_MOBILE_QUERY,
  CHAT_PANEL_ATTRIBUTE,
  CHAT_PANEL_ID,
  ChatPanelScope,
  agentsOfMode,
  isChatShortcut,
  useChatPageTracking,
  useChatPanel
} from "./chunk-JAXMYK7Q.js";
import {
  chatIsRunning,
  useChatAgents,
  useConversation,
  useConversationActions,
  useConversationList
} from "./chunk-AR7TKKFO.js";
import {
  CONVERSATION_TITLE_MAX,
  PANEL_SOURCE
} from "./chunk-RLPP4SRK.js";
import {
  Button
} from "./chunk-42UAENNV.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  Archive,
  ArchiveRestore,
  BotMessageSquare,
  Ellipsis,
  History,
  Maximize2,
  PanelRight,
  Pencil,
  Search,
  Share2,
  SquarePen,
  Trash2,
  X
} from "./chunk-LTCDQ2QN.js";
import {
  useLocation,
  useNavigate
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  resolveAppUrl
} from "./chunk-5PPJBEGS.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/chat-panel.js
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
var import_react8 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/panel-frame.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react3 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/use-media-query.js
var import_react = __toESM(require_react(), 1);
function useMediaQuery(query, fallback = false) {
  return (0, import_react.useSyncExternalStore)((onChange) => {
    if (typeof window === "undefined" || !window.matchMedia)
      return () => {
      };
    const list = window.matchMedia(query);
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, () => typeof window === "undefined" || !window.matchMedia ? fallback : window.matchMedia(query).matches, () => fallback);
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/use-keyboard-fit.js
var import_react2 = __toESM(require_react(), 1);
function useKeyboardFit() {
  const elementRef = (0, import_react2.useRef)(null);
  const [attached, setAttached] = (0, import_react2.useState)(0);
  (0, import_react2.useEffect)(() => {
    const viewport = window.visualViewport;
    const element = elementRef.current;
    if (!element || !viewport)
      return;
    const { style, dataset } = element;
    const fit = () => {
      const keyboard = window.matchMedia("(max-width: 767px)").matches && viewport.scale === 1 && viewport.height < window.innerHeight;
      style.height = keyboard ? `${Math.max(0, viewport.offsetTop + viewport.height - element.getBoundingClientRect().top)}px` : "";
      if (keyboard)
        dataset.keyboard = "";
      else
        delete dataset.keyboard;
    };
    fit();
    viewport.addEventListener("resize", fit);
    viewport.addEventListener("scroll", fit);
    return () => {
      viewport.removeEventListener("resize", fit);
      viewport.removeEventListener("scroll", fit);
      style.height = "";
      delete dataset.keyboard;
    };
  }, [attached]);
  return (0, import_react2.useCallback)((next) => {
    if (elementRef.current === next)
      return;
    elementRef.current = next;
    setAttached((count) => count + 1);
  }, []);
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/panel-frame.js
var CHAT_PANEL_WIDTH = 420;
function ConversationPanelFrame({ children, title, preferComposer = false, width = CHAT_PANEL_WIDTH }) {
  const panel = useChatPanel();
  const mobile = useMediaQuery(CHAT_MOBILE_QUERY);
  const [mounted, setMounted] = (0, import_react3.useState)(panel.open);
  const asideRef = (0, import_react3.useRef)(null);
  const dialogRef = (0, import_react3.useRef)(null);
  const fitKeyboard = useKeyboardFit();
  const dialogElement = (0, import_react3.useCallback)((element) => {
    dialogRef.current = element;
    fitKeyboard(element);
  }, [fitKeyboard]);
  if (panel.open && !mounted)
    setMounted(true);
  const { mode, setMode, setView, focusComposer, closeChat, open } = panel;
  const { pathname } = useLocation();
  const previousPathRef = (0, import_react3.useRef)(pathname);
  const expandedPathRef = (0, import_react3.useRef)(null);
  (0, import_react3.useEffect)(() => {
    const changed = previousPathRef.current !== pathname;
    previousPathRef.current = pathname;
    if (mode !== "expanded") {
      expandedPathRef.current = null;
      return;
    }
    if (expandedPathRef.current === null) {
      expandedPathRef.current = window.location.pathname;
      return;
    }
    if (changed && resolveAppUrl(pathname) !== expandedPathRef.current)
      setMode("docked");
  }, [pathname, mode, setMode]);
  (0, import_react3.useEffect)(() => {
    const element = asideRef.current;
    if (open && !mobile && element && !element.contains(document.activeElement))
      element.focus();
  }, [open, mobile, mounted]);
  (0, import_react3.useEffect)(() => {
    const element = asideRef.current;
    if (!element || !open)
      return void 0;
    function onKeyDown(event) {
      if (event.key !== "Escape" || event.defaultPrevented)
        return;
      event.preventDefault();
      if (mode === "expanded") {
        setView("chat");
        setMode("docked");
        focusComposer();
      } else
        closeChat();
    }
    element.addEventListener("keydown", onKeyDown);
    return () => element.removeEventListener("keydown", onKeyDown);
  }, [open, mode, setMode, setView, focusComposer, closeChat, mounted, mobile]);
  if (!mounted)
    return null;
  const marker = { [CHAT_PANEL_ATTRIBUTE]: "" };
  if (mobile)
    return (0, import_jsx_runtime.jsx)(Dialog, { open, onOpenChange: (next) => {
      if (!next)
        closeChat();
    }, children: (0, import_jsx_runtime.jsxs)(DialogContent, {
      ref: dialogElement,
      // The dialog itself takes the focus on opening: its first control is the title's rename button, whose focus
      // ring would greet every opening, and focusing the box would raise the keyboard over the conversation.
      initialFocus: () => {
        var _a;
        return preferComposer ? ((_a = dialogRef.current) == null ? void 0 : _a.querySelector("textarea")) ?? dialogRef.current : dialogRef.current;
      },
      id: CHAT_PANEL_ID,
      ...marker,
      showCloseButton: false,
      // Pinned to the top rather than centred: the keyboard fit shortens it from the bottom, so its composer ends
      // where the keyboard begins.
      className: "top-0 left-0 flex h-dvh max-h-dvh w-full max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none p-0 sm:max-w-none",
      "data-testid": "chat-panel",
      "data-mode": "mobile",
      children: [(0, import_jsx_runtime.jsx)(DialogTitle, { className: "sr-only", children: title }), children]
    }) });
  const expanded = mode === "expanded";
  return (0, import_jsx_runtime.jsx)("aside", { ref: asideRef, tabIndex: -1, id: CHAT_PANEL_ID, ...marker, "aria-label": title, hidden: !open, "data-mode": expanded ? "expanded" : "docked", "data-testid": "chat-panel", className: cn("flex min-h-0 min-w-0 flex-col overflow-hidden bg-background outline-none", expanded ? "absolute inset-0 z-30" : "relative max-w-[50vw] shrink-0 border-l"), style: expanded ? void 0 : { width }, children });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/panel-body.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react4 = __toESM(require_react(), 1);
function ConversationPanelBody({ history, conversation, historyHeader, historyClassName }) {
  const panel = useChatPanel();
  const phone = useMediaQuery(CHAT_MOBILE_QUERY);
  const expanded = !phone && panel.mode === "expanded" && panel.view !== "history";
  const [historyMounted, setHistoryMounted] = (0, import_react4.useState)(expanded || panel.view === "history");
  if ((expanded || panel.view === "history") && !historyMounted)
    setHistoryMounted(true);
  const [conversationMounted, setConversationMounted] = (0, import_react4.useState)(panel.view !== "history");
  if (panel.view !== "history" && !conversationMounted)
    setConversationMounted(true);
  return (0, import_jsx_runtime2.jsxs)("div", { className: expanded ? "relative grid min-h-0 min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] overflow-hidden" : "relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: [(0, import_jsx_runtime2.jsx)("div", { className: expanded ? cn("flex min-h-0 w-[264px] flex-col border-r", historyClassName) : panel.view === "history" ? "flex min-h-0 flex-1 flex-col" : "hidden", hidden: !expanded && panel.view !== "history", "data-panel-history": "", children: historyMounted && (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [historyHeader, history] }) }), (0, import_jsx_runtime2.jsx)("div", { hidden: !expanded && panel.view === "history", className: expanded || panel.view !== "history" ? "flex min-h-0 min-w-0 flex-1 flex-col" : "hidden", children: conversationMounted && conversation }, "conversation")] });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/history-list.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var import_react5 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/history-groups.js
var HISTORY_GROUPS = [
  "waiting",
  "running",
  "recent"
];
function historyGroup(item) {
  if (item.needsYou)
    return "waiting";
  if (chatIsRunning(item))
    return "running";
  return "recent";
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/history-list.js
var ALL = "__all__";
function HistoryList({ header, activeId, onOpen, onOpenPage, mode, className }) {
  var _a;
  const { t } = useChatTranslation();
  const agents = useChatAgents();
  const sources = useConversationSources();
  const agentText = useAgentText();
  const [text, setText] = (0, import_react5.useState)("");
  const [q, setQ] = (0, import_react5.useState)("");
  const [archived, setArchived] = (0, import_react5.useState)(false);
  const [agentId, setAgentId] = (0, import_react5.useState)(ALL);
  const [source, setSource] = (0, import_react5.useState)(ALL);
  const [seenMode, setSeenMode] = (0, import_react5.useState)(mode);
  if (seenMode !== mode) {
    setSeenMode(mode);
    setAgentId(ALL);
  }
  (0, import_react5.useEffect)(() => {
    const timer = window.setTimeout(() => setQ(text.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [text]);
  const bySource = !mode;
  const query = {
    archived,
    ...q ? { q } : {},
    ...mode ? { mode } : {},
    ...agentId === ALL ? {} : { agentId },
    ...bySource && source !== ALL ? { source } : {}
  };
  const pages = useConversationList(query);
  const items = ((_a = pages.data) == null ? void 0 : _a.pages.flatMap((page) => page.items)) ?? [];
  const listed = mode ? agentsOfMode(agents.data ?? [], mode) : agents.data ?? [];
  const agentItems = [
    { value: ALL, label: t("chat.history.allAgents") },
    ...listed.map((agent) => ({
      value: agent.id,
      label: agentText.name(agent)
    }))
  ];
  const byAgent = mode !== "online";
  const sourceItems = [
    { value: ALL, label: t("chat.history.allSources") },
    { value: PANEL_SOURCE, label: t("chat.sources.panel") },
    ...sources.map((source2) => ({ value: source2.key, label: source2.label }))
  ];
  const filtered = Boolean(q) || agentId !== ALL || bySource && source !== ALL;
  return (0, import_jsx_runtime3.jsxs)("div", { className: cn("flex h-full min-h-0 flex-col", className), "data-testid": "chat-history", "data-mode": mode ?? void 0, children: [header, (0, import_jsx_runtime3.jsxs)("div", { className: "flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3", children: [(0, import_jsx_runtime3.jsxs)("div", { className: "relative", children: [(0, import_jsx_runtime3.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground", "aria-hidden": "true" }), (0, import_jsx_runtime3.jsx)(Input, { type: "search", value: text, className: "pl-8", placeholder: t("chat.history.search"), "aria-label": t("chat.history.search"), onChange: (event) => setText(event.target.value) })] }), byAgent || bySource ? (0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-0 flex-wrap items-center gap-2", children: [byAgent ? (0, import_jsx_runtime3.jsxs)(Select, { items: agentItems, value: agentId, onValueChange: (next) => setAgentId(next ?? ALL), children: [(0, import_jsx_runtime3.jsx)(SelectTrigger, { size: "sm", className: "max-w-48 min-w-0", "aria-label": t("chat.history.agent"), children: (0, import_jsx_runtime3.jsx)(SelectValue, {}) }), (0, import_jsx_runtime3.jsx)(SelectContent, { className: "w-auto max-w-[min(var(--container-sm),var(--available-width))] min-w-(--anchor-width) [&_[data-slot=select-item]>:first-child]:whitespace-normal", children: agentItems.map((item) => (0, import_jsx_runtime3.jsx)(SelectItem, { value: item.value, children: item.label }, item.value)) })] }) : null, bySource ? (0, import_jsx_runtime3.jsxs)(Select, { items: sourceItems, value: source, onValueChange: (next) => setSource(next ?? ALL), children: [(0, import_jsx_runtime3.jsx)(SelectTrigger, { size: "sm", className: "max-w-48 min-w-0", "aria-label": t("chat.history.source"), children: (0, import_jsx_runtime3.jsx)(SelectValue, {}) }), (0, import_jsx_runtime3.jsx)(SelectContent, { className: "w-auto max-w-[min(var(--container-sm),var(--available-width))] min-w-(--anchor-width) [&_[data-slot=select-item]>:first-child]:whitespace-normal", children: sourceItems.map((item) => (0, import_jsx_runtime3.jsx)(SelectItem, { value: item.value, children: item.label }, item.value)) })] }) : null] }) : null, pages.isError && !pages.data ? (0, import_jsx_runtime3.jsx)(LoadError, { title: t("chat.history.loadFailed"), error: pages.error, onRetry: () => void pages.refetch() }) : !pages.data ? (0, import_jsx_runtime3.jsx)("div", { role: "status", "aria-label": t("chat.loading"), className: "space-y-2 rounded-lg border bg-card p-3", children: [0, 1, 2, 3].map((row) => (0, import_jsx_runtime3.jsx)(Skeleton, { className: "h-7 w-full" }, row)) }) : items.length === 0 ? (0, import_jsx_runtime3.jsx)("p", { className: "px-1 py-1.5 text-sm text-muted-foreground", "data-testid": "chat-history-empty", children: filtered ? t("chat.history.noMatch") : archived ? t("chat.history.noArchived") : t("chat.history.empty") }) : (0, import_jsx_runtime3.jsx)("div", { className: "flex flex-col gap-3", role: "group", "aria-label": t("chat.history.title"), children: HISTORY_GROUPS.map((group) => {
    const rows = items.filter((item) => historyGroup(item) === group);
    if (!rows.length)
      return null;
    const heading = t(`chat.history.${group}`);
    return (0, import_jsx_runtime3.jsxs)("section", { className: "flex flex-col gap-1", "data-history-group": group, children: [(0, import_jsx_runtime3.jsx)("h3", { className: "px-2.5 text-xs font-medium text-muted-foreground", children: heading }), (0, import_jsx_runtime3.jsx)("ul", { className: "flex flex-col gap-1", "aria-label": heading, children: rows.map((item) => (0, import_jsx_runtime3.jsx)(ConversationListItem, { item, active: item.id === activeId, onOpen: () => onOpen(item.id), onOpenPage: onOpenPage ? () => onOpenPage(item.id) : null }, item.id)) })] }, group);
  }) }), pages.hasNextPage ? (0, import_jsx_runtime3.jsx)(Button, { variant: "outline", size: "sm", className: "self-center", disabled: pages.isFetchingNextPage, onClick: () => void pages.fetchNextPage(), children: t("chat.history.more") }) : null, (0, import_jsx_runtime3.jsx)("p", { className: "px-1 text-xs text-muted-foreground", children: t("chat.history.ownOnly") })] }), (0, import_jsx_runtime3.jsx)("div", { className: "flex shrink-0 items-center gap-1 border-t px-2 py-2", children: (0, import_jsx_runtime3.jsxs)(Button, { variant: "ghost", size: "sm", "aria-pressed": archived, title: t("chat.history.archived"), className: cn("h-8 min-w-0 gap-1.5 px-2 text-xs font-normal text-muted-foreground hover:text-foreground", archived && "bg-muted text-foreground"), onClick: () => setArchived(!archived), "data-testid": "chat-history-archived", children: [(0, import_jsx_runtime3.jsx)(Archive, { className: "size-4 shrink-0" }), (0, import_jsx_runtime3.jsx)("span", { className: "truncate", children: t("chat.history.archived") })] }) })] });
}
function DefaultConversationListItem({ item, active, onOpen, onOpenPage }) {
  var _a;
  const { t } = useChatTranslation();
  const format = useFormatters();
  const actions = useConversationActions();
  const agentText = useAgentText();
  const shown = ((_a = item.title) == null ? void 0 : _a.trim()) ? item.title : t("chat.untitled");
  const [renaming, setRenaming] = (0, import_react5.useState)(false);
  const [title, setTitle] = (0, import_react5.useState)(item.title ?? "");
  function save() {
    const next = title.trim().slice(0, CONVERSATION_TITLE_MAX);
    setRenaming(false);
    if (!next || next === item.title) {
      setTitle(item.title ?? "");
      return;
    }
    actions.rename.mutate({ id: item.id, title: next });
  }
  return (0, import_jsx_runtime3.jsxs)("li", { className: cn("group flex min-w-0 items-center gap-1 rounded-md pr-1 hover:bg-muted", active && "bg-muted"), "data-conversation": item.id, children: [renaming ? (0, import_jsx_runtime3.jsx)(Input, { autoFocus: true, value: title, maxLength: CONVERSATION_TITLE_MAX, className: "m-1 h-8", "aria-label": t("chat.rename"), onChange: (event) => setTitle(event.target.value), onBlur: save, onKeyDown: (event) => {
    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault();
      save();
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setTitle(item.title ?? "");
      setRenaming(false);
    }
  } }) : (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "flex min-h-12 min-w-0 flex-1 flex-col items-start gap-0.5 rounded-md px-2.5 py-1.5 text-left focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none", "aria-current": active ? "true" : void 0, onClick: onOpen, children: [(0, import_jsx_runtime3.jsxs)("span", { className: "flex w-full min-w-0 items-center gap-1.5", children: [chatIsRunning(item) ? (0, import_jsx_runtime3.jsx)(Pulse, {}) : null, (0, import_jsx_runtime3.jsx)("span", { className: cn("truncate text-sm", item.read ? "font-medium" : "font-semibold"), title: shown, children: shown }), !item.read ? (0, import_jsx_runtime3.jsx)("span", { className: "ml-auto size-2 shrink-0 rounded-full bg-primary", role: "img", "aria-label": t("chat.history.unread") }) : null] }), (0, import_jsx_runtime3.jsxs)("span", { className: "flex w-full min-w-0 items-center gap-1.5 text-xs text-muted-foreground", children: [(0, import_jsx_runtime3.jsx)("time", { className: "shrink-0 whitespace-nowrap", dateTime: item.lastMessageAt, children: format.relative(item.lastMessageAt) }), (0, import_jsx_runtime3.jsx)("span", { "aria-hidden": "true", children: "·" }), (0, import_jsx_runtime3.jsx)("span", { className: "truncate", children: agentText.name(item.agent) ?? t("chat.agentGone") })] })] }), (0, import_jsx_runtime3.jsxs)(DropdownMenu, { children: [(0, import_jsx_runtime3.jsx)(DropdownMenuTrigger, { render: (0, import_jsx_runtime3.jsx)(Button, { variant: "ghost", size: "icon-sm", "aria-label": t("chat.history.actions", { title: shown }) }), children: (0, import_jsx_runtime3.jsx)(Ellipsis, {}) }), (0, import_jsx_runtime3.jsx)(DropdownMenuContent, { align: "end", className: "w-auto min-w-40", children: (0, import_jsx_runtime3.jsxs)(DropdownMenuGroup, { children: [onOpenPage ? (0, import_jsx_runtime3.jsxs)(DropdownMenuItem, { onClick: onOpenPage, children: [(0, import_jsx_runtime3.jsx)(Maximize2, {}), t("chat.openPage")] }) : null, (0, import_jsx_runtime3.jsxs)(DropdownMenuItem, { onClick: () => {
    setTitle(item.title ?? "");
    setRenaming(true);
  }, children: [(0, import_jsx_runtime3.jsx)(Pencil, {}), t("chat.rename")] }), (0, import_jsx_runtime3.jsxs)(DropdownMenuItem, { onClick: () => actions.archive.mutate({
    id: item.id,
    archived: !item.archivedAt
  }), children: [item.archivedAt ? (0, import_jsx_runtime3.jsx)(ArchiveRestore, {}) : (0, import_jsx_runtime3.jsx)(Archive, {}), item.archivedAt ? t("chat.unarchive") : t("chat.archive")] })] }) })] })] });
}
var ConversationListItem = replaceable("ConversationListItem", DefaultConversationListItem);
function ChatHistoryDialog({ open, onOpenChange, onOpen, activeId = null }) {
  const { t } = useChatTranslation();
  return (0, import_jsx_runtime3.jsx)(Dialog, { open, onOpenChange, children: (0, import_jsx_runtime3.jsxs)(DialogContent, { className: "flex max-h-[calc(100dvh-2rem)] flex-col gap-3 sm:max-w-lg", [CHAT_PANEL_ATTRIBUTE]: "", "data-testid": "chat-history-dialog", children: [(0, import_jsx_runtime3.jsx)(DialogHeader, { children: (0, import_jsx_runtime3.jsx)(DialogTitle, { children: t("chat.history.title") }) }), (0, import_jsx_runtime3.jsx)("div", { className: "-mx-3 -mb-3 flex min-h-0 flex-1 flex-col", children: open ? (0, import_jsx_runtime3.jsx)(HistoryList, { activeId, onOpen: (id) => {
    onOpenChange(false);
    onOpen(id);
  } }) : null })] }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/panel-header.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
var import_react6 = __toESM(require_react(), 1);
var import_react7 = __toESM(require_react(), 1);
function DefaultPanelHeader() {
  var _a;
  const panel = useChatPanel();
  const conversation = useConversation(panel.conversationId, {
    passive: true
  }).data;
  const actions = useConversationActions();
  const { t } = useChatTranslation();
  const phone = useMediaQuery(CHAT_MOBILE_QUERY);
  const [deleting, setDeleting] = (0, import_react7.useState)(false);
  const [sharing, setSharing] = (0, import_react7.useState)(false);
  const store = (0, import_react6.useContext)(PageDraftStoreContext);
  const { chatPath } = (0, import_react6.useContext)(AgentsOptionsContext);
  const { list: hasChatList } = useChatPages(chatPath);
  const navigate = useNavigate();
  const openingRef = (0, import_react6.useRef)(false);
  const [openError, setOpenError] = (0, import_react7.useState)(false);
  async function openSessions() {
    var _a2, _b, _c, _d, _e, _f;
    if (!store || openingRef.current)
      return;
    openingRef.current = true;
    setOpenError(false);
    try {
      const context = await ((_b = (_a2 = store.readers).context) == null ? void 0 : _b.call(_a2));
      const editor = (_d = (_c = store.readers).editor) == null ? void 0 : _d.call(_c);
      if (editor === null)
        return;
      const key = store.save({
        id: panel.conversationId,
        agent: panel.newAgentId,
        model: null,
        thinking: void 0,
        search: false,
        ...(_f = (_e = store.readers).choices) == null ? void 0 : _f.call(_e),
        text: (editor == null ? void 0 : editor.text) ?? "",
        files: (editor == null ? void 0 : editor.files) ?? [],
        ...context ? { context } : {}
      });
      const search = new URLSearchParams(panel.conversationId ? { conversation: panel.conversationId } : { draft: "1" });
      await navigate({ pathname: chatPath, search: search.toString() }, { state: { agentDraft: key } });
      panel.closeChat();
      panel.selectConversation(null);
    } catch {
      setOpenError(true);
    } finally {
      openingRef.current = false;
    }
  }
  return (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)(ConversationHeader, { title: ((_a = conversation == null ? void 0 : conversation.title) == null ? void 0 : _a.trim()) || t("chat.newConversation"), onRename: conversation && !conversation.snapshot ? (title) => actions.rename.mutate({ id: conversation.id, title }) : void 0, onHistory: () => panel.setView("history"), onOpenPage: store ? hasChatList ? () => void openSessions() : void 0 : conversation && !conversation.snapshot && panel.openPage ? () => {
    var _a2;
    return (_a2 = panel.openPage) == null ? void 0 : _a2.call(panel, conversation.id);
  } : void 0, onNew: () => panel.selectConversation(null), onExpand: !store && !phone ? () => panel.setMode(panel.mode === "expanded" ? "docked" : "expanded") : void 0, expanded: panel.mode === "expanded", onClose: panel.closeChat, metadata: conversation && !conversation.snapshot ? (0, import_jsx_runtime4.jsx)(ConversationMetadata, { conversation }) : null, menuItems: conversation && !conversation.snapshot ? (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsxs)(DropdownMenuItem, { onClick: () => setSharing(true), children: [(0, import_jsx_runtime4.jsx)(Share2, {}), t("chat.sharing.share")] }), (0, import_jsx_runtime4.jsxs)(DropdownMenuItem, { onClick: () => actions.archive.mutate({
    id: conversation.id,
    archived: !conversation.archivedAt
  }), children: [conversation.archivedAt ? (0, import_jsx_runtime4.jsx)(ArchiveRestore, {}) : (0, import_jsx_runtime4.jsx)(Archive, {}), t(conversation.archivedAt ? "chat.unarchive" : "chat.archive")] }), (0, import_jsx_runtime4.jsxs)(DropdownMenuItem, { variant: "destructive", onClick: () => setDeleting(true), children: [(0, import_jsx_runtime4.jsx)(Trash2, {}), t("chat.delete")] })] }) : null }), openError && (0, import_jsx_runtime4.jsx)("p", { role: "alert", children: t("chat.contextFailed") }), conversation && (0, import_jsx_runtime4.jsx)(ShareConversation, { conversationId: conversation.id, open: sharing, onOpenChange: setSharing }), conversation && (0, import_jsx_runtime4.jsx)(DeleteConversationDialog, { conversation, open: deleting, onOpenChange: setDeleting, onDeleted: () => panel.selectConversation(null) })] });
}
var PanelHeader = replaceable("PanelHeader", DefaultPanelHeader);
function PanelHistoryHeader() {
  const panel = useChatPanel();
  const { t } = useChatTranslation();
  const phone = useMediaQuery(CHAT_MOBILE_QUERY);
  return (0, import_jsx_runtime4.jsxs)("header", { "data-testid": "chat-history-header", className: "flex items-center gap-2 border-b px-4 py-2", children: [(0, import_jsx_runtime4.jsx)("h2", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: t("chat.list.label") }), (0, import_jsx_runtime4.jsx)(NewConversationButton, {}), !(!phone && panel.mode === "expanded" && panel.view !== "history") && (0, import_jsx_runtime4.jsx)(Button, { variant: "ghost", size: "icon-sm", "aria-label": t("chat.close"), onClick: panel.closeChat, children: (0, import_jsx_runtime4.jsx)(X, {}) })] });
}
function ConversationTitle({ conversation, shown, level = 2, className }) {
  const actions = useConversationActions();
  return (0, import_jsx_runtime4.jsx)(ConversationHeading, { title: shown, level, className, onRename: conversation ? (title) => actions.rename.mutate({ id: conversation.id, title }) : void 0 });
}
function NewConversationButton() {
  const mode = useChatMode();
  const { t } = useChatTranslation();
  return (0, import_jsx_runtime4.jsx)(Button, { "data-testid": "chat-new-conversation", variant: "ghost", size: "icon-sm", "aria-label": t("chat.newConversation"), onClick: mode.startNew, children: (0, import_jsx_runtime4.jsx)(SquarePen, {}) });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/chat-panel.js
function ChatPanel({ width } = {}) {
  const store = (0, import_react8.useContext)(PageDraftStoreContext);
  const [choiceSlot, setChoiceSlot] = (0, import_react8.useState)(null);
  const panel = useChatPanel();
  const { t } = useChatTranslation();
  if (!panel.available)
    return null;
  return (0, import_jsx_runtime5.jsx)(ConversationPanelFrame, { title: t("chat.title"), ...width === void 0 ? {} : { width }, children: (0, import_jsx_runtime5.jsx)(ConversationPanelBody, { historyHeader: (0, import_jsx_runtime5.jsx)(PanelHistoryHeader, {}), history: (0, import_jsx_runtime5.jsx)(HistoryList, { activeId: panel.conversationId, onOpen: panel.selectConversation, onOpenPage: panel.openPage, header: null }), conversation: (0, import_jsx_runtime5.jsx)(CapturingPageDraftContext.Provider, { value: store, children: (0, import_jsx_runtime5.jsxs)(HeaderChoiceSlotContext.Provider, { value: choiceSlot, children: [(0, import_jsx_runtime5.jsx)(PanelHeader, { choiceSlot: setChoiceSlot }), (0, import_jsx_runtime5.jsx)(ConversationView, { conversationId: panel.conversationId })] }) }) }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/conversation-page.js
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
var import_react9 = __toESM(require_react(), 1);
function noop() {
}
function finePointer() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(pointer: fine)").matches;
}
function ChatConversationPage({ conversationId, newConversationPath }) {
  const outer = useChatPanel();
  const tracking = useChatPageTracking();
  const navigate = useNavigate();
  const pathOf = outer.conversationPath;
  (0, import_react9.useEffect)(() => tracking == null ? void 0 : tracking.enter(), [tracking]);
  const { open, closeChat } = outer;
  const arrivedRef = (0, import_react9.useRef)(null);
  (0, import_react9.useEffect)(() => {
    if (arrivedRef.current === conversationId)
      return;
    arrivedRef.current = conversationId;
    if (open)
      closeChat();
  }, [conversationId, open, closeChat]);
  const focusRef = (0, import_react9.useRef)(null);
  const registerComposer = (0, import_react9.useCallback)((focus) => {
    focusRef.current = focus;
    if (finePointer())
      focus();
    return () => {
      if (focusRef.current === focus)
        focusRef.current = null;
    };
  }, []);
  const focusComposer = (0, import_react9.useCallback)(() => {
    var _a;
    return (_a = focusRef.current) == null ? void 0 : _a.call(focusRef);
  }, []);
  const select = (0, import_react9.useCallback)((id) => {
    if (id === null)
      void navigate(newConversationPath);
    else if (id !== conversationId && pathOf)
      void navigate(pathOf(id));
  }, [navigate, newConversationPath, conversationId, pathOf]);
  const scoped = (0, import_react9.useMemo)(() => ({
    ...outer,
    open: true,
    mode: "docked",
    view: "chat",
    conversationId,
    newAgentId: null,
    setMode: noop,
    setView: noop,
    selectConversation: select,
    pinned: [],
    clearPinned: noop,
    draft: null,
    composerRevision: 0,
    source: "panel",
    resetSource: noop,
    registerComposer,
    focusComposer
  }), [outer, conversationId, select, registerComposer, focusComposer]);
  function dock() {
    outer.openChat({ conversationId, view: "chat" });
    outer.setMode("docked");
    void navigate((tracking == null ? void 0 : tracking.returnTo()) ?? newConversationPath);
  }
  return (0, import_jsx_runtime6.jsx)(ChatPanelScope, { value: scoped, children: (0, import_jsx_runtime6.jsxs)("div", { className: "flex h-full min-h-0 flex-col", [CHAT_PANEL_ATTRIBUTE]: "", "data-testid": "chat-page", "data-conversation": conversationId, children: [(0, import_jsx_runtime6.jsx)(PageBar, { conversationId, onNew: () => select(null), onOpen: select, onDock: dock }), (0, import_jsx_runtime6.jsx)(ConversationView, { conversationId, variant: "page", className: "flex-1" })] }) });
}
function PageBar({ conversationId, onNew, onOpen, onDock }) {
  var _a;
  const { t } = useChatTranslation();
  const detail = useConversation(conversationId);
  const conversation = detail.data ?? null;
  const actions = useConversationActions();
  const mobile = useMediaQuery(CHAT_MOBILE_QUERY);
  const [historyOpen, setHistoryOpen] = (0, import_react9.useState)(false);
  const [sharing, setSharing] = (0, import_react9.useState)(false);
  const shown = conversation ? ((_a = conversation.title) == null ? void 0 : _a.trim()) || t("chat.untitled") : "";
  if (conversation == null ? void 0 : conversation.snapshot)
    return (0, import_jsx_runtime6.jsx)(ConversationHeader, { title: shown, onBack: onNew, onClose: void 0 });
  return (0, import_jsx_runtime6.jsxs)("header", { className: cn(PAGE_COLUMN, "flex shrink-0 items-center gap-1 pt-4 pb-1"), children: [(0, import_jsx_runtime6.jsxs)("div", { className: "flex min-w-0 flex-1 flex-col gap-0.5", children: [(0, import_jsx_runtime6.jsx)(ConversationTitle, { conversation, shown, level: 1, className: "text-base font-semibold" }), conversation ? (0, import_jsx_runtime6.jsx)(AgentLine, { conversation, "data-testid": "chat-page-agent" }) : null] }), (0, import_jsx_runtime6.jsx)(Button, { variant: "ghost", size: "icon", "aria-label": t("chat.newConversation"), title: t("chat.newConversation"), onClick: onNew, "data-testid": "chat-page-new", children: (0, import_jsx_runtime6.jsx)(SquarePen, {}) }), (0, import_jsx_runtime6.jsx)(Button, { variant: "ghost", size: "icon", "aria-label": t("chat.history.title"), title: t("chat.history.title"), onClick: () => setHistoryOpen(true), "data-testid": "chat-page-history", children: (0, import_jsx_runtime6.jsx)(History, {}) }), mobile ? null : (0, import_jsx_runtime6.jsx)(Button, { variant: "ghost", size: "icon", "aria-label": t("chat.openInPanel"), title: t("chat.openInPanel"), onClick: onDock, "data-testid": "chat-page-dock", children: (0, import_jsx_runtime6.jsx)(PanelRight, {}) }), conversation ? (0, import_jsx_runtime6.jsxs)(DropdownMenu, { children: [(0, import_jsx_runtime6.jsx)(DropdownMenuTrigger, { render: (0, import_jsx_runtime6.jsx)(Button, { variant: "ghost", size: "icon", "aria-label": t("chat.more") }), children: (0, import_jsx_runtime6.jsx)(Ellipsis, {}) }), (0, import_jsx_runtime6.jsx)(DropdownMenuContent, { align: "end", className: "w-auto min-w-40", children: (0, import_jsx_runtime6.jsxs)(DropdownMenuGroup, { children: [(0, import_jsx_runtime6.jsxs)(DropdownMenuItem, { onClick: () => setSharing(true), children: [(0, import_jsx_runtime6.jsx)(Share2, {}), t("chat.sharing.share")] }), (0, import_jsx_runtime6.jsxs)(DropdownMenuItem, { onClick: () => {
    actions.archive.mutate({
      id: conversation.id,
      archived: true
    });
    onNew();
  }, children: [(0, import_jsx_runtime6.jsx)(Archive, {}), t("chat.archive")] })] }) })] }) : null, conversation && (0, import_jsx_runtime6.jsx)(ShareConversation, { conversationId: conversation.id, open: sharing, onOpenChange: setSharing }), (0, import_jsx_runtime6.jsx)(ChatHistoryDialog, { open: historyOpen, onOpenChange: setHistoryOpen, activeId: conversationId, onOpen })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/launchers.js
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
var import_react11 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/floating-clearance.js
var import_react10 = __toESM(require_react(), 1);
var FLOATING_BUTTON = { size: 48, inset: 16 };
var AVOID_SELECTOR = "[data-floating-avoid]";
var BUTTON_Z_INDEX = 40;
function pinnedAncestor(element, stop) {
  for (let node = element; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
    if (node === stop || node.contains(stop))
      return null;
    const style = getComputedStyle(node);
    if (style.position === "sticky" || style.position === "fixed")
      return node;
  }
  return null;
}
function stacksAbove(element) {
  const zIndex = Number.parseInt(getComputedStyle(element).zIndex, 10);
  return Number.isFinite(zIndex) && zIndex > BUTTON_Z_INDEX;
}
function measureFloatingClearance(button) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const { size, inset } = FLOATING_BUTTON;
  const left = width - inset - size;
  const top = height - inset - size;
  const points = [
    [left + 2, top + 2],
    [left + size - 2, top + 2],
    [left + 2, top + size - 2],
    [left + size - 2, top + size - 2],
    [left + size / 2, top + size / 2]
  ];
  let clearance = 0;
  const seen = /* @__PURE__ */ new Set();
  for (const [x, y] of points) {
    for (const element of document.elementsFromPoint(x, y)) {
      if (button && (element === button || button.contains(element)))
        continue;
      const avoided = element.closest(AVOID_SELECTOR) !== null;
      const bar = pinnedAncestor(element, button ?? document.body) ?? element.closest(AVOID_SELECTOR);
      if (!bar || seen.has(bar))
        continue;
      seen.add(bar);
      if (stacksAbove(bar))
        continue;
      const rect = bar.getBoundingClientRect();
      if (rect.height > height / 2 || rect.top <= 0) {
        if (avoided)
          return null;
        continue;
      }
      clearance = Math.max(clearance, Math.ceil(height - rect.top));
      if (avoided && clearance + inset + size > height)
        return null;
    }
  }
  return clearance;
}
function useFloatingButtonBottom(button) {
  const [clearance, setClearance] = (0, import_react10.useState)(0);
  (0, import_react10.useEffect)(() => {
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setClearance(measureFloatingClearance(button)));
    };
    measure();
    const observer = new MutationObserver(measure);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style", "hidden"]
    });
    const resize = new ResizeObserver(measure);
    resize.observe(document.documentElement);
    window.addEventListener("resize", measure);
    document.addEventListener("scroll", measure, true);
    document.addEventListener("focusin", measure);
    document.addEventListener("focusout", measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("resize", measure);
      document.removeEventListener("scroll", measure, true);
      document.removeEventListener("focusin", measure);
      document.removeEventListener("focusout", measure);
    };
  }, [button]);
  if (clearance === null)
    return null;
  return clearance > 0 ? clearance + FLOATING_BUTTON.inset : FLOATING_BUTTON.inset;
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/launchers.js
function useReplying() {
  var _a;
  const { conversationId } = useChatPanel();
  return ((_a = useConversation(conversationId).data) == null ? void 0 : _a.run) != null;
}
function ReplyingDot({ className }) {
  return (0, import_jsx_runtime7.jsx)("span", { className: cn("absolute size-2.5 rounded-full bg-primary ring-2 ring-background", className), "aria-hidden": "true", "data-testid": "chat-launcher-replying" });
}
function ChatFloatingButton({ onOpen } = {}) {
  const panel = useChatPanel();
  return panel.available && !panel.open ? (0, import_jsx_runtime7.jsx)(FloatingButton, { onOpen }) : null;
}
function FloatingButton({ onOpen }) {
  const { t } = useChatTranslation();
  const panel = useChatPanel();
  const replying = useReplying();
  const [button, setButton] = (0, import_react11.useState)(null);
  const bottom = useFloatingButtonBottom(button);
  return (0, import_jsx_runtime7.jsxs)(Button, { ref: setButton, variant: "outline", size: "icon", className: cn("fixed right-4 z-40 size-12 rounded-full border-border bg-background text-foreground shadow-lg transition-[bottom] duration-150 md:hidden dark:border-border dark:bg-background", bottom === null && "hidden"), style: { bottom: bottom ?? FLOATING_BUTTON.inset }, "aria-label": t("chat.title"), "aria-controls": CHAT_PANEL_ID, "aria-expanded": false, onClick: () => onOpen ? onOpen() : panel.openChat(), "data-testid": "chat-floating-button", children: [(0, import_jsx_runtime7.jsx)(BotMessageSquare, { className: "size-5" }), replying ? (0, import_jsx_runtime7.jsx)(ReplyingDot, { className: "top-0.5 right-0.5" }) : null] });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/panel/linked-chat-panel.js
var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
var import_react12 = __toESM(require_react(), 1);
function LinkedChatPanel({ title, workspace, content, footer, preferComposer, listFirstShortcut = true, ...associations }) {
  const panel = useChatPanel();
  const { t } = useChatTranslation();
  (0, import_react12.useEffect)(() => {
    if (!listFirstShortcut || !panel.available)
      return;
    const open = (event) => {
      if (!event.defaultPrevented && !panel.open && isChatShortcut(event)) {
        event.preventDefault();
        panel.openChat({ view: "history" });
      }
    };
    window.addEventListener("keydown", open, true);
    return () => window.removeEventListener("keydown", open, true);
  }, [listFirstShortcut, panel]);
  if (!panel.available)
    return null;
  return (0, import_jsx_runtime8.jsx)(ConversationAssociationsProvider, { ...associations, children: (0, import_jsx_runtime8.jsxs)(ConversationPanelFrame, { title: title ?? t("chat.title"), preferComposer, children: [content ?? (0, import_jsx_runtime8.jsx)(PanelWorkspace, { slots: workspace }), footer] }) });
}
function PanelWorkspace({ slots }) {
  const panel = useChatPanel();
  const phone = useMediaQuery(CHAT_MOBILE_QUERY);
  return (0, import_jsx_runtime8.jsx)(ChatWorkspace, { ...slots, conversationId: panel.conversationId, view: panel.view === "history" ? "list" : "conversation", onOpen: (conversationId) => {
    panel.selectConversation(conversationId);
    window.setTimeout(panel.focusComposer, 0);
  }, onNew: (slots == null ? void 0 : slots.onNew) ?? (() => panel.selectConversation(null)), onBack: () => panel.setView("history"), onClose: panel.closeChat, onExpand: phone ? void 0 : () => panel.setMode(panel.mode === "expanded" ? "docked" : "expanded"), expanded: panel.mode === "expanded" });
}

export {
  CHAT_PANEL_WIDTH,
  HISTORY_GROUPS,
  historyGroup,
  HistoryList,
  DefaultConversationListItem,
  ConversationListItem,
  ChatHistoryDialog,
  DefaultPanelHeader,
  PanelHeader,
  ChatPanel,
  ChatConversationPage,
  ChatFloatingButton,
  LinkedChatPanel
};
//# sourceMappingURL=chunk-CJZ3XVJG.js.map
