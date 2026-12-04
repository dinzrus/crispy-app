import {
  PermissionEditor,
  grantsOfTypes,
  tabsFor,
  usePermissionEditorLabels,
  withTabGrants
} from "./chunk-SPWJLVO5.js";
import {
  FeedbackForm,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  useIsPhone,
  withPermissionFilters
} from "./chunk-AOWB65XB.js";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "./chunk-FHQQ4GHK.js";
import {
  useListData,
  usePageLeave,
  useRolePermission
} from "./chunk-2UZ6USK7.js";
import "./chunk-VTCUXQML.js";
import {
  Badge,
  Label
} from "./chunk-Y4LJF3QJ.js";
import {
  Button,
  ConfirmAction,
  Input,
  SettingsError,
  SettingsLoading
} from "./chunk-J7DYEUUH.js";
import "./chunk-WZIM6742.js";
import {
  Skeleton
} from "./chunk-EAWW7HH2.js";
import "./chunk-Y447CCHF.js";
import "./chunk-7HUN26NV.js";
import "./chunk-4ECSGUJR.js";
import "./chunk-BOCVUING.js";
import "./chunk-MC4DWAH6.js";
import "./chunk-DEUVDA5S.js";
import "./chunk-QHUJBAPK.js";
import "./chunk-IBOS5OVG.js";
import "./chunk-NLW2K27X.js";
import "./chunk-EPOBIX4Z.js";
import "./chunk-J3RXX2DV.js";
import "./chunk-2JZKZ3K3.js";
import "./chunk-2X2NIWCL.js";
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
  applyFilter,
  draftFromGrants,
  filterKey,
  grantsFromDraft,
  permissionChanges,
  permissionWorkspace,
  sameGrants,
  unconfiguredFilter,
  useAuthorizationClient,
  useAuthorizationRevision,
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
import {
  Plus,
  TriangleAlert,
  UsersRound
} from "./chunk-LTCDQ2QN.js";
import {
  ApiClientError,
  useClientApplication,
  useSubmission,
  useToaster
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  Link,
  useLocation,
  useNavigate,
  useOutletContext,
  useParams,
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

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/role-form.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/role-members.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var SURFACE = "permissionSets";
var PAGE_SIZE = 20;
var subjectKey = (subject) => `${subject.type}:${subject.id}`;
function RoleMembers({ permissionSet, types, editable, checkHref }) {
  const { t } = useTranslation();
  const authz = useAuthorizationClient();
  const toaster = useToaster();
  const text = (0, import_react.useCallback)((value) => value === void 0 ? "" : typeof value === "string" ? value : t(value.key, {
    ns: value.ns,
    defaultValue: value.defaultValue ?? value.key
  }), [t]);
  const [members, setMembers] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  const [attempt, setAttempt] = (0, import_react.useState)(0);
  const [removing, setRemoving] = (0, import_react.useState)();
  const [adding, setAdding] = (0, import_react.useState)(false);
  const typeTitle = (0, import_react.useCallback)((type) => {
    const found = types.find((candidate) => candidate.type === type);
    return found ? text(found.title) : type;
  }, [types, text]);
  (0, import_react.useEffect)(() => {
    let active = true;
    void (async () => {
      try {
        const assignments = await authz.listAssignments(permissionSet);
        const byType = /* @__PURE__ */ new Map();
        for (const assignment of assignments) {
          const ids = byType.get(assignment.subject.type) ?? [];
          ids.push(assignment.subject.id);
          byType.set(assignment.subject.type, ids);
        }
        const titles = /* @__PURE__ */ new Map();
        await Promise.all([...byType].map(async ([type, ids]) => {
          if (!types.some((item) => item.type === type && item.directory))
            return;
          for (let start = 0; start < ids.length; start += 100) {
            const found = await authz.resolveSubjects(SURFACE, type, ids.slice(start, start + 100)).catch(() => []);
            for (const option of found)
              titles.set(subjectKey({ type, id: option.id }), option);
          }
        }));
        if (!active)
          return;
        setError(void 0);
        setMembers(assignments.map((assignment) => {
          const option = titles.get(subjectKey(assignment.subject));
          return {
            assignment,
            title: option ? text(option.title) : assignment.subject.id,
            ...(option == null ? void 0 : option.description) === void 0 ? {} : { description: text(option.description) }
          };
        }));
      } catch (next) {
        if (active)
          setError(next);
      }
    })();
    return () => {
      active = false;
    };
  }, [authz, permissionSet, types, text, attempt]);
  const [otherRoles, setOtherRoles] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    if (!(members == null ? void 0 : members.length))
      return;
    let active = true;
    void (async () => {
      const sets = await authz.listPermissionSets().catch(() => []);
      const byMember = /* @__PURE__ */ new Map();
      await Promise.all(sets.filter((set) => set.key !== permissionSet).map(async (set) => {
        const assignments = await authz.listAssignments(set.key).catch(() => []);
        for (const assignment of assignments) {
          const key = subjectKey(assignment.subject);
          byMember.set(key, [
            ...byMember.get(key) ?? [],
            text(set.title ?? set.key)
          ]);
        }
      }));
      if (active)
        setOtherRoles(byMember);
    })();
    return () => {
      active = false;
    };
  }, [authz, members, permissionSet, text]);
  const reload = () => setAttempt((value) => value + 1);
  const remove = async (member) => {
    setRemoving(member.assignment.id);
    try {
      await authz.revoke(permissionSet, member.assignment.id);
      toaster.show({
        type: "success",
        title: t("settings.members.removed", { name: member.title })
      });
      reload();
    } catch (next) {
      toaster.show({
        type: "error",
        title: t(next instanceof ApiClientError && next.reason === "LAST_ASSIGNMENT" ? "settings.members.keepOne" : "settings.failed")
      });
    } finally {
      setRemoving(void 0);
    }
  };
  const assigned = (0, import_react.useMemo)(() => new Set((members ?? []).map((member) => subjectKey(member.assignment.subject))), [members]);
  const directories = types.filter((type) => type.directory);
  const phone = useIsPhone(true);
  const showType = new Set((members ?? []).map((member) => member.assignment.subject.type)).size > 1;
  const otherRolesOf = (member) => {
    var _a;
    return (0, import_jsx_runtime.jsx)("span", { className: "flex flex-wrap gap-1", children: (_a = otherRoles == null ? void 0 : otherRoles.get(subjectKey(member.assignment.subject))) == null ? void 0 : _a.map((role) => (0, import_jsx_runtime.jsx)("span", { className: "rounded bg-muted px-1.5 text-xs leading-5 text-muted-foreground", children: role }, role)) });
  };
  const actionsOf = (member) => checkHref && member.assignment.subject.type === "user" || editable ? (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-2 md:flex-nowrap md:justify-end", children: [checkHref && member.assignment.subject.type === "user" && (0, import_jsx_runtime.jsx)(Link, { className: "text-sm text-primary underline-offset-4 hover:underline", to: checkHref(member.assignment.subject.id), children: t("settings.members.checkPermissions") }), editable && (0, import_jsx_runtime.jsx)(Button, { type: "button", variant: "ghost", size: "sm", disabled: removing !== void 0, "aria-label": t("settings.members.removeMember", {
    name: member.title
  }), onClick: () => void remove(member), children: t("settings.members.remove") })] }) : null;
  if (error)
    return (0, import_jsx_runtime.jsx)(SettingsError, { error, retry: reload });
  if (!members)
    return (0, import_jsx_runtime.jsx)(SettingsLoading, {});
  return (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col gap-3", "data-slot": "role-members", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [(0, import_jsx_runtime.jsx)("p", { className: "text-sm text-muted-foreground", children: t("settings.members.description", { count: members.length }) }), editable && directories.length > 0 && (0, import_jsx_runtime.jsxs)(Button, { type: "button", size: "sm", onClick: () => setAdding(true), children: [(0, import_jsx_runtime.jsx)(Plus, {}), t("settings.members.add")] })] }), members.length === 0 ? (0, import_jsx_runtime.jsx)("p", { className: "rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground", children: t("settings.members.empty") }) : phone ? (0, import_jsx_runtime.jsx)("ul", { className: "divide-y rounded-lg border", "data-slot": "role-member-cards", children: members.map((member) => {
    var _a;
    return (0, import_jsx_runtime.jsxs)("li", { className: "flex flex-col gap-2 p-3", children: [(0, import_jsx_runtime.jsxs)("div", { className: "min-w-0", children: [(0, import_jsx_runtime.jsx)("div", { className: "font-medium break-words", children: member.title }), member.description && (0, import_jsx_runtime.jsx)("div", { className: "text-xs break-words text-muted-foreground", children: member.description }), showType && (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-muted-foreground", children: typeTitle(member.assignment.subject.type) })] }), ((_a = otherRoles == null ? void 0 : otherRoles.get(subjectKey(member.assignment.subject))) == null ? void 0 : _a.length) ? (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-1 text-xs text-muted-foreground", children: [t("settings.members.otherRoles"), ":", otherRolesOf(member)] }) : null, actionsOf(member)] }, member.assignment.id);
  }) }) : (0, import_jsx_runtime.jsxs)(Table, { children: [(0, import_jsx_runtime.jsx)(TableHeader, { children: (0, import_jsx_runtime.jsxs)(TableRow, { children: [(0, import_jsx_runtime.jsx)(TableHead, { children: t("settings.members.member") }), showType && (0, import_jsx_runtime.jsx)(TableHead, { children: t("settings.members.type") }), (0, import_jsx_runtime.jsx)(TableHead, { children: t("settings.members.otherRoles") }), (editable || checkHref) && (0, import_jsx_runtime.jsx)(TableHead, { className: "text-right", children: (0, import_jsx_runtime.jsx)("span", { className: "sr-only", children: t("settings.actions") }) })] }) }), (0, import_jsx_runtime.jsx)(TableBody, { children: members.map((member) => {
    var _a;
    return (0, import_jsx_runtime.jsxs)(TableRow, { children: [(0, import_jsx_runtime.jsxs)(TableCell, { children: [(0, import_jsx_runtime.jsx)("div", { className: "font-medium", children: member.title }), member.description && (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-muted-foreground", children: member.description })] }), showType && (0, import_jsx_runtime.jsx)(TableCell, { className: "text-muted-foreground", children: typeTitle(member.assignment.subject.type) }), (0, import_jsx_runtime.jsx)(TableCell, { children: ((_a = otherRoles == null ? void 0 : otherRoles.get(subjectKey(member.assignment.subject))) == null ? void 0 : _a.length) ? otherRolesOf(member) : (0, import_jsx_runtime.jsx)("span", { className: "text-muted-foreground", children: otherRoles ? "—" : "" }) }), (editable || checkHref) && (0, import_jsx_runtime.jsx)(TableCell, { className: "text-right whitespace-nowrap", children: actionsOf(member) })] }, member.assignment.id);
  }) })] }), editable && (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-muted-foreground", children: t("settings.members.immediate") }), adding && (0, import_jsx_runtime.jsx)(AddMembers, { permissionSet, types: directories, assigned, text, onClose: () => setAdding(false), onAdded: reload })] });
}
function AddMembers({ permissionSet, types, assigned, text, onClose, onAdded }) {
  var _a;
  const { t } = useTranslation();
  const authz = useAuthorizationClient();
  const toaster = useToaster();
  const [type, setType] = (0, import_react.useState)(((_a = types[0]) == null ? void 0 : _a.type) ?? "");
  const [query, setQuery] = (0, import_react.useState)("");
  const [result, setResult] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  const [busy, setBusy] = (0, import_react.useState)();
  const [added, setAdded] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
  const search = query.trim();
  const key = `${type}
${search}`;
  (0, import_react.useEffect)(() => {
    if (!type)
      return;
    let active = true;
    const timer = setTimeout(() => {
      authz.listSubjects(SURFACE, type, {
        ...search ? { search } : {},
        page: 1,
        pageSize: PAGE_SIZE
      }).then((page) => {
        if (!active)
          return;
        setError(void 0);
        setResult({ key, ...page });
      }, (next) => {
        if (active)
          setError(next);
      });
    }, 250);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [authz, type, search, key]);
  const add = async (option) => {
    const subject = { type, id: option.id };
    setBusy(subjectKey(subject));
    try {
      await authz.assign(permissionSet, { subject });
      setAdded((current) => /* @__PURE__ */ new Set([...current, subjectKey(subject)]));
      toaster.show({
        type: "success",
        title: t("settings.members.added", { name: text(option.title) })
      });
      onAdded();
    } catch (next) {
      setError(next);
    } finally {
      setBusy(void 0);
    }
  };
  return (0, import_jsx_runtime.jsx)(Dialog, { open: true, onOpenChange: (open) => {
    if (!open)
      onClose();
  }, children: (0, import_jsx_runtime.jsxs)(DialogContent, { className: "sm:max-w-lg", children: [(0, import_jsx_runtime.jsxs)(DialogHeader, { children: [(0, import_jsx_runtime.jsx)(DialogTitle, { children: t("settings.members.addTitle") }), (0, import_jsx_runtime.jsx)(DialogDescription, { children: t("settings.members.addDescription") })] }), (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col gap-3", children: [types.length > 1 && (0, import_jsx_runtime.jsx)("div", { role: "group", "aria-label": t("settings.members.type"), className: "flex flex-wrap gap-1", children: types.map((item) => (0, import_jsx_runtime.jsx)(Button, { type: "button", size: "sm", variant: item.type === type ? "secondary" : "ghost", "aria-pressed": item.type === type, onClick: () => setType(item.type), children: text(item.title) }, item.type)) }), (0, import_jsx_runtime.jsx)(Input, { type: "search", autoFocus: true, value: query, placeholder: t("settings.members.search"), "aria-label": t("settings.members.search"), onChange: (event) => setQuery(event.target.value) }), (0, import_jsx_runtime.jsx)(SettingsError, { error }), !result || result.key !== key ? error ? null : (0, import_jsx_runtime.jsx)(SettingsLoading, {}) : result.items.length === 0 ? (0, import_jsx_runtime.jsx)("p", { className: "py-6 text-center text-sm text-muted-foreground", children: t("settings.members.noMatches") }) : (0, import_jsx_runtime.jsx)("ul", { className: "max-h-80 divide-y overflow-y-auto rounded-lg border", children: result.items.map((option) => {
    const id = subjectKey({ type, id: option.id });
    const member = assigned.has(id) || added.has(id);
    return (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center justify-between gap-3 px-3 py-2", children: [(0, import_jsx_runtime.jsxs)("div", { className: "min-w-0", children: [(0, import_jsx_runtime.jsx)("div", { className: "truncate text-sm font-medium", children: text(option.title) }), option.description !== void 0 && (0, import_jsx_runtime.jsx)("div", { className: "truncate text-xs text-muted-foreground", children: text(option.description) })] }), member ? (0, import_jsx_runtime.jsx)("span", { className: "shrink-0 text-xs text-muted-foreground", children: t("settings.members.alreadyMember") }) : (0, import_jsx_runtime.jsx)(Button, { type: "button", size: "sm", variant: "outline", disabled: busy !== void 0, "aria-label": t("settings.members.addMember", {
      name: text(option.title)
    }), onClick: () => void add(option), children: t("settings.members.addOne") })] }, option.id);
  }) }), result && result.key === key && result.total > result.items.length && (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-muted-foreground", children: t("settings.members.more", {
    shown: result.items.length,
    total: result.total
  }) })] })] }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/role-review.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var TABS = ["menus", "objects", "settings"];
