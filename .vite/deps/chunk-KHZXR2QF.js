// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/shared/models.js
var REASONING_LEVELS = [
  "provider-default",
  "none",
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh"
];
function isReasoningLevel(value) {
  return typeof value === "string" && REASONING_LEVELS.includes(value);
}
var MODEL_KINDS = [
  "chat",
  "embedding",
  "rerank"
];
var MODEL_PROVIDERS = [
  {
    name: "openai",
    title: "OpenAI",
    defaultBaseUrl: "https://api.openai.com/v1",
    keyRequired: true,
    kinds: ["chat", "embedding"]
  },
  {
    name: "anthropic",
    title: "Anthropic",
    defaultBaseUrl: "https://api.anthropic.com/v1",
    keyRequired: true,
    kinds: ["chat"]
  },
  {
    name: "google",
    title: "Google Gemini",
    defaultBaseUrl: "https://generativelanguage.googleapis.com/v1beta",
    keyRequired: true,
    kinds: ["chat", "embedding"]
  },
  {
    name: "deepseek",
    title: "DeepSeek",
    defaultBaseUrl: "https://api.deepseek.com",
    keyRequired: true,
    kinds: ["chat"]
  },
  {
    name: "alibaba",
    title: "Alibaba Qwen",
    defaultBaseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    keyRequired: true,
    kinds: ["chat", "embedding"]
  },
  {
    name: "moonshotai",
    title: "Moonshot Kimi",
    defaultBaseUrl: "https://api.moonshot.ai/v1",
    keyRequired: true,
    kinds: ["chat"]
  },
  {
    name: "ollama",
    title: "Ollama",
    defaultBaseUrl: "http://127.0.0.1:11434/api",
    keyRequired: false,
    kinds: ["chat", "embedding"]
  },
  {
    name: "cohere",
    title: "Cohere",
    defaultBaseUrl: "https://api.cohere.com/v2",
    keyRequired: true,
    kinds: ["chat", "embedding", "rerank"]
  },
  {
    name: "openai-compatible",
    title: "OpenAI-compatible",
    defaultBaseUrl: null,
    keyRequired: false,
    kinds: ["chat", "embedding", "rerank"]
  }
];
var MODEL_PROVIDER_NAMES = MODEL_PROVIDERS.map((provider) => provider.name);
function isOpenCodeUrl(baseUrl) {
  if (!baseUrl)
    return false;
  try {
    const host = new URL(baseUrl).hostname.toLowerCase();
    return host === "opencode.ai" || host.endsWith(".opencode.ai");
  } catch {
    return false;
  }
}
function guessModelKind(id, kinds) {
  const lower = id.toLowerCase();
  const guess = lower.includes("rerank") ? "rerank" : lower.includes("embed") ? "embedding" : "chat";
  return kinds.includes(guess) ? guess : kinds[0] ?? "chat";
}

export {
  REASONING_LEVELS,
  isReasoningLevel,
  MODEL_KINDS,
  MODEL_PROVIDERS,
  isOpenCodeUrl,
  guessModelKind
};
//# sourceMappingURL=chunk-KHZXR2QF.js.map
