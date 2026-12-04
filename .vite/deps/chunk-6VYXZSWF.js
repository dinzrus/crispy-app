import {
  frontMatterProblemsOf
} from "./chunk-46F6PG6U.js";
import {
  SKILL_UPLOAD_MAX_BYTES,
  formatBytes
} from "./chunk-RYZTKBYF.js";
import {
  Spinner
} from "./chunk-TEGNEDFC.js";
import {
  useAgentsApi
} from "./chunk-OXKW4RZU.js";
import {
  Button
} from "./chunk-42UAENNV.js";
import {
  useNotify
} from "./chunk-U2WZXX4Z.js";
import {
  agentsKeys
} from "./chunk-3H2N5UFO.js";
import {
  FileArchive
} from "./chunk-LTCDQ2QN.js";
import {
  useMutation,
  useQueryClient
} from "./chunk-6C2YBHAY.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/skills/import-button.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
function ImportSkillButton({ skill, onImported, variant = "outline" }) {
  const { t } = useTranslation();
  const api = useAgentsApi();
  const notify = useNotify();
  const queryClient = useQueryClient();
  const inputRef = (0, import_react.useRef)(null);
  const run = useMutation({
    mutationFn: async (file) => {
      if (file.size > SKILL_UPLOAD_MAX_BYTES)
        throw new Error(t("skills.uploadTooLarge", {
          name: file.name,
          max: formatBytes(SKILL_UPLOAD_MAX_BYTES)
        }));
      const stored = await api.uploadSkillFile(file);
      return api.importSkill({
        archive: stored.id,
        ...skill ? { skillId: skill.id, expectedRevision: skill.version } : {}
      });
    },
    onSuccess: (imported) => {
      notify.success(skill ? t("skills.saved", { version: imported.version }) : t("skills.imported", { name: imported.name }));
      queryClient.setQueryData(agentsKeys.skill(imported.id), imported);
      void queryClient.invalidateQueries({ queryKey: agentsKeys.skills });
      void queryClient.invalidateQueries({
        queryKey: agentsKeys.skillVersions(imported.id)
      });
      onImported(imported);
    },
    onError: (error) => {
      const [problem] = frontMatterProblemsOf(error);
      if (problem)
        notify.error(null, t("skills.importInvalid", {
          problem: t(`skills.frontMatter.reasons.${problem.reason}`, {
            field: problem.field,
            ...problem.max === void 0 ? {} : { max: problem.max }
          })
        }));
      else
        notify.error(error);
    }
  });
  return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [(0, import_jsx_runtime.jsxs)(Button, { variant, disabled: run.isPending, onClick: () => {
    var _a;
    return (_a = inputRef.current) == null ? void 0 : _a.click();
  }, children: [run.isPending ? (0, import_jsx_runtime.jsx)(Spinner, { "data-icon": "inline-start" }) : (0, import_jsx_runtime.jsx)(FileArchive, { "data-icon": "inline-start" }), skill ? t("skills.importVersion") : t("skills.import")] }), (0, import_jsx_runtime.jsx)("input", { ref: inputRef, type: "file", accept: ".zip,application/zip", hidden: true, "data-testid": "skill-import", onChange: (event) => {
    var _a;
    const file = (_a = event.target.files) == null ? void 0 : _a[0];
    event.target.value = "";
    if (file)
      run.mutate(file);
  } })] });
}

export {
  ImportSkillButton
};
//# sourceMappingURL=chunk-6VYXZSWF.js.map
