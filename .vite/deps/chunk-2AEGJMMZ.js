import {
  external_exports
} from "./chunk-DUFL22DQ.js";

// node_modules/.pnpm/@nocobase+acp-bridge@1.0.0-beta.9/node_modules/@nocobase/acp-bridge/dist/catalog.js
var localBin = "~/.local/bin";
function program(command, args = [], dirs = []) {
  return { command, args, ...dirs.length > 0 ? { dirs } : {} };
}
var CODEX_ACP = { name: "@agentclientprotocol/codex-acp", version: "2.2.2" };
var CLAUDE_AGENT_ACP = {
  name: "@agentclientprotocol/claude-agent-acp",
  version: "0.89.1"
};
function adapter(pkg, bin, requires, agent) {
  return [
    program(bin),
    {
      command: bin,
      args: [],
      requires,
      managed: { package: pkg.name, version: pkg.version, ...agent }
    }
  ];
}
var AGENTS = [
  {
    id: "codex",
    name: "Codex",
    // codex-acp starts Codex with cross-spawn, which runs npm's `codex.cmd` on Windows.
    launchers: adapter(CODEX_ACP, "codex-acp", "codex", {
      variable: "CODEX_PATH",
      minVersion: "0.160.1",
      batchFiles: true
    }),
    modes: ["agent-full-access"],
    signIn: "codex login"
  },
  {
    id: "claude",
    name: "Claude Code",
    launchers: adapter(CLAUDE_AGENT_ACP, "claude-agent-acp", "claude", {
      variable: "CLAUDE_CODE_EXECUTABLE",
      minVersion: "2.1.200"
    }),
    modes: ["bypassPermissions"],
    signIn: "claude"
  },
  {
    id: "antigravity",
    name: "Antigravity CLI",
    launchers: [
      program("agy", ["acp"], [localBin, "~/AppData/Local/agy/bin"])
    ],
    allowAll: true,
    signIn: "agy acp --login"
  },
  {
    id: "dsh",
    name: "DeepSeek Harness",
    launchers: [program("dsh", ["--profile", "acp"])],
    allowAll: true,
    signIn: "export DEEPSEEK_API_KEY=...",
    permissionEnv: { DSH_PERMISSION_MODE: "danger-full-access" }
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    launchers: [program("copilot", ["--acp"])],
    allowAll: true,
    signIn: "copilot"
  },
  {
    id: "cursor",
    name: "Cursor",
    launchers: [program("cursor-agent", ["acp"], [localBin])],
    allowAll: true,
    signIn: "cursor-agent login"
  },
  {
    id: "opencode",
    name: "OpenCode",
    launchers: [program("opencode", ["acp"], ["~/.opencode/bin"])],
    modes: ["build"],
    signIn: "opencode auth login",
    permissionEnv: {
      OPENCODE_PERMISSION: JSON.stringify({
        edit: "allow",
        bash: "allow",
        webfetch: "allow",
        external_directory: "allow"
      })
    }
  },
  {
    id: "qwen",
    name: "Qwen Code",
    launchers: [program("qwen", ["--acp"])],
    modes: ["yolo"],
    signIn: "qwen"
  },
  {
    id: "kimi",
    name: "Kimi CLI",
    launchers: [program("kimi", ["acp"], [localBin])],
    allowAll: true,
    signIn: "kimi"
  },
  {
    id: "codebuddy",
    name: "CodeBuddy Code",
    launchers: [program("codebuddy", ["--acp"])],
    allowAll: true,
    signIn: "codebuddy"
  },
  {
    id: "qoder",
    name: "Qoder CLI",
    launchers: [program("qodercli", ["--acp"])],
    allowAll: true,
    signIn: "qodercli"
  },
  {
    id: "goose",
    name: "Goose",
    launchers: [program("goose", ["acp"], [localBin])],
    allowAll: true,
    signIn: "goose configure",
    permissionEnv: { GOOSE_MODE: "auto" },
    identify: {
      args: ["--help"],
      // The unrelated `pressly/goose` database migration CLI of the same name documents these subcommands and
      // flags (`up`, `down`, `-dir`, a DSN); the AI agent's own CLI vocabulary (session, acp, mcp, configure,
      // recipe) does not use them. A negative match, not a positive one: it only rejects the known other
      // program, so an agent CLI surface this list has not seen still passes. Not verified against either
      // program's real --help output in this environment.
      reject: /\bdbstring\b|-dir string|\bup-by-one\b|\bgoose:\s*version\b/iu
    }
  },
  {
    id: "auggie",
    name: "Auggie",
    launchers: [program("auggie", ["--acp"])],
    allowAll: true,
    signIn: "auggie login",
    env: { AUGMENT_DISABLE_AUTO_UPDATE: "1" }
  },
  {
    id: "droid",
    name: "Factory Droid",
    launchers: [
      program("droid", ["exec", "--output-format", "acp-daemon"], [localBin, "~/.factory/bin"])
    ],
    allowAll: true,
    signIn: "droid",
    env: {
      DROID_DISABLE_AUTO_UPDATE: "true",
      FACTORY_DROID_AUTO_UPDATE_ENABLED: "false"
    }
  },
  {
    id: "kilo",
    name: "Kilo Code",
    launchers: [program("kilo", ["acp"])],
    allowAll: true,
    signIn: "kilo"
  },
  {
    id: "cline",
    name: "Cline",
    launchers: [program("cline", ["--acp"])],
    allowAll: true,
    signIn: "cline"
  },
  {
    id: "amp",
    name: "Amp",
    launchers: [program("amp-acp", [], [localBin])],
    allowAll: true,
    signIn: "amp login",
    // Amp's ACP session reports its reasoning modes (low/medium/high/ultra) as configOptions, not models.
    modelsAreNotModels: true,
    // A successful handshake happens whether or not Amp is signed in; see `AgentSpec.signInUnconfirmable`.
    signInUnconfirmable: true,
    // v0.9.0/src/server.ts:218 checks only the adapter's configured API key, without launching login or a prompt.
    // Its CLI-account fallback is not checked; AUTH_REQUIRED therefore leaves that account's state unknown.
    authenticationCheck: {
      agentName: "amp-acp",
      versions: ["0.9.0"],
      methodId: "setup",
      unconfirmedDetail: "The adapter could not confirm an API-key configuration; native CLI login is unconfirmed. Configure the adapter with amp-acp --setup or its supported AMP_API_KEY environment, then detect again."
    }
  },
  {
    id: "vibe",
    name: "Mistral Vibe",
    launchers: [program("vibe-acp", [], [localBin])],
    allowAll: true,
    signIn: "vibe"
  },
  {
    id: "gemini",
    name: "Gemini CLI",
    launchers: [program("gemini", ["--acp"])],
    modes: ["yolo"],
    signIn: "gemini"
  }
];

// node_modules/.pnpm/@nocobase+agent-protocol@0.1.0-beta.26/node_modules/@nocobase/agent-protocol/dist/version.js
var RUNNER_FEATURES = [
  "diagnostics",
  "strictSession",
  "outputBlocks",
  "workspaceKey",
  "input",
  "steer",
  "attachments",
  "checkout",
  "directories",
  "secrets",
  "skills",
  "archives",
  "jobs.build",
  "mounts",
  "npm",
  "gitCredentials",
  "gitTools",
  "gitSsh",
  "npmCredentials"
];
var RunnerFeatureSchema = external_exports.enum(RUNNER_FEATURES);
var NATIVE_AGENT_TOOLS = [
  "claude",
  "codex",
  "opencode",
  "pi"
];
var AGENT_TOOLS = [
  .../* @__PURE__ */ new Set([
    ...NATIVE_AGENT_TOOLS,
    ...AGENTS.map((agent) => agent.id)
  ])
];
var DEFAULT_AGENT_TOOLS = ["codex", "claude"];
function isNativeTool(tool) {
  return NATIVE_AGENT_TOOLS.includes(tool);
}
var AgentToolSchema = external_exports.enum(AGENT_TOOLS);
var TOOL_EFFORTS = {
  claude: ["low", "medium", "high", "xhigh", "max"],
  codex: ["low", "medium", "high", "xhigh", "max", "ultra"],
  opencode: ["minimal", "low", "medium", "high", "xhigh", "max"],
  pi: ["off", "minimal", "low", "medium", "high", "xhigh"]
};

