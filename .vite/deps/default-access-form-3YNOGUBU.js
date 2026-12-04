import {
  DEFAULT_ACCESS_RULES
} from "./chunk-3EGH5Q6J.js";
import {
  Navigate,
  useLocation,
  useParams,
  useResolvedPath
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/default-access-form.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function DefaultAccessForm() {
  const { key } = useParams();
  const location = useLocation();
  const list = useResolvedPath("..").pathname;
  const search = new URLSearchParams(location.search);
  search.set("rule", DEFAULT_ACCESS_RULES.key);
  if (key === void 0)
    search.set("create", "1");
  else
    search.set("edit", key);
  return (0, import_jsx_runtime.jsx)(Navigate, { replace: true, to: { pathname: list, search: `?${search}` } });
}
export {
  DefaultAccessForm as default
};
//# sourceMappingURL=default-access-form-3YNOGUBU.js.map
