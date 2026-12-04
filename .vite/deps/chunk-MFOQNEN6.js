// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/shared/access.js
var ACCESS_NAMESPACE = "@nocobase/app-plugin-agents";
function accessText(key) {
  return { key: `access.${key}`, ns: ACCESS_NAMESPACE };
}
var BUSINESS_ACTIONS = {
  "agents.agents": ["edit"]
};
var BUSINESS_KEYS = Object.entries(BUSINESS_ACTIONS).flatMap(([business, actions]) => actions.map((action) => ({
  business,
  action,
  key: `${business}/${action}`
})));
var HUMAN_ONLY_SETTINGS = {
  "agents.services": { manage: accessText("humanOnly.servicesManage") }
};
var setting = (id, action) => ({
  kind: "settings",
  id,
  action
});
var KEY_SCOPE_GROUPS = [
  {
    id: "agents.agents",
    category: "business",
    title: accessText("keyScopes.agents.title"),
    description: accessText("keyScopes.agents.description"),
    levels: {
      read: [
        setting("agents.agents", "read"),
        setting("agents.skills", "read")
      ],
      write: [
        setting("agents.agents", "manage"),
        setting("agents.skills", "manage"),
        { kind: "business", id: "agents.agents", action: "edit" }
      ]
    }
  },
  {
    id: "agents.prices",
    category: "administration",
    title: accessText("keyScopes.prices.title"),
    description: accessText("keyScopes.prices.description"),
    levels: {
      read: [setting("agents.prices", "read")],
      write: [setting("agents.prices", "manage")]
    }
  },
  {
    id: "agents.runners",
    category: "administration",
    title: accessText("keyScopes.runners.title"),
    description: accessText("keyScopes.runners.description"),
    levels: {
      read: [setting("agents.runners", "read")],
      write: [setting("agents.runners", "manage")]
    }
  },
  {
    // Reading only: managing sets provider keys, which a person does (the application lists `agents.services/manage`
    // among what no key holds).
    id: "agents.services",
    category: "administration",
    title: accessText("keyScopes.services.title"),
    description: accessText("keyScopes.services.description"),
    levels: { read: [setting("agents.services", "read")] }
  }
];

export {
  ACCESS_NAMESPACE
};
//# sourceMappingURL=chunk-MFOQNEN6.js.map
