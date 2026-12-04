import {
  MailWorkspacePage,
  prepareMailReply
} from "./chunk-ZSWOAAOZ.js";
import {
  MAIL_ACCESS
} from "./chunk-2JT4JY4S.js";
import "./chunk-E33FSAZD.js";
import {
  MailAccountsPage
} from "./chunk-MB5TNORF.js";
import {
  DEFAULT_MAIL_LABEL_COLOR,
  MAIL_LABEL_COLORS,
  MAIL_REALTIME_TOPIC,
  MAIL_VIRTUAL_FOLDER_IDS,
  useMailUnreadCount
} from "./chunk-BWCAVYB5.js";
import {
  htmlToPlainText,
  plainTextToMailHtml,
  renderMailTemplate
} from "./chunk-4QQB3N3J.js";
import {
  MailCompletionHandlers,
  MailExtensionRegistry,
  MailExtensions,
  mailExtensionsToken,
  useMailExtensions
} from "./chunk-XURDXPJQ.js";
import "./chunk-ESPPE7FV.js";
import {
  MAIL_PLUGIN_NS,
  MailClient,
  mailClientToken,
  mailErrorMessage,
  useMailClient
} from "./chunk-V452PHRI.js";
import "./chunk-ZJPP2PE2.js";
import "./chunk-EPOBIX4Z.js";
import "./chunk-J3RXX2DV.js";
import "./chunk-EU4FQC6R.js";
import "./chunk-TZHG5GQ5.js";
import "./chunk-2JZKZ3K3.js";
import "./chunk-OBX4FE2X.js";
import "./chunk-2X2NIWCL.js";
import "./chunk-2BD7M7UY.js";
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-JPU6OTG4.js";
import "./chunk-77MR5EQN.js";
import "./chunk-2Y4YY6PP.js";
import "./chunk-NODYUJX3.js";
import "./chunk-3QVSVXQE.js";
import "./chunk-OF6TMT5X.js";
import "./chunk-ZVW3UY4E.js";
import "./chunk-4TROLXU5.js";
import "./chunk-6Q4QJ4QW.js";
import "./chunk-J5M4I3KQ.js";
import "./chunk-AA7ZCIPW.js";
import "./chunk-ZEFR6O4P.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-46SCIE4L.js";
import "./chunk-2JVJMQZO.js";
import "./chunk-3FPHE4II.js";
import "./chunk-5CJSOY3M.js";
import "./chunk-PYLN743F.js";
import "./chunk-EK4WHJ3E.js";
import "./chunk-65DZRW64.js";
import "./chunk-GAIP74ZH.js";
import "./chunk-K7EEFBYZ.js";
import "./chunk-EEA3677S.js";
import "./chunk-CVDRQ7NQ.js";
import "./chunk-TZX5Q67L.js";
import "./chunk-EYDVHQZ3.js";
import "./chunk-RKW2L25S.js";
import "./chunk-NLKZUZEC.js";
import "./chunk-OW2RBYZA.js";
import "./chunk-YKQCI5MW.js";
import "./chunk-Y4YCJFYT.js";
import "./chunk-TIW5G2LZ.js";
import "./chunk-3GCBF4TM.js";
import "./chunk-YNMB35EM.js";
import "./chunk-4UHXERBE.js";
import "./chunk-3F5WKFPA.js";
import "./chunk-W6Y7MVLX.js";
import "./chunk-2QL3ZOJ5.js";
import "./chunk-QSZXY45J.js";
import "./chunk-A24SJTFL.js";
import "./chunk-TTCQWARG.js";
import {
  Mail,
  UsersRound
} from "./chunk-LTCDQ2QN.js";
import {
  apiClientToken
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import "./chunk-62XVRVAV.js";
import "./chunk-WP7RFII5.js";
import {
  ServiceProvider
} from "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-YXE6DXVM.js";
import "./chunk-JDB2SGBJ.js";
import "./chunk-Y2MOJ5G5.js";
import "./chunk-PGNBNOZM.js";
import "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import {
  PERSONAL_SETTINGS_CATEGORIES,
  SYSTEM_SETTINGS_CATEGORIES,
  defineAppRoutes,
  defineClientPlugin,
  definePersonalSettingsRoutes,
  defineSystemSettingsRoutes
} from "./chunk-MN5O5DO6.js";
import "./chunk-CQFHAAHY.js";
import {
  __publicField
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/locales/index.js
var locales = {
  "en-US": () => import("./en-US-MTF7HZGR.js"),
  "zh-CN": () => import("./zh-CN-TGBNCTFU.js"),
  "zh-TW": () => import("./zh-TW-V2AMATLU.js"),
  "ja-JP": () => import("./ja-JP-7ZMOW3KN.js"),
  "es-ES": () => import("./es-ES-QGRV7VID.js"),
  "pt-BR": () => import("./pt-BR-ZB5Z5TMZ.js"),
  "fr-FR": () => import("./fr-FR-LZ2KB6BW.js"),
  "de-DE": () => import("./de-DE-T3WDC47D.js"),
  "vi-VN": () => import("./vi-VN-OWNFRYQJ.js"),
  "id-ID": () => import("./id-ID-ZDLJX33X.js")
};
var locales_default = locales;

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/hooks/use-mail-navigation-badge.js
function useMailNavigationBadge() {
  const { unreadCount } = useMailUnreadCount();
  return unreadCount ? { count: unreadCount } : void 0;
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/routes.js
function mailRoutes(options = {}, workspaceRoutes = true) {
  return [
    defineAppRoutes([
      {
        ...parentOf(options.mail),
        name: "mail",
        path: "/mail",
        auth: "required",
        authz: MAIL_ACCESS.workspace,
        ...navigationOf(options.mail, {
          title: "navigation.mail",
          icon: Mail,
          badge: useMailNavigationBadge
        }),
        breadcrumb: { title: "navigation.mail" },
        componentLoader: () => import("./mail-page-PX74VOEN.js")
      },
      {
        ...parentOf(options.mailTeam),
        name: "mailTeam",
        path: "/mail/team",
        auth: "required",
        authz: MAIL_ACCESS.teamView,
        ...navigationOf(options.mailTeam, {
          title: "navigation.mailTeam",
          icon: UsersRound
        }),
        breadcrumb: { title: "navigation.mailTeam" },
        componentLoader: () => import("./mail-team-page-XREY6MUD.js")
      }
    ], { disabled: !workspaceRoutes }),
    definePersonalSettingsRoutes([
      {
        parent: PERSONAL_SETTINGS_CATEGORIES.integrations,
        name: "mailAccounts",
        path: "/mail",
        navigation: {
          title: "navigation.mailAccounts",
          icon: Mail,
          order: 300,
          description: "navigation.mailAccountsDescription"
        },
        breadcrumb: { title: "navigation.mailAccounts" },
        componentLoader: () => import("./mail-accounts-settings-page-FXGZPYSO.js")
      }
    ]),
    defineSystemSettingsRoutes([
      {
        parent: SYSTEM_SETTINGS_CATEGORIES.messages,
        name: "mailSettings",
        path: "/mail",
        authz: MAIL_ACCESS.settingsRead,
        navigation: {
          title: "navigation.mailSettings",
          icon: Mail,
          description: "navigation.mailSettingsDescription"
        },
        breadcrumb: { title: "navigation.mailSettings" },
        componentLoader: () => import("./mail-settings-page-7WQVOOPE.js")
      }
    ])
  ];
}
function parentOf(option) {
  return option && option.parent ? { parent: option.parent } : {};
}
function navigationOf(option, navigation) {
  if (option === false)
    return {};
  return {
    navigation: (option == null ? void 0 : option.order) === void 0 ? navigation : { ...navigation, order: option.order }
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/service-provider.js
var MailClientServiceProvider = class extends ServiceProvider {
  constructor() {
    super(...arguments);
    __publicField(this, "name", "@nocobase/app-plugin-mail/client");
  }
  register() {
    this.app.container.singleton(mailClientToken, () => new MailClient(this.app.container.resolve(apiClientToken)));
    this.app.container.singleton(mailExtensionsToken, () => new MailExtensions());
  }
};
var serviceProviders = [
  MailClientServiceProvider
];
var service_provider_default = serviceProviders;

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/plugin.js
var mail = defineClientPlugin({
  packageName: "@nocobase/app-plugin-mail",
  locales: locales_default,
  serviceProviders: service_provider_default,
  routes: (options) => mailRoutes(options == null ? void 0 : options.routes, options == null ? void 0 : options.workspaceRoutes)
});
var plugin_default = mail;
export {
  DEFAULT_MAIL_LABEL_COLOR,
  MAIL_ACCESS,
  MAIL_LABEL_COLORS,
  MAIL_PLUGIN_NS,
  MAIL_REALTIME_TOPIC,
  MAIL_VIRTUAL_FOLDER_IDS,
  MailAccountsPage,
  MailClient,
  MailCompletionHandlers,
  MailExtensionRegistry,
  MailExtensions,
  MailWorkspacePage,
  plugin_default as default,
  htmlToPlainText,
  mailClientToken,
  mailErrorMessage,
  mailExtensionsToken,
  mailRoutes,
  plainTextToMailHtml,
  prepareMailReply,
  renderMailTemplate,
  useMailClient,
  useMailExtensions,
  useMailUnreadCount
};
//# sourceMappingURL=@nocobase_app-plugin-mail_client.js.map
