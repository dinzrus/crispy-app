import {
  PAGE_UI_CONTEXT_LIMITS,
  clonePageUIContext
} from "./chunk-AR7TKKFO.js";
import {
  createUuid
} from "./chunk-6C2YBHAY.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  ClientApplicationContext
} from "./chunk-MN5O5DO6.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __publicField,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/page-draft.js
var import_react = __toESM(require_react(), 1);
var PageDraftStore = class {
  constructor() {
    __publicField(this, "readers", {});
    __publicField(this, "pending", null);
  }
  register(key, reader) {
    this.readers[key] = reader;
    return () => {
      if (this.readers[key] === reader)
        delete this.readers[key];
    };
  }
  save(draft) {
    const key = createUuid();
    this.pending = { key, draft };
    return key;
  }
  release(key) {
    var _a;
    if (((_a = this.pending) == null ? void 0 : _a.key) === key)
      this.pending = null;
  }
};
var PageDraftStoreContext = (0, import_react.createContext)(null);
var RestoredPageDraftContext = (0, import_react.createContext)(null);
var CapturingPageDraftContext = (0, import_react.createContext)(null);

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/shell/options.js
var import_react2 = __toESM(require_react(), 1);
var DEFAULT_PANEL_WIDTH = 420;
function resolveAgentsOptions(options = {}) {
  const chatPath = `/${(options.chatPath ?? "/chat").replace(/^\/+|\/+$/gu, "")}`;
  if (chatPath === "/")
    throw new Error('agents({ chatPath }) must name a path, such as "/chat".');
  const panel = options.panel;
  return {
    headerAction: options.headerAction !== false,
    panel: panel === false ? false : {
      width: (panel == null ? void 0 : panel.width) ?? DEFAULT_PANEL_WIDTH,
      defaultOpen: (panel == null ? void 0 : panel.defaultOpen) ?? false
    },
    chatPath
  };
}
var AgentsOptionsContext = (0, import_react2.createContext)(resolveAgentsOptions());

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/form-registry.js
var AIFormRegistryError = class extends Error {
  constructor(code, message) {
    super(message);
    __publicField(this, "code");
    this.name = "AIFormRegistryError";
    this.code = code;
  }
};
var FORBIDDEN_KEYS = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]);
var FIELDS_MAX = 100;
var ID_LENGTH_MAX = 500;
function fail(code, message) {
  throw new AIFormRegistryError(code, message);
}
function identifier(value, label) {
  if (!value.trim() || value.length > ID_LENGTH_MAX)
    fail("invalid-registration", `${label} must be a nonempty, bounded string.`);
}
function flatName(name) {
  if (!name || name.length > PAGE_UI_CONTEXT_LIMITS.key || /[.[\]\\/]/u.test(name) || FORBIDDEN_KEYS.has(name))
    fail("invalid-field", "Fields must use safe, declared flat names.");
}
function cloneJson(value) {
  let nodes = 0;
  const ancestors = /* @__PURE__ */ new Set();
  function visit(item, depth) {
    if (++nodes > PAGE_UI_CONTEXT_LIMITS.nodes || depth > PAGE_UI_CONTEXT_LIMITS.depth)
      return fail("invalid-json", "Form JSON exceeds the structural budget.");
    if (typeof item === "string" && item.length > PAGE_UI_CONTEXT_LIMITS.string)
      return fail("invalid-json", "Form JSON string exceeds the string budget.");
    if (item === null || typeof item === "string" || typeof item === "boolean")
      return item;
    if (typeof item === "number" && Number.isFinite(item))
      return item;
    if (typeof item !== "object" || ancestors.has(item))
      return fail("invalid-json", "Form data must be lossless, acyclic JSON.");
    const array = Array.isArray(item);
    const prototype = Object.getPrototypeOf(item);
    if (array ? prototype !== Array.prototype : prototype !== Object.prototype && prototype !== null)
      return fail("invalid-json", "Form data must contain only plain objects.");
    ancestors.add(item);
    const result2 = array ? [] : {};
    const keys = Reflect.ownKeys(item);
    if (array && keys.length !== item.length + 1)
      return fail("invalid-json", "Sparse or extended arrays are not JSON data.");
    for (const key of keys) {
      if (array && key === "length")
        continue;
      if (typeof key !== "string" || key.length > PAGE_UI_CONTEXT_LIMITS.key || FORBIDDEN_KEYS.has(key) || array && (!/^(0|[1-9][0-9]*)$/u.test(key) || Number(key) >= item.length))
        return fail("invalid-json", "Form JSON contains an unsafe property.");
      const descriptor = Object.getOwnPropertyDescriptor(item, key);
      if (!(descriptor == null ? void 0 : descriptor.enumerable) || !("value" in descriptor))
        return fail("invalid-json", "Form JSON cannot contain accessors or hidden properties.");
      const cloned2 = visit(descriptor.value, depth + 1);
      Object.defineProperty(result2, key, {
        value: cloned2,
        writable: true,
        enumerable: true,
        configurable: true
      });
    }
    ancestors.delete(item);
    return result2;
  }
  const cloned = visit(value, 0);
  if (new TextEncoder().encode(JSON.stringify(cloned)).length > PAGE_UI_CONTEXT_LIMITS.bytes)
    fail("invalid-json", "Form JSON exceeds the byte budget.");
  return cloned;
}
function objectJson(value) {
  const cloned = cloneJson(value);
  if (cloned === null || typeof cloned !== "object" || Array.isArray(cloned))
    return fail("invalid-values", "Expected a flat form values object.");
  return cloned;
}
function serializeFields(fields) {
  return fields.map((field) => ({
    name: field.name,
    type: field.type,
    editable: field.editable,
    ...field.title === void 0 ? {} : { title: field.title },
    ...field.enum === void 0 ? {} : { enum: field.enum.map(cloneJson) }
  }));
}
function validateFields(fields) {
  if (fields.length > FIELDS_MAX)
    fail("invalid-field", "Too many declared form fields.");
  const names = /* @__PURE__ */ new Set();
  const cloned = fields.map((field) => {
    flatName(field.name);
    if (names.has(field.name))
      fail("invalid-field", "Duplicate form field name.");
    names.add(field.name);
    if (!["string", "number", "boolean", "json"].includes(field.type))
      fail("invalid-field", "Unknown form field type.");
    if (typeof field.editable !== "boolean")
      fail("invalid-field", "Each field must declare its edit capability.");
    return {
      name: field.name,
      type: field.type,
      editable: field.editable,
      ...field.title === void 0 ? {} : { title: field.title },
      ...field.enum === void 0 ? {} : { enum: field.enum.map(cloneJson) }
    };
  });
  cloneJson(serializeFields(cloned));
  return cloned;
}
function jsonKey(value) {
  if (value === null || typeof value !== "object")
    return JSON.stringify(value);
  if (Array.isArray(value))
    return `[${value.map(jsonKey).join(",")}]`;
  return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${jsonKey(value[key])}`).join(",")}}`;
}
function checkValues(values, fields, edit) {
  for (const [name, value] of Object.entries(values)) {
    flatName(name);
    const field = fields.find((candidate) => candidate.name === name);
    if (!field)
      fail("undeclared-field", `Field "${name}" was not declared.`);
    if (edit && !field.editable)
      fail("readonly-field", `Field "${name}" is read-only.`);
    if (field.type !== "json" && typeof value !== field.type)
      fail("invalid-value", `Field "${name}" has the wrong type.`);
    if (field.enum && !field.enum.some((option) => jsonKey(option) === jsonKey(value)))
      fail("invalid-value", `Field "${name}" is not an allowed option.`);
  }
}
function revisionOf(entry) {
  const revision = entry.registration.getRevision();
  identifier(revision, "Draft revision");
  return `${entry.writeEpoch}:${revision}`;
}
function errorMessage(error) {
  return error instanceof Error ? error.message : "The form adapter failed.";
}
function result(status, code, message) {
  return { status, code, message };
}
var AIFormRegistry = class {
  constructor() {
    __publicField(this, "entries", /* @__PURE__ */ new Map());
    __publicField(this, "operations", /* @__PURE__ */ new Map());
  }
  register(registration) {
    identifier(registration.id, "Form id");
    if (registration.id.length > PAGE_UI_CONTEXT_LIMITS.id)
      fail("invalid-registration", "Form id exceeds the UI context id budget.");
    identifier(registration.identity, "Form identity");
    identifier(registration.title, "Form title");
    if (this.entries.has(registration.id))
      fail("duplicate-form", `Form "${registration.id}" is already mounted.`);
    const id = registration.id;
    const identity = registration.identity;
    const fields = validateFields(registration.fields);
    const entry = {
      registration: { ...registration, fields },
      fields,
      fieldKey: JSON.stringify(serializeFields(fields)),
      instance: createUuid(),
      controllers: /* @__PURE__ */ new Set(),
      writing: false,
      writeEpoch: 0
    };
    revisionOf(entry);
    this.entries.set(id, entry);
    return {
      instance: entry.instance,
      update: (next) => {
        if (this.entries.get(id) !== entry)
          return;
        if (next.id !== id || next.identity !== identity)
          fail("identity-changed", "Changing form identity requires a new registration.");
        identifier(next.title, "Form title");
        const nextFields = validateFields(next.fields);
        const key = JSON.stringify(serializeFields(nextFields));
        if (key !== entry.fieldKey) {
          entry.writeEpoch += 1;
          for (const controller of entry.controllers)
            controller.abort();
        }
        entry.registration = { ...next, fields: nextFields };
        entry.fields = nextFields;
        entry.fieldKey = key;
      },
      unregister: () => {
        if (this.entries.get(id) !== entry)
          return;
        this.entries.delete(id);
        for (const controller of entry.controllers)
          controller.abort();
      }
    };
  }
  /** Read-only capabilities, never live setter handles. */
  list() {
    return [...this.entries.values()].map((entry) => this.describe(entry));
  }
  locate(id) {
    const entry = this.entries.get(id);
    return entry ? this.describe(entry) : void 0;
  }
  /** Call at send time, only for an explicitly selected context source. */
  async snapshot(id) {
    const entry = this.entries.get(id);
    if (!entry)
      return fail("missing-form", "The form is no longer mounted.");
    if (entry.writing)
      return fail("form-busy", "A draft update is in progress.");
    const revision = revisionOf(entry);
    const fieldKey = entry.fieldKey;
    const title = entry.registration.title;
    const controller = new AbortController();
    entry.controllers.add(controller);
    const isCurrent = () => !controller.signal.aborted && this.current(entry, revision, fieldKey) && !entry.writing;
    try {
      const values = objectJson(await entry.registration.getValues({
        signal: controller.signal,
        isCurrent
      }));
      if (!isCurrent())
        return fail("stale-form", "The form changed while reading its draft.");
      checkValues(values, entry.fields, false);
      const snapshot = {
        kind: "form",
        id,
        title,
        identity: entry.registration.identity,
        instance: entry.instance,
        revision,
        fields: serializeFields(entry.fields),
        values
      };
      clonePageUIContext({ version: 1, items: [snapshot] });
      return snapshot;
    } finally {
      entry.controllers.delete(controller);
    }
  }
  /** No implicit source lookup. Missing originating-message context must disable the card action. */
  apply(request) {
    let source;
    let values;
    let fingerprint;
    try {
      identifier(request.operationId, "Operation id");
      source = objectJson(request.source);
      values = objectJson(request.values);
      fingerprint = jsonKey({ source, values });
    } catch (error) {
      return Promise.resolve(result("rejected", error instanceof AIFormRegistryError ? error.code : "invalid-request", errorMessage(error)));
    }
    const previous = this.operations.get(request.operationId);
    if (previous) {
      return previous.fingerprint === fingerprint ? previous.promise : Promise.resolve(result("rejected", "operation-conflict", "This operation id was already used with a different proposal."));
    }
    const signal = request.signal;
    const promise = Promise.resolve().then(() => this.execute(source, values, signal));
    this.operations.set(request.operationId, { fingerprint, promise });
    return promise;
  }
  describe(entry) {
    return {
      id: entry.registration.id,
      title: entry.registration.title,
      identity: entry.registration.identity,
      instance: entry.instance,
      fields: validateFields(entry.fields)
    };
  }
  current(entry, revision, fieldKey) {
    return this.entries.get(entry.registration.id) === entry && entry.fieldKey === fieldKey && revisionOf(entry) === revision;
  }
  async execute(source, values, signal) {
    var _a, _b;
    let entry;
    let controller;
    let beganWrite = false;
    const abort = () => controller == null ? void 0 : controller.abort();
    try {
      if (signal == null ? void 0 : signal.aborted)
        return result("cancelled", "cancelled", "The draft update was cancelled.");
      if (source.kind !== "form" || typeof source.id !== "string")
        return result("rejected", "missing-source", "A selected form snapshot from the originating message is required.");
      entry = this.entries.get(source.id);
      if (!entry)
        return result("rejected", "missing-form", "The form is no longer mounted.");
      if (source.instance !== entry.instance || source.identity !== entry.registration.identity)
        return result("rejected", "stale-form", "This proposal belongs to a different form instance or identity.");
      const revision = revisionOf(entry);
      const fieldKey = entry.fieldKey;
      if (source.revision !== revision || JSON.stringify(source.fields) !== fieldKey)
        return result("rejected", "revision-conflict", "The draft or its capabilities changed. Generate a new proposal.");
      const sourceValues = objectJson(source.values);
      checkValues(sourceValues, entry.fields, false);
      checkValues(values, entry.fields, true);
      if (!Object.keys(values).length)
        return result("rejected", "empty-patch", "The proposal contains no editable values.");
      if (entry.writing)
        return result("rejected", "form-busy", "Another draft update is in progress.");
      entry.writing = true;
      controller = new AbortController();
      entry.controllers.add(controller);
      signal == null ? void 0 : signal.addEventListener("abort", abort, { once: true });
      const target = entry;
      const activeController = controller;
      const isCurrent = () => !activeController.signal.aborted && this.current(target, revision, fieldKey);
      const context = {
        signal: controller.signal,
        isCurrent
      };
      const invalid = await ((_b = (_a = entry.registration).validate) == null ? void 0 : _b.call(_a, objectJson(values), context));
      if (signal == null ? void 0 : signal.aborted)
        return result("cancelled", "cancelled", "The draft update was cancelled.");
      if (!isCurrent())
        return result("rejected", "stale-form", "The form changed during validation.");
      if (invalid !== void 0)
        return result("rejected", "validation-failed", invalid);
      beganWrite = true;
      const outcome = await entry.registration.setValues(objectJson(values), context);
      if ((outcome == null ? void 0 : outcome.status) === "partial")
        return result("partial", "partial-update", outcome.message ?? "The adapter reported a partial draft update. Review the draft.");
      if (controller.signal.aborted || this.entries.get(source.id) !== entry)
        return result("failed", "stale-after-write", "The target changed or the update was cancelled while the adapter was running. Its outcome is not confirmed.");
      return result("applied", "applied", (outcome == null ? void 0 : outcome.message) ?? "Applied to the browser draft only; nothing was saved.");
    } catch (error) {
      return result(beganWrite ? "failed" : "rejected", error instanceof AIFormRegistryError ? error.code : beganWrite ? "adapter-failed" : "validation-failed", errorMessage(error));
    } finally {
      signal == null ? void 0 : signal.removeEventListener("abort", abort);
      if (entry && controller) {
        if (beganWrite)
          entry.writeEpoch += 1;
        entry.controllers.delete(controller);
        entry.writing = false;
      }
    }
  }
};

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/ai-form.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react3 = __toESM(require_react(), 1);
var RegistryContext = (0, import_react3.createContext)(null);
function AIFormRegistryProvider({ children, registry }) {
  const [ownedRegistry] = (0, import_react3.useState)(() => new AIFormRegistry());
  return (0, import_jsx_runtime.jsx)(RegistryContext.Provider, { value: registry ?? ownedRegistry, children });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/chat-pages.js
var import_react4 = __toESM(require_react(), 1);
function useChatPages(chatPath) {
  const app = (0, import_react4.useContext)(ClientApplicationContext);
  const routes = app == null ? void 0 : app.runtime.routes;
  return (0, import_react4.useMemo)(() => {
    if (!routes)
      return { list: true, detail: true };
    let list = false;
    let detail = false;
    const visit = (route) => {
      var _a;
      if (route.componentLoader) {
        if (route.path === chatPath)
          list = true;
        else if (/^\/:[^/]+$/u.test(route.path.slice(chatPath.length)) && route.path.startsWith(`${chatPath}/`))
          detail = true;
      }
      (_a = route.children) == null ? void 0 : _a.forEach(visit);
    };
    routes.forEach(visit);
    return { list, detail };
  }, [routes, chatPath]);
}

export {
  PageDraftStore,
  PageDraftStoreContext,
  RestoredPageDraftContext,
  CapturingPageDraftContext,
  AIFormRegistryProvider,
  useChatPages,
  resolveAgentsOptions,
  AgentsOptionsContext
};
//# sourceMappingURL=chunk-OYCTS65F.js.map