// node_modules/.pnpm/@nocobase+agent-protocol@0.1.0-beta.26/node_modules/@nocobase/agent-protocol/dist/events.js
var RUN_EVENT_TYPES = [
  "text",
  "thinking",
  "toolUse",
  "toolResult",
  /** A tool call the runner's policy decided: `meta.decision` is `allow` or `deny`, `meta.reason` says why. */
  "permission",
  /** Input was delivered to the agent: `meta.inputIds`. */
  "input",
  "checkout",
  "status",
  "error",
  "usage"
];
var MAX_EVENTS_PER_BATCH = 200;
var OutputBlockSchema = external_exports.strictObject({
  blockId: external_exports.string().min(1).max(200),
  phase: external_exports.enum(["delta", "end"])
});
var RunEventSchema = external_exports.object({
  seq: external_exports.number().int().positive(),
  at: external_exports.string().min(1),
  type: external_exports.enum(RUN_EVENT_TYPES),
  tool: external_exports.string().max(200).optional(),
  content: external_exports.string().optional(),
  input: external_exports.unknown().optional(),
  output: external_exports.string().optional(),
  truncated: external_exports.boolean().optional(),
  meta: external_exports.record(external_exports.string(), external_exports.unknown()).optional()
}).superRefine((event, context) => {
  var _a;
  if (((_a = event.meta) == null ? void 0 : _a.output) === void 0)
    return;
  if (!["text", "thinking"].includes(event.type) || !OutputBlockSchema.safeParse(event.meta.output).success)
    context.addIssue({
      code: "custom",
      path: ["meta", "output"],
      message: "Expected output block metadata on a text or thinking event"
    });
});
var tokens = external_exports.number().int().nonnegative();
var UsageSchema = external_exports.object({
  tool: AgentToolSchema,
  model: external_exports.string().max(200).optional(),
  inputTokens: tokens,
  outputTokens: tokens,
  cacheReadTokens: tokens.optional(),
  cacheWriteTokens: tokens.optional(),
  reasoningTokens: tokens.optional()
});
var FAILURE_REASONS = [
  "runnerOffline",
  /** The runtime went offline before starting; requeue without consuming the failure budget. */
  "runnerOfflineBeforeStart",
  /** The execution machine ran out of disk space. Reassignment is decided by the project manager. */
  "runnerDiskFull",
  "leaseExpired",
  "startTimeout",
  "cancelled",
  "idleTimeout",
  "setupFailed",
  "checkoutFailed",
  /** The application's CLI (`RunPayload.cli`) could not be installed or found. */
  "cliUnavailable",
  "toolAuth",
  "toolQuota",
  "sessionUnavailable",
  "toolRateLimit",
  "toolNetwork",
  "toolProcess",
  "contextOverflow",
  /** Never claimed: the run waited in the queue longer than its subject allows (the server's sweeper decides). */
  "queuedExpired",
  /** Server-withdrawn manager delegation that never started; not an implementation failure. */
  "delegatedQueueTimeout",
  /**
   * The run's model is not available: on a runner, the coding tool does not know it or its account may not use it
   * (`RunTool.model`); in an online run (on the server, no runner), the model service or model is gone, disabled or
   * unknown to its provider. `toolAuth`, `toolQuota`, `toolRateLimit`, `toolNetwork` and `contextOverflow` name the model service's
   * failures of those kinds too.
   */
  "modelUnavailable",
  /** An online run called tools for more model steps than a run may take, without answering. */
  "stepLimit",
  /**
   * The runner's local policy (`RunnerPolicy`) does not let it take this work (protocol 7). Retried: the server, told
   * the policy, gives it to another runner.
   */
  "policyRefused",
  /**
   * Preparing the run's working directories failed on the network (a TLS handshake cut off, a connection reset or timed
   * out, a name that did not resolve, an HTTP 5xx or 429) after the runner retried it locally. Retried: the run goes
   * back to the queue. A runner sends it only to an application that announces it (`RunHeader.acceptedFailures`), and
   * `checkoutFailed` otherwise.
   */
  "prepareNetwork",
  /** A workspace cleanup or repository cache lock remains held. Requeued with backoff when announced; older applications receive checkoutFailed. */
  "workspaceBusy",
  /** The runner interrupted the attempt to install an update; retry without consuming the failure budget. */
  "runnerUpgrade",
  /**
   * A repository's credential could not be had for the run's checkout because the application's code host is
   * unavailable or slow just now (protocol 9, `REPO_ACCESS_UNAVAILABLE`). Retried.
   */
  "repoAccessUnavailable",
  /** The application will not issue a credential for one of the run's repositories (`REPO_ACCESS_DENIED`). */
  "repoAccessDenied",
  "unknown"
];
var FailureReasonSchema = external_exports.enum(FAILURE_REASONS);

// node_modules/.pnpm/@nocobase+agent-protocol@0.1.0-beta.26/node_modules/@nocobase/agent-protocol/dist/quota.js
var QuotaWindowSchema = external_exports.object({
  window: external_exports.string().min(1).max(100),
  scope: external_exports.enum(["tool", "provider", "model"]),
  target: external_exports.string().max(200).default(""),
  resetsAt: external_exports.iso.datetime().nullable(),
  usedPercent: external_exports.number().min(0).max(100).optional(),
  exhausted: external_exports.boolean()
});
var QuotaReportSchema = external_exports.object({
  replacesUsage: external_exports.literal(true).optional(),
  windows: external_exports.array(QuotaWindowSchema).min(1).max(20)
});

