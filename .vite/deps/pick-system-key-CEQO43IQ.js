import {
  KeyOptionPicker
} from "./chunk-MHZWSPME.js";
import {
  useApiKeysAdminApi
} from "./chunk-4EI6UKVG.js";
import "./chunk-CPZ2IEIR.js";
import "./chunk-5OPJABTX.js";
import "./chunk-2BD7M7UY.js";
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-2Y4YY6PP.js";
import "./chunk-NODYUJX3.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-3FPHE4II.js";
import {
  API_KEYS_NAMESPACE
} from "./chunk-Y75KV22X.js";
import "./chunk-EEA3677S.js";
import "./chunk-CVDRQ7NQ.js";
import "./chunk-TZX5Q67L.js";
import "./chunk-EYDVHQZ3.js";
import "./chunk-TIW5G2LZ.js";
import "./chunk-YNMB35EM.js";
import "./chunk-4UHXERBE.js";
import "./chunk-3F5WKFPA.js";
import "./chunk-W6Y7MVLX.js";
import "./chunk-2QL3ZOJ5.js";
import "./chunk-QSZXY45J.js";
import "./chunk-A24SJTFL.js";
import "./chunk-TTCQWARG.js";
import "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-YXE6DXVM.js";
import {
  NamespaceScope,
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import "./chunk-Y2MOJ5G5.js";
import "./chunk-PGNBNOZM.js";
import "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import "./chunk-MN5O5DO6.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/pages/pick-system-key.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
function PickSystemKey(props) {
  return (0, import_jsx_runtime.jsx)(NamespaceScope, { ns: API_KEYS_NAMESPACE, children: (0, import_jsx_runtime.jsx)(Picker, { ...props }) });
}
function Picker({ value, onChange }) {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const admin = useApiKeysAdminApi();
  const search = (0, import_react.useCallback)(async (query) => (await admin.systemKeys(query ? { search: query } : {})).data.map((key) => ({
    id: key.id,
    title: key.name ?? key.id,
    description: t("check.systemIdentity")
  })), [admin, t]);
  const resolve = (0, import_react.useCallback)(async (keyId) => {
    const [key] = (await admin.systemKeys({ keyId })).data;
    return key ? {
      id: key.id,
      title: key.name ?? key.id,
      description: t("check.systemIdentity")
    } : void 0;
  }, [admin, t]);
  return (0, import_jsx_runtime.jsx)(KeyOptionPicker, { value, onChange, search, resolve, label: t("check.systemKey") });
}
export {
  PickSystemKey as default
};
//# sourceMappingURL=pick-system-key-CEQO43IQ.js.map
