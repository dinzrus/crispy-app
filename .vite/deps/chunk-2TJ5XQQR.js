import {
  __publicField
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+service-provider@0.0.2-beta.2/node_modules/@nocobase/service-provider/dist/container.js
var ServiceContainer = class {
  constructor() {
    __publicField(this, "bindings", /* @__PURE__ */ new Map());
    __publicField(this, "resolving", []);
  }
  instance(token, value) {
    this.assertAvailable(token);
    this.bindings.set(token, {
      factory: () => value,
      instance: value,
      state: "created"
    });
  }
  singleton(token, factory) {
    this.assertAvailable(token);
    this.bindings.set(token, {
      factory,
      instance: void 0,
      state: "pending"
    });
  }
  has(token) {
    return this.bindings.has(token);
  }
  resolve(token) {
    const binding = this.bindings.get(token);
    if (!binding) {
      throw new Error(`Service "${token.name}" is not registered.`);
    }
    if (binding.state === "created") {
      return binding.instance;
    }
    if (binding.state === "failed") {
      throw binding.error;
    }
    if (binding.state === "creating") {
      const cycle = [...this.resolving, token].map((item) => item.name).join(" -> ");
      throw new Error(`Circular service dependency detected: ${cycle}.`);
    }
    binding.state = "creating";
    this.resolving.push(token);
    try {
      const value = binding.factory(this);
      binding.instance = value;
      binding.state = "created";
      return value;
    } catch (error) {
      binding.error = error;
      binding.state = "failed";
      throw error;
    } finally {
      this.resolving.pop();
    }
  }
  resolveIfCreated(token) {
    const binding = this.bindings.get(token);
    if (!binding || binding.state !== "created") {
      return void 0;
    }
    return binding.instance;
  }
  assertAvailable(token) {
    if (this.bindings.has(token)) {
      throw new Error(`Service "${token.name}" is already registered.`);
    }
  }
};

// node_modules/.pnpm/@nocobase+service-provider@0.0.2-beta.2/node_modules/@nocobase/service-provider/dist/provider.js
var ServiceProvider = class {
  constructor(app) {
    __publicField(this, "app");
    this.app = app;
  }
  register() {
  }
  async boot() {
  }
  async start() {
  }
  async ready() {
  }
  async shutdown() {
  }
};

// node_modules/.pnpm/@nocobase+service-provider@0.0.2-beta.2/node_modules/@nocobase/service-provider/dist/registry.js
var ServiceProviderRegistry = class {
  constructor() {
    __publicField(this, "providers", []);
    __publicField(this, "phase", "new");
    __publicField(this, "shutdownPromise");
  }
  add(provider) {
    if (this.phase !== "new") {
      throw new Error("Providers can only be added before registration.");
    }
    if (this.providers.some(({ provider: item }) => item.name === provider.name)) {
      throw new Error(`Service provider "${provider.name}" is already registered.`);
    }
    this.providers.push({ provider, state: "new" });
  }
  registerAll() {
    this.assertPhase("new");
    for (const entry of this.providers) {
      entry.state = "registering";
      try {
        entry.provider.register();
        entry.state = "registered";
      } catch (error) {
        entry.state = "failed";
        this.phase = "failed";
        throw error;
      }
    }
    this.phase = "registered";
  }
  async bootAll() {
    this.assertPhase("registered");
    await this.runPhase("booting", "booted", (provider) => provider.boot());
    this.phase = "booted";
  }
  async startAll() {
    this.assertPhase("booted");
    await this.runPhase("starting", "started", (provider) => provider.start());
    this.phase = "started";
  }
  async readyAll() {
    this.assertPhase("started");
    await this.runPhase("readying", "ready", (provider) => provider.ready());
    this.phase = "ready";
  }
  shutdown() {
    this.shutdownPromise ?? (this.shutdownPromise = this.shutdownAll());
    return this.shutdownPromise;
  }
  async runPhase(runningState, completedState, run) {
    for (const entry of this.providers) {
      if (entry.state === "shutdown") {
        continue;
      }
      entry.state = runningState;
      try {
        await run(entry.provider);
        entry.state = completedState;
      } catch (error) {
        entry.state = "failed";
        this.phase = "failed";
        await this.shutdownAfterFailure(error);
        throw error;
      }
    }
  }
  async shutdownAfterFailure(startupError) {
    try {
      await this.shutdown();
    } catch (shutdownError) {
      throw new AggregateError([startupError, shutdownError], "Provider startup and shutdown both failed.", { cause: shutdownError });
    }
  }
  async shutdownAll() {
    const errors = [];
    this.phase = "shutting-down";
    for (const entry of [...this.providers].reverse()) {
      if (entry.state === "new" || entry.state === "shutdown") {
        continue;
      }
      entry.state = "shutting-down";
      try {
        await entry.provider.shutdown();
        entry.state = "shutdown";
      } catch (error) {
        entry.state = "failed";
        errors.push(error);
      }
    }
    this.phase = "shutdown";
    if (errors.length === 1) {
      throw errors[0];
    }
    if (errors.length > 1) {
      throw new AggregateError(errors, "Failed to shut down service providers.");
    }
  }
  assertPhase(expected) {
    if (this.phase !== expected) {
      throw new Error(`Cannot run provider phase from state "${this.phase}"; expected "${expected}".`);
    }
  }
};

// node_modules/.pnpm/@nocobase+service-provider@0.0.2-beta.2/node_modules/@nocobase/service-provider/dist/token.js
var serviceTokenType = Symbol("service-token-type");
function createServiceToken(name) {
  if (!name.trim()) {
    throw new Error("Service token name must not be empty.");
  }
  return Object.freeze({ name });
}

export {
  ServiceContainer,
  ServiceProvider,
  ServiceProviderRegistry,
  createServiceToken
};
//# sourceMappingURL=chunk-2TJ5XQQR.js.map