// node_modules/.pnpm/@nocobase+agent-protocol@0.1.0-beta.26/node_modules/@nocobase/agent-protocol/dist/run.js
var RUN_STATUSES = [
  "queued",
  "dispatched",
  "running",
  "completed",
  "failed",
  "cancelled"
];
var RunStatusSchema = external_exports.enum(RUN_STATUSES);
var RUN_INPUT_TYPES = [
  "comment",
  "statusChange",
  "retry",
  "signal",
  "custom"
];
function normalizeRunInputType(type) {
  return RUN_INPUT_TYPES.find((known) => known === type) ?? "custom";
}
var ACTOR_KINDS = ["user", "agent", "system"];
var ActorRefSchema = external_exports.object({
  kind: external_exports.enum(ACTOR_KINDS),
  id: external_exports.string(),
  name: external_exports.string()
});
var RunInputSchema = external_exports.object({
  id: external_exports.string().min(1),
  type: external_exports.string().overwrite(normalizeRunInputType).pipe(external_exports.enum(RUN_INPUT_TYPES)),
  at: external_exports.string(),
  actor: ActorRefSchema,
  text: external_exports.string(),
  payload: external_exports.unknown().optional()
});
var RunAppSchema = external_exports.object({
  id: external_exports.string().min(1).max(200),
  name: external_exports.string().max(200)
});
var RunSubjectSchema = external_exports.object({
  key: external_exports.string().min(1).max(200),
  title: external_exports.string().optional(),
  url: external_exports.string().optional()
});
var PERMISSION_MODES = ["acceptEdits", "plan", "bypass"];
var ToolPolicySchema = external_exports.object({
  permissionMode: external_exports.enum(PERMISSION_MODES),
  allowedCommands: external_exports.array(external_exports.string()),
  deniedPatterns: external_exports.array(external_exports.string()),
  allowedDownloads: external_exports.array(external_exports.string()).optional(),
  maxTurns: external_exports.number().int().positive().optional(),
  idleTimeoutMs: external_exports.number().int().positive()
});
var RunToolSchema = external_exports.object({
  kind: AgentToolSchema,
  model: external_exports.string().optional(),
  effort: external_exports.string().optional(),
  policy: ToolPolicySchema
});
var RunPromptSchema = external_exports.object({
  system: external_exports.string(),
  turn: external_exports.string(),
  session: external_exports.enum(["fresh", "resume"]),
  resumeSessionId: external_exports.string().optional(),
  recoveryContext: external_exports.string().optional()
});
var initPrompt = external_exports.string().max(1e4).optional();
var repoDirObject = external_exports.object({
  kind: external_exports.literal("repo"),
  url: external_exports.string().min(1),
  defaultBranch: external_exports.string().min(1),
  branch: external_exports.string().min(1),
  path: external_exports.string().min(1).refine((value) => !value.startsWith("/") && !value.split(/[\\/]/u).some((part) => part === ".." || part === ""), "must be a relative path inside the working directory"),
  name: external_exports.string().max(255).optional(),
  initPrompt,
  initial: external_exports.literal(true).optional(),
  initializeIfEmpty: external_exports.literal(true).optional()
});
var localDirObject = external_exports.object({
  kind: external_exports.literal("directory"),
  path: external_exports.string().min(1).max(1024).refine((value) => value.startsWith("/") || /^[A-Za-z]:[\\/]/u.test(value), "must be an absolute path"),
  name: external_exports.string().max(255).optional(),
  initPrompt
});
var WorkspaceDirSchema = external_exports.discriminatedUnion("kind", [repoDirObject, localDirObject]);
var EnvVarSchema = external_exports.object({
  name: external_exports.string().min(1),
  value: external_exports.string()
});
var RepoCredentialSchema = external_exports.object({
  url: external_exports.string().min(1),
  username: external_exports.string().min(1),
  password: external_exports.string().min(1),
  expiresAt: external_exports.string()
});
var gitSshAuth = external_exports.object({
  privateKey: external_exports.string().min(1).max(32768),
  knownHosts: external_exports.string().min(1).max(65536)
});
var GitSshAuthSchema = gitSshAuth;
var RepoSshCredentialSchema = gitSshAuth.extend({ url: external_exports.string().min(1).max(2e3) });
var GIT_SSH_FAILURES = [
  "authFailed",
  "hostKeyMismatch",
  "pushRejected",
  "unreachable"
];
var GitSshFailureSchema = external_exports.enum(GIT_SSH_FAILURES);
var RUN_GIT_TOOL_BIN_PATTERN = /^[a-z][a-z0-9-]{0,31}$/u;
var RUN_GIT_TOOL_ENV_PATTERN = /^[A-Z_][A-Z0-9_]{0,127}$/u;
var RESERVED_TOOL_ENV = /^(PATH|HOME|USER|SHELL|TMPDIR|TMP|TEMP|IFS|ENV|BASH_ENV|LD_.*|DYLD_.*|NODE_OPTIONS|GIT_.*|NOCOBASE_RUNNER_.*|AGENT_RUN_.*)$/u;
var RunGitToolValueSchema = external_exports.union([
  external_exports.string().max(1e3),
  external_exports.strictObject({ credential: external_exports.enum(["username", "password"]) })
]);
var RunGitToolSchema = external_exports.object({
  bin: external_exports.string().regex(RUN_GIT_TOOL_BIN_PATTERN),
  url: external_exports.string().min(1),
  env: external_exports.record(external_exports.string().regex(RUN_GIT_TOOL_ENV_PATTERN).refine((name) => !RESERVED_TOOL_ENV.test(name), "is reserved"), RunGitToolValueSchema).refine((env) => Object.keys(env).length <= 16, "at most 16 variables")
});
var RunGitSchema = external_exports.object({
  author: external_exports.object({
    name: external_exports.string().min(1).max(255),
    email: external_exports.string().min(3).max(255)
  }).optional(),
  trailers: external_exports.array(external_exports.string().min(1).max(500)).max(20).optional(),
  credentials: external_exports.array(RepoCredentialSchema).optional(),
  onDemand: external_exports.array(external_exports.string().min(1)).optional(),
  ssh: external_exports.array(RepoSshCredentialSchema).optional(),
  tools: external_exports.array(RunGitToolSchema).max(8).refine((tools) => new Set(tools.map((tool) => tool.bin)).size === tools.length, "one entry per bin").optional()
});
var GitCredentialRequestSchema = external_exports.strictObject({
  attempt: external_exports.number().int().positive(),
  url: external_exports.string().min(1).max(500),
  refresh: external_exports.boolean().optional()
});
var GitCredentialSchema = external_exports.object({
  username: external_exports.string().min(1),
  password: external_exports.string().min(1),
  expiresAt: external_exports.string().min(1)
});
var NPM_CREDENTIAL_REASONS = [
  "declared",
  "notFound",
  "unauthorized"
];
var NpmCredentialRequestSchema = external_exports.strictObject({
  attempt: external_exports.number().int().positive(),
  reason: external_exports.enum(NPM_CREDENTIAL_REASONS),
  // Printable ASCII on one line: it is recorded as it is.
  package: external_exports.string().regex(/^[\x21-\x7e][\x20-\x7e]{0,213}$/u).optional()
});
var NpmCredentialSchema = external_exports.object({
  token: external_exports.string().min(1).nullable()
});
var RunWorkspaceSchema = external_exports.object({
  dirs: external_exports.array(WorkspaceDirSchema),
  env: external_exports.array(EnvVarSchema),
  passthrough: external_exports.array(external_exports.string()).optional(),
  clean: external_exports.boolean().optional(),
  sessionScope: external_exports.string().max(500).optional(),
  git: RunGitSchema.optional(),
  readOnly: external_exports.boolean().optional(),
  key: external_exports.string().min(1).max(200).regex(/^[A-Za-z0-9][A-Za-z0-9._-]*$/u).optional()
});
var SKILL_SLUG_PATTERN = /^[a-z0-9][a-z0-9-]{0,63}$/u;
var RunSkillSchema = external_exports.object({
  slug: external_exports.string().regex(SKILL_SLUG_PATTERN),
  name: external_exports.string(),
  version: external_exports.string(),
  hash: external_exports.string().min(1),
  description: external_exports.string(),
  bundleUrl: external_exports.string().min(1)
});
var relativeFile = external_exports.string().min(1).max(255).refine((value) => !value.startsWith("/") && !value.split(/[\\/]/u).some((part) => part === ".." || part === "" || part === "."), "must be a relative path inside the skill");
var SkillBundleSchema = external_exports.object({
  slug: external_exports.string().regex(SKILL_SLUG_PATTERN),
  version: external_exports.string(),
  hash: external_exports.string().min(1),
  files: external_exports.array(external_exports.object({
    path: relativeFile,
    content: external_exports.string(),
    encoding: external_exports.literal("base64").optional(),
    executable: external_exports.boolean().optional()
  }))
});
var MOUNT_NAME_PATTERN = /^[a-z][a-z0-9-]{0,31}$/u;
function isRelativeInside(value) {
  return !value.startsWith("/") && !/^[A-Za-z]:/u.test(value) && !value.split(/[\\/]/u).some((part) => part === ".." || part === "" || part === ".");
}
var RunMountSchema = external_exports.object({
  name: external_exports.string().regex(MOUNT_NAME_PATTERN),
  hash: external_exports.string().min(1).max(128),
  bundleUrl: external_exports.string().min(1),
  target: external_exports.string().min(1).max(255).refine(isRelativeInside, "must be a relative path inside the work directory"),
  note: external_exports.string().max(2e3).optional()
});
var MountBundleSchema = external_exports.object({
  name: external_exports.string().regex(MOUNT_NAME_PATTERN),
  hash: external_exports.string().min(1).max(128),
  files: external_exports.array(external_exports.object({
    path: external_exports.string().min(1).max(1024).refine(isRelativeInside, "must be a relative path inside the mount"),
    content: external_exports.string()
  }))
});
var CliPackageSchema = external_exports.discriminatedUnion("kind", [
  external_exports.object({
    kind: external_exports.literal("npm"),
    package: external_exports.string().min(1),
    version: external_exports.string().min(1)
  }),
  external_exports.object({
    kind: external_exports.literal("tarball"),
    url: external_exports.string().min(1),
    sha256: external_exports.string().regex(/^[0-9a-f]{64}$/u)
  }),
  external_exports.object({ kind: external_exports.literal("preinstalled") }),
  external_exports.object({
    kind: external_exports.literal("archive"),
    version: external_exports.string().min(1).max(64),
    url: external_exports.string().min(1),
    sha256: external_exports.string().regex(/^[0-9a-f]{64}$/u)
  })
]);
var CLI_NAME_PATTERN = /^[a-z][a-z0-9-]{0,63}$/u;
var RunCliSchema = external_exports.object({
  name: external_exports.string().regex(CLI_NAME_PATTERN),
  package: CliPackageSchema,
  credential: external_exports.object({
    file: external_exports.string().min(1).max(200).refine((file) => !file.startsWith("/") && !file.split(/[\\/]/u).some((part) => part === ".." || part === ""), "must be a relative path inside the working directory"),
    content: external_exports.record(external_exports.string(), external_exports.unknown())
  })
});
var RunHeaderSchema = external_exports.object({
  id: external_exports.string(),
  attempt: external_exports.number().int().positive(),
  maxAttempts: external_exports.number().int().positive(),
  priority: external_exports.number().int(),
  createdAt: external_exports.string(),
  leaseExpiresAt: external_exports.string(),
  requires: external_exports.array(RunnerFeatureSchema),
  firstSeq: external_exports.number().int().positive(),
  acceptedFailures: external_exports.array(external_exports.string().max(64)).max(64).optional()
});
var RunPayloadSchema = external_exports.object({
  session: external_exports.object({ strict: external_exports.boolean() }).optional(),
  outputBlocks: external_exports.boolean().optional(),
  run: RunHeaderSchema,
  app: RunAppSchema,
  subject: RunSubjectSchema,
  tool: RunToolSchema,
  prompt: RunPromptSchema,
  inputs: external_exports.array(RunInputSchema),
  workspace: RunWorkspaceSchema,
  skills: external_exports.array(RunSkillSchema),
  mounts: external_exports.array(RunMountSchema).optional(),
  cli: RunCliSchema,
  agent: external_exports.object({ id: external_exports.string().min(1).max(64), name: external_exports.string().max(200) }).optional()
});
var RunCliCredentialSchema = external_exports.object({
  server: external_exports.string().min(1),
  token: external_exports.string().min(1),
  runId: external_exports.string().min(1),
  manifestUrl: external_exports.string().optional(),
  expiresAt: external_exports.string()
});
var RunSelfSchema = external_exports.object({
  runId: external_exports.string(),
  freshSession: external_exports.boolean().meta({
    description: "Whether this run was dispatched to start an independent tool session."
  }),
  attempt: external_exports.number().int().positive(),
  status: RunStatusSchema,
  agent: external_exports.object({ id: external_exports.string(), name: external_exports.string() }),
  subjectRef: external_exports.object({ kind: external_exports.string(), id: external_exports.string() }),
  actorUserId: external_exports.string(),
  cancelRequested: external_exports.boolean(),
  inputs: external_exports.array(RunInputSchema)
});

