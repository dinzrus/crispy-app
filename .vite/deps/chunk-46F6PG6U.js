import {
  SKILL_CONTENT_MAX_BYTES,
  SKILL_FILE_MAX_BYTES,
  SKILL_FOLDERS,
  SKILL_MAX_BYTES,
  SKILL_MAX_FILES,
  composeSkillMarkdown,
  isSkillScript,
  parseSkillMarkdown,
  skillFilePathProblem
} from "./chunk-RYZTKBYF.js";
import {
  ApiClientError
} from "./chunk-6C2YBHAY.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/skills/workbench/model.js
var SKILL_MD = "SKILL.md";
function draftOf(skill) {
  return {
    content: skill.content,
    files: skill.files.map((file, index) => file.content === null ? {
      key: index,
      path: file.path,
      executable: file.executable,
      kind: "binary",
      hash: file.hash,
      size: file.size,
      savedPath: file.path,
      blob: null
    } : {
      key: index,
      path: file.path,
      executable: file.executable,
      kind: "text",
      content: file.content
    }),
    folders: []
  };
}
function filesInput(draft) {
  return draft.files.map((file) => ({
    path: file.path,
    ...file.kind === "text" ? { content: file.content } : { hash: file.hash },
    ...file.executable ? { executable: true } : {}
  }));
}
var isScript = (file) => isSkillScript(file);
var isMarkdown = (path) => /\.(md|markdown)$/iu.test(path);
var parentOf = (path) => path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "";
var nameOf = (path) => path.slice(path.lastIndexOf("/") + 1);
var join = (folder, name) => folder ? `${folder}/${name}` : name;
var under = (path, folder) => path.startsWith(`${folder}/`);
function foldersOf(draft) {
  const all = /* @__PURE__ */ new Set();
  for (const path of [
    ...draft.folders.map((folder) => `${folder}/`),
    ...draft.files.map((file) => file.path)
  ]) {
    let folder = parentOf(path);
    while (folder) {
      all.add(folder);
      folder = parentOf(folder);
    }
  }
  return [...all].sort((a, b) => a.localeCompare(b));
}
function parentOptions(draft) {
  return [
    "",
    ...[.../* @__PURE__ */ new Set([...foldersOf(draft), ...SKILL_FOLDERS])].sort((a, b) => a.localeCompare(b))
  ];
}
function treeOf(draft) {
  const folders = foldersOf(draft);
  const build = (parent) => [
    ...folders.filter((folder) => parentOf(folder) === parent).map((folder) => ({
      kind: "folder",
      name: nameOf(folder),
      path: folder,
      children: build(folder),
      file: null
    })),
    ...draft.files.filter((file) => parentOf(file.path) === parent).sort((a, b) => a.path.localeCompare(b.path)).map((file) => ({
      kind: "file",
      name: nameOf(file.path),
      path: file.path,
      children: [],
      file
    }))
  ];
  return build("");
}
function entryProblem(draft, folder, name, kind, self = null) {
  const value = name.trim();
  if (!value)
    return "required";
  if (value.includes("/") || value === "." || value === "..")
    return "invalid";
  const path = join(folder, value);
  if (path === self)
    return null;
  if (path === SKILL_MD)
    return "reserved";
  const taken = draft.files.some((file) => file.path === path && file.path !== self) || foldersOf(draft).some((other) => other === path && other !== self);
  if (taken)
    return "taken";
  const others = draft.files.map((file) => file.path).filter((other) => other !== self && !(self !== null && under(other, self)));
  const problem = kind === "file" ? skillFilePathProblem(path, others) : skillFilePathProblem(join(path, "x"), others);
  if (problem === "duplicate" || problem === "conflict")
    return "taken";
  if (problem)
    return "invalid";
  return null;
}
function renameEntry(draft, from, to) {
  const move = (path) => path === from ? to : under(path, from) ? to + path.slice(from.length) : path;
  return {
    ...draft,
    files: draft.files.map((file) => ({ ...file, path: move(file.path) })),
    folders: draft.folders.map(move)
  };
}
function removeEntry(draft, path) {
  return {
    ...draft,
    files: draft.files.filter((file) => file.path !== path && !under(file.path, path)),
    folders: draft.folders.filter((folder) => folder !== path && !under(folder, path))
  };
}
function addFolder(draft, path) {
  return { ...draft, folders: [...draft.folders, path] };
}
function freeName(draft, folder, name) {
  const dot = name.lastIndexOf(".");
  const stem = dot > 0 ? name.slice(0, dot) : name;
  const extension = dot > 0 ? name.slice(dot) : "";
  for (let n = 1; ; n += 1) {
    const candidate = n === 1 ? name : `${stem} (${n})${extension}`;
    if (entryProblem(draft, folder, candidate, "file") !== "taken")
      return candidate;
  }
}
function skillTemplate(text) {
  return composeSkillMarkdown({ name: "new-skill", description: text.description }, [
    `# ${text.title}`,
    "",
    `## ${text.whenToUse}`,
    "",
    text.whenToUseHint,
    "",
    `## ${text.steps}`,
    "",
    text.stepsHint,
    "",
    `## ${text.examples}`,
    "",
    text.examplesHint,
    ""
  ].join("\n"));
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/skills/workbench/state.js
var import_react = __toESM(require_react(), 1);
var bytes = (text) => new TextEncoder().encode(text).length;
var sizeOf = (file) => file.kind === "text" ? bytes(file.content) : file.size;
function useWorkbench(initial) {
  const [start] = (0, import_react.useState)(initial);
  const [draft, setDraft] = (0, import_react.useState)(initial);
  const [selected, setSelected] = (0, import_react.useState)(SKILL_MD);
  const [uploading, setUploading] = (0, import_react.useState)(0);
  return {
    draft,
    setDraft,
    selected,
    setSelected,
    uploading,
    setUploading,
    dirty: draft !== start
  };
}
function checkDraft(draft, uploading) {
  const { problems } = parseSkillMarkdown(draft.content);
  const contentTooLarge = bytes(draft.content) > SKILL_CONTENT_MAX_BYTES;
  const total = draft.files.reduce((sum, file) => sum + sizeOf(file), bytes(draft.content));
  const filesTooLarge = draft.files.filter((file) => sizeOf(file) > SKILL_FILE_MAX_BYTES).map((file) => file.path);
  const tooLarge = total > SKILL_MAX_BYTES;
  const tooMany = draft.files.length > SKILL_MAX_FILES;
  return {
    problems,
    contentTooLarge,
    tooLarge,
    tooMany,
    filesTooLarge,
    total,
    blocked: problems.length > 0 || contentTooLarge || tooLarge || tooMany || filesTooLarge.length > 0 || uploading > 0
  };
}
function frontMatterProblemsOf(error) {
  var _a, _b, _c;
  if (!(error instanceof ApiClientError))
    return [];
  const problems = (_c = (_b = (_a = error.payload) == null ? void 0 : _a.error) == null ? void 0 : _b.metadata) == null ? void 0 : _c.problems;
  return Array.isArray(problems) ? problems.filter((item) => typeof item === "object" && item !== null && typeof item.field === "string" && typeof item.reason === "string") : [];
}

export {
  SKILL_MD,
  draftOf,
  filesInput,
  isScript,
  isMarkdown,
  parentOf,
  nameOf,
  join,
  parentOptions,
  treeOf,
  entryProblem,
  renameEntry,
  removeEntry,
  addFolder,
  freeName,
  skillTemplate,
  useWorkbench,
  checkDraft,
  frontMatterProblemsOf
};
//# sourceMappingURL=chunk-46F6PG6U.js.map
