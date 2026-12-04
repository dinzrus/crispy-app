import {
  createServiceToken
} from "./chunk-2TJ5XQQR.js";

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/tokens.js
var authorizationClientToken = createServiceToken("@nocobase/app-plugin-authorization/client");
var authorizationSettingsToken = createServiceToken("@nocobase/app-plugin-authorization/client/settings");

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/page-permissions.js
function pagePermissionTitle(route, titles) {
  var _a, _b;
  const key = (route.source === "application" && Object.hasOwn(titles, route.name) ? titles[route.name] : void 0) ?? ((_a = route.navigation) == null ? void 0 : _a.title) ?? ((_b = route.breadcrumb) == null ? void 0 : _b.title);
  return (key == null ? void 0 : key.trim()) ? { key, ns: route.packageName } : void 0;
}
function configurationResources(catalog) {
  const resources = /* @__PURE__ */ new Set();
  const visit = (items, inSettings = false) => {
    for (const route of items) {
      const settings = inSettings || route.source === "application" && ["settings", "systemManagement"].includes(route.name);
      if (settings && route.componentLoader && typeof route.authz === "object") {
        resources.add(JSON.stringify([route.authz.resource.type, route.authz.resource.id]));
      }
      visit(route.children ?? [], settings);
    }
  };
  visit(catalog.routes);
  for (const category of catalog.settings) {
    for (const module of category.modules)
      visit([module.route], true);
  }
  return resources;
}

export {
  authorizationClientToken,
  authorizationSettingsToken,
  pagePermissionTitle,
  configurationResources
};
//# sourceMappingURL=chunk-YID3WGYT.js.map
