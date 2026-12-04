// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/api/keys.js
var agentsKeys = {
  available: ["agents", "available"],
  chatAgents: ["agents", "chat", "agents"],
  runner: (id) => ["agents", "runners", "detail", id],
  all: ["agents"],
  agents: ["agents", "agents"],
  agentNames: ["agents", "agent-names"],
  agent: (agentId) => ["agents", "agent", agentId],
  agentHistory: (agentId) => ["agents", "agent-history", agentId],
  users: ["agents", "users"],
  agentReach: (agentId, userId) => ["agents", "agent-reach", agentId, userId],
  models: ["agents", "models"],
  services: ["agents", "services"],
  modelProviders: ["agents", "model-providers"],
  chatRoles: ["agents", "chat-roles"],
  prices: ["agents", "prices"],
  providerModels: (service) => ["agents", "provider-models", service],
  vocabulary: ["agents", "vocabulary"],
  usage: (query) => ["agents", "usage", query],
  usageGroups: (from, to) => ["agents", "usage", "groups", from, to],
  modelUsage: (from, to) => ["agents", "usage", "models", from, to],
  runners: ["agents", "runners"],
  runnerRuns: (runnerId) => ["agents", "runners", "runs", runnerId],
  variables: (scope, scopeId) => ["agents", "variables", scope, scopeId],
  variableAudits: (scope, scopeId) => [
    "agents",
    "variable-audits",
    scope,
    scopeId
  ],
  skills: ["agents", "skills"],
  skill: (skillId) => ["agents", "skill", skillId],
  skillVersions: (skillId) => ["agents", "skill-versions", skillId],
  scopeSkills: (scope, scopeId) => ["agents", "scope-skills", scope, scopeId],
  runs: (subjectKind, subjectId) => ["agents", "runs", subjectKind, subjectId],
  run: (runId) => ["agents", "run", runId],
  runBrief: (runId) => ["agents", "run-brief", runId],
  job: (jobId) => ["agents", "job", jobId],
  briefPreview: (agentId, scenario) => [
    "agents",
    "brief-preview",
    agentId,
    scenario
  ],
  availableModelsAll: ["agents", "available-models"],
  availableModelGroups: (q, status) => [
    "agents",
    "available-models",
    "groups",
    q,
    status
  ],
  availableModelRows: (tool, q, status) => [
    "agents",
    "available-models",
    "rows",
    tool,
    q,
    status
  ]
};

export {
  agentsKeys
};
//# sourceMappingURL=chunk-3H2N5UFO.js.map
