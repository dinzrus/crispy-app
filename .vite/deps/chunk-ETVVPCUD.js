import {
  useAgentsApi
} from "./chunk-OXKW4RZU.js";
import {
  agentsKeys
} from "./chunk-3H2N5UFO.js";
import {
  useQuery
} from "./chunk-6C2YBHAY.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/hooks/use-vocabulary.js
var import_react = __toESM(require_react(), 1);
var EMPTY = { subjects: [], sources: [], scopes: [] };
function useVocabulary() {
  const api = useAgentsApi();
  const vocabulary = useQuery({
    queryKey: agentsKeys.vocabulary,
    queryFn: () => api.vocabulary(),
    staleTime: 5 * 6e4
  });
  return vocabulary.data ?? EMPTY;
}
function useText() {
  const { t } = useTranslation();
  return (0, import_react.useCallback)((text, fallback) => text ? t(text.key, { ns: text.ns, defaultValue: fallback }) : fallback, [t]);
}
function useAgentText() {
  const text = useText();
  return (0, import_react.useMemo)(() => {
    function name(agent) {
      return agent.name === null ? null : text(agent.nameText, agent.name);
    }
    return {
      name,
      description: (agent) => agent.description === null ? null : text(agent.descriptionText, agent.description)
    };
  }, [text]);
}
function scopeOf(vocabulary, key) {
  return vocabulary.scopes.find((scope) => scope.key === key);
}

export {
  useVocabulary,
  useText,
  useAgentText,
  scopeOf
};
//# sourceMappingURL=chunk-ETVVPCUD.js.map
