import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput
} from "./chunk-2UZ6USK7.js";
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger
} from "./chunk-VTCUXQML.js";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Button,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "./chunk-J7DYEUUH.js";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "./chunk-WZIM6742.js";
import {
  index_parts_exports as index_parts_exports2
} from "./chunk-7HUN26NV.js";
import {
  index_parts_exports
} from "./chunk-EPOBIX4Z.js";
import {
  applyQuickSet,
  applyQuickSetMany,
  blockedLeaderObject,
  configurationLocked,
  dependentsOf,
  effectiveScopeValue,
  enableDefaults,
  filterObjects,
  findAction,
  followedObject,
  isMenuChecked,
  isMenuToggleable,
  menuActionCount,
  menuCheckState,
  menuCount,
  menuLeaves,
  menuWarnings,
  narrowerOptions,
  objectCount,
  objectStatus,
  orderedActions,
  ownScopeValue,
  pageAccessGaps,
  quickSelection,
  quickSetManyRemovals,
  quickSetRemovals,
  setActionEnabled,
  setMenuChecked,
  setScopeValue,
  settingsCount,
  settingsLevel,
  settingsPageObject,
  slotOptions,
  viewActionOf,
  viewScopeLabel,
  viewScopeValue
} from "./chunk-AASDBMAI.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  Check,
  ChevronDown,
  Info,
  Layers,
  LayoutPanelLeft,
  Search,
  SlidersHorizontal,
  TriangleAlert,
  X
} from "./chunk-LTCDQ2QN.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/permission-editor.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/ui/checkbox.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Checkbox({ className, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports.Root, { "data-slot": "checkbox", className: cn("peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input transition-colors outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary", className), ...props, children: (0, import_jsx_runtime.jsx)(index_parts_exports.Indicator, { "data-slot": "checkbox-indicator", className: "grid place-content-center text-current transition-none [&>svg]:size-3.5", children: (0, import_jsx_runtime.jsx)(Check, {}) }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/ui/switch.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function Switch({ className, size = "default", ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports2.Root, { "data-slot": "switch", "data-size": size, className: cn("peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-unchecked:bg-input dark:data-unchecked:bg-input/80 data-disabled:cursor-not-allowed data-disabled:opacity-50", className), ...props, children: (0, import_jsx_runtime2.jsx)(index_parts_exports2.Thumb, { "data-slot": "switch-thumb", className: "pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] dark:data-checked:bg-primary-foreground group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0 dark:data-unchecked:bg-foreground" }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/permission-editor.js
var NO_SETTINGS = [];
var ALL_TABS = [
  "menus",
  "objects",
  "settings"
];
var NO_TABS = [];
var NO_GROUPS = /* @__PURE__ */ new Set();
var list = (items) => new Intl.ListFormat("en", { type: "conjunction" }).format(items);
var TAB_TRIGGER = "flex-none gap-1.5 py-0.5 whitespace-nowrap";
var TAB_COUNT = "text-xs font-normal text-muted-foreground tabular-nums";
var DEFAULT_LABELS = {
  menusTab: "Page access",
  objectsTab: "Operations",
  settingsTab: "System settings",
  tabCount: (count, total) => `${count} / ${total}`,
  noMenus: "No menus",
  emptyPage: (menu, object) => `“${menu}” is checked, but this role cannot view ${object} yet, so the page opens empty.`,
  openView: (action) => `Turn on “${action}”`,
  opensWith: (action) => `Shown with “${action}”`,
  attention: (count) => `${count} ${count === 1 ? "menu needs" : "menus need"} attention`,
  objects: "Business objects",
  search: "Search objects or actions",
  clearSearch: "Clear search",
  noResults: "No matching objects or actions",
  empty: "No business objects to configure",
  objectEnabled: (enabled, total) => `${enabled} of ${total} on`,
  objectOff: "Off",
  objectColumn: "Object",
  viewColumn: "View · data scope",
  operationsColumn: "Operations",
  selectObject: (object) => `All operations on ${object}`,
  selectGroup: (group) => `All operations in ${group}`,
  selectAll: "All operations",
  quickAllHint: "Turns on every operation except high-risk ones",
  sameAsViewShort: "Same as view",
  groupEnabled: (enabled, total) => `${enabled} of ${total} objects on`,
  objectsHint: "Checking a page turns on the operations it uses; adjust them here. A check takes effect at once; click a scope tag to change the data scope, and a dashed tag means it is the same as view.",
  onlyEnabled: "Only show enabled",
  sameAsView: (scope) => `Same as view (${scope})`,
  sameAsObjectView: (object, scope) => `Same as ${object} view (${scope})`,
  needsView: (object) => `Needs ${object} view`,
  scopeFor: (action, scope) => scope ? `${action}: ${scope}` : `Data scope of ${action}`,
  managed: "Managed by the application",
  unsaved: "Unsaved changes",
  readOnly: "These permissions are read-only.",
  unrestrictedTitle: "All permissions (unrestricted)",
  unrestrictedDescription: "This role can open every menu and perform every action on all data. There is nothing to set.",
  confirmDisable: (actions, dependents) => `Turning off ${list(actions)} also turns off ${list(dependents)}, which ${dependents.length === 1 ? "needs" : "need"} it.`,
  confirm: "Turn off",
  confirmDisableTitle: "Turn these off too?",
  confirmRisky: (action) => `“${action}” is a high-risk operation.`,
  confirmRiskyTitle: "Turn on a high-risk operation?",
  confirmRiskyAction: "Turn on",
  cancel: "Cancel",
  dismiss: "Dismiss",
  operationCount: (enabled, total) => `${enabled}/${total} operations`,
  opensEmpty: "Opens empty",
  defaultsAdded: (actions) => `Also allowed ${list(actions.map((action) => `“${action}”`))} with the default scope.`,
  adjustOperations: "Adjust in Operations",
  usedOn: (pages) => `Used on: ${list(pages)}`,
  notOnPage: "Not used on any page",
  missingPage: (pages) => `This role cannot open ${list(pages.map((page) => `“${page}”`))}: these operations work only through other pages or the API.`,
  sensitive: "Sensitive",
  highRisk: "High risk",
  settingsPageColumn: "Settings page",
  settingsEntryColumn: "Open page",
  settingsActionsColumn: "Manage",
  searchSettings: "Search settings pages or operations",
  settingsGroupEnabled: (enabled, total) => `${enabled} of ${total} pages open`,
  settingsVisible: (pages) => `This role sees in System settings: ${list(pages)}.`,
  settingsNoneVisible: "This role sees no System settings pages.",
  publicPage: "Everyone",
  searchPages: "Search pages",
  onlyChecked: "Only checked",
  noMatchingPages: "No matching pages",
  groupChecked: (checked, total) => `${checked}/${total} checked`,
  toggleGroup: (group) => `Show or hide ${group}`,
  usedOnLabel: "Used on",
  pageOpens: "This role opens this page",
  pageClosed: "This role cannot open this page",
  tabChanges: (count) => `${count} unsaved ${count === 1 ? "change" : "changes"}`,
  notice: (notice) => notice.kind === "scope-reset" ? `${list(notice.actions)} now ${notice.actions.length === 1 ? "follows" : "follow"} the view scope (${notice.view}) again.` : notice.kind === "auto-enabled" ? `Also turned on ${list(notice.actions)}, which this needs.` : notice.kind === "missing-requirement" ? [
    `${notice.action} stays off.`,
    notice.actions.length ? `It needs ${list(notice.actions)}, which ${notice.actions.length === 1 ? "is" : "are"} never turned on automatically. Turn ${notice.actions.length === 1 ? "it" : "them"} on first.` : "",
    notice.managed.length ? `It needs ${list(notice.managed)}, which ${notice.managed.length === 1 ? "is" : "are"} managed by the application and cannot be turned on here.` : ""
  ].filter(Boolean).join(" ") : `Nothing was turned off: ${list(notice.actions)} ${notice.actions.length === 1 ? "is" : "are"} managed by the application and ${notice.actions.length === 1 ? "needs" : "need"} it.`,
  humanOnly: "People only",
  lapsed: "Lapsed"
};
var FOLLOW = "__same-as-view__";
function ScopeSelect({ label, options, value, disabled, following, onChange }) {
  return (0, import_jsx_runtime3.jsxs)(Select, { items: options, value, disabled, onValueChange: (next) => {
    if (next !== null)
      onChange(next);
  }, children: [(0, import_jsx_runtime3.jsx)(SelectTrigger, {
    size: "sm",
    "aria-label": label,
    "data-following": following ? "" : void 0,
    // Long scope names wrap onto more lines instead of being cut off with an ellipsis.
    className: cn("w-full min-w-0 py-1 text-left whitespace-normal data-[size=sm]:h-auto data-[size=sm]:min-h-7 *:data-[slot=select-value]:line-clamp-none", following === true && "border-dashed text-muted-foreground"),
    children: (0, import_jsx_runtime3.jsx)(SelectValue, { className: "break-words" })
  }), (0, import_jsx_runtime3.jsx)(SelectContent, { className: "w-auto max-w-[min(var(--container-sm),var(--available-width))] min-w-(--anchor-width)", children: (0, import_jsx_runtime3.jsx)(SelectGroup, { children: options.map((option) => (0, import_jsx_runtime3.jsx)(SelectItem, { value: option.value, disabled: option.disabled, className: "*:min-w-0 *:shrink *:whitespace-normal", children: option.label }, option.value)) }) })] });
}
function ScopeControl({ object, objects, action, slot, grants, disabled, labels, onScope }) {
  var _a;
  const accessibleName = labels.scopeFor(action.label, slot.label);
  const options = slotOptions(object, slot, objects);
  const own = ownScopeValue(object, grants, action, slot, objects);
  const viewValue = viewScopeValue(object, grants, slot, objects);
  const blocked = grants[action.id] ? blockedLeaderObject(object, slot, objects, grants) : void 0;
  if (blocked) {
    const value = own ?? "";
    const shown = options.some((option) => option.value === value) ? options : [...options, { value, label: value }];
    return (0, import_jsx_runtime3.jsxs)("div", { className: "grid min-w-0 gap-1", children: [(0, import_jsx_runtime3.jsx)(ScopeSelect, { label: accessibleName, options: shown, value, disabled: true, onChange: () => void 0 }), (0, import_jsx_runtime3.jsx)("p", { "data-slot": "permission-scope-needs-view", className: "text-xs text-amber-700 dark:text-amber-400", children: labels.needsView(blocked.label) })] });
  }
  if (slot.followsView && viewValue !== void 0) {
    const viewLabel = viewScopeLabel(object, grants, slot, objects) ?? viewValue;
    const narrower = narrowerOptions(object, grants, slot, objects);
    const other = followedObject(object, slot, objects, grants);
    const same = other ? labels.sameAsObjectView(other.label, viewLabel) : labels.sameAsView(viewLabel);
    const stored = own !== void 0 && own !== viewValue && !narrower.some((option) => option.value === own) ? {
      value: own,
      label: ((_a = options.find((option) => option.value === own)) == null ? void 0 : _a.label) ?? own
    } : void 0;
    if (!narrower.length && !stored)
      return (0, import_jsx_runtime3.jsx)("span", { className: "flex min-h-7 items-center text-xs text-muted-foreground", children: same });
    const picked = (stored == null ? void 0 : stored.value) ?? (narrower.some((option) => option.value === own) ? own : void 0);
    return (0, import_jsx_runtime3.jsx)(ScopeSelect, { label: accessibleName, options: [
      { value: FOLLOW, label: same },
      ...narrower,
      ...stored ? [stored] : []
    ], value: picked ?? FOLLOW, following: picked === void 0, disabled, onChange: (next) => onScope(slot.id, next === FOLLOW ? void 0 : next) });
  }
  if (!options.length)
    return null;
  return (0, import_jsx_runtime3.jsx)(ScopeSelect, { label: accessibleName, options, value: effectiveScopeValue(object, grants, action, slot, objects) ?? "", disabled, onChange: (next) => onScope(slot.id, next) });
}
function SlotConfiguration({ locked, className, children }) {
  return (0, import_jsx_runtime3.jsx)("fieldset", { "data-slot": "permission-scope-configuration", disabled: locked, className: cn("m-0 min-w-0 border-0 p-0", className), children });
}
var OBJECT_ROW = "grid min-w-0 grid-cols-[2rem_minmax(0,1fr)] gap-x-2 gap-y-2 px-2 @min-[44rem]/permissions:grid-cols-[2rem_minmax(8rem,13rem)_minmax(10rem,15rem)_minmax(0,1fr)] @min-[44rem]/permissions:gap-x-4";
var SELECT_BOX = "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-indeterminate:border-primary data-indeterminate:bg-primary/60";
function slotSummary(object, objects, action, slot, grants, labels) {
  const options = slotOptions(object, slot, objects);
  const labelOf = (value) => {
    var _a;
    return ((_a = options.find((option) => option.value === value)) == null ? void 0 : _a.label) ?? value;
  };
  const configurable = Boolean(slot.configuration);
  const blocked = blockedLeaderObject(object, slot, objects, grants);
  const own = ownScopeValue(object, grants, action, slot, objects);
  if (blocked)
    return {
      text: own === void 0 ? labels.needsView(blocked.label) : labelOf(own),
      following: false,
      blocked: true,
      choosable: true
    };
  const viewValue = viewScopeValue(object, grants, slot, objects);
  if (slot.followsView && viewValue !== void 0) {
    const narrower = narrowerOptions(object, grants, slot, objects);
    const stored = own !== void 0 && own !== viewValue && !narrower.some((option) => option.value === own);
    const picked = stored || narrower.some((option) => option.value === own) ? own : void 0;
    return picked === void 0 ? {
      text: labels.sameAsViewShort,
      following: true,
      blocked: false,
      choosable: narrower.length > 0 || configurable
    } : {
      text: labelOf(picked),
      following: false,
      blocked: false,
      choosable: true
    };
  }
  if (!options.length)
    return void 0;
  const current = effectiveScopeValue(object, grants, action, slot, objects);
  return {
    text: current === void 0 ? "" : labelOf(current),
    following: false,
    blocked: false,
    choosable: options.length > 1 || configurable
  };
}
function ScopeTag({ object, objects, action, grants, disabled, labels, onScope }) {
  var _a, _b;
  const slots = action.scopes ?? [];
  const parts = slots.map((slot) => slotSummary(object, objects, action, slot, grants, labels)).filter((part) => Boolean(part == null ? void 0 : part.text));
  const choosable = parts.some((part) => part.choosable);
  const following = parts.every((part) => part.following);
  const blocked = parts.some((part) => part.blocked);
  if (!parts.length || following && !choosable)
    return null;
  const text = parts.length > 1 ? `${((_a = parts[0]) == null ? void 0 : _a.text) ?? ""} +${parts.length - 1}` : ((_b = parts[0]) == null ? void 0 : _b.text) ?? "";
  const fullText = parts.map((part) => part.text).join(" · ");
  const className = cn("inline-flex max-w-full min-w-0 items-center gap-0.5 rounded-full border bg-background px-2 text-xs leading-5", following && "border-dashed text-muted-foreground", blocked && "border-amber-500/50 text-amber-700 dark:text-amber-400");
  if (!choosable)
    return (0, import_jsx_runtime3.jsx)("span", { "data-slot": "permission-scope-tag", className, children: (0, import_jsx_runtime3.jsx)("span", { className: "truncate", children: text }) });
  const title = labels.scopeFor(action.label);
  return (0, import_jsx_runtime3.jsxs)(Popover, { children: [(0, import_jsx_runtime3.jsxs)(PopoverTrigger, { "data-slot": "permission-scope-tag", "aria-label": `${title}: ${fullText}`, className: cn(className, "cursor-pointer hover:border-primary focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"), children: [(0, import_jsx_runtime3.jsx)("span", { className: "truncate", children: text }), (0, import_jsx_runtime3.jsx)(ChevronDown, { "aria-hidden": true, className: "size-3 shrink-0" })] }), (0, import_jsx_runtime3.jsxs)(PopoverContent, { align: "start", className: "w-80 max-w-[calc(100vw-2rem)]", children: [(0, import_jsx_runtime3.jsx)(PopoverHeader, { children: (0, import_jsx_runtime3.jsx)(PopoverTitle, { children: title }) }), slots.map((slot) => (0, import_jsx_runtime3.jsxs)("div", { "data-slot": "permission-scope", className: "grid min-w-0 gap-1", children: [slot.label && (0, import_jsx_runtime3.jsx)("span", { className: "text-xs text-muted-foreground", children: slot.label }), (0, import_jsx_runtime3.jsx)(ScopeControl, { object, objects, action, slot, grants, disabled, labels, onScope }), slot.configuration && (0, import_jsx_runtime3.jsx)(SlotConfiguration, { locked: disabled || configurationLocked(object, slot, objects), children: slot.configuration })] }, slot.id))] })] });
}
function OperationItem({ object, objects, action, grants, readOnly, labels, controlId, dimmed, scoped = true, onToggle, onScope }) {
  const enabled = Boolean(grants[action.id]);
  const locked = readOnly || Boolean(action.managed);
  const description = [
    action.description,
    action.humanOnly ?? (action.managed ? labels.managed : void 0)
  ].filter(Boolean).join(" · ");
  return (0, import_jsx_runtime3.jsxs)("div", { "data-slot": "permission-action", "data-enabled": enabled ? "" : void 0, className: "flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1", children: [(0, import_jsx_runtime3.jsx)(Checkbox, { id: controlId, checked: enabled, disabled: locked, "aria-describedby": description ? `${controlId}-description` : void 0, className: "data-disabled:cursor-not-allowed data-disabled:opacity-50", onCheckedChange: (on) => onToggle(action, on) }), (0, import_jsx_runtime3.jsx)("label", { htmlFor: controlId, title: description || void 0, className: cn("cursor-pointer text-sm leading-5 break-words", dimmed && "text-muted-foreground", locked && "cursor-default", action.humanOnly && locked && "text-muted-foreground", action.lapsed && "text-muted-foreground line-through"), children: action.label }), description && (0, import_jsx_runtime3.jsx)("span", { id: `${controlId}-description`, className: "sr-only", children: description }), action.humanOnly && (0, import_jsx_runtime3.jsx)("span", { "data-slot": "permission-human-only", title: action.humanOnly, className: "inline-flex rounded bg-muted px-1.5 text-xs leading-5 text-muted-foreground", children: labels.humanOnly }), action.lapsed && (0, import_jsx_runtime3.jsx)("span", { "data-slot": "permission-lapsed", className: "inline-flex rounded bg-amber-500/10 px-1.5 text-xs leading-5 text-amber-800 dark:text-amber-300", children: labels.lapsed }), action.risk && (0, import_jsx_runtime3.jsx)("span", { "data-slot": "permission-risk", className: cn("inline-flex rounded px-1.5 text-xs leading-5", action.risk === "high" ? "bg-destructive/10 text-destructive" : "bg-amber-500/10 text-amber-800 dark:text-amber-300"), children: action.risk === "high" ? labels.highRisk : labels.sensitive }), enabled && scoped && (0, import_jsx_runtime3.jsx)(ScopeTag, { object, objects, action, grants, disabled: locked, labels, onScope: (slotId, value) => onScope(action, slotId, value) }), enabled && action.warning && (0, import_jsx_runtime3.jsx)("p", { className: "basis-full text-xs leading-5 text-destructive", children: action.warning })] });
}
function objectNames(ids, objects) {
  return ids.flatMap((id) => {
    var _a;
    return ((_a = objects.find((item) => item.id === id)) == null ? void 0 : _a.label) ?? [];
  }).join(" · ");
}
function filterMenus(nodes, query, onlyChecked, value) {
  const needle = query.trim().toLocaleLowerCase();
  if (!needle && !onlyChecked)
    return nodes;
  const keep = (node, matched) => (matched || node.label.toLocaleLowerCase().includes(needle)) && (!onlyChecked || !node.public && isMenuChecked(node, value));
  return nodes.flatMap((node) => {
    var _a;
    if (!((_a = node.children) == null ? void 0 : _a.length))
      return keep(node, !needle) ? [node] : [];
    const matched = !needle || node.label.toLocaleLowerCase().includes(needle);
    const children = matched ? filterMenus(node.children, "", onlyChecked, value) : filterMenus(node.children, query, onlyChecked, value);
    return children.length ? [{ ...node, children }] : [];
  });
}
function MenuRows({ nodes, depth, value, objects, readOnly, labels, idPrefix, empty, flash, collapsed, onToggleGroup, onCheck, onOpenAction, onOpenObject }) {
  return (0, import_jsx_runtime3.jsx)(import_jsx_runtime3.Fragment, { children: nodes.map((node) => {
    var _a, _b, _c, _d;
    const group = Boolean((_a = node.children) == null ? void 0 : _a.length);
    const state = menuCheckState(node, value);
    const controlId = `${idPrefix}-${node.id}`;
    const uses = [
      ...((_b = node.uses) == null ? void 0 : _b.primary) ?? [],
      ...(((_c = node.uses) == null ? void 0 : _c.related) ?? []).filter((id) => {
        var _a2, _b2;
        return !((_b2 = (_a2 = node.uses) == null ? void 0 : _a2.primary) == null ? void 0 : _b2.includes(id));
      })
    ];
    const count = group ? void 0 : menuActionCount(node, objects, value.grants);
    const opensEmpty = empty.has(node.id);
    const folded = group && collapsed.has(node.id);
    const groupTotals = group ? menuCount([node], value) : void 0;
    return (0, import_jsx_runtime3.jsxs)(import_react.Fragment, { children: [(0, import_jsx_runtime3.jsxs)("li", { "data-slot": group ? "permission-menu-group" : "permission-menu", className: cn("flex min-w-0 items-center gap-3 border-t py-2 pr-3 first:border-t-0", group && "bg-muted/40"), style: { paddingInlineStart: `${0.75 + depth * 1.25}rem` }, children: [!group && node.public ? (0, import_jsx_runtime3.jsx)("span", { "aria-hidden": true, className: "size-4 shrink-0" }) : (0, import_jsx_runtime3.jsx)(Checkbox, { id: controlId, checked: state === "checked", indeterminate: state === "mixed", disabled: readOnly || !isMenuToggleable(node), className: "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-indeterminate:border-primary data-indeterminate:bg-primary/60", onCheckedChange: (checked) => onCheck(node, state === "mixed" ? true : checked) }), (0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1", children: [(0, import_jsx_runtime3.jsx)("label", { htmlFor: !group && node.public ? void 0 : controlId, className: cn("min-w-0 text-sm break-words", group ? "font-semibold" : !node.public && "cursor-pointer"), children: node.label }), !group && node.public && (0, import_jsx_runtime3.jsx)("span", { "data-slot": "permission-menu-public", className: "rounded bg-muted px-1.5 text-xs leading-5 text-muted-foreground", children: labels.publicPage }), count && (0, import_jsx_runtime3.jsx)(Button, { type: "button", variant: "link", size: "xs", "data-slot": "permission-menu-operations", title: objectNames(uses, objects) || void 0, className: cn("h-auto rounded px-1.5 py-0 text-xs leading-5 tabular-nums no-underline hover:underline", opensEmpty ? "bg-amber-500/10 text-amber-800 dark:text-amber-300" : count.enabled ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"), onClick: () => onOpenObject(count.object.id), children: labels.operationCount(count.enabled, count.total) }), opensEmpty && (0, import_jsx_runtime3.jsxs)("span", { "data-slot": "permission-menu-empty", className: "inline-flex items-center gap-1 text-xs leading-5 text-amber-800 dark:text-amber-300", children: [(0, import_jsx_runtime3.jsx)(TriangleAlert, { "aria-hidden": true, className: "size-3" }), labels.opensEmpty] }), !group && node.opensWith && (0, import_jsx_runtime3.jsx)(Button, { type: "button", variant: "link", size: "xs", className: "h-auto p-0 text-xs", onClick: () => onOpenAction(node.opensWith), children: labels.opensWith(((_d = findAction(objects, node.opensWith)) == null ? void 0 : _d.action.label) ?? node.opensWith) })] }), groupTotals && groupTotals.total > 0 && (0, import_jsx_runtime3.jsx)("span", { className: "shrink-0 text-xs text-muted-foreground tabular-nums", children: labels.groupChecked(groupTotals.checked, groupTotals.total) }), group && (0, import_jsx_runtime3.jsx)(Button, { type: "button", variant: "ghost", size: "icon-xs", "aria-expanded": !folded, "aria-label": labels.toggleGroup(node.label), onClick: () => onToggleGroup(node.id), children: (0, import_jsx_runtime3.jsx)(ChevronDown, { "aria-hidden": true, className: cn("transition-transform", folded && "-rotate-90") }) })] }), (flash == null ? void 0 : flash.menu) === node.id && (0, import_jsx_runtime3.jsxs)("li", { role: "status", "data-slot": "permission-menu-defaults", className: "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 border-t bg-emerald-500/5 px-3 py-1.5 text-xs text-emerald-900 dark:text-emerald-200", style: { paddingInlineStart: `${2.5 + depth * 1.25}rem` }, children: [(0, import_jsx_runtime3.jsx)("span", { className: "min-w-0", children: labels.defaultsAdded(flash.actions) }), (0, import_jsx_runtime3.jsx)(Button, { type: "button", variant: "link", size: "xs", className: "h-auto p-0 text-xs", onClick: () => onOpenObject(flash.object), children: labels.adjustOperations })] }), group && !folded && (0, import_jsx_runtime3.jsx)(MenuRows, { nodes: node.children ?? [], depth: depth + 1, value, objects, readOnly, labels, idPrefix, empty, flash, collapsed, onToggleGroup, onCheck, onOpenAction, onOpenObject })] }, node.id);
  }) });
}
function TabBadge({ count, labels }) {
  if (!count)
    return null;
  return (0, import_jsx_runtime3.jsx)("span", { "data-slot": "permission-tab-changes", "aria-label": labels.tabChanges(count), className: "rounded-full bg-amber-500/15 px-1.5 text-xs leading-5 font-normal text-amber-800 tabular-nums dark:text-amber-300", children: count });
}
function PermissionEditor({ menus, objects, value, onChange, unrestricted = false, readOnly = false, header, footer, dirty = false, settings = NO_SETTINGS, defaultTab = "menus", tabVariant = "line", framed = true, showTabCounts = tabVariant === "line", defaultObjectId, labels, className, tabs: extraTabs = NO_TABS, tabBadges, menuDefaults, builtInTabs = ALL_TABS }) {
  var _a;
  const words = { ...DEFAULT_LABELS, ...labels };
  const id = (0, import_react.useId)();
  const searchRef = (0, import_react.useRef)(null);
  const hasOperations = objects.some((object) => object.actions.length > 0);
  const visibleBuiltIns = unrestricted ? [] : builtInTabs.filter((key) => key === "objects" ? hasOperations : key !== "settings" || settings.length > 0);
  const availableTabs = [
    ...visibleBuiltIns,
    ...extraTabs.map((extra) => extra.value)
  ];
  const [requestedTab, setRequestedTab] = (0, import_react.useState)(defaultTab);
  const tab = availableTabs.includes(requestedTab) ? requestedTab : availableTabs[0];
  const [flash, setFlash] = (0, import_react.useState)();
  const [query, setQuery] = (0, import_react.useState)("");
  const [onlyEnabled, setOnlyEnabled] = (0, import_react.useState)(false);
  const [notices, setNotices] = (0, import_react.useState)([]);
  const [settingsQuery, setSettingsQuery] = (0, import_react.useState)("");
  const [settingsOnlyEnabled, setSettingsOnlyEnabled] = (0, import_react.useState)(false);
  const [menuQuery, setMenuQuery] = (0, import_react.useState)("");
  const [onlyChecked, setOnlyChecked] = (0, import_react.useState)(false);
  const [collapsedGroups, setCollapsedGroups] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
  const [pending, setPending] = (0, import_react.useState)();
  if (readOnly && pending)
    setPending(void 0);
  const [shown, setShown] = (0, import_react.useState)({ value, expected: void 0 });
  if (shown.value !== value) {
    setShown({ value, expected: void 0 });
    if (!shown.expected || JSON.stringify(shown.expected) !== JSON.stringify(value)) {
      setNotices([]);
      setPending(void 0);
      setFlash(void 0);
    }
  }
  const allObjects = (0, import_react.useMemo)(() => [...objects, ...settings.flatMap((page) => page.objects)], [objects, settings]);
  const filtered = filterObjects(objects, query);
  const grouped = new Set(objects.map((object) => object.group ?? "")).size > 1;
  const warnings = menuWarnings(menus, objects, value);
  const emptyMenus = new Set(warnings.map((warning) => warning.menu.id));
  const gaps = pageAccessGaps(menus, objects, value);
  const menuTotals = menuCount(menus, value);
  const objectTotals = objectCount(objects, value.grants);
  const settingsTotals = settingsCount(settings, value.grants);
  const reveal = () => {
    setQuery("");
    setOnlyEnabled(false);
    setNotices([]);
    setPending(void 0);
  };
  const focusObject = (objectId) => {
    requestAnimationFrame(() => {
      var _a2;
      const title = document.getElementById(`${id}-object-${objectId}`);
      title == null ? void 0 : title.focus();
      (_a2 = title == null ? void 0 : title.scrollIntoView) == null ? void 0 : _a2.call(title, { block: "start" });
    });
  };
  (0, import_react.useEffect)(() => {
    var _a2;
    if (!defaultObjectId || defaultTab !== "objects")
      return;
    const title = document.getElementById(`${id}-object-${defaultObjectId}`);
    title == null ? void 0 : title.focus();
    (_a2 = title == null ? void 0 : title.scrollIntoView) == null ? void 0 : _a2.call(title, { block: "start" });
  }, [id, defaultObjectId, defaultTab]);
  const commitValue = (next, changeNotices) => {
    if (!changeNotices.length && JSON.stringify(next) === JSON.stringify(value)) {
      setPending(void 0);
      return;
    }
    setShown({ value, expected: next });
    setNotices(changeNotices);
    setPending(void 0);
    setFlash(void 0);
    onChange(next);
  };
  const commit = (change) => commitValue({ menus: value.menus, grants: change.grants }, change.notices);
  const ask = (message, apply, risky, detail) => {
    setNotices([]);
    setPending({ message, apply, risky, detail });
  };
  const toggle = (action, enabled) => {
    var _a2;
    if (readOnly)
      return;
    if (enabled) {
      if (action.risk === "high") {
        ask([words.confirmRisky(action.label), action.warning].filter(Boolean).join(" "), (draft) => {
          const change = setActionEnabled(allObjects, draft.grants, action.id, true);
          return {
            value: { menus: draft.menus, grants: change.grants },
            notices: change.notices
          };
        }, true, (_a2 = findAction(allObjects, action.id)) == null ? void 0 : _a2.object.notice);
        return;
      }
      commit(setActionEnabled(allObjects, value.grants, action.id, true));
      return;
    }
    const dependents = dependentsOf(allObjects, value.grants, [action.id]);
    if (!dependents.length || dependents.some((item) => item.managed)) {
      commit(setActionEnabled(allObjects, value.grants, action.id, false));
      return;
    }
    ask(words.confirmDisable([action.label], dependents.map((item) => item.label)), (draft) => {
      const change = setActionEnabled(allObjects, draft.grants, action.id, false);
      return {
        value: { menus: draft.menus, grants: change.grants },
        notices: change.notices
      };
    });
  };
  const quick = (object, mode) => {
    if (readOnly)
      return;
    const { own, others } = quickSetRemovals(allObjects, value.grants, object, mode);
    if (!others.length || dependentsOf(allObjects, value.grants, own).some((item) => item.managed)) {
      commit(applyQuickSet(allObjects, value.grants, object, mode));
      return;
    }
    ask(words.confirmDisable([object.label], others.map((item) => item.label)), (draft) => {
      const change = applyQuickSet(allObjects, draft.grants, object, mode);
      return {
        value: { menus: draft.menus, grants: change.grants },
        notices: change.notices
      };
    });
  };
  const quickMany = (targets, mode, group) => {
    if (readOnly)
      return;
    const others = quickSetManyRemovals(allObjects, value.grants, targets, mode);
    if (!others.length) {
      commit(applyQuickSetMany(allObjects, value.grants, targets, mode));
      return;
    }
    ask(words.confirmDisable([group], others.map((item) => item.label)), (draft) => {
      const change = applyQuickSetMany(allObjects, draft.grants, targets, mode);
      return {
        value: { menus: draft.menus, grants: change.grants },
        notices: change.notices
      };
    });
  };
  const check = (node, checked) => {
    if (readOnly || node.public || !isMenuToggleable(node))
      return;
    const next = setMenuChecked(menus, value, node.id, checked);
    const opened = checked ? menuLeaves([node]).filter((leaf) => next.menus.includes(leaf.id) && !value.menus.includes(leaf.id)) : [];
    const defaults = opened.flatMap((leaf) => (menuDefaults == null ? void 0 : menuDefaults[leaf.id]) ?? []);
    const change = defaults.length ? enableDefaults(allObjects, next.grants, defaults) : void 0;
    commitValue(change ? { menus: next.menus, grants: change.grants } : next, (change == null ? void 0 : change.notices) ?? []);
    const first = change == null ? void 0 : change.added[0];
    if (change && first) {
      const owner = findAction(allObjects, first);
      setFlash({
        menu: opened.length === 1 && opened[0] ? opened[0].id : node.id,
        actions: change.added.map((id2) => {
          var _a2;
          return ((_a2 = findAction(allObjects, id2)) == null ? void 0 : _a2.action.label) ?? id2;
        }),
        object: (owner == null ? void 0 : owner.object.id) ?? ""
      });
    }
  };
  const openObject = (objectId) => {
    if (!objects.some((object) => object.id === objectId))
      return;
    reveal();
    setRequestedTab("objects");
    setFlash(void 0);
    focusObject(objectId);
  };
  const openAction = (actionId) => {
    const found = findAction(allObjects, actionId);
    if (!found)
      return;
    reveal();
    setRequestedTab("objects");
    focusObject(found.object.id);
  };
  const openView = (warning) => {
    reveal();
    setRequestedTab("objects");
    focusObject(warning.object.id);
  };
  const status = tab === "menus" ? warnings.length ? words.attention(warnings.length) : void 0 : void 0;
  const footerBar = (0, import_jsx_runtime3.jsxs)("div", { "data-slot": "permission-save-bar", className: "sticky bottom-3 z-10 mx-3 mb-3 flex min-w-0 flex-wrap items-center gap-2 rounded-lg border bg-card px-4 py-2.5 text-card-foreground shadow-sm", children: [(0, import_jsx_runtime3.jsxs)("span", { role: "status", className: "mr-auto inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-sm", children: [(0, import_jsx_runtime3.jsxs)("span", { className: "inline-flex items-center gap-1.5", children: [(0, import_jsx_runtime3.jsx)("span", { "aria-hidden": true, className: "size-1.5 rounded-full bg-amber-400" }), words.unsaved] }), status && (0, import_jsx_runtime3.jsx)("span", { className: "text-muted-foreground", children: status })] }), footer && (0, import_jsx_runtime3.jsx)("div", { className: "flex flex-wrap items-center gap-2", children: footer })] });
  const saveBar = dirty && !unrestricted && footer ? footerBar : null;
  const messages = (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [(0, import_jsx_runtime3.jsx)(AlertDialog, { open: Boolean(pending), onOpenChange: (open) => {
    if (!open)
      setPending(void 0);
  }, children: (0, import_jsx_runtime3.jsxs)(AlertDialogContent, { size: "sm", children: [(0, import_jsx_runtime3.jsxs)(AlertDialogHeader, { children: [(0, import_jsx_runtime3.jsx)(AlertDialogTitle, { children: (pending == null ? void 0 : pending.risky) ? words.confirmRiskyTitle : words.confirmDisableTitle }), (0, import_jsx_runtime3.jsx)(AlertDialogDescription, { children: pending == null ? void 0 : pending.message })] }), (pending == null ? void 0 : pending.detail) && (0, import_jsx_runtime3.jsx)("div", { className: "rounded-lg border bg-muted/40 px-3 py-2 text-sm text-muted-foreground", children: pending.detail }), (0, import_jsx_runtime3.jsxs)(AlertDialogFooter, { children: [(0, import_jsx_runtime3.jsx)(AlertDialogCancel, { children: words.cancel }), (0, import_jsx_runtime3.jsx)(AlertDialogAction, { variant: "destructive", onClick: () => {
    if (readOnly || !pending)
      return;
    const change = pending.apply(value);
    commitValue(change.value, change.notices);
  }, children: (pending == null ? void 0 : pending.risky) ? words.confirmRiskyAction : words.confirm })] })] }) }), notices.length > 0 && (0, import_jsx_runtime3.jsx)("div", { role: "status", className: "grid min-w-0 gap-1 rounded-lg border bg-muted/40 px-3 py-2 text-sm", children: notices.map((notice, index) => (0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-0 items-start gap-2", children: [(0, import_jsx_runtime3.jsx)("span", { className: "min-w-0 flex-1", children: words.notice(notice) }), index === 0 && (0, import_jsx_runtime3.jsx)(Button, { type: "button", variant: "ghost", size: "icon-xs", "aria-label": words.dismiss, onClick: () => setNotices([]), children: (0, import_jsx_runtime3.jsx)(X, { "aria-hidden": true }) })] }, notice.kind)) })] });
  const filtering = Boolean(menuQuery.trim()) || onlyChecked;
  const shownMenus = filterMenus(menus, menuQuery, onlyChecked, value);
  const panelClass = cn("grid min-w-0 gap-3 py-4", framed && "px-4");
  const menusPanel = (0, import_jsx_runtime3.jsxs)("div", { className: panelClass, children: [readOnly && (0, import_jsx_runtime3.jsx)("p", { className: "text-xs text-muted-foreground", children: words.readOnly }), warnings.map((warning) => (0, import_jsx_runtime3.jsxs)("div", { "data-slot": "permission-menu-warning", className: "flex min-w-0 flex-wrap items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/5 px-3 py-2 text-sm text-amber-900 dark:text-amber-200", children: [(0, import_jsx_runtime3.jsx)(TriangleAlert, { "aria-hidden": true, className: "size-4 shrink-0" }), (0, import_jsx_runtime3.jsx)("span", { className: "min-w-0 flex-1 basis-60", children: words.emptyPage(warning.menu.label, warning.object.label) }), (0, import_jsx_runtime3.jsx)(Button, { type: "button", variant: "outline", size: "sm", onClick: () => openView(warning), children: words.openView(warning.action.label) })] }, `${warning.menu.id}:${warning.object.id}`)), messages, menus.length > 0 && (0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2", children: [(0, import_jsx_runtime3.jsxs)(InputGroup, { className: "w-full @min-[44rem]/permissions:w-72", children: [(0, import_jsx_runtime3.jsx)(InputGroupAddon, { children: (0, import_jsx_runtime3.jsx)(Search, { "aria-hidden": true }) }), (0, import_jsx_runtime3.jsx)(InputGroupInput, { value: menuQuery, "aria-label": words.searchPages, placeholder: words.searchPages, onChange: (event) => setMenuQuery(event.target.value) }), menuQuery && (0, import_jsx_runtime3.jsx)(InputGroupAddon, { align: "inline-end", children: (0, import_jsx_runtime3.jsx)(InputGroupButton, { type: "button", size: "icon-xs", "aria-label": words.clearSearch, onClick: () => setMenuQuery(""), children: (0, import_jsx_runtime3.jsx)(X, { "aria-hidden": true }) }) })] }), (0, import_jsx_runtime3.jsxs)("label", { className: "inline-flex cursor-pointer items-center gap-2 text-sm", children: [(0, import_jsx_runtime3.jsx)(Switch, { size: "sm", checked: onlyChecked, onCheckedChange: (on) => setOnlyChecked(on) }), words.onlyChecked] })] }), menus.length && !shownMenus.length ? (0, import_jsx_runtime3.jsx)("p", { role: "status", className: "text-sm text-muted-foreground", children: words.noMatchingPages }) : menus.length ? (0, import_jsx_runtime3.jsx)("div", { className: "min-w-0 overflow-hidden rounded-lg border", children: (0, import_jsx_runtime3.jsx)("ul", { "data-slot": "permission-menus", className: "min-w-0", children: (0, import_jsx_runtime3.jsx)(MenuRows, { nodes: shownMenus, collapsed: filtering ? NO_GROUPS : collapsedGroups, onToggleGroup: (groupId) => setCollapsedGroups((current) => {
    const next = new Set(current);
    if (!next.delete(groupId))
      next.add(groupId);
    return next;
  }), depth: 0, value, objects, readOnly, labels: words, idPrefix: `${id}-menu`, empty: emptyMenus, flash, onCheck: check, onOpenAction: openAction, onOpenObject: openObject }) }) }) : (0, import_jsx_runtime3.jsx)("p", { className: "text-sm text-muted-foreground", children: words.noMenus })] });
  const objectRow = (object) => {
    const titleId = `${id}-object-${object.id}`;
    const view = viewActionOf(object);
    const { basic, business } = orderedActions(object);
    const others = [...basic, ...business].filter((action) => !action.view);
    const viewOn = Boolean(view && value.grants[view.id]);
    const status2 = objectStatus(object, value.grants);
    const selection = quickSelection([object], value.grants);
    const settable = object.actions.some((action) => !action.risk && !action.managed);
    const gap = gaps.find((item2) => item2.object.id === object.id);
    const usedBy = menuLeaves(menus).filter((menu) => {
      var _a2, _b, _c, _d;
      return ((_b = (_a2 = menu.uses) == null ? void 0 : _a2.primary) == null ? void 0 : _b.includes(object.id)) || ((_d = (_c = menu.uses) == null ? void 0 : _c.related) == null ? void 0 : _d.includes(object.id));
    }).map((menu) => menu.label);
    const pages = usedBy.length ? usedBy : object.usedOn ?? [];
    const item = (action) => (0, import_jsx_runtime3.jsx)(OperationItem, {
      object,
      objects: allObjects,
      action,
      grants: value.grants,
      readOnly,
      labels: words,
      controlId: `${id}-${action.id}`,
      // Operations need View: while it is off they read as unavailable, and checking one turns View on.
      dimmed: Boolean(view) && !action.view && !viewOn,
      onToggle: toggle,
      onScope: (target, slotId, scope) => commit(setScopeValue(allObjects, value.grants, target.id, slotId, scope))
    }, action.id);
    return (0, import_jsx_runtime3.jsxs)("section", { "aria-labelledby": titleId, "data-slot": "permission-object", "data-state": status2.state, className: cn(OBJECT_ROW, "border-t py-2.5"), children: [(0, import_jsx_runtime3.jsx)("div", { className: "flex justify-center pt-0.5", children: (0, import_jsx_runtime3.jsx)(Checkbox, { "aria-label": words.selectObject(object.label), title: words.quickAllHint, checked: selection === "all", indeterminate: selection === "some", disabled: readOnly || !settable, className: SELECT_BOX, onCheckedChange: () => quick(object, selection === "all" ? "none" : "all") }) }), (0, import_jsx_runtime3.jsxs)("div", { className: "grid min-w-0 content-start gap-0.5", children: [(0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1", children: [(0, import_jsx_runtime3.jsx)("h3", { id: titleId, tabIndex: -1, title: object.description, className: "text-sm font-semibold outline-none", children: object.label }), (0, import_jsx_runtime3.jsxs)("span", { className: cn("rounded px-1.5 text-xs leading-5 tabular-nums", status2.enabled ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"), children: [(0, import_jsx_runtime3.jsxs)("span", { "aria-hidden": true, children: [status2.enabled, "/", status2.total] }), (0, import_jsx_runtime3.jsx)("span", { className: "sr-only", children: status2.enabled ? words.objectEnabled(status2.enabled, status2.total) : words.objectOff })] })] }), gap ? (0, import_jsx_runtime3.jsxs)("p", { role: "note", "data-slot": "permission-object-page-gap", className: "flex min-w-0 items-start gap-1 text-xs text-amber-700 dark:text-amber-400", children: [(0, import_jsx_runtime3.jsx)(TriangleAlert, { "aria-hidden": true, className: "mt-0.5 size-3 shrink-0" }), (0, import_jsx_runtime3.jsx)("span", { className: "min-w-0", children: words.missingPage(gap.menus.map((menu) => menu.label)) })] }) : (0, import_jsx_runtime3.jsx)("p", { "data-slot": "permission-object-used-on", className: "text-xs break-words text-muted-foreground", children: pages.length ? words.usedOn(pages) : words.notOnPage })] }), (0, import_jsx_runtime3.jsx)("div", { className: "col-start-2 min-w-0 @min-[44rem]/permissions:col-start-auto", children: view ? item(view) : (0, import_jsx_runtime3.jsx)("span", { "aria-hidden": true, className: "hidden text-muted-foreground/50 @min-[44rem]/permissions:inline", children: "—" }) }), (0, import_jsx_runtime3.jsx)("div", { className: "col-start-2 min-w-0 @min-[44rem]/permissions:col-start-auto", children: others.length ? (0, import_jsx_runtime3.jsx)("ul", { "data-slot": "permission-actions", className: "flex min-w-0 flex-wrap gap-x-5 gap-y-2", children: others.map((action) => (0, import_jsx_runtime3.jsx)("li", { className: "min-w-0", children: item(action) }, action.id)) }) : (0, import_jsx_runtime3.jsx)("span", { "aria-hidden": true, className: "hidden text-muted-foreground/50 @min-[44rem]/permissions:inline", children: "—" }) }), object.notice && (0, import_jsx_runtime3.jsxs)("div", { "data-slot": "permission-object-notice", className: "col-span-full col-start-2 flex min-w-0 items-start gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-sm text-muted-foreground", children: [(0, import_jsx_runtime3.jsx)(Info, { "aria-hidden": true, className: "mt-0.5 size-4 shrink-0" }), (0, import_jsx_runtime3.jsx)("div", { className: "min-w-0", children: object.notice })] }), object.footnote && (0, import_jsx_runtime3.jsx)("p", { "data-slot": "permission-object-footnote", className: "col-span-full col-start-2 min-w-0 text-xs text-muted-foreground", children: object.footnote })] }, object.id);
  };
  const settingsSearch = settingsQuery.trim().toLocaleLowerCase();
  const shownSettings = settings.filter((page) => (!settingsSearch || page.label.toLocaleLowerCase().includes(settingsSearch) || page.objects.some((object) => object.actions.some((action) => action.label.toLocaleLowerCase().includes(settingsSearch)))) && (!settingsOnlyEnabled || settingsLevel(page, value.grants) !== "none"));
  const settingsGroups = [
    ...new Set(shownSettings.map((page) => page.group ?? ""))
  ];
  const settingsGrouped = new Set(settings.map((page) => page.group ?? "")).size > 1;
  const entryOf = (page) => {
    const first = page.objects[0];
    return first ? viewActionOf(first) ?? first.actions[0] : void 0;
  };
  const canOpenPage = (page) => {
    const entry = entryOf(page);
    return Boolean(entry && value.grants[entry.id]);
  };
  const visibleSettings = settings.filter(canOpenPage);
  const settingsItem = (object, action, dimmed) => (0, import_jsx_runtime3.jsx)(OperationItem, { object, objects: allObjects, action, grants: value.grants, readOnly, labels: words, controlId: `${id}-${action.id}`, dimmed, scoped: false, onToggle: toggle, onScope: () => void 0 }, action.id);
  const noticeShown = (object) => object.actions.some((action) => value.grants[action.id]);
  const settingsRow = (page) => {
    const titleId = `${id}-settings-${page.id}`;
    const entry = entryOf(page);
    const entryObject = page.objects[0];
    const entryOn = Boolean(entry && value.grants[entry.id]);
    const status2 = objectStatus(settingsPageObject(page), value.grants);
    const selection = quickSelection(page.objects, value.grants);
    const settable = page.objects.some((object) => object.actions.some((action) => !action.risk && !action.managed));
    const lines = page.objects.map((object) => ({
      object,
      actions: [
        ...orderedActions(object).basic,
        ...orderedActions(object).business
      ].filter((action) => action.id !== (entry == null ? void 0 : entry.id))
    })).filter((line) => line.actions.length > 0);
    return (0, import_jsx_runtime3.jsxs)("section", { "aria-labelledby": titleId, "data-slot": "permission-settings-page", "data-state": status2.state, className: cn(OBJECT_ROW, "border-t py-2.5"), children: [(0, import_jsx_runtime3.jsx)("div", { className: "flex justify-center pt-0.5", children: (0, import_jsx_runtime3.jsx)(Checkbox, { "aria-label": words.selectObject(page.label), title: words.quickAllHint, checked: selection === "all", indeterminate: selection === "some", disabled: readOnly || !settable, className: SELECT_BOX, onCheckedChange: () => quickMany(page.objects, selection === "all" ? "none" : "all", page.label) }) }), (0, import_jsx_runtime3.jsx)("div", { className: "grid min-w-0 content-start gap-0.5", children: (0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1", children: [(0, import_jsx_runtime3.jsx)("h3", { id: titleId, title: page.description, className: "text-sm font-semibold", children: page.label }), (0, import_jsx_runtime3.jsxs)("span", { className: cn("rounded px-1.5 text-xs leading-5 tabular-nums", status2.enabled ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"), children: [(0, import_jsx_runtime3.jsxs)("span", { "aria-hidden": true, children: [status2.enabled, "/", status2.total] }), (0, import_jsx_runtime3.jsx)("span", { className: "sr-only", children: status2.enabled ? words.objectEnabled(status2.enabled, status2.total) : words.objectOff })] })] }) }), (0, import_jsx_runtime3.jsx)("div", { className: "col-start-2 min-w-0 @min-[44rem]/permissions:col-start-auto", children: entry && entryObject && settingsItem(entryObject, entry, false) }), (0, import_jsx_runtime3.jsx)("div", { className: "col-start-2 grid min-w-0 gap-2 @min-[44rem]/permissions:col-start-auto", children: lines.length ? lines.map(({ object, actions }) => (0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-0 flex-wrap items-start gap-x-5 gap-y-2", children: [page.objects.length > 1 && (0, import_jsx_runtime3.jsx)("span", { className: "w-full text-xs leading-5 text-muted-foreground @min-[44rem]/permissions:w-24 @min-[44rem]/permissions:shrink-0", children: object.label }), (0, import_jsx_runtime3.jsx)("ul", { "data-slot": "permission-actions", className: "flex min-w-0 flex-1 flex-wrap gap-x-5 gap-y-2", children: actions.map((action) => (0, import_jsx_runtime3.jsx)("li", { className: "min-w-0", children: settingsItem(object, action, object === entryObject && !entryOn) }, action.id)) })] }, object.id)) : (0, import_jsx_runtime3.jsx)("span", { "aria-hidden": true, className: "hidden text-muted-foreground/50 @min-[44rem]/permissions:inline", children: "—" }) }), page.objects.map((object) => noticeShown(object) && object.notice && (0, import_jsx_runtime3.jsxs)("div", { "data-slot": "permission-object-notice", className: "col-span-full col-start-2 flex min-w-0 items-start gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-xs text-muted-foreground", children: [(0, import_jsx_runtime3.jsx)(Info, { "aria-hidden": true, className: "mt-0.5 size-4 shrink-0" }), (0, import_jsx_runtime3.jsx)("div", { className: "min-w-0", children: object.notice })] }, object.id)), page.objects.map((object) => object.footnote && (0, import_jsx_runtime3.jsx)("p", { "data-slot": "permission-object-footnote", className: "col-span-full col-start-2 min-w-0 text-xs text-muted-foreground", children: object.footnote }, `${object.id}-footnote`))] }, page.id);
  };
  const settingsPanel = (0, import_jsx_runtime3.jsxs)("div", { className: panelClass, children: [readOnly && (0, import_jsx_runtime3.jsx)("p", { className: "text-xs text-muted-foreground", children: words.readOnly }), (0, import_jsx_runtime3.jsx)("p", { "data-slot": "permission-settings-summary", className: "rounded-lg bg-muted/50 px-3 py-2 text-sm", children: visibleSettings.length ? words.settingsVisible(visibleSettings.map((page) => page.label)) : words.settingsNoneVisible }), (0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2", children: [(0, import_jsx_runtime3.jsx)("div", { className: "w-full @min-[44rem]/permissions:w-72", children: (0, import_jsx_runtime3.jsxs)(InputGroup, { children: [(0, import_jsx_runtime3.jsx)(InputGroupAddon, { children: (0, import_jsx_runtime3.jsx)(Search, { "aria-hidden": true }) }), (0, import_jsx_runtime3.jsx)(InputGroupInput, { value: settingsQuery, "aria-label": words.searchSettings, placeholder: words.searchSettings, onChange: (event) => setSettingsQuery(event.target.value) }), settingsQuery && (0, import_jsx_runtime3.jsx)(InputGroupAddon, { align: "inline-end", children: (0, import_jsx_runtime3.jsx)(InputGroupButton, { type: "button", size: "icon-xs", "aria-label": words.clearSearch, onClick: () => setSettingsQuery(""), children: (0, import_jsx_runtime3.jsx)(X, { "aria-hidden": true }) }) })] }) }), (0, import_jsx_runtime3.jsxs)("label", { className: "inline-flex cursor-pointer items-center gap-2 text-sm", children: [(0, import_jsx_runtime3.jsx)(Switch, { size: "sm", checked: settingsOnlyEnabled, onCheckedChange: (on) => setSettingsOnlyEnabled(on) }), words.onlyEnabled] })] }), messages, shownSettings.length ? (0, import_jsx_runtime3.jsxs)("div", { "data-slot": "permission-settings-table", className: "min-w-0 overflow-hidden rounded-lg border", children: [(0, import_jsx_runtime3.jsxs)("div", { "aria-hidden": true, className: cn(OBJECT_ROW, "hidden bg-muted/40 py-2 text-xs font-medium text-muted-foreground @min-[44rem]/permissions:grid"), children: [(0, import_jsx_runtime3.jsx)("span", {}), (0, import_jsx_runtime3.jsx)("span", { children: words.settingsPageColumn }), (0, import_jsx_runtime3.jsx)("span", { children: words.settingsEntryColumn }), (0, import_jsx_runtime3.jsx)("span", { children: words.settingsActionsColumn })] }), settingsGroups.map((group) => {
    const members = settings.filter((page) => (page.group ?? "") === group);
    const targets = members.flatMap((page) => page.objects);
    const selection = quickSelection(targets, value.grants);
    const opened = members.filter(canOpenPage).length;
    return (0, import_jsx_runtime3.jsxs)("div", { role: "group", "aria-label": group || void 0, "data-slot": "permission-settings-group", className: "min-w-0", children: [settingsGrouped && group && (0, import_jsx_runtime3.jsxs)("div", { className: cn(OBJECT_ROW, "items-center border-t bg-muted/60 py-2"), children: [(0, import_jsx_runtime3.jsx)("div", { className: "flex justify-center", children: (0, import_jsx_runtime3.jsx)(Checkbox, { "aria-label": words.selectGroup(group), title: words.quickAllHint, checked: selection === "all", indeterminate: selection === "some", disabled: readOnly, className: SELECT_BOX, onCheckedChange: () => quickMany(targets, selection === "all" ? "none" : "all", group) }) }), (0, import_jsx_runtime3.jsxs)("div", { className: "col-span-full col-start-2 flex min-w-0 flex-wrap items-baseline gap-x-2", children: [(0, import_jsx_runtime3.jsx)("h2", { className: "text-sm font-semibold", children: group }), (0, import_jsx_runtime3.jsx)("span", { className: "text-xs text-muted-foreground tabular-nums", children: words.settingsGroupEnabled(opened, members.length) })] })] }), shownSettings.filter((page) => (page.group ?? "") === group).map(settingsRow)] }, group);
  })] }) : (0, import_jsx_runtime3.jsx)("p", { role: "status", className: "px-2 py-3 text-sm text-muted-foreground", children: words.noResults })] });
  const searchBox = (0, import_jsx_runtime3.jsxs)(InputGroup, { children: [(0, import_jsx_runtime3.jsx)(InputGroupAddon, { children: (0, import_jsx_runtime3.jsx)(Search, { "aria-hidden": true }) }), (0, import_jsx_runtime3.jsx)(InputGroupInput, { ref: searchRef, value: query, "aria-label": words.search, placeholder: words.search, onChange: (event) => setQuery(event.target.value) }), query && (0, import_jsx_runtime3.jsx)(InputGroupAddon, { align: "inline-end", children: (0, import_jsx_runtime3.jsx)(InputGroupButton, { type: "button", size: "icon-xs", "aria-label": words.clearSearch, onClick: () => {
    var _a2;
    setQuery("");
    (_a2 = searchRef.current) == null ? void 0 : _a2.focus();
  }, children: (0, import_jsx_runtime3.jsx)(X, { "aria-hidden": true }) }) })] });
  const shownObjects = onlyEnabled ? filtered.filter((object) => objectStatus(object, value.grants).enabled) : filtered;
  const groups = [...new Set(shownObjects.map((object) => object.group ?? ""))];
  const objectsPanel = (0, import_jsx_runtime3.jsxs)("div", { className: panelClass, children: [objects.length > 0 && (0, import_jsx_runtime3.jsxs)("p", { "data-slot": "permission-objects-hint", className: "flex min-w-0 items-start gap-2 rounded-lg bg-primary/5 px-3 py-2 text-xs text-muted-foreground", children: [(0, import_jsx_runtime3.jsx)(Info, { "aria-hidden": true, className: "mt-0.5 size-3.5 shrink-0" }), (0, import_jsx_runtime3.jsx)("span", { className: "min-w-0", children: words.objectsHint })] }), objects.length > 0 && (0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2", children: [(0, import_jsx_runtime3.jsx)("div", { className: "w-full @min-[44rem]/permissions:w-72", children: searchBox }), (0, import_jsx_runtime3.jsxs)("label", { className: "inline-flex cursor-pointer items-center gap-2 text-sm", children: [(0, import_jsx_runtime3.jsx)(Switch, { size: "sm", checked: onlyEnabled, onCheckedChange: (on) => setOnlyEnabled(on) }), words.onlyEnabled] })] }), readOnly && (0, import_jsx_runtime3.jsx)("p", { className: "text-xs text-muted-foreground", children: words.readOnly }), messages, shownObjects.length ? (0, import_jsx_runtime3.jsxs)("nav", { "aria-label": words.objects, "data-slot": "permission-object-table", className: "min-w-0 overflow-hidden rounded-lg border", children: [(0, import_jsx_runtime3.jsxs)("div", { "aria-hidden": grouped, className: cn(OBJECT_ROW, "bg-muted/40 py-2 text-xs font-medium text-muted-foreground", grouped && "hidden @min-[44rem]/permissions:grid"), children: [(0, import_jsx_runtime3.jsx)("div", { className: "flex justify-center", children: !grouped && (0, import_jsx_runtime3.jsx)(Checkbox, { "aria-label": words.selectAll, title: words.quickAllHint, checked: quickSelection(objects, value.grants) === "all", indeterminate: quickSelection(objects, value.grants) === "some", disabled: readOnly, className: SELECT_BOX, onCheckedChange: () => quickMany(objects, quickSelection(objects, value.grants) === "all" ? "none" : "all", words.selectAll) }) }), (0, import_jsx_runtime3.jsx)("span", { className: cn(!grouped && "self-center"), children: words.objectColumn }), (0, import_jsx_runtime3.jsx)("span", { className: "hidden @min-[44rem]/permissions:inline", children: words.viewColumn }), (0, import_jsx_runtime3.jsx)("span", { className: "hidden @min-[44rem]/permissions:inline", children: words.operationsColumn })] }), groups.map((group) => {
    const members = objects.filter((object) => (object.group ?? "") === group);
    const shown2 = shownObjects.filter((object) => (object.group ?? "") === group);
    const selection = quickSelection(members, value.grants);
    const enabled = members.filter((object) => objectStatus(object, value.grants).enabled).length;
    return (0, import_jsx_runtime3.jsxs)("div", { role: "group", "aria-label": group || void 0, "data-slot": "permission-object-group", className: "min-w-0", children: [grouped && group && (0, import_jsx_runtime3.jsxs)("div", { className: cn(OBJECT_ROW, "items-center border-t bg-muted/60 py-2"), children: [(0, import_jsx_runtime3.jsx)("div", { className: "flex justify-center", children: (0, import_jsx_runtime3.jsx)(Checkbox, { "aria-label": words.selectGroup(group), title: words.quickAllHint, checked: selection === "all", indeterminate: selection === "some", disabled: readOnly, className: SELECT_BOX, onCheckedChange: () => quickMany(members, selection === "all" ? "none" : "all", group) }) }), (0, import_jsx_runtime3.jsxs)("div", { className: "col-span-full col-start-2 flex min-w-0 flex-wrap items-baseline gap-x-2", children: [(0, import_jsx_runtime3.jsx)("h2", { className: "text-sm font-semibold", children: group }), (0, import_jsx_runtime3.jsx)("span", { className: "text-xs text-muted-foreground tabular-nums", children: words.groupEnabled(enabled, members.length) })] })] }), shown2.map(objectRow)] }, group);
  })] }) : (0, import_jsx_runtime3.jsx)("p", { role: "status", className: "px-2 py-3 text-sm text-muted-foreground", children: objects.length ? words.noResults : words.empty })] });
  return (0, import_jsx_runtime3.jsxs)("div", { "data-slot": "permission-editor", className: cn("@container/permissions min-w-0", framed && "rounded-lg border bg-card text-card-foreground", className), children: [(header || unrestricted) && (0, import_jsx_runtime3.jsxs)("div", { className: cn("pb-1", framed && "px-4 pt-3", tabVariant === "folder" && "bg-muted/50 pb-3"), children: [header ?? (0, import_jsx_runtime3.jsx)("h2", { className: "text-base font-semibold", children: words.unrestrictedTitle }), unrestricted && (0, import_jsx_runtime3.jsx)("p", { className: "mt-3 text-sm text-muted-foreground", children: words.unrestrictedDescription })] }), tab && (0, import_jsx_runtime3.jsxs)(Tabs, { className: "gap-0", value: tab, onValueChange: (next) => {
    setRequestedTab(next);
    setNotices([]);
    setPending(void 0);
    setFlash(void 0);
  }, children: [(0, import_jsx_runtime3.jsx)("div", { className: cn("overflow-x-auto", framed && "px-4", tabVariant === "folder" && "bg-muted/50 shadow-[inset_0_-1px_var(--border)]"), children: (0, import_jsx_runtime3.jsxs)(TabsList, { variant: tabVariant, activateOnFocus: tabVariant === "folder", className: cn("flex w-max", tabVariant === "folder" ? "group-data-horizontal/tabs:h-9" : "gap-3 py-0 group-data-horizontal/tabs:h-10"), children: [visibleBuiltIns.includes("menus") && (0, import_jsx_runtime3.jsxs)(TabsTrigger, { value: "menus", className: TAB_TRIGGER, children: [tabVariant === "folder" && (0, import_jsx_runtime3.jsx)(LayoutPanelLeft, { "aria-hidden": true }), words.menusTab, showTabCounts && (0, import_jsx_runtime3.jsx)("span", { className: TAB_COUNT, children: words.tabCount(menuTotals.checked, menuTotals.total) }), (0, import_jsx_runtime3.jsx)(TabBadge, { count: tabBadges == null ? void 0 : tabBadges.menus, labels: words })] }), visibleBuiltIns.includes("objects") && (0, import_jsx_runtime3.jsxs)(TabsTrigger, { value: "objects", className: TAB_TRIGGER, children: [tabVariant === "folder" && (0, import_jsx_runtime3.jsx)(Layers, { "aria-hidden": true }), words.objectsTab, showTabCounts && (0, import_jsx_runtime3.jsx)("span", { className: TAB_COUNT, children: words.tabCount(objectTotals.enabled, objectTotals.total) }), (0, import_jsx_runtime3.jsx)(TabBadge, { count: tabBadges == null ? void 0 : tabBadges.objects, labels: words })] }), visibleBuiltIns.includes("settings") && (0, import_jsx_runtime3.jsxs)(TabsTrigger, { value: "settings", className: TAB_TRIGGER, children: [tabVariant === "folder" && (0, import_jsx_runtime3.jsx)(SlidersHorizontal, { "aria-hidden": true }), words.settingsTab, showTabCounts && (0, import_jsx_runtime3.jsx)("span", { className: TAB_COUNT, children: words.tabCount(settingsTotals.enabled, settingsTotals.total) }), (0, import_jsx_runtime3.jsx)(TabBadge, { count: tabBadges == null ? void 0 : tabBadges.settings, labels: words })] }), extraTabs.map((extra) => (0, import_jsx_runtime3.jsxs)(TabsTrigger, { value: extra.value, className: TAB_TRIGGER, children: [tabVariant === "folder" && (extra.icon ?? (0, import_jsx_runtime3.jsx)(Layers, { "aria-hidden": true })), extra.label, (0, import_jsx_runtime3.jsx)(TabBadge, { count: tabBadges == null ? void 0 : tabBadges[extra.value], labels: words })] }, extra.value))] }) }), (0, import_jsx_runtime3.jsx)(TabsContent, { value: tab, children: extraTabs.some((extra) => extra.value === tab) ? (0, import_jsx_runtime3.jsx)("div", { className: cn("min-w-0 py-4", framed && "px-4"), children: (_a = extraTabs.find((extra) => extra.value === tab)) == null ? void 0 : _a.content }) : tab === "menus" && builtInTabs.includes("menus") ? menusPanel : tab === "settings" && settings.length && builtInTabs.includes("settings") ? settingsPanel : tab === "objects" ? objectsPanel : null }, tab)] }), saveBar] });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/permission-editor-labels.js
