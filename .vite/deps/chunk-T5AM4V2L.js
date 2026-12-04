import {
  ACCESS_NAMESPACE
} from "./chunk-MFOQNEN6.js";
import {
  agentsKeys
} from "./chunk-3H2N5UFO.js";
import {
  ApiClientError,
  QueryClient,
  QueryClientProvider,
  realtimeClientToken,
  useQueryClient,
  useRealtimeReadiness,
  useService
} from "./chunk-6C2YBHAY.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  withNamespace
} from "./chunk-JDB2SGBJ.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/query.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/shared/realtime.js
function runTopic(runId) {
  return `agents:runs:${runId}`;
}
var RUNNERS_TOPIC = "agents:runners";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/hooks/use-realtime-topic.js
var import_react = __toESM(require_react(), 1);
function useRealtimeTopic(topic, listener, initialReadAfterReady = false) {
  const realtime = useService(realtimeClientToken);
  const listenerRef = (0, import_react.useRef)(listener);
  (0, import_react.useEffect)(() => {
    listenerRef.current = listener;
  });
  const ready = useRealtimeReadiness(initialReadAfterReady && topic ? [topic] : [], initialReadAfterReady ? () => listenerRef.current(void 0) : void 0);
  (0, import_react.useEffect)(() => {
    if (!topic)
      return;
    const subscription = realtime.watch(topic, {
      onEvent: ({ payload }) => listenerRef.current(payload),
      ...initialReadAfterReady ? {} : { onReady: () => listenerRef.current(void 0) }
    });
    return () => subscription.close();
  }, [realtime, topic, initialReadAfterReady]);
  return ready;
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/runners-refresh.js
function RunnersRefresh() {
  const queryClient = useQueryClient();
  useRealtimeTopic(RUNNERS_TOPIC, () => {
    void queryClient.invalidateQueries({ queryKey: agentsKeys.runners });
    void queryClient.invalidateQueries({ queryKey: agentsKeys.agents });
  });
  return null;
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/query.js
function retry(failures, error) {
  if (error instanceof ApiClientError && error.status >= 400 && error.status < 500)
    return false;
  return failures < 1;
}
var shared;
function agentsQueryClient() {
  shared ?? (shared = new QueryClient({
    defaultOptions: {
      queries: { retry, staleTime: 1e4, refetchOnWindowFocus: false }
    }
  }));
  return shared;
}
function withAgents(Component, client) {
  const Bound = withNamespace(ACCESS_NAMESPACE, Component);
  function WithAgents(props) {
    return (0, import_jsx_runtime.jsxs)(QueryClientProvider, { client: client ?? agentsQueryClient(), children: [(0, import_jsx_runtime.jsx)(RunnersRefresh, {}), (0, import_jsx_runtime.jsx)(Bound, { ...props })] });
  }
  WithAgents.displayName = `WithAgents(${Component.displayName ?? Component.name})`;
  return WithAgents;
}

export {
  runTopic,
  RUNNERS_TOPIC,
  useRealtimeTopic,
  agentsQueryClient,
  withAgents
};
//# sourceMappingURL=chunk-T5AM4V2L.js.map
