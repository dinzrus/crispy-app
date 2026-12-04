import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __privateAdd,
  __privateGet,
  __privateMethod,
  __privateSet,
  __publicField,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/ui-registry.js
var import_react = __toESM(require_react(), 1);
var _entries, _listeners, _version, _Store_instances, changed_fn;
var Store = class {
  constructor() {
    __privateAdd(this, _Store_instances);
    __privateAdd(this, _entries, /* @__PURE__ */ new Map());
    __privateAdd(this, _listeners, /* @__PURE__ */ new Set());
    __privateAdd(this, _version, 0);
    __publicField(this, "subscribe", (listener) => {
      __privateGet(this, _listeners).add(listener);
      return () => __privateGet(this, _listeners).delete(listener);
    });
    __publicField(this, "version", () => __privateGet(this, _version));
  }
  set(key, value) {
    __privateGet(this, _entries).set(key, value);
    __privateMethod(this, _Store_instances, changed_fn).call(this);
    return () => {
      if (__privateGet(this, _entries).get(key) !== value)
        return;
      __privateGet(this, _entries).delete(key);
      __privateMethod(this, _Store_instances, changed_fn).call(this);
    };
  }
  get(key) {
    return __privateGet(this, _entries).get(key);
  }
  has(key) {
    return __privateGet(this, _entries).has(key);
  }
  values() {
    return [...__privateGet(this, _entries).values()];
  }
};
_entries = new WeakMap();
_listeners = new WeakMap();
_version = new WeakMap();
_Store_instances = new WeakSet();
changed_fn = function() {
  __privateSet(this, _version, __privateGet(this, _version) + 1);
  for (const listener of __privateGet(this, _listeners))
    listener();
};
function nonEmpty(what, value) {
  if (typeof value !== "string" || !value.trim())
    throw new Error(`${what} must be a non-empty string.`);
  return value.trim();
}
function component(what, value) {
  const exotic = typeof value === "object" && value !== null && "$$typeof" in value;
  if (typeof value !== "function" && !exotic)
    throw new Error(`${what} must be a React component.`);
}
var toolRendererStore = new Store();
var toolRenderers = {
  add({ name, component: renderer }) {
    const key = nonEmpty("A tool renderer name", name);
    component(`Tool renderer "${key}"`, renderer);
    return toolRendererStore.set(key, renderer);
  }
};
function useRegisteredToolRenderer(toolName) {
  (0, import_react.useSyncExternalStore)(toolRendererStore.subscribe, toolRendererStore.version, toolRendererStore.version);
  return toolRendererStore.get(toolName);
}
var AGENT_SLOT_NAMES = [
  "composerActions",
  "messageActions",
  "emptyState"
];
var slotStores = {
  composerActions: new Store(),
  messageActions: new Store(),
  emptyState: new Store()
};
var slotSequence = 0;
function slot(name) {
  return {
    add(registration) {
      const key = nonEmpty(`A ${name} slot key`, registration.key);
      component(`Slot "${name}" component "${key}"`, registration.component);
      if (registration.order !== void 0 && !Number.isFinite(registration.order))
        throw new Error(`Slot "${name}" order of "${key}" must be finite.`);
      slotSequence += 1;
      return slotStores[name].set(key, {
        ...registration,
        key,
        sequence: slotSequence
      });
    }
  };
}
var slots = {
  composerActions: slot("composerActions"),
  messageActions: slot("messageActions"),
  emptyState: slot("emptyState")
};
function useAgentSlot(name) {
  const store = slotStores[name];
  (0, import_react.useSyncExternalStore)(store.subscribe, store.version, store.version);
  return store.values().slice().sort((left, right) => (left.order ?? 0) - (right.order ?? 0) || left.sequence - right.sequence).map((entry) => ({
    key: entry.key,
    component: entry.component
  }));
}
var AGENT_COMPONENT_NAMES = [
  "MessageItem",
  "Composer",
  "ConversationListItem",
  "PanelHeader",
  "ToolCard",
  "ConfirmationCard"
];
var componentStore = new Store();
var components = {
  replace(name, Component) {
    if (!AGENT_COMPONENT_NAMES.includes(name))
      throw new Error(`"${String(name)}" is not a replaceable agents component (${AGENT_COMPONENT_NAMES.join(", ")}).`);
    component(`The replacement of "${name}"`, Component);
    return componentStore.set(name, Component);
  }
};
function useAgentComponentReplacement(name) {
  (0, import_react.useSyncExternalStore)(componentStore.subscribe, componentStore.version, componentStore.version);
  return componentStore.get(name) ?? null;
}
var sectionStore = new Store();
var sectionSequence = 0;
var preferenceSections = {
  add(registration) {
    const key = nonEmpty("A preference section key", registration.key);
    component(`Preference section "${key}"`, registration.component);
    sectionSequence += 1;
    return sectionStore.set(key, {
      ...registration,
      key,
      sequence: sectionSequence
    });
  }
};
function usePreferenceSections() {
  (0, import_react.useSyncExternalStore)(sectionStore.subscribe, sectionStore.version, sectionStore.version);
  return sectionStore.values().slice().sort((left, right) => (left.order ?? 1e3) - (right.order ?? 1e3) || left.sequence - right.sequence);
}
var agentsUi = Object.freeze({
  toolRenderers,
  slots,
  components,
  preferenceSections
});

export {
  useRegisteredToolRenderer,
  AGENT_SLOT_NAMES,
  useAgentSlot,
  AGENT_COMPONENT_NAMES,
  useAgentComponentReplacement,
  usePreferenceSections,
  agentsUi
};
//# sourceMappingURL=chunk-ILRJQLHX.js.map
