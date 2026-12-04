import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-page-tabs.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function MailPageTabs({ label, tabs, value, onChange }) {
  return (0, import_jsx_runtime.jsx)("div", { "aria-label": label, className: "-mx-1 flex max-w-full gap-1 overflow-x-auto border-b px-1", role: "tablist", children: tabs.map((tab) => (0, import_jsx_runtime.jsx)("button", { "aria-selected": tab.key === value, className: cn("-mb-px shrink-0 whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring", tab.key === value ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"), onClick: () => onChange(tab.key), role: "tab", type: "button", children: tab.label }, tab.key)) });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/hooks/use-mail-page-tab.js
var import_react = __toESM(require_react(), 1);
function useMailPageTab(keys, fallback) {
  const [tab, setTab] = (0, import_react.useState)(() => {
    if (typeof window === "undefined")
      return fallback;
    const value = new URLSearchParams(window.location.search).get("tab");
    return keys.find((key) => key === value) ?? fallback;
  });
  const select = (0, import_react.useCallback)((key) => {
    setTab(key);
    if (typeof window === "undefined")
      return;
    const url = new URL(window.location.href);
    if (key === fallback)
      url.searchParams.delete("tab");
    else
      url.searchParams.set("tab", key);
    window.history.replaceState(window.history.state, "", url);
  }, [fallback]);
  return [tab, select];
}

export {
  MailPageTabs,
  useMailPageTab
};
//# sourceMappingURL=chunk-APIAOCIB.js.map
