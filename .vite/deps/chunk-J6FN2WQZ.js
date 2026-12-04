import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/hooks/use-media-query.js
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

export {
  useMediaQuery
};
//# sourceMappingURL=chunk-J6FN2WQZ.js.map
