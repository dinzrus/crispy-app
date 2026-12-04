import {
  Input
} from "./chunk-CPZ2IEIR.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/key-option-picker.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
function KeyOptionPicker({ value, onChange, search, resolve, label }) {
  const { t } = useTranslation(API_KEYS_NAMESPACE);
  const [query, setQuery] = (0, import_react.useState)("");
  const [options, setOptions] = (0, import_react.useState)();
  const [chosen, setChosen] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    let active = true;
    const timer = setTimeout(() => {
      search(query.trim()).then((found) => {
        if (!active)
          return;
        setOptions(found);
        const match = found.find((option) => option.id === value);
        if (match)
          setChosen(match);
      }, () => {
        if (active)
          setOptions([]);
      });
    }, 200);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, search, value]);
  (0, import_react.useEffect)(() => {
    if (!value || !resolve)
      return;
    let active = true;
    resolve(value).then((found) => {
      if (active && found)
        setChosen(found);
    }, () => void 0);
    return () => {
      active = false;
    };
  }, [value, resolve]);
  if (value)
    return (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-2 text-sm", children: [(0, import_jsx_runtime.jsx)("span", { className: "text-muted-foreground", children: label }), (0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: (chosen == null ? void 0 : chosen.title) ?? value }), (chosen == null ? void 0 : chosen.description) ? (0, import_jsx_runtime.jsx)("span", { className: "text-muted-foreground", children: chosen.description }) : null, (0, import_jsx_runtime.jsx)(Button, { type: "button", size: "sm", variant: "outline", onClick: () => onChange(void 0), children: t("check.change") })] });
  return (0, import_jsx_runtime.jsxs)("div", { className: "grid max-w-md gap-2", children: [(0, import_jsx_runtime.jsx)(Input, { value: query, placeholder: t("check.search"), "aria-label": label, onChange: (event) => setQuery(event.target.value) }), (0, import_jsx_runtime.jsxs)("ul", { className: "grid gap-1", children: [(options ?? []).map((option) => (0, import_jsx_runtime.jsx)("li", { children: (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted", onClick: () => {
    setChosen(option);
    onChange(option.id);
  }, children: [(0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: option.title }), option.description ? (0, import_jsx_runtime.jsx)("span", { className: "ml-2 text-muted-foreground", children: option.description }) : null] }) }, option.id)), (options == null ? void 0 : options.length) === 0 ? (0, import_jsx_runtime.jsx)("li", { className: "px-2 text-sm text-muted-foreground", children: t("check.none") }) : null] })] });
}

export {
  KeyOptionPicker
};
//# sourceMappingURL=chunk-MHZWSPME.js.map
