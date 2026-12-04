import {
  collectionTitles,
  permissionScopeTitle
} from "./chunk-AASDBMAI.js";

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/default-access-model.js
var resourceKey = (resource) => JSON.stringify([resource.type, resource.id]);
var actionKey = (entry) => JSON.stringify([entry.action, entry.scopeKey ?? null]);
function ruleResources(catalog, selection) {
  const resources = catalog.sections.flatMap((section) => section.subsections.flatMap((sub) => sub.resources)).filter((resource) => Object.values(resource.dataScopes ?? {}).some((scopes) => scopes.length));
  const titles = collectionTitles(catalog);
  const seen = /* @__PURE__ */ new Set();
  return [
    ...resources,
    ...catalog.collections.map((collection) => ({
      type: "database.collection",
      id: collection.name,
      title: permissionScopeTitle({ type: "database.collection", id: collection.name }, { collection: collection.name, title: collection.name }, selection, void 0, titles),
      actions: ["read", "update", "delete"].map((name) => ({
        name,
        title: {
          key: `options.actions.${name}`,
          ns: "@nocobase/app-plugin-authorization"
        }
      }))
    }))
  ].filter((resource) => {
    const key = resourceKey(resource);
    if (seen.has(key))
      return false;
    seen.add(key);
    return true;
  });
}
function newRuleResources(resources, selection, existing = []) {
  const used = new Set(existing.map((rule) => resourceKey(rule.resource)));
  return resources.filter((resource) => {
    var _a, _b;
    return !((_b = (_a = selection.excludedNewRuleResources) == null ? void 0 : _a[resource.type]) == null ? void 0 : _b.includes(resource.id)) && !used.has(resourceKey(resource));
  });
}
function ruleResourceLabels(resources, text, label) {
  const titles = resources.map((resource) => text(resource.title));
  return new Map(resources.map((resource, index) => {
    const title = titles[index];
    const shared = titles.filter((other) => other === title).length > 1;
    return [
      resourceKey(resource),
      shared ? label(title, resource.type === "database.collection" ? "table" : "business") : title
    ];
  }));
}
function ruleScopes(resource, catalog, selection) {
  if (!resource)
    return [];
  return resource.actions.flatMap((action) => {
    var _a, _b;
    return resource.type === "database.collection" ? [
      {
        id: actionKey({ action: action.name }),
        action: action.name,
        actionTitle: action.title,
        title: resource.title,
        collection: resource.id,
        fields: ((_a = catalog.collections.find((entry) => entry.name === resource.id)) == null ? void 0 : _a.fields) ?? [],
        recordAccess: catalog.recordAccess.filter((entry) => entry.collections.includes("*") || entry.collections.includes(resource.id)).map((entry) => entry.key)
      }
    ] : (((_b = resource.dataScopes) == null ? void 0 : _b[action.name]) ?? []).map((scope) => ({
      id: actionKey({ action: action.name, scopeKey: scope.key }),
      action: action.name,
      scopeKey: scope.key,
      actionTitle: action.title,
      title: permissionScopeTitle(resource, scope, selection, action.name, collectionTitles(catalog)),
      collection: scope.collection,
      fields: scope.fields,
      recordAccess: scope.recordAccess
    }));
  });
}
function replaceRuleScope(rule, scope, selection) {
  const existing = rule.actions.find((entry) => actionKey(entry) === scope.id);
  if (JSON.stringify(existing == null ? void 0 : existing.selection) === JSON.stringify(selection))
    return rule;
  const replacement = selection ? {
    action: scope.action,
    ...scope.scopeKey === void 0 ? {} : { scopeKey: scope.scopeKey },
    selection
  } : void 0;
  const actions = rule.actions.flatMap((entry) => actionKey(entry) === scope.id ? replacement ? [replacement] : [] : [entry]);
  if (!existing && replacement)
    actions.push(replacement);
  return { ...rule, actions };
}
function editableRule(rule, scopes, catalog) {
  return scopes.length > 0 && rule.actions.every((entry) => {
    const scope = scopes.find((scope2) => scope2.id === actionKey(entry));
    const selection = entry.selection;
    return scope !== void 0 && (selection.type !== "recordAccess" || scope.recordAccess.includes(selection.key) && catalog.recordAccess.some((preset) => preset.key === selection.key));
  });
}
var RESERVED_RULE_KEYS = [
  "options",
  "subjects",
  "records"
];
var slug = (text) => text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+/, "").slice(0, 48).replace(/-+$/, "");
function suggestRuleKey(title, resourceId, taken) {
  const base = slug(title) || slug(resourceId);
  if (!base)
    return "";
  const used = /* @__PURE__ */ new Set([...taken, ...RESERVED_RULE_KEYS]);
  let key = base;
  for (let n = 2; used.has(key); n += 1)
    key = `${base}-${n}`;
  return key;
}

export {
  resourceKey,
  actionKey,
  ruleResources,
  newRuleResources,
  ruleResourceLabels,
  ruleScopes,
  replaceRuleScope,
  editableRule,
  RESERVED_RULE_KEYS,
  suggestRuleKey
};
//# sourceMappingURL=chunk-XW36FZX7.js.map
