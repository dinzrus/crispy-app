import {
  ImportSkillButton
} from "./chunk-6VYXZSWF.js";
import "./chunk-46F6PG6U.js";
import "./chunk-RYZTKBYF.js";
import {
  AgEmpty,
  AgListSkeleton,
  AgLoadError
} from "./chunk-Z2ND5UWY.js";
import "./chunk-PFT2F2AY.js";
import {
  PageContainer,
  PageHeader
} from "./chunk-D4F6KA43.js";
import "./chunk-2EWUZALA.js";
import {
  useSetting
} from "./chunk-SMFWLY2W.js";
import "./chunk-TEGNEDFC.js";
import {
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
import "./chunk-3NAL7OK5.js";
import {
  useAgentsApi
} from "./chunk-OXKW4RZU.js";
import "./chunk-5Q3KG4YV.js";
import "./chunk-GEU5ZPXO.js";
import "./chunk-ZG3RMIH5.js";
import "./chunk-XTU7SWA5.js";
import "./chunk-XW36FZX7.js";
import "./chunk-AASDBMAI.js";
import "./chunk-3EGH5Q6J.js";
import "./chunk-FDUMYB4X.js";
import "./chunk-YKAMWMJJ.js";
import "./chunk-YID3WGYT.js";
import {
  Button
} from "./chunk-42UAENNV.js";
import "./chunk-U2WZXX4Z.js";
import {
  agentsKeys
} from "./chunk-3H2N5UFO.js";
import "./chunk-CVDRQ7NQ.js";
import "./chunk-TZX5Q67L.js";
import "./chunk-EYDVHQZ3.js";
import "./chunk-W6Y7MVLX.js";
import "./chunk-2QL3ZOJ5.js";
import "./chunk-QSZXY45J.js";
import "./chunk-A24SJTFL.js";
import "./chunk-TTCQWARG.js";
import "./chunk-5KZEB4BS.js";
import "./chunk-MVBGH4SV.js";
import "./chunk-BHHZZKQF.js";
import "./chunk-2P42ZE4E.js";
import "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import "./chunk-XUQURBZE.js";
import "./chunk-KBOLBU3X.js";
import {
  Plus,
  Puzzle
} from "./chunk-LTCDQ2QN.js";
import {
  useQuery
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  Link,
  Outlet,
  useNavigate
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import "./chunk-Y2MOJ5G5.js";
import "./chunk-PGNBNOZM.js";
import "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import "./chunk-MN5O5DO6.js";
import "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/skills/index.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function SkillsPage() {
  const { t } = useTranslation();
  const api = useAgentsApi();
  const navigate = useNavigate();
  const format = useFormatters();
  const canManage = useSetting("agents.skills", "manage");
  const skills = useQuery({
    queryKey: agentsKeys.skills,
    queryFn: () => api.skills()
  });
  const newButton = () => canManage ? (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [(0, import_jsx_runtime.jsx)(ImportSkillButton, { onImported: (skill) => void navigate(encodeURIComponent(skill.id)) }), (0, import_jsx_runtime.jsxs)(Button, { nativeButton: false, render: (0, import_jsx_runtime.jsx)(Link, { to: "new" }), children: [(0, import_jsx_runtime.jsx)(Plus, { "data-icon": "inline-start" }), t("skills.new")] })] }) : null;
  let content;
  if (skills.isError && !skills.data)
    content = (0, import_jsx_runtime.jsx)(AgLoadError, { title: t("skills.loadFailed"), error: skills.error, onRetry: () => void skills.refetch() });
  else if (!skills.data)
    content = (0, import_jsx_runtime.jsx)(AgListSkeleton, { rows: 2 });
  else if (skills.data.length === 0)
    content = (0, import_jsx_runtime.jsx)(AgEmpty, { icon: (0, import_jsx_runtime.jsx)(Puzzle, {}), title: t("skills.emptyTitle"), description: canManage ? t("skills.emptyDescription") : t("skills.emptyReadOnly"), action: newButton() });
  else
    content = (0, import_jsx_runtime.jsx)("div", { className: "rounded-lg border", children: (0, import_jsx_runtime.jsxs)(Table, { children: [(0, import_jsx_runtime.jsx)(TableHeader, { children: (0, import_jsx_runtime.jsxs)(TableRow, { children: [(0, import_jsx_runtime.jsx)(TableHead, { children: t("skills.columns.name") }), (0, import_jsx_runtime.jsx)(TableHead, { children: t("skills.columns.description") }), (0, import_jsx_runtime.jsx)(TableHead, { className: "text-right", children: t("skills.columns.files") }), (0, import_jsx_runtime.jsx)(TableHead, { className: "text-right", children: t("skills.columns.version") }), (0, import_jsx_runtime.jsx)(TableHead, { children: t("skills.columns.updated") })] }) }), (0, import_jsx_runtime.jsx)(TableBody, { children: skills.data.map((skill) => (0, import_jsx_runtime.jsxs)(TableRow, { "data-testid": `skill-${skill.id}`, className: "cursor-pointer", onClick: () => void navigate(encodeURIComponent(skill.id)), children: [(0, import_jsx_runtime.jsx)(TableCell, { children: (0, import_jsx_runtime.jsx)("div", { className: "flex min-w-0 flex-col items-start gap-1", children: (0, import_jsx_runtime.jsx)(Link, { to: encodeURIComponent(skill.id), onClick: (event) => event.stopPropagation(), className: "block max-w-full truncate font-mono font-medium hover:underline", children: skill.name }) }) }), (0, import_jsx_runtime.jsxs)(TableCell, { className: "max-w-md", children: [(0, import_jsx_runtime.jsx)("span", { className: "line-clamp-2 whitespace-normal text-muted-foreground", title: skill.description, children: skill.description || "—" }), skill.compatibility ? (0, import_jsx_runtime.jsx)("span", { className: "mt-1 block truncate text-xs text-muted-foreground", title: skill.compatibility, children: t("skills.compatibility", {
      value: skill.compatibility
    }) }) : null] }), (0, import_jsx_runtime.jsx)(TableCell, { className: "text-right tabular-nums", children: skill.fileCount }), (0, import_jsx_runtime.jsxs)(TableCell, { className: "text-right font-mono text-xs", children: ["v", skill.version] }), (0, import_jsx_runtime.jsx)(TableCell, { className: "text-muted-foreground", children: format.relative(skill.updatedAt) })] }, skill.id)) })] }) });
  return (0, import_jsx_runtime.jsxs)(PageContainer, { children: [(0, import_jsx_runtime.jsx)(PageHeader, { title: t("skills.title"), description: t("skills.description"), actions: skills.data && skills.data.length > 0 ? newButton() : null }), content, (0, import_jsx_runtime.jsx)(Outlet, {})] });
}
export {
  SkillsPage as default
};
//# sourceMappingURL=skills-ZG64JUAR.js.map
