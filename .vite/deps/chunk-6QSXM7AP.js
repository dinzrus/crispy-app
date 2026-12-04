import {
  Button
} from "./chunk-5OPJABTX.js";
import {
  API_KEYS_NAMESPACE
} from "./chunk-Y75KV22X.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/key-create-actions.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
function KeyCreateActions({ submitting, onCancel }) {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const endRef = (0, import_react.useRef)(null);
  const [floating, setFloating] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    if (!endRef.current || typeof IntersectionObserver === "undefined")
      return;
    const observer = new IntersectionObserver(([entry]) => {
      setFloating(!entry.isIntersecting);
    });
    observer.observe(endRef.current);
    return () => observer.disconnect();
  }, []);
  return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [(0, import_jsx_runtime.jsx)("span", { ref: endRef, "aria-hidden": true, className: "pointer-events-none absolute right-4 bottom-4 size-px translate-y-3 sm:bottom-6" }), (0, import_jsx_runtime.jsxs)("div", { className: `sticky bottom-3 z-10 flex flex-wrap items-center justify-end gap-2 rounded-lg border bg-card px-4 py-2.5 text-card-foreground ${floating ? "border-border shadow-sm" : "border-transparent"}`, children: [(0, import_jsx_runtime.jsx)(Button, { type: "button", variant: "outline", onClick: onCancel, children: t("common.cancel") }), (0, import_jsx_runtime.jsx)(Button, { type: "submit", disabled: submitting, children: submitting ? t("create.submitting") : t("create.submit") })] })] });
}

export {
  KeyCreateActions
};
//# sourceMappingURL=chunk-6QSXM7AP.js.map
