import {
  ListFeedback,
  ListFeedbackActions,
  RowActions
} from "./chunk-FUYDDDZF.js";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "./chunk-FHQQ4GHK.js";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  announceDataChange,
  useListData,
  useRolePermission
} from "./chunk-2UZ6USK7.js";
import {
  Badge,
  Label
} from "./chunk-Y4LJF3QJ.js";
import {
  Button,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SettingsError
} from "./chunk-J7DYEUUH.js";
import {
  AuthorizationPage
} from "./chunk-2NE5CFDZ.js";
import "./chunk-WZIM6742.js";
import "./chunk-EAWW7HH2.js";
import "./chunk-Y447CCHF.js";
import "./chunk-4ECSGUJR.js";
import "./chunk-BOCVUING.js";
import "./chunk-MC4DWAH6.js";
import "./chunk-DEUVDA5S.js";
import "./chunk-QHUJBAPK.js";
import "./chunk-IBOS5OVG.js";
import "./chunk-NLW2K27X.js";
import "./chunk-EU4FQC6R.js";
import "./chunk-TZHG5GQ5.js";
import "./chunk-2JZKZ3K3.js";
import "./chunk-OBX4FE2X.js";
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
  useLocalizedText
} from "./chunk-ZG3RMIH5.js";
import "./chunk-XTU7SWA5.js";
import "./chunk-XW36FZX7.js";
import {
  useAuthorizationClient
} from "./chunk-AASDBMAI.js";
import "./chunk-3EGH5Q6J.js";
import {
  ROLES_TAB
} from "./chunk-YKAMWMJJ.js";
import "./chunk-YID3WGYT.js";
import "./chunk-5CJSOY3M.js";
import "./chunk-PYLN743F.js";
import "./chunk-EK4WHJ3E.js";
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
import {
  Plus,
  Search
} from "./chunk-LTCDQ2QN.js";
import {
  ApiClientError,
  resolveListState,
  useSubmission
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  NavLink,
  Navigate,
  Outlet,
  matchPath,
  useLocation,
  useNavigate,
  useResolvedPath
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

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/roles.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/role-dialog.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
function RoleDialog({ action, onClose, onSaved }) {
  const { t } = useTranslation();
  const text = useLocalizedText();
  const client = useAuthorizationClient();
  const { session } = useAuthentication();
  const role = action.kind === "create" ? void 0 : action.role;
  const original = role ? text(role.title ?? role.key) : "";
  const [name, setName] = (0, import_react.useState)(() => action.kind === "copy" ? t("settings.copyOfRole", { name: original }) : original);
  const [key, setKey] = (0, import_react.useState)(action.kind === "copy" ? `${action.role.key}-copy` : (role == null ? void 0 : role.key) ?? "");
  const [error, setError] = (0, import_react.useState)();
  const submission = useSubmission({
    scope: `${session == null ? void 0 : session.user.id}:settings:role-dialog:${action.kind}:${(role == null ? void 0 : role.key) ?? ""}`
  });
  const deleting = action.kind === "delete";
  async function save() {
    setError(void 0);
    const saved = await submission.run({
      kind: action.kind,
      role: role == null ? void 0 : role.key,
      revision: role == null ? void 0 : role.revision,
      name,
      key
    }, async (receipt) => {
      if (action.kind === "delete") {
        await client.deletePermissionSet(action.role.key, receipt);
        return null;
      }
      if (action.kind === "edit") {
        return client.updatePermissionSet(action.role.key, { title: name.trim(), expectedRevision: action.role.revision }, receipt);
      }
      return client.createPermissionSet({
        key: key.trim(),
        title: name.trim(),
        grants: action.kind === "copy" ? action.role.grants : []
      }, receipt);
    });
    if (saved !== void 0)
      await onSaved(saved);
  }
  const title = {
    create: "settings.newRole",
    edit: "settings.editRole",
    copy: "settings.duplicateRole",
    delete: "settings.deleteRole"
  }[action.kind];
  return (0, import_jsx_runtime.jsx)(Dialog, { open: true, onOpenChange: (open) => {
    if (!open && !submission.submitting)
      onClose();
  }, children: (0, import_jsx_runtime.jsx)(DialogContent, { className: "sm:max-w-md", children: (0, import_jsx_runtime.jsxs)("form", { className: "grid gap-4", onSubmit: (event) => {
    event.preventDefault();
    save().catch(setError);
  }, children: [(0, import_jsx_runtime.jsx)(DialogHeader, { children: (0, import_jsx_runtime.jsx)(DialogTitle, { children: t(title) }) }), deleting ? (0, import_jsx_runtime.jsx)("p", { children: t("settings.deleteRoleHint", { name: original }) }) : (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [(0, import_jsx_runtime.jsxs)("div", { className: "grid gap-1.5", children: [(0, import_jsx_runtime.jsxs)(Label, { htmlFor: "dialog-role-name", children: [t("settings.roleName"), " *"] }), (0, import_jsx_runtime.jsx)(Input, { id: "dialog-role-name", autoFocus: true, required: true, value: name, onChange: (e) => setName(e.target.value) })] }), action.kind === "edit" ? (0, import_jsx_runtime.jsxs)("dl", { className: "grid gap-1.5", children: [(0, import_jsx_runtime.jsx)("dt", { className: "text-sm font-medium", children: t("settings.key") }), (0, import_jsx_runtime.jsx)("dd", { className: "select-text break-all font-mono text-sm text-muted-foreground", children: action.role.key })] }) : (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-1.5", children: [(0, import_jsx_runtime.jsx)(Label, { htmlFor: "dialog-role-key", children: t("settings.key") }), (0, import_jsx_runtime.jsx)(Input, { "aria-describedby": "dialog-role-key-hint", id: "dialog-role-key", required: true, value: key, onChange: (e) => setKey(e.target.value) }), (0, import_jsx_runtime.jsx)("p", { id: "dialog-role-key-hint", className: "text-xs text-muted-foreground", children: t("settings.roleKeyHint") })] })] }), (action.kind === "create" || action.kind === "copy") && error instanceof ApiClientError && error.status === 409 ? (0, import_jsx_runtime.jsx)("p", { role: "alert", className: "text-sm text-destructive", children: t("settings.keyConflict") }) : (0, import_jsx_runtime.jsx)(SettingsError, { error, inline: true }), (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [(0, import_jsx_runtime.jsx)(Button, { type: "button", variant: "outline", disabled: submission.submitting, onClick: onClose, children: t("settings.cancel") }), (0, import_jsx_runtime.jsx)(Button, { type: "submit", variant: deleting ? "destructive" : "default", disabled: submission.submitting || !deleting && (!name.trim() || !key.trim()), children: t(deleting ? "settings.deleteRole" : action.kind === "edit" ? "settings.save" : "settings.createRoleAction") })] })] }) }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/roles.js
function RolesPage() {
  var _a, _b;
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const base = useResolvedPath(".").pathname.replace(/\/$/, "");
  const [search, setSearch] = (0, import_react2.useState)("");
  const request = useListData("authorization/permissionSets", true);
  const canCreate = useRolePermission("create");
  const text = (value) => typeof value === "string" ? value : t(value.key, {
    ns: value.ns,
    defaultValue: value.defaultValue ?? value.key
  });
  const roles = [...((_a = request.data) == null ? void 0 : _a.data) ?? []].sort((a, b) => Number(Boolean(b.unrestricted)) - Number(Boolean(a.unrestricted)) || text(a.title ?? a.key).localeCompare(text(b.title ?? b.key), i18n.language));
  const query = search.trim().toLocaleLowerCase();
  const rows = roles.filter((role) => !query || text(role.title ?? role.key).toLocaleLowerCase().includes(query) || role.key.toLocaleLowerCase().includes(query));
  const listState = resolveListState({
    data: request.data,
    error: request.error,
    isPending: request.loading && !request.data
  }, rows.length, Boolean(query));
  const selected = ((_b = matchPath(`${base}/:key/edit`, location.pathname)) == null ? void 0 : _b.params.key) ?? void 0;
  const atList = Boolean(matchPath(base || "/", location.pathname));
  const first = roles[0];
  const canUpdate = useRolePermission("update");
  const canDelete = useRolePermission("delete");
  const [action, setAction] = (0, import_react2.useState)();
  const [editorLocked, setEditorLocked] = (0, import_react2.useState)(false);
  const context = {
    reload: request.reload,
    base,
    setEditorLocked
  };
  function rowActions(role) {
    var _a2;
    const locked = role.key === selected && editorLocked;
    return (0, import_jsx_runtime2.jsx)(RowActions, { label: t("settings.actionsFor", { name: text(role.title ?? role.key) }), actions: [
      canUpdate && (((_a2 = role.protection) == null ? void 0 : _a2.allow.includes("updateTitle")) || !role.unrestricted && (!role.protection || role.protection.allow.includes("update"))) && {
        key: "edit",
        label: t("settings.editRole"),
        disabled: locked,
        onClick: () => setAction({ kind: "edit", role })
      },
      canCreate && !role.unrestricted && {
        key: "copy",
        label: t("settings.duplicateRole"),
        onClick: () => setAction({ kind: "copy", role })
      },
      canDelete && !role.unrestricted && (!role.protection || role.protection.allow.includes("delete")) && {
        key: "delete",
        label: t("settings.deleteRole"),
        disabled: locked,
        destructive: true,
        onClick: () => setAction({ kind: "delete", role })
      }
    ] });
  }
  const current = roles.find((role) => role.key === selected);
  async function saved(result) {
    setAction(void 0);
    request.reload();
    if ((action == null ? void 0 : action.kind) === "edit" && result) {
      const path = `authorization/permissionSets/${encodeURIComponent(result.key)}`;
      announceDataChange({
        scopes: [path],
        results: { [path]: { data: result } }
      });
    } else if (result) {
      setSearch("");
      await navigate(`${base}/${encodeURIComponent(result.key)}/edit`);
    } else if ((action == null ? void 0 : action.kind) === "delete" && selected === action.role.key) {
      request.replaceData({
        data: roles.filter((role) => role.key !== selected)
      });
      await navigate(base, { replace: true });
    }
  }
  return (0, import_jsx_runtime2.jsxs)(AuthorizationPage, { tab: ROLES_TAB, description: t("settings.rolesDescription"), children: [(0, import_jsx_runtime2.jsxs)("div", { className: "grid min-w-0 rounded-lg border bg-card text-card-foreground lg:grid-cols-[16rem_minmax(0,1fr)]", children: [(0, import_jsx_runtime2.jsxs)("aside", { "aria-label": t("settings.roles"), className: "flex min-w-0 flex-col gap-2 border-b p-3 lg:border-r lg:border-b-0", children: [(0, import_jsx_runtime2.jsxs)("div", { className: "flex min-w-0 items-center gap-2", children: [(0, import_jsx_runtime2.jsx)("div", { className: "min-w-0 flex-1 lg:hidden", children: (0, import_jsx_runtime2.jsxs)(Select, { items: roles.map((role) => ({
    value: role.key,
    label: text(role.title ?? role.key)
  })), value: selected ?? null, onValueChange: (value) => {
    if (value)
      void navigate({
        pathname: `${base}/${encodeURIComponent(String(value))}/edit`
      });
  }, children: [(0, import_jsx_runtime2.jsx)(SelectTrigger, { "aria-label": t("settings.roles"), className: "w-full", children: (0, import_jsx_runtime2.jsx)(SelectValue, { placeholder: t("settings.selectRole") }) }), (0, import_jsx_runtime2.jsx)(SelectContent, { children: roles.map((role) => (0, import_jsx_runtime2.jsx)(SelectItem, { value: role.key, children: text(role.title ?? role.key) }, role.key)) })] }) }), (0, import_jsx_runtime2.jsxs)(InputGroup, { className: "hidden min-w-0 flex-1 lg:flex", children: [(0, import_jsx_runtime2.jsx)(InputGroupAddon, { children: (0, import_jsx_runtime2.jsx)(Search, {}) }), (0, import_jsx_runtime2.jsx)(InputGroupInput, { value: search, placeholder: t("settings.roleSearch"), "aria-label": t("settings.roleSearch"), onChange: (event) => setSearch(event.target.value) })] }), canCreate && (0, import_jsx_runtime2.jsx)(Button, { size: "icon-sm", "aria-label": t("settings.newRole"), title: t("settings.newRole"), onClick: () => setAction({ kind: "create" }), children: (0, import_jsx_runtime2.jsx)(Plus, {}) }), current && (0, import_jsx_runtime2.jsx)("div", { className: "lg:hidden", children: rowActions(current) })] }), (0, import_jsx_runtime2.jsxs)("div", { className: "hidden lg:block", children: [(0, import_jsx_runtime2.jsx)(ListFeedbackActions, { state: listState, onClear: () => setSearch(""), onRetry: request.reload, busy: request.loading }), (0, import_jsx_runtime2.jsx)(ListFeedback, { state: listState, children: (0, import_jsx_runtime2.jsx)("nav", { className: "flex max-h-[60svh] flex-col gap-0.5 overflow-y-auto lg:max-h-[calc(100svh-14rem)]", children: rows.map((role) => (0, import_jsx_runtime2.jsxs)("div", { className: cn("flex items-center gap-1 rounded-md pr-1 hover:bg-accent has-focus-visible:bg-accent has-aria-expanded:bg-accent", selected === role.key && "bg-accent"), children: [(0, import_jsx_runtime2.jsxs)(NavLink, { to: {
    pathname: `${base}/${encodeURIComponent(role.key)}/edit`
  }, "aria-current": selected === role.key ? "page" : void 0, className: cn("flex min-w-0 flex-1 items-center gap-2 rounded-md px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring", selected === role.key && "font-medium"), children: [(0, import_jsx_runtime2.jsxs)("span", { className: "min-w-0 flex-1", children: [(0, import_jsx_runtime2.jsx)("span", { className: "block truncate", title: text(role.title ?? role.key), children: text(role.title ?? role.key) }), (0, import_jsx_runtime2.jsx)("span", { className: "block truncate font-mono text-xs text-muted-foreground", title: role.key, children: role.key })] }), role.unrestricted ? (0, import_jsx_runtime2.jsx)(Badge, { variant: "secondary", children: t("settings.unrestrictedRole") }) : role.protection ? (0, import_jsx_runtime2.jsx)(Badge, { variant: "outline", children: t("settings.protected") }) : null] }), rowActions(role)] }, role.key)) }) })] })] }), (0, import_jsx_runtime2.jsxs)("section", { className: "min-w-0", children: [atList && first ? (0, import_jsx_runtime2.jsx)(Navigate, { replace: true, to: { pathname: `${base}/${encodeURIComponent(first.key)}/edit` } }) : null, (0, import_jsx_runtime2.jsx)(Outlet, { context })] })] }), action && (0, import_jsx_runtime2.jsx)(RoleDialog, { action, onClose: () => setAction(void 0), onSaved: saved })] });
}
export {
  RolesPage as default
};
//# sourceMappingURL=roles-SCDFZI5L.js.map
