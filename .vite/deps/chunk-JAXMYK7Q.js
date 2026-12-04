import {
  ChatClientProvider,
  clonePageUIContext,
  useChatRealtime
} from "./chunk-AR7TKKFO.js";
import {
  PAGE_CONTEXT_LIMITS
} from "./chunk-RLPP4SRK.js";
import {
  useHref,
  useLocation,
  useNavigate
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/provider.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/context-model.js
function uiItemKey(item) {
  return `ui:${JSON.stringify([item.kind, item.id])}`;
}
async function snapshotUIContext(sources) {
  if (!sources.length)
    return void 0;
  const items = await Promise.all(sources.map(async (source) => {
    const item = clonePageUIContext({
      version: 1,
      items: [await source.getSnapshot()]
    }).items[0];
    if (item.kind !== source.kind || item.id !== source.id)
      throw new Error("UI snapshot identity does not match its registered source.");
    return item;
  }));
  return clonePageUIContext({ version: 1, items });
}
var SELECTION_KEY = "selection";
var FILTER_KEY = "filter";
function itemKey(item) {
  return `${item.kind}:${item.id}`;
}
function contextChips(input) {
  const chips = [];
  const seen = /* @__PURE__ */ new Set();
  const pinned = new Set(input.pinned.map(itemKey));
  for (const item of [...input.pinned, ...input.sources]) {
    const key = itemKey(item);
    if (seen.has(key) || input.removed.has(key))
      continue;
    if (seen.size >= PAGE_CONTEXT_LIMITS.items)
      break;
    seen.add(key);
    chips.push({ key, kind: "item", item, pinned: pinned.has(key) });
  }
  for (const source of input.uiSources ?? []) {
    const key = uiItemKey(source);
    if (!input.removed.has(key))
      chips.push({ key, kind: "ui", source });
  }
  if (input.filter && !input.removed.has(FILTER_KEY) && Object.keys(input.filter.params).length > 0)
    chips.push({ key: FILTER_KEY, kind: "filter", filter: input.filter });
  if (input.selection && !input.removed.has(SELECTION_KEY))
    chips.push({
      key: SELECTION_KEY,
      kind: "selection",
      selection: input.selection
    });
  return chips;
}
function clip(value, max) {
  return value.length > max ? value.slice(0, max) : value;
}
function buildPageContext(input) {
  var _a;
  const items = [];
  let filter;
  let selection;
  for (const chip of contextChips(input)) {
    if (chip.kind === "item")
      items.push({ kind: chip.item.kind, id: chip.item.id });
    else if (chip.kind === "filter") {
      const params = Object.fromEntries(Object.entries(chip.filter.params).slice(0, PAGE_CONTEXT_LIMITS.filterKeys).map(([key, value]) => [
        key,
        clip(value, PAGE_CONTEXT_LIMITS.filterValue)
      ]));
      const label = (_a = chip.filter.label) == null ? void 0 : _a.trim();
      filter = {
        page: chip.filter.page,
        params,
        ...label ? { label: clip(label, PAGE_CONTEXT_LIMITS.filterLabel) } : {}
      };
    } else if (chip.kind === "ui")
      continue;
    else
      selection = {
        text: clip(chip.selection.text, PAGE_CONTEXT_LIMITS.selection),
        ...chip.selection.source ? { source: chip.selection.source } : {}
      };
  }
  const route = clip(input.route, PAGE_CONTEXT_LIMITS.route);
  const ui = input.ui ? clonePageUIContext(input.ui) : void 0;
  if (items.length === 0 && !filter && !selection && !ui) {
    return route ? { route, items } : void 0;
  }
  return {
    route,
    items,
    ...ui ? { ui } : {},
    ...filter ? { filter } : {},
    ...selection ? { selection } : {}
  };
}
function clampSelection(text2) {
  const trimmed = text2.trim();
  if (!trimmed)
    return null;
  return clip(trimmed, PAGE_CONTEXT_LIMITS.selection);
}
var SOURCE_ATTRIBUTE = "data-chat-source";
function parseSourceAttribute(value) {
  if (!value)
    return null;
  const index = value.indexOf(":");
  if (index <= 0)
    return null;
  const kind = value.slice(0, index);
  const id = value.slice(index + 1);
  return id ? { kind, id } : null;
}
function selectionPreview(text2, max = 40) {
  const line = text2.replace(/\s+/gu, " ").trim();
  return line.length > max ? `${line.slice(0, max - 1)}…` : line;
}
function filterText(filter) {
  return Object.entries(filter.params).map(([key, value]) => `${key}=${value}`).join(", ");
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/panel-state.js
var CHAT_PANEL_STORAGE_KEY = "nocobase:agents-chat-panel";
var CHAT_PARAM = "chat";
var CHAT_MODE_PARAM = "chatMode";
var INITIAL_PANEL_STATE = {
  open: false,
  mode: "docked",
  view: "chat",
  conversationId: null,
  newAgentId: null,
  agentMode: null
};
var CHAT_MOBILE_QUERY = "(max-width: 767px)";
function storageOf(storage) {
  if (storage)
    return storage;
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    return null;
  }
}
function text(value) {
  return typeof value === "string" && value ? value : null;
}
function readPanelState(storage) {
  var _a;
  try {
    const raw = (_a = storageOf(storage)) == null ? void 0 : _a.getItem(CHAT_PANEL_STORAGE_KEY);
    if (!raw)
      return INITIAL_PANEL_STATE;
    const value = JSON.parse(raw);
    if (!value || typeof value !== "object")
      return INITIAL_PANEL_STATE;
    return {
      open: value.open === true,
      mode: value.mode === "expanded" ? "expanded" : "docked",
      view: value.view === "history" ? "history" : "chat",
      conversationId: text(value.conversationId),
      newAgentId: text(value.newAgentId),
      agentMode: value.agentMode === "online" || value.agentMode === "runner" ? value.agentMode : null
    };
  } catch {
    return INITIAL_PANEL_STATE;
  }
}
function writePanelState(state, storage) {
  var _a;
  try {
    (_a = storageOf(storage)) == null ? void 0 : _a.setItem(CHAT_PANEL_STORAGE_KEY, JSON.stringify(state));
  } catch {
  }
}
function panelStateFromSearch(search, current) {
  var _a;
  const value = (_a = search.get(CHAT_PARAM)) == null ? void 0 : _a.trim();
  if (!value)
    return null;
  const mode = search.get(CHAT_MODE_PARAM) === "expanded" ? "expanded" : current.mode;
  if (value === "history")
    return { ...current, open: true, mode, view: "history" };
  if (value === "new")
    return {
      ...current,
      open: true,
      mode,
      view: "chat",
      conversationId: null
    };
  return { ...current, open: true, mode, view: "chat", conversationId: value };
}
function withoutPanelParams(search) {
  const next = new URLSearchParams(search);
  next.delete(CHAT_PARAM);
  next.delete(CHAT_MODE_PARAM);
  const value = next.toString();
  return value ? `?${value}` : "";
}
function modifierKeyLabel() {
  var _a;
  if (typeof navigator === "undefined")
    return "Ctrl";
  const platform = ((_a = navigator.userAgentData) == null ? void 0 : _a.platform) ?? navigator.platform;
  return /mac|iphone|ipad/iu.test(platform) ? "⌘" : "Ctrl";
}
function isChatShortcut(event) {
  if (event.isComposing || event.shiftKey || event.altKey)
    return false;
  if (event.key.toLowerCase() !== "j" && event.code !== "KeyJ")
    return false;
  return event.metaKey !== event.ctrlKey;
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/agent-mode.js
var ONLINE_AGENT_ID = "online";
var CHAT_AGENT_MODES = [
  "online",
  "runner"
];
function chatAgentMode(agent) {
  return agent.id === ONLINE_AGENT_ID ? "online" : "runner";
}
function agentsOfMode(agents, mode) {
  return agents.filter((agent) => chatAgentMode(agent) === mode);
}
function configuredChatModes(agents) {
  if (!agents)
    return [];
  return CHAT_AGENT_MODES.filter((mode) => agents.some((agent) => chatAgentMode(agent) === mode));
}
function resolveChatAgentMode({ agents, chosen = null, conversationAgent = null, newAgentId = null, lastAgentId = null }) {
  if (conversationAgent)
    return chatAgentMode(conversationAgent);
  const modes = configuredChatModes(agents);
  if (!agents || modes.length === 0)
    return null;
  if (chosen && modes.includes(chosen))
    return chosen;
  const find = (id) => id ? agents.find((agent) => agent.id === id) : void 0;
  const target = find(newAgentId) ?? find(lastAgentId) ?? agents.find((agent) => agent.isMyDefault) ?? agents.find((agent) => agent.isSystemDefault);
  return target ? chatAgentMode(target) : modes[0] ?? null;
}
var CHAT_LAST_AGENT_STORAGE_KEY = "nocobase:agents-chat:last-agent";
function localStorageOf(storage) {
  if (storage)
    return storage;
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}
function lastAgentStorageKey(scope) {
  return scope ? `${CHAT_LAST_AGENT_STORAGE_KEY}:${scope}` : CHAT_LAST_AGENT_STORAGE_KEY;
}
function readLastAgent(scope, storage) {
  var _a;
  try {
    const value = (_a = localStorageOf(storage)) == null ? void 0 : _a.getItem(lastAgentStorageKey(scope));
    return value ? value : null;
  } catch {
    return null;
  }
}
function rememberLastAgent(scope, agentId, storage) {
  var _a;
  try {
    (_a = localStorageOf(storage)) == null ? void 0 : _a.setItem(lastAgentStorageKey(scope), agentId);
  } catch {
  }
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/provider.js
var CHAT_PANEL_ID = "agents-chat-panel";
var CHAT_PANEL_ATTRIBUTE = "data-agents-chat";
var ChatPanelContext = (0, import_react.createContext)(null);
var ChatPanelScope = ChatPanelContext.Provider;
var ChatPageContext = (0, import_react.createContext)(null);
function useChatPageTracking() {
  return (0, import_react.useContext)(ChatPageContext);
}
var ChatSourcesContext = (0, import_react.createContext)(null);
function noop() {
}
var NO_SOURCES = {
  uiSources: [],
  selectedUIKeys: /* @__PURE__ */ new Set(),
  registerUI: () => noop,
  selectUI: noop,
  snapshotUI: async () => void 0,
  items: [],
  filter: null,
  selection: null,
  removed: /* @__PURE__ */ new Set(),
  registerItem: () => noop,
  registerFilter: () => noop,
  remove: noop
};
var UNAVAILABLE = {
  open: false,
  mode: "docked",
  view: "chat",
  conversationId: null,
  newAgentId: null,
  available: false,
  openChat: noop,
  closeChat: noop,
  toggleChat: noop,
  setMode: noop,
  setView: noop,
  selectConversation: noop,
  pinned: [],
  clearPinned: noop,
  draft: null,
  composerRevision: 0,
  source: "panel",
  resetSource: noop,
  registerComposer: () => noop,
  focusComposer: noop,
  openPage: null,
  conversationPath: null
};
function useChatPanel() {
  return (0, import_react.useContext)(ChatPanelContext) ?? UNAVAILABLE;
}
function useChatSources() {
  return (0, import_react.useContext)(ChatSourcesContext) ?? NO_SOURCES;
}
function focusIsInPanel() {
  const active = typeof document === "undefined" ? null : document.activeElement;
  return active instanceof Element && active.closest(`[${CHAT_PANEL_ATTRIBUTE}]`) !== null;
}
function ChatProvider({ available = true, conversationPath, memoryScope, children }) {
  var _a;
  const location = useLocation();
  const navigate = useNavigate();
  const [state, setState] = (0, import_react.useState)(() => readPanelState());
  const [pinned, setPinned] = (0, import_react.useState)([]);
  const [draft, setDraft] = (0, import_react.useState)(null);
  const [composerRevision, setComposerRevision] = (0, import_react.useState)(0);
  const [contextChange, setContextChange] = (0, import_react.useState)(null);
  const conversationRef = (0, import_react.useRef)(state.conversationId);
  (0, import_react.useLayoutEffect)(() => {
    conversationRef.current = state.conversationId;
  }, [state.conversationId]);
  const resetComposer = (0, import_react.useCallback)((options = {}) => {
    setComposerRevision((revision) => revision + 1);
    setDraft(null);
    setPinned([]);
    setContextChange((current) => ({
      revision: ((current == null ? void 0 : current.revision) ?? 0) + 1,
      pin: options.pin,
      uiSources: options.uiSources
    }));
  }, []);
  const [source, setSource] = (0, import_react.useState)("panel");
  const composerFocusRef = (0, import_react.useRef)(null);
  const focusWantedRef = (0, import_react.useRef)(false);
  const returnFocusRef = (0, import_react.useRef)(null);
  const draftNonceRef = (0, import_react.useRef)(0);
  (0, import_react.useEffect)(() => writePanelState(state), [state]);
  const base = useHref("/");
  const memoryKey = memoryScope ? `${base}:${memoryScope}` : base;
  const [lastAgent, setLastAgent] = (0, import_react.useState)(() => ({
    key: memoryKey,
    id: readLastAgent(memoryKey)
  }));
  if (lastAgent.key !== memoryKey)
    setLastAgent({ key: memoryKey, id: readLastAgent(memoryKey) });
  const rememberAgent = (0, import_react.useCallback)((agentId) => {
    rememberLastAgent(memoryKey, agentId);
    setLastAgent({ key: memoryKey, id: agentId });
  }, [memoryKey]);
  const focusComposer = (0, import_react.useCallback)(() => {
    focusWantedRef.current = true;
    if (composerFocusRef.current) {
      composerFocusRef.current();
      window.setTimeout(() => {
        focusWantedRef.current = false;
      }, 0);
    }
  }, []);
  const registerComposer = (0, import_react.useCallback)((focus) => {
    composerFocusRef.current = focus;
    if (focusWantedRef.current) {
      focusWantedRef.current = false;
      focus();
    }
    return () => {
      if (composerFocusRef.current === focus)
        composerFocusRef.current = null;
    };
  }, []);
  const openChat = (0, import_react.useCallback)((options = {}) => {
    if (!focusIsInPanel() && document.activeElement instanceof HTMLElement)
      returnFocusRef.current = document.activeElement;
    const view = options.view ?? "chat";
    const fresh = options.conversationId !== void 0 && (options.conversationId === null || options.conversationId !== conversationRef.current);
    if (fresh)
      resetComposer(options);
    else if (options.pin || options.uiSources !== void 0)
      setContextChange((current) => ({
        revision: (current == null ? void 0 : current.revision) ?? 0,
        pin: options.pin,
        uiSources: options.uiSources
      }));
    if (options.conversationId !== void 0)
      conversationRef.current = options.conversationId;
    setState((current) => ({
      ...current,
      open: true,
      view,
      conversationId: options.conversationId === void 0 ? current.conversationId : options.conversationId,
      newAgentId: options.agentId === void 0 ? current.newAgentId : options.agentId,
      // An agent asked for decides the panel's mode.
      agentMode: options.agentId ? null : current.agentMode ?? null
    }));
    if (options.source)
      setSource(options.source);
    const pin = options.pin;
    if (pin)
      setPinned((current) => current.some((item) => itemKey(item) === itemKey(pin)) ? current : [...current, pin]);
    if (options.draft !== void 0) {
      draftNonceRef.current += 1;
      setDraft({ text: options.draft, nonce: draftNonceRef.current });
    }
    if (view === "chat")
      focusComposer();
  }, [focusComposer, resetComposer]);
  const closeChat = (0, import_react.useCallback)(() => {
    const inPanel = focusIsInPanel();
    setState((current) => ({ ...current, open: false, mode: "docked" }));
    const target = returnFocusRef.current;
    returnFocusRef.current = null;
    if (inPanel && (target == null ? void 0 : target.isConnected))
      target.focus();
  }, []);
  const pagesRef = (0, import_react.useRef)(0);
  const lastRef = (0, import_react.useRef)(null);
  const beforeRef = (0, import_react.useRef)(null);
  const outsideRef = (0, import_react.useRef)(null);
  const here = `${location.pathname}${location.search}${location.hash}`;
  const hereRef = (0, import_react.useRef)(here);
  (0, import_react.useLayoutEffect)(() => {
    hereRef.current = here;
  });
  (0, import_react.useEffect)(() => {
    if (pagesRef.current > 0)
      return;
    beforeRef.current = lastRef.current;
    lastRef.current = here;
  }, [here]);
  const pageTracking = (0, import_react.useMemo)(() => ({
    enter: () => {
      if (pagesRef.current === 0)
        outsideRef.current = lastRef.current === hereRef.current ? beforeRef.current : lastRef.current;
      pagesRef.current += 1;
      return () => {
        pagesRef.current -= 1;
      };
    },
    returnTo: () => outsideRef.current
  }), []);
  const pathOf = conversationPath ?? null;
  const openPage = (0, import_react.useMemo)(() => pathOf ? (conversationId) => {
    setState((current) => ({
      ...current,
      open: false,
      mode: "docked"
    }));
    returnFocusRef.current = null;
    void navigate(pathOf(conversationId));
  } : null, [pathOf, navigate]);
  const toggleChat = (0, import_react.useCallback)(() => {
    if (state.open)
      closeChat();
    else
      openChat();
  }, [state.open, closeChat, openChat]);
  const shortcutRef = (0, import_react.useRef)(noop);
  (0, import_react.useEffect)(() => {
    shortcutRef.current = () => {
      if (!state.open)
        openChat();
      else if (!focusIsInPanel()) {
        if (state.view !== "chat")
          setState((current) => ({ ...current, view: "chat" }));
        if (document.activeElement instanceof HTMLElement)
          returnFocusRef.current = document.activeElement;
        focusComposer();
      } else
        closeChat();
    };
  });
  (0, import_react.useEffect)(() => {
    if (!available)
      return void 0;
    function onKeyDown(event) {
      if (event.defaultPrevented || !isChatShortcut(event))
        return;
      event.preventDefault();
      shortcutRef.current();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [available]);
  const [seenSearch, setSeenSearch] = (0, import_react.useState)(null);
  if (available && location.search !== seenSearch) {
    setSeenSearch(location.search);
    const params = new URLSearchParams(location.search);
    const next = panelStateFromSearch(params, state);
    if (next) {
      if (next.conversationId !== state.conversationId || ((_a = params.get(CHAT_PARAM)) == null ? void 0 : _a.trim()) === "new")
        resetComposer();
      setState(next);
    }
  }
  const { pathname, search, hash } = location;
  (0, import_react.useEffect)(() => {
    if (!available)
      return;
    const params = new URLSearchParams(search);
    if (!params.has(CHAT_PARAM))
      return;
    void navigate({ pathname, search: withoutPanelParams(params), hash }, { replace: true });
  }, [available, pathname, search, hash, navigate]);
  const value = (0, import_react.useMemo)(() => ({
    ...state,
    open: available && state.open,
    available,
    openChat,
    closeChat,
    toggleChat,
    setMode: (mode) => setState((current) => ({ ...current, mode })),
    setView: (view) => setState((current) => ({ ...current, view })),
    selectConversation: (conversationId, agentId, options) => {
      const changed = conversationId !== conversationRef.current;
      if ((conversationId === null || changed) && !(options == null ? void 0 : options.preserveComposer))
        resetComposer();
      else if (changed)
        setDraft(null);
      conversationRef.current = conversationId;
      setState((current) => ({
        ...current,
        view: "chat",
        conversationId,
        newAgentId: conversationId === null && agentId !== void 0 ? agentId : current.newAgentId,
        agentMode: conversationId === null && agentId ? null : current.agentMode ?? null
      }));
    },
    pinned,
    clearPinned: () => setPinned([]),
    draft,
    composerRevision,
    source,
    resetSource: () => setSource("panel"),
    registerComposer,
    focusComposer,
    openPage,
    conversationPath: pathOf,
    setAgentMode: (agentMode) => setState((current) => ({ ...current, agentMode })),
    lastAgentId: lastAgent.id,
    rememberAgent,
    memoryKey
  }), [
    memoryKey,
    lastAgent.id,
    rememberAgent,
    openPage,
    pathOf,
    state,
    available,
    openChat,
    closeChat,
    toggleChat,
    pinned,
    draft,
    composerRevision,
    resetComposer,
    source,
    registerComposer,
    focusComposer
  ]);
  return (0, import_jsx_runtime.jsx)(ChatPanelContext.Provider, { value, children: (0, import_jsx_runtime.jsx)(ChatPageContext.Provider, { value: pageTracking, children: (0, import_jsx_runtime.jsx)(ChatSourcesProvider, { pathname: location.pathname, contextChange, onUnpin: (key) => setPinned((current) => current.filter((item) => itemKey(item) !== key)), children: (0, import_jsx_runtime.jsxs)(ChatClientProvider, { children: [(0, import_jsx_runtime.jsx)(ChatRealtime, { enabled: available }), children] }) }) }) });
}
function ChatRealtime({ enabled }) {
  useChatRealtime(enabled);
  return null;
}
var sourceSeed = 0;
function ChatSourcesProvider({ pathname, contextChange, onUnpin, children }) {
  const [items, setItems] = (0, import_react.useState)(() => /* @__PURE__ */ new Map());
  const [filters, setFilters] = (0, import_react.useState)(() => /* @__PURE__ */ new Map());
  const uiRegistryRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
  const uiLifetimeRef = (0, import_react.useRef)(0);
  (0, import_react.useLayoutEffect)(() => () => {
    uiLifetimeRef.current += 1;
  }, []);
  const [removed, setRemoved] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
  const [uiSources, setUISources] = (0, import_react.useState)([]);
  const [selectedUIKeys, setSelectedUIKeys] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
  const selectedUIRef = (0, import_react.useRef)(selectedUIKeys);
  (0, import_react.useLayoutEffect)(() => {
    selectedUIRef.current = selectedUIKeys;
  }, [selectedUIKeys]);
  const registerUI = (0, import_react.useCallback)((source) => {
    const key = uiItemKey(source);
    if (uiRegistryRef.current.has(key))
      throw new Error(`UI context source already registered: ${key}`);
    clonePageUIContext({
      version: 1,
      items: [{ kind: source.kind, id: source.id }]
    });
    const registered = {
      kind: source.kind,
      id: source.id,
      get label() {
        return source.label;
      },
      getSnapshot: () => source.getSnapshot()
    };
    uiRegistryRef.current.set(key, registered);
    setUISources([...uiRegistryRef.current.values()]);
    return () => {
      if (uiRegistryRef.current.get(key) !== registered)
        return;
      uiRegistryRef.current.delete(key);
      setUISources([...uiRegistryRef.current.values()]);
      const next = new Set(selectedUIRef.current);
      next.delete(key);
      selectedUIRef.current = next;
      setSelectedUIKeys(next);
    };
  }, []);
  const selectUI = (0, import_react.useCallback)((source, selected = true) => {
    const key = uiItemKey(source);
    if (selected && !uiRegistryRef.current.has(key))
      throw new Error("UI context source is no longer registered.");
    const next = new Set(selectedUIRef.current);
    if (selected)
      next.add(key);
    else
      next.delete(key);
    selectedUIRef.current = next;
    setSelectedUIKeys(next);
    setRemoved((current) => {
      const nextRemoved = new Set(current);
      nextRemoved.delete(key);
      return nextRemoved;
    });
  }, []);
  const snapshotUI = (0, import_react.useCallback)(async () => {
    const lifetime = uiLifetimeRef.current;
    const selected = selectedUIRef.current;
    if ([...selected].some((key) => !uiRegistryRef.current.has(key)))
      throw new Error("UI context source is no longer registered.");
    const entries = [...uiRegistryRef.current.entries()].filter(([key]) => selected.has(key));
    const snapshot = await snapshotUIContext(entries.map(([, source]) => source));
    if (lifetime !== uiLifetimeRef.current || selected !== selectedUIRef.current || entries.some(([key, source]) => uiRegistryRef.current.get(key) !== source))
      throw new Error("UI context selection or source changed while reading its snapshot.");
    return snapshot;
  }, []);
  const [selection, setSelection] = (0, import_react.useState)(null);
  const onUnpinRef = (0, import_react.useRef)(onUnpin);
  (0, import_react.useEffect)(() => {
    onUnpinRef.current = onUnpin;
  });
  const [seenContextChange, setSeenContextChange] = (0, import_react.useState)(contextChange);
  if (contextChange !== seenContextChange) {
    const clear = (contextChange == null ? void 0 : contextChange.revision) !== ((seenContextChange == null ? void 0 : seenContextChange.revision) ?? 0);
    setSeenContextChange(contextChange);
    if (contextChange) {
      const nextRemoved = clear ? new Set([...items.values()].map(itemKey).concat(FILTER_KEY, SELECTION_KEY)) : new Set(removed);
      const nextSelected = clear ? /* @__PURE__ */ new Set() : new Set(selectedUIKeys);
      if (clear)
        setSelection(null);
      if (contextChange.pin)
        nextRemoved.delete(itemKey(contextChange.pin));
      for (const source of contextChange.uiSources ?? []) {
        const key = uiItemKey(source);
        nextSelected.add(key);
        nextRemoved.delete(key);
      }
      setSelectedUIKeys(nextSelected);
      setRemoved(nextRemoved);
    }
  }
  const [seenPath, setSeenPath] = (0, import_react.useState)(pathname);
  if (pathname !== seenPath) {
    setSeenPath(pathname);
    setSelection(null);
    setRemoved(/* @__PURE__ */ new Set());
    setSelectedUIKeys(/* @__PURE__ */ new Set());
  }
  (0, import_react.useEffect)(() => {
    function inChat(node) {
      const element = node instanceof Element ? node : (node == null ? void 0 : node.parentElement) ?? null;
      return (element == null ? void 0 : element.closest(`[${CHAT_PANEL_ATTRIBUTE}]`)) != null;
    }
    function onSelectionChange() {
      var _a;
      const current = document.getSelection();
      const text2 = current && !current.isCollapsed ? clampSelection(current.toString()) : "";
      if (!current || !text2) {
        if (focusIsInPanel() || inChat(current == null ? void 0 : current.anchorNode))
          return;
        setSelection(null);
        return;
      }
      if (inChat(current.anchorNode) || inChat(current.focusNode))
        return;
      const anchor = current.anchorNode;
      const element = anchor instanceof Element ? anchor : (anchor == null ? void 0 : anchor.parentElement) ?? null;
      if (element == null ? void 0 : element.closest('input, textarea, [contenteditable="true"]'))
        return;
      const from = parseSourceAttribute((_a = element == null ? void 0 : element.closest(`[${SOURCE_ATTRIBUTE}]`)) == null ? void 0 : _a.getAttribute(SOURCE_ATTRIBUTE));
      setSelection((previous) => (previous == null ? void 0 : previous.text) === text2 ? previous : { text: text2, ...from ? { source: from } : {} });
      setRemoved((current2) => {
        if (!current2.has(SELECTION_KEY))
          return current2;
        const next = new Set(current2);
        next.delete(SELECTION_KEY);
        return next;
      });
    }
    document.addEventListener("selectionchange", onSelectionChange);
    return () => document.removeEventListener("selectionchange", onSelectionChange);
  }, []);
  const registerItem = (0, import_react.useCallback)((item) => {
    sourceSeed += 1;
    const key = sourceSeed;
    setItems((current) => new Map(current).set(key, item));
    return () => setItems((current) => {
      const next = new Map(current);
      next.delete(key);
      return next;
    });
  }, []);
  const registerFilter = (0, import_react.useCallback)((filter) => {
    sourceSeed += 1;
    const key = sourceSeed;
    setFilters((current) => new Map(current).set(key, filter));
    return () => setFilters((current) => {
      const next = new Map(current);
      next.delete(key);
      return next;
    });
  }, []);
  const remove = (0, import_react.useCallback)((key) => {
    const next = new Set(selectedUIRef.current);
    next.delete(key);
    selectedUIRef.current = next;
    setSelectedUIKeys(next);
    onUnpinRef.current(key);
    setRemoved((current) => new Set(current).add(key));
  }, []);
  const value = (0, import_react.useMemo)(() => ({
    uiSources,
    selectedUIKeys,
    registerUI,
    selectUI,
    snapshotUI,
    items: [...items.values()],
    // The innermost page registers last and wins.
    filter: [...filters.values()].at(-1) ?? null,
    selection,
    removed,
    registerItem,
    registerFilter,
    remove
  }), [
    uiSources,
    selectedUIKeys,
    registerUI,
    selectUI,
    snapshotUI,
    items,
    filters,
    selection,
    removed,
    registerItem,
    registerFilter,
    remove
  ]);
  return (0, import_jsx_runtime.jsx)(ChatSourcesContext.Provider, { value, children });
}

export {
  CHAT_PANEL_STORAGE_KEY,
  CHAT_MOBILE_QUERY,
  modifierKeyLabel,
  isChatShortcut,
  uiItemKey,
  contextChips,
  buildPageContext,
  selectionPreview,
  filterText,
  agentsOfMode,
  configuredChatModes,
  resolveChatAgentMode,
  CHAT_PANEL_ID,
  CHAT_PANEL_ATTRIBUTE,
  ChatPanelScope,
  useChatPageTracking,
  useChatPanel,
  useChatSources,
  ChatProvider
};
//# sourceMappingURL=chunk-JAXMYK7Q.js.map
