import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from "./chunk-VTCUXQML.js";
import {
  Badge,
  Label
} from "./chunk-Y4LJF3QJ.js";
import {
  Button,
  Input,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SettingsError,
  SettingsLoading
} from "./chunk-J7DYEUUH.js";
import {
  AuthorizationPage
} from "./chunk-2NE5CFDZ.js";
import {
  Tabs,
  TabsList,
  TabsTrigger
} from "./chunk-WZIM6742.js";
import "./chunk-EAWW7HH2.js";
import "./chunk-Y447CCHF.js";
import "./chunk-4ECSGUJR.js";
import "./chunk-BOCVUING.js";
import "./chunk-MC4DWAH6.js";
import "./chunk-DEUVDA5S.js";
import "./chunk-QHUJBAPK.js";
import "./chunk-IBOS5OVG.js";
import "./chunk-NLW2K27X.js";
import "./chunk-J3RXX2DV.js";
import "./chunk-2JZKZ3K3.js";
import "./chunk-2BD7M7UY.js";
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-JPU6OTG4.js";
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
  useLocalizedText
} from "./chunk-ZG3RMIH5.js";
import {
  AUTHORIZATION_NAMESPACE
} from "./chunk-XTU7SWA5.js";
import "./chunk-XW36FZX7.js";
import {
  useAuthorizationClient,
  useAuthorizationSettings
} from "./chunk-AASDBMAI.js";
import {
  DEFAULT_ACCESS_RULES,
  RESTRICTION_RULES,
  SHARING_RULES
} from "./chunk-3EGH5Q6J.js";
import {
  PERMISSION_CHECK_TAB
} from "./chunk-YKAMWMJJ.js";
import "./chunk-YID3WGYT.js";
import "./chunk-PYLN743F.js";
import "./chunk-65DZRW64.js";
import "./chunk-GAIP74ZH.js";
import "./chunk-K7EEFBYZ.js";
import "./chunk-EEA3677S.js";
import "./chunk-CVDRQ7NQ.js";
import "./chunk-TZX5Q67L.js";
import "./chunk-EYDVHQZ3.js";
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
import {
  Check,
  ChevronDown,
  X
} from "./chunk-LTCDQ2QN.js";
import {
  ApiClientError,
  useApiClient
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  Link,
  useResolvedPath,
  useSearchParams
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-YXE6DXVM.js";
import {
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

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/permission-check.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/permission-check-model.js
var checkResourceKey = (resource) => `${resource.type}:${resource.id}`;
function checkResources(catalog) {
  const seen = /* @__PURE__ */ new Set();
  const resources = [];
  for (const section of catalog.sections)
    for (const sub of section.subsections)
      for (const resource of sub.resources) {
        const key = checkResourceKey(resource);
        if (seen.has(key) || !resource.actions.length)
          continue;
        seen.add(key);
        resources.push({
          type: resource.type,
          id: resource.id,
          title: resource.title,
          section: section.title,
          actions: resource.actions.map(({ name, title }) => ({ name, title }))
        });
      }
  for (const collection of catalog.collections) {
    const key = checkResourceKey({
      type: "database.collection",
      id: collection.name
    });
    if (seen.has(key))
      continue;
    seen.add(key);
    resources.push({
      type: "database.collection",
      id: collection.name,
      title: collection.title ?? collection.name,
      section: {
        key: "settings.permissionCheck.tables",
        ns: AUTHORIZATION_NAMESPACE
      },
      actions: ["read", "create", "update", "delete"].map((name) => ({
        name,
        title: { key: `options.actions.${name}`, ns: AUTHORIZATION_NAMESPACE }
      }))
    });
  }
  return resources;
}
function matchedSources(decision) {
  const seen = /* @__PURE__ */ new Set();
  return decision.reasons.flatMap((reason) => {
    var _a;
    if (reason.code !== "GRANT_MATCHED")
      return [];
    const source = (_a = reason.details) == null ? void 0 : _a.source;
    if (!source || typeof source !== "object")
      return [];
    const plugin = Reflect.get(source, "plugin");
    const id = Reflect.get(source, "id");
    if (typeof plugin !== "string" || typeof id !== "string")
      return [];
    const key = `${plugin}:${id}`;
    if (seen.has(key))
      return [];
    seen.add(key);
    return [{ plugin, id }];
  });
}
function matchingRules(kind, rules, resource, action, holders) {
  const held = new Set(holders.map((subject) => `${subject.type}:${subject.id}`));
  return rules.filter((rule) => rule.resource.type === resource.type && (rule.resource.id === "*" || rule.resource.id === resource.id) && rule.actions.some((entry) => entry.action === action) && (!kind.subjects || (rule.subjects ?? []).some((subject) => held.has(`${subject.type}:${subject.id}`))));
}
var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var OPERATORS = {
  $eq: "=",
  $ne: "≠",
  $gt: ">",
  $gte: "≥",
  $lt: "<",
  $lte: "≤",
  $in: "in",
  $notIn: "not in"
};
function describeScopeFilter(node, operatorNames = {}) {
  const describe = (item, nested) => {
    if (!isRecord(item))
      return "";
    if (item.kind === "condition") {
      const path = Array.isArray(item.path) ? item.path.join(".") : "";
      const operator = String(item.operator);
      const name = OPERATORS[operator] ?? operatorNames[operator] ?? operator;
      return item.value === void 0 ? `${path} ${name}` : `${path} ${name} ${JSON.stringify(item.value)}`;
    }
    if (item.kind === "group" && Array.isArray(item.items)) {
      const parts = item.items.map((child) => describe(child, true)).filter(Boolean);
      const joined = parts.join(item.logic === "or" ? " or " : " and ");
      return nested && parts.length > 1 ? `(${joined})` : joined;
    }
    return "";
  };
  return describe(node, false);
}
function scopeDetails(decision, operatorNames = {}) {
  const conditions = decision.conditions;
  const checks = (conditions == null ? void 0 : conditions.type) === "composite" && Array.isArray(conditions.checks) ? conditions.checks : (conditions == null ? void 0 : conditions.type) === "database" && typeof conditions.collection === "string" ? [
    {
      resource: {
        type: "database.collection",
        id: conditions.collection
      },
      decision
    }
  ] : [];
  return checks.filter((check) => check.decision.effect === "conditional").map((check) => {
    var _a;
    const selections = check.decision.reasons.flatMap((reason) => {
      var _a2, _b;
      if (reason.code !== "SELECTION_EXPANDED")
        return [];
      const source = (_a2 = reason.details) == null ? void 0 : _a2.source;
      const selection = (_b = reason.details) == null ? void 0 : _b.selection;
      if (!isRecord(source) || typeof source.plugin !== "string" || typeof source.id !== "string" || !isRecord(selection) || typeof selection.type !== "string")
        return [];
      return [
        {
          source: { plugin: source.plugin, id: source.id },
          selection: {
            type: selection.type,
            ...typeof selection.key === "string" ? { key: selection.key } : {},
            ...Array.isArray(selection.ids) ? { ids: selection.ids } : {}
          }
        }
      ];
    });
    const scope = (_a = check.decision.conditions) == null ? void 0 : _a.scope;
    const described = isRecord(scope) ? describeScopeFilter(scope.root, operatorNames) : "";
    return {
      collection: check.resource.id,
      selections,
      ...described ? { conditions: described } : {}
    };
  });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/permission-check.js
var SURFACE = "inspector";
var RULE_KINDS = [DEFAULT_ACCESS_RULES, SHARING_RULES, RESTRICTION_RULES];
function PermissionCheckPage() {
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  const authz = useAuthorizationClient();
  const [params, setParams] = useSearchParams();
  const text = useLocalizedText();
  const settings = useAuthorizationSettings();
  const kinds = (0, import_react.useSyncExternalStore)(settings.checkSubjects.subscribe, settings.checkSubjects.list);
  const kind = kinds.find((entry) => entry.key === params.get("as"));
  const userId = (kind ? params.get("subject") : params.get("user")) ?? "";
  const mode = params.get("mode") === "check" ? "check" : "all";
  const [catalog, setCatalog] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    let active = true;
    authz.loadOptions(SURFACE).then((next) => {
      if (active)
        setCatalog(next);
    }, (next) => {
      if (active)
        setError(next);
    });
    return () => {
      active = false;
    };
  }, [authz]);
  const update = (values) => setParams((old) => {
    const next = new URLSearchParams(old);
    for (const [name, value] of Object.entries(values))
      if (value)
        next.set(name, value);
      else
        next.delete(name);
    return next;
  });
  return (0, import_jsx_runtime.jsxs)(AuthorizationPage, { tab: PERMISSION_CHECK_TAB, description: t("settings.permissionCheck.description"), children: [(0, import_jsx_runtime.jsx)(SettingsError, { error }), !catalog ? error ? null : (0, import_jsx_runtime.jsx)(SettingsLoading, {}) : (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col gap-6", children: [kinds.length > 0 && (0, import_jsx_runtime.jsx)(Tabs, { value: (kind == null ? void 0 : kind.key) ?? MEMBER_KIND, onValueChange: (next) => update({
    as: next === MEMBER_KIND ? void 0 : String(next),
    user: void 0,
    subject: void 0
  }), children: (0, import_jsx_runtime.jsxs)(TabsList, { "aria-label": t("settings.permissionCheck.subjectKind"), children: [(0, import_jsx_runtime.jsx)(TabsTrigger, { value: MEMBER_KIND, children: t("settings.permissionCheck.member") }), kinds.map((entry) => (0, import_jsx_runtime.jsx)(TabsTrigger, { value: entry.key, children: text(entry.title) }, entry.key))] }) }), kind ? (0, import_jsx_runtime.jsx)(import_react.Suspense, { fallback: (0, import_jsx_runtime.jsx)(SettingsLoading, {}), children: (0, import_jsx_runtime.jsx)(SubjectPicker, { kind, value: userId, onChange: (id) => update({ subject: id }) }) }) : (0, import_jsx_runtime.jsx)(UserPicker, { value: userId, onChange: (id) => update({ user: id }) }), userId ? (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [(0, import_jsx_runtime.jsx)(Tabs, { value: mode, onValueChange: (next) => {
    if (next === "all" || next === "check")
      update({ mode: next === "check" ? "check" : void 0 });
  }, children: (0, import_jsx_runtime.jsxs)(TabsList, { "aria-label": t("settings.permissionCheck.mode"), children: [(0, import_jsx_runtime.jsx)(TabsTrigger, { value: "all", children: t("settings.permissionCheck.all") }), (0, import_jsx_runtime.jsx)(TabsTrigger, { value: "check", children: t("settings.permissionCheck.one") })] }) }), (0, import_jsx_runtime.jsx)(UserAccess, { subject: { type: (kind == null ? void 0 : kind.type) ?? "user", id: userId }, catalog, mode, resource: params.get("resource") ?? "", action: params.get("action") ?? "", onPick: (resource, action) => update({ resource, action }) }, `${(kind == null ? void 0 : kind.type) ?? "user"}:${userId}`)] }) : (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted-foreground", children: t("settings.permissionCheck.pickUser") })] })] });
}
var MEMBER_KIND = "$member";
var pickerModules = /* @__PURE__ */ new WeakMap();
function SubjectPicker({ kind, value, onChange }) {
  let module = pickerModules.get(kind.picker);
  if (!module) {
    module = kind.picker();
    pickerModules.set(kind.picker, module);
  }
  return (0, import_react.createElement)((0, import_react.use)(module).default, { value, onChange });
}
function UserPicker({ value, onChange }) {
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  const text = useLocalizedText();
  const authz = useAuthorizationClient();
  const [chosen, setChosen] = (0, import_react.useState)();
  const [query, setQuery] = (0, import_react.useState)("");
  const [result, setResult] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  const search = query.trim();
  (0, import_react.useEffect)(() => {
    if (!value)
      return;
    if ((chosen == null ? void 0 : chosen.id) === value)
      return;
    let active = true;
    authz.resolveSubjects(SURFACE, "user", [value]).then((found) => {
      if (active)
        setChosen(found[0] ?? { id: value, title: value });
    }, () => {
      if (active)
        setChosen({ id: value, title: value });
    });
    return () => {
      active = false;
    };
  }, [authz, chosen == null ? void 0 : chosen.id, value]);
  (0, import_react.useEffect)(() => {
    if (value)
      return;
    let active = true;
    const timer = setTimeout(() => {
      authz.listSubjects(SURFACE, "user", {
        ...search ? { search } : {},
        page: 1,
        pageSize: 10
      }).then((page) => {
        if (!active)
          return;
        setError(void 0);
        setResult({ key: search, items: page.items });
      }, (next) => {
        if (active)
          setError(next);
      });
    }, 250);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [authz, search, value]);
  if (value)
    return (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-3 rounded-lg border px-4 py-3", children: [(0, import_jsx_runtime.jsxs)("div", { className: "min-w-0", children: [(0, import_jsx_runtime.jsx)("div", { className: "text-xs text-muted-foreground", children: t("settings.permissionCheck.user") }), (0, import_jsx_runtime.jsx)("div", { className: "truncate font-medium", "data-slot": "checked-user", children: (chosen == null ? void 0 : chosen.id) === value ? text(chosen.title) : value }), (chosen == null ? void 0 : chosen.id) === value && chosen.description !== void 0 && (0, import_jsx_runtime.jsx)("div", { className: "truncate text-xs text-muted-foreground", children: text(chosen.description) })] }), (0, import_jsx_runtime.jsx)(Button, { type: "button", variant: "outline", size: "sm", className: "ms-auto", onClick: () => {
      setChosen(void 0);
      onChange(void 0);
    }, children: t("settings.permissionCheck.changeUser") })] });
  return (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col gap-2", children: [(0, import_jsx_runtime.jsx)(Label, { htmlFor: "permission-check-user", children: t("settings.permissionCheck.user") }), (0, import_jsx_runtime.jsx)(Input, { id: "permission-check-user", type: "search", value: query, placeholder: t("settings.permissionCheck.searchUser"), onChange: (event) => setQuery(event.target.value) }), (0, import_jsx_runtime.jsx)(SettingsError, { error }), !result || result.key !== search ? error ? null : (0, import_jsx_runtime.jsx)(SettingsLoading, {}) : result.items.length === 0 ? (0, import_jsx_runtime.jsx)("p", { className: "py-4 text-sm text-muted-foreground", children: t("settings.permissionCheck.noUsers") }) : (0, import_jsx_runtime.jsx)("ul", { className: "max-h-72 divide-y overflow-y-auto rounded-lg border", children: result.items.map((item) => (0, import_jsx_runtime.jsx)("li", { children: (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "flex w-full flex-col items-start px-3 py-2 text-start hover:bg-muted", onClick: () => {
    setChosen(item);
    onChange(item.id);
  }, children: [(0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium", children: text(item.title) }), item.description !== void 0 && (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted-foreground", children: text(item.description) })] }) }, item.id)) })] });
}
function UserAccess({ subject, catalog, mode, resource, action, onPick }) {
  var _a;
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  const text = useLocalizedText();
  const authz = useAuthorizationClient();
  const [configured, setConfigured] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    let active = true;
    authz.inspectConfigured(subject).then((next) => {
      if (active)
        setConfigured(next);
    }, (next) => {
      if (active)
        setError(next);
    });
    return () => {
      active = false;
    };
  }, [authz, subject]);
  const roleTitle = (key) => {
    var _a2;
    const set = (_a2 = configured == null ? void 0 : configured.sets) == null ? void 0 : _a2.find((item) => item.key === key);
    return (set == null ? void 0 : set.title) === void 0 ? key : text(set.title);
  };
  if (error)
    return (0, import_jsx_runtime.jsx)(SettingsError, { error });
  if (!configured)
    return (0, import_jsx_runtime.jsx)(SettingsLoading, {});
  return (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col gap-6", children: [(0, import_jsx_runtime.jsxs)("section", { className: "flex flex-col gap-2", children: [(0, import_jsx_runtime.jsx)("h3", { className: "text-sm font-medium", children: t("settings.permissionCheck.roles") }), configured.unrestricted && (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted-foreground", children: t("settings.permissionCheck.unrestricted") }), ((_a = configured.sets) == null ? void 0 : _a.length) ? (0, import_jsx_runtime.jsx)("ul", { className: "flex flex-wrap gap-1.5", "data-slot": "checked-roles", children: configured.sets.map((set) => (0, import_jsx_runtime.jsx)("li", { children: (0, import_jsx_runtime.jsx)(Badge, { variant: "secondary", children: roleTitle(set.key) }) }, set.key)) }) : (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted-foreground", children: t("settings.permissionCheck.noRoles") })] }), configured.credential ? (0, import_jsx_runtime.jsx)(CredentialSummary, { credential: configured.credential }) : null, mode === "all" ? (0, import_jsx_runtime.jsx)(AllPermissions, { subject, catalog, roleTitle }) : (0, import_jsx_runtime.jsx)(CheckOne, { subject, catalog, configured, roleTitle, resource, action, onPick })] });
}
function useSourceLabel(roleTitle) {
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  return (decision) => {
    const sources = matchedSources(decision);
    const roles = sources.filter((source) => source.plugin === "permission-sets").map((source) => roleTitle(source.id));
    const rules = sources.filter((source) => source.plugin !== "permission-sets");
    return [
      ...roles.length ? [t("settings.permissionCheck.fromRoles", { roles: roles.join(", ") })] : [],
      ...rules.length ? [
        t("settings.permissionCheck.fromRules", {
          rules: rules.map((source) => source.id).join(", ")
        })
      ] : []
    ].join(" · ");
  };
}
function AllPermissions({ subject, catalog, roleTitle }) {
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  const text = useLocalizedText();
  const authz = useAuthorizationClient();
  const source = useSourceLabel(roleTitle);
  const resources = (0, import_react.useMemo)(() => checkResources(catalog), [catalog]);
  const [inspections, setInspections] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    let active = true;
    const checks = resources.flatMap((resource) => resource.actions.map((entry) => ({
      resource: { type: resource.type, id: resource.id },
      action: entry.name
    })));
    void (async () => {
      try {
        const found = /* @__PURE__ */ new Map();
        for (let start = 0; start < checks.length; start += 100)
          for (const inspection of await authz.inspectBatch(subject, checks.slice(start, start + 100)))
            found.set(`${checkResourceKey(inspection.resource)}.${inspection.action}`, inspection);
        if (active)
          setInspections(found);
      } catch (next) {
        if (active)
          setError(next);
      }
    })();
    return () => {
      active = false;
    };
  }, [authz, resources, subject]);
  if (error)
    return (0, import_jsx_runtime.jsx)(SettingsError, { error });
  if (!inspections)
    return (0, import_jsx_runtime.jsx)(SettingsLoading, {});
  const rows = resources.map((resource) => ({
    resource,
    allowed: resource.actions.flatMap((entry) => {
      const inspection = inspections.get(`${checkResourceKey(resource)}.${entry.name}`);
      return inspection && inspection.decision.effect !== "deny" ? [{ entry, inspection }] : [];
    })
  })).filter((row) => row.allowed.length);
  return (0, import_jsx_runtime.jsxs)("section", { className: "flex flex-col gap-2", children: [(0, import_jsx_runtime.jsx)("h3", { className: "text-sm font-medium", children: t("settings.permissionCheck.allowed") }), rows.length === 0 ? (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted-foreground", children: t("settings.permissionCheck.nothing") }) : (0, import_jsx_runtime.jsx)("ul", { className: "divide-y rounded-lg border", "data-slot": "allowed-list", children: rows.map(({ resource, allowed }) => (0, import_jsx_runtime.jsxs)("li", { className: "flex flex-col gap-1.5 px-4 py-3", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-baseline gap-2", children: [(0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: text(resource.title) }), (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted-foreground", children: text(resource.section) })] }), (0, import_jsx_runtime.jsx)("ul", { className: "flex flex-col gap-1 text-sm", children: allowed.map(({ entry, inspection }) => (0, import_jsx_runtime.jsxs)("li", { className: "flex flex-wrap gap-x-2", children: [(0, import_jsx_runtime.jsx)("span", { children: text(entry.title) }), inspection.decision.effect === "conditional" && (0, import_jsx_runtime.jsx)(ScopeBadge, { decision: inspection.decision, catalog, roleTitle }), (0, import_jsx_runtime.jsx)("span", { className: "text-muted-foreground", children: source(inspection.decision) })] }, entry.name)) })] }, checkResourceKey(resource))) })] });
}
function ScopeBadge({ decision, catalog, roleTitle }) {
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  const text = useLocalizedText();
  const details = scopeDetails(decision, {
    $empty: t("settings.permissionFilter.operators.$empty"),
    $notEmpty: t("settings.permissionFilter.operators.$notEmpty"),
    $includes: t("settings.permissionFilter.operators.$includes")
  });
  const label = t("settings.permissionCheck.withinScope");
  if (!details.length)
    return (0, import_jsx_runtime.jsx)(Badge, { variant: "outline", children: label });
  const tableTitle = (name) => {
    const found = catalog.collections.find((collection) => collection.name === name);
    return (found == null ? void 0 : found.title) ? text(found.title) : name;
  };
  const selectionLabel = (selection) => {
    var _a, _b;
    return selection.type === "all" ? t("settings.defaultAccess.all") : selection.type === "records" ? t("settings.defaultAccess.records", {
      count: ((_a = selection.ids) == null ? void 0 : _a.length) ?? 0
    }) : selection.type === "recordAccess" && selection.key ? text(((_b = catalog.recordAccess.find((entry) => entry.key === selection.key)) == null ? void 0 : _b.title) ?? selection.key) : selection.type;
  };
  return (0, import_jsx_runtime.jsxs)(Popover, { children: [(0, import_jsx_runtime.jsxs)(PopoverTrigger, { render: (0, import_jsx_runtime.jsx)("button", { type: "button", "data-slot": "permission-scope", className: "inline-flex h-5 items-center gap-0.5 rounded-4xl border border-border px-2 text-xs font-medium underline-offset-4 hover:bg-muted hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none" }), children: [label, (0, import_jsx_runtime.jsx)(ChevronDown, { "aria-hidden": true, className: "size-3" })] }), (0, import_jsx_runtime.jsxs)(PopoverContent, { align: "start", className: "w-80", children: [(0, import_jsx_runtime.jsx)("div", { className: "font-medium", children: t("settings.permissionCheck.scopeTitle") }), (0, import_jsx_runtime.jsx)("ul", { className: "flex flex-col gap-2", "data-slot": "permission-scope-details", children: details.map((detail) => (0, import_jsx_runtime.jsxs)("li", { className: "flex flex-col gap-1", children: [(0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: tableTitle(detail.collection) }), detail.selections.map((entry) => (0, import_jsx_runtime.jsxs)("span", { className: "text-muted-foreground", children: [selectionLabel(entry.selection), " ·", " ", entry.source.plugin === "permission-sets" ? t("settings.permissionCheck.fromRoles", {
    roles: roleTitle(entry.source.id)
  }) : t("settings.permissionCheck.fromRules", {
    rules: entry.source.id
  })] }, `${entry.source.plugin}:${entry.source.id}:${JSON.stringify(entry.selection)}`)), detail.conditions && (0, import_jsx_runtime.jsxs)("span", { className: "text-xs text-muted-foreground", children: [t("settings.permissionCheck.scopeConditions"), " ", (0, import_jsx_runtime.jsx)("code", { className: "break-all", children: detail.conditions })] })] }, detail.collection)) })] })] });
}
function CheckOne({ subject, catalog, configured, roleTitle, resource: resourceValue, action, onPick }) {
  var _a, _b;
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  const text = useLocalizedText();
  const authz = useAuthorizationClient();
  const resources = (0, import_react.useMemo)(() => checkResources(catalog), [catalog]);
  const resource = resources.find((entry) => checkResourceKey(entry) === resourceValue);
  const actionEntry = resource == null ? void 0 : resource.actions.find((entry) => entry.name === action);
  const [decision, setDecision] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  const key = `${resourceValue}.${action}`;
  (0, import_react.useEffect)(() => {
    if (!resource || !actionEntry)
      return;
    let active = true;
    authz.inspect({
      subject,
      resource: { type: resource.type, id: resource.id },
      action: actionEntry.name
    }).then((value) => {
      if (!active)
        return;
      setError(void 0);
      setDecision({ key, value });
    }, (next) => {
      if (active)
        setError(next);
    });
    return () => {
      active = false;
    };
  }, [actionEntry, authz, key, resource, subject]);
  const resourceItems = resources.map((entry) => ({
    value: checkResourceKey(entry),
    label: `${text(entry.title)} · ${text(entry.section)}`
  }));
  const actionItems = ((resource == null ? void 0 : resource.actions) ?? []).map((entry) => ({
    value: entry.name,
    label: text(entry.title)
  }));
  const current = (decision == null ? void 0 : decision.key) === key ? decision.value : void 0;
  const holders = [
    ((_a = configured.credential) == null ? void 0 : _a.holder) ?? subject,
    ...((_b = configured.identity) == null ? void 0 : _b.subjects) ?? []
  ];
  return (0, import_jsx_runtime.jsxs)("section", { className: "flex flex-col gap-4", children: [(0, import_jsx_runtime.jsxs)("div", { className: "grid gap-3 sm:grid-cols-2", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col gap-1.5", children: [(0, import_jsx_runtime.jsx)(Label, { htmlFor: "permission-check-resource", children: t("settings.permissionCheck.object") }), (0, import_jsx_runtime.jsxs)(Select, { value: resource ? resourceValue : null, items: resourceItems, onValueChange: (next) => {
    var _a2;
    if (typeof next !== "string")
      return;
    const picked = resources.find((entry) => checkResourceKey(entry) === next);
    onPick(next, ((_a2 = picked == null ? void 0 : picked.actions[0]) == null ? void 0 : _a2.name) ?? "");
  }, children: [(0, import_jsx_runtime.jsx)(SelectTrigger, { id: "permission-check-resource", className: "w-full", children: (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: t("settings.permissionCheck.chooseObject") }) }), (0, import_jsx_runtime.jsx)(SelectContent, { children: (0, import_jsx_runtime.jsx)(SelectGroup, { children: resourceItems.map((item) => (0, import_jsx_runtime.jsx)(SelectItem, { value: item.value, children: item.label }, item.value)) }) })] })] }), (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col gap-1.5", children: [(0, import_jsx_runtime.jsx)(Label, { htmlFor: "permission-check-action", children: t("settings.permissionCheck.action") }), (0, import_jsx_runtime.jsxs)(Select, { value: actionEntry ? action : null, items: actionItems, disabled: !resource, onValueChange: (next) => {
    if (typeof next === "string")
      onPick(resourceValue, next);
  }, children: [(0, import_jsx_runtime.jsx)(SelectTrigger, { id: "permission-check-action", className: "w-full", children: (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: t("settings.permissionCheck.chooseAction") }) }), (0, import_jsx_runtime.jsx)(SelectContent, { children: (0, import_jsx_runtime.jsx)(SelectGroup, { children: actionItems.map((item) => (0, import_jsx_runtime.jsx)(SelectItem, { value: item.value, children: item.label }, item.value)) }) })] })] })] }), (0, import_jsx_runtime.jsx)(SettingsError, { error }), resource && actionEntry ? current ? (0, import_jsx_runtime.jsx)(Verdict, { decision: current, resource, action: actionEntry.name, actionTitle: text(actionEntry.title), roleTitle, holders, credential: configured.credential, subject }) : error ? null : (0, import_jsx_runtime.jsx)(SettingsLoading, {}) : null] });
}
function Verdict({ decision, resource, action, actionTitle, roleTitle, holders, credential, subject }) {
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  const text = useLocalizedText();
  const allowed = decision.effect !== "deny";
  const first = credential ? 2 : 1;
  const roles = matchedSources(decision).filter((source) => source.plugin === "permission-sets");
  const names = { action: actionTitle, object: text(resource.title) };
  const rolesPath = useResolvedPath("../roles").pathname;
  return (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col gap-4", children: [(0, import_jsx_runtime.jsxs)("div", { role: "status", "data-slot": "permission-verdict", "data-effect": decision.effect, className: allowed ? "flex items-center gap-2 rounded-lg border border-emerald-600/30 bg-emerald-600/10 px-4 py-3 font-medium" : "flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 font-medium text-destructive", children: [allowed ? (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }) : (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), decision.effect === "permit" ? t("settings.permissionCheck.can", names) : decision.effect === "conditional" ? t("settings.permissionCheck.canWithin", names) : t("settings.permissionCheck.cannot", names)] }), (0, import_jsx_runtime.jsxs)("ol", { className: "flex flex-col gap-3", children: [credential ? (0, import_jsx_runtime.jsx)(Step, { index: 1, title: t("settings.permissionCheck.key.step"), children: (0, import_jsx_runtime.jsx)(CredentialStep, { credential, subject, resource, action }) }) : null, (0, import_jsx_runtime.jsx)(Step, { index: first, title: t("settings.permissionCheck.stepRole"), children: roles.length ? (0, import_jsx_runtime.jsxs)("span", { className: "flex flex-wrap items-center gap-1.5", children: [t("settings.permissionCheck.stepRoleBy"), " ", roles.map((source) => (0, import_jsx_runtime.jsx)(Link, { "data-slot": "permission-step-role", className: "rounded bg-muted px-1.5 text-xs leading-5 text-foreground underline-offset-4 hover:underline", title: t("settings.permissionCheck.openRole"), to: {
    pathname: `${rolesPath}/${encodeURIComponent(source.id)}/edit`
  }, children: roleTitle(source.id) }, source.id))] }) : t("settings.permissionCheck.stepRoleNone") }), RULE_KINDS.map((kind, index) => (0, import_jsx_runtime.jsx)(RuleStep, { index: index + first + 1, kind, resource, action, holders }, kind.key))] }), (0, import_jsx_runtime.jsxs)("details", { className: "text-sm", children: [(0, import_jsx_runtime.jsx)("summary", { className: "cursor-pointer text-muted-foreground", children: t("settings.permissionCheck.reasons") }), (0, import_jsx_runtime.jsx)("ul", { className: "mt-2 flex list-disc flex-col gap-1 ps-5 text-muted-foreground", children: decision.reasons.map((reason, index) => (0, import_jsx_runtime.jsxs)("li", { children: [(0, import_jsx_runtime.jsx)("code", { children: reason.code }), " ", reason.message] }, `${reason.code}:${String(index)}`)) })] })] });
}
function CredentialSummary({ credential }) {
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  const actions = (credential.permissions ?? []).reduce((total, grant) => total + grant.actions.length, 0);
  const limits = Object.entries(credential.objects);
  return (0, import_jsx_runtime.jsxs)("section", { className: "flex flex-col gap-2 text-sm", "data-slot": "checked-credential", children: [(0, import_jsx_runtime.jsx)("h3", { className: "font-medium", children: t("settings.permissionCheck.key.title") }), credential.state !== "active" ? (0, import_jsx_runtime.jsx)("p", { role: "alert", className: "rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-destructive", children: t(`settings.permissionCheck.key.${credential.state}`) }) : null, (0, import_jsx_runtime.jsx)("p", { className: "text-muted-foreground", children: credential.permissions === null ? t("settings.permissionCheck.key.unbounded") : t("settings.permissionCheck.key.bounded", { count: actions }) }), credential.personless ? (0, import_jsx_runtime.jsx)("p", { className: "text-muted-foreground", children: t("settings.permissionCheck.key.personless") }) : null, limits.length ? (0, import_jsx_runtime.jsx)("ul", { className: "text-muted-foreground", children: limits.map(([business, ids]) => (0, import_jsx_runtime.jsx)("li", { children: t("settings.permissionCheck.key.objects", {
    business,
    count: ids.length
  }) }, business)) }) : null] });
}
function CredentialStep({ credential, subject, resource, action }) {
  var _a, _b;
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  if (credential.state !== "active")
    return (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: t(`settings.permissionCheck.key.${credential.state}`) });
  if (credential.permissions === null)
    return (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: t("settings.permissionCheck.key.stepUnbounded") });
  const entry = (_a = credential.permissions.find((grant) => grant.resource.type === resource.type && grant.resource.id === resource.id)) == null ? void 0 : _a.actions.find((item) => item.action === action);
  if (!entry)
    return (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: t("settings.permissionCheck.key.stepMissing") });
  const scopes = (_b = entry.policy) == null ? void 0 : _b.scopes;
  const records = scopes && typeof scopes === "object" ? Object.entries(scopes) : [];
  return (0, import_jsx_runtime.jsxs)("span", { className: "flex flex-col gap-1", children: [(0, import_jsx_runtime.jsx)("span", { children: t("settings.permissionCheck.key.stepCovers") }), records.map(([scope, value]) => (0, import_jsx_runtime.jsx)(ScopeRecords, { subject, resource, action, scope, value }, scope))] });
}
function ScopeRecords({ subject, resource, action, scope, value }) {
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  const authz = useAuthorizationClient();
  const ids = (0, import_react.useMemo)(() => {
    if (!value || typeof value !== "object")
      return void 0;
    const chosen = Reflect.get(value, "ids");
    return Reflect.get(value, "type") === "records" && Array.isArray(chosen) ? chosen.filter((id) => typeof id === "string") : void 0;
  }, [value]);
  const [reached, setReached] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    if (!(ids == null ? void 0 : ids.length))
      return;
    let active = true;
    authz.inspectRecords(subject, {
      resource: { type: resource.type, id: resource.id },
      action,
      scope,
      ids
    }).then(
      (answer) => {
        if (active)
          setReached({ ids, value: answer.reached });
      },
      // A failed read is not a refusal: it says so rather than listing every record as left out.
      () => {
        if (active)
          setReached({ ids, failed: true });
      }
    );
    return () => {
      active = false;
    };
  }, [authz, subject, resource.type, resource.id, action, scope, ids]);
  const list = (values) => values.length ? values.join(", ") : t("settings.permissionCheck.key.noRecords");
  return (0, import_jsx_runtime.jsxs)("span", { className: "flex flex-col", "data-slot": "credential-records", children: [(0, import_jsx_runtime.jsx)("span", { children: t("settings.permissionCheck.key.configured", {
    scope,
    records: scopeLabel(value, t)
  }) }), (ids == null ? void 0 : ids.length) ? (
    // Only the answer for these records counts: another object's answer is never shown here.
    (reached == null ? void 0 : reached.ids) !== ids ? (0, import_jsx_runtime.jsx)("span", { children: "…" }) : reached.failed || !reached.value ? (0, import_jsx_runtime.jsx)("span", { role: "alert", className: "text-destructive", children: t("settings.permissionCheck.key.recordsFailed") }) : (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [(0, import_jsx_runtime.jsx)("span", { "data-slot": "credential-reached", children: t("settings.permissionCheck.key.reached", {
      records: list(reached.value)
    }) }), ids.some((id) => !reached.value.includes(id)) ? (0, import_jsx_runtime.jsx)("span", { "data-slot": "credential-left-out", children: t("settings.permissionCheck.key.leftOut", {
      records: list(ids.filter((id) => !reached.value.includes(id)))
    }) }) : null] })
  ) : (0, import_jsx_runtime.jsx)("span", { children: t("settings.permissionCheck.key.intersection") })] });
}
function scopeLabel(value, t) {
  if (value === "" || value === null || value === void 0)
    return t("settings.permissionCheck.key.noRecords");
  if (typeof value === "string")
    return value === "allRecords" ? t("settings.permissionCheck.key.allRecords") : value;
  if (typeof value === "object") {
    const type = Reflect.get(value, "type");
    const ids = Reflect.get(value, "ids");
    if (type === "all")
      return t("settings.permissionCheck.key.allRecords");
    if (type === "records" && Array.isArray(ids))
      return t("settings.permissionCheck.key.chosen", {
        count: ids.length,
        ids: ids.slice(0, 5).join(", ")
      });
    const key = Reflect.get(value, "key");
    if (type === "recordAccess" && typeof key === "string")
      return key === "allRecords" ? t("settings.permissionCheck.key.allRecords") : key;
  }
  return t("settings.permissionCheck.key.noRecords");
}
function Step({ index, title, children }) {
  return (0, import_jsx_runtime.jsxs)("li", { className: "flex gap-3", "data-slot": "permission-step", children: [(0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary", children: index }), (0, import_jsx_runtime.jsxs)("div", { className: "min-w-0 text-sm", children: [(0, import_jsx_runtime.jsx)("div", { className: "font-medium", children: title }), (0, import_jsx_runtime.jsx)("div", { className: "text-muted-foreground", children })] })] });
}
function RuleStep({ index, kind, resource, action, holders }) {
  const { t } = useTranslation(AUTHORIZATION_NAMESPACE);
  const text = useLocalizedText();
  const api = useApiClient();
  const rulesPath = useResolvedPath("../default-access").pathname;
  const [rules, setRules] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    let active = true;
    api.request({
      path: `authorization/${kind.path}`
    }).then((response) => {
      if (active)
        setRules(response.data);
    }, (next) => {
      if (active)
        setRules(next instanceof ApiClientError && next.status === 404 ? null : []);
    });
    return () => {
      active = false;
    };
  }, [api, kind.path]);
  const title = t(`settings.permissionCheck.step.${kind.texts}`);
  if (rules === void 0)
    return (0, import_jsx_runtime.jsx)(Step, { index, title, children: "…" });
  if (rules === null)
    return (0, import_jsx_runtime.jsx)(Step, { index, title, children: t("settings.permissionCheck.notInstalled") });
  const matched = matchingRules(kind, rules, resource, action, holders);
  return (0, import_jsx_runtime.jsx)(Step, { index, title, children: matched.length === 0 ? t("settings.permissionCheck.noRules") : (0, import_jsx_runtime.jsx)("ul", { className: "flex flex-wrap gap-x-3", children: matched.map((rule) => (0, import_jsx_runtime.jsx)("li", { children: (0, import_jsx_runtime.jsx)(Link, { className: "underline underline-offset-4", to: {
    pathname: rulesPath,
    search: `?${new URLSearchParams({ rule: kind.key, edit: rule.key })}`
  }, children: rule.title === void 0 ? rule.key : text(rule.title) }) }, rule.key)) }) });
}
export {
  PermissionCheckPage as default
};
//# sourceMappingURL=permission-check-V6BAQAUN.js.map
