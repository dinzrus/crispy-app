import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  LoaderCircle
} from "./chunk-LTCDQ2QN.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/ui/spinner.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Spinner(inputProps) {
  const { t } = useTranslation();
  const { className, ...props } = inputProps;
  return (0, import_jsx_runtime.jsx)(LoaderCircle, { "data-slot": "spinner", role: "status", "aria-label": t("status.loading", { defaultValue: "Loading" }), className: cn("size-4 animate-spin", className), ...props });
}

export {
  Spinner
};
//# sourceMappingURL=chunk-TEGNEDFC.js.map