var import_react2 = __toESM(require_react(), 1);
function usePermissionEditorLabels() {
  const { t, i18n } = useTranslation();
  return (0, import_react2.useMemo)(() => {
    const format = new Intl.ListFormat(i18n.language, { type: "conjunction" });
    const list2 = (items) => format.format(items);
    const k = (key, values) => t(`settings.permissionEditor.${key}`, values);
    return {
      menusTab: k("menusTab"),
      objectsTab: k("objectsTab"),
      settingsTab: k("settingsTab"),
      tabCount: (count, total) => k("tabCount", { count, total }),
      noMenus: k("noMenus"),
      emptyPage: (menu, object) => k("emptyPage", { menu, object }),
      openView: (action) => k("openView", { action }),
      opensWith: (action) => k("opensWith", { action }),
      attention: (count) => k("attention", { count }),
      objects: k("objects"),
      search: k("search"),
      clearSearch: k("clearSearch"),
      noResults: k("noResults"),
      empty: k("empty"),
      objectEnabled: (enabled, total) => k("objectEnabled", { enabled, total }),
      objectOff: k("objectOff"),
      objectColumn: k("objectColumn"),
      viewColumn: k("viewColumn"),
      operationsColumn: k("operationsColumn"),
      selectObject: (object) => k("selectObject", { object }),
      selectGroup: (group) => k("selectGroup", { group }),
      selectAll: k("selectAll"),
      quickAllHint: k("quickAllHint"),
      sameAsViewShort: k("sameAsViewShort"),
      groupEnabled: (enabled, total) => k("groupEnabled", { enabled, total }),
      objectsHint: k("objectsHint"),
      onlyEnabled: k("onlyEnabled"),
      sameAsView: (scope) => k("sameAsView", { scope }),
      sameAsObjectView: (object, scope) => k("sameAsObjectView", { object, scope }),
      needsView: (object) => k("needsView", { object }),
      scopeFor: (action, scope) => scope ? k("scopeForSlot", { action, scope }) : k("scopeFor", { action }),
      managed: k("managed"),
      unsaved: t("settings.unsaved"),
      readOnly: t("settings.permissionReadOnlyHint"),
      unrestrictedTitle: k("unrestrictedTitle"),
      unrestrictedDescription: k("unrestrictedDescription"),
      confirmDisable: (actions, dependents) => k("confirmDisable", {
        actions: list2(actions),
        dependents: list2(dependents),
        count: dependents.length
      }),
      confirm: k("confirm"),
      confirmDisableTitle: k("confirmDisableTitle"),
      confirmRisky: (action) => k("confirmRisky", { action }),
      confirmRiskyTitle: k("confirmRiskyTitle"),
      confirmRiskyAction: k("confirmRiskyAction"),
      cancel: t("settings.cancel"),
      dismiss: k("dismiss"),
      operationCount: (enabled, total) => k("operationCount", { enabled, total }),
      opensEmpty: k("opensEmpty"),
      defaultsAdded: (actions) => k("defaultsAdded", {
        actions: list2(actions.map((text) => k("quoted", { text })))
      }),
      adjustOperations: k("adjustOperations"),
      usedOn: (pages) => k("usedOn", { pages: list2(pages) }),
      notOnPage: k("notOnPage"),
      missingPage: (pages) => k("missingPage", {
        pages: list2(pages.map((text) => k("quoted", { text })))
      }),
      sensitive: k("sensitive"),
      highRisk: k("highRisk"),
      settingsPageColumn: k("settingsPageColumn"),
      settingsEntryColumn: k("settingsEntryColumn"),
      settingsActionsColumn: k("settingsActionsColumn"),
      searchSettings: k("searchSettings"),
      settingsGroupEnabled: (enabled, total) => k("settingsGroupEnabled", { enabled, total }),
      settingsVisible: (pages) => k("settingsVisible", { pages: list2(pages) }),
      settingsNoneVisible: k("settingsNoneVisible"),
      publicPage: k("publicPage"),
      searchPages: k("searchPages"),
      onlyChecked: k("onlyChecked"),
      noMatchingPages: k("noMatchingPages"),
      groupChecked: (checked, total) => k("groupChecked", { checked, total }),
      toggleGroup: (group) => k("toggleGroup", { group }),
      usedOnLabel: k("usedOnLabel"),
      pageOpens: k("pageOpens"),
      pageClosed: k("pageClosed"),
      tabChanges: (count) => k("tabChanges", { count }),
      humanOnly: k("humanOnly"),
      lapsed: k("lapsed"),
      notice: (notice) => {
        switch (notice.kind) {
          case "scope-reset":
            return k("noticeScopeReset", {
              actions: list2(notice.actions),
              view: notice.view,
              count: notice.actions.length
            });
          case "auto-enabled":
            return k("noticeAutoEnabled", { actions: list2(notice.actions) });
          case "missing-requirement":
            return [
              k("noticeStaysOff", { action: notice.action }),
              notice.actions.length ? k("noticeTurnOnFirst", {
                actions: list2(notice.actions),
                count: notice.actions.length
              }) : "",
              notice.managed.length ? k("noticeManagedRequirement", {
                actions: list2(notice.managed),
                count: notice.managed.length
              }) : ""
            ].filter(Boolean).join(" ");
          case "managed-dependent":
            return k("noticeManagedDependent", {
              actions: list2(notice.actions),
              count: notice.actions.length
            });
        }
      }
    };
  }, [t, i18n.language]);
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/tab-grants.js
function grantsOfTypes(grants, types, ownsResource) {
  if (!(types == null ? void 0 : types.length))
    return [];
  return grants.filter((grant) => types.includes(grant.resource.type) && ((ownsResource == null ? void 0 : ownsResource(grant.resource)) ?? true));
}
function withTabGrants(grants, types, next, ownsResource) {
  if (!(types == null ? void 0 : types.length))
    return grants;
  const owns = (grant) => types.includes(grant.resource.type) && ((ownsResource == null ? void 0 : ownsResource(grant.resource)) ?? true);
  return [
    ...grants.filter((grant) => !owns(grant)),
    ...next.filter((grant) => owns(grant) && grant.actions.length)
  ];
}
function tabsFor(tabs, target) {
  return tabs.filter((tab) => {
    var _a;
    return (tab.targets ?? ["role"]).includes(target) && (target !== "apiKey" || Boolean((_a = tab.resourceTypes) == null ? void 0 : _a.length));
  });
}

export {
  PermissionEditor,
  usePermissionEditorLabels,
  grantsOfTypes,
  withTabGrants,
  tabsFor
};
//# sourceMappingURL=chunk-SPWJLVO5.js.map
