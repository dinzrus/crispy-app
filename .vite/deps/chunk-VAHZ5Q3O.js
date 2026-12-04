import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/mount.js
var import_react = __toESM(require_react(), 1);
var BUSINESS_MOUNT = {
  agentLink: (key) => `/agents/${encodeURIComponent(key)}`
};
function settingsMount(agentsPath) {
  return {
    agentRouteId: "@nocobase/app-plugin-agents:agents",
    agentLink: () => agentsPath
  };
}
var AgentsMountContext = (0, import_react.createContext)(BUSINESS_MOUNT);
function useAgentsMount() {
  return (0, import_react.useContext)(AgentsMountContext);
}

export {
  BUSINESS_MOUNT,
  settingsMount,
  AgentsMountContext,
  useAgentsMount
};
//# sourceMappingURL=chunk-VAHZ5Q3O.js.map
