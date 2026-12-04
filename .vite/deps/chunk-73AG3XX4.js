import {
  AGENTS,
  isNativeTool
} from "./chunk-2AEGJMMZ.js";
import {
  Badge
} from "./chunk-OYFAT4QU.js";
import {
  compactDateTime
} from "./chunk-XWICTW5Q.js";
import {
  RadioGroup,
  index_parts_exports
} from "./chunk-GFEKRIKE.js";
import {
  ACCESS_NAMESPACE
} from "./chunk-MFOQNEN6.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/ui/radio-group.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function RadioGroup2({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(RadioGroup, { "data-slot": "radio-group", className: cn("grid w-full gap-2", className), ...props });
}
function RadioGroupItem({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Root, { "data-slot": "radio-group-item", className: cn("group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-input outline-none group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary", className), ...props, children: (0, import_jsx_runtime.jsx)(index_parts_exports.Indicator, { "data-slot": "radio-group-indicator", className: "flex size-4 items-center justify-center", children: (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground" }) }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/quota-status.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var FOCUSED_AMBER_QUOTA_TEXT = "[[data-slot=select-item]:focus_&]:text-amber-700 dark:[[data-slot=select-item]:focus_&]:text-amber-300 [[data-slot=dropdown-menu-item]:focus_&]:text-amber-700 dark:[[data-slot=dropdown-menu-item]:focus_&]:text-amber-300";
var FOCUSED_EXHAUSTED_QUOTA_TEXT = "[[data-slot=select-item]:focus_&]:text-destructive [[data-slot=dropdown-menu-item]:focus_&]:text-destructive";
function QuotaLabel({ resetsAt, near = false, reset = false, usage = false, warning = false }) {
  const { t, i18n } = useTranslation(ACCESS_NAMESPACE);
  const time = resetsAt ? compactDateTime(resetsAt, i18n.language) : "";
  return (0, import_jsx_runtime2.jsxs)(Badge, { variant: "secondary", "data-quota-hint": true, className: near || warning ? `bg-amber-500/10 text-amber-700 dark:text-amber-300 ${FOCUSED_AMBER_QUOTA_TEXT}` : `bg-destructive/10 text-destructive ${FOCUSED_EXHAUSTED_QUOTA_TEXT}`, children: [t(near ? "runtimes.quota.near" : usage ? "runtimes.quota.usageLimit" : "runtimes.quota.reached"), reset ? ` · ${resetsAt ? t("runtimes.quota.shortReset", { time }) : t("runtimes.quota.shortUnknown")}` : ""] });
}
function AgentQuotaHint({ quota = [], online, names = [] }) {
  const { t } = useTranslation(ACCESS_NAMESPACE);
  if (!quota.length)
    return null;
  if (online)
    return (0, import_jsx_runtime2.jsx)("span", { "data-quota-hint": true, className: `block truncate text-xs text-amber-700 dark:text-amber-300 ${FOCUSED_AMBER_QUOTA_TEXT}`, children: t("runtimes.quota.partial", {
      available: names.filter((name) => !quota.some((q) => q.runnerName === name)).join(", ") || names.join(", "),
      blocked: quota.map((q) => q.runnerName).join(", ")
    }) });
  return (0, import_jsx_runtime2.jsx)("span", { className: "block truncate text-xs", children: (0, import_jsx_runtime2.jsx)(QuotaLabel, { resetsAt: quota.flatMap((q) => q.resetsAt ? [q.resetsAt] : []).sort()[0] ?? null, reset: true }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/shared/model-catalog.js
var TOOL_LABELS = {
  ...Object.fromEntries(AGENTS.map((agent) => [agent.id, agent.name])),
  claude: "Claude",
  codex: "Codex",
  opencode: "OpenCode",
  pi: "Pi"
};
var TOOL_DISPLAY_NAMES = {
  ...TOOL_LABELS,
  claude: "Claude Code"
};
var TOOL_SIGN_IN = Object.fromEntries(AGENTS.map((agent) => [agent.id, agent.signIn]));
var MODEL_CATALOG = [
  ...[
    ["claude-opus-4-6", "Opus 4.6"],
    ["claude-sonnet-4-6", "Sonnet 4.6"],
    ["gpt-5.5", "GPT-5.5"],
    ["gpt-4", "GPT-4"],
    ["o1", "o1"],
    ["gpt-4o", "GPT-4o"],
    ["gpt-4o-2024-05-13", "GPT-4o (2024-05-13)"]
  ].map(([id, label]) => ({
    id,
    label,
    goodAt: { en: "", zh: "" }
  })),
  {
    id: "claude-opus-5-5",
    label: "Opus 5.5",
    aliases: ["opus"],
    goodAt: {
      en: "Designs, architecture, hard investigations and reviews of important changes.",
      zh: "方案、架构、疑难排查、重要改动的评审。"
    }
  },
  {
    id: "claude-sonnet-5",
    label: "Sonnet 5",
    aliases: ["sonnet"],
    goodAt: {
      en: "Well-scoped implementation, small fixes, tests and wording.",
      zh: "范围清楚的常规实现、小修复、补测试、文案。"
    }
  },
  {
    id: "claude-haiku-4-5",
    label: "Haiku 4.5",
    aliases: ["haiku"],
    goodAt: {
      en: "Small, mechanical changes; cheap and fast.",
      zh: "小改动、机械性修改，便宜、快。"
    }
  },
  {
    id: "claude-fable-5-1",
    label: "Fable 5.1",
    goodAt: {
      en: "Understanding requirements, writing proposals and explanations.",
      zh: "理解需求、写方案和说明。"
    }
  },
  {
    id: "gpt-6.1-sol",
    label: "GPT-6.1 Sol",
    goodAt: {
      en: "Larger implementations, changes across packages and refactoring.",
      zh: "较大的实现、跨包改动、重构。"
    }
  },
  {
    id: "gpt-6-sol",
    label: "GPT-6 Sol",
    goodAt: {
      en: "Larger implementations, changes across packages and refactoring.",
      zh: "较大的实现、跨包改动、重构。"
    }
  },
  {
    id: "gpt-6-astra",
    label: "GPT-6 Astra",
    goodAt: {
      en: "Code review and reading CI failures.",
      zh: "代码评审、读 CI 失败。"
    }
  },
  {
    id: "gpt-6-luna",
    label: "GPT-6 Luna",
    goodAt: {
      en: "Small, mechanical changes; cheap and fast.",
      zh: "小改动、机械性修改，便宜、快。"
    }
  }
];
function providerQualified(tool) {
  return tool === "opencode" || tool === "pi";
}
var RELEASE_SUFFIX = /-(?:\d{8}|latest)$/u;
function catalogById(id) {
  const bare = id.replace(RELEASE_SUFFIX, "").toLowerCase();
  return MODEL_CATALOG.find((model) => model.id === bare || (model.aliases ?? []).includes(bare));
}
function normalizeModel(tool, reported) {
  var _a, _b;
  if (!isNativeTool(tool))
    return reported;
  const id = reported.trim();
  if (providerQualified(tool)) {
    const slash = id.indexOf("/");
    if (slash > 0) {
      const provider = id.slice(0, slash);
      const model = id.slice(slash + 1);
      return `${provider}/${((_a = catalogById(model)) == null ? void 0 : _a.id) ?? model.replace(RELEASE_SUFFIX, "")}`;
    }
  }
  return ((_b = catalogById(id)) == null ? void 0 : _b.id) ?? id.replace(RELEASE_SUFFIX, "");
}
function catalogEntry(tool, model) {
  if (!isNativeTool(tool))
    return void 0;
  const id = normalizeModel(tool, model);
  const slash = providerQualified(tool) ? id.indexOf("/") : -1;
  return catalogById(slash > 0 ? id.slice(slash + 1) : id);
}
var MODEL_ACRONYMS = /* @__PURE__ */ new Set([
  "ai",
  "api",
  "glm",
  "gpt",
  "llm",
  "oss",
  "r1",
  "vl"
]);
var MODEL_BRANDS = {
  chatglm: "ChatGLM",
  deepseek: "DeepSeek",
  gemini: "Gemini",
  gemma: "Gemma",
  kimi: "Kimi",
  llama: "Llama",
  minimax: "MiniMax",
  mistral: "Mistral",
  qwen: "Qwen",
  qwq: "QwQ"
};
function modelWord(word) {
  const lower = word.toLowerCase();
  if (MODEL_ACRONYMS.has(lower))
    return lower.toUpperCase();
  if (/^\d+(?:\.\d+)?[bkmt]$/u.test(lower))
    return lower.toUpperCase();
  const brand = /^([a-z]+)(.*)$/u.exec(lower);
  if (brand && MODEL_BRANDS[brand[1]] && word === lower)
    return `${MODEL_BRANDS[brand[1]]}${brand[2]}`;
  if (/^o\d/u.test(word))
    return word;
  return word.charAt(0).toUpperCase() + word.slice(1);
}
function readableModelName(tool, id) {
  const slash = id.lastIndexOf("/");
  const words = (slash >= 0 ? id.slice(slash + 1) : id).split(/[-_]+/u).filter(Boolean);
  if (words.length > 1 && words[0].toLowerCase() === tool && !/^\d/u.test(words[1]))
    words.shift();
  let name = "";
  words.forEach((word, index) => {
    const previous = words[index - 1];
    const shown = modelWord(word);
    if (index === 0)
      name = shown;
    else if (/^\d+$/u.test(word) && previous && /^\d+$/u.test(previous))
      name += `.${shown}`;
    else if ((/^\d/u.test(word) || MODEL_ACRONYMS.has(word.toLowerCase())) && previous && MODEL_ACRONYMS.has(previous.toLowerCase()))
      name += `-${shown}`;
    else
      name += ` ${shown}`;
  });
  return name || id;
}
function modelLabel(tool, model) {
  if (!isNativeTool(tool))
    return model ? readableModelName(tool, model) : model;
  const known = catalogEntry(tool, model);
  if (known)
    return known.label;
  return readableModelName(tool, normalizeModel(tool, model));
}
function sanitizeAgentNamePart(value) {
  return value.replace(/\[/gu, "(").replace(/\]/gu, ")").replace(/[\u0000-\u001f\u007f]/gu, " ").replace(/\s+/gu, " ").trim();
}
function agentNameOf(tool, model, displayModel) {
  if (!model)
    return TOOL_DISPLAY_NAMES[tool] ?? tool;
  const label = sanitizeAgentNamePart(displayModel && displayModel !== model && !providerQualified(tool) ? displayModel : modelLabel(tool, model));
  return `${TOOL_LABELS[tool]} · ${label || model}`;
}
function agentModelOf(agent) {
  var _a;
  if (!agent.tool || !agent.model)
    return {};
  const model = normalizeModel(agent.tool, agent.model);
  const prefix = `${TOOL_LABELS[agent.tool] ?? agent.tool} · `;
  const shortName = ((_a = agent.name) == null ? void 0 : _a.startsWith(prefix)) && agent.name.length > prefix.length ? agent.name.slice(prefix.length) : void 0;
  return {
    model,
    ...shortName ? { shortName } : {},
    modelTitle: `${prefix}${model}`
  };
}
function providerLabel(provider) {
  const names = {
    openrouter: "OpenRouter",
    anthropic: "Anthropic",
    openai: "OpenAI",
    google: "Google",
    "google-generative-ai": "Google",
    azure: "Azure",
    "amazon-bedrock": "Amazon Bedrock"
  };
  return names[provider.toLowerCase()] ?? provider.replace(/(^|[-_ ])([a-z])/gu, (_all, _space, letter) => ` ${letter.toUpperCase()}`).trim();
}
function quotaTargetLabel(tool, scope, target) {
  return scope === "tool" ? TOOL_LABELS[tool] : scope === "provider" ? providerLabel(target) : modelLabel(tool, target);
}

export {
  QuotaLabel,
  AgentQuotaHint,
  TOOL_LABELS,
  TOOL_SIGN_IN,
  providerQualified,
  normalizeModel,
  catalogEntry,
  modelLabel,
  agentNameOf,
  agentModelOf,
  quotaTargetLabel,
  RadioGroup2 as RadioGroup,
  RadioGroupItem
};
//# sourceMappingURL=chunk-73AG3XX4.js.map
