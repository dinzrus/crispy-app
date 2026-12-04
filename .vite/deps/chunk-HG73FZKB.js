import {
  useRender
} from "./chunk-MC4DWAH6.js";
import {
  Button
} from "./chunk-CVDRQ7NQ.js";
import {
  cva
} from "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  mergeProps
} from "./chunk-TTCQWARG.js";
import {
  AUTHENTICATION_NAMESPACE
} from "./chunk-NO52MULA.js";
import {
  ChevronRight,
  LoaderCircle,
  TriangleAlert
} from "./chunk-LTCDQ2QN.js";
import {
  useApiClient
} from "./chunk-6C2YBHAY.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/components/ui/button.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var buttonVariantsBase = cva("group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:bg-primary/80",
      outline: "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
      secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
      ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
      destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
      link: "text-primary underline-offset-4 hover:underline"
    },
    size: {
      default: "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
      sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-sm in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
      lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      icon: "size-8",
      "icon-xs": "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
      "icon-sm": "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
      "icon-lg": "size-9"
    }
  },
  defaultVariants: {
    variant: "default",
    size: "default"
  }
});
function buttonVariants(props) {
  return buttonVariantsBase(props);
}
function Button2({ className, variant = "default", size = "default", ...props }) {
  return (0, import_jsx_runtime.jsx)(Button, { "data-slot": "button", className: cn(buttonVariants({ variant, size, className })), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/components/ui/spinner.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function Spinner(inputProps) {
  const { t } = useTranslation();
  const { className, ...props } = inputProps;
  return (0, import_jsx_runtime2.jsx)(LoaderCircle, { "data-slot": "spinner", role: "status", "aria-label": t("status.loading", { defaultValue: "Loading" }), className: cn("size-4 animate-spin", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/settings/data.js
var import_react = __toESM(require_react(), 1);
function useRead(path) {
  const api = useApiClient();
  const [attempt, setAttempt] = (0, import_react.useState)(0);
  const [state, setState] = (0, import_react.useState)({ isPending: true });
  (0, import_react.useEffect)(() => {
    let active = true;
    api.request({ path }).then((response) => {
      if (active)
        setState({ data: response.data, isPending: false });
    }, (error) => {
      if (active)
        setState({ error, isPending: false });
    });
    return () => {
      active = false;
    };
  }, [api, path, attempt]);
  const refetch = (0, import_react.useCallback)(() => setAttempt((value) => value + 1), []);
  return { ...state, refetch };
}
function useAuthenticationSettings() {
  return useRead("authentication/settings");
}
function useAuthenticationProviders() {
  return useRead("authentication/providers");
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/i18n.js
function useAuthenticationTranslation() {
  return useTranslation(AUTHENTICATION_NAMESPACE);
}
function useDuration() {
  const { t } = useAuthenticationTranslation();
  return (seconds) => {
    for (const [unit, size] of [
      ["days", 86400],
      ["hours", 3600],
      ["minutes", 60]
    ])
      if (seconds >= size && seconds % size === 0)
        return t(`settings.duration.${unit}`, { count: seconds / size });
    return t("settings.duration.seconds", { count: seconds });
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/shared.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/components/ui/badge.js
var badgeVariantsBase = cva("group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
      secondary: "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
      destructive: "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
      outline: "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
      ghost: "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
      link: "text-primary underline-offset-4 hover:underline"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function badgeVariants(props) {
  return badgeVariantsBase(props);
}
function Badge({ className, variant = "default", render, ...props }) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps({
      className: cn(badgeVariants({ variant }), className)
    }, props),
    render,
    state: {
      slot: "badge",
      variant
    }
  });
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/shared.js
function SettingsPage({ title, description, eyebrow, actions, children }) {
  return (0, import_jsx_runtime3.jsxs)("section", { className: "w-full space-y-4 p-4 sm:space-y-6 sm:p-6 md:p-8", children: [(0, import_jsx_runtime3.jsxs)("header", { className: "flex flex-wrap items-start justify-between gap-3", children: [(0, import_jsx_runtime3.jsxs)("div", { className: "min-w-48 flex-1", children: [eyebrow ? (0, import_jsx_runtime3.jsx)("div", { className: "mb-1 text-xs font-medium text-muted-foreground", children: eyebrow }) : null, (0, import_jsx_runtime3.jsx)("h1", { className: "font-heading text-2xl font-semibold tracking-[-0.035em] break-words", children: title }), description ? (0, import_jsx_runtime3.jsx)("p", { className: "mt-1 max-w-3xl text-sm leading-6 text-muted-foreground sm:mt-2", children: description }) : null] }), actions ? (0, import_jsx_runtime3.jsx)("div", { className: "flex flex-wrap items-center gap-2", children: actions }) : null] }), children] });
}
function Panel({ title, meta, actions, children, className }) {
  return (0, import_jsx_runtime3.jsxs)("div", { className: cn("overflow-hidden rounded-xl border bg-card text-card-foreground", className), children: [title || actions ? (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-2 border-b px-4 py-3", children: [(0, import_jsx_runtime3.jsx)("h2", { className: "text-sm font-semibold", children: title }), meta ? (0, import_jsx_runtime3.jsx)("span", { className: "text-xs text-muted-foreground", children: meta }) : null, actions ? (0, import_jsx_runtime3.jsx)("div", { className: "ml-auto flex flex-wrap items-center gap-2", children: actions }) : null] }) : null, children] });
}
var SOURCE_STYLES = {
  env: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
  file: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  code: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
  default: "border-border text-muted-foreground"
};
function SourceBadge({ origin }) {
  const { t } = useAuthenticationTranslation();
  return (0, import_jsx_runtime3.jsxs)("span", { className: "inline-flex flex-wrap items-center gap-1", children: [(0, import_jsx_runtime3.jsx)(Badge, { variant: "outline", className: cn("border-transparent", SOURCE_STYLES[origin.source]), children: t(`settings.source.${origin.source}`) }), origin.env ? (0, import_jsx_runtime3.jsx)("code", { className: "text-xs text-muted-foreground", children: origin.env }) : null] });
}
function StatusBadge({ on, children, tone = "muted" }) {
  return (0, import_jsx_runtime3.jsxs)("span", { className: cn("inline-flex items-center gap-1.5 rounded-md px-1.5 py-0.5 text-xs font-medium whitespace-nowrap", on ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : tone === "warning" ? "bg-amber-500/10 text-amber-700 dark:text-amber-300" : "bg-muted text-muted-foreground"), children: [(0, import_jsx_runtime3.jsx)("span", { "aria-hidden": true, className: cn("size-1.5 rounded-full", on ? "bg-emerald-600" : tone === "warning" ? "bg-amber-600" : "border border-current") }), children] });
}
function HowToChange({ snippet, note }) {
  const { t } = useAuthenticationTranslation();
  const [open, setOpen] = (0, import_react2.useState)(false);
  return (0, import_jsx_runtime3.jsxs)("div", { className: "border-t px-4 py-3", children: [(0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "inline-flex items-center gap-1 text-sm text-primary hover:underline", "aria-expanded": open, onClick: () => setOpen((value) => !value), children: [(0, import_jsx_runtime3.jsx)(ChevronRight, { className: cn("size-4 transition-transform", open && "rotate-90") }), t("settings.howToChange")] }), open ? (0, import_jsx_runtime3.jsxs)("div", { className: "mt-2 space-y-2", children: [(0, import_jsx_runtime3.jsx)("pre", { className: "overflow-x-auto rounded-lg bg-muted px-3 py-2 text-xs leading-5", children: snippet }), (0, import_jsx_runtime3.jsx)("p", { className: "text-xs text-muted-foreground", children: note ?? t("settings.howToChangeNote") })] }) : null] });
}
function SettingRow({ label, hint, value, origin }) {
  return (0, import_jsx_runtime3.jsxs)("div", { className: "grid gap-1 border-t px-4 py-3 first:border-t-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_10rem] sm:items-center sm:gap-4", children: [(0, import_jsx_runtime3.jsxs)("div", { className: "min-w-0", children: [(0, import_jsx_runtime3.jsx)("div", { className: "text-sm font-medium", children: label }), hint ? (0, import_jsx_runtime3.jsx)("div", { className: "text-xs text-muted-foreground", children: hint }) : null] }), (0, import_jsx_runtime3.jsx)("div", { className: "min-w-0 text-sm break-words", children: value }), (0, import_jsx_runtime3.jsx)("div", { children: origin ? (0, import_jsx_runtime3.jsx)(SourceBadge, { origin }) : null })] });
}
function SettingHeader({ title }) {
  const { t } = useAuthenticationTranslation();
  return (0, import_jsx_runtime3.jsxs)("div", { className: "grid gap-4 border-b bg-muted/40 px-4 py-2 text-xs font-semibold text-muted-foreground sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_10rem]", children: [(0, import_jsx_runtime3.jsx)("div", { children: title }), (0, import_jsx_runtime3.jsx)("div", { className: "hidden sm:block", children: t("settings.columns.value") }), (0, import_jsx_runtime3.jsx)("div", { className: "hidden sm:block", children: t("settings.columns.source") })] });
}
function GuideStep({ label, children }) {
  return (0, import_jsx_runtime3.jsxs)("div", { className: "grid gap-2 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4", children: [(0, import_jsx_runtime3.jsx)("div", { className: "pt-1.5 text-sm font-semibold", children: label }), (0, import_jsx_runtime3.jsx)("div", { className: "min-w-0", children })] });
}
function PublicOriginWarning({ children }) {
  return (0, import_jsx_runtime3.jsxs)("p", { className: "mt-2 flex items-start gap-2 rounded-lg bg-amber-500/10 px-3 py-2 text-xs text-amber-900 dark:text-amber-200", children: [(0, import_jsx_runtime3.jsx)(TriangleAlert, { className: "mt-0.5 size-3.5 shrink-0", "aria-hidden": true }), children] });
}
function SettingsLoadError({ onRetry }) {
  const { t } = useAuthenticationTranslation();
  return (0, import_jsx_runtime3.jsxs)("div", { role: "alert", className: "flex flex-wrap items-center gap-3 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm", children: [t("settings.loadFailed"), (0, import_jsx_runtime3.jsx)(Button2, { size: "sm", variant: "outline", onClick: onRetry, children: t("settings.retry") })] });
}

export {
  Button2 as Button,
  Spinner,
  useAuthenticationSettings,
  useAuthenticationProviders,
  useAuthenticationTranslation,
  useDuration,
  SettingsPage,
  Panel,
  SourceBadge,
  StatusBadge,
  HowToChange,
  SettingRow,
  SettingHeader,
  GuideStep,
  PublicOriginWarning,
  SettingsLoadError
};
//# sourceMappingURL=chunk-HG73FZKB.js.map
