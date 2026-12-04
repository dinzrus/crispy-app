import {
  DiscardDialog,
  RouteChildPage,
  SkillWorkbench,
  useSkillsListPath
} from "./chunk-ETBX2UE6.js";
import "./chunk-XUOW4OFC.js";
import "./chunk-BF5JWTBU.js";
import "./chunk-MUB5NSZ7.js";
import "./chunk-SP3ZXCGV.js";
import "./chunk-YGNYN3QR.js";
import "./chunk-RKD6BEXO.js";
import "./chunk-6FXOOV6Y.js";
import "./chunk-IAXVXTJK.js";
import "./chunk-GCV4F7TI.js";
import "./chunk-OYFAT4QU.js";
import {
  SKILL_MD,
  checkDraft,
  filesInput,
  frontMatterProblemsOf,
  skillTemplate,
  useWorkbench
} from "./chunk-46F6PG6U.js";
import "./chunk-RYZTKBYF.js";
import {
  PageContainer,
  PageHeader
} from "./chunk-D4F6KA43.js";
import "./chunk-2EWUZALA.js";
import {
  Spinner
} from "./chunk-TEGNEDFC.js";
import {
  useAgentsApi
} from "./chunk-OXKW4RZU.js";
import "./chunk-VT6DK67T.js";
import "./chunk-Y447CCHF.js";
import "./chunk-7HUN26NV.js";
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
import "./chunk-67DOL4GA.js";
import {
  Button
} from "./chunk-42UAENNV.js";
import {
  useNotify
} from "./chunk-U2WZXX4Z.js";
import {
  agentsKeys
} from "./chunk-3H2N5UFO.js";
import "./chunk-5CJSOY3M.js";
import "./chunk-PYLN743F.js";
import "./chunk-EK4WHJ3E.js";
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
  useMutation,
  usePageBreadcrumb,
  useQueryClient
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  useNavigate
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

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/skills/new.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
function NewSkillPage() {
  return (0, import_jsx_runtime.jsx)(RouteChildPage, { children: (0, import_jsx_runtime.jsx)(NewSkill, {}) });
}
function NewSkill() {
  const { t } = useTranslation();
  const api = useAgentsApi();
  const notify = useNotify();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const state = useWorkbench({
    content: skillTemplate({
      description: t("skills.template.description"),
      title: t("skills.template.title"),
      whenToUse: t("skills.template.whenToUse"),
      whenToUseHint: t("skills.template.whenToUseHint"),
      steps: t("skills.template.steps"),
      stepsHint: t("skills.template.stepsHint"),
      examples: t("skills.template.examples"),
      examplesHint: t("skills.template.examplesHint")
    }),
    files: [],
    folders: []
  });
  const [refused, setRefused] = (0, import_react.useState)(null);
  const [leaving, setLeaving] = (0, import_react.useState)(false);
  const listPath = useSkillsListPath();
  const leave = () => void navigate(listPath);
  const check = checkDraft(state.draft, state.uploading);
  const serverProblems = refused && refused.content === state.draft.content ? refused.problems : [];
  const create = useMutation({
    mutationFn: () => api.createSkill({
      content: state.draft.content,
      files: filesInput(state.draft)
    }),
    onSuccess: (skill) => {
      notify.success(t("skills.created", { name: skill.name }));
      void queryClient.invalidateQueries({ queryKey: agentsKeys.skills });
      void navigate(`${listPath}/${encodeURIComponent(skill.id)}`, {
        replace: true
      });
    },
    onError: (error) => {
      const problems = frontMatterProblemsOf(error);
      if (problems.length > 0) {
        setRefused({ content: state.draft.content, problems });
        state.setSelected(SKILL_MD);
        return;
      }
      notify.error(error);
    }
  });
  usePageBreadcrumb([
    { label: t("skills.title"), to: listPath },
    { label: t("skills.newTitle") }
  ]);
  return (0, import_jsx_runtime.jsxs)(PageContainer, { children: [(0, import_jsx_runtime.jsx)(PageHeader, { title: t("skills.newTitle"), description: t("skills.newDescription"), actions: (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [(0, import_jsx_runtime.jsx)(Button, { variant: "outline", disabled: create.isPending, onClick: () => state.dirty ? setLeaving(true) : leave(), children: t("actions.cancel") }), (0, import_jsx_runtime.jsxs)(Button, { disabled: check.blocked || serverProblems.length > 0 || create.isPending, onClick: () => create.mutate(), children: [create.isPending ? (0, import_jsx_runtime.jsx)(Spinner, { "data-icon": "inline-start" }) : null, create.isPending ? t("common.creating") : t("common.create")] })] }) }), (0, import_jsx_runtime.jsx)(SkillWorkbench, { state, editable: true, saved: null, serverProblems }), (0, import_jsx_runtime.jsx)(DiscardDialog, { open: leaving, onKeep: () => setLeaving(false), onDiscard: leave })] });
}
export {
  NewSkillPage as default
};
//# sourceMappingURL=new-KQS4FTHI.js.map