function RoleReview({ changes, notes, busy, onCancel, onConfirm }) {
  const { t } = useTranslation();
  const risky = changes.filter((change) => change.risk === "high").length;
  const count = changes.length + notes.length;
  return (0, import_jsx_runtime2.jsx)(Dialog, { open: true, onOpenChange: (open) => {
    if (!open && !busy)
      onCancel();
  }, children: (0, import_jsx_runtime2.jsxs)(DialogContent, { className: "sm:max-w-lg", children: [(0, import_jsx_runtime2.jsxs)(DialogHeader, { children: [(0, import_jsx_runtime2.jsx)(DialogTitle, { children: t("settings.review.title") }), (0, import_jsx_runtime2.jsx)(DialogDescription, { children: t("settings.review.description", { count }) })] }), risky > 0 && (0, import_jsx_runtime2.jsxs)("p", { role: "alert", className: "flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive", children: [(0, import_jsx_runtime2.jsx)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0" }), t("settings.review.highRisk", { count: risky })] }), (0, import_jsx_runtime2.jsxs)("div", { className: "flex max-h-96 flex-col gap-4 overflow-y-auto", children: [notes.length > 0 && (0, import_jsx_runtime2.jsxs)("section", { className: "flex flex-col gap-1.5", children: [(0, import_jsx_runtime2.jsx)("h3", { className: "text-sm font-medium", children: t("settings.review.role") }), notes.map((note) => (0, import_jsx_runtime2.jsx)("p", { className: "text-sm text-muted-foreground", children: note }, note))] }), TABS.map((tab) => {
    const items = changes.filter((change) => change.tab === tab);
    if (!items.length)
      return null;
    return (0, import_jsx_runtime2.jsxs)("section", { className: "flex flex-col gap-1.5", children: [(0, import_jsx_runtime2.jsx)("h3", { className: "text-sm font-medium", children: t(`settings.review.tabs.${tab}`) }), (0, import_jsx_runtime2.jsx)("ul", { className: "flex flex-col gap-1", children: items.map((change) => (0, import_jsx_runtime2.jsxs)("li", { "data-risk": change.risk, className: "flex flex-wrap items-center gap-2 text-sm", children: [(0, import_jsx_runtime2.jsx)(Badge, { variant: change.kind === "removed" ? "outline" : "secondary", children: t(`settings.review.${change.kind}`) }), (0, import_jsx_runtime2.jsx)("span", { children: change.owner ? t("settings.review.ownerAction", {
      owner: change.owner,
      action: change.label
    }) : change.label }), change.risk === "high" && (0, import_jsx_runtime2.jsx)(Badge, { variant: "destructive", children: t("settings.permissionEditor.highRisk") })] }, `${change.kind}:${change.owner ?? ""}:${change.label}`)) })] }, tab);
  })] }), (0, import_jsx_runtime2.jsxs)(DialogFooter, { children: [(0, import_jsx_runtime2.jsx)(Button, { type: "button", variant: "outline", disabled: busy, onClick: onCancel, children: t("settings.review.back") }), (0, import_jsx_runtime2.jsx)(Button, { type: "button", disabled: busy, onClick: onConfirm, children: t(busy ? "settings.saving" : "settings.review.confirm") })] })] }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/role-form.js
var EMPTY_VALUE = { menus: [], grants: {} };
function RoleEditor() {
  var _a;
  const { key } = useParams();
  const [search] = useSearchParams();
  const copyFrom = key ? void 0 : search.get("copy") ?? void 0;
  const creating = !key;
  const { t } = useTranslation();
  const app = useClientApplication();
  const authz = useAuthorizationClient();
  const toaster = useToaster();
  const navigate = useNavigate();
  const location = useLocation();
  const parent = useOutletContext();
  const sourceKey = key ?? copyFrom;
  const request = useListData(sourceKey ? `authorization/permissionSets/${encodeURIComponent(sourceKey)}` : "authorization/permissionSets/options", {
    keepPreviousData: true,
    scopes: sourceKey ? [`authorization/permissionSets/${encodeURIComponent(sourceKey)}`] : []
  });
  const missingRef = (0, import_react2.useRef)(void 0);
  (0, import_react2.useEffect)(() => {
    if (request.error instanceof ApiClientError && request.error.status === 404 && missingRef.current !== request.error) {
      missingRef.current = request.error;
      parent.reload();
    }
  }, [request.error, parent]);
  const options = useListData("authorization/permissionSets/options");
  const canCreate = useRolePermission("create");
  const canUpdate = useRolePermission("update");
  const text = (0, import_react2.useCallback)((value2) => typeof value2 === "string" ? value2 : t(value2.key, {
    ns: value2.ns,
    defaultValue: value2.defaultValue ?? value2.key
  }), [t]);
  const source = sourceKey ? (_a = request.data) == null ? void 0 : _a.data : void 0;
  const initial = creating ? void 0 : source;
  const originalGrants = (0, import_react2.useMemo)(() => {
    var _a2;
    return sourceKey ? ((_a2 = request.data) == null ? void 0 : _a2.data.grants) ?? [] : [];
  }, [sourceKey, request.data]);
  const [nameDraft, setNameDraft] = (0, import_react2.useState)();
  const [keyDraft, setKeyDraft] = (0, import_react2.useState)();
  const [draft, setDraft] = (0, import_react2.useState)();
  const [filters, setFilters] = (0, import_react2.useState)();
  const [editingFilter, setEditingFilter] = (0, import_react2.useState)();
  const { session } = useAuthentication();
  const submission = useSubmission({
    scope: `${session == null ? void 0 : session.user.id}:settings:role:${key}`
  });
  const [requestBusy, setRequestBusy] = (0, import_react2.useState)(false);
  const [savedFrom, setSavedFrom] = (0, import_react2.useState)();
  const busy = requestBusy || submission.submitting || savedFrom !== void 0;
  const [error, setError] = (0, import_react2.useState)();
  const [reloadConfirm, setReloadConfirm] = (0, import_react2.useState)(false);
  const [submitted, setSubmitted] = (0, import_react2.useState)(false);
  const [keyConflict, setKeyConflict] = (0, import_react2.useState)(false);
  const labels = usePermissionEditorLabels();
  const settings = useAuthorizationSettings();
  const workspace = (0, import_react2.useMemo)(() => options.data ? permissionWorkspace(options.data.data, settings.pageCatalog(app.runtime.routes), settings.pageTitles, {
    text: (value2) => typeof value2 === "string" ? value2 : t(value2.key, {
      ns: value2.ns,
      defaultValue: value2.defaultValue ?? value2.key
    }),
    t: (key2, values) => t(key2, values)
  }, settings.workspace) : void 0, [options.data, app, settings, t]);
  const loaded = (0, import_react2.useMemo)(() => workspace ? draftFromGrants(originalGrants, workspace) : void 0, [workspace, originalGrants]);
  const value = (0, import_react2.useMemo)(() => draft ?? (loaded == null ? void 0 : loaded.draft) ?? EMPTY_VALUE, [draft, loaded]);
  const currentFilters = (0, import_react2.useMemo)(() => filters ?? (loaded == null ? void 0 : loaded.filters) ?? {}, [filters, loaded]);
  const [tabDrafts, setTabDrafts] = (0, import_react2.useState)(() => /* @__PURE__ */ new Map());
  const grants = (0, import_react2.useMemo)(() => {
    let next = workspace ? grantsFromDraft(value, currentFilters, originalGrants, workspace) : originalGrants;
    for (const tab of tabDrafts.values())
      next = withTabGrants(next, tab.types, tab.grants, tab.ownsResource);
    return next;
  }, [workspace, value, currentFilters, originalGrants, tabDrafts]);
  const sourceName = source ? text(source.title ?? source.key) : "";
  const defaultName = copyFrom ? sourceName ? t("settings.copyOfRole", { name: sourceName }) : "" : sourceName;
  const name = nameDraft ?? defaultName;
  const roleKey = keyDraft ?? (copyFrom ? `${copyFrom}-copy` : (initial == null ? void 0 : initial.key) ?? "");
  const dirty = nameDraft !== void 0 || keyDraft !== void 0 || tabDrafts.size > 0 || (creating ? Boolean(copyFrom) || value.menus.length > 0 || Object.keys(value.grants).length > 0 : Boolean(workspace && loaded && (draft || filters) && !sameGrants(grants, grantsFromDraft(loaded.draft, loaded.filters, originalGrants, workspace))));
  const leave = usePageLeave(dirty, busy);
  const { setEditorLocked } = parent;
  (0, import_react2.useEffect)(() => {
    setEditorLocked(dirty || busy);
    return () => setEditorLocked(false);
  }, [dirty, busy, setEditorLocked]);
  const unrestricted = Boolean(source == null ? void 0 : source.unrestricted) && !creating;
  const allowed = creating ? canCreate : canUpdate && !unrestricted && (!(initial == null ? void 0 : initial.protection) || initial.protection.allow.includes("update"));
  const readOnly = !allowed || busy;
  const originalRevisionRef = (0, import_react2.useRef)(void 0);
  const canAssign = useRolePermission("assign");
  const [reviewing, setReviewing] = (0, import_react2.useState)(false);
  const changes = (0, import_react2.useMemo)(() => workspace ? permissionChanges(creating ? EMPTY_VALUE : (loaded == null ? void 0 : loaded.draft) ?? EMPTY_VALUE, value, workspace.menus, workspace.objects, workspace.settings) : [], [workspace, creating, loaded, value]);
  const notes = (0, import_react2.useMemo)(() => {
    const list = [];
    if (creating)
      return list;
    if (nameDraft !== void 0 && name.trim() !== defaultName)
      list.push(t("settings.review.renamed", { name: name.trim() }));
    for (const draft2 of tabDrafts.values())
      list.push(...draft2.review);
    if (dirty && !changes.length && !list.length)
      list.push(t("settings.review.other"));
    return list;
  }, [creating, nameDraft, name, defaultName, dirty, changes, tabDrafts, t]);
  const tabBadges = (0, import_react2.useMemo)(() => {
    const counts = {};
    for (const change of changes)
      counts[change.tab] = (counts[change.tab] ?? 0) + 1;
    for (const [key2, draft2] of tabDrafts)
      counts["extension:" + key2] = draft2.review.length;
    return counts;
  }, [changes, tabDrafts]);
  const highRisk = changes.some((change) => change.risk === "high");
  const memberTypes = (0, import_react2.useMemo)(() => {
    var _a2;
    return (((_a2 = options.data) == null ? void 0 : _a2.data.subjectTypes) ?? []).map((type) => ({
      type: type.type,
      title: type.title,
      directory: type.selection.type === "collection"
    }));
  }, [options.data]);
  const roleTabs = useAllowedRoleTabs();
  const checkHref = (0, import_react2.useCallback)((userId) => `${parent.base.slice(0, parent.base.lastIndexOf("/"))}/permission-check?${new URLSearchParams({ user: userId })}`, [parent.base]);
  const extraTabs = (0, import_react2.useMemo)(() => {
    if (creating || !key || !initial)
      return [];
    const membersTab = {
      value: "members",
      icon: (0, import_jsx_runtime3.jsx)(UsersRound, { "aria-hidden": true }),
      label: t("settings.members.tab"),
      content: (0, import_jsx_runtime3.jsx)(RoleMembers, { permissionSet: key, types: memberTypes, editable: canAssign, checkHref })
    };
    if (unrestricted)
      return [membersTab];
    return [
      ...roleTabs.map((tab) => ({
        value: `extension:${tab.key}`,
        label: typeof tab.title === "string" ? tab.title : t(tab.title.key, {
          ns: tab.title.ns,
          defaultValue: tab.title.defaultValue ?? tab.title.key
        }),
        content: (0, import_jsx_runtime3.jsx)(import_react2.Suspense, { fallback: (0, import_jsx_runtime3.jsx)(Skeleton, { className: "h-48 w-full" }), children: (0, import_jsx_runtime3.jsx)(RoleTabContent, { tab, props: {
          target: "role",
          permissionSet: initial,
          editable: allowed,
          ceiling: null,
          value: grantsOfTypes(grants, tab.resourceTypes, tab.ownsResource),
          onChange: (next, label) => {
            var _a2;
            if (!((_a2 = tab.resourceTypes) == null ? void 0 : _a2.length))
              return;
            const types = tab.resourceTypes;
            const before = grantsOfTypes(originalGrants, types, tab.ownsResource);
            const after = grantsOfTypes(next, types, tab.ownsResource);
            const keyOf = (grant) => JSON.stringify([grant.resource.type, grant.resource.id]);
            const previous = new Map(before.map((grant) => [keyOf(grant), grant]));
            const updated = new Map(after.map((grant) => [keyOf(grant), grant]));
            const review = [];
            for (const id of /* @__PURE__ */ new Set([
              ...previous.keys(),
              ...updated.keys()
            ])) {
              const old = previous.get(id);
              const grant = updated.get(id);
              if (sameGrants(old ? [old] : [], grant ? [grant] : []))
                continue;
              const resource = (grant ?? old).resource;
              const kind = !grant ? "removed" : old ? "scope" : "added";
              review.push([
                text(tab.title),
                t("settings.review." + kind),
                (label == null ? void 0 : label(resource)) ?? resource.id
              ].join(" · "));
            }
            setTabDrafts((current) => {
              const drafts = new Map(current);
              if (review.length)
                drafts.set(tab.key, {
                  types,
                  ownsResource: tab.ownsResource,
                  grants: after,
                  review
                });
              else
                drafts.delete(tab.key);
              return drafts;
            });
          }
        } }) })
      })),
      membersTab
    ];
  }, [
    unrestricted,
    creating,
    key,
    initial,
    memberTypes,
    canAssign,
    checkHref,
    roleTabs,
    originalGrants,
    text,
    allowed,
    grants,
    t
  ]);
  const reset = () => {
    setNameDraft(void 0);
    setKeyDraft(void 0);
    setDraft(void 0);
    setFilters(void 0);
    setTabDrafts(/* @__PURE__ */ new Map());
    setEditingFilter(void 0);
    setSubmitted(false);
    setError(void 0);
    setReviewing(false);
  };
  if (savedFrom !== void 0 && (request.data !== savedFrom || request.error)) {
    setSavedFrom(void 0);
    if (!request.error)
      reset();
  }
  const save = async (form) => {
    var _a2;
    if (options.error || !workspace || !creating && request.error)
      return;
    setSubmitted(true);
    if (!name.trim() || !roleKey.trim()) {
      (_a2 = form.querySelector("input:invalid")) == null ? void 0 : _a2.focus();
      return;
    }
    const incomplete = unconfiguredFilter(value.grants, currentFilters, workspace);
    if (incomplete) {
      setEditingFilter(filterKey(incomplete.action, incomplete.scope));
      return;
    }
    setEditingFilter(void 0);
    setReviewing(true);
  };
  const persist = async () => {
    var _a2;
    if (!workspace)
      return;
    setRequestBusy(true);
    setError(void 0);
    setKeyConflict(false);
    try {
      originalRevisionRef.current ?? (originalRevisionRef.current = initial == null ? void 0 : initial.revision);
      const input = {
        key: roleKey.trim(),
        title: !creating && initial && nameDraft === void 0 ? initial.title : name.trim(),
        grants,
        ...!creating && (initial == null ? void 0 : initial.revision) ? { expectedRevision: originalRevisionRef.current } : {}
      };
      const saved = await submission.run({ key, creating, input }, (idempotencyKey) => creating ? authz.createPermissionSet(input, idempotencyKey) : authz.updatePermissionSet(key, input, idempotencyKey));
      if (!saved)
        return;
      setReviewing(false);
      parent.reload();
      toaster.show({ type: "success", title: t("settings.saved", { name }) });
      if (creating) {
        leave.allow();
        void navigate({
          pathname: `${parent.base}/${encodeURIComponent(input.key)}/edit`,
          search: ""
        }, { replace: true });
      } else {
        originalRevisionRef.current = void 0;
        setSavedFrom(request.data);
        request.reload();
      }
    } catch (next) {
      if (creating && next instanceof Error && "status" in next && next.status === 409) {
        setReviewing(false);
        setKeyConflict(true);
        (_a2 = document.getElementById("role-key")) == null ? void 0 : _a2.focus();
      } else {
        setReviewing(false);
        setError(next);
      }
    } finally {
      setRequestBusy(false);
    }
  };
  const objects = workspace ? withPermissionFilters(workspace.objects, workspace, value.grants, currentFilters, (key2, fallback) => t(key2, { defaultValue: fallback ?? key2 }), editingFilter, setEditingFilter, (actionId, slotId, filter) => {
    const applied = applyFilter(workspace.objects, value, currentFilters, actionId, slotId, filter);
    setFilters(applied.filters);
    setEditingFilter(void 0);
    if (applied.value !== value)
      setDraft(applied.value);
    for (const notice of applied.notices)
      toaster.show({ type: "info", title: labels.notice(notice) });
  }, readOnly, settings.workspace) : [];
  const keyInvalid = keyConflict || submitted && !roleKey.trim();
  const nameInvalid = submitted && !name.trim();
  const header = (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-col gap-3", children: [creating ? (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-wrap items-end gap-3", children: [(0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-48 flex-1 flex-col gap-1.5", children: [(0, import_jsx_runtime3.jsxs)(Label, { htmlFor: "role-name", children: [t("settings.roleName"), " *"] }), (0, import_jsx_runtime3.jsx)(Input, { id: "role-name", name: "title", required: true, value: name, disabled: readOnly, "aria-invalid": nameInvalid, "aria-errormessage": nameInvalid ? "role-name-error" : void 0, onChange: (event) => setNameDraft(event.target.value) }), nameInvalid && (0, import_jsx_runtime3.jsx)("p", { id: "role-name-error", className: "text-xs text-destructive", children: t("settings.required") })] }), (0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-40 flex-col gap-1.5 sm:max-w-56", children: [(0, import_jsx_runtime3.jsxs)(Label, { htmlFor: "role-key", children: [t("settings.key"), " *"] }), (0, import_jsx_runtime3.jsx)(Input, { id: "role-key", name: "key", required: true, value: roleKey, disabled: !creating || readOnly, "aria-invalid": keyInvalid, "aria-errormessage": keyInvalid ? "role-key-error" : void 0, onChange: (event) => {
    setKeyConflict(false);
    setKeyDraft(event.target.value);
  } }), keyInvalid && (0, import_jsx_runtime3.jsx)("p", { id: "role-key-error", className: "text-xs text-destructive", children: t(keyConflict ? "settings.keyConflict" : "settings.required") })] })] }) : (0, import_jsx_runtime3.jsx)("div", { className: "flex items-start gap-3", children: (0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1", children: [(0, import_jsx_runtime3.jsx)("h2", { className: "min-w-0 text-lg font-semibold break-words", children: name }), (0, import_jsx_runtime3.jsx)("code", { className: "max-w-full truncate rounded bg-muted px-1.5 py-0.5 font-mono text-xs whitespace-nowrap text-muted-foreground", children: roleKey }), unrestricted ? (0, import_jsx_runtime3.jsx)(Badge, { variant: "secondary", children: t("settings.unrestrictedRole") }) : (initial == null ? void 0 : initial.protection) ? (0, import_jsx_runtime3.jsx)(Badge, { variant: "outline", children: t("settings.protected") }) : null] }) }), (initial == null ? void 0 : initial.protection) && !unrestricted && (0, import_jsx_runtime3.jsx)("p", { className: "text-sm text-muted-foreground", children: t("settings.protectedHint") })] });
  const footer = (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [dirty && allowed && (0, import_jsx_runtime3.jsx)(Button, { type: "button", variant: "ghost", disabled: busy, onClick: () => {
    if (creating)
      void navigate({ pathname: parent.base, search: "" });
    else
      reset();
  }, children: t("settings.discardChanges") }), allowed && (0, import_jsx_runtime3.jsx)(Button, { type: "submit", disabled: busy || !dirty, children: t(busy ? "settings.saving" : "settings.reviewAndSave") })] });
  return (0, import_jsx_runtime3.jsxs)("div", { className: "flex min-w-0 flex-col gap-4", children: [(0, import_jsx_runtime3.jsx)(SettingsError, { error: request.error, retry: request.reload }), (0, import_jsx_runtime3.jsx)(SettingsError, { error: options.error, retry: options.reload }), error instanceof Error && "status" in error && error.status === 409 && (0, import_jsx_runtime3.jsx)(Button, { variant: "outline", onClick: () => setReloadConfirm(true), children: t("settings.reload") }), request.loading && sourceKey && !request.data || options.loading && !options.data ? (0, import_jsx_runtime3.jsx)(SettingsLoading, {}) : !request.error && !options.error && (0, import_jsx_runtime3.jsx)(FeedbackForm, { submitting: busy, error, errorContent: (0, import_jsx_runtime3.jsx)(SettingsError, { error, inline: true }), onSubmit: (event) => {
    event.preventDefault();
    void save(event.currentTarget);
  }, noValidate: true, className: "flex flex-col gap-4", children: (0, import_jsx_runtime3.jsx)(PermissionEditor, { tabVariant: "folder", className: "rounded-none border-0 bg-transparent", menus: (workspace == null ? void 0 : workspace.menus) ?? [], objects, settings: (workspace == null ? void 0 : workspace.settings) ?? [], value, onChange: (next) => setDraft(next), unrestricted, readOnly, dirty, header, footer, labels: dirty ? {
    ...labels,
    unsaved: t(highRisk ? "settings.unsavedCountRisky" : "settings.unsavedCount", { count: changes.length + notes.length })
  } : labels, menuDefaults: workspace == null ? void 0 : workspace.menuDefaults, tabs: extraTabs, tabBadges }) }, location.pathname), reviewing && (0, import_jsx_runtime3.jsx)(RoleReview, { changes, notes, busy, onCancel: () => setReviewing(false), onConfirm: () => void persist() }), leave.dialog, (0, import_jsx_runtime3.jsx)(ConfirmAction, { open: reloadConfirm, title: t("settings.discardTitle"), description: t("settings.discardHint"), busy: false, onCancel: () => setReloadConfirm(false), onConfirm: () => {
    reset();
    setReloadConfirm(false);
    request.reload();
  } })] });
}
var roleTabModules = /* @__PURE__ */ new WeakMap();
function RoleTabContent({ tab, props }) {
  let module = roleTabModules.get(tab.component);
  if (!module) {
    module = tab.component();
    roleTabModules.set(tab.component, module);
  }
  return (0, import_react2.createElement)((0, import_react2.use)(module).default, props);
}
function useAllowedRoleTabs() {
  const settings = useAuthorizationSettings();
  const client = useAuthorizationClient();
  const revision = useAuthorizationRevision();
  const tabs = (0, import_react2.useSyncExternalStore)(settings.roleTabs.subscribe, settings.roleTabs.list);
  const roleOnly = (0, import_react2.useMemo)(() => tabsFor(tabs, "role"), [tabs]);
  const [allowed, setAllowed] = (0, import_react2.useState)();
  (0, import_react2.useEffect)(() => {
    let active = true;
    void Promise.all(roleOnly.map((tab) => tab.authz === void 0 ? Promise.resolve(true) : client.can(tab.authz).then((can) => can, () => false))).then((answers) => {
      if (active)
        setAllowed({
          tabs: roleOnly,
          revision,
          list: roleOnly.filter((_, index) => answers[index])
        });
    });
    return () => {
      active = false;
    };
  }, [client, revision, roleOnly]);
  return (allowed == null ? void 0 : allowed.tabs) === roleOnly && allowed.revision === revision ? allowed.list : NO_ROLE_TABS;
}
var NO_ROLE_TABS = [];
function RoleForm() {
  const { key } = useParams();
  const [search] = useSearchParams();
  return (0, import_jsx_runtime3.jsx)(RoleEditor, {}, key ?? `$new:${search.get("copy") ?? ""}`);
}
export {
  RoleForm as default
};
//# sourceMappingURL=role-form-U7RUU4CO.js.map
