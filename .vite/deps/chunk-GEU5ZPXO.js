import {
  useAuthorizationClient,
  useAuthorizationRevision
} from "./chunk-AASDBMAI.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/use-can.js
var import_react = __toESM(require_react(), 1);
function useCan(check, { enabled = true } = {}) {
  const client = useAuthorizationClient();
  const revision = useAuthorizationRevision();
  const unrestricted = check === "unrestricted";
  const type = unrestricted ? void 0 : check == null ? void 0 : check.resource.type;
  const id = unrestricted ? void 0 : check == null ? void 0 : check.resource.id;
  const action = unrestricted ? void 0 : check == null ? void 0 : check.action;
  const active = enabled && check !== void 0;
  const request = (0, import_react.useMemo)(() => ({ client, revision, unrestricted, type, id, action, active }), [client, revision, unrestricted, type, id, action, active]);
  const [result, setResult] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    const { client: client2, unrestricted: unrestricted2, type: type2, id: id2, action: action2, active: active2 } = request;
    if (!active2)
      return;
    let requirement;
    if (unrestricted2)
      requirement = "unrestricted";
    else if (type2 !== void 0 && id2 !== void 0 && action2 !== void 0)
      requirement = { resource: { type: type2, id: id2 }, action: action2 };
    else
      return;
    let current = true;
    const finish = (can, error) => {
      if (current)
        setResult({ request, can, error });
    };
    void client2.can(requirement).then((can) => finish(can), (error) => finish(false, error));
    return () => {
      current = false;
    };
  }, [request]);
  const fresh = (result == null ? void 0 : result.request) === request;
  const retry = (0, import_react.useCallback)(() => client.invalidate(), [client]);
  return {
    can: active && fresh && result.can,
    isPending: active && !fresh,
    error: active && fresh ? result.error : void 0,
    retry
  };
}

export {
  useCan
};
//# sourceMappingURL=chunk-GEU5ZPXO.js.map
