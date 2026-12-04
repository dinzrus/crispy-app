import {
  Markdown,
  MermaidDiagram,
  mermaidSource,
  remarkGfm
} from "./chunk-XUOW4OFC.js";
import {
  Textarea
} from "./chunk-BF5JWTBU.js";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "./chunk-MUB5NSZ7.js";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from "./chunk-SP3ZXCGV.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "./chunk-YGNYN3QR.js";
import {
  Switch
} from "./chunk-RKD6BEXO.js";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "./chunk-6FXOOV6Y.js";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "./chunk-IAXVXTJK.js";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Label
} from "./chunk-GCV4F7TI.js";
import {
  Badge,
  Input
} from "./chunk-OYFAT4QU.js";
import {
  SKILL_MD,
  addFolder,
  checkDraft,
  entryProblem,
  freeName,
  isMarkdown,
  isScript,
  join,
  nameOf,
  parentOf,
  parentOptions,
  removeEntry,
  renameEntry,
  treeOf
} from "./chunk-46F6PG6U.js";
import {
  SKILL_CONTENT_MAX_BYTES,
  SKILL_FILE_MAX_BYTES,
  SKILL_FOLDERS,
  SKILL_MAX_BYTES,
  SKILL_MAX_FILES,
  formatBytes,
  parseSkillMarkdown
} from "./chunk-RYZTKBYF.js";
import {
  Alert,
  AlertDescription,
  AlertTitle
} from "./chunk-2EWUZALA.js";
import {
  useAgentsApi
} from "./chunk-OXKW4RZU.js";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from "./chunk-67DOL4GA.js";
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
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  ChevronRight,
  CircleAlert,
  Download,
  Ellipsis,
  File,
  FilePlus,
  FileText,
  Folder,
  FolderOpen,
  FolderPlus,
  RefreshCw,
  Terminal,
  Upload
} from "./chunk-LTCDQ2QN.js";
import {
  useQuery
} from "./chunk-6C2YBHAY.js";
import {
  RouteChildPageHostContext
} from "./chunk-3EKKUFLM.js";
import {
  useResolvedPath
} from "./chunk-62XVRVAV.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/route-child-page.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
function RouteChildPage(props) {
  const host = (0, import_react.useContext)(RouteChildPageHostContext);
  if (host)
    return (0, import_jsx_runtime.jsx)(HostedRouteChildPage, { host, ...props });
  return (0, import_jsx_runtime.jsx)(RouteChildPageLayer, { ...props });
}
function HostedRouteChildPage({ host, children, className }) {
  (0, import_react.useLayoutEffect)(() => {
    host.configure({ className });
    return () => host.configure({});
  }, [host, className]);
  return (0, import_jsx_runtime.jsx)(RouteChildPageHostContext.Provider, { value: null, children });
}
function RouteChildPageLayer({ children, className }) {
  const layerRef = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    var _a;
    const covered = [];
    for (let sibling = ((_a = layerRef.current) == null ? void 0 : _a.previousElementSibling) ?? null; sibling; sibling = sibling.previousElementSibling) {
      if (sibling.hasAttribute("inert"))
        continue;
      sibling.setAttribute("inert", "");
      covered.push(sibling);
    }
    return () => {
      for (const sibling of covered)
        sibling.removeAttribute("inert");
    };
  });
  return (0, import_jsx_runtime.jsx)("div", { className: cn("absolute inset-0 z-20 overflow-hidden overflow-y-auto bg-background", className), ref: layerRef, children });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/skills/paths.js
