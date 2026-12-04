import {
  PermissionEditor,
  grantsOfTypes,
  tabsFor,
  usePermissionEditorLabels,
  withTabGrants
} from "./chunk-SPWJLVO5.js";
import {
  useListData
} from "./chunk-2UZ6USK7.js";
import "./chunk-VTCUXQML.js";
import {
  SettingsError,
  SettingsLoading
} from "./chunk-J7DYEUUH.js";
import "./chunk-WZIM6742.js";
import "./chunk-EAWW7HH2.js";
import "./chunk-Y447CCHF.js";
import "./chunk-7HUN26NV.js";
import "./chunk-4ECSGUJR.js";
import "./chunk-BOCVUING.js";
import "./chunk-DEUVDA5S.js";
import "./chunk-QHUJBAPK.js";
import "./chunk-IBOS5OVG.js";
import "./chunk-NLW2K27X.js";
import "./chunk-EPOBIX4Z.js";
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
import "./chunk-GEU5ZPXO.js";
import {
  AUTHORIZATION_NAMESPACE
} from "./chunk-XTU7SWA5.js";
import {
  NO_SCOPE,
  draftFromGrants,
  filterKey,
  grantsFromDraft,
  higherRisk,
  permissionWorkspace,
  useAuthorizationSettings
} from "./chunk-AASDBMAI.js";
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
import "./chunk-LTCDQ2QN.js";
import {
  useClientApplication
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
  NamespaceScope,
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

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/key-permission-editor.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var resourceKey = (resource) => `${resource.type}:${resource.id}`;
var ALL_RECORDS = "allRecords";
var SELECTED_RECORDS = "__records__";
function chosenIds(value) {
  if (!value || typeof value !== "object")
    return void 0;
  const type = Reflect.get(value, "type");
  const ids = Reflect.get(value, "ids");
  return type === "records" && Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : void 0;
}
function storedScope(grants, resource, action, scope) {
  var _a, _b;
  const entry = (_a = grants.find((grant) => grant.resource.type === resource.type && grant.resource.id === resource.id)) == null ? void 0 : _a.actions.find((item) => item.action === action);
  const scopes = (_b = entry == null ? void 0 : entry.policy) == null ? void 0 : _b.scopes;
  return scopes && typeof scopes === "object" ? Reflect.get(scopes, scope) : void 0;
}
function grantKeys(grants) {
  return new Set((grants ?? []).flatMap((grant) => grant.actions.map((entry) => `${resourceKey(grant.resource)}/${entry.action}`)));
}
function narrowSlot(slot, held, systemKey = false, selectedLabel = "") {
  var _a;
  if (!slot.options)
    return slot;
  const open = !held || held.includes(ALL_RECORDS);
  if (open && !systemKey)
    return slot;
  const allowed = (value) => value === NO_SCOPE || (systemKey ? value === ALL_RECORDS && open || value === SELECTED_RECORDS : (held ?? []).includes(value));
  const options = [
    ...slot.options,
    ...systemKey && !slot.followsView ? [{ value: SELECTED_RECORDS, label: selectedLabel }] : []
  ].map((option) => allowed(option.value) ? option : { ...option, disabled: true });
  const fallback = (_a = options.find((option) => !option.disabled)) == null ? void 0 : _a.value;
  return {
    ...slot,
    options,
    ...slot.defaultValue !== void 0 && !allowed(slot.defaultValue) && fallback !== void 0 ? { defaultValue: fallback } : {}
  };
}
function keyWorkspace(workspace, options) {
  var _a;
  const held = /* @__PURE__ */ new Map();
  for (const grant of ((_a = options.ceiling) == null ? void 0 : _a.grants) ?? [])
    for (const action of grant.actions)
      held.set(`${resourceKey(grant.resource)}/${action.action}`, action);
  const bindingOf = (action) => workspace.bindings.get(action.id);
  const limit = (object) => {
    const missing = [];
    const actions = object.actions.flatMap((action) => {
      var _a2;
      const binding = bindingOf(action);
      if (!binding)
        return [];
      const key = `${resourceKey(binding.resource)}/${binding.action}`;
      if (options.shown) {
        if (!options.shown.has(key))
          return [];
        return [options.lapsed.has(key) ? { ...action, lapsed: true } : action];
      }
      const entry = held.get(key);
      if (!entry && !((_a2 = options.ceiling) == null ? void 0 : _a2.unrestricted)) {
        missing.push(action.label);
        return [];
      }
      if (entry == null ? void 0 : entry.humanOnly)
        return [
          {
            ...action,
            managed: true,
            humanOnly: options.text(entry.humanOnly)
          }
        ];
      const risk = higherRisk(action.risk, entry == null ? void 0 : entry.risk);
      return [
        {
          ...action,
          ...risk ? { risk } : {},
          ...action.scopes ? {
            scopes: action.scopes.map((slot) => {
              var _a3;
              return narrowSlot(slot, (_a3 = entry == null ? void 0 : entry.scopes) == null ? void 0 : _a3[slot.id], options.systemKey, options.selectedLabel);
            })
          } : {}
        }
      ];
    });
    if (!actions.length)
      return void 0;
    return {
      ...object,
      actions,
      ...missing.length ? { footnote: options.missing(missing) } : {}
    };
  };
  const objects = workspace.objects.flatMap((object) => {
    const kept = limit(object);
    return kept ? [kept] : [];
  });
  const settings = workspace.settings.flatMap((page) => {
    const kept = page.objects.flatMap((object) => {
      const limited = limit(object);
      return limited ? [limited] : [];
    });
    return kept.length ? [{ ...page, objects: kept }] : [];
  });
  return { objects, settings };
}
function KeyPermissionEditor(props) {
  return (0, import_jsx_runtime.jsx)(NamespaceScope, { ns: AUTHORIZATION_NAMESPACE, children: (0, import_jsx_runtime.jsx)(KeyPermissionTable, { ...props }) });
}
function KeyPermissionTable({ value, onChange, ceiling, readOnly = false, lapsed, header, objectExtra, onRisky, catalogPath = "authorization/permissionSets/grantableOptions", systemKey = false, scopeRecords, className }) {
  const { t, i18n } = useTranslation();
  const app = useClientApplication();
  const settings = useAuthorizationSettings();
  const labels = usePermissionEditorLabels();
  const options = useListData(catalogPath);
  const text = (0, import_react.useMemo)(() => (item) => typeof item === "string" ? item : t(item.key, {
    ns: item.ns,
    defaultValue: item.defaultValue ?? item.key
  }), [t]);
  const workspace = (0, import_react.useMemo)(() => options.data ? permissionWorkspace(options.data.data, settings.pageCatalog(app.runtime.routes), settings.pageTitles, { text, t: (key, values) => t(key, values) }, settings.workspace) : void 0, [options.data, app, settings, t, text]);
  const shownKeys = (0, import_react.useMemo)(() => readOnly ? grantKeys([...value, ...lapsed ?? []]) : void 0, [readOnly, value, lapsed]);
  const lapsedKeys = (0, import_react.useMemo)(() => grantKeys(lapsed), [lapsed]);
  const limited = (0, import_react.useMemo)(() => workspace ? keyWorkspace(workspace, {
    ceiling,
    systemKey,
    selectedLabel: t("settings.keyPermissions.selectedRecords"),
    shown: shownKeys,
    lapsed: lapsedKeys,
    text,
    missing: (actions) => t("settings.keyPermissions.missing", {
      actions: new Intl.ListFormat(i18n.language, {
        type: "conjunction"
      }).format(actions)
    })
  }) : void 0, [
    workspace,
    ceiling,
    systemKey,
    shownKeys,
    lapsedKeys,
    text,
    t,
    i18n.language
  ]);
  const shownGrants = (0, import_react.useMemo)(() => readOnly ? [...value, ...lapsed ?? []] : value, [readOnly, value, lapsed]);
  const draft = (0, import_react.useMemo)(() => {
    var _a;
    if (!workspace)
      return void 0;
    const read = draftFromGrants(shownGrants, workspace);
    const chosen = {};
    const grants = { ...read.draft.grants };
    for (const [id, binding] of workspace.bindings) {
      const entry = grants[id];
      if (!entry)
        continue;
      for (const scope of binding.scopes) {
        const ids = chosenIds(storedScope(shownGrants, binding.resource, binding.action, scope.key));
        if (!ids)
          continue;
        chosen[filterKey(id, scope.key)] = ids;
        grants[id] = {
          ...grants[id],
          scopes: { ...(_a = grants[id]) == null ? void 0 : _a.scopes, [scope.key]: SELECTED_RECORDS }
        };
      }
    }
    return { ...read, draft: { ...read.draft, grants }, chosen };
  }, [workspace, shownGrants]);
  const grantsOf = (0, import_react.useCallback)((next, chosen) => {
    if (!workspace || !draft)
      return value;
    const grants = grantsFromDraft(next, draft.filters, value, workspace);
    return grants.map((grant) => ({
      ...grant,
      actions: grant.actions.map((entry) => {
        var _a, _b, _c;
        const id = (_a = [...workspace.bindings].find(([, binding]) => binding.resource.type === grant.resource.type && binding.resource.id === grant.resource.id && binding.action === entry.action)) == null ? void 0 : _a[0];
        const picked = id ? (_b = next.grants[id]) == null ? void 0 : _b.scopes : void 0;
        const scopes = (_c = entry.policy) == null ? void 0 : _c.scopes;
        if (!id || !picked || !scopes || typeof scopes !== "object")
          return entry;
        const replaced = Object.fromEntries(Object.entries(scopes).map(([key, stored]) => [
          key,
          picked[key] === SELECTED_RECORDS ? {
            type: "records",
            ids: [...chosen[filterKey(id, key)] ?? []]
          } : stored
        ]));
        return {
          ...entry,
          policy: { ...entry.policy, scopes: replaced }
        };
      })
    }));
  }, [workspace, draft, value]);
  const withRecords = (0, import_react.useCallback)((objects2) => !systemKey || !workspace || !draft ? objects2 : objects2.map((object) => ({
    ...object,
    actions: object.actions.map((action) => {
      const binding = workspace.bindings.get(action.id);
      if (!binding || !action.scopes)
        return action;
      return {
        ...action,
        scopes: action.scopes.map((slot) => {
          var _a, _b;
          if (((_b = (_a = draft.draft.grants[action.id]) == null ? void 0 : _a.scopes) == null ? void 0 : _b[slot.id]) !== SELECTED_RECORDS)
            return slot;
          const key = filterKey(action.id, slot.id);
          const ids = draft.chosen[key] ?? [];
          return {
            ...slot,
            configuration: scopeRecords ? scopeRecords({
              resource: binding.resource,
              action: binding.action,
              scope: slot.id,
              value: ids,
              readOnly: readOnly || !onChange,
              onChange: (next) => onChange == null ? void 0 : onChange(grantsOf(draft.draft, {
                ...draft.chosen,
                [key]: next
              }))
            }) : (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted-foreground", children: t("settings.keyPermissions.recordsChosen", {
              count: ids.length
            }) })
          };
        })
      };
    })
  })), [
    systemKey,
    workspace,
    draft,
    scopeRecords,
    readOnly,
    onChange,
    grantsOf,
    t
  ]);
  const objects = (0, import_react.useMemo)(() => limited && objectExtra ? withRecords(limited.objects).map((object) => {
    const binding = object.actions.map((action) => workspace == null ? void 0 : workspace.bindings.get(action.id)).find(Boolean);
    const extra = binding ? objectExtra(binding.resource) : void 0;
    return extra ? {
      ...object,
      footnote: (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [extra, object.footnote ? (0, import_jsx_runtime.jsx)("span", { className: "block", children: object.footnote }) : null] })
    } : object;
  }) : limited ? withRecords(limited.objects) : void 0, [limited, objectExtra, workspace, withRecords]);
  const risky = (0, import_react.useMemo)(() => {
    if (!limited || !workspace)
      return [];
    return [
      ...limited.objects,
      ...limited.settings.flatMap((page) => page.objects)
    ].flatMap((object) => object.actions).filter((action) => action.risk === "high" && !action.humanOnly).flatMap((action) => {
      const binding = workspace.bindings.get(action.id);
      return binding ? [{ resource: binding.resource, action: binding.action }] : [];
    });
  }, [limited, workspace]);
  const riskyKey = JSON.stringify(risky);
  const reportRef = (0, import_react.useRef)(onRisky);
  (0, import_react.useEffect)(() => {
    reportRef.current = onRisky;
  });
  (0, import_react.useEffect)(() => {
    var _a;
    if (workspace)
      (_a = reportRef.current) == null ? void 0 : _a.call(reportRef, JSON.parse(riskyKey));
  }, [riskyKey, workspace]);
  const keyTabs = useKeyTabs();
  const ceilingGrants = (0, import_react.useMemo)(() => ((ceiling == null ? void 0 : ceiling.grants) ?? []).flatMap((grant) => {
    const actions = grant.actions.filter((entry) => !entry.humanOnly).map((entry) => ({ action: entry.action }));
    return actions.length ? [{ resource: grant.resource, actions }] : [];
  }), [ceiling]);
  const extraTabs = (0, import_react.useMemo)(() => keyTabs.map((tab) => ({
    value: `extension:${tab.key}`,
    label: text(tab.title),
    content: (0, import_jsx_runtime.jsx)(import_react.Suspense, { fallback: (0, import_jsx_runtime.jsx)(SettingsLoading, {}), children: (0, import_jsx_runtime.jsx)(KeyTabContent, { tab, props: {
      target: "apiKey",
      editable: !readOnly && Boolean(onChange),
      value: grantsOfTypes(readOnly ? [...value, ...lapsed ?? []] : value, tab.resourceTypes, tab.ownsResource),
      onChange: (next) => onChange == null ? void 0 : onChange(withTabGrants(value, tab.resourceTypes, next, tab.ownsResource)),
      ceiling: (ceiling == null ? void 0 : ceiling.unrestricted) ? null : grantsOfTypes(ceilingGrants, tab.resourceTypes, tab.ownsResource)
    } }) })
  })), [keyTabs, text, readOnly, onChange, value, lapsed, ceiling, ceilingGrants]);
  if (options.error)
    return (0, import_jsx_runtime.jsx)(SettingsError, { error: options.error });
  if (!workspace || !limited || !draft || !objects)
    return (0, import_jsx_runtime.jsx)(SettingsLoading, {});
  const change = (next) => {
    if (readOnly || !onChange)
      return;
    onChange(grantsOf(next, draft.chosen));
  };
  return (0, import_jsx_runtime.jsx)(PermissionEditor, {
    menus: [],
    objects,
    settings: limited.settings,
    value: draft.draft,
    onChange: change,
    readOnly,
    framed: false,
    showTabCounts: false,
    builtInTabs: ["objects", "settings"],
    tabs: extraTabs,
    // An application without business objects opens on what it has.
    defaultTab: !objects.length && limited.settings.length ? "settings" : "objects",
    header,
    labels: {
      ...labels,
      settingsVisible: (pages) => t("settings.keyPermissions.settingsVisible", {
        pages: new Intl.ListFormat(i18n.language, {
          type: "conjunction"
        }).format(pages)
      }),
      settingsNoneVisible: t("settings.keyPermissions.settingsNoneVisible")
    },
    ...className ? { className } : {}
  });
}
var keyTabModules = /* @__PURE__ */ new WeakMap();
function KeyTabContent({ tab, props }) {
  let module = keyTabModules.get(tab.component);
  if (!module) {
    module = tab.component();
    keyTabModules.set(tab.component, module);
  }
  return (0, import_react.createElement)((0, import_react.use)(module).default, props);
}
function useKeyTabs() {
  const settings = useAuthorizationSettings();
  const tabs = (0, import_react.useSyncExternalStore)(settings.roleTabs.subscribe, settings.roleTabs.list);
  return (0, import_react.useMemo)(() => tabsFor(tabs, "apiKey"), [tabs]);
}
var key_permission_editor_default = KeyPermissionEditor;
export {
  KeyPermissionEditor,
  SELECTED_RECORDS,
  key_permission_editor_default as default
};
//# sourceMappingURL=key-permission-editor-D3QSVCNA.js.map
