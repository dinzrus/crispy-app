import {
  __name
} from "./chunk-T6ELYHYQ.js";

// node_modules/.pnpm/mermaid@12.4.1/node_modules/mermaid/dist/chunks/mermaid.core/chunk-3BJB4PZV.mjs
var wouldCreateContainmentCycle = __name((childId, parentId, getParentId) => {
  const visited = /* @__PURE__ */ new Set();
  let currentId = parentId;
  while (currentId !== void 0 && !visited.has(currentId)) {
    if (currentId === childId) {
      return true;
    }
    visited.add(currentId);
    currentId = getParentId(currentId);
  }
  return false;
}, "wouldCreateContainmentCycle");

export {
  wouldCreateContainmentCycle
};
//# sourceMappingURL=chunk-75LZBJBY.js.map
