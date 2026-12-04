import {
  compareNavigationOrder,
  isPersonalSettingsRoute,
  isSystemSettingsRoute
} from "./chunk-MN5O5DO6.js";
import {
  __publicField
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/page-catalog.js
var defaultPermissionPageCatalog = (routes) => {
  const menu = (items) => items.filter((route) => route.navigation && !isSystemSettingsRoute(route) && !isPersonalSettingsRoute(route)).slice().sort(compareNavigationOrder).map((route) => ({ route, children: menu(route.children ?? []) }));
  const settings = routes.filter((route) => isSystemSettingsRoute(route) && route.kind === "category").slice().sort(compareNavigationOrder).map((route) => ({
    route,
    modules: (route.children ?? []).slice().sort(compareNavigationOrder).map((module) => ({ route: module }))
  })).filter((category) => category.modules.length > 0);
  return { routes, navigation: menu(routes), settings };
};

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/extensions.js
var AuthorizationTabRegistry = class {
  constructor(label) {
    __publicField(this, "label");
    __publicField(this, "tabs", /* @__PURE__ */ new Map());
    __publicField(this, "listeners", /* @__PURE__ */ new Set());
    __publicField(this, "snapshot", []);
    /** The tabs in display order; the same array until a tab is added or removed, for `useSyncExternalStore`. */
    __publicField(this, "list", () => this.snapshot);
    __publicField(this, "subscribe", (listener) => {
      this.listeners.add(listener);
      return () => this.listeners.delete(listener);
    });
    this.label = label;
  }
  add(tab) {
    if (this.tabs.has(tab.key))
      throw new Error(`The ${this.label} tab "${tab.key}" is added twice.`);
    this.tabs.set(tab.key, tab);
    this.changed();
    return () => {
      if (this.tabs.get(tab.key) !== tab)
        return;
      this.tabs.delete(tab.key);
      this.changed();
    };
  }
  changed() {
    this.snapshot = Object.freeze([...this.tabs.values()].sort((left, right) => (left.order ?? 0) - (right.order ?? 0)));
    for (const listener of this.listeners)
      listener();
  }
};
var AuthorizationSettings = class {
  constructor(options = {}) {
    __publicField(this, "pageTabs", new AuthorizationTabRegistry("page"));
    __publicField(this, "ruleTabs", new AuthorizationTabRegistry("data rule"));
    __publicField(this, "roleTabs", new AuthorizationTabRegistry("role"));
    /** Kinds of subject Permission check offers besides members, such as API keys. */
    __publicField(this, "checkSubjects", new AuthorizationTabRegistry("permission check subject"));
    __publicField(this, "pageCatalog");
    __publicField(this, "workspace");
    __publicField(this, "pageTitles");
    this.pageCatalog = options.pageCatalog ?? defaultPermissionPageCatalog;
    this.workspace = options.workspace ?? { business: [] };
    this.pageTitles = options.pageTitles ?? {};
  }
};

export {
  AuthorizationSettings
};
//# sourceMappingURL=chunk-FDUMYB4X.js.map
