import {
  components_en_US_default,
  settings_en_US_default
} from "./chunk-UMGVUJQZ.js";
import "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/locales/en-US.js
var enUS = {
  audit: {
    operations: {
      createPermissionSet: "Create a permission set",
      assignPermissionSet: "Assign a permission set",
      unassignPermissionSet: "Remove a permission set assignment",
      updatePermissionSet: "Edit a permission set",
      deletePermissionSet: "Delete a permission set"
    }
  },
  // Workspace sections this plugin registers through `authz.ui`.
  sections: {
    pages: "Page access",
    page: "Pages",
    business: "Business operations",
    administration: "System and tools",
    other: "Other"
  },
  options: {
    defaultAndSharing: "Use default data scope",
    actions: {
      assign: "Manage assignments",
      configure: "Configure",
      read: "Read",
      create: "Create",
      update: "Update",
      delete: "Delete",
      access: "Access"
    },
    settingsModules: { authorization: "Authorization" },
    pages: {
      all: "All pages",
      allDescription: "Allow access to every page, including pages added later."
    },
    settings: {
      "permission-sets": "Permission Sets",
      "authentication-settings": "Authentication"
    },
    subjectTypes: {
      authenticated: "All signed-in users",
      authenticatedDescription: "Applies to every user with a valid signed-in session.",
      user: "Users"
    },
    recordAccessPolicies: {
      allRecords: "All Records",
      recordsIOwn: "Records I Own",
      recordsICreated: "Records I Created",
      customFilter: "Custom Filter",
      customFilterHint: "Select records with a custom filter condition."
    }
  }
};
var en_US_default = enUS;

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/locales/en-US.js
var messages = {
  settings: settings_en_US_default,
  permissionSets: {
    builtIn: { root: "System administrator", member: "Member" }
  }
};
var enUS2 = {
  ...components_en_US_default,
  ...messages,
  ...en_US_default
};
var en_US_default2 = enUS2;
export {
  en_US_default2 as default
};
//# sourceMappingURL=en-US-VCHOOQUX.js.map
