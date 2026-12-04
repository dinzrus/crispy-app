import {
  AgentPicker
} from "./chunk-6ZK3WAET.js";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  formatCost,
  formatTokens
} from "./chunk-UWD2XZPK.js";
import {
  useAgentText
} from "./chunk-ETVVPCUD.js";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "./chunk-MUB5NSZ7.js";
import "./chunk-YGNYN3QR.js";
import {
  PREFERRED_EFFORTS
} from "./chunk-2FXJID7H.js";
import {
  AgTag
} from "./chunk-B27ULSZJ.js";
import "./chunk-2AEGJMMZ.js";
import {
  Field,
  FieldDescription,
  FieldLabel
} from "./chunk-GCV4F7TI.js";
import "./chunk-OYFAT4QU.js";
import {
  AgLoadError
} from "./chunk-Z2ND5UWY.js";
import "./chunk-PFT2F2AY.js";
import {
  PageContainer,
  PageHeader
} from "./chunk-D4F6KA43.js";
import "./chunk-2EWUZALA.js";
import {
  Skeleton
} from "./chunk-3NAL7OK5.js";
import {
  useAgentsApi
} from "./chunk-OXKW4RZU.js";
import "./chunk-VT6DK67T.js";
import "./chunk-MC4DWAH6.js";
import "./chunk-QHUJBAPK.js";
import "./chunk-IBOS5OVG.js";
import "./chunk-NLW2K27X.js";
import "./chunk-EU4FQC6R.js";
import "./chunk-TZHG5GQ5.js";
import "./chunk-2JZKZ3K3.js";
import "./chunk-OBX4FE2X.js";
import "./chunk-2BD7M7UY.js";
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-2Y4YY6PP.js";
import "./chunk-NODYUJX3.js";
import "./chunk-3QVSVXQE.js";
import "./chunk-OF6TMT5X.js";
import "./chunk-ZVW3UY4E.js";
import "./chunk-4TROLXU5.js";
import "./chunk-6Q4QJ4QW.js";
import "./chunk-J5M4I3KQ.js";
import "./chunk-AA7ZCIPW.js";
import "./chunk-ZEFR6O4P.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-46SCIE4L.js";
import "./chunk-2JVJMQZO.js";
import "./chunk-3FPHE4II.js";
import {
  usePreferenceSections
} from "./chunk-ILRJQLHX.js";
import "./chunk-VAHZ5Q3O.js";
import {
  chatKeys,
  useChatAgents,
  useChatApi
} from "./chunk-AR7TKKFO.js";
import "./chunk-RLPP4SRK.js";
import "./chunk-KHZXR2QF.js";
import "./chunk-FZCILYX7.js";
import "./chunk-DUFL22DQ.js";
import "./chunk-42UAENNV.js";
import {
  useNotify
} from "./chunk-U2WZXX4Z.js";
import "./chunk-T5AM4V2L.js";
import "./chunk-MFOQNEN6.js";
import {
  agentsKeys
} from "./chunk-3H2N5UFO.js";
import "./chunk-PYLN743F.js";
import "./chunk-65DZRW64.js";
import "./chunk-GAIP74ZH.js";
import "./chunk-K7EEFBYZ.js";
import "./chunk-EEA3677S.js";
import "./chunk-CVDRQ7NQ.js";
import "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import "./chunk-RKW2L25S.js";
import "./chunk-NLKZUZEC.js";
import "./chunk-OW2RBYZA.js";
import "./chunk-YKQCI5MW.js";
import "./chunk-Y4YCJFYT.js";
import "./chunk-TIW5G2LZ.js";
import "./chunk-3GCBF4TM.js";
import "./chunk-YNMB35EM.js";
import "./chunk-4UHXERBE.js";
import "./chunk-3F5WKFPA.js";
import "./chunk-W6Y7MVLX.js";
import "./chunk-2QL3ZOJ5.js";
import "./chunk-QSZXY45J.js";
import "./chunk-A24SJTFL.js";
import "./chunk-TTCQWARG.js";
import "./chunk-5KZEB4BS.js";
import "./chunk-MVBGH4SV.js";
import {
  useAuthentication
} from "./chunk-BHHZZKQF.js";
import "./chunk-2P42ZE4E.js";
import "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import "./chunk-XUQURBZE.js";
import "./chunk-KBOLBU3X.js";
import "./chunk-LTCDQ2QN.js";
import {
  useMutation,
  useQuery,
  useQueryClient
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-YXE6DXVM.js";
import {
  useLocale,
  useTranslation
} from "./chunk-JDB2SGBJ.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/me/index.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/availability-dot.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function AvailabilityDot({ availability, className }) {
  const { t } = useTranslation();
  const label = availability.online ? t("chat.availability.online") : t(`chat.availability.${availability.reason ?? "noRunner"}`);
  return (0, import_jsx_runtime.jsx)("span", { role: "img", "aria-label": label, title: label, "data-online": availability.online ? "true" : "false", className: cn("inline-block size-2 shrink-0 rounded-full", availability.online ? "bg-[oklch(0.65_0.16_150)]" : "bg-muted-foreground/40", className) });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/profile/default-agent.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/hooks/use-agent-picker-labels.js
var import_react = __toESM(require_react(), 1);
var AVAILABILITY = [
  "online",
  "agentMissing",
  "agentArchived",
  "forbidden",
  "noModel",
  "noRunner",
  "othersPersonal"
];
function useAgentPickerLabels(field) {
  const { t } = useTranslation();
  return (0, import_react.useMemo)(() => ({
    switch: `${field}: {name}`,
    field: `${field}: {name}`,
    unknown: t("chat.agents.unknown"),
    placeholder: t("chat.agents.placeholder"),
    chooseFor: t("chat.agents.chooseFor"),
    empty: t("chat.agents.empty"),
    none: t("chat.agents.none"),
    myDefault: t("chat.agents.myDefault"),
    systemDefault: t("chat.agents.systemDefault"),
    personal: t("chat.agents.personalOnly"),
    modeHint: t("chat.agents.hint"),
    availability: Object.fromEntries(AVAILABILITY.map((key) => [key, t(`chat.availability.${key}`)]))
  }), [field, t]);
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/profile/default-agent.js
function DefaultAgentPreference() {
  const { t } = useTranslation();
  const api = useChatApi();
  const preferences = useQuery({
    queryKey: chatKeys.preferences,
    queryFn: () => api.preferences(),
    retry: false
  });
  const agents = useChatAgents();
  if (preferences.isError || agents.isError)
    return (0, import_jsx_runtime2.jsx)(AgLoadError, { title: t("chatProfile.loadFailed"), error: preferences.error ?? agents.error, onRetry: () => {
      void preferences.refetch();
      void agents.refetch();
    } });
  if (!preferences.data || !agents.data)
    return (0, import_jsx_runtime2.jsx)(Skeleton, { className: "h-16", role: "status", "aria-label": t("common.loading") });
  return (0, import_jsx_runtime2.jsx)(DefaultAgentField, { preferences: preferences.data, agents: agents.data });
}
function DefaultAgentField({ preferences, agents }) {
  const { t } = useTranslation();
  const text = useAgentText();
  const api = useChatApi();
  const notify = useNotify();
  const queryClient = useQueryClient();
  const save = useMutation({
    mutationFn: (patch) => api.updatePreferences(patch),
    onSuccess: (next) => {
      queryClient.setQueryData(chatKeys.preferences, next);
      void queryClient.invalidateQueries({ queryKey: chatKeys.agents });
      notify.success(t("chatProfile.saved"));
    },
    onError: (error) => {
      void queryClient.invalidateQueries({ queryKey: chatKeys.preferences });
      notify.error(error);
    }
  });
  const labels = useAgentPickerLabels(t("chatProfile.defaultAgent"));
  const system = agents.find((agent) => agent.isSystemDefault) ?? null;
  const systemLabel = system ? t("chatProfile.systemDefaultNamed", { name: text.name(system) }) : t("chatProfile.systemDefault");
  const current = preferences.defaultAgentId && agents.some((agent) => agent.id === preferences.defaultAgentId) ? preferences.defaultAgentId : null;
  const chosen = agents.find((agent) => agent.id === current) ?? system;
  return (0, import_jsx_runtime2.jsxs)(Field, { "data-testid": "profile-agent", children: [(0, import_jsx_runtime2.jsx)(FieldLabel, { htmlFor: "ag-profile-default-agent", children: t("chatProfile.defaultAgent") }), (0, import_jsx_runtime2.jsx)(AgentPicker, { id: "ag-profile-default-agent", agents, value: current, ...current === null ? {
    shown: {
      name: null,
      availability: (system == null ? void 0 : system.availability) ?? null
    }
  } : {}, agentName: (agent) => text.name(agent), labels: { ...labels, none: systemLabel }, noneOption: {
    label: systemLabel,
    onSelect: () => {
      if (preferences.defaultAgentId !== null)
        save.mutate({ defaultAgentId: null });
    }
  }, onSelect: (agentId) => {
    if (agentId !== preferences.defaultAgentId)
      save.mutate({ defaultAgentId: agentId });
  }, disabled: save.isPending, className: "sm:w-64", "data-testid": "profile-default-agent" }), (0, import_jsx_runtime2.jsx)(FieldDescription, { className: "flex flex-wrap items-center gap-1.5", children: chosen ? (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsx)(AvailabilityDot, { availability: chosen.availability }), chosen.availability.online ? t("chat.availability.online") : t(`chat.availability.${chosen.availability.reason ?? "noRunner"}`), chosen.personalOnly ? (0, import_jsx_runtime2.jsx)(AgTag, { tone: "violet", children: t("chat.agents.personalOnly") }) : null] }) : t("chatProfile.noDefault") })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/profile/effort-preference.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var DEFAULT = "__default__";
function EffortPreference() {
  const { t } = useTranslation();
  const api = useChatApi();
  const notify = useNotify();
  const queryClient = useQueryClient();
  const preferences = useQuery({
    queryKey: chatKeys.preferences,
    queryFn: () => api.preferences(),
    retry: false
  });
  const save = useMutation({
    mutationFn: (effort) => api.updatePreferences({ effort }),
    onSuccess: (next) => {
      queryClient.setQueryData(chatKeys.preferences, next);
      notify.success(t("me.effort.saved"));
    },
    onError: (error) => {
      void queryClient.invalidateQueries({ queryKey: chatKeys.preferences });
      notify.error(error);
    }
  });
  if (preferences.isError)
    return (0, import_jsx_runtime3.jsx)(AgLoadError, { title: t("chatProfile.loadFailed"), error: preferences.error, onRetry: () => void preferences.refetch() });
  if (!preferences.data)
    return (0, import_jsx_runtime3.jsx)(Skeleton, { className: "h-9 sm:w-64", role: "status", "aria-label": t("common.loading") });
  const current = preferences.data.effort ?? DEFAULT;
  const items = [
    { value: DEFAULT, label: t("me.effort.default") },
    ...PREFERRED_EFFORTS.map((value) => ({
      value,
      label: t(`agents.effort.${value}`, { defaultValue: value })
    }))
  ];
  return (0, import_jsx_runtime3.jsxs)(Field, { "data-testid": "profile-effort", children: [(0, import_jsx_runtime3.jsx)(FieldLabel, { htmlFor: "ag-profile-effort", children: t("me.effort.label") }), (0, import_jsx_runtime3.jsxs)(Select, { items, value: current, disabled: save.isPending, onValueChange: (next) => {
    const effort = !next || next === DEFAULT ? null : next;
    if (effort !== (preferences.data.effort ?? null))
      save.mutate(effort);
  }, children: [(0, import_jsx_runtime3.jsx)(SelectTrigger, { id: "ag-profile-effort", className: "w-full sm:w-64", "data-testid": "profile-effort-select", children: (0, import_jsx_runtime3.jsx)(SelectValue, {}) }), (0, import_jsx_runtime3.jsx)(SelectContent, { children: items.map((item) => (0, import_jsx_runtime3.jsx)(SelectItem, { value: item.value, children: item.label }, item.value)) })] })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/me/index.js
function Section({ title, description, children, testId }) {
  return (0, import_jsx_runtime4.jsxs)(Card, { "data-testid": testId, children: [(0, import_jsx_runtime4.jsxs)(CardHeader, { children: [(0, import_jsx_runtime4.jsx)(CardTitle, { children: title }), description ? (0, import_jsx_runtime4.jsx)(CardDescription, { children: description }) : null] }), (0, import_jsx_runtime4.jsx)(CardContent, { children })] });
}
function MyRuntimes({ userId }) {
  const { t } = useTranslation();
  const api = useAgentsApi();
  const runners = useQuery({
    queryKey: agentsKeys.runners,
    queryFn: () => api.runners()
  });
  if (runners.isError)
    return (0, import_jsx_runtime4.jsx)(AgLoadError, { title: t("me.runtimes.loadFailed"), error: runners.error, onRetry: () => void runners.refetch() });
  if (!runners.data)
    return (0, import_jsx_runtime4.jsx)(Skeleton, { className: "h-12" });
  const mine = runners.data.filter((runner) => runner.ownerUserId === userId && runner.trust !== "team");
  if (!mine.length)
    return (0, import_jsx_runtime4.jsx)("p", { className: "text-sm text-muted-foreground", children: t("me.runtimes.none") });
  return (0, import_jsx_runtime4.jsx)("ul", { className: "divide-y rounded-md border", children: mine.map((runner) => (0, import_jsx_runtime4.jsxs)("li", { className: "flex items-center gap-3 px-3 py-2 text-sm", "data-testid": "me-runtime", children: [(0, import_jsx_runtime4.jsx)(AvailabilityDot, { availability: {
    online: runner.status === "online",
    reason: runner.status === "online" ? null : "noRunner",
    onlineRunners: runner.status === "online" ? 1 : 0
  } }), (0, import_jsx_runtime4.jsx)("span", { className: "min-w-0 flex-1 truncate font-medium", children: runner.name }), (0, import_jsx_runtime4.jsx)("span", { className: "text-muted-foreground", children: t(`me.runtimes.status.${runner.status}`, {
    defaultValue: runner.status
  }) }), runner.version ? (0, import_jsx_runtime4.jsx)("span", { className: "text-muted-foreground tabular-nums", children: runner.version }) : null] }, runner.id)) });
}
function MyUsage({ userId }) {
  const { t } = useTranslation();
  const api = useAgentsApi();
  const { locale } = useLocale();
  const query = { groupBy: "agent", userId };
  const usage = useQuery({
    queryKey: agentsKeys.usage(query),
    queryFn: () => api.usage(query)
  });
  if (usage.isError)
    return (0, import_jsx_runtime4.jsx)(AgLoadError, { title: t("me.usage.loadFailed"), error: usage.error, onRetry: () => void usage.refetch() });
  if (!usage.data)
    return (0, import_jsx_runtime4.jsx)(Skeleton, { className: "h-12" });
  const { totals } = usage.data;
  const figures = [
    [t("me.usage.runs"), new Intl.NumberFormat(locale).format(totals.runs)],
    [
      t("me.usage.tokens"),
      formatTokens(totals.inputTokens + totals.outputTokens, locale)
    ],
    [t("me.usage.cost"), formatCost(totals.cost, locale)]
  ];
  return (0, import_jsx_runtime4.jsx)("dl", { className: "grid grid-cols-3 gap-3", "data-testid": "me-usage", children: figures.map(([label, value]) => (0, import_jsx_runtime4.jsxs)("div", { className: "rounded-md border px-3 py-2", children: [(0, import_jsx_runtime4.jsx)("dt", { className: "text-xs text-muted-foreground", children: label }), (0, import_jsx_runtime4.jsx)("dd", { className: "text-lg font-semibold tabular-nums", children: value })] }, label)) });
}
function AgentPreferencesPage() {
  const { t } = useTranslation();
  const { session } = useAuthentication();
  const userId = (session == null ? void 0 : session.user.id) ?? null;
  const sections = usePreferenceSections();
  return (0, import_jsx_runtime4.jsxs)(PageContainer, { children: [(0, import_jsx_runtime4.jsx)(PageHeader, { title: t("me.title"), description: t("me.description") }), (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-col gap-4", children: [(0, import_jsx_runtime4.jsx)(Section, { testId: "me-default-agent", title: t("me.defaultAgent.title"), children: (0, import_jsx_runtime4.jsx)(DefaultAgentPreference, {}) }), (0, import_jsx_runtime4.jsx)(Section, { testId: "me-effort", title: t("me.effort.title"), description: t("me.effort.description"), children: (0, import_jsx_runtime4.jsx)(EffortPreference, {}) }), userId ? (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)(Section, { testId: "me-runtimes", title: t("me.runtimes.title"), description: t("me.runtimes.description"), children: (0, import_jsx_runtime4.jsx)(MyRuntimes, { userId }) }), (0, import_jsx_runtime4.jsx)(Section, { testId: "me-usage-section", title: t("me.usage.title"), description: t("me.usage.description"), children: (0, import_jsx_runtime4.jsx)(MyUsage, { userId }) })] }) : null, sections.map(({ key, component: Registered }) => (0, import_jsx_runtime4.jsx)(Registered, {}, key))] })] });
}
export {
  AgentPreferencesPage as default
};
//# sourceMappingURL=me-2G6BNNFB.js.map
