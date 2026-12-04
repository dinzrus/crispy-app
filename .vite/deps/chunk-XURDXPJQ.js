import {
  createServiceToken
} from "./chunk-2TJ5XQQR.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/extensions.js
var import_react = __toESM(require_react(), 1);
var MailExtensions = class {
  constructor() {
    /** Titles, icons and optional connection forms of Provider types, by the server's Provider `type`. */
    __publicField(this, "providerTypes", new MailExtensionRegistry("Mail Provider type", (entry) => entry.type));
    __publicField(this, "slots", Object.freeze({
      messageAside: new MailExtensionRegistry("Mail message aside", (entry) => entry.name),
      composeToolbar: new MailExtensionRegistry("Mail compose toolbar item", (entry) => entry.name),
      workspaceActions: new MailExtensionRegistry("Mail workspace action", (entry) => entry.name)
    }));
    /** Values for `{{key}}` placeholders when a template is applied; a `templateVariables` prop of the same key wins. */
    __publicField(this, "templateVariables", new MailExtensionRegistry("Mail template variable", (entry) => entry.key));
    __publicField(this, "composer", Object.freeze({ onComplete: new MailCompletionHandlers() }));
  }
};
var MailExtensionRegistry = class {
  constructor(kind, keyOf) {
    __publicField(this, "kind");
    __publicField(this, "keyOf");
    __publicField(this, "entries", /* @__PURE__ */ new Map());
    this.kind = kind;
    this.keyOf = keyOf;
  }
  /** Registers an entry and returns a function that removes it. */
  add(entry) {
    const key = this.keyOf(entry);
    if (!key)
      throw new TypeError(`A ${this.kind} needs a name.`);
    if (this.entries.has(key))
      throw new Error(`${this.kind} "${key}" is already registered.`);
    this.entries.set(key, Object.freeze({ ...entry }));
    return () => {
      this.entries.delete(key);
    };
  }
  get(key) {
    return this.entries.get(key);
  }
  list() {
    return [...this.entries.values()].sort((left, right) => (left.order ?? 0) - (right.order ?? 0));
  }
};
var MailCompletionHandlers = class {
  constructor() {
    __publicField(this, "handlers", /* @__PURE__ */ new Set());
  }
  /** Registers a handler and returns a function that removes it. */
  add(handler) {
    this.handlers.add(handler);
    return () => {
      this.handlers.delete(handler);
    };
  }
  list() {
    return [...this.handlers];
  }
};
var mailExtensionsToken = createServiceToken("@nocobase/app-plugin-mail/extensions");
var NO_EXTENSIONS = new MailExtensions();
function useMailExtensions() {
  const app = (0, import_react.useContext)(ClientApplicationContext);
  const services = app == null ? void 0 : app.services;
  return (services == null ? void 0 : services.has(mailExtensionsToken)) ? services.resolve(mailExtensionsToken) : NO_EXTENSIONS;
}
async function resolveMailTemplateVariables(extensions, context) {
  const values = {};
  for (const variable of extensions.templateVariables.list()) {
    try {
      values[variable.key] = await variable.resolve(context);
    } catch {
    }
  }
  return values;
}

export {
  MailExtensions,
  MailExtensionRegistry,
  MailCompletionHandlers,
  mailExtensionsToken,
  useMailExtensions,
  resolveMailTemplateVariables
};
//# sourceMappingURL=chunk-XURDXPJQ.js.map
