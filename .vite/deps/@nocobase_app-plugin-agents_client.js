import {
  Kbd
} from "./chunk-LHTCNY7R.js";
import {
  AIFormRegistryProvider,
  AgentsOptionsContext,
  PageDraftStore,
  PageDraftStoreContext,
  resolveAgentsOptions,
  useChatPages
} from "./chunk-OYCTS65F.js";
import {
  AGENT_COMPONENT_NAMES,
  AGENT_SLOT_NAMES,
  agentsUi
} from "./chunk-ILRJQLHX.js";
import {
  AgentsMountContext,
  settingsMount
} from "./chunk-VAHZ5Q3O.js";
import {
  CHAT_PANEL_ID,
  CHAT_PANEL_STORAGE_KEY,
  ChatProvider,
  modifierKeyLabel,
  useChatPanel,
  useChatSources
} from "./chunk-JAXMYK7Q.js";
import {
  coalescedInvalidation,
  useChatApi
} from "./chunk-AR7TKKFO.js";
import {
  CONVERSATIONS_TOPIC
} from "./chunk-RLPP4SRK.js";
import "./chunk-KHZXR2QF.js";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from "./chunk-67DOL4GA.js";
import "./chunk-FZCILYX7.js";
import "./chunk-DUFL22DQ.js";
import {
  Button
} from "./chunk-42UAENNV.js";
import "./chunk-U2WZXX4Z.js";
import {
  agentsQueryClient,
  useRealtimeTopic
} from "./chunk-T5AM4V2L.js";
import {
  ACCESS_NAMESPACE
} from "./chunk-MFOQNEN6.js";
import "./chunk-3H2N5UFO.js";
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
import "./chunk-5KZEB4BS.js";
import "./chunk-MVBGH4SV.js";
import {
  useAuthentication
} from "./chunk-BHHZZKQF.js";
import "./chunk-2P42ZE4E.js";
import "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import "./chunk-XUQURBZE.js";
import "./chunk-KBOLBU3X.js";
import {
  Bot,
  BrainCircuit,
  ChartColumn,
  Server,
  Sparkles
} from "./chunk-LTCDQ2QN.js";
import {
  QueryClientProvider,
  useQuery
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
  useTranslation,
  withNamespace
} from "./chunk-JDB2SGBJ.js";
import "./chunk-Y2MOJ5G5.js";
import "./chunk-PGNBNOZM.js";
import "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import {
  PERSONAL_SETTINGS_CATEGORIES,
  SYSTEM_SETTINGS_CATEGORIES,
  SYSTEM_SETTINGS_ROUTE_PATH,
  defineAppRoutes,
  defineClientPlugin,
  definePersonalSettingsRoutes,
  defineSystemSettingsRoutes
} from "./chunk-MN5O5DO6.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/launchers/agent-header-button.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function AgentHeaderButton(props) {
  const panel = useChatPanel();
  const { t } = useTranslation(ACCESS_NAMESPACE);
  if (!panel.available)
    return null;
  const label = panel.open ? t("chat.closeLauncher", { defaultValue: "Close Agent" }) : t("chat.launcher", { defaultValue: "Open Agent" });
  return (0, import_jsx_runtime.jsx)(TooltipProvider, { children: (0, import_jsx_runtime.jsxs)(Tooltip, { children: [(0, import_jsx_runtime.jsx)(TooltipTrigger, { render: (0, import_jsx_runtime.jsx)(Button, { variant: "ghost", size: "icon", "aria-label": label, "aria-expanded": panel.open, "aria-controls": CHAT_PANEL_ID, "aria-keyshortcuts": "Meta+J Control+J", "data-testid": "agent-header-button", ...props, onClick: () => panel.toggleChat() }), children: (0, import_jsx_runtime.jsx)(Bot, {}) }), (0, import_jsx_runtime.jsxs)(TooltipContent, { side: "bottom", children: [label, (0, import_jsx_runtime.jsx)(Kbd, { className: "ml-1.5", children: `${modifierKeyLabel()} J` })] })] }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/index.js
var locales = {
  "en-US": () => import("./en-US-HM6SGI7U.js"),
  "zh-CN": () => import("./zh-CN-6MDR4XO3.js"),
  "zh-TW": () => import("./zh-TW-REUQVLJT.js"),
  "ja-JP": () => import("./ja-JP-NQWET64W.js"),
  "es-ES": () => import("./es-ES-RQD2CVMZ.js"),
  "pt-BR": () => import("./pt-BR-KA5ZZMXV.js"),
  "fr-FR": () => import("./fr-FR-NNRLXYQT.js"),
  "de-DE": () => import("./de-DE-SOWDYQSW.js"),
  "vi-VN": () => import("./vi-VN-D2CIZH5Z.js"),
  "id-ID": () => import("./id-ID-XDGY6GAK.js"),
  "ru-RU": () => import("./ru-RU-FETKPJW5.js"),
  "ko-KR": () => import("./ko-KR-KMS3VL4Q.js")
};
var locales_default = locales;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/routes.js
var import_react = __toESM(require_react(), 1);
var reads = (id) => ({ resource: { type: "settings", id }, action: "read" });
function withPlugin(load) {
  return async () => {
    const [{ default: Page }, { withAgents }] = await Promise.all([
      load(),
      import("./query-BYMKCLLL.js")
    ]);
    return { default: withAgents(Page) };
  };
}
function mountedAt(mount, loader) {
  return async () => {
    const { default: Page } = await loader();
    function Mounted() {
      return (0, import_react.createElement)(AgentsMountContext.Provider, { value: mount }, (0, import_react.createElement)(Page));
    }
    return { default: Mounted };
  };
}
var agentsRoute = {
  name: "agents",
  path: "/agents",
  auth: "required",
  authz: reads("agents.agents"),
  componentLoader: withPlugin(() => import("./agents-CPGRXCET.js"))
};
var runtimesRoute = {
  name: "runtimes",
  path: "/runtimes",
  auth: "required",
  authz: reads("agents.runners"),
  componentLoader: withPlugin(() => import("./runtimes-SXMVRDM3.js")),
  children: [
    {
      name: "runtimes-connect",
      path: "connect",
      presentation: {
        kind: "dialog",
        title: "connect.title",
        namespace: "@nocobase/app-plugin-agents"
      },
      componentLoader: withPlugin(() => import("./connect-R4FGIPOU.js"))
    }
  ]
};
var skillsRoute = {
  name: "skills",
  path: "/skills",
  auth: "required",
  authz: reads("agents.skills"),
  componentLoader: withPlugin(() => import("./skills-ZG64JUAR.js")),
  children: [
    {
      name: "skills-new",
      path: "new",
      presentation: { kind: "child-page" },
      componentLoader: withPlugin(() => import("./new-KQS4FTHI.js"))
    },
    {
      name: "skills-detail",
      path: ":skillId",
      presentation: { kind: "child-page" },
      componentLoader: withPlugin(() => import("./detail-UKQRMDQQ.js"))
    }
  ]
};
var usageRoute = {
  name: "usage",
  path: "/usage",
  auth: "required",
  authz: reads("agents.prices"),
  componentLoader: withPlugin(() => import("./usage-6ULNZZD7.js"))
};
var modelsRoute = {
  name: "models",
  path: "/models",
  auth: "required",
  authz: reads("agents.services"),
  componentLoader: withPlugin(() => import("./models-ICOPDWDI.js"))
};
var SETTINGS_MOUNT = settingsMount(`${SYSTEM_SETTINGS_ROUTE_PATH}/agents`);
var agentsSettingsRoutes = defineSystemSettingsRoutes([
  settingsPage(agentsRoute, "agents.title", Bot),
  settingsPage(modelsRoute, "models.title", BrainCircuit),
  settingsPage(runtimesRoute, "runtimes.title", Server),
  settingsPage(skillsRoute, "skills.title", Sparkles),
  settingsPage(usageRoute, "usage.title", ChartColumn)
]);
function settingsPage(route, title, icon) {
  return {
    ...mounted(route),
    parent: SYSTEM_SETTINGS_CATEGORIES.ai,
    navigation: { title, icon },
    breadcrumb: { title }
  };
}
function mounted(route) {
  var _a;
  const children = (_a = route.children) == null ? void 0 : _a.map(mounted);
  if (!route.componentLoader)
    return children ? { ...route, children } : route;
  return {
    ...route,
    componentLoader: mountedAt(SETTINGS_MOUNT, route.componentLoader),
    ...children ? { children } : {}
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/shell/attention.js
var import_react2 = __toESM(require_react(), 1);
var ATTENTION_KEY = ["agents", "chat", "attention"];
function useAgentAttention() {
  var _a;
  const api = useChatApi();
  const client = agentsQueryClient();
  const counts = useQuery({
    queryKey: ATTENTION_KEY,
    queryFn: () => api.attention(),
    staleTime: Infinity
  }, client);
  const [refresh] = (0, import_react2.useState)(() => coalescedInvalidation(client, 500));
  (0, import_react2.useEffect)(() => refresh.stop, [refresh]);
  useRealtimeTopic(CONVERSATIONS_TOPIC, (payload) => {
    if (payload === void 0 || typeof payload === "object" && payload !== null && payload.kind === "conversation.changed")
      refresh.add(ATTENTION_KEY, true);
  });
  const needsYou = ((_a = counts.data) == null ? void 0 : _a.needsYou) ?? 0;
  return (0, import_react2.useMemo)(() => needsYou ? { count: needsYou, tone: "attention" } : void 0, [needsYou]);
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/shell/layout.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react3 = __toESM(require_react(), 1);
var Panel = (0, import_react3.lazy)(() => import("./panel-27OVV6B6.js").then((module) => ({
  default: withNamespace(ACCESS_NAMESPACE, module.ChatPanel)
})));
function IdentityChat({ userId, options, children }) {
  const [pageDrafts] = (0, import_react3.useState)(() => new PageDraftStore());
  const { detail } = useChatPages(options.chatPath);
  const [ready, setReady] = (0, import_react3.useState)(false);
  (0, import_react3.useLayoutEffect)(() => {
    const reset = () => {
      try {
        window.sessionStorage.removeItem(CHAT_PANEL_STORAGE_KEY);
      } catch {
      }
      agentsQueryClient().clear();
    };
    reset();
    let active = true;
    queueMicrotask(() => {
      if (active)
        setReady(true);
    });
    return () => {
      active = false;
      reset();
    };
  }, []);
  if (!ready)
    return null;
  return (0, import_jsx_runtime2.jsx)(AIFormRegistryProvider, { children: (0, import_jsx_runtime2.jsxs)(ChatProvider, { memoryScope: userId, conversationPath: (
    // Without a conversation page, links to one would land on the application's fallback.
    detail ? (id) => `${options.chatPath}/${encodeURIComponent(id)}` : void 0
  ), children: [options.panel && options.panel.defaultOpen ? (0, import_jsx_runtime2.jsx)(OpenOnce, {}) : null, (0, import_jsx_runtime2.jsx)(PageDraftStoreContext.Provider, { value: pageDrafts, children })] }) });
}
function OpenOnce() {
  const { openChat, open } = useChatPanel();
  const doneRef = (0, import_react3.useRef)(false);
  (0, import_react3.useEffect)(() => {
    var _a;
    if (doneRef.current)
      return;
    doneRef.current = true;
    if (!open && ((_a = window.matchMedia) == null ? void 0 : _a.call(window, "(min-width: 1280px)").matches))
      openChat();
  }, [open, openChat]);
  return null;
}
function PanelAside({ options }) {
  const { available, open } = useChatPanel();
  const [opened, setOpened] = (0, import_react3.useState)(false);
  if (open && !opened)
    setOpened(true);
  if (!available || !options.panel || !(open || opened))
    return null;
  return (0, import_jsx_runtime2.jsx)(QueryClientProvider, { client: agentsQueryClient(), children: (0, import_jsx_runtime2.jsx)(import_react3.Suspense, { fallback: null, children: (0, import_jsx_runtime2.jsx)(Panel, { width: options.panel.width }) }) });
}
function agentsLayoutExtension(options) {
  function AgentsLayoutProvider({ children }) {
    const { session, isPending } = useAuthentication();
    const userId = isPending ? null : (session == null ? void 0 : session.user.id) ?? null;
    return (0, import_jsx_runtime2.jsx)(AgentsOptionsContext.Provider, { value: options, children: userId ? (0, import_jsx_runtime2.jsx)(IdentityChat, { userId, options, children }, userId) : children });
  }
  function AgentsPanelAside() {
    return (0, import_jsx_runtime2.jsx)(PanelAside, { options });
  }
  return {
    name: "agents",
    provider: AgentsLayoutProvider,
    ...options.panel ? { aside: AgentsPanelAside } : {}
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/plugin.js
function chatRoute(chatPath) {
  return {
    name: "agentChat",
    path: `${chatPath}/:conversationId`,
    auth: "required",
    authz: "skip",
    componentLoader: async () => {
      const [{ default: Page }, { withAgents }] = await Promise.all([
        import("./chat-JUMGG77A.js"),
        import("./query-BYMKCLLL.js")
      ]);
      return { default: withAgents(Page) };
    }
  };
}
var preferencesRoutes = definePersonalSettingsRoutes([
  {
    name: "agentPreferences",
    path: "/agent",
    parent: PERSONAL_SETTINGS_CATEGORIES.account,
    navigation: { title: "me.navigation", icon: Bot, order: 400 },
    breadcrumb: { title: "me.navigation" },
    componentLoader: async () => {
      const [{ default: Page }, { withAgents }] = await Promise.all([
        import("./me-2G6BNNFB.js"),
        import("./query-BYMKCLLL.js")
      ]);
      return { default: withAgents(Page) };
    }
  }
]);
var factory = defineClientPlugin({
  packageName: "@nocobase/app-plugin-agents",
  locales: locales_default,
  routes: (options) => {
    const { chatPath } = resolveAgentsOptions(options);
    return [
      agentsSettingsRoutes,
      preferencesRoutes,
      defineAppRoutes(
        [
          {
            name: "agentConversations",
            path: chatPath,
            auth: "required",
            authz: "skip",
            breadcrumb: { title: "myConversations" },
            componentLoader: async () => {
              const [{ default: Page }, { withAgents }] = await Promise.all([
                import("./sessions-TSVXC2W2.js"),
                import("./query-BYMKCLLL.js")
              ]);
              return { default: withAgents(Page) };
            }
          },
          chatRoute(chatPath)
        ],
        // Disabled like excludedRouteIds: the application may own these paths and still target the route IDs.
        { disabled: options.chatRoutes === false }
      )
    ];
  },
  headerActions: (options) => resolveAgentsOptions(options).headerAction ? [
    {
      name: "agent",
      order: 900,
      component: AgentHeaderButton,
      badge: useAgentAttention
    }
  ] : [],
  layoutExtensions: (options) => [
    agentsLayoutExtension(resolveAgentsOptions(options))
  ]
});
var agents = Object.assign(factory, agentsUi);
var plugin_default = agents;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/launchers/ask-agent-button.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
function AskAgentButton({ prompt, context, newConversation = false, iconOnly = false, children, variant = "outline", size, ...props }) {
  const panel = useChatPanel();
  const { t } = useTranslation(ACCESS_NAMESPACE);
  if (!panel.available)
    return null;
  const text = t("chat.ask", { defaultValue: "Ask Agent" });
  const items = context === void 0 ? [] : Array.isArray(context) ? context : [context];
  const open = () => {
    const [first, ...rest] = items;
    panel.openChat({
      ...first ? { pin: first } : {},
      ...prompt === void 0 ? {} : { draft: prompt },
      view: "chat",
      source: "askAgent",
      ...newConversation ? { conversationId: null } : {}
    });
    for (const item of rest)
      panel.openChat({ pin: item, view: "chat" });
  };
  if (iconOnly)
    return (0, import_jsx_runtime3.jsx)(TooltipProvider, { children: (0, import_jsx_runtime3.jsxs)(Tooltip, { children: [(0, import_jsx_runtime3.jsx)(TooltipTrigger, { render: (0, import_jsx_runtime3.jsx)(Button, { variant, size: size ?? "icon-sm", "aria-label": typeof children === "string" ? children : text, "data-testid": "ask-agent-button", ...props, onClick: open }), children: (0, import_jsx_runtime3.jsx)(Sparkles, {}) }), (0, import_jsx_runtime3.jsx)(TooltipContent, { side: "bottom", children: children ?? text })] }) });
  return (0, import_jsx_runtime3.jsxs)(Button, { variant, size: size ?? "sm", "data-testid": "ask-agent-button", ...props, onClick: open, children: [(0, import_jsx_runtime3.jsx)(Sparkles, { "data-icon": "inline-start" }), children ?? text] });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/shell/context.js
var import_react4 = __toESM(require_react(), 1);
function useAgentContext({ items }) {
  const { registerItem } = useChatSources();
  const key = JSON.stringify((items ?? []).map(({ kind, id, label }) => [kind, id, label ?? null]));
  (0, import_react4.useEffect)(() => {
    const parsed = JSON.parse(key);
    const removers = parsed.filter(([kind, id]) => kind && id).map(([kind, id, label]) => registerItem({ kind, id, label: label ?? id }));
    return () => {
      for (const remove of removers)
        remove();
    };
  }, [registerItem, key]);
}
export {
  AGENT_COMPONENT_NAMES,
  AGENT_SLOT_NAMES,
  AgentHeaderButton,
  AskAgentButton,
  agentsUi,
  plugin_default as default,
  useAgentAttention,
  useAgentContext
};
//# sourceMappingURL=@nocobase_app-plugin-agents_client.js.map
