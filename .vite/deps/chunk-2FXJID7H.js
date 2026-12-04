import {
  TOOL_EFFORTS
} from "./chunk-2AEGJMMZ.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/shared/agents.js
var AGENT_UNREPORTED_AFTER_MS = 14 * 24 * 60 * 6e4;
var PREFERRED_EFFORTS = (() => {
  const known = new Set(Object.values(TOOL_EFFORTS).flat());
  const ordered = [
    "off",
    "minimal",
    "low",
    "medium",
    "high",
    "xhigh",
    "max",
    "ultra"
  ];
  const all = [
    ...ordered.filter((effort) => known.has(effort)),
    ...[...known].filter((effort) => !ordered.includes(effort))
  ];
  return all;
})();
var DEFAULT_TOOL_POLICY = {
  permissionMode: "acceptEdits",
  allowedCommands: [
    "^(cd|git|ls|cat|head|tail|grep|rg|find|wc|diff|sed|awk|sort|uniq|echo|printf|pwd|which|mkdir|touch|cp|mv)\\b",
    "^(node|npm|npx|pnpm|yarn|tsc|vitest|jest|eslint|prettier|python3?|pip3?|pytest|go|cargo|make)\\b"
  ],
  deniedPatterns: [
    "\\brm\\s+-[a-z]*r[a-z]*f?\\s+/(\\s|$)",
    "\\bsudo\\b",
    "\\bcurl\\b[^|]*\\|\\s*(sh|bash|zsh)\\b",
    "\\bgit\\s+push\\b[^\\n]*--force\\b",
    "\\bchmod\\s+-R\\s+777\\b"
  ],
  idleTimeoutMs: 30 * 6e4
};

export {
  PREFERRED_EFFORTS
};
//# sourceMappingURL=chunk-2FXJID7H.js.map