// node_modules/.pnpm/@nocobase+agent-protocol@0.1.0-beta.26/node_modules/@nocobase/agent-protocol/dist/diagnostics.js
var DIAGNOSTICS_MAX_BYTES = 20 * 1024 * 1024;
var DIAGNOSTICS_MAX_RECORD = 64 * 1024;
var DiagnosticsWindowSchema = external_exports.object({
  /** UTC instants bounding the selected local calendar days, end exclusive (DST supported). */
  since: external_exports.iso.datetime({ offset: true }),
  until: external_exports.iso.datetime({ offset: true }),
  /** Absent: all runs in the window. Empty: no run logs. Otherwise intersect dates and run IDs. */
  runIds: external_exports.array(external_exports.string().regex(/^[a-zA-Z0-9_-]{1,120}$/)).max(500).optional(),
  level: external_exports.enum(["trace", "debug", "info", "warn", "error", "fatal"]).optional()
}).refine((value) => {
  const duration = Date.parse(value.until) - Date.parse(value.since);
  return duration > 0 && duration <= 7 * 864e5 + 3 * 36e5;
}, "Select at most seven local calendar days");
var DiagnosticsRequestSchema = external_exports.object({
  requestId: external_exports.uuid(),
  window: DiagnosticsWindowSchema,
  maxBytes: external_exports.number().int().min(128 * 1024).max(DIAGNOSTICS_MAX_BYTES),
  expiresAt: external_exports.iso.datetime()
});
var FileSchema = external_exports.object({
  file: external_exports.string().max(200).regex(/^(?:runner\.\d{4}-\d{2}-\d{2}\.\d+\.log|runs\/\d{4}-\d{2}-\d{2}\/[a-zA-Z0-9_-]+\.(?:log|stderr))$/),
  dates: external_exports.array(external_exports.string().regex(/^\d{4}-\d{2}-\d{2}$/)).max(1),
  bytes: external_exports.number().int().nonnegative().max(DIAGNOSTICS_MAX_BYTES),
  truncated: external_exports.boolean(),
  omittedLines: external_exports.number().int().nonnegative()
});
var DiagnosticsFileSchema = FileSchema;
var DiagnosticsRecordSchema = external_exports.discriminatedUnion("type", [
  external_exports.object({
    type: external_exports.literal("environment"),
    version: external_exports.string().max(100),
    os: external_exports.string().max(100),
    release: external_exports.string().max(100),
    arch: external_exports.string().max(30),
    node: external_exports.string().max(100),
    tools: external_exports.array(external_exports.object({
      tool: external_exports.string().max(50),
      version: external_exports.string().max(100).nullable()
    })).max(30)
  }).strict(),
  external_exports.object({
    type: external_exports.literal("log"),
    file: FileSchema.shape.file,
    entry: external_exports.object({
      time: external_exports.union([external_exports.string().max(100), external_exports.number()]),
      level: external_exports.union([external_exports.string().max(30), external_exports.number()]),
      msg: external_exports.string().max(32768)
    }).catchall(external_exports.unknown())
  }).strict(),
  external_exports.object({
    type: external_exports.literal("manifest"),
    files: external_exports.array(DiagnosticsFileSchema).max(512),
    truncated: external_exports.boolean()
  }).strict()
]);

