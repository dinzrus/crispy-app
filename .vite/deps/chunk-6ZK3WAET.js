import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "./chunk-YGNYN3QR.js";
import {
  Badge,
  Input
} from "./chunk-OYFAT4QU.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  Bot,
  Check,
  ChevronDown,
  Search,
  Sparkles
} from "./chunk-LTCDQ2QN.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/agent-avatar.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var TINTS = [
  "bg-[oklch(0.93_0.05_250)] text-[oklch(0.45_0.15_250)] dark:bg-[oklch(0.65_0.13_250/0.25)] dark:text-[oklch(0.85_0.08_250)]",
  "bg-[oklch(0.93_0.05_295)] text-[oklch(0.45_0.17_295)] dark:bg-[oklch(0.65_0.14_295/0.25)] dark:text-[oklch(0.85_0.08_295)]",
  "bg-[oklch(0.93_0.05_155)] text-[oklch(0.42_0.11_155)] dark:bg-[oklch(0.65_0.12_155/0.25)] dark:text-[oklch(0.85_0.09_155)]",
  "bg-[oklch(0.94_0.06_80)] text-[oklch(0.47_0.11_65)] dark:bg-[oklch(0.75_0.13_75/0.25)] dark:text-[oklch(0.87_0.1_80)]",
  "bg-[oklch(0.93_0.04_200)] text-[oklch(0.43_0.08_210)] dark:bg-[oklch(0.65_0.09_205/0.25)] dark:text-[oklch(0.85_0.07_200)]",
  "bg-[oklch(0.93_0.04_350)] text-[oklch(0.47_0.16_355)] dark:bg-[oklch(0.65_0.15_355/0.25)] dark:text-[oklch(0.85_0.08_355)]",
  "bg-[oklch(0.94_0.05_45)] text-[oklch(0.5_0.14_40)] dark:bg-[oklch(0.7_0.14_45/0.25)] dark:text-[oklch(0.86_0.09_50)]",
  "bg-[oklch(0.93_0.03_270)] text-[oklch(0.43_0.1_270)] dark:bg-[oklch(0.62_0.08_270/0.25)] dark:text-[oklch(0.84_0.06_270)]"
];
var SIZES = {
  xs: "size-4 rounded-[0.3rem] text-[0.5625rem] [&_svg]:size-2.5",
  sm: "size-6 rounded-md text-xs [&_svg]:size-3.5",
  default: "size-8 rounded-md text-sm [&_svg]:size-4",
  lg: "size-10 rounded-lg text-base [&_svg]:size-5"
};
function agentTint(seed) {
  let hash = 2166136261;
  for (const char of seed) {
    hash ^= char.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash % TINTS.length;
}
function agentInitial(name) {
  const first = Array.from((name == null ? void 0 : name.trim()) ?? "")[0] ?? "";
  return first.toLocaleUpperCase();
}
function AgentAvatar({ name, size = "default", className }) {
  const initial = agentInitial(name);
  const tint = initial ? agentTint((name == null ? void 0 : name.trim()) ?? "") : void 0;
  return (0, import_jsx_runtime.jsx)("span", { "aria-hidden": "true", "data-slot": "agent-avatar", "data-tint": tint, className: cn("inline-flex shrink-0 items-center justify-center leading-none font-semibold select-none", SIZES[size], tint === void 0 ? "bg-muted text-muted-foreground" : TINTS[tint], className), children: initial || (0, import_jsx_runtime.jsx)(Bot, {}) });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/agent-picker.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var defaultAgentPickerLabels = {
  switch: "Chatting with {name}; choose another agent",
  field: "Agent: {name}",
  withStatus: "{name}, {status}",
  chooseFor: "Chat with",
  startWith: "Start a new conversation with",
  boundHint: "A conversation stays with its agent; choosing another starts a new conversation.",
  modeHint: "Lists the enabled agents and says why one cannot answer you now. Answers run on a runner: the first reply waits for one to take it, usually a few seconds.",
  models: "Models",
  runnerAgents: "Agents",
  modelPlaceholder: "Choose a model",
  modelSwitch: "Chatting with {name} ({service}); choose a model or agent",
  modelHint: "Choose an online model to chat with.",
  mixedHint: "Choose an online model or an Agent on a runner to chat with.",
  search: "Search models or agents…",
  noResults: "No matches found",
  empty: "No agent you may chat with",
  none: "No agent",
  unknown: "Unknown agent",
  placeholder: "Choose an agent",
  myDefault: "My default",
  systemDefault: "System default",
  personal: "Personal runners only",
  temporary: "Temporary",
  availability: {
    online: "Online",
    agentMissing: "Deleted",
    agentArchived: "Not enabled",
    forbidden: "Not available to you",
    noModel: "Configure a chat model first",
    noRunner: "No runner online, cannot be chosen",
    othersPersonal: "Only others' personal runners have it"
  }
};
function labelsOf(labels) {
  return labels ? { ...defaultAgentPickerLabels, ...labels } : defaultAgentPickerLabels;
}
var TONE = {
  grey: "bg-muted text-muted-foreground",
  blue: "bg-blue-500/10 text-blue-700 dark:text-blue-300",
  violet: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
  amber: "bg-amber-500/10 text-amber-700 dark:text-amber-300"
};
function AgentTag({ tone, className, ...props }) {
  return (0, import_jsx_runtime2.jsx)(Badge, { "data-size": "sm", variant: "secondary", "data-tone": tone, className: cn("font-normal", TONE[tone], className), ...props });
}
function availabilityText(availability, words) {
  return availability.online ? words.availability.online : words.availability[availability.reason ?? "noRunner"];
}
function AvailabilityDot({ availability, className, labels }) {
  const label = availabilityText(availability, labelsOf(labels));
  return (0, import_jsx_runtime2.jsx)("span", { role: "img", "aria-label": label, title: label, "data-online": availability.online ? "true" : "false", className: cn("inline-block size-2 shrink-0 rounded-full", availability.online ? "bg-green-500" : "bg-muted-foreground/40", className) });
}
function AgentTags({ agent, labels }) {
  const words = labelsOf(labels);
  return (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [agent.isMyDefault ? (0, import_jsx_runtime2.jsx)(AgentTag, { tone: "blue", children: words.myDefault }) : agent.isSystemDefault ? (0, import_jsx_runtime2.jsx)(AgentTag, { tone: "grey", children: words.systemDefault }) : null, agent.personalOnly ? (0, import_jsx_runtime2.jsx)(AgentTag, { tone: "violet", children: words.personal }) : null] });
}
function AgentIdentity({ name, label, availability, labels, className, nameClassName, ringClassName = "ring-background" }) {
  const text = label ?? name ?? "";
  return (0, import_jsx_runtime2.jsxs)("span", { className: cn("inline-flex min-w-0 items-center gap-1.5", className), children: [(0, import_jsx_runtime2.jsxs)("span", { className: "relative inline-flex shrink-0", children: [(0, import_jsx_runtime2.jsx)(AgentAvatar, { name, size: "xs" }), availability ? (0, import_jsx_runtime2.jsx)(AvailabilityDot, { availability, ...labels ? { labels } : {}, className: cn("absolute -right-0.5 -bottom-0.5 ring-2", ringClassName) }) : null] }), (0, import_jsx_runtime2.jsx)("span", { className: cn("truncate", nameClassName), title: text, children: text })] });
}
function format(template, values) {
  return template.replace(/\{(\w+)\}/g, (match, key) => key in values ? values[key] ?? match : match);
}
function defaultName(agent) {
  return agent.name;
}
var FIELD_TRIGGER = "flex h-8 w-full min-w-0 items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-left text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40";
var TOOLBAR_TRIGGER = "flex max-w-44 min-w-0 items-center gap-1.5 rounded-md px-1 py-0.5 text-xs text-muted-foreground hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 @md:max-w-64";
function AgentPicker({ agents, value, onSelect, models, appearance = "field", shown, bound = false, showHint, agentName = defaultName, labels, noneOption, placeholder, id, disabled, className, align = "start", "data-testid": testId = "agent-picker" }) {
  var _a;
  const words = labelsOf(labels);
  const toolbar = appearance === "toolbar";
  const [query, setQuery] = (0, import_react.useState)("");
  const searchRef = (0, import_react.useRef)(null);
  const search = models ? query.trim().toLocaleLowerCase() : "";
  const matches = (text) => text.toLocaleLowerCase().includes(search);
  const offered = models ? agents.filter((agent) => matches(`${agentName(agent) ?? ""} ${agent.description ?? ""}`)) : agents;
  const modelOptions = (models == null ? void 0 : models.services.flatMap((service) => service.models.filter((model) => model.kind === "chat").map((model) => ({
    service,
    model,
    name: model.label || model.value
  })))) ?? [];
  const selectedModel = modelOptions.find(({ service, model }) => {
    var _a2;
    return service.name === ((_a2 = models == null ? void 0 : models.value) == null ? void 0 : _a2.modelService) && model.value === models.value.model;
  });
  const offeredModels = modelOptions.filter(({ service, model, name: name2 }) => matches(`${name2} ${model.value} ${service.title}`));
  const modelGroups = (models == null ? void 0 : models.services.flatMap((service) => {
    const options = offeredModels.filter((option) => option.service === service);
    return options.length > 0 ? [{ service, options }] : [];
  })) ?? [];
  const modelTrigger = Boolean(models && (models.value || !value && !shown));
  const chosen = agents.find((agent) => agent.id === value) ?? null;
  const empty = !toolbar && !shown && value === null && !noneOption;
  const fieldName = value === null ? (noneOption == null ? void 0 : noneOption.label) ?? null : !chosen && !toolbar ? words.unknown : null;
  const shownName = shown ? shown.name : chosen ? agentName(chosen) : null;
  const name = empty ? placeholder ?? words.placeholder : shownName ?? fieldName ?? words.none;
  const availability = shown ? shown.availability : chosen == null ? void 0 : chosen.availability;
  const subject = availability ? format(words.withStatus, {
    name,
    status: availabilityText(availability, words)
  }) : name;
  const avatarless = !toolbar && !shown && !chosen;
  const summary = modelTrigger && selectedModel ? (_a = models == null ? void 0 : models.summary) == null ? void 0 : _a.call(models) : null;
  return (0, import_jsx_runtime2.jsxs)(DropdownMenu, { modal: !models, onOpenChange: (open) => {
    if (!open)
      setQuery("");
  }, onOpenChangeComplete: (open) => {
    if (open && models)
      queueMicrotask(() => {
        var _a2;
        return (_a2 = searchRef.current) == null ? void 0 : _a2.focus();
      });
  }, children: [(0, import_jsx_runtime2.jsxs)(DropdownMenuTrigger, { disabled: disabled ?? false, render: (0, import_jsx_runtime2.jsx)("button", { type: "button", id, className: cn(toolbar ? TOOLBAR_TRIGGER : FIELD_TRIGGER, className, toolbar && modelTrigger && "h-auto min-h-7 max-w-full @md:max-w-full"), "aria-label": modelTrigger ? selectedModel ? [
    format(words.modelSwitch, {
      name: selectedModel.name,
      service: selectedModel.service.title
    }),
    summary == null ? void 0 : summary.label
  ].filter(Boolean).join("; ") : words.modelPlaceholder : format(toolbar ? words.switch : words.field, {
    name: subject
  }), "data-appearance": appearance, "data-testid": testId }), children: [modelTrigger ? (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsx)(Sparkles, { className: "size-3.5 shrink-0 text-muted-foreground", "aria-hidden": "true" }), (0, import_jsx_runtime2.jsx)("span", { "data-testid": "agent-picker-model-name", className: cn(toolbar ? "min-w-0 whitespace-normal [overflow-wrap:anywhere]" : "min-w-0 truncate", toolbar ? "font-medium text-foreground" : "flex-1", !selectedModel && "text-muted-foreground"), children: (selectedModel == null ? void 0 : selectedModel.name) ?? words.modelPlaceholder }), summary ? (0, import_jsx_runtime2.jsxs)("span", { className: "shrink-0 whitespace-nowrap text-muted-foreground", "aria-hidden": "true", title: summary.label, "data-testid": "agent-picker-model-summary", children: ["· ", summary.text] }) : null] }) : avatarless ? (0, import_jsx_runtime2.jsx)("span", { className: cn("min-w-0 flex-1 truncate", empty && "text-muted-foreground"), title: name, children: name }) : (0, import_jsx_runtime2.jsx)(AgentIdentity, {
    name: shownName,
    label: name,
    availability: availability ?? null,
    labels: words,
    // The composer's toolbar sits on a card; a field on the page or a dialog.
    ringClassName: toolbar ? "ring-card" : "ring-background",
    ...toolbar ? { nameClassName: "font-medium text-foreground" } : { className: "flex-1" }
  }), toolbar && !modelTrigger && (shown == null ? void 0 : shown.temporary) ? (0, import_jsx_runtime2.jsx)(AgentTag, { tone: "amber", children: words.temporary }) : null, (0, import_jsx_runtime2.jsx)(ChevronDown, { className: toolbar ? "size-3.5 shrink-0" : "pointer-events-none size-4 shrink-0 text-muted-foreground", "aria-hidden": "true" })] }), (0, import_jsx_runtime2.jsxs)(
    DropdownMenuContent,
    {
      // Portaled clicks still bubble through React; the composer addon must not steal the search focus.
      onClick: (event) => event.stopPropagation(),
      align,
      className: cn(models && "flex flex-col overflow-hidden", toolbar ? (models == null ? void 0 : models.renderSettings) ? "w-max min-w-80 max-w-(--available-width)" : "w-72 max-w-(--available-width)" : "w-auto max-w-[min(var(--container-sm),var(--available-width))] min-w-(--anchor-width)"),
      children: [models ? (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsxs)("div", { className: "flex shrink-0 items-center gap-1.5 px-1.5 py-1", children: [(0, import_jsx_runtime2.jsx)(Search, { className: "size-3.5 shrink-0 text-muted-foreground", "aria-hidden": "true" }), (0, import_jsx_runtime2.jsx)(Input, { ref: searchRef, type: "search", "aria-label": words.search, placeholder: words.search, value: query, onChange: (event) => setQuery(event.target.value), onKeyDown: (event) => {
        var _a2;
        if (event.key === "Escape" || event.key === "Tab")
          return;
        event.stopPropagation();
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          const items = (_a2 = event.currentTarget.closest('[role="menu"]')) == null ? void 0 : _a2.querySelectorAll('[role="menuitem"]:not([aria-disabled="true"])');
          const item = event.key === "ArrowUp" ? items == null ? void 0 : items[items.length - 1] : items == null ? void 0 : items[0];
          item == null ? void 0 : item.focus();
        }
      }, className: "h-7 w-full min-w-0 rounded-sm border-0 bg-transparent px-0 py-0 text-base shadow-none outline-none md:text-xs dark:bg-transparent placeholder:text-muted-foreground focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring/50" })] }), (0, import_jsx_runtime2.jsx)(DropdownMenuSeparator, { className: "shrink-0" })] }) : null, (0, import_jsx_runtime2.jsxs)("div", { "data-slot": "agent-picker-options", className: models ? "min-h-0 max-h-96 overflow-x-hidden overflow-y-auto [&_[data-slot=dropdown-menu-separator]]:mx-0" : void 0, children: [(0, import_jsx_runtime2.jsxs)(DropdownMenuGroup, { children: [!models || bound ? (0, import_jsx_runtime2.jsx)(DropdownMenuLabel, { children: bound ? words.startWith : words.chooseFor }) : null, noneOption ? (0, import_jsx_runtime2.jsxs)(DropdownMenuItem, { onClick: noneOption.onSelect, "data-agent": "", children: [(0, import_jsx_runtime2.jsx)("span", { className: "min-w-0 flex-1 truncate", children: noneOption.label }), !bound && value === null && !(models == null ? void 0 : models.value) ? (0, import_jsx_runtime2.jsx)(Check, { className: "size-3.5", "aria-hidden": "true" }) : null] }) : null, offered.length === 0 && (!models || offeredModels.length === 0) ? (0, import_jsx_runtime2.jsx)(DropdownMenuItem, { disabled: true, children: models ? words.noResults : words.empty }) : null] }), models && offeredModels.length > 0 ? (0, import_jsx_runtime2.jsxs)(DropdownMenuGroup, { children: [agents.length > 0 ? (0, import_jsx_runtime2.jsx)(DropdownMenuLabel, { className: "text-foreground", children: words.models }) : null, modelGroups.map(({ service, options }) => (0, import_jsx_runtime2.jsxs)(DropdownMenuGroup, { className: "not-first:mt-1.5", children: [(0, import_jsx_runtime2.jsx)(DropdownMenuLabel, { className: "truncate font-normal", title: service.title, children: service.title }), options.map(({ model, name: modelName }) => {
        var _a2;
        const ref = {
          modelService: service.name,
          model: model.value
        };
        const selected = !bound && (selectedModel == null ? void 0 : selectedModel.service.name) === service.name && selectedModel.model.value === model.value;
        const settings = (_a2 = models.renderSettings) == null ? void 0 : _a2.call(models, ref);
        return (0, import_jsx_runtime2.jsxs)("div", { "data-model-option": model.value, children: [(0, import_jsx_runtime2.jsxs)(DropdownMenuItem, { disabled: models.disabled ?? false, closeOnClick: !settings, onClick: () => models.onSelect(ref), "aria-label": `${modelName} ${service.title}`, "data-model-service": service.name, "data-model": model.value, className: "pl-4", children: [(0, import_jsx_runtime2.jsx)("span", { className: "min-w-0 flex-1 truncate", title: modelName, children: modelName }), (0, import_jsx_runtime2.jsx)("span", { className: "inline-flex size-3.5 shrink-0 items-center justify-center", children: selected ? (0, import_jsx_runtime2.jsx)(Check, { className: "size-3.5", "aria-hidden": "true" }) : null })] }), selected ? settings : null] }, JSON.stringify([service.name, model.value]));
      })] }, service.name))] }) : null, models && offeredModels.length > 0 && offered.length > 0 ? (0, import_jsx_runtime2.jsx)(DropdownMenuSeparator, {}) : null, (0, import_jsx_runtime2.jsxs)(DropdownMenuGroup, { children: [models && offered.length > 0 ? (0, import_jsx_runtime2.jsx)(DropdownMenuLabel, { className: "text-foreground", children: words.runnerAgents }) : null, offered.map((agent) => (0, import_jsx_runtime2.jsxs)(DropdownMenuItem, {
        // An agent that cannot answer the viewer now says why and cannot be picked.
        disabled: !agent.availability.online && agent.id !== value,
        onClick: () => onSelect(agent.id),
        "data-agent": agent.id,
        className: "items-start",
        children: [(0, import_jsx_runtime2.jsx)(AgentAvatar, { name: agentName(agent), size: "xs" }), (0, import_jsx_runtime2.jsxs)("span", { className: "flex min-w-0 flex-1 flex-col", children: [(0, import_jsx_runtime2.jsx)("span", { className: "truncate", children: agentName(agent) ?? words.none }), agent.description ? (0, import_jsx_runtime2.jsx)("span", { className: "truncate text-xs text-muted-foreground", children: agent.description }) : null, agent.availability.online ? null : (0, import_jsx_runtime2.jsx)("span", { className: "truncate text-xs text-muted-foreground", children: availabilityText(agent.availability, words) })] }), (0, import_jsx_runtime2.jsx)(AgentTags, { agent, labels: words }), (0, import_jsx_runtime2.jsx)(AvailabilityDot, { availability: agent.availability, labels: words }), !bound && !(models == null ? void 0 : models.value) && value === agent.id ? (0, import_jsx_runtime2.jsx)(Check, { className: "size-3.5", "aria-hidden": "true" }) : null]
      }, agent.id))] })] }), showHint ?? toolbar ? (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsx)(DropdownMenuSeparator, { className: "shrink-0" }), (0, import_jsx_runtime2.jsx)("p", { className: "shrink-0 px-2 py-1 text-xs text-muted-foreground", children: bound ? words.boundHint : models ? agents.length > 0 ? words.mixedHint : words.modelHint : words.modeHint })] }) : null]
    }
  )] });
}

export {
  AgentAvatar,
  AgentTag,
  AvailabilityDot,
  AgentPicker
};
//# sourceMappingURL=chunk-6ZK3WAET.js.map
