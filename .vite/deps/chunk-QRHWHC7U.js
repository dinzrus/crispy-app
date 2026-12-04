import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger
} from "./chunk-U3HTHDYD.js";
import {
  QuotaLabel,
  quotaTargetLabel
} from "./chunk-73AG3XX4.js";
import {
  AgTag,
  TONE_CLASS
} from "./chunk-B27ULSZJ.js";
import {
  AGENT_TOOLS,
  NATIVE_AGENT_TOOLS,
  RUNNER_PRODUCT
} from "./chunk-2AEGJMMZ.js";
import {
  Badge,
  Input
} from "./chunk-OYFAT4QU.js";
import {
  compactDateTime,
  quotaWindowLabel,
  useFormatters
} from "./chunk-XWICTW5Q.js";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "./chunk-X66MJR6V.js";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from "./chunk-67DOL4GA.js";
import {
  useQuotaClock
} from "./chunk-FZCILYX7.js";
import {
  Button
} from "./chunk-42UAENNV.js";
import {
  useNotify
} from "./chunk-U2WZXX4Z.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  Check,
  Copy
} from "./chunk-LTCDQ2QN.js";
import {
  copyText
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

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/command-line.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
function CommandLine({ command, expanded = false }) {
  const { t } = useTranslation();
  const notify = useNotify();
  const [copied, setCopied] = (0, import_react.useState)(false);
  async function copy() {
    const copied2 = await copyText(command);
    setCopied(copied2);
    if (copied2)
      window.setTimeout(() => setCopied(false), 2e3);
    else
      notify.error(null, t("command.copyFailed"));
  }
  return (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-2 rounded-lg border bg-muted p-2 pl-3", children: [(0, import_jsx_runtime.jsx)("code", { className: `min-w-0 flex-1 py-1 font-mono text-xs break-all whitespace-pre-wrap select-all ${expanded ? "" : "max-h-64 overflow-y-auto"}`, children: command }), (0, import_jsx_runtime.jsx)(Button, { variant: "ghost", size: "icon-sm", "aria-label": copied ? t("command.copied") : t("command.copy"), onClick: () => void copy(), children: copied ? (0, import_jsx_runtime.jsx)(Check, {}) : (0, import_jsx_runtime.jsx)(Copy, {}) })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/lib/install.js
var INSTALL_SYSTEMS = ["macos", "linux", "windows"];
var INSTALL_SCRIPT_PATH = "/api/agents/dist/installScript";
function quote(value) {
  return /^[\w@%+=:,./-]+$/u.test(value) ? value : `'${value.replaceAll("'", `'"'"'`)}'`;
}
function installCommand(_system, server, token) {
  const base = server.replace(/\/+$/u, "");
  return `curl -fsSL ${quote(`${base}${INSTALL_SCRIPT_PATH}`)} | sh -s -- --runner --server ${quote(base)} --token ${quote(token)}`;
}
function upgradeCommand(product) {
  return product === RUNNER_PRODUCT ? `${RUNNER_PRODUCT} update` : null;
}
function guessSystem(userAgent) {
  if (/windows/iu.test(userAgent))
    return "windows";
  if (/mac os|macintosh/iu.test(userAgent))
    return "macos";
  return "linux";
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/runtimes/runner-cells.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/shared/runners.js
var RUNNER_TRUST = ["team", "ownerOnly"];
function workspaceCategory(workspace) {
  if (workspace.settled === false)
    return "active";
  if (workspace.settled === true && !workspace.unpushed && (!workspace.cleanup || workspace.cleanup.reason === "allowed"))
    return "ended";
  return "retained";
}
function quotaCurrent(entry, now) {
  return !entry.resetsAt || Date.parse(entry.resetsAt) > now;
}
function toolEnabled(runner, tool) {
  return (runner.enabledTools ?? NATIVE_AGENT_TOOLS).includes(tool);
}
function jobKindsOf(runner) {
  return runner.features.filter((feature) => feature.startsWith("jobs.")).map((feature) => feature.slice("jobs.".length));
}
function toolState(runner, tool) {
  if (!toolEnabled(runner, tool))
    return "off";
  const info = runner.tools.find((item) => item.kind === tool);
  if (!info)
    return "checking";
  if (info.status === "notInstalled" || info.status === "checking" || info.status === "failed")
    return info.status;
  return info.authenticated ? "signedIn" : "signedOut";
}
function listedTools(runner) {
  return AGENT_TOOLS.filter((tool) => runner.tools.some((item) => item.kind === tool) || (runner.enabledTools ?? []).includes(tool));
}
function runnerActivity(runner) {
  if (runner.status !== "online")
    return runner.status;
  if (runner.draining === "diskLow")
    return "low_disk";
  if (runner.draining)
    return runner.draining;
  if (runnerLowOnDisk(runner))
    return "low_disk";
  return runner.activeRuns + runner.activeJobs >= runner.slots ? "busy" : "online";
}
function toolLimit(runner, tool) {
  var _a;
  const own = (_a = runner.toolSlots) == null ? void 0 : _a[tool];
  return own === void 0 ? runner.slots : Math.min(own, runner.slots);
}
function runnerLowOnDisk(runner) {
  var _a;
  const disk = (_a = runner.workspaceUsage) == null ? void 0 : _a.disk;
  return disk != null && disk.minFreeBytes !== null && disk.freeBytes < disk.minFreeBytes;
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/runtimes/tool-quota.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/runtimes/quota-view.js
function providerTool(tool) {
  return tool === "opencode" || tool === "pi";
}
function quotaView(runner, tool, target, now) {
  const marks = (runner.unavailableModels ?? []).filter((m) => m.reason === "toolQuota" && m.tool === tool && m.model === target && quotaCurrent(m, now));
  const usage = (runner.quotaUsage ?? []).filter((u) => u.tool === tool && u.target === target && u.usedPercent !== void 0 && quotaCurrent(u, now) && // A marked account says nothing more by a percentage; an exhausted window whose mark was cleared is stale.
  !(u.window === "account" && marks.length) && !(u.exhausted && !marks.length));
  const near = !marks.length && usage.some((u) => (u.usedPercent ?? 0) >= 90);
  return { marks, usage, near };
}
function blockedProviders(runner, tool, now) {
  return [
    ...new Set((runner.unavailableModels ?? []).filter((m) => m.reason === "toolQuota" && m.tool === tool && m.scope === "provider" && quotaCurrent(m, now)).map((m) => m.model))
  ];
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/runtimes/tool-quota.js
function lastReset(marks) {
  if (marks.some((mark) => !mark.resetsAt))
    return null;
  return marks.map((mark) => mark.resetsAt).sort().at(-1) ?? null;
}
function ToolQuota({ runner, tool, now }) {
  var _a;
  const { t, i18n } = useTranslation();
  const time = (iso) => compactDateTime(iso, i18n.language, now);
  const own = quotaView(runner, tool, "", now);
  const targets = [
    .../* @__PURE__ */ new Set([
      ...(runner.quotaUsage ?? []).filter((u) => u.tool === tool && u.target !== "").map((u) => u.target),
      ...(runner.unavailableModels ?? []).filter((m) => m.tool === tool && m.reason === "toolQuota" && m.model !== "").map((m) => m.model)
    ])
  ].sort();
  const parts = [
    { label: "", view: own },
    ...targets.map((target) => ({
      label: quotaTargetLabel(tool, providerTool(tool) ? "provider" : "model", target),
      view: quotaView(runner, tool, target, now)
    }))
  ].filter(({ view }) => view.marks.length || view.usage.length);
  if (!parts.length)
    return null;
  const details = parts.flatMap(({ label, view }) => {
    const prefix = label ? `${label} · ` : "";
    return [
      ...view.marks.map((mark) => `${prefix}${quotaWindowLabel(mark.window ?? "account")} · ${t("runtimes.quota.reached")} · ${mark.resetsAt ? t("runtimes.quota.resets", { time: time(mark.resetsAt) }) : t("runtimes.quota.unknown")}`),
      ...view.usage.map((u) => `${prefix}${quotaWindowLabel(u.window)} · ${t("runtimes.quota.usedPercent", {
        percent: Math.round(u.usedPercent ?? 0)
      })}${u.resetsAt ? ` · ${t("runtimes.quota.resets", { time: time(u.resetsAt) })}` : ""}`)
    ];
  });
  const blocked = parts.filter(({ label, view }) => label && view.marks.length).length;
  const highest = Math.max(0, ...parts.flatMap(({ view }) => view.usage.map((u) => u.usedPercent ?? 0)));
  const limit = (_a = runner.quotaLimits) == null ? void 0 : _a[tool];
  let summary;
  if (own.marks.length)
    summary = (0, import_jsx_runtime2.jsx)(QuotaLabel, { resetsAt: lastReset(own.marks), reset: true });
  else if (blocked > 0)
    summary = (0, import_jsx_runtime2.jsx)(Badge, { variant: "secondary", className: "bg-destructive/10 text-destructive", children: t(providerTool(tool) ? "runtimes.quota.providers" : "runtimes.quota.models", { count: blocked }) });
  else {
    const level = highest >= 100 ? "full" : highest >= 90 || limit !== void 0 && highest >= limit ? "warn" : void 0;
    summary = (0, import_jsx_runtime2.jsx)("span", { "data-level": level, className: "text-xs text-muted-foreground tabular-nums data-[level=full]:font-medium data-[level=full]:text-destructive data-[level=warn]:font-medium data-[level=warn]:text-amber-700 dark:data-[level=warn]:text-amber-300", children: t("runtimes.quota.percent", { percent: Math.round(highest) }) });
  }
  return (0, import_jsx_runtime2.jsxs)(Tooltip, { children: [(0, import_jsx_runtime2.jsx)(TooltipTrigger, { render: (0, import_jsx_runtime2.jsx)("span", { "data-testid": `tool-quota-${tool}`, className: "inline-flex cursor-default rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring" }), "aria-label": `${t(`tools.${tool}`)} · ${t("runtimes.quota.title")}: ${details.join("; ")}`, children: summary }), (0, import_jsx_runtime2.jsxs)(TooltipContent, { className: "flex-col items-start gap-0.5", children: [(0, import_jsx_runtime2.jsxs)("span", { className: "font-medium", children: [t(`tools.${tool}`), " · ", t("runtimes.quota.title")] }), details.map((line) => (0, import_jsx_runtime2.jsx)("span", { children: line }, line)), limit !== void 0 ? (0, import_jsx_runtime2.jsxs)("span", { children: [t("runtimes.quota.ceilingLabel"), " ", limit, "%"] }) : null] })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/runtimes/runner-cells.js
var ACTIVITY_TONE = {
  online: "green",
  busy: "blue",
  low_disk: "amber",
  offline: "grey",
  revoked: "red",
  upgrade_required: "amber",
  updatePending: "amber",
  pruning: "amber"
};
function RunnerStatusCell({ runner, badgeOnly = false }) {
  const { t } = useTranslation();
  const format = useFormatters();
  const state = runnerActivity(runner);
  const activity = state === "busy" ? "online" : state;
  const values = {
    active: runner.activeRuns + runner.activeJobs,
    slots: runner.slots,
    time: format.relative(runner.lastSeenAt)
  };
  let label;
  if (activity === "online" || activity === "low_disk")
    label = t(`runtimes.activity.${activity}`, values);
  else if (activity === "offline")
    label = runner.lastSeenAt ? t("runtimes.activity.offline", values) : t("runtimes.activity.offlineNever");
  else
    label = t(`runtimes.status.${activity}`);
  return badgeOnly ? (0, import_jsx_runtime3.jsxs)(Badge, { variant: "secondary", "data-size": "sm", className: `tabular-nums ${TONE_CLASS[ACTIVITY_TONE[activity]]}`, title: format.dateTime(runner.lastSeenAt), children: [(0, import_jsx_runtime3.jsx)("span", { "aria-hidden": "true", className: "size-1.5 rounded-full bg-current" }), label] }) : (0, import_jsx_runtime3.jsx)(AgTag, { tone: ACTIVITY_TONE[activity], dot: true, className: "tabular-nums", title: format.dateTime(runner.lastSeenAt), children: label });
}
var TOOL_STATE_TONE = {
  off: "grey",
  checking: "grey",
  failed: "red",
  notInstalled: "amber",
  signedOut: "amber",
  signedIn: "green"
};
function ToolStateTag({ state, className }) {
  const { t } = useTranslation();
  const label = t(`runtimes.tool.${state}`);
  return (0, import_jsx_runtime3.jsx)(AgTag, { tone: TOOL_STATE_TONE[state], dot: true, className: cn("max-w-full min-w-0 shrink", className), title: state === "off" ? t("runtimes.tool.offHint") : label, children: (0, import_jsx_runtime3.jsx)("span", { className: "truncate", children: label }) });
}
function RunnerToolsCell({ runner }) {
  const { t } = useTranslation();
  const now = useQuotaClock([
    ...(runner.unavailableModels ?? []).map((m) => m.resetsAt),
    ...(runner.quotaUsage ?? []).map((u) => u.resetsAt)
  ]);
  const tools = listedTools(runner);
  if (tools.length === 0)
    return (0, import_jsx_runtime3.jsx)("span", { className: "text-sm text-muted-foreground", children: t("runtimes.noTools") });
  return (0, import_jsx_runtime3.jsx)("ul", { className: "flex flex-wrap gap-x-2 gap-y-1", "aria-label": t("runtimes.columns.tools"), children: tools.map((tool) => {
    const state = toolState(runner, tool);
    return (0, import_jsx_runtime3.jsxs)("li", { className: "inline-flex items-center gap-1", children: [(0, import_jsx_runtime3.jsxs)(AgTag, { tone: TOOL_STATE_TONE[state], dot: true, "data-state": state, title: t(`runtimes.tool.${state}`), children: [t(`tools.${tool}`), (0, import_jsx_runtime3.jsx)("span", { className: "sr-only", children: t(`runtimes.tool.${state}`) })] }), state === "off" ? null : (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [(0, import_jsx_runtime3.jsx)(ToolConcurrency, { runner, tool }), (0, import_jsx_runtime3.jsx)(ToolQuota, { runner, tool, now })] })] }, tool);
  }) });
}
function ToolConcurrency({ runner, tool }) {
  var _a, _b;
  const { t } = useTranslation();
  if (runner.slots === void 0 || ((_a = runner.toolSlots) == null ? void 0 : _a[tool]) === void 0)
    return null;
  const values = {
    tool: t(`tools.${tool}`),
    used: ((_b = runner.activeByTool) == null ? void 0 : _b[tool]) ?? 0,
    limit: toolLimit({ slots: runner.slots, toolSlots: runner.toolSlots }, tool)
  };
  const hint = t("runtimes.toolUsage.hint", values);
  return (0, import_jsx_runtime3.jsx)("span", { "data-testid": `tool-concurrency-${tool}`, "data-full": values.used >= values.limit ? true : void 0, className: "text-xs whitespace-nowrap text-muted-foreground tabular-nums data-full:font-medium data-full:text-foreground", title: hint, "aria-label": hint, children: t("runtimes.toolUsage.short", values) });
}
function RunnerVersionCell({ runner, plain = false }) {
  const { t } = useTranslation();
  if (!runner.version)
    return (0, import_jsx_runtime3.jsx)("span", { className: "text-muted-foreground", children: "—" });
  const command = upgradeCommand(runner.product);
  const installed = t("runtimes.upgrade.installed", {
    version: runner.version
  });
  const upgrade = runner.updateVersion ? (0, import_jsx_runtime3.jsxs)(Popover, { children: [(0, import_jsx_runtime3.jsx)(PopoverTrigger, { render: (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring", "aria-label": t("runtimes.upgrade.show", {
    version: runner.version
  }), title: plain ? t("runtimes.upgrade.available") : t("runtimes.upgrade.description", {
    version: runner.version,
    latest: runner.updateVersion
  }) }), children: (0, import_jsx_runtime3.jsx)(AgTag, { tone: "amber", children: t("runtimes.upgrade.badge") }) }), (0, import_jsx_runtime3.jsxs)(PopoverContent, { className: "w-96", align: "start", children: [(0, import_jsx_runtime3.jsxs)(PopoverHeader, { children: [(0, import_jsx_runtime3.jsx)(PopoverTitle, { children: t("runtimes.upgrade.title", { name: runner.name }) }), (0, import_jsx_runtime3.jsx)(PopoverDescription, { children: t("runtimes.upgrade.description", {
    version: runner.version,
    latest: runner.updateVersion
  }) })] }), (0, import_jsx_runtime3.jsx)("p", { className: "text-xs text-muted-foreground", children: t("runtimes.upgrade.hint") }), command ? (0, import_jsx_runtime3.jsx)(CommandLine, { command }) : null] })] }) : null;
  if (!plain)
    return upgrade ?? (0, import_jsx_runtime3.jsx)(AgTag, { tone: "grey", title: installed, "aria-label": installed, children: t("runtimes.upgrade.latest") });
  return (0, import_jsx_runtime3.jsxs)("span", { className: "inline-flex items-center gap-1.5", children: [(0, import_jsx_runtime3.jsx)("span", { children: t("runtimes.detail.version", { version: runner.version }) }), upgrade] });
}
function RunnerUpgradeRequired({ runner }) {
  const { t } = useTranslation();
  const { min, max } = runner.requiredProtocol;
  const required = min === max ? String(max) : `${min}–${max}`;
  const values = {
    version: runner.version || "—",
    protocol: runner.protocolVersion,
    required,
    latest: runner.updateVersion
  };
  const command = upgradeCommand(runner.product);
  return (0, import_jsx_runtime3.jsxs)("div", { role: "status", className: "flex flex-col gap-1.5 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200", children: [(0, import_jsx_runtime3.jsx)("p", { className: "font-medium", children: t("runtimes.upgradeRequired.title") }), (0, import_jsx_runtime3.jsx)("p", { children: t(runner.protocolVersion > max ? "runtimes.upgradeRequired.newer" : "runtimes.upgradeRequired.older", values) }), (0, import_jsx_runtime3.jsx)("p", { className: "text-xs", children: command ? t(runner.updateVersion ? "runtimes.upgradeRequired.latest" : "runtimes.upgradeRequired.noLatest", values) : t("runtimes.upgradeRequired.reinstall", values) }), command ? (0, import_jsx_runtime3.jsx)(CommandLine, { command }) : null] });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/lib/runner-tools.js
function noCodingToolsFound(runner) {
  return runner.tools.every((tool) => tool.status === "notInstalled");
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/lib/tool-slots.js
function toolSlotsDraft(toolSlots) {
  return Object.fromEntries(Object.entries(toolSlots ?? {}).map(([tool, count]) => [
    tool,
    String(count)
  ]));
}
function readToolSlots(draft, tools) {
  var _a;
  const slots = {};
  for (const tool of tools) {
    const text = ((_a = draft[tool]) == null ? void 0 : _a.trim()) ?? "";
    if (text === "")
      continue;
    const count = Number(text);
    if (!/^\d+$/u.test(text) || count < 1 || count > 64)
      return void 0;
    slots[tool] = count;
  }
  return Object.keys(slots).length > 0 ? slots : null;
}
function toolsOverTotal(draft, tools, total) {
  const count = Number(total.trim());
  if (!Number.isInteger(count) || count < 1)
    return [];
  return tools.filter((tool) => {
    var _a;
    const text = ((_a = draft[tool]) == null ? void 0 : _a.trim()) ?? "";
    return /^\d+$/u.test(text) && Number(text) > count;
  });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/runtimes/tool-slots-fields.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
function ToolLimitInput({ id, tool, draft, invalid, disabled = false, onChange }) {
  const { t } = useTranslation();
  return (0, import_jsx_runtime4.jsx)(Input, { id, inputMode: "numeric", className: "h-8 w-24 max-w-full", placeholder: t("runtimes.toolSlots.none"), "aria-label": t("runtimes.toolSlots.inputLabel", {
    tool: t(`tools.${tool}`)
  }), value: draft[tool] ?? "", disabled, "aria-invalid": invalid ? true : void 0, onChange: (event) => onChange({ ...draft, [tool]: event.target.value }) });
}
function OverTotalHint({ tools, draft, total }) {
  const { t } = useTranslation();
  const over = toolsOverTotal(draft, tools, total);
  if (over.length === 0)
    return null;
  return (0, import_jsx_runtime4.jsx)("p", { role: "status", "data-testid": "tool-slots-over-total", className: "text-xs text-amber-700 dark:text-amber-400", children: t("runtimes.toolSlots.overTotal", {
    tools: over.map((tool) => t(`tools.${tool}`)).join(", "),
    slots: total.trim()
  }) });
}
function ToolSlotsFields({ idPrefix, tools, draft, total, invalid, onChange }) {
  const { t } = useTranslation();
  return (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-2", children: [(0, import_jsx_runtime4.jsx)("p", { className: "text-sm text-muted-foreground", children: t("runtimes.toolSlots.hint") }), tools.length === 0 ? (0, import_jsx_runtime4.jsx)("p", { className: "text-sm text-muted-foreground", children: t("runtimes.toolSlots.noneChecked") }) : (0, import_jsx_runtime4.jsx)("div", { className: "rounded-lg border", children: (0, import_jsx_runtime4.jsxs)(Table, { children: [(0, import_jsx_runtime4.jsx)(TableHeader, { children: (0, import_jsx_runtime4.jsxs)(TableRow, { children: [(0, import_jsx_runtime4.jsx)(TableHead, { children: t("runtimes.toolTable.tool") }), (0, import_jsx_runtime4.jsx)(TableHead, { className: "w-28", children: t("runtimes.toolTable.limit") })] }) }), (0, import_jsx_runtime4.jsx)(TableBody, { children: tools.map((tool) => (0, import_jsx_runtime4.jsxs)(TableRow, { "data-testid": `${idPrefix}-row-${tool}`, children: [(0, import_jsx_runtime4.jsx)(TableCell, { children: (0, import_jsx_runtime4.jsx)("label", { htmlFor: `${idPrefix}-${tool}`, children: t(`tools.${tool}`) }) }), (0, import_jsx_runtime4.jsx)(TableCell, { children: (0, import_jsx_runtime4.jsx)(ToolLimitInput, { id: `${idPrefix}-${tool}`, tool, draft, invalid, onChange }) })] }, tool)) })] }) }), invalid ? (0, import_jsx_runtime4.jsx)("p", { className: "text-sm text-destructive", role: "alert", children: t("runtimes.toolSlots.invalid") }) : null, (0, import_jsx_runtime4.jsx)(OverTotalHint, { tools, draft, total })] });
}

export {
  RUNNER_TRUST,
  workspaceCategory,
  toolEnabled,
  jobKindsOf,
  toolState,
  listedTools,
  runnerLowOnDisk,
  CommandLine,
  INSTALL_SYSTEMS,
  installCommand,
  guessSystem,
  providerTool,
  quotaView,
  blockedProviders,
  RunnerStatusCell,
  ToolStateTag,
  RunnerToolsCell,
  RunnerVersionCell,
  RunnerUpgradeRequired,
  noCodingToolsFound,
  toolSlotsDraft,
  readToolSlots,
  ToolLimitInput,
  OverTotalHint,
  ToolSlotsFields
};
//# sourceMappingURL=chunk-QRHWHC7U.js.map