// node_modules/.pnpm/@nocobase+agent-protocol@0.1.0-beta.26/node_modules/@nocobase/agent-protocol/dist/redact.js
var REDACTED = "[REDACTED]";
var MIN_SECRET_LENGTH = 6;
var SECRET_PATTERNS = [
  {
    // A block cut short (a truncated event, a log split mid-key) is redacted to its end.
    name: "private key",
    pattern: /-----BEGIN ([A-Z0-9 ]*?)PRIVATE KEY( BLOCK)?-----[\s\S]*?(?:-----END \1PRIVATE KEY\2-----|$)/gu
  },
  {
    name: "agents credential",
    pattern: /\bfg(?:k|r|o|reg|dl)_[A-Za-z0-9_-]{20,}/gu
  },
  {
    name: "GitHub token",
    pattern: /\bgh[pousr]_[A-Za-z0-9]{36,255}\b/gu
  },
  {
    name: "GitHub fine-grained token",
    pattern: /\bgithub_pat_[A-Za-z0-9_]{22,255}/gu
  },
  { name: "npm token", pattern: /\bnpm_[A-Za-z0-9]{36}\b/gu },
  {
    // A registry credential in an npmrc line: `//registry.example/:_authToken=…`, `_auth`, `_password`.
    name: "npmrc credential",
    pattern: /(:_(?:authToken|auth|password)\s*=\s*["']?)(?!\[REDACTED\])[^\s"']+/giu,
    replacement: `$1${REDACTED}`
  },
  { name: "Slack token", pattern: /\bxox[abposr]-[A-Za-z0-9-]{10,}/gu },
  {
    name: "Google API key",
    pattern: /\bAIza[0-9A-Za-z_-]{35}(?![0-9A-Za-z_-])/gu
  },
  {
    // OpenAI, Anthropic (`sk-ant-…`) and the like: long, with a digit, so `sk-learn` and prose stay.
    name: "sk- API key",
    pattern: /\bsk-(?=[A-Za-z0-9_-]{20,})(?=[A-Za-z0-9_-]*\d)[A-Za-z0-9_-]+/gu
  },
  {
    name: "Stripe key",
    pattern: /\b[rs]k_(?:live|test)_[A-Za-z0-9]{16,}/gu
  },
  {
    name: "AWS access key id",
    pattern: /\b(?:AKIA|ASIA|ABIA|ACCA)[0-9A-Z]{16}\b/gu
  },
  {
    name: "AWS secret access key",
    pattern: /\b((?:aws_?)?secret_?access_?key["']?\s*[:=]\s*["']?)[A-Za-z0-9/+]{40}(?![A-Za-z0-9/+])/giu,
    replacement: `$1${REDACTED}`
  },
  {
    name: "JSON Web Token",
    pattern: /\beyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/gu
  },
  {
    name: "Bearer credential",
    pattern: /\b(bearer\s+)(?=[A-Za-z0-9._~+/-]*\d)[A-Za-z0-9._~+/-]{16,}=*/giu,
    replacement: `$1${REDACTED}`
  },
  {
    name: "Basic credential",
    pattern: /\b(Basic\s+)[A-Za-z0-9+/]{16,}={0,2}(?![A-Za-z0-9+/=])/gu,
    replacement: `$1${REDACTED}`
  },
  {
    name: "x-api-key value",
    pattern: /\b(x-api-key["']?\s*[:=]\s*["']?)(?!\[REDACTED\])[^\s"',;}]{8,}/giu,
    replacement: `$1${REDACTED}`
  },
  {
    // `scheme://user:password@host`, or a long token as the user (`https://<token>@github.com`); `git@host:` and
    // `ssh://git@host` keep their user.
    name: "URL credentials",
    pattern: /\b([a-z][a-z0-9+.-]*:\/\/)(?:[^\s/?#@'"<>:]*:[^\s/?#@'"<>]+|[^\s/?#@'"<>:]{20,})@/giu,
    replacement: `$1${REDACTED}@`
  },
  {
    name: "secret URL parameter",
    pattern: /([?&](?:password|passwd|pwd|access_token|api_key|apikey|client_secret|secret|token)=)(?!\[REDACTED\])[^&\s"'#<>]+/giu,
    replacement: `$1${REDACTED}`
  },
  {
    name: "password assignment",
    pattern: /\b((?:password|passwd)=)(?!\[REDACTED\])[^\s&"'#;,<>]+/giu,
    replacement: `$1${REDACTED}`
  }
];
function redactPatterns(text) {
  let out = text;
  for (const { pattern, replacement } of SECRET_PATTERNS)
    out = out.replace(pattern, replacement ?? REDACTED);
  return out;
}
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
}
function secretValues(secrets) {
  const values = /* @__PURE__ */ new Set();
  for (const secret of secrets) {
    if (typeof secret !== "string")
      continue;
    const trimmed = secret.trim();
    if (trimmed.length < MIN_SECRET_LENGTH)
      continue;
    values.add(trimmed);
    const escaped = JSON.stringify(trimmed).slice(1, -1);
    if (escaped !== trimmed)
      values.add(escaped);
  }
  return [...values].sort((a, b) => b.length - a.length);
}
var MAX_DEPTH = 64;
function createRedactor(secrets = []) {
  const values = secretValues(secrets);
  const known = values.length === 0 ? void 0 : new RegExp(values.map(escapeRegExp).join("|"), "gu");
  const text = (input) => {
    if (input === "")
      return input;
    const out = known ? input.replace(known, REDACTED) : input;
    return redactPatterns(out);
  };
  const value = (input, depth) => {
    if (typeof input === "string")
      return text(input);
    if (input === null || typeof input !== "object")
      return input;
    if (depth >= MAX_DEPTH)
      return REDACTED;
    if (Array.isArray(input))
      return input.map((item) => value(item, depth + 1));
    const out = {};
    for (const [key, item] of Object.entries(input))
      out[key] = value(item, depth + 1);
    return out;
  };
  return {
    secrets: values,
    text,
    optional: (input) => input === void 0 ? void 0 : text(input),
    value: (input) => value(input, 0),
    with: (more) => createRedactor([...values, ...more])
  };
}

// node_modules/.pnpm/@nocobase+agent-protocol@0.1.0-beta.26/node_modules/@nocobase/agent-protocol/dist/jobs.js
var JOB_KINDS = ["build"];
var JobKindSchema = external_exports.enum(JOB_KINDS);
var JobStatusSchema = RunStatusSchema;
var JOB_ONLY_FAILURE_REASONS = [
  "jobTimeout",
  "commandFailed",
  "outputMissing",
  "uploadFailed",
  "jobUnsupported"
];
var JOB_FAILURE_REASONS = [
  ...FAILURE_REASONS,
  ...JOB_ONLY_FAILURE_REASONS
];
var JobFailureReasonSchema = external_exports.enum([
  ...FAILURE_REASONS,
  ...JOB_ONLY_FAILURE_REASONS
]);
var relativePath = external_exports.string().min(1).max(1024).refine((value) => !value.startsWith("/") && !/^[A-Za-z]:/u.test(value) && !value.split(/[\\/]/u).some((part) => part === ".." || part === ""), "must be a relative path inside the checkout");
var sha = external_exports.string().regex(/^[0-9a-f]{7,64}$/u, "must be a commit hash");
var ENV_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/u;
var repoObject = external_exports.object({
  url: external_exports.string().min(1).max(2e3),
  ref: external_exports.string().min(1).max(255).optional(),
  sha: sha.optional(),
  ssh: GitSshAuthSchema.optional(),
  auth: external_exports.object({
    username: external_exports.string().min(1).max(200).optional(),
    token: external_exports.string().min(1).max(1e4)
  }).optional()
});
var JobRepoSchema = repoObject.refine((repo) => repo.ref !== void 0 || repo.sha !== void 0, "needs a ref or a sha");
var JobEnvVarSchema = external_exports.object({
  name: external_exports.string().regex(ENV_NAME).max(200),
  value: external_exports.string().max(1e5),
  secret: external_exports.boolean().optional()
});
var JobCommandSchema = external_exports.union([
  external_exports.object({ argv: external_exports.array(external_exports.string().max(1e4)).min(1).max(200) }),
  external_exports.object({ shell: external_exports.string().min(1).max(1e5) })
]);
var JobUploadSchema = external_exports.object({
  url: external_exports.string().min(1).max(4e3),
  method: external_exports.enum(["POST", "PUT"]),
  headers: external_exports.record(external_exports.string(), external_exports.string().max(1e4)),
  contentType: external_exports.string().min(1).max(200).optional()
});
var BuildOutputSchema = external_exports.object({
  path: relativePath,
  upload: JobUploadSchema,
  maxBytes: external_exports.number().int().positive().optional()
});
var MAX_JOB_TIMEOUT_SEC = 6 * 60 * 60;
var BuildJobSpecSchema = external_exports.object({
  repo: JobRepoSchema,
  workdir: relativePath.optional(),
  command: JobCommandSchema,
  env: external_exports.array(JobEnvVarSchema).max(200),
  outputs: external_exports.array(BuildOutputSchema).max(20),
  timeoutSec: external_exports.number().int().positive().max(MAX_JOB_TIMEOUT_SEC)
});
var buildResultObject = external_exports.object({
  kind: external_exports.literal("build"),
  sha,
  exitCode: external_exports.number().int(),
  durationMs: external_exports.number().int().nonnegative(),
  outputs: external_exports.array(external_exports.object({
    path: external_exports.string(),
    sha256: external_exports.string().regex(/^[0-9a-f]{64}$/u),
    size: external_exports.number().int().nonnegative(),
    upload: external_exports.object({ status: external_exports.number().int(), body: external_exports.unknown() })
  }))
});
var JobResultSchema = external_exports.discriminatedUnion("kind", [buildResultObject]);
var headerFields = {
  id: external_exports.string().min(1),
  attempt: external_exports.number().int().positive(),
  maxAttempts: external_exports.number().int().positive(),
  createdAt: external_exports.string(),
  leaseExpiresAt: external_exports.string(),
  firstSeq: external_exports.number().int().positive(),
  // A feature this receiver does not know is kept as a string: it only matters to the server that matched it.
  requires: external_exports.array(external_exports.string())
};
var JobHeaderSchema = external_exports.discriminatedUnion("kind", [
  external_exports.object({
    ...headerFields,
    kind: external_exports.literal("build"),
    spec: BuildJobSpecSchema
  })
]);
var JobPayloadSchema = external_exports.object({
  job: JobHeaderSchema,
  app: RunAppSchema,
  title: external_exports.string().max(500).optional()
});
var JOB_EVENT_TYPES = ["log", "phase", "error"];
var JobEventSchema = external_exports.object({
  seq: external_exports.number().int().positive(),
  at: external_exports.string().min(1),
  type: external_exports.enum(JOB_EVENT_TYPES),
  stream: external_exports.enum(["stdout", "stderr", "runner"]).optional(),
  phase: external_exports.string().max(64).optional(),
  content: external_exports.string().optional(),
  truncated: external_exports.boolean().optional(),
  meta: external_exports.record(external_exports.string(), external_exports.unknown()).optional()
});
var ActiveJobSchema = external_exports.object({
  jobId: external_exports.string(),
  pid: external_exports.number().int().optional(),
  startedAt: external_exports.string().optional()
});
var JobLeaseResponseSchema = external_exports.object({
  status: JobStatusSchema,
  leaseExpiresAt: external_exports.string(),
  cancelRequested: external_exports.boolean()
});
var JobStartRequestSchema = external_exports.object({
  workDir: external_exports.string().max(1024).optional()
});
var JobEventsRequestSchema = external_exports.object({
  events: external_exports.array(JobEventSchema).max(200)
});
var JobStatusResponseSchema = external_exports.object({
  status: JobStatusSchema,
  cancelRequested: external_exports.boolean(),
  leaseExpiresAt: external_exports.string().nullable()
});
var JobCompleteRequestSchema = external_exports.object({ result: JobResultSchema });
var JobFailRequestSchema = external_exports.object({
  reason: JobFailureReasonSchema,
  detail: external_exports.string().max(1e4).optional(),
  exitCode: external_exports.number().int().optional(),
  sha: external_exports.string().max(64).optional()
});
var JobCancelAckRequestSchema = external_exports.object({});
var JobFinishResponseSchema = external_exports.object({
  status: JobStatusSchema,
  retryAt: external_exports.string().optional()
});

// node_modules/.pnpm/@nocobase+agent-protocol@0.1.0-beta.26/node_modules/@nocobase/agent-protocol/dist/dist.js
var DIST_TARGET_PATTERN = /^[a-z0-9]+-[a-z0-9]+$/u;
var DIST_PRODUCT_PATTERN = /^[a-z][a-z0-9-]{0,63}$/u;
var RUNNER_PRODUCT = "nocobase-runner";
var DistArtifactSchema = external_exports.object({
  product: external_exports.string().regex(DIST_PRODUCT_PATTERN),
  version: external_exports.string().min(1).max(64),
  target: external_exports.string().regex(DIST_TARGET_PATTERN),
  url: external_exports.string().min(1),
  sha256: external_exports.string().regex(/^[0-9a-f]{64}$/u),
  size: external_exports.number().int().nonnegative(),
  channel: external_exports.string().min(1),
  universal: external_exports.boolean().optional()
});
var NPM_PACKAGE_PATTERN = /^(?:@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/u;
var EXACT_VERSION_PATTERN = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/u;
var DistNpmPackageSchema = external_exports.object({
  kind: external_exports.literal("npm"),
  product: external_exports.string().regex(DIST_PRODUCT_PATTERN),
  version: external_exports.string().max(64).regex(EXACT_VERSION_PATTERN),
  package: external_exports.string().max(214).regex(NPM_PACKAGE_PATTERN),
  channel: external_exports.string().min(1)
});
var DistResolutionSchema = external_exports.union([
  DistNpmPackageSchema,
  DistArtifactSchema
]);
var DistManifestSchema = external_exports.object({
  channel: external_exports.string(),
  products: external_exports.record(external_exports.string(), external_exports.object({ version: external_exports.string(), targets: external_exports.array(external_exports.string()) }))
});

// node_modules/.pnpm/@nocobase+agent-protocol@0.1.0-beta.26/node_modules/@nocobase/agent-protocol/dist/policy.js
var patterns = external_exports.array(external_exports.string().min(1).max(500)).max(200);
var RunnerPolicySchema = external_exports.object({
  agents: patterns.optional(),
  subjects: patterns.optional(),
  repos: patterns.optional()
});

// node_modules/.pnpm/@nocobase+agent-protocol@0.1.0-beta.26/node_modules/@nocobase/agent-protocol/dist/workspaces.js
var WORKSPACE_REPORT_INTERVAL_MS = 60 * 6e4;
var MAX_WORKSPACES_PER_REPORT = 1e3;
var WorkspaceReportSchema = external_exports.object({
  runId: external_exports.string().min(1).max(64),
  workDir: external_exports.string().min(1).max(4096),
  sizeBytes: external_exports.number().int().nonnegative().optional(),
  unpushed: external_exports.boolean(),
  lastUsedAt: external_exports.string().max(64)
});
var WorkspaceDiskSchema = external_exports.object({
  freeBytes: external_exports.number().int().nonnegative(),
  totalBytes: external_exports.number().int().nonnegative(),
  minFreeBytes: external_exports.number().int().nonnegative().optional()
});
var WorkspaceCommitEvidenceSchema = external_exports.object({
  repository: external_exports.string().min(1).max(4096),
  headSha: external_exports.string().regex(/^[a-f0-9]{40}(?:[a-f0-9]{24})?$/)
});
var WORKSPACE_DECISION_REASONS = [
  "settled",
  "active",
  "runNotFound",
  "ownershipUnknown",
  "ambiguousSubject",
  "bindingUnavailable",
  "subjectUnknown"
];
var WORKSPACE_CLEANUP_REASONS = [
  "allowed",
  "inUse",
  "changed",
  "trackedChanges",
  "unpushed",
  "missingEvidence",
  "gitFailed"
];
var WorkspaceCleanupResultSchema = external_exports.object({
  reportId: external_exports.string().min(1).max(64),
  reason: external_exports.enum(WORKSPACE_CLEANUP_REASONS),
  discardsUntracked: external_exports.boolean()
});
var WorkspaceDirectoryReportSchema = external_exports.object({
  runId: external_exports.string().min(1).max(64).optional(),
  subjectKey: external_exports.string().min(1).max(256),
  workDir: external_exports.string().min(1).max(4096),
  sizeBytes: external_exports.number().int().nonnegative().optional(),
  unpushed: external_exports.boolean(),
  lastUsedAt: external_exports.string().max(64),
  cleanup: WorkspaceCleanupResultSchema.optional()
});
var WorkspaceDecisionSchema = external_exports.object({
  reportId: external_exports.string().min(1).max(64),
  workDir: external_exports.string().min(1).max(4096),
  runId: external_exports.string().min(1).max(64).optional(),
  lastUsedAt: external_exports.string().max(64),
  settled: external_exports.boolean().nullable(),
  reason: external_exports.enum(WORKSPACE_DECISION_REASONS),
  commits: external_exports.array(WorkspaceCommitEvidenceSchema).max(1e3)
});
var WorkspacesRequestSchema = external_exports.object({
  diagnostics: external_exports.boolean().optional(),
  directories: external_exports.array(WorkspaceDirectoryReportSchema).max(MAX_WORKSPACES_PER_REPORT).optional(),
  reportId: external_exports.string().min(1).max(64).optional(),
  workspaces: external_exports.array(WorkspaceReportSchema).max(MAX_WORKSPACES_PER_REPORT),
  disk: WorkspaceDiskSchema.optional()
}).superRefine((request, context) => {
  if (request.directories === void 0 !== (request.reportId === void 0)) {
    context.addIssue({
      code: "custom",
      message: "Directory reports require a report id",
      path: ["reportId"]
    });
  }
  const directories = request.directories ?? [];
  if (new Set(directories.map((item) => item.workDir)).size !== directories.length) {
    context.addIssue({
      code: "custom",
      message: "Directory paths must be unique within a report",
      path: ["directories"]
    });
  }
});
var WorkspacesResponseSchema = external_exports.object({
  reporting: external_exports.object({
    intervalMs: external_exports.number().int().positive(),
    decisions: external_exports.boolean().optional()
  }).optional(),
  decisions: external_exports.array(WorkspaceDecisionSchema).max(MAX_WORKSPACES_PER_REPORT).optional(),
  remove: external_exports.array(external_exports.string()),
  keep: external_exports.array(external_exports.string())
});
var WorkspaceReportingSchema = external_exports.object({
  decisions: external_exports.boolean().optional(),
  intervalMs: external_exports.number().int().positive()
});

// node_modules/.pnpm/@nocobase+agent-protocol@0.1.0-beta.26/node_modules/@nocobase/agent-protocol/dist/runner.js
var MAX_TOOL_MODELS = 256;
var MAX_MODEL_ID_LENGTH = 200;
var MAX_MODEL_EFFORTS = 16;
var MAX_EFFORT_LENGTH = 40;
var modelRedactor = createRedactor();
var capabilityIdentifier = (max) => external_exports.string().min(1).max(max).regex(/^[a-zA-Z0-9][a-zA-Z0-9._:@/+-]*$/).refine((value) => !value.includes("://") && modelRedactor.text(value) === value, "Invalid capability identifier");
var ToolModelSchema = external_exports.object({
  id: capabilityIdentifier(MAX_MODEL_ID_LENGTH),
  name: external_exports.string().min(1).max(200).refine((value) => [...value].every((character) => character.charCodeAt(0) >= 32 && character.charCodeAt(0) !== 127) && modelRedactor.text(value) === value).optional(),
  efforts: external_exports.array(capabilityIdentifier(MAX_EFFORT_LENGTH)).max(MAX_MODEL_EFFORTS).optional()
});
var reportedToolModelSchema = external_exports.object({
  id: capabilityIdentifier(MAX_MODEL_ID_LENGTH),
  name: external_exports.string().min(1).max(200).refine((value) => [...value].every((character) => character.charCodeAt(0) >= 32 && character.charCodeAt(0) !== 127) && modelRedactor.text(value) === value).optional(),
  efforts: external_exports.unknown().transform((value) => {
    if (!Array.isArray(value))
      return void 0;
    return value.slice(0, MAX_MODEL_EFFORTS).flatMap((effort) => {
      const parsed = capabilityIdentifier(MAX_EFFORT_LENGTH).safeParse(effort);
      return parsed.success ? [parsed.data] : [];
    });
  }).optional()
});
var ModelsDetectionStatusSchema = external_exports.enum(["detected", "unsupported", "failed"]);
var ModelsDetectionErrorSchema = external_exports.enum([
  "Model detection failed",
  "Model detection timed out",
  "Model listing command failed",
  "Invalid model listing response"
]);
var ModelsSourceSchema = external_exports.enum([
  "detected",
  "builtin"
]);
var ToolStatusReasonSchema = external_exports.enum([
  "notLoggedIn",
  "versionTooOld",
  "notConfigured",
  "otherProgram",
  "timeout",
  "startFailed",
  "signInUnconfirmed"
]);
var MAX_STATUS_DETAIL_LENGTH = 300;
var statusDetailRedactor = createRedactor();
var ToolStatusDetailSchema = external_exports.string().min(1).max(MAX_STATUS_DETAIL_LENGTH).refine((value) => [...value].every((character) => character.charCodeAt(0) >= 32 && character.charCodeAt(0) !== 127) && statusDetailRedactor.text(value) === value);
var toolInfoFields = {
  kind: AgentToolSchema,
  version: external_exports.string().optional(),
  path: external_exports.string().optional(),
  authenticated: external_exports.boolean(),
  status: external_exports.enum(["checking", "notInstalled", "needsLogin", "ready", "failed"]).optional(),
  statusReason: ToolStatusReasonSchema.optional(),
  statusDetail: ToolStatusDetailSchema.optional()
};
var AcpToolModelSchema = external_exports.object({
  id: external_exports.string().min(1).max(MAX_MODEL_ID_LENGTH).refine((value) => value.trim() === value && [...value].every((character) => character.charCodeAt(0) >= 32 && character.charCodeAt(0) !== 127) && !value.includes("://") && modelRedactor.text(value) === value),
  name: reportedToolModelSchema.shape.name,
  efforts: external_exports.array(capabilityIdentifier(MAX_EFFORT_LENGTH)).max(MAX_MODEL_EFFORTS).optional()
});
var ToolInfoSchema = external_exports.object({
  ...toolInfoFields,
  models: external_exports.array(AcpToolModelSchema).max(MAX_TOOL_MODELS).optional(),
  modelsSource: ModelsSourceSchema.optional(),
  modelsDetectedAt: external_exports.iso.datetime().optional(),
  modelsDetectionStatus: ModelsDetectionStatusSchema.optional(),
  modelsDetectionError: ModelsDetectionErrorSchema.optional(),
  modelsDetectionDetail: ToolStatusDetailSchema.optional()
}).superRefine((tool, context) => {
  if (isNativeTool(tool.kind))
    for (const [index, model] of (tool.models ?? []).entries()) {
      if (!ToolModelSchema.safeParse(model).success)
        context.addIssue({
          code: "custom",
          message: "Invalid native tool model",
          path: ["models", index]
        });
    }
});
function reportedModelsOf(kind, value) {
  if (!Array.isArray(value))
    return void 0;
  const schema = isNativeTool(kind) ? reportedToolModelSchema : AcpToolModelSchema;
  const models = value.slice(0, MAX_TOOL_MODELS).flatMap((model) => {
    const parsed = schema.safeParse(model);
    return parsed.success ? [parsed.data] : [];
  });
  return value.length > 0 && models.length === 0 ? void 0 : models;
}
var ReportedToolInfoSchema = external_exports.object({
  ...toolInfoFields,
  models: external_exports.unknown().optional(),
  modelsSource: ModelsSourceSchema.optional().catch(void 0),
  modelsDetectedAt: external_exports.iso.datetime().optional().catch(void 0),
  modelsDetectionStatus: ModelsDetectionStatusSchema.optional().catch(void 0),
  modelsDetectionError: ModelsDetectionErrorSchema.optional().catch(void 0),
  modelsDetectionDetail: ToolStatusDetailSchema.optional().catch(void 0),
  statusReason: ToolStatusReasonSchema.optional().catch(void 0),
  statusDetail: ToolStatusDetailSchema.optional().catch(void 0)
}).transform((tool) => {
  const models = reportedModelsOf(tool.kind, tool.models);
  return {
    ...tool,
    models,
    modelsDetectionStatus: tool.modelsDetectionStatus === "detected" && models === void 0 ? void 0 : tool.modelsDetectionStatus
  };
});
var ToolSlotsSchema = external_exports.partialRecord(AgentToolSchema, external_exports.number().int().positive().max(64));
var ToolLoadSchema = external_exports.object({
  slots: external_exports.number().int().nonnegative(),
  free: external_exports.number().int().nonnegative()
});
var RunnerCapacitySchema = external_exports.object({
  slots: external_exports.number().int().positive().max(64),
  toolSlots: ToolSlotsSchema
});
var MAX_RUNNER_VARIABLES = 200;
var RunnerVariableNamesSchema = external_exports.array(external_exports.string().regex(/^[A-Za-z_][A-Za-z0-9_]{0,127}$/u)).max(MAX_RUNNER_VARIABLES);
var RegisterRequestSchema = external_exports.object({
  registrationToken: external_exports.string().min(1),
  name: external_exports.string().min(1).max(200),
  hostname: external_exports.string().max(255),
  os: external_exports.string().max(64),
  arch: external_exports.string().max(64),
  version: external_exports.string().max(64),
  product: external_exports.string().regex(DIST_PRODUCT_PATTERN).optional(),
  protocolVersion: external_exports.number().int(),
  features: external_exports.array(RunnerFeatureSchema),
  tools: external_exports.array(ReportedToolInfoSchema),
  slots: external_exports.number().int().positive().max(64).optional(),
  toolSlots: ToolSlotsSchema.optional(),
  policy: RunnerPolicySchema.optional(),
  variables: RunnerVariableNamesSchema.optional()
});
var RegisterResponseSchema = external_exports.object({
  enabledTools: external_exports.array(AgentToolSchema).optional(),
  app: RunAppSchema.optional(),
  runnerId: external_exports.string(),
  runnerKey: external_exports.string(),
  heartbeatIntervalMs: external_exports.number().int().positive(),
  pollTimeoutMs: external_exports.number().int().positive(),
  leaseRenewMs: external_exports.number().int().positive(),
  serverTime: external_exports.string(),
  slots: external_exports.number().int().positive().optional(),
  toolSlots: ToolSlotsSchema.optional()
});
var ActiveRunSchema = external_exports.object({
  runId: external_exports.string(),
  pid: external_exports.number().int().optional(),
  startedAt: external_exports.string().optional()
});
var HeartbeatRequestSchema = external_exports.object({
  disk: WorkspaceDiskSchema.nullable().optional(),
  version: external_exports.string().max(64),
  product: external_exports.string().regex(DIST_PRODUCT_PATTERN).optional(),
  features: external_exports.array(RunnerFeatureSchema),
  tools: external_exports.array(ReportedToolInfoSchema),
  active: external_exports.array(ActiveRunSchema),
  jobs: external_exports.array(ActiveJobSchema).optional(),
  load: external_exports.object({
    capacitySource: external_exports.enum(["online", "legacyLocal"]).optional(),
    draining: external_exports.enum(["updatePending", "pruning", "diskLow"]).optional(),
    slots: external_exports.number().int().nonnegative(),
    free: external_exports.number().int().nonnegative(),
    tools: external_exports.partialRecord(AgentToolSchema, ToolLoadSchema).optional()
  }),
  policy: RunnerPolicySchema.optional(),
  variables: RunnerVariableNamesSchema.optional()
});
var NpmUpgradeNoticeSchema = external_exports.object({
  latestVersion: external_exports.string().max(64).regex(EXACT_VERSION_PATTERN),
  package: external_exports.string().max(214).regex(NPM_PACKAGE_PATTERN),
  reason: external_exports.string(),
  channel: external_exports.string().optional()
});
var UpgradeRequiredSchema = external_exports.object({
  status: external_exports.literal("upgradeRequired"),
  runnerProtocolVersion: external_exports.number().int(),
  minProtocolVersion: external_exports.number().int(),
  protocolVersion: external_exports.number().int(),
  message: external_exports.string()
});
var HeartbeatResponseSchema = external_exports.object({
  diagnostics: DiagnosticsRequestSchema.optional(),
  gzipRequests: external_exports.boolean().optional(),
  enabledTools: external_exports.array(AgentToolSchema).optional(),
  detectTools: external_exports.boolean().optional(),
  capacity: RunnerCapacitySchema.optional(),
  ok: external_exports.literal(true),
  serverTime: external_exports.string(),
  upgrade: external_exports.object({
    minVersion: external_exports.string(),
    latestVersion: external_exports.string(),
    downloadUrl: external_exports.string(),
    reason: external_exports.string(),
    sha256: external_exports.string().regex(/^[0-9a-f]{64}$/u).optional(),
    channel: external_exports.string().optional()
  }).optional(),
  npmUpgrade: NpmUpgradeNoticeSchema.optional(),
  compatibility: UpgradeRequiredSchema.optional(),
  cancelRequested: external_exports.array(external_exports.string()),
  release: external_exports.array(external_exports.string()),
  jobs: external_exports.object({
    cancelRequested: external_exports.array(external_exports.string()),
    release: external_exports.array(external_exports.string())
  }).optional(),
  workspaces: WorkspaceReportingSchema.optional(),
  protocolVersion: external_exports.number().int().optional()
});
var ClaimRequestSchema = external_exports.object({
  free: external_exports.number().int().nonnegative().max(64),
  tools: external_exports.partialRecord(AgentToolSchema, external_exports.number().int().nonnegative().max(64)).optional()
});
var ClaimResponseSchema = external_exports.object({
  runs: external_exports.array(RunPayloadSchema),
  jobs: external_exports.array(JobPayloadSchema).optional()
});
var LeaseRequestSchema = external_exports.object({});
var LeaseResponseSchema = external_exports.object({
  leaseExpiresAt: external_exports.string(),
  cancelRequested: external_exports.boolean(),
  inputs: external_exports.array(RunInputSchema)
});
var StartRequestSchema = external_exports.object({
  workDir: external_exports.string().max(1024),
  adapter: external_exports.object({
    kind: AgentToolSchema,
    version: external_exports.string().max(64).optional()
  }),
  acceptsInput: external_exports.boolean(),
  sessionId: external_exports.string().max(200).nullable().optional()
});
var StartResponseSchema = external_exports.object({
  status: RunStatusSchema,
  leaseExpiresAt: external_exports.string(),
  cancelRequested: external_exports.boolean(),
  inputs: external_exports.array(RunInputSchema)
});
var EventsRequestSchema = external_exports.object({
  events: external_exports.array(RunEventSchema).max(MAX_EVENTS_PER_BATCH)
});
var EventsResponseSchema = external_exports.object({
  accepted: external_exports.number().int().nonnegative(),
  duplicates: external_exports.number().int().nonnegative(),
  cancelRequested: external_exports.boolean(),
  inputs: external_exports.array(RunInputSchema).optional()
});
var StatusResponseSchema = external_exports.object({
  status: RunStatusSchema,
  cancelRequested: external_exports.boolean(),
  inputs: external_exports.array(RunInputSchema),
  leaseExpiresAt: external_exports.string().nullable()
});
var REPO_PUSH_FAILURES = [
  "authFailed",
  "credentialUnavailable",
  "credentialDenied",
  "leaseLost",
  "rejected",
  "sshAuthFailed",
  "sshHostKeyMismatch",
  "sshPushRejected",
  "sshUnreachable",
  "error"
];
var RepoPushFailureSchema = external_exports.enum(REPO_PUSH_FAILURES);
var RepoReportSchema = external_exports.object({
  url: external_exports.string().min(1),
  branch: external_exports.string().min(1),
  targetBranch: external_exports.string().min(1).optional(),
  localBranch: external_exports.string().min(1).optional(),
  pushed: external_exports.boolean(),
  headSha: external_exports.string().max(64).optional(),
  failure: external_exports.object({
    reason: RepoPushFailureSchema,
    message: external_exports.string().max(2e3)
  }).optional()
});
var CompleteRequestSchema = external_exports.object({
  summary: external_exports.string().max(1e5),
  handledInputIds: external_exports.array(external_exports.string()),
  usage: external_exports.array(UsageSchema).optional(),
  sessionId: external_exports.string().max(200).optional(),
  repos: external_exports.array(RepoReportSchema).optional()
});
var FailRequestSchema = external_exports.object({
  quota: QuotaReportSchema.optional(),
  reason: FailureReasonSchema,
  detail: external_exports.string().max(1e4).optional(),
  handledInputIds: external_exports.array(external_exports.string()).optional(),
  usage: external_exports.array(UsageSchema).optional(),
  sessionId: external_exports.string().max(200).optional(),
  repos: external_exports.array(RepoReportSchema).optional()
});
var CancelAckRequestSchema = external_exports.object({
  sessionId: external_exports.string().max(200).optional(),
  handledInputIds: external_exports.array(external_exports.string()).optional(),
  usage: external_exports.array(UsageSchema).optional()
});
var FinishResponseSchema = external_exports.object({
  status: RunStatusSchema,
  retryAt: external_exports.string().optional()
});

// node_modules/.pnpm/@nocobase+agent-protocol@0.1.0-beta.26/node_modules/@nocobase/agent-protocol/dist/commands.js
var UploadTicketSchema = external_exports.object({
  url: external_exports.string().min(1),
  method: external_exports.enum(["POST", "PUT"]),
  headers: external_exports.record(external_exports.string(), external_exports.string()),
  message: external_exports.string().optional()
});

// node_modules/.pnpm/@nocobase+agent-protocol@0.1.0-beta.26/node_modules/@nocobase/agent-protocol/dist/errors.js
var API_STATUS_HTTP = {
  INVALID_ARGUMENT: 400,
  FAILED_PRECONDITION: 400,
  UNAUTHENTICATED: 401,
  PERMISSION_DENIED: 403,
  NOT_FOUND: 404,
  ALREADY_EXISTS: 409,
  ABORTED: 409,
  RESOURCE_EXHAUSTED: 429,
  INTERNAL: 500,
  UNAVAILABLE: 503
};
var ERROR_API_STATUS = {
  /** The request is malformed or names something that does not exist. */
  INVALID_REQUEST: "INVALID_ARGUMENT",
  UNAUTHORIZED: "UNAUTHENTICATED",
  RUNNER_KEY_INVALID: "UNAUTHENTICATED",
  RUNNER_REVOKED: "UNAUTHENTICATED",
  /** The runner's owner can no longer act (their account was disabled or deleted), so neither can the runner. */
  RUNNER_OWNER_DISABLED: "UNAUTHENTICATED",
  REGISTRATION_TOKEN_INVALID: "UNAUTHENTICATED",
  /** Unknown, expired or spent, or presented for another platform than the one it first downloaded. */
  DOWNLOAD_TOKEN_INVALID: "UNAUTHENTICATED",
  RUN_TOKEN_INVALID: "UNAUTHENTICATED",
  FORBIDDEN: "PERMISSION_DENIED",
  /** A scoped API key asks for something outside its scope. */
  SCOPED_KEY_FORBIDDEN: "PERMISSION_DENIED",
  RUN_NOT_OWNED: "PERMISSION_DENIED",
  COMMAND_FORBIDDEN: "PERMISSION_DENIED",
  /** The application's skill policy keeps the skill from being edited, deleted or attached there. */
  SKILL_PROTECTED: "PERMISSION_DENIED",
  NOT_FOUND: "NOT_FOUND",
  AGENT_NOT_FOUND: "NOT_FOUND",
  RUN_NOT_FOUND: "NOT_FOUND",
  RUN_CONTEXT_NOT_FOUND: "NOT_FOUND",
  BRIEF_NOT_FOUND: "NOT_FOUND",
  CONVERSATION_NOT_FOUND: "NOT_FOUND",
  SKILL_NOT_FOUND: "NOT_FOUND",
  SKILL_VERSION_NOT_FOUND: "NOT_FOUND",
  SKILL_FILE_NOT_FOUND: "NOT_FOUND",
  MOUNT_NOT_FOUND: "NOT_FOUND",
  VARIABLE_NOT_FOUND: "NOT_FOUND",
  RUNNER_NOT_FOUND: "NOT_FOUND",
  JOB_NOT_FOUND: "NOT_FOUND",
  MODEL_SERVICE_NOT_FOUND: "NOT_FOUND",
  SCOPE_NOT_FOUND: "NOT_FOUND",
  PRODUCT_NOT_FOUND: "NOT_FOUND",
  DIST_FILE_NOT_FOUND: "NOT_FOUND",
  /** A run request (work someone asked of an agent another person answers for) that does not exist, or that the caller may not see. */
  RUN_REQUEST_NOT_FOUND: "NOT_FOUND",
  COMMAND_UNKNOWN: "NOT_FOUND",
  /** The application serves no build of this product for the asking platform; `metadata.targets` lists those it has. */
  PLATFORM_UNSUPPORTED: "NOT_FOUND",
  /** A known reset clears automatically; manual clearing is not allowed. */
  QUOTA_RESET_KNOWN: "FAILED_PRECONDITION",
  /** A business conflict with the current state. */
  CONFLICT: "ABORTED",
  LEASE_LOST: "ABORTED",
  /** The object changed since the revision the edit was made against; `metadata.revision` is the current one. */
  REVISION_CONFLICT: "ABORTED",
  /** `metadata.etag` is the current manifest's etag. */
  MANIFEST_STALE: "ABORTED",
  RUN_NOT_ACTIVE: "FAILED_PRECONDITION",
  RUN_INPUT_PENDING: "FAILED_PRECONDITION",
  RUN_CANCEL_REQUESTED: "FAILED_PRECONDITION",
  RUN_NOT_RETRYABLE: "FAILED_PRECONDITION",
  RUN_ALREADY_RETRIED: "FAILED_PRECONDITION",
  AGENT_ARCHIVED: "FAILED_PRECONDITION",
  AGENT_NOT_ENABLED: "FAILED_PRECONDITION",
  AGENT_NOT_ARCHIVED: "FAILED_PRECONDITION",
  AGENT_HAS_ACTIVE_RUNS: "FAILED_PRECONDITION",
  /** The agent already works on the same subject; `metadata.runId` is that run. */
  AGENT_BUSY: "FAILED_PRECONDITION",
  /** The run request was already confirmed, rejected, withdrawn, superseded or expired; `metadata.status` says which. */
  RUN_REQUEST_SETTLED: "FAILED_PRECONDITION",
  /** No runner the person may use can run the agent now, so work run as them would only wait; nothing was queued. */
  NO_RUNNER_AVAILABLE: "FAILED_PRECONDITION",
  RUNNER_NOT_REVOKED: "FAILED_PRECONDITION",
  SKILL_VERSION_CURRENT: "FAILED_PRECONDITION",
  /** The conversation's state forbids this; `metadata.reason` says which (`ConversationConflict`). */
  CONVERSATION_CONFLICT: "FAILED_PRECONDITION",
  /** The runner lacks a feature the run needs. */
  FEATURE_REQUIRED: "FAILED_PRECONDITION",
  /** The runner speaks a protocol version the application no longer serves. */
  PROTOCOL_UNSUPPORTED: "FAILED_PRECONDITION",
  /** Answered with HTTP 413. */
  UPLOAD_TOO_LARGE: "INVALID_ARGUMENT",
  INTERNAL_ERROR: "INTERNAL",
  /** The server cannot do this yet, such as storing an upload when no file storage is available. */
  NOT_IMPLEMENTED: "UNAVAILABLE",
  /** Secrets cannot be stored or read: the application has no key configured for them. */
  SECRETS_KEY_MISSING: "UNAVAILABLE",
  /** A repository's credential cannot be issued just now (the code host is down or slow); ask again later. */
  REPO_ACCESS_UNAVAILABLE: "UNAVAILABLE",
  /** The application will not issue a credential for this repository; asking again will not help. */
  REPO_ACCESS_DENIED: "PERMISSION_DENIED"
};
var ERROR_CODES = Object.keys(ERROR_API_STATUS);
var HTTP_OVERRIDES = {
  UPLOAD_TOO_LARGE: 413
};
var ERROR_STATUS = Object.fromEntries(ERROR_CODES.map((code) => [
  code,
  HTTP_OVERRIDES[code] ?? API_STATUS_HTTP[ERROR_API_STATUS[code]]
]));
var ErrorPayloadSchema = external_exports.object({
  code: external_exports.number(),
  status: external_exports.string(),
  reason: external_exports.string(),
  domain: external_exports.string(),
  message: external_exports.string(),
  requestId: external_exports.string().optional(),
  metadata: external_exports.record(external_exports.string(), external_exports.unknown()).optional(),
  fieldViolations: external_exports.array(external_exports.object({
    field: external_exports.string(),
    description: external_exports.string(),
    reason: external_exports.string().optional()
  })).optional()
});
var ErrorBodySchema = external_exports.object({
  error: ErrorPayloadSchema
});
var EXIT_CODES = {
  ok: 0,
  general: 1,
  network: 2,
  auth: 3,
  notFound: 4,
  validation: 5,
  conflict: 6
};
var EXIT_BY_REASON = {
  FEATURE_REQUIRED: EXIT_CODES.validation,
  PROTOCOL_UNSUPPORTED: EXIT_CODES.auth
};
var EXIT_BY_STATUS = {
  INVALID_ARGUMENT: EXIT_CODES.validation,
  FAILED_PRECONDITION: EXIT_CODES.conflict,
  UNAUTHENTICATED: EXIT_CODES.auth,
  PERMISSION_DENIED: EXIT_CODES.auth,
  NOT_FOUND: EXIT_CODES.notFound,
  ALREADY_EXISTS: EXIT_CODES.conflict,
  ABORTED: EXIT_CODES.conflict
};

// node_modules/.pnpm/@nocobase+agent-protocol@0.1.0-beta.26/node_modules/@nocobase/agent-protocol/dist/output-redactor.js
var prefixes = [
  "fgk_",
  "fgr_",
  "fgo_",
  "fgreg_",
  "fgdl_",
  "ghp_",
  "gho_",
  "ghu_",
  "ghs_",
  "ghr_",
  "github_pat_",
  "npm_",
  "xoxb-",
  "xoxa-",
  "xoxp-",
  "xoxs-",
  "xoxr-",
  "AIza",
  "sk-",
  "rk_live_",
  "rk_test_",
  "sk_live_",
  "sk_test_",
  "AKIA",
  "ASIA",
  "ABIA",
  "ACCA",
  "eyJ",
  "Bearer ",
  "Basic ",
  "x-api-key",
  "password=",
  "passwd=",
  "-----BEGIN "
];
var partialPrefixes = [
  ...new Set([
    ...prefixes,
    ":",
    "://",
    ...[
      "password",
      "passwd",
      "pwd",
      "access_token",
      "api_key",
      "apikey",
      "client_secret",
      "secret",
      "token"
    ].flatMap((key) => ["?" + key + "=", "&" + key + "="]),
    "aws_secret_access_key = ",
    "secret_access_key = "
  ].flatMap((prefix) => Array.from({ length: prefix.length - 1 }, (_, i) => prefix.slice(0, i + 1).toLowerCase())))
].sort((a, b) => b.length - a.length);

export {
  AGENTS,
  NATIVE_AGENT_TOOLS,
  AGENT_TOOLS,
  DEFAULT_AGENT_TOOLS,
  isNativeTool,
  TOOL_EFFORTS,
  OutputBlockSchema,
  RUNNER_PRODUCT,
  WORKSPACE_REPORT_INTERVAL_MS
};
//# sourceMappingURL=chunk-2AEGJMMZ.js.map
