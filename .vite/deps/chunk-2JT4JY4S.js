// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/shared/access.js
var MAIL_RESOURCE_TYPE = "mail";
function requirement(type, id, action) {
  return Object.freeze({
    resource: Object.freeze({ type, id }),
    action
  });
}
var MAIL_WORKSPACE_PAGE = "mail.workspace";
var MAIL_TEAM_RESOURCE = "mail.management";
var MAIL_SETTINGS_ITEM = "mail.admin";
var MAIL_ACCESS = Object.freeze({
  workspace: requirement("page", MAIL_WORKSPACE_PAGE, "access"),
  teamView: requirement(MAIL_RESOURCE_TYPE, MAIL_TEAM_RESOURCE, "view"),
  teamProcess: requirement(MAIL_RESOURCE_TYPE, MAIL_TEAM_RESOURCE, "process"),
  settingsRead: requirement("settings", MAIL_SETTINGS_ITEM, "read"),
  settingsManage: requirement("settings", MAIL_SETTINGS_ITEM, "manage")
});

export {
  MAIL_ACCESS
};
//# sourceMappingURL=chunk-2JT4JY4S.js.map
