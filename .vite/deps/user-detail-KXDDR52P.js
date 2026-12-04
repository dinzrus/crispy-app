import {
  Navigate,
  useLocation
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/pages/users/user-detail.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function UserDetail() {
  const location = useLocation();
  return (0, import_jsx_runtime.jsx)(Navigate, { to: { pathname: "edit", search: location.search }, replace: true });
}
export {
  UserDetail as default
};
//# sourceMappingURL=user-detail-KXDDR52P.js.map
