import {
  authorizationClientToken,
  authorizationSettingsToken,
  configurationResources,
  pagePermissionTitle
} from "./chunk-YID3WGYT.js";
import {
  useService
} from "./chunk-6C2YBHAY.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/use-authorization-client.js
function useAuthorizationClient() {
  return useService(authorizationClientToken);
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/permission-editor-model.js
function higherRisk(...risks) {
  if (risks.includes("high"))
    return "high";
  if (risks.includes("sensitive"))
    return "sensitive";
  return void 0;
}
function viewActionOf(object) {
  return object.actions.find((action) => action.view);
}
function orderedActions(object) {
  const view = object.actions.filter((action) => action.view);
  return {
    basic: [
      ...view,
      ...object.actions.filter((action) => !action.view && !action.business)
    ],
    business: object.actions.filter((action) => !action.view && action.business)
  };
}
function findAction(objects, id) {
  for (const object of objects) {
    const action = object.actions.find((item) => item.id === id);
    if (action)
      return { object, action };
  }
  return void 0;
}
function requirementsOf(object, action) {
  const view = viewActionOf(object);
  const own = action.requires ?? (view && view.id !== action.id ? [view.id] : []);
  const followed = (action.scopes ?? []).flatMap((slot) => typeof slot.followsView === "string" && slot.followsView !== action.id && !object.actions.some((item) => item.id === slot.followsView) && !own.includes(slot.followsView) ? [slot.followsView] : []);
  return followed.length ? [...own, ...followed] : own;
}
function viewSlotOf(object) {
  var _a, _b;
  return (_b = (_a = viewActionOf(object)) == null ? void 0 : _a.scopes) == null ? void 0 : _b[0];
}
function leaderOf(object, slot, objects = [], grants) {
  var _a;
  if (slot && !slot.followsView)
    return void 0;
  let owner = object;
  let action;
  if (typeof (slot == null ? void 0 : slot.followsView) === "string") {
    const id = slot.followsView;
    action = object.actions.find((item) => item.id === id);
    if (!action) {
      const found = findAction(objects, id);
      if (!found || grants && !grants[id])
        return void 0;
      ({ object: owner, action } = found);
    }
  } else
    action = viewActionOf(object);
  const leader = (_a = action == null ? void 0 : action.scopes) == null ? void 0 : _a[0];
  return action && leader && leader !== slot ? { object: owner, action, slot: leader } : void 0;
}
function followedObject(object, slot, objects, grants) {
  const leader = leaderOf(object, slot, objects, grants);
  return leader && leader.object !== object ? leader.object : void 0;
}
function blockedLeaderObject(object, slot, objects, grants) {
  const leader = leaderOf(object, slot, objects);
  return leader && !grants[leader.action.id] ? leader.object : void 0;
}
function configurationLocked(object, slot, objects) {
  return Boolean(leaderOf(object, slot, objects));
}
function slotOptions(object, slot, objects) {
  var _a, _b;
  if (slot.followsView && !((_a = slot.options) == null ? void 0 : _a.length))
    return ((_b = leaderOf(object, slot, objects)) == null ? void 0 : _b.slot.options) ?? [];
  return slot.options ?? [];
}
function ownScopeValue(object, grants, action, slot, objects) {
  var _a, _b, _c;
  const value = (_b = (_a = grants[action.id]) == null ? void 0 : _a.scopes) == null ? void 0 : _b[slot.id];
  if (value !== void 0)
    return value;
  if (slot.followsView && leaderOf(object, slot, objects, grants))
    return void 0;
  return slot.defaultValue ?? ((_c = slotOptions(object, slot, objects)[0]) == null ? void 0 : _c.value);
}
function viewScopeValue(object, grants, slot, objects) {
  var _a;
  const view = viewActionOf(object);
  const viewSlot = (_a = view == null ? void 0 : view.scopes) == null ? void 0 : _a[0];
  const leader = slot ? leaderOf(object, slot, objects, grants) : view && viewSlot ? { object, action: view, slot: viewSlot } : void 0;
  return leader ? ownScopeValue(leader.object, grants, leader.action, leader.slot, objects) : void 0;
}
function effectiveScopeValue(object, grants, action, slot, objects) {
  return ownScopeValue(object, grants, action, slot, objects) ?? (slot.followsView ? viewScopeValue(object, grants, slot, objects) : void 0);
}
function listed(leader, value) {
  return (leader.options ?? []).some((option) => option.value === value);
}
function isNarrower(leader, value, than) {
  var _a;
  if (!listed(leader, value) || !listed(leader, than) || value === than)
    return false;
  if (leader.narrower)
    return ((_a = leader.narrower[than]) == null ? void 0 : _a.includes(value)) ?? false;
  const options = leader.options ?? [];
  const rank = (key) => options.findIndex((option) => option.value === key);
  return rank(value) > rank(than);
}
function viewScopeLabel(object, grants, slot, objects) {
  var _a, _b, _c;
  const value = viewScopeValue(object, grants, slot, objects);
  if (value === void 0)
    return void 0;
  const leader = slot ? (_a = leaderOf(object, slot, objects, grants)) == null ? void 0 : _a.slot : viewSlotOf(object);
  return ((_c = (_b = leader == null ? void 0 : leader.options) == null ? void 0 : _b.find((option) => option.value === value)) == null ? void 0 : _c.label) ?? value;
}
function narrowerOptions(object, grants, slot, objects) {
  const leader = leaderOf(object, slot, objects, grants);
  const current = viewScopeValue(object, grants, slot, objects);
  if (!leader || current === void 0)
    return [];
  return slotOptions(object, slot, objects).filter((option) => isNarrower(leader.slot, option.value, current));
}
function objectStatus(object, grants) {
  const total = object.actions.length;
  const enabled = object.actions.filter((action) => grants[action.id]).length;
  const state = enabled === 0 ? "off" : enabled === total ? "full" : "partial";
  return { state, enabled, total };
}
function objectCount(objects, grants) {
  return {
    enabled: objects.filter((object) => object.actions.some((action) => grants[action.id])).length,
    total: objects.length
  };
}
function filterObjects(objects, query) {
  const search = query.trim().toLocaleLowerCase();
  if (!search)
    return objects;
  const matches = (value) => Boolean(value == null ? void 0 : value.toLocaleLowerCase().includes(search));
  return objects.filter((object) => matches(object.label) || matches(object.group) || matches(object.description) || object.actions.some((action) => matches(action.label) || matches(action.description)));
}
function labelsOf(objects, ids) {
  return [...ids].map((id) => {
    var _a;
    return ((_a = findAction(objects, id)) == null ? void 0 : _a.action.label) ?? id;
  });
}
function dependentsOf(objects, grants, ids) {
  const off = new Set(ids);
  const result = [];
  let changed = true;
  while (changed) {
    changed = false;
    for (const object of objects)
      for (const action of object.actions) {
        if (off.has(action.id) || !grants[action.id])
          continue;
        if (requirementsOf(object, action).some((id) => off.has(id))) {
          off.add(action.id);
          result.push(action);
          changed = true;
        }
      }
  }
  return result;
}
function requirementClosure(objects, grants, id) {
  const enable = [];
  const risky = [];
  const managed = [];
  const queue = [id];
  const seen = /* @__PURE__ */ new Set();
  while (queue.length) {
    const current = queue.shift();
    if (seen.has(current))
      continue;
    seen.add(current);
    const found = findAction(objects, current);
    if (!found) {
      managed.push(current);
      continue;
    }
    const on = current !== id && Boolean(grants[current]);
    if (!on && current !== id) {
      if (found.action.managed) {
        managed.push(current);
        continue;
      }
      if (found.action.risk) {
        risky.push(current);
        continue;
      }
    }
    if (!on)
      enable.push(current);
    queue.push(...requirementsOf(found.object, found.action));
  }
  return { enable, risky, managed };
}
function enableWithRequirements(objects, grants, ids) {
  let next = grants;
  const explicit = new Set(ids);
  const auto = [];
  const notices = [];
  for (const id of ids) {
    const found = findAction(objects, id);
    if (!found || found.action.managed || next[id])
      continue;
    const { enable, risky, managed } = requirementClosure(objects, next, id);
    if (risky.length || managed.length) {
      notices.push({
        kind: "missing-requirement",
        action: found.action.label,
        actions: labelsOf(objects, risky),
        managed: labelsOf(objects, managed)
      });
      continue;
    }
    const added = { ...next };
    for (const item of enable) {
      added[item] = {};
      if (!explicit.has(item) && !auto.includes(item))
        auto.push(item);
    }
    next = added;
  }
  if (auto.length)
    notices.unshift({ kind: "auto-enabled", actions: labelsOf(objects, auto) });
  const enabled = new Set(Object.keys(next).filter((key) => !grants[key] && next[key]));
  const capped = enabled.size ? resetWiderFollowers(objects, next, (leader) => enabled.has(leader.action.id), void 0, true) : void 0;
  return capped ? { grants: capped.grants, notices: [...notices, ...capped.notices] } : { grants: next, notices };
}
function managedBlock(objects, grants, ids) {
  const managed = dependentsOf(objects, grants, ids).filter((action) => action.managed);
  return managed.length ? {
    grants,
    notices: [
      {
        kind: "managed-dependent",
        actions: managed.map((action) => action.label)
      }
    ]
  } : void 0;
}
function withoutActions(grants, ids) {
  const next = { ...grants };
  for (const id of ids)
    delete next[id];
  return next;
}
function setActionEnabled(objects, grants, id, enabled) {
  var _a;
  if ((_a = findAction(objects, id)) == null ? void 0 : _a.action.managed)
    return { grants, notices: [] };
  if (enabled)
    return enableWithRequirements(objects, grants, [id]);
  const blocked = managedBlock(objects, grants, [id]);
  if (blocked)
    return blocked;
  const dependents = dependentsOf(objects, grants, [id]);
  return {
    grants: withoutActions(grants, [id, ...dependents.map((item) => item.id)]),
    notices: []
  };
}
function quickSetRemovals(objects, grants, object, mode) {
  var _a;
  if (mode === "all")
    return { own: [], others: [] };
  const keep = mode === "view" ? (_a = viewActionOf(object)) == null ? void 0 : _a.id : void 0;
  const own = object.actions.filter((action) => action.id !== keep && !action.managed && grants[action.id]).map((action) => action.id);
  const inObject = new Set(object.actions.map((action) => action.id));
  return {
    own,
    others: dependentsOf(objects, grants, own).filter((action) => !inObject.has(action.id) && !action.managed)
  };
}
function quickSelection(targets, grants) {
  const actions = targets.flatMap((object) => object.actions);
  if (!actions.some((action) => grants[action.id]))
    return "none";
  const settable = actions.filter((action) => !action.risk && !action.managed);
  const everyObject = targets.every((object) => object.actions.some((action) => !action.risk && !action.managed));
  return everyObject && settable.every((action) => grants[action.id]) ? "all" : "some";
}
function applyQuickSetMany(objects, grants, targets, mode) {
  let current = grants;
  const notices = [];
  for (const target of targets) {
    const change = applyQuickSet(objects, current, target, mode);
    current = change.grants;
    for (const notice of change.notices)
      if (!notices.some((item) => JSON.stringify(item) === JSON.stringify(notice)))
        notices.push(notice);
  }
  return { grants: current, notices };
}
function quickSetManyRemovals(objects, grants, targets, mode) {
  const inTargets = new Set(targets.flatMap((target) => target.actions.map((action) => action.id)));
  const found = /* @__PURE__ */ new Map();
  for (const target of targets)
    for (const action of quickSetRemovals(objects, grants, target, mode).others)
      if (!inTargets.has(action.id))
        found.set(action.id, action);
  return [...found.values()];
}
function applyQuickSet(objects, grants, object, mode) {
  if (mode === "all") {
    const ids = object.actions.filter((action) => !action.risk && !action.managed).map((action) => action.id);
    return enableWithRequirements(objects, grants, ids);
  }
  const { own, others } = quickSetRemovals(objects, grants, object, mode);
  const blocked = managedBlock(objects, grants, own);
  if (blocked)
    return blocked;
  const removed = withoutActions(grants, [
    ...own,
    ...others.map((action) => action.id)
  ]);
  const view = viewActionOf(object);
  if (mode === "view" && view && !view.managed && !removed[view.id])
    return enableWithRequirements(objects, removed, [view.id]);
  return { grants: removed, notices: [] };
}
function setScopeValue(objects, grants, actionId, slotId, value) {
  var _a;
  const found = findAction(objects, actionId);
  const grant = grants[actionId];
  if (!found || !grant || found.action.managed)
    return { grants, notices: [] };
  const { object, action } = found;
  const slot = (_a = action.scopes) == null ? void 0 : _a.find((item) => item.id === slotId);
  if (slot && blockedLeaderObject(object, slot, objects, grants))
    return { grants, notices: [] };
  const chosen = value !== void 0 && slot && leaderOf(object, slot, objects, grants) && !narrowerOptions(object, grants, slot, objects).some((option) => option.value === value) ? void 0 : value;
  const scopes = { ...grant.scopes };
  if (chosen === void 0)
    delete scopes[slotId];
  else
    scopes[slotId] = chosen;
  const next = {
    ...grants,
    [actionId]: { ...grant, scopes }
  };
  if (slot) {
    const before = ownScopeValue(object, grants, action, slot, objects);
    const after = ownScopeValue(object, next, action, slot, objects);
    if (before !== void 0 && after !== void 0 && (before === after || isNarrower(slot, before, after)))
      return { grants: next, notices: [] };
  }
  return resetWiderFollowers(objects, next, (leader) => leader.action.id === actionId && leader.slot.id === slotId, actionId);
}
function capFollowers(objects, grants, actionId, slotId) {
  const found = findAction(objects, actionId);
  if (!found || !grants[actionId] || found.action.managed)
    return { grants, notices: [] };
  return resetWiderFollowers(objects, grants, (leader) => leader.action.id === actionId && leader.slot.id === slotId, actionId);
}
function resetWiderFollowers(objects, grants, matches, skip, quietWhenEqual = false) {
  const next = { ...grants };
  const reset = [];
  let leaderLabel = "";
  for (const owner of objects)
    for (const other of owner.actions) {
      const otherGrant = next[other.id];
      if (other.id === skip || !(otherGrant == null ? void 0 : otherGrant.scopes))
        continue;
      const otherScopes = { ...otherGrant.scopes };
      let changed = false;
      let named = false;
      for (const follower of other.scopes ?? []) {
        const own = otherScopes[follower.id];
        const leader = leaderOf(owner, follower, objects, next);
        if (own === void 0 || !leader || !matches(leader))
          continue;
        const current = viewScopeValue(owner, next, follower, objects);
        if (current === void 0 || isNarrower(leader.slot, own, current))
          continue;
        delete otherScopes[follower.id];
        changed = true;
        if (quietWhenEqual && own === current)
          continue;
        named = true;
        leaderLabel = viewScopeLabel(owner, next, follower, objects) ?? current;
      }
      if (changed) {
        next[other.id] = { ...otherGrant, scopes: otherScopes };
        if (named)
          reset.push(other.label);
      }
    }
  return {
    grants: next,
    notices: reset.length ? [{ kind: "scope-reset", view: leaderLabel, actions: reset }] : []
  };
}
function menuLeaves(nodes) {
  return nodes.flatMap((node) => {
    var _a;
    return ((_a = node.children) == null ? void 0 : _a.length) ? menuLeaves(node.children) : [node];
  });
}
function isMenuChecked(node, value) {
  if (node.public)
    return true;
  if (node.opensWith)
    return Boolean(value.grants[node.opensWith]);
  return value.menus.includes(node.id);
}
function isMenuToggleable(node) {
  return menuLeaves([node]).some((leaf) => !leaf.public && !leaf.opensWith);
}
function menuCheckState(node, value) {
  var _a;
  if (!((_a = node.children) == null ? void 0 : _a.length))
    return isMenuChecked(node, value) ? "checked" : "unchecked";
  const needed = menuLeaves(node.children).filter((leaf) => !leaf.public);
  const own = needed.filter((leaf) => !leaf.opensWith);
  const leaves = own.length ? own : needed;
  const checked = leaves.filter((leaf) => isMenuChecked(leaf, value)).length;
  if (!leaves.length)
    return "checked";
  return checked === 0 ? "unchecked" : checked === leaves.length ? "checked" : "mixed";
}
function menuCount(nodes, value) {
  const leaves = menuLeaves(nodes).filter((leaf) => !leaf.public);
  return {
    checked: leaves.filter((leaf) => isMenuChecked(leaf, value)).length,
    total: leaves.length
  };
}
function findMenu(nodes, id) {
  for (const node of nodes) {
    if (node.id === id)
      return node;
    const found = node.children ? findMenu(node.children, id) : void 0;
    if (found)
      return found;
  }
  return void 0;
}
function setMenuChecked(nodes, value, id, checked) {
  const node = findMenu(nodes, id);
  if (!node)
    return value;
  const menus = new Set(value.menus);
  for (const leaf of menuLeaves([node])) {
    if (leaf.public || leaf.opensWith)
      continue;
    if (checked)
      menus.add(leaf.id);
    else
      menus.delete(leaf.id);
  }
  const ordered = [
    ...value.menus.filter((menu) => menus.has(menu)),
    ...menuLeaves(nodes).map((leaf) => leaf.id).filter((menu) => menus.has(menu) && !value.menus.includes(menu))
  ];
  return { menus: ordered, grants: value.grants };
}
function menusUsing(nodes, objectId) {
  return menuLeaves(nodes).filter((leaf) => {
    var _a, _b, _c, _d;
    return ((_b = (_a = leaf.uses) == null ? void 0 : _a.primary) == null ? void 0 : _b.includes(objectId)) || ((_d = (_c = leaf.uses) == null ? void 0 : _c.related) == null ? void 0 : _d.includes(objectId));
  });
}
function canViewObject(object, grants) {
  const view = viewActionOf(object);
  return view ? Boolean(grants[view.id]) : object.actions.some((action) => grants[action.id]);
}
function menuWarnings(nodes, objects, value) {
  var _a;
  const warnings = [];
  for (const menu of menuLeaves(nodes)) {
    if (menu.public || !isMenuChecked(menu, value))
      continue;
    for (const id of ((_a = menu.uses) == null ? void 0 : _a.primary) ?? []) {
      const object = objects.find((item) => item.id === id);
      const action = object ? viewActionOf(object) ?? object.actions[0] : void 0;
      if (object && action && !canViewObject(object, value.grants))
        warnings.push({ menu, object, action });
    }
  }
  return warnings;
}
function settingsPageObject(page) {
  return {
    id: page.id,
    label: page.label,
    actions: page.objects.flatMap((object) => object.actions)
  };
}
function settingsCount(pages, grants) {
  return {
    enabled: pages.filter((page) => page.objects.some((object) => object.actions.some((action) => grants[action.id]))).length,
    total: pages.length
  };
}
function menuActionCount(menu, objects, grants) {
  var _a, _b, _c;
  const ids = ((_b = (_a = menu.uses) == null ? void 0 : _a.primary) == null ? void 0 : _b.length) ? menu.uses.primary : ((_c = menu.uses) == null ? void 0 : _c.related) ?? [];
  const listed2 = ids.flatMap((id) => {
    const object = objects.find((item) => item.id === id);
    return object ? [object] : [];
  });
  const first = listed2[0];
  if (!first)
    return void 0;
  const actions = listed2.flatMap((object) => object.actions);
  return {
    enabled: actions.filter((action) => grants[action.id]).length,
    total: actions.length,
    object: first
  };
}
function pageAccessGaps(nodes, objects, value) {
  return objects.flatMap((object) => {
    if (!object.actions.some((action) => value.grants[action.id]))
      return [];
    const menus = menusUsing(nodes, object.id).filter((menu) => !menu.public);
    if (!menus.length || menus.some((menu) => isMenuChecked(menu, value)))
      return [];
    return [{ object, menus }];
  });
}
function enableDefaults(objects, grants, ids) {
  var _a;
  let next = grants;
  const notices = [];
  for (const id of ids) {
    const action = (_a = findAction(objects, id)) == null ? void 0 : _a.action;
    if (!action || action.risk || action.managed || next[id])
      continue;
    const change = setActionEnabled(objects, next, id, true);
    next = change.grants;
    notices.push(...change.notices.filter((notice) => notice.kind !== "auto-enabled"));
  }
  const added = Object.keys(next).filter((id) => !grants[id]);
  return { grants: next, notices, added };
}
function settingsLevel(page, grants) {
  const actions = page.objects.flatMap((object) => object.actions);
  const on = actions.filter((action) => grants[action.id]);
  if (!on.length)
    return "none";
  if (on.length === actions.length)
    return actions.length > 1 ? "manage" : "view";
  const views = page.objects.flatMap((object) => {
    const view = viewActionOf(object);
    return view ? [view] : [];
  });
  return on.length === views.length && views.every((view) => grants[view.id]) ? "view" : "partial";
}
function permissionChanges(before, after, menus, objects, settings) {
  const changes = [];
  const was = new Set(before.menus);
  const is = new Set(after.menus);
  for (const leaf of menuLeaves(menus)) {
    if (is.has(leaf.id) && !was.has(leaf.id))
      changes.push({ tab: "menus", kind: "added", label: leaf.label });
    else if (was.has(leaf.id) && !is.has(leaf.id))
      changes.push({ tab: "menus", kind: "removed", label: leaf.label });
  }
  const owners = [
    ...objects.map((object) => ({
      tab: "objects",
      owner: object.label,
      object
    })),
    ...settings.flatMap((page) => page.objects.map((object) => ({
      tab: "settings",
      owner: page.label,
      object
    })))
  ];
  for (const { tab, owner, object } of owners)
    for (const action of object.actions) {
      const old = before.grants[action.id];
      const next = after.grants[action.id];
      const kind = next ? old ? sameScopes(old.scopes, next.scopes) ? void 0 : "scope" : "added" : old ? "removed" : void 0;
      if (kind)
        changes.push({
          tab,
          kind,
          label: action.label,
          owner,
          // Taking a risky action away is never itself a risk.
          ...action.risk && kind !== "removed" ? { risk: action.risk } : {}
        });
    }
  return changes;
}
function sameScopes(left, right) {
  const a = left ?? {};
  const b = right ?? {};
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => a[key] === b[key]);
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/permissions-model.js
var permissionRowId = (resource, action) => JSON.stringify([resource.type, resource.id, action]);
var NO_SCOPE = "__none__";
var PRESERVED_SCOPE = "__preserved__";
var CUSTOM_FILTER = "customFilter";
var filterKey = (actionId, scope) => JSON.stringify([actionId, scope]);
function storedAction(grants, resource, action) {
  var _a;
  return (_a = grants.find((grant) => grant.resource.type === resource.type && grant.resource.id === resource.id)) == null ? void 0 : _a.actions.find((entry) => entry.action === action);
}
function storedScopes(entry) {
  var _a;
  const scopes = (_a = entry == null ? void 0 : entry.policy) == null ? void 0 : _a.scopes;
  return scopes && typeof scopes === "object" ? scopes : {};
}
function scopeSelection(value) {
  if (value == null || value === "")
    return NO_SCOPE;
  if (typeof value === "string")
    return value;
  if (typeof value === "object" && Reflect.get(value, "type") === "recordAccess" && typeof Reflect.get(value, "key") === "string")
    return String(Reflect.get(value, "key"));
  return PRESERVED_SCOPE;
}
var filterOf = (value) => {
  const params = value && typeof value === "object" ? Reflect.get(value, "params") : void 0;
  return params && typeof params === "object" ? Reflect.get(params, "filter") : void 0;
};
function same(a, b) {
  return JSON.stringify(a ?? "") === JSON.stringify(b ?? "");
}
function canonical(value) {
  if (Array.isArray(value))
    return value.map(canonical);
  if (!value || typeof value !== "object")
    return value;
  return Object.fromEntries(Object.keys(value).sort().map((key) => [key, canonical(Reflect.get(value, key))]));
}
function sameFilter(a, b) {
  const group = (value) => value && typeof value === "object" && Reflect.get(value, "kind") === "condition" ? { kind: "group", logic: "and", items: [value] } : value;
  return same(canonical(group(a)), canonical(group(b)));
}
function draftFromGrants(grants, workspace) {
  var _a;
  const draft = {};
  const filters = {};
  for (const [id, binding] of workspace.bindings) {
    const entry = storedAction(grants, binding.resource, binding.action);
    if (!entry)
      continue;
    const stored = storedScopes(entry);
    const scopes = {};
    for (const scope of binding.scopes) {
      if (!scope.visible)
        continue;
      const value = stored[scope.key];
      const view = scope.follows ? workspace.bindings.get(scope.follows) : void 0;
      const viewEntry = view ? storedAction(grants, view.resource, view.action) : void 0;
      if (view && viewEntry && same(value, storedScopes(viewEntry)[((_a = view.scopes[0]) == null ? void 0 : _a.key) ?? ""]))
        continue;
      const selection = scopeSelection(value);
      scopes[scope.key] = selection;
      if (selection === CUSTOM_FILTER)
        filters[filterKey(id, scope.key)] = filterOf(value);
    }
    draft[id] = Object.keys(scopes).length ? { scopes } : {};
  }
  const menus = [...workspace.menuPages].filter(([, pages]) => pages.some((page) => storedAction(grants, { type: "page", id: page }, "access"))).map(([menu]) => menu);
  return { draft: { menus, grants: draft }, filters };
}
function storedValue(selection, original, filter) {
  if (selection === NO_SCOPE)
    return "";
  if (selection === PRESERVED_SCOPE)
    return original;
  if (selection === CUSTOM_FILTER)
    return { type: "recordAccess", key: CUSTOM_FILTER, params: { filter } };
  return scopeSelection(original) === selection ? original : selection;
}
function grantsFromDraft(value, filters, original, workspace) {
  const draft = value.grants;
  const resolved = /* @__PURE__ */ new Map();
  const resolving = /* @__PURE__ */ new Set();
  const scopesOf = (id) => {
    var _a, _b;
    const cached = resolved.get(id);
    if (cached)
      return cached;
    resolving.add(id);
    const binding = workspace.bindings.get(id);
    const entry = storedAction(original, binding.resource, binding.action);
    const stored = storedScopes(entry);
    const chosen = ((_a = draft[id]) == null ? void 0 : _a.scopes) ?? {};
    const scopes = { ...stored };
    for (const scope of binding.scopes) {
      const original2 = stored[scope.key];
      if (!scope.visible) {
        if (!entry)
          scopes[scope.key] = scope.defaultValue;
        continue;
      }
      const selection = chosen[scope.key];
      const unchanged = entry !== void 0 && selection !== void 0 && selection === scopeSelection(original2) && (selection !== CUSTOM_FILTER || sameFilter(filters[filterKey(id, scope.key)], filterOf(original2)));
      if (unchanged) {
        if (!(scope.key in stored))
          delete scopes[scope.key];
        continue;
      }
      if (scope.follows && workspace.bindings.has(scope.follows) && !draft[scope.follows]) {
        scopes[scope.key] = entry && selection === void 0 && scope.key in stored ? original2 : storedValue(NO_SCOPE, original2, void 0);
        continue;
      }
      if (selection === void 0 && scope.follows) {
        const view = workspace.bindings.get(scope.follows);
        const viewScope = (_b = view == null ? void 0 : view.scopes[0]) == null ? void 0 : _b.key;
        if (view && viewScope && draft[scope.follows] && !resolving.has(scope.follows)) {
          scopes[scope.key] = scopesOf(scope.follows)[viewScope];
          continue;
        }
      }
      scopes[scope.key] = storedValue(selection ?? scopeSelection(scope.defaultValue), original2, filters[filterKey(id, scope.key)] ?? filterOf(original2));
    }
    resolving.delete(id);
    resolved.set(id, scopes);
    return scopes;
  };
  const next = /* @__PURE__ */ new Map();
  for (const grant of original)
    next.set(JSON.stringify([grant.resource.type, grant.resource.id]), {
      resource: grant.resource,
      actions: [...grant.actions]
    });
  const write = (resource, action, entry) => {
    const key = JSON.stringify([resource.type, resource.id]);
    const grant = next.get(key) ?? {
      resource: { type: resource.type, id: resource.id },
      actions: []
    };
    const index = grant.actions.findIndex((item) => item.action === action);
    const actions = grant.actions.filter((item) => item.action !== action);
    if (entry)
      actions.splice(index === -1 ? actions.length : index, 0, entry);
    next.set(key, { ...grant, actions });
  };
  for (const [id, binding] of workspace.bindings) {
    const existing = storedAction(original, binding.resource, binding.action);
    if (!draft[id]) {
      write(binding.resource, binding.action, void 0);
      continue;
    }
    if (!binding.scopes.length) {
      write(binding.resource, binding.action, existing ?? { action: binding.action });
      continue;
    }
    const scopes = scopesOf(id);
    write(binding.resource, binding.action, existing && same(storedScopes(existing), scopes) ? existing : {
      action: binding.action,
      policy: { ...existing == null ? void 0 : existing.policy, type: "composite", scopes }
    });
  }
  for (const [menu, pages] of workspace.menuPages) {
    const visible = value.menus.includes(menu);
    const wasVisible = pages.some((page) => storedAction(original, { type: "page", id: page }, "access"));
    if (visible === wasVisible)
      continue;
    for (const page of pages) {
      const resource = { type: "page", id: page };
      const existing = storedAction(original, resource, "access");
      write(resource, "access", visible ? existing ?? { action: "access" } : void 0);
    }
  }
  return [...next.values()].filter((grant) => grant.actions.length);
}
function applyFilter(objects, value, filters, actionId, slotId, filter) {
  const key = filterKey(actionId, slotId);
  if (sameFilter(filters[key], filter))
    return { value, filters, notices: [] };
  const next = { ...filters, [key]: filter };
  const change = capFollowers(objects, value.grants, actionId, slotId);
  return change.notices.length ? {
    value: { menus: value.menus, grants: change.grants },
    filters: next,
    notices: change.notices
  } : { value, filters: next, notices: [] };
}
function unconfiguredFilter(draft, filters, workspace) {
  var _a, _b;
  for (const [id, binding] of workspace.bindings) {
    if (!draft[id])
      continue;
    for (const scope of binding.scopes) {
      if (((_b = (_a = draft[id]) == null ? void 0 : _a.scopes) == null ? void 0 : _b[scope.key]) !== CUSTOM_FILTER)
        continue;
      const filter = filters[filterKey(id, scope.key)];
      if (filter === null || !["object", "boolean"].includes(typeof filter))
        return { action: id, scope: scope.key };
    }
  }
  return void 0;
}
function sameGrants(a, b) {
  const normalize = (grants) => grants.map((grant) => ({
    resource: grant.resource,
    actions: [...grant.actions].sort((x, y) => x.action.localeCompare(y.action))
  })).filter((grant) => grant.actions.length).sort((x, y) => JSON.stringify(x.resource).localeCompare(JSON.stringify(y.resource)));
  return JSON.stringify(normalize(a)) === JSON.stringify(normalize(b));
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/permission-workspace.js
function collectionTitles(source) {
  const titles = /* @__PURE__ */ new Map();
  for (const collection of source.collections ?? [])
    if (collection.title !== void 0)
      titles.set(collection.name, collection.title);
  for (const section of source.sections)
    for (const sub of section.subsections)
      for (const resource of sub.resources)
        if (resource.type === "database.collection" && !titles.has(resource.id))
          titles.set(resource.id, resource.title);
  return titles;
}
function permissionScopeTitle(resource, scope, selection, action, registered) {
  var _a, _b;
  const selected = selection == null ? void 0 : selection.business.find((entry) => {
    var _a2;
    return resource.type === "database.collection" ? ((_a2 = entry.scopeTitles) == null ? void 0 : _a2[scope.collection]) !== void 0 : entry.type === resource.type && entry.id === resource.id;
  });
  const actionTitles = action ? (_a = selected == null ? void 0 : selected.actionScopeTitles) == null ? void 0 : _a[action] : void 0;
  return (scope.key === void 0 ? void 0 : actionTitles == null ? void 0 : actionTitles[scope.key]) ?? (actionTitles == null ? void 0 : actionTitles[scope.collection]) ?? ((_b = selected == null ? void 0 : selected.scopeTitles) == null ? void 0 : _b[scope.collection]) ?? (typeof scope.title === "string" && (scope.title === scope.key || scope.title === scope.collection) ? registered == null ? void 0 : registered.get(scope.collection) : void 0) ?? scope.title;
}
function permissionScopeVisible(resource, action, scopeKey, selection) {
  var _a, _b, _c;
  return !((_c = (_b = (_a = selection == null ? void 0 : selection.business.find((entry) => entry.type === resource.type && entry.id === resource.id)) == null ? void 0 : _a.hiddenActionScopes) == null ? void 0 : _b[action]) == null ? void 0 : _c.includes(scopeKey));
}
function permissionFilterFieldLabel(collection, field, text, selection) {
  var _a, _b;
  const title = (_b = (_a = selection == null ? void 0 : selection.filterFieldTitles) == null ? void 0 : _a[collection]) == null ? void 0 : _b[field];
  return title ? typeof title === "string" ? title : text(title.key, title.defaultValue ?? field) : field;
}
var USER_ACTIONS = [
  { name: "read", title: "settings.readUsers" },
  { name: "create", title: "settings.createUsers" },
  { name: "update", title: "settings.updateUsers" },
  { name: "disable", title: "settings.disable" },
  { name: "enable", title: "settings.enable" },
  { name: "revoke-sessions", title: "settings.revokeSessions" },
  { name: "assign-role", title: "settings.assignRole" }
];
var SETTINGS_TITLES = {
  "settings:authorization.permission-sets": "settings.roles",
  "settings:authorization.default-access": "settings.defaultAccess.title",
  "settings:authorization.sharing-rules": "settings.sharingRules.title",
  "settings:authorization.restriction-rules": "settings.restrictionRules.title"
};
var ESCALATION = {
  "settings:authorization.permission-sets": {
    create: "high",
    update: "high",
    delete: "high",
    assign: "high"
  },
  "user:*": {
    "assign-role": "high",
    "revoke-sessions": "sensitive",
    disable: "sensitive"
  }
};
var BASIC_ACTIONS = /* @__PURE__ */ new Set([
  "view",
  "read",
  "create",
  "edit",
  "update",
  "delete",
  "destroy",
  "export",
  "import",
  "access"
]);
var permissionObjectId = (resource) => `${resource.type}:${resource.id}`;
var resourceKey = permissionObjectId;
var BUSINESS_SECTION = "business";
var COMPOSITE_TYPE = "composite";
function routeResources(route, skipNavigation) {
  const found = /* @__PURE__ */ new Map();
  const visit = (item, root) => {
    if (!root && skipNavigation && item.navigation && item.componentLoader)
      return;
    if (item.componentLoader && typeof item.authz === "object") {
      const key = resourceKey(item.authz.resource);
      if (!found.has(key))
        found.set(key, { ...item.authz.resource, action: item.authz.action });
    }
    for (const child of item.children ?? [])
      visit(child, false);
  };
  visit(route, true);
  return [...found.values()];
}
function menuRoutes(route) {
  return [
    route,
    ...(route.children ?? []).filter((child) => !child.navigation || !child.componentLoader).flatMap(menuRoutes)
  ];
}
function navigationTitle(route, titles) {
  var _a;
  return ((_a = route.navigation) == null ? void 0 : _a.title) ? { key: route.navigation.title, ns: route.packageName } : pagePermissionTitle(route, titles);
}
function permissionWorkspace(source, pageCatalog, titles, words, selection) {
  var _a, _b, _c, _d, _e, _f, _g;
  const { text, t } = words;
  const catalog = /* @__PURE__ */ new Map();
  const subsectionTitles = /* @__PURE__ */ new Map();
  for (const section of source.sections)
    for (const sub of section.subsections)
      for (const resource of sub.resources)
        if (!catalog.has(resourceKey(resource))) {
          catalog.set(resourceKey(resource), resource);
          subsectionTitles.set(resourceKey(resource), sub.title);
        }
  const registeredTitles = collectionTitles(source);
  const bindings = /* @__PURE__ */ new Map();
  const menuPages = /* @__PURE__ */ new Map();
  const seenPages = /* @__PURE__ */ new Set();
  const { routes } = pageCatalog;
  const configuration = configurationResources(pageCatalog);
  const recordAccessTitle = (key) => {
    var _a2;
    return text(((_a2 = source.recordAccess.find((entry) => entry.key === key)) == null ? void 0 : _a2.title) ?? key);
  };
  const scopeOptions = (keys, order, follower) => {
    const rank = (key) => {
      if (order == null ? void 0 : order.includes(key))
        return order.indexOf(key);
      if (key === "allRecords")
        return -2;
      if (key === "customFilter")
        return order ? order.length : -1;
      return ((order == null ? void 0 : order.length) ?? 0) + 1 + keys.indexOf(key);
    };
    return [
      ...[...keys].filter((key) => !(follower && key === "customFilter")).sort((a, b) => rank(a) - rank(b)).map((key) => ({ value: key, label: recordAccessTitle(key) })),
      { value: NO_SCOPE, label: t("settings.noRecordScope") }
    ];
  };
  const narrowerScopes = (keys, subsets) => {
    const all = [...keys, NO_SCOPE];
    return Object.fromEntries(all.map((key) => [
      key,
      all.filter((inner) => {
        var _a2;
        return inner !== key && (key === "allRecords" || inner === NO_SCOPE || (((_a2 = subsets == null ? void 0 : subsets[key]) == null ? void 0 : _a2.includes(inner)) ?? false));
      })
    ]));
  };
  const viewNameOf = (entry, resource) => {
    var _a2, _b2;
    const selected2 = resource.actions.filter((action) => entry.actions.includes(action.name));
    return entry.view ?? ((_a2 = selected2.find((action) => action.name === "view")) == null ? void 0 : _a2.name) ?? ((_b2 = selected2.find((action) => action.name === "read")) == null ? void 0 : _b2.name);
  };
  const viewsByCollection = /* @__PURE__ */ new Map();
  for (const entry of selection.business) {
    const resource = catalog.get(resourceKey(entry));
    const viewName = resource ? viewNameOf(entry, resource) : void 0;
    const collection = viewName ? (_c = (_b = (_a = resource == null ? void 0 : resource.dataScopes) == null ? void 0 : _a[viewName]) == null ? void 0 : _b[0]) == null ? void 0 : _c.collection : void 0;
    if (resource && viewName && collection && !viewsByCollection.has(collection))
      viewsByCollection.set(collection, permissionRowId(resource, viewName));
  }
  const businessObject = (entry, resource) => {
    var _a2, _b2, _c2, _d2, _e2, _f2, _g2, _h;
    const selected2 = resource.actions.filter((action) => entry.actions.includes(action.name));
    if (!selected2.length)
      return void 0;
    const viewName = viewNameOf(entry, resource);
    const viewId = viewName ? permissionRowId(resource, viewName) : void 0;
    const viewCollection = viewName ? (_c2 = (_b2 = (_a2 = resource.dataScopes) == null ? void 0 : _a2[viewName]) == null ? void 0 : _b2[0]) == null ? void 0 : _c2.collection : void 0;
    const ordered2 = [
      ...selected2.filter((action) => action.name === viewName),
      ...selected2.filter((action) => action.name !== viewName)
    ];
    const actions = [];
    for (const action of ordered2) {
      const id = permissionRowId(resource, action.name);
      const isView = action.name === viewName;
      const declared = ((_d2 = resource.dataScopes) == null ? void 0 : _d2[action.name]) ?? [];
      const scopes = declared.filter((scope) => permissionScopeVisible(resource, action.name, scope.key, selection));
      const follows = (collection) => {
        if (collection === viewCollection)
          return isView ? void 0 : viewId;
        const other = viewsByCollection.get(collection);
        return other && other !== id ? other : void 0;
      };
      const slots = scopes.map((scope) => {
        const leader = follows(scope.collection);
        return {
          id: scope.key,
          ...scopes.length > 1 ? {
            label: text(permissionScopeTitle(resource, scope, selection, action.name, registeredTitles))
          } : {},
          options: scopeOptions(scope.recordAccess, entry.scopeOrder, leader !== void 0),
          ...leader !== void 0 && leader === viewId ? { followsView: true } : {
            // Another object's View is followed only while it is on; otherwise this default applies.
            ...leader ? { followsView: leader } : {},
            defaultValue: scope.defaultValue ? scope.defaultValue : NO_SCOPE
          },
          ...isView ? {
            narrower: narrowerScopes(scope.recordAccess, entry.scopeSubsets)
          } : {}
        };
      });
      const description = ((_e2 = entry.actionDescriptions) == null ? void 0 : _e2[action.name]) ?? action.description;
      actions.push({
        id,
        label: text(action.title),
        ...description ? { description: text(description) } : {},
        ...isView ? { view: true } : {},
        ...!BASIC_ACTIONS.has(action.name) ? { business: true } : {},
        ...slots.length ? { scopes: slots } : {},
        ...((_f2 = entry.requires) == null ? void 0 : _f2[action.name]) ? {
          requires: entry.requires[action.name].map((name) => permissionRowId(resource, name))
        } : {},
        ...((_g2 = entry.risks) == null ? void 0 : _g2[action.name]) ?? action.risk ? { risk: ((_h = entry.risks) == null ? void 0 : _h[action.name]) ?? action.risk } : {},
        ...action.humanOnly ? { humanOnly: text(action.humanOnly) } : {}
      });
      bindings.set(id, {
        resource: { type: resource.type, id: resource.id },
        action: action.name,
        view: isView,
        scopes: declared.map((scope) => ({
          key: scope.key,
          collection: scope.collection,
          fields: scope.fields,
          visible: permissionScopeVisible(resource, action.name, scope.key, selection),
          follows: follows(scope.collection),
          defaultValue: scope.defaultValue ?? ""
        }))
      });
    }
    const key = resourceKey(resource);
    const group = entry.group ?? subsectionTitles.get(key);
    return {
      id: key,
      label: text(resource.title),
      ...group ? { group: text(group) } : {},
      actions
    };
  };
  const objects = [];
  const objectIds = /* @__PURE__ */ new Set();
  for (const entry of selection.business) {
    const resource = catalog.get(resourceKey(entry));
    if (!resource || objectIds.has(resourceKey(entry)))
      continue;
    const object = businessObject(entry, resource);
    if (!object)
      continue;
    objects.push(object);
    objectIds.add(object.id);
  }
  const selected = new Set(selection.business.map(resourceKey));
  for (const section of source.sections)
    if (section.name === BUSINESS_SECTION)
      for (const sub of section.subsections)
        for (const resource of sub.resources) {
          const key = resourceKey(resource);
          if (selected.has(key) || objectIds.has(key) || resource.type === COMPOSITE_TYPE || !resource.actions.length)
            continue;
          const object = businessObject({
            type: resource.type,
            id: resource.id,
            actions: resource.actions.map((action) => action.name)
          }, resource);
          if (!object)
            continue;
          objects.push(object);
          objectIds.add(key);
        }
  const settingsObjects = [];
  const settingsObject = (resource) => {
    var _a2, _b2;
    const key = resourceKey(resource);
    const existing = settingsObjects.find((object2) => object2.id === key);
    if (existing)
      return existing;
    const catalogResource = catalog.get(key);
    const available = resource.type === "user" ? USER_ACTIONS.map((action) => ({
      name: action.name,
      title: { key: action.title }
    })) : (catalogResource == null ? void 0 : catalogResource.actions) ?? [];
    if (!available.length)
      return void 0;
    const viewName = resource.action && (available.some((action) => action.name === resource.action) ? resource.action : (_a2 = available[0]) == null ? void 0 : _a2.name);
    const risks = ESCALATION[key] ?? {};
    const actions = [];
    for (const action of [
      ...available.filter((item) => item.name === viewName),
      ...available.filter((item) => item.name !== viewName)
    ]) {
      const id = permissionRowId(resource, action.name);
      const isView = action.name === viewName;
      const risk = risks[action.name] ?? action.risk;
      actions.push({
        id,
        label: text(action.title),
        ...action.description ? { description: text(action.description) } : {},
        ...isView ? { view: true } : {},
        ...risk ? { risk } : {},
        ...action.humanOnly ? { humanOnly: text(action.humanOnly) } : {}
      });
      bindings.set(id, {
        resource: { type: resource.type, id: resource.id },
        action: action.name,
        view: isView,
        scopes: (((_b2 = catalogResource == null ? void 0 : catalogResource.dataScopes) == null ? void 0 : _b2[action.name]) ?? []).map((scope) => {
          const initial = resource.initialRecordAccess;
          return {
            key: scope.key,
            collection: scope.collection,
            fields: scope.fields,
            visible: false,
            defaultValue: initial && scope.recordAccess.includes(initial) ? initial : scope.defaultValue ?? ""
          };
        })
      });
    }
    const object = {
      id: key,
      label: SETTINGS_TITLES[key] ? t(SETTINGS_TITLES[key]) : text((catalogResource == null ? void 0 : catalogResource.title) ?? { key: "settings.userPermissions" }),
      actions,
      ...ESCALATION[key] ? {
        notice: t(`settings.escalation.${resource.type === "user" ? "users" : "roles"}`)
      } : {}
    };
    settingsObjects.push(object);
    return object;
  };
  const pageObject = (page, label) => {
    const id = permissionRowId({ type: "page", id: page }, "access");
    bindings.set(id, {
      resource: { type: "page", id: page },
      action: "access",
      view: true,
      scopes: []
    });
    return {
      id: `page:${page}`,
      label,
      actions: [{ id, label: t("settings.openPage"), view: true }]
    };
  };
  const pageTitles = /* @__PURE__ */ new Map();
  const collectTitles = (items) => {
    for (const route of items) {
      if (route.componentLoader && typeof route.authz === "object" && route.authz.resource.type === "page") {
        const title = pagePermissionTitle(route, titles);
        if (title && !pageTitles.has(route.authz.resource.id))
          pageTitles.set(route.authz.resource.id, title);
      }
      collectTitles(route.children ?? []);
    }
  };
  collectTitles(routes);
  const usedOnPage = (page) => selection.business.flatMap((entry) => {
    var _a2, _b2;
    const key = resourceKey(entry);
    return objectIds.has(key) && ((_b2 = (_a2 = catalog.get(key)) == null ? void 0 : _a2.usedOn) == null ? void 0 : _b2.includes(page)) ? [key] : [];
  });
  const businessIds = (ids) => (ids ?? []).flatMap((id) => {
    const entry = selection.business.find((item) => item.id === id);
    const key = entry ? resourceKey(entry) : void 0;
    return key && objectIds.has(key) ? [key] : [];
  });
  const usesOf = (routes2, pages) => {
    const primary = /* @__PURE__ */ new Set();
    const related = /* @__PURE__ */ new Set();
    const remainingPages = new Set(pages);
    for (const route of routes2) {
      const page = route.componentLoader && typeof route.authz === "object" && route.authz.resource.type === "page" ? route.authz.resource.id : void 0;
      const infer = page !== void 0 && remainingPages.delete(page);
      const declared = selection.pages && Object.hasOwn(selection.pages, route.name) ? selection.pages[route.name] : void 0;
      businessIds(declared ? declared.primary : infer ? [page] : void 0).forEach((id) => primary.add(id));
      if (!declared && infer)
        usedOnPage(page).forEach((id) => primary.add(id));
      businessIds(declared == null ? void 0 : declared.related).forEach((id) => related.add(id));
    }
    for (const id of primary)
      related.delete(id);
    if (!primary.size && !related.size)
      return void 0;
    return {
      ...primary.size ? { primary: [...primary] } : {},
      ...related.size ? { related: [...related] } : {}
    };
  };
  const menuFor = (route) => {
    const id = `menu:${route.packageName}:${route.name}`;
    const label = text(navigationTitle(route, titles) ?? t("settings.unnamedPage", { path: route.path }));
    if (route.authz === "skip")
      return { id, label, public: true };
    if (typeof route.authz !== "object")
      return void 0;
    const resources = routeResources(route, true);
    const pages = resources.filter((resource) => resource.type === "page").map((resource) => resource.id).filter((page) => !seenPages.has(page));
    const uses = usesOf(menuRoutes(route), pages);
    if (pages.length) {
      pages.forEach((page) => seenPages.add(page));
      menuPages.set(id, pages);
      return { id, label, ...uses ? { uses } : {} };
    }
    const guard = resources[0];
    const object = guard ? objects.find((item) => item.id === resourceKey(guard)) : void 0;
    const view = object == null ? void 0 : object.actions.find((action) => action.view);
    return view ? { id, label, opensWith: view.id, ...uses ? { uses } : {} } : void 0;
  };
  const menus = [];
  const branch = (items) => items.flatMap((item) => {
    const nodes = [];
    if (item.route.componentLoader) {
      const menu = menuFor(item.route);
      if (menu)
        nodes.push(menu);
      nodes.push(...branch(item.children));
      return nodes;
    }
    const children = branch(item.children);
    return children.length ? [
      {
        id: `group:${item.route.packageName}:${item.route.name}`,
        label: text(navigationTitle(item.route, titles) ?? item.route.name),
        children
      }
    ] : [];
  });
  const businessNavigation = pageCatalog.navigation.filter((item) => !(typeof item.route.authz === "object" && configuration.has(JSON.stringify([
    item.route.authz.resource.type,
    item.route.authz.resource.id
  ]))));
  for (const item of businessNavigation)
    menus.push(...branch([item]));
  const settings = [];
  for (const category of pageCatalog.settings) {
    const group = text(navigationTitle(category.route, titles) ?? category.route.name);
    for (const module of category.modules) {
      const label = text(navigationTitle(module.route, titles) ?? module.route.name);
      const inferred = routeResources(module.route, false);
      const composites = (_d = selection.settingsComposites) == null ? void 0 : _d[module.route.name];
      const resources = composites ? [
        ...inferred.filter((resource) => resource.type !== "composite"),
        ...composites.map((item) => {
          var _a2;
          return {
            ...item,
            type: "composite",
            action: ((_a2 = inferred.find((resource) => resource.type === "composite" && resource.id === item.id)) == null ? void 0 : _a2.action) ?? "view"
          };
        })
      ] : inferred;
      const pages = resources.filter((resource) => resource.type === "page").map((resource) => resource.id).filter((page) => !seenPages.has(page));
      pages.forEach((page) => seenPages.add(page));
      const pageObjects = pages.map((page, index) => pageObject(page, index === 0 ? label : text(pageTitles.get(page) ?? page)));
      const used = resources.filter((resource) => resource.type !== "page").flatMap((resource) => {
        const object = settingsObject(resource);
        return object ? [object] : [];
      });
      const related = (((_e = module.route.navigation) == null ? void 0 : _e.relatedSettings) ?? []).flatMap((id) => {
        const object = settingsObject({ type: "settings", id });
        return object ? [object] : [];
      });
      const pageObjectsUsed = [...pageObjects, ...used, ...related].filter((object, index, all) => all.findIndex((item) => item.id === object.id) === index);
      if (!pageObjectsUsed.length)
        continue;
      settings.push({
        id: `admin:${module.route.packageName}:${module.route.name}`,
        label,
        group,
        objects: pageObjectsUsed
      });
    }
  }
  const outside = [];
  const visitOutside = (items) => {
    for (const route of items) {
      if (route.componentLoader && typeof route.authz === "object" && route.authz.resource.type === "page" && !seenPages.has(route.authz.resource.id) && !configuration.has(JSON.stringify(["page", route.authz.resource.id]))) {
        const page = route.authz.resource.id;
        const id = `page:${page}`;
        seenPages.add(page);
        menuPages.set(id, [page]);
        const uses = usesOf([route], [page]);
        outside.push({
          id,
          label: text(pageTitles.get(page) ?? t("settings.unnamedPage", { path: route.path })),
          description: route.path,
          ...uses ? { uses } : {}
        });
      }
      visitOutside(route.children ?? []);
    }
  };
  visitOutside(routes);
  if (outside.length)
    menus.push({
      id: "group:outside-navigation",
      label: t("settings.pagesOutsideNavigation"),
      children: outside
    });
  const leaves = (nodes) => nodes.flatMap((node) => node.children ? leaves(node.children) : [node]);
  const pageMenus = leaves(menus);
  const placed = objects.map((object) => {
    const usedOn = pageMenus.filter((menu) => {
      var _a2, _b2, _c2, _d2;
      return ((_b2 = (_a2 = menu.uses) == null ? void 0 : _a2.primary) == null ? void 0 : _b2.includes(object.id)) || ((_d2 = (_c2 = menu.uses) == null ? void 0 : _c2.related) == null ? void 0 : _d2.includes(object.id));
    }).map((menu) => menu.label);
    return {
      ...object,
      usedOn,
      // An object no page uses serves integrations, automations and scheduled tasks.
      ...usedOn.length ? {} : { group: t("settings.permissionEditor.otherOperations") }
    };
  });
  const ordered = [
    ...placed.filter((object) => {
      var _a2;
      return (_a2 = object.usedOn) == null ? void 0 : _a2.length;
    }),
    ...placed.filter((object) => {
      var _a2;
      return !((_a2 = object.usedOn) == null ? void 0 : _a2.length);
    })
  ];
  const menuDefaults = {};
  for (const [menu, pages] of menuPages)
    for (const [id, binding] of bindings) {
      const action = (_f = catalog.get(resourceKey(binding.resource))) == null ? void 0 : _f.actions.find((item) => item.name === binding.action);
      if (((_g = action == null ? void 0 : action.defaultFor) == null ? void 0 : _g.some((page) => pages.includes(page))) && ordered.some((object) => object.actions.some((item) => item.id === id)))
        (menuDefaults[menu] ?? (menuDefaults[menu] = [])).push(id);
    }
  return {
    menus,
    objects: ordered,
    settings,
    bindings,
    menuPages,
    menuDefaults
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/use-authorization-revision.js
var import_react = __toESM(require_react(), 1);
function useAuthorizationRevision() {
  const client = useAuthorizationClient();
  const subscribe = (0, import_react.useCallback)((listener) => client.onInvalidated(listener), [client]);
  const getSnapshot = (0, import_react.useCallback)(() => client.revision(), [client]);
  return (0, import_react.useSyncExternalStore)(subscribe, getSnapshot, getSnapshot);
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/use-authorization-settings.js
function useAuthorizationSettings() {
  return useService(authorizationSettingsToken);
}

export {
  useAuthorizationClient,
  higherRisk,
  viewActionOf,
  orderedActions,
  findAction,
  followedObject,
  blockedLeaderObject,
  configurationLocked,
  slotOptions,
  ownScopeValue,
  viewScopeValue,
  effectiveScopeValue,
  viewScopeLabel,
  narrowerOptions,
  objectStatus,
  objectCount,
  filterObjects,
  dependentsOf,
  setActionEnabled,
  quickSetRemovals,
  quickSelection,
  applyQuickSetMany,
  quickSetManyRemovals,
  applyQuickSet,
  setScopeValue,
  menuLeaves,
  isMenuChecked,
  isMenuToggleable,
  menuCheckState,
  menuCount,
  setMenuChecked,
  menuWarnings,
  settingsPageObject,
  settingsCount,
  menuActionCount,
  pageAccessGaps,
  enableDefaults,
  settingsLevel,
  permissionChanges,
  NO_SCOPE,
  CUSTOM_FILTER,
  filterKey,
  draftFromGrants,
  grantsFromDraft,
  applyFilter,
  unconfiguredFilter,
  sameGrants,
  collectionTitles,
  permissionScopeTitle,
  permissionFilterFieldLabel,
  permissionWorkspace,
  useAuthorizationRevision,
  useAuthorizationSettings
};
//# sourceMappingURL=chunk-AASDBMAI.js.map
