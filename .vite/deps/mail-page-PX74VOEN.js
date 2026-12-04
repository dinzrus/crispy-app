import {
  MailWorkspacePage
} from "./chunk-ZSWOAAOZ.js";
import "./chunk-E33FSAZD.js";
import "./chunk-BWCAVYB5.js";
import "./chunk-4QQB3N3J.js";
import "./chunk-XURDXPJQ.js";
import "./chunk-V452PHRI.js";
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
import "./chunk-LTCDQ2QN.js";
import {
  useClientApplication
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-YXE6DXVM.js";
import "./chunk-JDB2SGBJ.js";
import "./chunk-Y2MOJ5G5.js";
import "./chunk-PGNBNOZM.js";
import "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import "./chunk-MN5O5DO6.js";
import "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/pages/mail-page.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/shared/paths.js
var MAIL_ACCOUNTS_PAGE_PATH = "/me/mail";

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/pages/mail-page.js
var MAIL_ACCOUNTS_ROUTE_ID = "@nocobase/app-plugin-mail:mailAccounts";
function MailPage() {
  const { routes } = useClientApplication().runtime;
  const hasAccountsPage = routes.some(function visit(route) {
    var _a;
    return route.id === MAIL_ACCOUNTS_ROUTE_ID || !!((_a = route.children) == null ? void 0 : _a.some(visit));
  });
  return (0, import_jsx_runtime.jsx)(MailWorkspacePage, { accountsHref: hasAccountsPage ? MAIL_ACCOUNTS_PAGE_PATH : void 0 });
}
export {
  MailPage as default
};
//# sourceMappingURL=mail-page-PX74VOEN.js.map