function useSkillsListPath() {
  return useResolvedPath("..", { relative: "path" }).pathname;
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/skills/workbench/discard-dialog.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function DiscardDialog({ open, onKeep, onDiscard }) {
  const { t } = useTranslation();
  return (0, import_jsx_runtime2.jsx)(AlertDialog, { open, onOpenChange: (next) => next ? void 0 : onKeep(), children: (0, import_jsx_runtime2.jsxs)(AlertDialogContent, { children: [(0, import_jsx_runtime2.jsxs)(AlertDialogHeader, { children: [(0, import_jsx_runtime2.jsx)(AlertDialogTitle, { children: t("unsavedChanges.title") }), (0, import_jsx_runtime2.jsx)(AlertDialogDescription, { children: t("unsavedChanges.description") })] }), (0, import_jsx_runtime2.jsxs)(AlertDialogFooter, { children: [(0, import_jsx_runtime2.jsx)(AlertDialogCancel, { children: t("unsavedChanges.keepEditing") }), (0, import_jsx_runtime2.jsx)(AlertDialogAction, { variant: "destructive", onClick: onDiscard, children: t("unsavedChanges.discard") })] })] }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/lib/download.js
function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
function baseName(path) {
  return path.split("/").pop() || path;
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/skills/workbench/skill-workbench.js
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
var import_react6 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/skills/workbench/entry-dialog.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);
var ROOT = "__root__";
function EntryDialog({ request, draft, onClose, onSubmit }) {
  const { t } = useTranslation();
  const renaming = request.kind === "rename" ? request.node : null;
  const entryKind = request.kind === "newFolder" || (renaming == null ? void 0 : renaming.kind) === "folder" ? "folder" : "file";
  const [folder, setFolder] = (0, import_react2.useState)(() => request.kind === "rename" ? parentOf(request.node.path) : request.folder);
  const [name, setName] = (0, import_react2.useState)(() => request.kind === "rename" ? nameOf(request.node.path) : "");
  const [submitted, setSubmitted] = (0, import_react2.useState)(false);
  const problem = entryProblem(draft, folder, name, entryKind, (renaming == null ? void 0 : renaming.path) ?? null);
  const title = renaming ? t("skills.entry.renameTitle", { name: renaming.name }) : entryKind === "folder" ? t("skills.tree.newFolder") : t("skills.tree.newFile");
  const options = parentOptions(draft);
  const label = (value) => value ? `${value}/` : t("skills.entry.root");
  const submit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (problem)
      return;
    onSubmit(join(folder, name.trim()));
  };
  return (0, import_jsx_runtime3.jsx)(Dialog, { open: true, onOpenChange: (open) => open ? void 0 : onClose(), children: (0, import_jsx_runtime3.jsxs)(DialogContent, { className: "sm:max-w-md", children: [(0, import_jsx_runtime3.jsxs)(DialogHeader, { children: [(0, import_jsx_runtime3.jsx)(DialogTitle, { children: title }), (0, import_jsx_runtime3.jsx)(DialogDescription, { children: entryKind === "folder" && !renaming ? t("skills.entry.folderHint") : t("skills.entry.description") })] }), (0, import_jsx_runtime3.jsx)("form", { id: "ag-skill-entry", onSubmit: submit, noValidate: true, children: (0, import_jsx_runtime3.jsxs)(FieldGroup, { children: [renaming ? null : (0, import_jsx_runtime3.jsxs)(Field, { children: [(0, import_jsx_runtime3.jsx)(FieldLabel, { htmlFor: "ag-skill-entry-folder", children: t("skills.entry.location") }), (0, import_jsx_runtime3.jsxs)(Select, { items: options.map((value) => ({
    value: value || ROOT,
    label: label(value)
  })), value: folder || ROOT, onValueChange: (next) => setFolder(!next || next === ROOT ? "" : next), children: [(0, import_jsx_runtime3.jsx)(SelectTrigger, { id: "ag-skill-entry-folder", className: "w-full", children: (0, import_jsx_runtime3.jsx)(SelectValue, {}) }), (0, import_jsx_runtime3.jsx)(SelectContent, { className: "w-auto max-w-[min(var(--container-sm),var(--available-width))] min-w-(--anchor-width) [&_[data-slot=select-item]>:first-child]:whitespace-normal", children: options.map((value) => (0, import_jsx_runtime3.jsx)(SelectItem, { value: value || ROOT, children: (0, import_jsx_runtime3.jsx)("span", { className: "font-mono", children: label(value) }) }, value || ROOT)) })] }), SKILL_FOLDERS.includes(folder) ? (0, import_jsx_runtime3.jsx)(FieldDescription, { children: t(`skills.entry.conventional.${folder}`) }) : null] }), (0, import_jsx_runtime3.jsxs)(Field, { "data-invalid": submitted && problem ? true : void 0, children: [(0, import_jsx_runtime3.jsx)(FieldLabel, { htmlFor: "ag-skill-entry-name", children: t("skills.entry.name") }), (0, import_jsx_runtime3.jsx)(Input, { id: "ag-skill-entry-name", value: name, autoFocus: true, maxLength: 255, className: "font-mono", placeholder: entryKind === "folder" ? "examples" : folder === "scripts" ? "run.sh" : "guide.md", "aria-invalid": submitted && problem ? true : void 0, onChange: (event) => setName(event.target.value) }), submitted && problem ? (0, import_jsx_runtime3.jsx)(FieldError, { children: t(`skills.entry.problems.${problem}`) }) : null] })] }) }), (0, import_jsx_runtime3.jsxs)(DialogFooter, { children: [(0, import_jsx_runtime3.jsx)(Button, { type: "button", variant: "outline", onClick: onClose, children: t("actions.cancel") }), (0, import_jsx_runtime3.jsx)(Button, { type: "submit", form: "ag-skill-entry", children: renaming ? t("skills.tree.rename") : t("common.create") })] })] }) });
}
function DeleteEntryDialog({ node, onClose, onConfirm }) {
  const { t } = useTranslation();
  return (0, import_jsx_runtime3.jsx)(AlertDialog, { open: node !== null, onOpenChange: (open) => open ? void 0 : onClose(), children: (0, import_jsx_runtime3.jsxs)(AlertDialogContent, { children: [(0, import_jsx_runtime3.jsxs)(AlertDialogHeader, { children: [(0, import_jsx_runtime3.jsx)(AlertDialogTitle, { children: (node == null ? void 0 : node.kind) === "folder" ? t("skills.entry.deleteFolderTitle", { name: node.path }) : t("skills.entry.deleteFileTitle", { name: (node == null ? void 0 : node.path) ?? "" }) }), (0, import_jsx_runtime3.jsx)(AlertDialogDescription, { children: t("skills.entry.deleteDescription") })] }), (0, import_jsx_runtime3.jsxs)(AlertDialogFooter, { children: [(0, import_jsx_runtime3.jsx)(AlertDialogCancel, { children: t("actions.cancel") }), (0, import_jsx_runtime3.jsx)(AlertDialogAction, { variant: "destructive", onClick: () => {
    if (node)
      onConfirm(node);
  }, children: t("actions.delete") })] })] }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/skills/workbench/file-pane.js
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
var import_react4 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/components/ag-markdown.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
var components = {
  a: ({ node: _node, ...props }) => (0, import_jsx_runtime4.jsx)("a", { target: "_blank", rel: "noreferrer", className: "font-medium text-primary underline underline-offset-4", ...props }),
  p: ({ node: _node, ...props }) => (0, import_jsx_runtime4.jsx)("p", { className: "leading-6 not-first:mt-2", ...props }),
  ul: ({ node: _node, ...props }) => (0, import_jsx_runtime4.jsx)("ul", { className: "my-2 ml-5 list-disc space-y-1", ...props }),
  ol: ({ node: _node, ...props }) => (0, import_jsx_runtime4.jsx)("ol", { className: "my-2 ml-5 list-decimal space-y-1", ...props }),
  code: ({ node: _node, className, ...props }) => (0, import_jsx_runtime4.jsx)("code", { className: cn("rounded bg-muted px-1 py-0.5 font-mono text-xs", className), ...props }),
  pre: ({ node, ...props }) => {
    const block = (0, import_jsx_runtime4.jsx)("pre", { className: "my-2 overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs [&>code]:bg-transparent [&>code]:p-0", ...props });
    const source = mermaidSource(node);
    return source === void 0 ? block : (0, import_jsx_runtime4.jsx)(MermaidDiagram, { source, fallback: block, className: "my-2 overflow-x-auto [&_svg]:mx-auto" });
  },
  h1: ({ node: _node, ...props }) => (0, import_jsx_runtime4.jsx)("h1", { className: "mt-3 mb-1 text-base font-semibold first:mt-0", ...props }),
  h2: ({ node: _node, ...props }) => (0, import_jsx_runtime4.jsx)("h2", { className: "mt-3 mb-1 text-sm font-semibold first:mt-0", ...props }),
  h3: ({ node: _node, ...props }) => (0, import_jsx_runtime4.jsx)("h3", { className: "mt-3 mb-1 text-sm font-semibold first:mt-0", ...props }),
  table: ({ node: _node, ...props }) => (0, import_jsx_runtime4.jsx)("div", { className: "my-2 w-full overflow-x-auto", children: (0, import_jsx_runtime4.jsx)("table", { className: "w-full text-sm", ...props }) }),
  th: ({ node: _node, ...props }) => (0, import_jsx_runtime4.jsx)("th", { className: "border px-2 py-1 text-left font-medium", ...props }),
  td: ({ node: _node, ...props }) => (0, import_jsx_runtime4.jsx)("td", { className: "border px-2 py-1", ...props })
};
function AgMarkdown({ content, className }) {
  return (0, import_jsx_runtime4.jsx)("div", { className: cn("min-w-0 text-sm wrap-anywhere", className), children: (0, import_jsx_runtime4.jsx)(Markdown, { remarkPlugins: [remarkGfm], components, children: content }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/skills/workbench/use-element-width.js
var import_react3 = __toESM(require_react(), 1);
function useElementWidth() {
  const [width, setWidth] = (0, import_react3.useState)(0);
  const ref = (0, import_react3.useCallback)((element) => {
    if (!element || typeof ResizeObserver === "undefined")
      return;
    setWidth(element.getBoundingClientRect().width);
    const observer = new ResizeObserver(([entry]) => {
      if (entry)
        setWidth(entry.contentRect.width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, width];
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/skills/workbench/file-pane.js
function Preview({ markdown }) {
  const { t } = useTranslation();
  return markdown.trim() ? (0, import_jsx_runtime5.jsx)(AgMarkdown, { content: markdown }) : (0, import_jsx_runtime5.jsx)("p", { className: "text-sm text-muted-foreground", children: t("skills.editor.nothingToPreview") });
}
function SplitEditor({ id, label, value, onChange, preview }) {
  const { t } = useTranslation();
  const [ref, width] = useElementWidth();
  const field = (0, import_jsx_runtime5.jsx)(Textarea, { id, value, "aria-label": label, spellCheck: false, className: "min-h-96 font-mono text-xs leading-5", onChange: (event) => onChange(event.target.value) });
  return (0, import_jsx_runtime5.jsx)("div", { ref, className: "min-w-0", children: width >= 760 ? (0, import_jsx_runtime5.jsxs)("div", { className: "grid grid-cols-2 gap-4", children: [field, (0, import_jsx_runtime5.jsx)("section", { "aria-label": t("skills.editor.preview"), className: "min-w-0 overflow-auto rounded-lg border p-4", children: (0, import_jsx_runtime5.jsx)(Preview, { markdown: preview }) })] }) : (0, import_jsx_runtime5.jsxs)(Tabs, { defaultValue: "write", children: [(0, import_jsx_runtime5.jsxs)(TabsList, { variant: "line", children: [(0, import_jsx_runtime5.jsx)(TabsTrigger, { value: "write", children: t("skills.editor.write") }), (0, import_jsx_runtime5.jsx)(TabsTrigger, { value: "preview", children: t("skills.editor.preview") })] }), (0, import_jsx_runtime5.jsx)(TabsContent, { value: "write", children: field }), (0, import_jsx_runtime5.jsx)(TabsContent, { value: "preview", children: (0, import_jsx_runtime5.jsx)("div", { className: "min-h-40 rounded-lg border p-4", children: (0, import_jsx_runtime5.jsx)(Preview, { markdown: preview }) }) })] }) });
}
function FrontMatterProblems({ problems }) {
  const { t } = useTranslation();
  if (problems.length === 0)
    return null;
  return (0, import_jsx_runtime5.jsxs)(Alert, { variant: "destructive", "data-testid": "skill-front-matter-problems", children: [(0, import_jsx_runtime5.jsx)(CircleAlert, {}), (0, import_jsx_runtime5.jsx)(AlertTitle, { children: t("skills.frontMatter.title") }), (0, import_jsx_runtime5.jsx)(AlertDescription, { children: (0, import_jsx_runtime5.jsx)("ul", { className: "list-disc pl-4", children: problems.map((item) => (0, import_jsx_runtime5.jsx)("li", { children: t(`skills.frontMatter.reasons.${item.reason}`, {
    field: item.field,
    ...item.max === void 0 ? {} : { max: item.max }
  }) }, `${item.field}:${item.reason}`)) }) })] });
}
function useFileUrl(file, saved, enabled) {
  const api = useAgentsApi();
  const remote = useQuery({
    queryKey: [
      ...agentsKeys.skill((saved == null ? void 0 : saved.id) ?? ""),
      "file",
      (saved == null ? void 0 : saved.version) ?? 0,
      file.savedPath ?? ""
    ],
    queryFn: () => api.skillFile(saved.id, saved.version, file.savedPath),
    enabled: enabled && !file.blob && saved !== null && file.savedPath !== null,
    staleTime: Infinity
  });
  const blob = file.blob ?? remote.data ?? null;
  const url = (0, import_react4.useMemo)(() => blob && enabled && typeof URL.createObjectURL === "function" ? URL.createObjectURL(blob) : null, [blob, enabled]);
  (0, import_react4.useEffect)(() => () => {
    if (url)
      URL.revokeObjectURL(url);
  }, [url]);
  return url;
}
var IMAGE = /\.(png|jpe?g|gif|webp|bmp|ico|avif)$/iu;
var PDF = /\.pdf$/iu;
function BinaryView({ file, saved, onDownload, onReplace }) {
  const { t } = useTranslation();
  const kind = IMAGE.test(file.path) ? "image" : PDF.test(file.path) ? "pdf" : null;
  const url = useFileUrl(file, saved, kind !== null);
  return (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-col gap-4", children: [(0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [(0, import_jsx_runtime5.jsx)("p", { className: "text-sm text-muted-foreground", children: t("skills.binaryFile", { size: formatBytes(file.size) }) }), (0, import_jsx_runtime5.jsx)("span", { className: "flex-1" }), onDownload ? (0, import_jsx_runtime5.jsxs)(Button, { variant: "outline", size: "sm", onClick: onDownload, children: [(0, import_jsx_runtime5.jsx)(Download, { "data-icon": "inline-start" }), t("skills.tree.download")] }) : null, onReplace ? (0, import_jsx_runtime5.jsxs)(Button, { variant: "outline", size: "sm", onClick: onReplace, children: [(0, import_jsx_runtime5.jsx)(RefreshCw, { "data-icon": "inline-start" }), t("skills.tree.replace")] }) : null] }), kind === "image" && url ? (0, import_jsx_runtime5.jsx)("div", { className: "flex justify-center rounded-lg border bg-muted/50 p-4", children: (0, import_jsx_runtime5.jsx)("img", { src: url, alt: file.path, className: "max-h-96 max-w-full object-contain" }) }) : kind === "pdf" && url ? (0, import_jsx_runtime5.jsx)("object", { data: url, type: "application/pdf", "aria-label": file.path, className: "h-[70vh] w-full rounded-lg border", children: (0, import_jsx_runtime5.jsx)("p", { className: "p-4 text-sm text-muted-foreground", children: t("skills.editor.noPreview") }) }) : kind === null ? (0, import_jsx_runtime5.jsx)("p", { className: "text-sm text-muted-foreground", children: t("skills.editor.noPreview") }) : null] });
}
function PaneHeader({ path, children }) {
  return (0, import_jsx_runtime5.jsxs)("div", { className: "flex min-h-8 flex-wrap items-center gap-2", children: [(0, import_jsx_runtime5.jsx)("h2", { className: "truncate font-mono text-sm font-medium", title: path, children: path }), children] });
}
function FilePane({ content, file, problems, editable, saved, onContentChange, onFileChange, onDownload, onReplace }) {
  const { t } = useTranslation();
  if (!file) {
    const { body, frontMatter } = parseSkillMarkdown(content);
    return (0, import_jsx_runtime5.jsxs)("div", { className: "flex min-w-0 flex-col gap-4", children: [(0, import_jsx_runtime5.jsx)(PaneHeader, { path: SKILL_MD, children: frontMatter.compatibility ? (0, import_jsx_runtime5.jsx)(Badge, { variant: "outline", className: "max-w-full truncate", children: t("skills.compatibility", {
      value: frontMatter.compatibility
    }) }) : null }), editable ? (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [(0, import_jsx_runtime5.jsx)(FrontMatterProblems, { problems }), (0, import_jsx_runtime5.jsx)(SplitEditor, { id: "ag-skill-content", label: t("skills.content"), value: content, onChange: onContentChange, preview: body }), (0, import_jsx_runtime5.jsx)("p", { className: "text-sm text-muted-foreground", children: t("skills.contentHint") })] }) : (0, import_jsx_runtime5.jsx)("div", { className: "rounded-lg border p-4", children: body.trim() ? (0, import_jsx_runtime5.jsx)(AgMarkdown, { content: body }) : (0, import_jsx_runtime5.jsx)("p", { className: "text-sm text-muted-foreground", children: t("skills.emptyContent") }) })] });
  }
  const header = (0, import_jsx_runtime5.jsxs)(PaneHeader, { path: file.path, children: [isScript(file) ? (0, import_jsx_runtime5.jsx)(Badge, { variant: "secondary", children: t("skills.scriptBadge") }) : null, (0, import_jsx_runtime5.jsx)("span", { className: "text-xs text-muted-foreground tabular-nums", children: formatBytes(file.kind === "text" ? new TextEncoder().encode(file.content).length : file.size) }), (0, import_jsx_runtime5.jsx)("span", { className: "flex-1" }), editable ? (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-2", children: [(0, import_jsx_runtime5.jsx)(Switch, { id: "ag-skill-file-executable", checked: file.executable, onCheckedChange: (checked) => onFileChange({ ...file, executable: checked }) }), (0, import_jsx_runtime5.jsx)(Label, { htmlFor: "ag-skill-file-executable", className: "font-normal", children: t("skills.executable") })] }) : null] });
  if (file.kind === "binary")
    return (0, import_jsx_runtime5.jsxs)("div", { className: "flex min-w-0 flex-col gap-4", children: [header, (0, import_jsx_runtime5.jsx)(BinaryView, { file, saved, onDownload: file.savedPath ? () => onDownload(file) : null, onReplace: editable ? () => onReplace(file) : null })] });
  const label = t("skills.fileContent", { path: file.path });
  return (0, import_jsx_runtime5.jsxs)("div", { className: "flex min-w-0 flex-col gap-4", children: [header, editable ? isMarkdown(file.path) ? (0, import_jsx_runtime5.jsx)(SplitEditor, { id: "ag-skill-file-content", label, value: file.content, preview: file.content, onChange: (next) => onFileChange({ ...file, content: next }) }) : (0, import_jsx_runtime5.jsx)(Textarea, { value: file.content, "aria-label": label, spellCheck: false, className: "min-h-96 font-mono text-xs leading-5", onChange: (event) => onFileChange({ ...file, content: event.target.value }) }) : isMarkdown(file.path) ? (0, import_jsx_runtime5.jsx)("div", { className: "rounded-lg border p-4", children: (0, import_jsx_runtime5.jsx)(Preview, { markdown: file.content }) }) : (0, import_jsx_runtime5.jsx)("pre", { className: "max-h-[70vh] overflow-auto rounded-lg border bg-muted/50 p-4 font-mono text-xs whitespace-pre-wrap", children: file.content })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/skills/workbench/file-tree.js
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
var import_react5 = __toESM(require_react(), 1);
var hasFiles = (event) => [...event.dataTransfer.types].includes("Files");
function useDropTarget(folder, actions) {
  const [over, setOver] = (0, import_react5.useState)(false);
  if (!actions)
    return { over: false, props: {} };
  return {
    over,
    props: {
      onDragOver: (event) => {
        if (!hasFiles(event))
          return;
        event.preventDefault();
        event.stopPropagation();
        setOver(true);
      },
      onDragLeave: (event) => {
        event.stopPropagation();
        setOver(false);
      },
      onDrop: (event) => {
        if (!hasFiles(event))
          return;
        event.preventDefault();
        event.stopPropagation();
        setOver(false);
        const files = [...event.dataTransfer.files];
        if (files.length > 0)
          actions.upload(folder, files);
      }
    }
  };
}
function FileTree({ draft, selected, onSelect, actions, skillProblems }) {
  const { t } = useTranslation();
  const [collapsed, setCollapsed] = (0, import_react5.useState)(() => /* @__PURE__ */ new Set());
  const root = useDropTarget("", actions);
  const toggle = (path) => setCollapsed((current) => {
    const next = new Set(current);
    if (next.has(path))
      next.delete(path);
    else
      next.add(path);
    return next;
  });
  return (0, import_jsx_runtime6.jsx)(TooltipProvider, { children: (0, import_jsx_runtime6.jsxs)("nav", { "aria-label": t("skills.tree.label"), className: cn("flex min-w-0 flex-col gap-2 rounded-lg border bg-card p-2", root.over && "bg-accent"), "data-testid": "skill-tree", ...root.props, children: [(0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center justify-between gap-2 pl-2", children: [(0, import_jsx_runtime6.jsx)("span", { className: "text-sm font-medium", children: t("skills.files") }), actions ? (0, import_jsx_runtime6.jsxs)("div", { className: "flex gap-1", children: [(0, import_jsx_runtime6.jsx)(ToolbarButton, { label: t("skills.tree.newFile"), onClick: () => actions.newFile(""), children: (0, import_jsx_runtime6.jsx)(FilePlus, {}) }), (0, import_jsx_runtime6.jsx)(ToolbarButton, { label: t("skills.tree.newFolder"), onClick: () => actions.newFolder(""), children: (0, import_jsx_runtime6.jsx)(FolderPlus, {}) }), (0, import_jsx_runtime6.jsx)(ToolbarButton, { label: t("skills.tree.upload"), onClick: () => actions.upload(""), children: (0, import_jsx_runtime6.jsx)(Upload, {}) })] }) : null] }), (0, import_jsx_runtime6.jsxs)("ul", { className: "flex flex-col", children: [(0, import_jsx_runtime6.jsx)("li", { children: (0, import_jsx_runtime6.jsx)(Row, { selected: selected === SKILL_MD, onClick: () => onSelect(SKILL_MD), icon: (0, import_jsx_runtime6.jsx)(FileText, {}), label: SKILL_MD, trailing: skillProblems ? (0, import_jsx_runtime6.jsx)(CircleAlert, { className: "size-4 text-destructive", "aria-label": t("skills.frontMatter.title") }) : null }) }), treeOf(draft).map((node) => (0, import_jsx_runtime6.jsx)(Node, { node, selected, collapsed, onToggle: toggle, onSelect, actions }, node.path))] }), actions ? (0, import_jsx_runtime6.jsx)("p", { className: "px-2 text-xs text-muted-foreground", children: t("skills.tree.dropHint") }) : null] }) });
}
function ToolbarButton({ label, onClick, children }) {
  return (0, import_jsx_runtime6.jsxs)(Tooltip, { children: [(0, import_jsx_runtime6.jsx)(TooltipTrigger, { render: (0, import_jsx_runtime6.jsx)(Button, { type: "button", variant: "ghost", size: "icon-sm", "aria-label": label, onClick }), children }), (0, import_jsx_runtime6.jsx)(TooltipContent, { children: label })] });
}
function Row({ selected, onClick, icon, label, trailing, menu, over = false, expanded, dropProps }) {
  return (0, import_jsx_runtime6.jsxs)("div", { className: cn("group/row flex items-center gap-1 rounded-md pr-1 text-sm hover:bg-accent", selected && "bg-accent font-medium", over && "bg-accent ring-1 ring-ring"), ...dropProps, children: [(0, import_jsx_runtime6.jsxs)("button", { type: "button", className: "flex min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground", "aria-current": selected ? "true" : void 0, "aria-expanded": expanded, onClick, children: [expanded === void 0 ? null : (0, import_jsx_runtime6.jsx)(ChevronRight, { className: cn("transition-transform", expanded && "rotate-90") }), icon, (0, import_jsx_runtime6.jsx)("span", { className: "truncate font-mono text-xs", title: label, children: label })] }), trailing, menu ? (0, import_jsx_runtime6.jsx)("span", { className: "opacity-0 group-focus-within/row:opacity-100 group-hover/row:opacity-100 pointer-coarse:opacity-100", children: menu }) : null] });
}
function Node({ node, selected, collapsed, onToggle, onSelect, actions }) {
  const { t } = useTranslation();
  const drop = useDropTarget(node.path, node.kind === "folder" ? actions : null);
  if (node.kind === "folder") {
    const open = !collapsed.has(node.path);
    return (0, import_jsx_runtime6.jsxs)("li", { children: [(0, import_jsx_runtime6.jsx)(Row, { selected: false, expanded: open, over: drop.over, dropProps: drop.props, onClick: () => onToggle(node.path), icon: open ? (0, import_jsx_runtime6.jsx)(FolderOpen, {}) : (0, import_jsx_runtime6.jsx)(Folder, {}), label: node.name, trailing: node.path === "scripts" ? (0, import_jsx_runtime6.jsxs)(Tooltip, { children: [(0, import_jsx_runtime6.jsx)(TooltipTrigger, { render: (0, import_jsx_runtime6.jsx)("span", { className: "flex shrink-0 px-1 text-muted-foreground/70", "aria-label": t("skills.scriptBadge"), "data-testid": "skill-scripts-folder-icon" }), children: (0, import_jsx_runtime6.jsx)(Terminal, { className: "size-3.5", "aria-hidden": "true" }) }), (0, import_jsx_runtime6.jsx)(TooltipContent, { children: t("skills.scriptBadge") })] }) : null, menu: actions ? (0, import_jsx_runtime6.jsxs)(DropdownMenu, { children: [(0, import_jsx_runtime6.jsx)(DropdownMenuTrigger, { render: (0, import_jsx_runtime6.jsx)(Button, { type: "button", variant: "ghost", size: "icon-sm", "aria-label": t("skills.tree.actionsFor", {
      name: node.path
    }) }), children: (0, import_jsx_runtime6.jsx)(Ellipsis, {}) }), (0, import_jsx_runtime6.jsxs)(DropdownMenuContent, { align: "end", className: "w-auto min-w-40", children: [(0, import_jsx_runtime6.jsxs)(DropdownMenuItem, { onClick: () => actions.newFile(node.path), children: [(0, import_jsx_runtime6.jsx)(FilePlus, {}), t("skills.tree.newFile")] }), (0, import_jsx_runtime6.jsxs)(DropdownMenuItem, { onClick: () => actions.newFolder(node.path), children: [(0, import_jsx_runtime6.jsx)(FolderPlus, {}), t("skills.tree.newFolder")] }), (0, import_jsx_runtime6.jsxs)(DropdownMenuItem, { onClick: () => actions.upload(node.path), children: [(0, import_jsx_runtime6.jsx)(Upload, {}), t("skills.tree.upload")] }), (0, import_jsx_runtime6.jsx)(DropdownMenuItem, { onClick: () => actions.rename(node), children: t("skills.tree.rename") }), (0, import_jsx_runtime6.jsx)(DropdownMenuSeparator, {}), (0, import_jsx_runtime6.jsx)(DropdownMenuItem, { variant: "destructive", onClick: () => actions.remove(node), children: t("skills.tree.delete") })] })] }) : null }), open && node.children.length > 0 ? (0, import_jsx_runtime6.jsx)("ul", { className: "ml-4 flex flex-col border-l pl-1", children: node.children.map((child) => (0, import_jsx_runtime6.jsx)(Node, { node: child, selected, collapsed, onToggle, onSelect, actions }, child.path)) }) : null] });
  }
  const file = node.file;
  return (0, import_jsx_runtime6.jsx)("li", { children: (0, import_jsx_runtime6.jsx)(Row, { selected: selected === node.path, onClick: () => onSelect(node.path), icon: file.kind === "text" ? (0, import_jsx_runtime6.jsx)(FileText, {}) : (0, import_jsx_runtime6.jsx)(File, {}), label: node.name, menu: actions ? (0, import_jsx_runtime6.jsxs)(DropdownMenu, { children: [(0, import_jsx_runtime6.jsx)(DropdownMenuTrigger, { render: (0, import_jsx_runtime6.jsx)(Button, { type: "button", variant: "ghost", size: "icon-sm", "aria-label": t("skills.tree.actionsFor", {
    name: node.path
  }) }), children: (0, import_jsx_runtime6.jsx)(Ellipsis, {}) }), (0, import_jsx_runtime6.jsxs)(DropdownMenuContent, { align: "end", className: "w-auto min-w-40", children: [(0, import_jsx_runtime6.jsx)(DropdownMenuItem, { onClick: () => actions.rename(node), children: t("skills.tree.rename") }), (0, import_jsx_runtime6.jsx)(DropdownMenuItem, { onClick: () => actions.toggleExecutable(file), children: file.executable ? t("skills.tree.unmarkExecutable") : t("skills.tree.markExecutable") }), file.kind === "binary" ? (0, import_jsx_runtime6.jsx)(DropdownMenuItem, { onClick: () => actions.replace(file), children: t("skills.tree.replace") }) : null, file.kind === "binary" && file.savedPath ? (0, import_jsx_runtime6.jsx)(DropdownMenuItem, { onClick: () => actions.download(file), children: t("skills.tree.download") }) : null, (0, import_jsx_runtime6.jsx)(DropdownMenuSeparator, {}), (0, import_jsx_runtime6.jsx)(DropdownMenuItem, { variant: "destructive", onClick: () => actions.remove(node), children: t("skills.tree.delete") })] })] }) : null }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/pages/skills/workbench/skill-workbench.js
function SkillWorkbench({ state, editable, saved, serverProblems = [] }) {
  const { t } = useTranslation();
  const api = useAgentsApi();
  const notify = useNotify();
  const { draft, setDraft, selected, setSelected, setUploading } = state;
  const [entry, setEntry] = (0, import_react6.useState)(null);
  const [deleting, setDeleting] = (0, import_react6.useState)(null);
  const keyRef = (0, import_react6.useRef)(draft.files.length);
  const draftRef = (0, import_react6.useRef)(draft);
  (0, import_react6.useEffect)(() => {
    draftRef.current = draft;
  });
  const inputRef = (0, import_react6.useRef)(null);
  const targetRef = (0, import_react6.useRef)(null);
  const check = checkDraft(draft, state.uploading);
  const problems = [...check.problems, ...serverProblems];
  const file = selected === SKILL_MD ? null : draft.files.find((item) => item.path === selected) ?? null;
  const nextKey = () => {
    keyRef.current += 1;
    return keyRef.current;
  };
  const stored = async (upload2, path, executable, key) => {
    if (upload2.size > SKILL_FILE_MAX_BYTES) {
      notify.error(null, t("skills.uploadTooLarge", {
        name: upload2.name,
        max: formatBytes(SKILL_FILE_MAX_BYTES)
      }));
      return null;
    }
    const result = await api.uploadSkillFile(upload2);
    return result.text ? { key, path, executable, kind: "text", content: await upload2.text() } : {
      key,
      path,
      executable,
      kind: "binary",
      hash: result.id,
      size: result.size,
      savedPath: null,
      blob: upload2
    };
  };
  const upload = async (folder, list) => {
    setUploading((count) => count + list.length);
    const added = [];
    try {
      for (const item of list) {
        const current = draftRef.current;
        const base = {
          ...current,
          files: [
            ...current.files,
            ...added.filter((one) => !current.files.some((other) => other.key === one.key))
          ]
        };
        if (base.files.length >= SKILL_MAX_FILES) {
          notify.error(null, t("skills.tooManyFiles", { max: SKILL_MAX_FILES }));
          break;
        }
        const name = freeName(base, folder, item.name);
        if (entryProblem(base, folder, name, "file")) {
          notify.error(null, t("skills.uploadInvalidName", { name: item.name }));
          continue;
        }
        const path = join(folder, name);
        const next = await stored(item, path, false, nextKey());
        if (!next)
          continue;
        added.push(next);
        setDraft((current2) => ({
          ...current2,
          files: [...current2.files, next]
        }));
      }
    } catch (error) {
      notify.error(error);
    } finally {
      setUploading((count) => count - list.length);
    }
  };
  const replace = async (old, item) => {
    setUploading((count) => count + 1);
    try {
      const next = await stored(item, old.path, old.executable, old.key);
      if (next)
        setDraft((current) => ({
          ...current,
          files: current.files.map((entryFile) => entryFile.key === old.key ? next : entryFile)
        }));
    } catch (error) {
      notify.error(error);
    } finally {
      setUploading((count) => count - 1);
    }
  };
  const download = (target) => {
    if (target.kind !== "binary")
      return;
    if (target.blob) {
      saveBlob(target.blob, baseName(target.path));
      return;
    }
    if (!saved || !target.savedPath)
      return;
    void api.skillFile(saved.id, saved.version, target.savedPath).then((blob) => saveBlob(blob, baseName(target.path))).catch((error) => notify.error(error));
  };
  const changeFile = (next) => setDraft((current) => ({
    ...current,
    files: current.files.map((item) => item.key === next.key ? next : item)
  }));
  const actions = editable ? {
    newFile: (folder) => setEntry({ kind: "newFile", folder }),
    newFolder: (folder) => setEntry({ kind: "newFolder", folder }),
    upload: (folder, files) => {
      var _a;
      if (files) {
        void upload(folder, files);
        return;
      }
      targetRef.current = { folder };
      (_a = inputRef.current) == null ? void 0 : _a.click();
    },
    rename: (node) => setEntry({ kind: "rename", node }),
    remove: (node) => setDeleting(node),
    toggleExecutable: (target) => changeFile({ ...target, executable: !target.executable }),
    download,
    replace: (target) => {
      var _a;
      targetRef.current = { replace: target };
      (_a = inputRef.current) == null ? void 0 : _a.click();
    }
  } : null;
  const submitEntry = (path) => {
    if (!entry)
      return;
    if (entry.kind === "rename") {
      const from = entry.node.path;
      setDraft((current) => renameEntry(current, from, path));
      if (selected === from)
        setSelected(path);
      else if (selected.startsWith(`${from}/`))
        setSelected(path + selected.slice(from.length));
    } else if (entry.kind === "newFolder") {
      setDraft((current) => addFolder(current, path));
    } else {
      const key = nextKey();
      setDraft((current) => ({
        ...current,
        files: [
          ...current.files,
          { key, path, executable: false, kind: "text", content: "" }
        ]
      }));
      setSelected(path);
    }
    setEntry(null);
  };
  return (0, import_jsx_runtime7.jsxs)("div", { className: "grid min-w-0 gap-4 md:grid-cols-[16rem_minmax(0,1fr)]", children: [(0, import_jsx_runtime7.jsxs)("div", { className: "flex min-w-0 flex-col gap-2", children: [(0, import_jsx_runtime7.jsx)(FileTree, { draft, selected: file ? selected : SKILL_MD, onSelect: setSelected, actions, skillProblems: editable && problems.length > 0 }), (0, import_jsx_runtime7.jsx)("p", { className: "px-2 text-xs text-muted-foreground tabular-nums", children: t("skills.usage", {
    files: draft.files.length,
    maxFiles: SKILL_MAX_FILES,
    size: formatBytes(check.total),
    maxSize: formatBytes(SKILL_MAX_BYTES)
  }) }), editable && (check.tooLarge || check.tooMany) ? (0, import_jsx_runtime7.jsx)("p", { className: "px-2 text-xs text-destructive", children: check.tooMany ? t("skills.tooManyFiles", { max: SKILL_MAX_FILES }) : t("skills.skillTooLarge", {
    max: formatBytes(SKILL_MAX_BYTES)
  }) }) : null, editable && check.filesTooLarge.length > 0 ? (0, import_jsx_runtime7.jsx)("p", { className: "px-2 text-xs text-destructive", children: t("skills.filesTooLarge", {
    paths: check.filesTooLarge.join(", "),
    max: formatBytes(SKILL_FILE_MAX_BYTES)
  }) }) : null, editable && check.contentTooLarge ? (0, import_jsx_runtime7.jsx)("p", { className: "px-2 text-xs text-destructive", children: t("skills.contentTooLarge", {
    max: formatBytes(SKILL_CONTENT_MAX_BYTES)
  }) }) : null] }), (0, import_jsx_runtime7.jsx)(FilePane, { content: draft.content, file, problems, editable, saved, onContentChange: (content) => setDraft((current) => ({ ...current, content })), onFileChange: changeFile, onDownload: download, onReplace: (target) => actions == null ? void 0 : actions.replace(target) }), editable ? (0, import_jsx_runtime7.jsx)("input", { ref: inputRef, type: "file", multiple: true, hidden: true, "data-testid": "skill-file-upload", onChange: (event) => {
    const list = [...event.target.files ?? []];
    event.target.value = "";
    const target = targetRef.current;
    targetRef.current = null;
    if (list.length === 0)
      return;
    if (target && "replace" in target)
      void replace(target.replace, list[0]);
    else
      void upload((target == null ? void 0 : target.folder) ?? "", list);
  } }) : null, entry ? (0, import_jsx_runtime7.jsx)(EntryDialog, { request: entry, draft, onClose: () => setEntry(null), onSubmit: submitEntry }, JSON.stringify(entry.kind === "rename" ? entry.node.path : entry)) : null, (0, import_jsx_runtime7.jsx)(DeleteEntryDialog, { node: deleting, onClose: () => setDeleting(null), onConfirm: (node) => {
    setDraft((current) => removeEntry(current, node.path));
    if (selected === node.path || selected.startsWith(`${node.path}/`))
      setSelected(SKILL_MD);
    setDeleting(null);
  } })] });
}

export {
  RouteChildPage,
  useSkillsListPath,
  DiscardDialog,
  saveBlob,
  SkillWorkbench
};
//# sourceMappingURL=chunk-ETBX2UE6.js.map
