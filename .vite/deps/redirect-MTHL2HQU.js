import {
  useChatPanel
} from "./chunk-JAXMYK7Q.js";
import "./chunk-AR7TKKFO.js";
import "./chunk-RLPP4SRK.js";
import "./chunk-KHZXR2QF.js";
import "./chunk-FZCILYX7.js";
import "./chunk-DUFL22DQ.js";
import "./chunk-U2WZXX4Z.js";
import "./chunk-T5AM4V2L.js";
import "./chunk-MFOQNEN6.js";
import "./chunk-3H2N5UFO.js";
import "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  useNavigate,
  useParams
} from "./chunk-62XVRVAV.js";
import "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-JDB2SGBJ.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/redirect.js
var import_react = __toESM(require_react(), 1);
function ChatRedirect() {
  const { conversationId } = useParams();
  const navigate = useNavigate();
  const { available, openChat } = useChatPanel();
  const handledRef = (0, import_react.useRef)(false);
  (0, import_react.useEffect)(() => {
    var _a;
    if (!available || handledRef.current)
      return;
    handledRef.current = true;
    if (conversationId === void 0)
      openChat({ view: "history" });
    else
      openChat({
        view: "chat",
        conversationId: conversationId === "new" ? null : conversationId
      });
    const index = ((_a = window.history.state) == null ? void 0 : _a.idx) ?? 0;
    if (index > 0)
      void navigate(-1);
    else
      void navigate("/", { replace: true });
  }, [available, conversationId, openChat, navigate]);
  return null;
}
export {
  ChatRedirect as default
};
//# sourceMappingURL=redirect-MTHL2HQU.js.map
