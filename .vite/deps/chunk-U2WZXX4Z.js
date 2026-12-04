import {
  ApiClientError,
  errorToastOptions,
  useToaster
} from "./chunk-6C2YBHAY.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/hooks/use-notify.js
var import_react = __toESM(require_react(), 1);
function useNotify() {
  const toaster = useToaster();
  const { t } = useTranslation();
  return (0, import_react.useMemo)(() => ({
    success: (title) => void toaster.show({ type: "success", title }),
    error: (error, fallback) => void toaster.show({
      type: "error",
      ...errorToastOptions(error),
      title: errorText(t, error, fallback ?? t("common.requestFailed"))
    })
  }), [toaster, t]);
}
function errorText(t, error, fallback) {
  var _a, _b, _c;
  if (!(error instanceof ApiClientError))
    return fallback;
  if (error.status === 403)
    return t("common.forbidden");
  if (error.reason === "CONFLICT" && ((_c = (_b = (_a = error.payload) == null ? void 0 : _a.error) == null ? void 0 : _b.metadata) == null ? void 0 : _c.reason) === "boundRunnerIncompatible")
    return t("errors.boundRunnerIncompatible");
  if (error.reason)
    return t(`errors.${error.reason}`, {
      defaultValue: error.message || fallback
    });
  return error.message || fallback;
}

export {
  useNotify,
  errorText
};
//# sourceMappingURL=chunk-U2WZXX4Z.js.map
