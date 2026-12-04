import {
  useApiClient
} from "./chunk-6C2YBHAY.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __publicField,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/hooks/use-agents-api.js
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/api/runners.js
var BASE = "agents/runners";
var id = (value) => encodeURIComponent(value);
var pathOf = (path) => path ? `${BASE}/${path}` : BASE;
var RunnersApi = class {
  constructor(api) {
    __publicField(this, "api");
    this.api = api;
  }
  // Runners
  runners() {
    return this.list("");
  }
  clearQuota(runnerId, target) {
    return this.send(`${id(runnerId)}/quota/clear`, "POST", target);
  }
  runnerWorkspaces(runnerId, status = "all", page = 1) {
    return this.api.request({
      path: pathOf(`${id(runnerId)}/workspaces`),
      query: { status, page, pageSize: 50 }
    });
  }
  runner(runnerId) {
    return this.get(id(runnerId));
  }
  /** What the runner holds now: runs, then jobs. */
  runnerWork(runnerId) {
    return this.list(`${id(runnerId)}/work`);
  }
  /** Its latest runs, newest first. */
  runnerRuns(runnerId, cursor) {
    return this.api.request({
      path: pathOf(`${id(runnerId)}/runs`),
      query: { cursor }
    });
  }
  createRegistrationToken(input) {
    return this.send("registrationTokens", "POST", input);
  }
  updateRunner(runnerId, patch) {
    return this.send(id(runnerId), "PATCH", patch);
  }
  revokeRunner(runnerId) {
    return this.send(`${id(runnerId)}/revoke`, "POST");
  }
  deleteRunner(runnerId) {
    return this.send(id(runnerId), "DELETE");
  }
  async list(path, query) {
    return await this.get(path, query);
  }
  async get(path, query) {
    const clean = query ? Object.fromEntries(Object.entries(query).filter(([, value]) => value !== void 0 && value !== "")) : void 0;
    const { data } = await this.api.request({
      path: pathOf(path),
      ...clean && Object.keys(clean).length > 0 ? { query: clean } : {}
    });
    return data;
  }
  async send(path, method, json) {
    const answer = await this.api.request({
      path: pathOf(path),
      method,
      ...json === void 0 ? {} : { json }
    });
    return answer == null ? void 0 : answer.data;
  }
};

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/api/client.js
var BASE2 = "agents";
var id2 = (value) => encodeURIComponent(value);
var pathOf2 = (path) => path ? `${BASE2}/${path}` : BASE2;
function cleanQuery(query) {
  return Object.fromEntries(Object.entries(query).filter(([, value]) => value !== void 0 && value !== ""));
}
var AgentsApi = class {
  constructor(api) {
    __publicField(this, "api");
    /** Runners: the runners' API, which the runner pickers use. */
    __publicField(this, "runnersApi");
    this.api = api;
    this.runnersApi = new RunnersApi(api);
  }
  // Agents
  /** The business actions an agent may be configured with. */
  agentActions() {
    return this.list("actions");
  }
  /** The services and models of `kind` (chat by default). */
  async models(kind) {
    const services = await this.list("models", kind && kind !== "chat" ? { kind } : {});
    return { services };
  }
  /** Whether a model answers a short test request. */
  checkModel(ref) {
    return this.send("checkModel", "POST", ref);
  }
  // Model services
  services() {
    return this.list("services");
  }
  /** The providers a service can use: the built-in ones, then those other plugins registered. */
  modelProviders() {
    return this.list("modelProviders");
  }
  createService(input) {
    return this.send("services", "POST", input);
  }
  updateService(name, input) {
    return this.send(`services/${id2(name)}`, "PATCH", input);
  }
  deleteService(name) {
    return this.send(`services/${id2(name)}`, "DELETE");
  }
  /** The models a provider lists over a connection being edited or saved. */
  providerModels(connection) {
    return this.send("discoverModels", "POST", connection);
  }
  /** Whether a model answers over a connection being edited or saved. */
  checkConnection(request) {
    return this.send("checkConnection", "POST", request);
  }
  // Model prices
  /** The prices, the coding tools paid by subscription, and the models coding tools reported. */
  prices() {
    return this.get("prices");
  }
  /** Replaces the whole price table and the subscriptions. */
  savePrices(input) {
    return this.send("prices", "PUT", input);
  }
  /** What the agent would hold were `userId` to wake it: of its business actions, those the person holds. */
  agentReach(agentId, userId) {
    return this.get(`${id2(agentId)}/reach`, { userId });
  }
  /** People to pick from (who may use an agent); empty without a directory of people. */
  users() {
    return this.list("users");
  }
  agents() {
    return this.list("");
  }
  /** One row per tool a runner has selected, with its model count and aggregated availability. */
  availableModelGroups(filter = {}) {
    return this.api.request({
      path: pathOf2("availableModels"),
      query: cleanQuery(filter)
    });
  }
  /** One tool's models, a page at a time, whether or not an agent exists for each yet. */
  availableModelRows(tool, filter = {}) {
    return this.api.request({
      path: pathOf2("availableModels"),
      query: cleanQuery({ tool, ...filter })
    });
  }
  /** Creates and enables an agent for a tool and model from the available models list. */
  createRunnerAgent(input) {
    return this.send("runnerAgents", "POST", input);
  }
  agent(agentId) {
    return this.get(id2(agentId));
  }
  /** Every agent's name, removed ones and the application's own included, for the runs that name them. */
  agentNames() {
    return this.list("agentNames");
  }
  /**
   * What the agent is good at, its default effort, whether it is enabled; against `patch.expectedRevision`, 409
   * `REVISION_CONFLICT` when it changed since.
   */
  /** The roles an agent's chat may be limited to. */
  chatRoles() {
    return this.list("chatRoles");
  }
  updateAgent(agentId, patch) {
    return this.send(id2(agentId), "PATCH", patch);
  }
  /** The agent's history, newest first; with `afterRevision`, the changes made after it. */
  agentHistory(agentId, afterRevision) {
    return this.list(`${id2(agentId)}/history`, afterRevision === void 0 ? {} : { afterRevision });
  }
  /** What a run of the agent would be sent now in `scenario` (a subject kind), on a made-up subject; the first by default. */
  briefPreview(agentId, scenario) {
    return this.get(`${id2(agentId)}/previewBrief`, scenario ? { scenario } : {});
  }
  // Runners
  runners() {
    return this.runnersApi.runners();
  }
  clearQuota(runnerId, target) {
    return this.runnersApi.clearQuota(runnerId, target);
  }
  runnerWorkspaces(runnerId, status = "all", page = 1) {
    return this.runnersApi.runnerWorkspaces(runnerId, status, page);
  }
  runner(runnerId) {
    return this.runnersApi.runner(runnerId);
  }
  /** A runner's latest runs, newest first. */
  runnerRuns(runnerId, cursor) {
    return this.runnersApi.runnerRuns(runnerId, cursor);
  }
  createRegistrationToken(input) {
    return this.runnersApi.createRegistrationToken(input);
  }
  updateRunner(runnerId, patch) {
    return this.runnersApi.updateRunner(runnerId, patch);
  }
  revokeRunner(runnerId) {
    return this.runnersApi.revokeRunner(runnerId);
  }
  deleteRunner(runnerId) {
    return this.runnersApi.deleteRunner(runnerId);
  }
  /** What runs used and cost (`USAGE_ROUTE`); needs the usage page's grant. */
  usage(query) {
    return this.get("usage", { ...query });
  }
  usageGroups(query) {
    return this.get("usage/groups", { ...query });
  }
  /** What model calls outside runs used (`MODEL_USAGE_ROUTE`); needs the usage page's grant. */
  modelUsage(query) {
    return this.get("usage/models", { ...query });
  }
  /** What the application calls the subjects runs work on and the scopes of variables and skills. */
  vocabulary() {
    return this.get("vocabulary");
  }
  // Variables (an agent's, a working directory's, or a scope the application registers)
  variables(scope, scopeId) {
    return this.list(`variables/${scope}/${id2(scopeId)}`);
  }
  /**
   * Creates or replaces a variable; the value is never read back except through `revealVariables`. Without `value`,
   * an existing variable keeps its value and changes only what `options` says. `fromRunner` keeps no value: the
   * runner that takes a run provides it.
   */
  async setVariable(scope, scopeId, name, value, options = {}) {
    await this.send(`variables/${scope}/${id2(scopeId)}/${id2(name)}`, "PUT", {
      ...value === void 0 ? {} : { value },
      ...options.teamRunnersOnly === void 0 ? {} : { teamRunnersOnly: options.teamRunnersOnly },
      ...options.fromRunner === void 0 ? {} : { fromRunner: options.fromRunner }
    });
  }
  deleteVariable(scope, scopeId, name) {
    return this.send(`variables/${scope}/${id2(scopeId)}/${id2(name)}`, "DELETE");
  }
  /** Every value of the scope; recorded in its audit log. */
  async revealVariables(scope, scopeId) {
    return this.send(`variables/${scope}/${id2(scopeId)}/reveal`, "POST");
  }
  variableAudits(scope, scopeId) {
    return this.list(`variables/${scope}/${id2(scopeId)}/audits`, {
      pageSize: 100
    });
  }
  // Skills
  skills() {
    return this.list("skills");
  }
  skill(skillId) {
    return this.get(`skills/${id2(skillId)}`);
  }
  createSkill(input) {
    return this.send("skills", "POST", input);
  }
  /** Saves a new version, made against `save.expectedRevision`; 409 `REVISION_CONFLICT` when another save came first. */
  saveSkill(skillId, save) {
    return this.send(`skills/${id2(skillId)}`, "PATCH", save);
  }
  /** Deletes the skill and detaches it everywhere. */
  deleteSkill(skillId) {
    return this.send(`skills/${id2(skillId)}`, "DELETE");
  }
  skillVersions(skillId) {
    return this.list(`skills/${id2(skillId)}/versions`);
  }
  skillVersion(skillId, version) {
    return this.get(`skills/${id2(skillId)}/versions/${version}`);
  }
  /** Makes `version` current again, as a new version, when the skill is still at `expectedRevision`. */
  restoreSkillVersion(skillId, version, expectedRevision) {
    return this.send(`skills/${id2(skillId)}/versions/${version}/restore`, "POST", { expectedRevision });
  }
  /** Stores a file (or a zip to import) for a save or an import to name by its `id`. */
  async uploadSkillFile(file) {
    const form = new FormData();
    form.append("file", file);
    const answer = await this.api.request({
      path: pathOf2("skills/uploads"),
      method: "POST",
      body: form
    });
    return answer.data;
  }
  /** A zip in the Agent Skills layout as a new skill, or as a new version of `input.skillId`. */
  importSkill(input) {
    return this.send("skills/import", "POST", input);
  }
  /** A version (the current one by default) as a zip. */
  exportSkill(skillId, version) {
    return this.blob(`skills/${id2(skillId)}/archive`, version === void 0 ? void 0 : { version });
  }
  /** One file of a version, as stored. */
  skillFile(skillId, version, path) {
    return this.blob(`skills/${id2(skillId)}/versions/${version}/file`, {
      path
    });
  }
  /** The skills attached to a working directory or a registered scope, as defaults for every run there. */
  async scopeSkills(scope, scopeId) {
    const { skillIds } = await this.get(`skillAttachments/${scope}/${id2(scopeId)}`);
    return skillIds;
  }
  async setScopeSkills(scope, scopeId, skillIds) {
    const result = await this.send(`skillAttachments/${scope}/${id2(scopeId)}`, "PUT", { skillIds });
    return result.skillIds;
  }
  // Runs
  runs(query = {}) {
    return this.list("runs", { ...query });
  }
  run(runId) {
    return this.get(`runs/${id2(runId)}`);
  }
  /** The transcript after `after` (a `seq`), at most `pageSize` events. */
  async runEvents(runId, after, pageSize = 500) {
    const page = await this.page(`runs/${id2(runId)}/events`, { after, pageSize });
    return { events: page.data, lastSeq: Number(page.meta.lastSeq ?? after) };
  }
  /** The brief the run's latest attempt was given; `BRIEF_NOT_FOUND` before its first claim. */
  runBrief(runId) {
    return this.get(`runs/${id2(runId)}/brief`);
  }
  /** The next run on the subject starts from a fresh working directory (a new checkout). */
  resetWorkspace(subjectKind, subjectId) {
    return this.send(`workspaces/${id2(subjectKind)}/${id2(subjectId)}/reset`, "POST");
  }
  cancelRun(runId) {
    return this.send(`runs/${id2(runId)}/cancel`, "POST");
  }
  /** The new run that retries `runId`. */
  retryRun(runId) {
    return this.send(`runs/${id2(runId)}/retry`, "POST");
  }
  async list(path, query) {
    return (await this.page(path, query)).data;
  }
  page(path, query) {
    return this.read(path, query);
  }
  async blob(path, query) {
    const stream = await this.api.stream({
      path: pathOf2(path),
      ...query ? { query } : {}
    });
    return new Response(stream).blob();
  }
  async get(path, query) {
    return (await this.read(path, query)).data;
  }
  read(path, query) {
    const clean = query ? Object.fromEntries(Object.entries(query).filter(([, value]) => value !== void 0 && value !== "")) : void 0;
    return this.api.request({
      path: pathOf2(path),
      ...clean && Object.keys(clean).length > 0 ? { query: clean } : {}
    });
  }
  async send(path, method, json) {
    const answer = await this.api.request({
      path: pathOf2(path),
      method,
      ...json === void 0 ? {} : { json }
    });
    return answer == null ? void 0 : answer.data;
  }
};

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/hooks/use-agents-api.js
function useAgentsApi() {
  const api = useApiClient();
  return (0, import_react.useMemo)(() => new AgentsApi(api), [api]);
}

export {
  useAgentsApi
};
//# sourceMappingURL=chunk-OXKW4RZU.js.map
