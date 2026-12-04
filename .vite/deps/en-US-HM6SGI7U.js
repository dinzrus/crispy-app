import {
  panel_en_US_default
} from "./chunk-WZQK6MK3.js";
import {
  mergeLocale
} from "./chunk-RS4OEFQQ.js";
import "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/shared/locales/access.en-US.js
var accessEnUS = {
  access: {
    section: "AI",
    businessSection: "AI",
    businesses: {
      agents: {
        title: "Agents and skills",
        description: "Agents and the skills they use.",
        actions: {
          edit: {
            title: "Manage agents and skills",
            description: "Change an agent's settings, skills and variables, archive, restore and delete it, and edit skills. An agent is given no capability beyond the editor's own",
            related: "Manage agents and skills (agents they own and skills they created)",
            relatedLabel: "Agents I own and skills I created",
            relatedHint: "Agents I am the owner of, and skills I created",
            all: "Manage agents and skills (all)"
          }
        }
      }
    },
    settings: {
      agents: {
        agents: "Agent",
        services: "Model services",
        runners: "Runtimes",
        skills: "Skills",
        prices: "Usage"
      }
    },
    actions: { read: "View", manage: "Manage" },
    humanOnly: {
      servicesManage: "Managing model services writes provider keys; only a person may do it."
    },
    keyScopes: {
      agents: {
        title: "Agents",
        description: "See agents, skills and runs; change agents and skills, cancel and retry runs."
      },
      runners: {
        title: "Runtimes",
        description: "See runtimes and registration tokens; manage runtimes."
      },
      prices: {
        title: "Usage",
        description: "See every run's usage and the model prices costs are estimated from; change the prices."
      },
      services: {
        title: "Model services",
        description: "See the model services and the models they offer, never their keys."
      }
    }
  }
};
var access_en_US_default = accessEnUS;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/chat.en-US.js
var chatEnUS = {
  chat: {
    thinking: {
      levels: {
        "provider-default": "Default",
        none: "Off",
        minimal: "Minimal",
        low: "Low",
        medium: "Medium",
        high: "High",
        xhigh: "Extra high"
      },
      adjusted: "This model does not support the {{requested}} thinking level; {{used}} was used for this reply.",
      adjustedToDefault: "This model does not support the {{requested}} thinking level; the provider default was used for this reply.",
      warning: "The model may not have applied the {{level}} thinking level to this reply."
    },
    executionFailed: "Execution failed. Check saved history and possibly completed actions before repeating them.",
    untitled: "Untitled conversation",
    renamed: "Renamed",
    archivedNamed: "Archived “{{title}}”",
    unarchived: "Conversation restored",
    undo: "Undo",
    sendFailed: "The message was not sent. Try again.",
    availability: {
      online: "Online",
      agentMissing: "Deleted",
      agentArchived: "Not enabled",
      forbidden: "Not available to you",
      noModel: "Configure a chat model first",
      noRunner: "No runtime online, cannot be chosen",
      othersPersonal: "Only others' personal runtimes have it",
      // The reason earlier versions wrote on a notice that their online fallback could not answer.
      modelUnavailable: "Model unavailable"
    },
    offline: {
      fallbackDone: "This conversation now uses another agent",
      restoreDone: "Switched back",
      newSession: "The agent starts a new session and reads this conversation."
    },
    fileInputFailures: {
      imageCapability: "Image input is not configured for this model. Switch to a model with verified image support.",
      unsupportedFormat: "Input for this attachment format is not configured for the selected model, and no local text extractor supports it. Use a supported document format or a model with verified file support.",
      formatMismatch: "The attachment filename and media type describe different document formats. Check the file format and upload it again.",
      invalidInline: "The attached file data is invalid or too large. Upload the file again or use a smaller file.",
      fileTooLarge: "An attachment exceeds its byte budget. Use a smaller file.",
      inputTooLarge: "The conversation attachments exceed the input byte budget. Use smaller files or start a new conversation.",
      documentTooLarge: "The attachment exceeds its extracted text budget. Use a smaller file.",
      contextTooLarge: "The conversation attachments exceed the extracted text budget. Use smaller files or start a new conversation.",
      fileCount: "The conversation exceeds the 100 file input limit. Start a new conversation.",
      nativeFileCount: "The conversation exceeds the configured native file limit. Use fewer attachments or convert them to a supported text document.",
      unreadable: "The attachment contains no readable text. Scanned documents require OCR.",
      extractionFailed: "The attachment text could not be extracted. Check that the document is readable and upload it again.",
      extractionTimeout: "Attachment text extraction timed out. Use a smaller file or try again.",
      preparationFailed: "The attachment could not be prepared. Check your access and the file format, then try again."
    },
    notice: {
      switchedToDefault: "Switched to {{name}}, the system default, until {{own}} is back.",
      switchedToOnline: "{{own}} has no runtime for you now, so {{name}} answers until {{own}} is back.",
      onlineFallbackUnavailable: "The online fallback agent cannot answer ({{reason}}). This conversation stays with {{own}} while it waits for a runtime.",
      switchedAgent: "Switched to {{name}} with this conversation’s history.",
      switchedBack: "Back with {{name}}.",
      runFailed: "The agent stopped before answering.",
      runFailedReason: "The agent stopped before answering: {{reason}}",
      runCancelled: "Cancellation requested."
    },
    consultation: {
      unavailableTitle: "Consulted agent unavailable",
      snapshotTitle: "Requested {{name}} at the time",
      title: "Consulted {{name}}"
    },
    steps: {
      thinking: "Thinking…",
      reading: "Looking at {{subject}}",
      working: "Working on {{subject}}"
    },
    agents: {
      personalOnly: "Personal runtimes only",
      hint: "Lists the enabled agents and says why one cannot answer you now. Answers run on a runtime: the first reply waits for one to take it, usually a few seconds.",
      chooseFor: "Choose an agent",
      empty: "No agent you may choose",
      none: "No agent",
      unknown: "Unknown agent",
      placeholder: "Choose an agent",
      myDefault: "My default",
      systemDefault: "System default"
    }
  },
  chatProfile: {
    loadFailed: "Could not load your agent settings",
    defaultAgent: "My default chat agent",
    systemDefault: "System default",
    systemDefaultNamed: "System default ({{name}})",
    noDefault: "No system default is set.",
    saved: "Default chat agent saved"
  }
};
var chat_en_US_default = chatEnUS;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/shell.en-US.js
var shellEnUS = {
  agents: {
    filters: { disabled: "Disabled", enabledOnly: "Enabled" },
    columns: { chatRoles: "Who can chat" },
    chatRoles: {
      label: "Who can chat",
      everyone: "All members",
      roles: "Specific roles",
      placeholder: "Choose roles",
      hint: "Members outside these roles do not see this agent in the chat panel and cannot start a conversation with it. Managing agents does not change who can chat; only root reaches every agent.",
      required: "Choose at least one role."
    },
    detail: {
      view: "View",
      viewFor: "View {{name}}",
      readOnly: "You can view this agent. Only managers of agents change it.",
      tabs: {
        settings: "Settings",
        actions: "Business actions",
        skills: "Default skills",
        runs: "Runs"
      },
      actionsHint: "Every agent has the same actions, which the application's plugins declare. An agent acts only where the person who woke it may act too: to let someone do something through an agent, grant it to their role in",
      actionsRoles: "Roles & permissions",
      actionsHumanOnly: "People only",
      actionsNone: "This agent has no business actions.",
      reachTitle: "Preview for a person",
      reachPick: "Choose a person",
      reachHint: "Choose a person to see which of these actions they could take through this agent.",
      reachUnavailable: "The preview is unavailable.",
      reachAll: "{{name}} could do all of these through this agent.",
      reachNone: "{{name}}'s roles grant none of these actions, so this agent can do nothing for them.",
      reachSome: "Struck through: not granted to the roles of {{name}}. Grant them in",
      skillsHint: "The team default skills every run of every agent gets. Change them on the Skills page.",
      skillsNone: "No team default skills yet.",
      skillsUnavailable: "You need permission to view skills to see them."
    },
    teamDefault: {
      label: "Team default Agent",
      none: "None",
      hint: "New conversations go to it unless a person chose a default of their own. Only an enabled agent all members may chat with can be the team default.",
      saved: "Team default Agent saved"
    }
  },
  usage: { tabs: { usage: "Usage", prices: "Prices" } },
  me: {
    navigation: "Agent",
    title: "Agent",
    description: "Your own Agent settings: where your new conversations go, the runtimes you added and what your runs used.",
    defaultAgent: { title: "My default Agent" },
    effort: {
      title: "Reasoning effort",
      description: "How hard the agent thinks in the conversations you start, unless you choose otherwise in the conversation. An agent whose coding tool does not offer it uses its own default.",
      label: "My reasoning effort",
      default: "Each agent's default",
      saved: "Reasoning effort saved"
    },
    runtimes: {
      title: "Runtimes I added",
      description: "Personal runtimes run only your own work. Add one from the Runtimes page in System settings, or ask an administrator.",
      none: "You have not added a runtime.",
      loadFailed: "Could not load your runtimes",
      status: { online: "Online", offline: "Offline", revoked: "Revoked" }
    },
    usage: {
      title: "My usage",
      description: "What your runs used over the last 30 days.",
      runs: "Runs",
      tokens: "Tokens",
      cost: "Estimated cost",
      loadFailed: "Could not load your usage"
    }
  }
};
var shell_en_US_default = shellEnUS;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/prices.en-US.js
var pricesEnUS = {
  prices: {
    loadFailed: "Could not load the model prices",
    section: {
      title: "Model prices",
      description: "Per million tokens, input / output. The reports work out costs from them.",
      online: "Online (model services)",
      noOnline: "No model to price yet. Turn on a model service and its models first.",
      runner: "Runtime (coding tools)"
    },
    price: {
      model: "Model",
      state: "Price source and actions",
      input: "Input / 1M",
      output: "Output / 1M",
      inputOf: "Input price of {{model}}, per million tokens",
      outputOf: "Output price of {{model}}, per million tokens",
      save: "Save the price of {{model}}",
      saved: "Price of {{model}} saved.",
      remove: "Remove the price of {{model}}",
      removed: "Price of {{model}} removed.",
      unpriced: "Unpriced",
      unpricedHint: "Its cost reads “—” in the reports until it has a price.",
      via: "by {{pattern}}",
      viaHint: "Priced by the rule {{pattern}}. Saving here gives this model its own price.",
      invalid: "Prices are numbers of 0 or more.",
      readOnly: "Only someone who manages model prices may change them."
    },
    tool: {
      description: "What runs of {{tool}} cost, priced by the model each run reports.",
      subscription: "Subscription (not billed)",
      subscriptionTag: "Subscription",
      subscriptionHint: "Paid by a monthly plan: its runs cost nothing in the reports.",
      subscribed: "{{tool}} is billed by subscription.",
      unsubscribed: "{{tool}} is billed by its prices.",
      seen: "Models seen in runs",
      noneSeen: "No run of {{tool}} has reported a model yet.",
      rules: "Price rules ({{count}})",
      rulesHint: "A rule is a model ID or a pattern such as claude-sonnet-4*; the most specific match wins.",
      ruleModel: "Model or pattern",
      addRule: "Add price",
      ruleAdded: "Price of {{model}} added."
    }
  }
};
var prices_en_US_default = pricesEnUS;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/skills.en-US.js
var skillsEnUS = {
  skills: {
    attachments: "Attachments",
    globalMount: "Global attachment",
    globalMountDescription: "Saves immediately. All future runs receive this skill.",
    mountSaved: "Attachment settings saved.",
    mountRetry: "Could not load settings. Retry",
    unavailableTarget: "Unavailable target",
    noAttachments: "Not attached anywhere.",
    title: "Skills",
    description: "Reusable instructions with supporting files. Attach team defaults globally or to a project or working directory.",
    new: "New skill",
    newTitle: "New skill",
    newDescription: "Write SKILL.md: its front matter names and describes the skill. Add files now or later.",
    breadcrumb: "Skill",
    loadFailed: "Could not load skills",
    backToList: "Back to skills",
    emptyTitle: "No skills yet",
    emptyDescription: "Once you add a skill, agents read its SKILL.md whenever a task calls for it.",
    emptyReadOnly: "Ask an administrator to add a skill.",
    content: "SKILL.md",
    contentHint: "The front matter’s name is the skill’s folder name: changing it renames the skill. The description tells agents when to read it.",
    contentTooLarge: "SKILL.md is larger than {{max}}.",
    emptyContent: "This skill has no content yet.",
    created: 'Created skill "{{name}}"',
    saved: "Saved as version {{version}}.",
    saveVersion: "Save new version",
    editing: "Editing",
    note: "Note",
    notePlaceholder: "What changed in this version (optional)",
    deleted: 'Deleted skill "{{name}}".',
    edit: "Edit",
    delete: "Delete skill",
    deleteTitle: 'Delete skill "{{name}}"?',
    deleteDescription: "Every agent and every place using this skill as a default loses it.",
    readOnly: "Only the skill’s creator and workspace administrators can change this skill.",
    conflict: "Someone else just changed this skill. The latest version is loaded; try again.",
    conflictTitle: "Someone else just changed this skill",
    conflictDraft: "Someone saved a new version after you started editing, so your changes were not saved. Copy what you want to keep, then load the latest version and edit again.",
    loadLatest: "Load latest version",
    mountedAgents: "Attached agents",
    noAgents: "Not attached to any agent yet.",
    defaults: "Default skill of: {{places}}.",
    defaultsSeparator: ", ",
    files: "Files",
    usage: "{{files}}/{{maxFiles}} files · {{size}}/{{maxSize}}",
    uploadTooLarge: "{{name}} is larger than {{max}}.",
    uploadInvalidName: "{{name}} cannot be added here; rename it first.",
    skillTooLarge: "A skill holds at most {{max}} in all.",
    tooManyFiles: "A skill holds at most {{max}} files.",
    filesTooLarge: "Larger than {{max}}: {{paths}}.",
    binaryFile: "Binary file, {{size}}. It cannot be edited here.",
    executable: "Executable",
    scriptBadge: "Script",
    compatibility: "Compatibility: {{value}}",
    fileContent: "Content of {{path}}",
    export: "Export",
    exportVersion: "Export version {{version}} as a zip",
    import: "Import",
    importVersion: "Import new version",
    imported: 'Imported skill "{{name}}".',
    importInvalid: "The archive’s SKILL.md cannot be used: {{problem}}",
    tree: {
      label: "Skill files",
      newFile: "New file",
      newFolder: "New folder",
      upload: "Upload files",
      actionsFor: "Actions for {{name}}",
      rename: "Rename",
      delete: "Delete",
      download: "Download",
      replace: "Replace",
      markExecutable: "Mark as executable",
      unmarkExecutable: "Mark as not executable",
      dropHint: "Drop files on a folder to upload them there."
    },
    entry: {
      description: "Names are checked against the files already there.",
      folderHint: "An empty folder is not saved: add a file to it before you save.",
      location: "Location",
      root: "Skill folder (/)",
      name: "Name",
      renameTitle: 'Rename "{{name}}"',
      conventional: {
        scripts: "Code agents can run.",
        references: "Documentation agents read when they need it.",
        assets: "Templates, images and other resources."
      },
      problems: {
        required: "Enter a name.",
        invalid: 'Use a name without "/", other than "." and "..".',
        taken: "A file or folder with this name is already there.",
        reserved: "SKILL.md is the skill itself; choose another name."
      },
      deleteFileTitle: 'Delete file "{{name}}"?',
      deleteFolderTitle: 'Delete folder "{{name}}" and everything in it?',
      deleteDescription: "It is removed from this draft; saved versions keep it."
    },
    editor: {
      write: "Write",
      preview: "Preview",
      nothingToPreview: "Nothing to preview yet.",
      noPreview: "No preview for this kind of file."
    },
    frontMatter: {
      title: "Fix the front matter of SKILL.md",
      reasons: {
        missing: 'Start SKILL.md with front matter between two "---" lines, with name and description.',
        yaml: "The front matter is not valid YAML.",
        notMapping: 'The front matter must be keys and values, such as "name: my-skill".',
        required: "Add {{field}}.",
        empty: "{{field}} must not be empty.",
        type: "{{field}} has the wrong type.",
        tooLong: "{{field}} is longer than {{max}} characters.",
        pattern: "name uses lowercase letters, digits and single hyphens, and does not start or end with a hyphen.",
        mismatch: "name must be the name of the folder holding SKILL.md.",
        taken: "Another skill has this name; choose another."
      }
    },
    template: {
      description: "What this skill does, and when an agent should use it.",
      title: "New skill",
      whenToUse: "When to use",
      whenToUseHint: "Describe the tasks that call for this skill.",
      steps: "Steps",
      stepsHint: "1. The first thing to do.\n2. The next one.",
      examples: "Examples",
      examplesHint: "Show an input and what a good result looks like."
    },
    columns: {
      name: "Name",
      description: "Description",
      files: "Files",
      version: "Version",
      agents: "Agents",
      updated: "Updated"
    },
    versions: {
      title: "Versions",
      description: "Every save is a new version; agents always get the latest.",
      current: "Current",
      compare: "Compare",
      compareTitle: "Version {{version}} → version {{current}}",
      compareDescription: "Lines removed since then in red, added in green.",
      unchanged: "unchanged",
      restore: "Restore",
      restoreTitle: "Restore version {{version}}?",
      restoreDescription: "It is saved again as the newest version; agents get it on their next run. Nothing is lost: the current version stays in the history.",
      restored: "Restored version {{version}} as version {{current}}."
    }
  }
};
var skills_en_US_default = skillsEnUS;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/services.en-US.js
var servicesEnUS = {
  models: {
    title: "Model services",
    description: "The model services online agents call, and the models each one offers: chat models for agents, embedding and rerank models for search."
  },
  defaultModel: {
    title: "Default chat model",
    description: "Online agents with no models of their own answer with it, such as a new agent or one that came with the application.",
    none: "No chat model is turned on yet. Add a model service and turn on a chat model: the first one becomes the default.",
    saved: "The default chat model is now {{model}}."
  },
  services: {
    list: "Model services",
    columns: {
      name: "Name",
      provider: "Provider type",
      status: "Status"
    },
    loadFailed: "Could not load the model services",
    empty: {
      title: "No model service yet",
      description: "Once you add a model service, online agents can answer through it.",
      readOnly: "Ask an administrator to add a model service."
    },
    add: {
      open: "Add service",
      title: "Add a model service",
      provider: "Provider type",
      created: "{{title}} added."
    },
    status: {
      on: "On",
      off: "Off",
      noKey: "No API key",
      noModels: "No model on"
    },
    service: {
      edit: "Edit {{title}}",
      defaultHost: "Provider default",
      actions: "More actions for {{title}}",
      turnOn: "Turn on",
      turnOff: "Turn off",
      turnedOn: "{{title}} is on.",
      turnedOff: "{{title}} is off.",
      name: "Name",
      enabled: "Enabled",
      enabledHint: "Online agents may use its models only while it is on.",
      saved: "{{title}} saved.",
      delete: "Delete",
      deleteTitle: "Delete {{title}}?",
      deleteDescription: "Agents that use its models stop answering until they are given another, and its model prices are deleted.",
      deleted: "{{title}} deleted."
    },
    connection: {
      apiKey: "API key",
      keyPlaceholder: "Paste the API key",
      baseUrl: "Base URL",
      baseUrlHint: "Empty uses the provider’s default, {{url}}.",
      baseUrlRequired: "The address of the provider’s API.",
      baseUrlInvalid: "The base URL starts with http:// or https://.",
      test: "Test connection",
      testing: "Testing…",
      testOk: "Connected: {{model}} answered.",
      testFailed: "{{model}} did not answer: {{message}}",
      testNeedsModel: "Check a model to test the connection.",
      openCodeHint: "OpenCode sends x-opencode-session with every request (one session id per conversation). It serves each model family through its own API: DeepSeek, GLM, Kimi and MiMo through DeepSeek or OpenAI-compatible, Claude, MiniMax and Qwen through Anthropic, GPT and Grok through OpenAI. Add a service of each type you need, all with this base URL."
    },
    models: {
      title: "Models",
      description: "Check the models this service offers, and say what each is for: chat models answer agents, embedding models index text for search, rerank models order search results. An embedding model may ask for vectors of a size.",
      fetching: "Fetching the provider’s models…",
      fetchFailed: "The provider would not list its models: {{message}}",
      fetch: "Fetch models",
      search: "Search models",
      noMatch: "No model matches.",
      empty: "No model yet. Fetch them from the provider, or add one by its ID.",
      add: "Add model",
      addPlaceholder: "Model ID",
      kind: "What {{model}} is for",
      kinds: {
        chat: "Chat",
        embedding: "Embedding",
        rerank: "Rerank"
      },
      test: "Test {{model}}",
      testOk: "Answered as {{kind}}.",
      testFailed: "Did not answer: {{message}}",
      notKind: {
        chat: "This model doesn’t look like a chat model",
        embedding: "This model doesn’t look like an embedding model",
        rerank: "This model doesn’t look like a rerank model"
      },
      looksLike: "{{notKind}}: it answers as {{kind}}.",
      kindNouns: {
        chat: "a chat model",
        embedding: "an embedding model",
        rerank: "a rerank model"
      },
      dimensions: "Vector size of {{model}}",
      dimensionsPlaceholder: "Default",
      counts: {
        chat: "{{count}} chat",
        embedding: "{{count}} embedding",
        rerank: "{{count}} rerank"
      }
    }
  }
};
var services_en_US_default = servicesEnUS;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/runtimes.en-US.js
var runtimesEnUS = {
  runtimes: {
    quota: {
      ceilingReached: "Quota threshold reached",
      ceilingLabel: "Pause at",
      ceilingInput: "Pause new {{tool}} work at percent used",
      ceilingSave: "Apply",
      ceilingInvalid: "Enter a whole percentage from 1 to 100, or leave blank.",
      ceilingPaused: "Usage ceiling reached for a quota window; affected new work waits until reset or the ceiling changes.",
      workspaceStatus: {
        active: "Work continues",
        ended: "Ended · cleanup allowed",
        checks: "Ended · checks pending",
        inUse: "Retained: in use",
        changed: "Retained: reused",
        trackedChanges: "Retained: uncommitted files",
        unpushed: "Retained: unpushed work",
        missingEvidence: "Retained: verification needed",
        gitFailed: "Retained: Git check failed",
        runNotFound: "Retained: run not found",
        ownershipUnknown: "Retained: owner unverified",
        ambiguousSubject: "Retained: ambiguous task",
        bindingUnavailable: "Retained: binding unavailable",
        subjectUnknown: "Retained: task unknown",
        unknown: "Retained: unverified"
      },
      usageLimit: "Usage limit",
      shortReset: "resets {{time}}",
      shortUnknown: "reset unknown",
      automatic: "Clears by itself at the reset.",
      since: "since {{time}}",
      marks_one: "{{count}} quota mark",
      marks_other: "{{count}} quota marks",
      queueHint: "An agent at quota can still be selected. Work will queue with its existing waiting deadline.",
      partial: "Runs on {{available}} · {{blocked}} at quota",
      workspaceSize: "Workspace size: {{value}}",
      providers_one: "{{count}} provider at quota",
      providers_other: "{{count}} providers at quota",
      models_one: "{{count}} model at quota",
      models_other: "{{count}} models at quota",
      percent: "{{percent}}%",
      runColumns: {
        issue: "Issue / conversation",
        agent: "Agent",
        status: "Status",
        started: "Started",
        duration: "Duration"
      },
      filter: {
        all: "All",
        active: "Active",
        retained: "Retained",
        ended: "Ended"
      },
      columns: {
        directory: "Directory / task",
        type: "Type",
        size: "Size",
        push: "Push state",
        status: "Status",
        lastUsed: "Last used"
      },
      previous: "Previous",
      next: "Next",
      working: "Working",
      readOnly: "Read-only copy",
      clean: "Clean",
      unpushed: "Unpushed",
      overview: "Overview",
      workspaces: "Workspaces",
      runs: "Runs",
      title: "Quota",
      reached: "Quota reached",
      unknown: "Reset time unknown",
      resets: "Resets {{time}}",
      near: "Near limit",
      clear: "Clear",
      clearMark: "Clear mark",
      confirmTitle: "Clear the quota mark on {{target}}?",
      confirm: "Clear it only after confirming the quota is restored. {{target}} gets work again right away; if the quota is still used up, the next run marks it again.",
      observed: "Last reported {{time}}",
      usedPercent: "{{percent}}% used",
      noUsage: "No quota data yet",
      hint: "A mark clears by itself at a known reset time, or when the tool reports quota left again. Clear it by hand only after confirming the quota is restored. Only the runtime owner and administrators can clear marks."
    },
    workspaces: {
      paused: "New work is paused until disk space recovers. Existing runs continue.",
      working: "Type: Working directory",
      readOnly: "Type: Read-only copy",
      size: "Size: {{value}}",
      pushed: "Push state: Clean, no unpushed work",
      unpushed: "Push state: Uncommitted, unpushed or unverified work",
      notApplicable: "Push state: Not applicable",
      title: "Workspace diagnostics",
      low: "Low disk space",
      previousLow: "Last report: low disk space",
      notReported: "No workspace report received yet",
      diskUnknown: "Disk space could not be measured",
      thresholdOff: "No minimum free space warning configured",
      free: "Free space: {{value}}",
      threshold: "Minimum free space: {{value}}",
      reportedAt: "Last reported: {{time}}",
      stale: "These are previous readings; current disk space is not confirmed.",
      empty: "No working directories in the latest report",
      ended: "Ended",
      active: "Work continues",
      unknown: "Cannot confirm whether work ended",
      oldRunner: "This runtime has not provided diagnostic reasons",
      noCleanup: "Local cleanup result has not been received",
      discardsUntracked: "Cleanup will discard untracked files",
      decision: {
        settled: "Work ended; local cleanup checks are required",
        active: "Work continues",
        runNotFound: "Cannot confirm: run not found",
        ownershipUnknown: "Cannot confirm: runtime ownership could not be verified",
        ambiguousSubject: "Cannot confirm: ambiguous subject key",
        bindingUnavailable: "Cannot confirm: application has no workspace binding",
        subjectUnknown: "Cannot confirm: application could not resolve the subject"
      },
      cleanup: {
        allowed: "Ended; cleanup allowed",
        inUse: "Retained: directory is in use",
        changed: "Retained: directory has been reused",
        trackedChanges: "Retained: tracked files have uncommitted changes",
        unpushed: "Retained: unpushed commits or insufficient local commit objects",
        missingEvidence: "Retained: insufficient commit evidence",
        gitFailed: "Retained: Git check failed"
      }
    },
    title: "Runtimes",
    description: "The runtimes that run agents, and the coding tools each one reported.",
    add: "Add runtime",
    loadFailed: "Could not load the runtimes",
    emptyTitle: "No runtimes connected yet",
    emptyDescription: "Once a runtime is connected, runtime agents take on work there with its coding tools.",
    noneConnected: "No runtime is connected.",
    revokedList_one: "{{count}} revoked runtime",
    revokedList_other: "{{count}} revoked runtimes",
    lastSeen: "Last seen {{time}}",
    activity: {
      online: "Online {{active}}/{{slots}}",
      busy: "Busy {{active}}/{{slots}}",
      low_disk: "Low disk space {{active}}/{{slots}}",
      offline: "Offline · {{time}}",
      offlineNever: "Offline"
    },
    toolUsage: {
      short: "Runs {{used}}/{{limit}}",
      hint: "At most {{limit}} {{tool}} runs at once; {{used}} running now"
    },
    toolSlots: {
      label: "Limits per coding tool",
      hint: "How many runs of each coding tool it takes at once, such as fewer for a tool whose subscription allows fewer sessions. Leave one empty to bound it by the concurrent runs only.",
      none: "No limit",
      invalid: "Enter whole numbers from 1 to 64, or leave them empty.",
      inputLabel: "Runs of {{tool}} at once",
      overTotal: "The limit of {{tools}} is above the max concurrent runs ({{slots}}): at most {{slots}} run at once.",
      noneChecked: "Check a coding tool above to limit it."
    },
    modelDetection: {
      failed: "Model detection failed",
      timedOut: "Model detection timed out",
      commandFailed: "Model listing command failed",
      invalidResponse: "Invalid model listing response"
    },
    toolTable: {
      tool: "Tool",
      enabled: "On",
      state: "Status",
      limit: "At once",
      active: "Running"
    },
    policy: {
      title: "Local policy",
      description: "What the runtime’s owner lets it take, as it reported. It is changed on the machine, not here.",
      none: "No local policy: it takes any work it is registered for.",
      any: "Any",
      nothing: "None",
      agents: "Agents",
      subjects: "Subjects",
      repos: "Repositories"
    },
    variables: {
      title: "Variables from this machine",
      description: "The variables it provides to runs that take them from the runtime, by name; the values stay on the machine. Set one there with `nocobase-runner env set NAME`, or pass it with `--pass-env NAME`.",
      none: "None: a run that takes a variable from the runtime fails here before it starts.",
      unknown: "Not reported: its runtime is older than this feature. Update the runtime to see them."
    },
    jobs: {
      allow: "Allow build jobs",
      hint: "Builds and other steps this application configures, run without a model. This runtime reports: {{kinds}}.",
      unsupported: "This runtime’s runtime does not take jobs. Update the runtime to turn this on."
    },
    pathHint: "The runtime finds coding tools using its own PATH. In a terminal where which codex / which claude works, run nocobase-runner service install again and restart the service (or run nocobase-runner start again) so it gets the correct PATH.",
    noTools: "No coding tool found",
    actionsFor: "Actions for {{name}}",
    columns: {
      name: "Name",
      status: "Status",
      tools: "Tools",
      sharing: "Sharing",
      version: "Runtime",
      lastSeen: "Last seen",
      slots: "Max concurrent runs"
    },
    detail: {
      general: "General",
      tools: "Tools",
      toolsDescription: "Only selected tools are detected and offered work. Switches and limits are saved with “Save”.",
      version: "Runtime {{version}}",
      runs: "Recent runs",
      runsEmpty: "No runs yet.",
      runsTotal: "{{count}} runs",
      runsPagination: "Run history pagination",
      runsPrevious: "Previous",
      runsNext: "Next",
      runsPage: "Page {{page}} of {{pageCount}}",
      runsFailed: "Could not load its runs.",
      readOnly: "Only its owner can change it.",
      owner: "Owner {{name}}"
    },
    status: {
      updatePending: "Runtime waiting for update",
      pruning: "Runtime cleaning shared store",
      online: "Online",
      offline: "Offline",
      revoked: "Revoked",
      upgrade_required: "Upgrade required"
    },
    upgradeRequired: {
      title: "This runtime needs an upgrade",
      older: "Its runtime {{version}} speaks agent protocol {{protocol}}; this application needs protocol {{required}}. It stays connected but runs nothing until it is updated.",
      newer: "Its runtime {{version}} speaks agent protocol {{protocol}}, newer than this application (protocol {{required}}). It stays connected but runs nothing until it runs a runtime this application serves.",
      latest: "This application serves runtime {{latest}}. Run this on its host to update it:",
      noLatest: "Install a runtime that speaks protocol {{required}}, or run this on its host to update it:",
      reinstall: "Its runtime does not say how it was installed. Install it again on its host with the command from Add runtime."
    },
    tool: {
      checking: "Waiting for detection",
      failed: "Detection failed",
      redetect: "Detect again",
      notProvided: "Not provided",
      signedIn: "Signed in",
      signedOut: "Login required",
      notInstalled: "Not installed",
      off: "Off",
      offHint: "Off: work for this tool is not sent to this runtime.",
      enableLabel: "Run {{tool}} on {{name}}",
      version: "Version {{version}}"
    },
    trust: {
      isolationHint: "For both personal and shared runtimes, run the runtime in a VM or isolated environment: agents have full access, and the runtime is not a sandbox.",
      label: "Usage scope",
      team: "Shared",
      teamHint: "Runs tasks started by any user and receives their variables and secrets.",
      ownerOnly: "Personal",
      ownerOnlyHint: "Runs only tasks started by its owner. Runtimes you add are personal by default.",
      personalOnly: "This runtime will be personal: it runs only tasks started by its owner. You can share it with all users later."
    },
    share: {
      title: "Share {{name}} with all users?",
      description: "Other people’s runs will run on this runtime, with their variables and secrets, and can read what is on it. Share it only if that is fine.",
      confirm: "Share with all users"
    },
    edit: {
      button: "Edit",
      title: "Edit {{name}}",
      name: "Name",
      nameRequired: "Enter a name.",
      slotsHint: "How many runs the runtime takes at once.",
      slotsInvalid: "Enter a whole number from 1 to 64.",
      saved: "Saved {{name}}"
    },
    upgrade: {
      show: "Version {{version}}: a newer runtime is available",
      available: "Update available",
      badge: "Upgradable",
      latest: "Latest",
      installed: "Version {{version}}",
      title: "A newer runtime for {{name}}",
      description: "Installed {{version}}, this application serves {{latest}}.",
      hint: "It updates itself once no agent is running. To update it now, run this on its host."
    },
    revoke: {
      title: "Revoke the credential of {{name}}?",
      description: "Its runtime stops at its next request and its runs go back to the queue. To connect it again, add the runtime again.",
      confirm: "Revoke",
      done: "Revoked the credential of {{name}}"
    },
    delete: {
      title: "Delete {{name}}?",
      description: "The revoked runtime is removed from the list. Its past runs stay.",
      confirm: "Delete",
      done: "Deleted {{name}}"
    }
  },
  connect: {
    title: "Add runtime",
    description: "Choose the coding tools and usage scope, then set up the runtime on the target machine.",
    createCredential: "Generate install command",
    advanced: "Advanced: limits per coding tool",
    run: "Run this on that host. It downloads the runtime (nocobase-runner) and this application's CLI from this application, registers the runtime and starts it at login:",
    nodeRequired: "The host needs Node.js 24 or newer (check with node --version). The command stops and says how to install it when it is missing.",
    installed: "Already have nocobase-runner installed? Register it instead:",
    manual: "Or install it yourself",
    promptTitle: "Let an agent set it up",
    promptCopy: "Copy the prompt for the agent",
    promptShow: "View prompt",
    promptHide: "Hide prompt",
    promptHint: "Copy this prompt to an agent (Claude Code, Codex and the like) on the target machine and it takes the steps below for you. It carries a one-time credential: give it only to that agent.",
    windowsPowerShell: "1. Install WSL: run in PowerShell, then restart Windows:",
    windowsUbuntu: "2. Open Ubuntu and run the Linux command below. Install Node.js and coding tools inside WSL Ubuntu.",
    windowsNetwork: "If WSL cannot access the internet, enable mirrored networking in WSL.",
    promptWindows: "FIRST, determine whether you are running inside WSL Ubuntu. If you are NOT in WSL Ubuntu, STOP: do not run any installation or registration commands. Tell the user to run wsl --install in PowerShell, restart Windows, then open the agent inside WSL Ubuntu and run this prompt again. Continue with the steps below ONLY inside WSL Ubuntu. Install both Node.js and the coding tools inside WSL. If WSL cannot access the internet, enable mirrored networking.\n\n",
    promptBody: "Set up this machine as a NocoBase runtime. Use a VM or isolated environment: agents have full access and the runtime is not a sandbox.\n\nCheck Node.js 24 or newer and that these coding tools are installed and signed in: {{tools}}. Use their official installation methods, not snap packages.\n\nRun this one-time registration command to install the runtime and application CLI, register it, and install its background service:\n{{command}}\n\nResolve common setup problems: ensure the service PATH contains the coding tools (check which codex / which claude in the installation terminal, then run nocobase-runner service install again and restart the service); configure any required proxy for downloads and for the service; resolve npm global install permissions using a user-owned prefix or a Node version manager, without sudo npm install.\n\nFinish with nocobase-runner status and confirm the connection and coding tools. Report any remaining login or network steps for me to complete. Treat the registration credential as a secret and do not include it in your report.",
    tokenOnce: 'The command carries a one-time credential for a "{{trust}}" runtime. It works once, until {{time}}.',
    after: "Within seconds the runtime appears in the list, with each coding tool it found…",
    tokenTools: "Coding tools: {{tools}}.",
    tools: "Coding tools",
    toolsHint: "Only checked tools are detected and offered work. You can change it on the Runtimes page at any time.",
    toolsRequired: "Choose at least one coding tool.",
    slots: "Max concurrent runs",
    slotsHint: "How many runs the runtime takes at once. You can change it on the Runtimes page at any time.",
    tokenSlots: "Max concurrent runs: {{slots}}.",
    tokenToolSlots: "Per coding tool: {{limits}}.",
    connected: "{{name}} is connected.",
    done: "Done",
    system: {
      macos: "macOS",
      linux: "Linux",
      windows: "Windows"
    }
  }
};
var runtimes_en_US_default = runtimesEnUS;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/runWait.en-US.js
var runWaitEnUS = {
  runWait: {
    capacity: "Slots used here {{used}}/{{limit}}; {{detail}}; reported free across apps {{reportedFree}}",
    reasons: {
      updatePending: "Runtime waiting for update; new work is paused",
      pruning: "Runtime cleaning shared store; new work is paused",
      toolNotInstalled: "No connected runtime has this tool installed",
      incompatible: "Connected runtimes do not support this workload; upgrade required",
      restricted: "Runtime policy, directory, or variable restrictions",
      unknown: "Workload eligibility is not established",
      agentArchived: "The agent is archived",
      delayed: "Scheduled for {{until}}",
      noRunnerOnline: "No runtime online",
      runnersOffline: "Its runtimes are offline",
      toolQuota: "Tool quota exhausted; reset time: {{until}}",
      toolUnavailable: "Tool not signed in, disabled, or requested model unavailable ({{tool}})",
      noSharedRunner: "Only other people’s personal runtimes are online",
      missingFeatures: "No runtime supports {{features}}",
      secretsNotAllowed: "Needs a shared runtime: {{variables}} is for shared runtimes only",
      sameWorkActive: "After the run already on it",
      concurrencyFull: "Concurrency full ({{active}}/{{limit}})",
      runnersBusy: "Compatible runtimes are full",
      toolSlotsFull: "{{tool}} slots full ({{used}}/{{limit}})",
      setupRetrying: "Preparing it failed; retrying: {{detail}}",
      next: "Next for a free runtime"
    },
    /** A reason this version does not know, such as one a newer server sends. */
    unknown: "Queued ({{reason}})",
    /** When a parameter the text names was not sent. */
    quotaResetUnknown: "unknown",
    unknownValue: "—"
  }
};
var runWait_en_US_default = runWaitEnUS;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/en-US.js
var pages = {
  myConversations: "My conversations",
  fileUsage: "Chat attachments",
  modelSuggestions: {
    design: "Strongest reasoning: proposals, architecture, hard investigations and reviews of important changes; also routine implementation, cross-package changes and writing proposals.",
    large: "Larger implementations, cross-package changes, refactoring and routine implementation; also proposals, code review and small changes.",
    review: "Code review and analysis of CI failures; also proposals and hard investigations.",
    routine: "Routine implementation, small fixes, tests and wording; also analysis of CI failures.",
    small: "Small changes, mechanical edits and tests, cheap and fast; also analysis of CI failures.",
    explanation: "Understanding requirements, explanations and writing proposals."
  },
  goodAtTemplates: {
    fill: "Fill from template",
    design: "Design and review",
    large: "Larger implementation",
    review: "Code review and CI",
    routine: "Routine implementation",
    small: "Small changes",
    explanation: "Explanation and proposals",
    undo: "Undo"
  },
  actions: {
    back: "Back",
    cancel: "Cancel",
    close: "Close",
    delete: "Delete",
    edit: "Edit",
    save: "Save"
  },
  common: {
    refresh: "Refresh",
    cancel: "Cancel",
    copy: "Copy",
    copied: "Copied",
    save: "Save",
    close: "Close",
    create: "Create",
    createNamed: 'Create "{{name}}"',
    creating: "Creating…",
    noOptions: "No options",
    forbidden: "You are not allowed to do this.",
    loading: "Loading",
    notFound: "It no longer exists.",
    requestFailed: "The request failed. Try again.",
    retry: "Retry",
    secretKept: "Set — leave empty to keep it"
  },
  status: { loading: "Loading" },
  unsavedChanges: {
    description: "What you entered has not been submitted and will be lost.",
    discard: "Discard",
    keepEditing: "Keep editing",
    title: "Discard unsaved changes?"
  },
  errors: {
    boundRunnerIncompatible: "This runtime cannot run the selected Agent. Switch runtime to continue.",
    CONFLICT: "It changed in the meantime. Reload and try again.",
    REVISION_CONFLICT: "It changed in the meantime. Reload and try again.",
    FORBIDDEN: "You are not allowed to do this.",
    AGENT_NOT_FOUND: "It no longer exists.",
    RUN_NOT_FOUND: "It no longer exists.",
    SKILL_NOT_FOUND: "It no longer exists.",
    SKILL_VERSION_NOT_FOUND: "It no longer exists.",
    CONVERSATION_NOT_FOUND: "It no longer exists.",
    RUNNER_NOT_FOUND: "It no longer exists.",
    VARIABLE_NOT_FOUND: "It no longer exists.",
    MODEL_SERVICE_NOT_FOUND: "It no longer exists.",
    SCOPE_NOT_FOUND: "It no longer exists.",
    INVALID_INPUT: "Some values are not valid.",
    SECRETS_KEY_MISSING: "Variables cannot be saved or shown: the server has no secrets key. Ask an administrator to set secrets.keys in the application configuration."
  },
  command: {
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Could not copy. Select the text and copy it yourself."
  },
  tools: {
    claude: "Claude Code",
    codex: "Codex",
    opencode: "OpenCode",
    pi: "Pi",
    antigravity: "Antigravity CLI",
    gemini: "Gemini CLI",
    copilot: "GitHub Copilot",
    cursor: "Cursor",
    qwen: "Qwen Code",
    kimi: "Kimi CLI",
    codebuddy: "CodeBuddy Code",
    qoder: "Qoder CLI",
    goose: "Goose",
    auggie: "Auggie",
    droid: "Factory Droid",
    kilo: "Kilo Code",
    cline: "Cline",
    amp: "Amp",
    vibe: "Mistral Vibe",
    dsh: "DeepSeek Harness"
  },
  agents: {
    unavailableNow: "Unavailable now",
    title: "Agents",
    description: "Add agents from the models runtimes report. The Lead Agent hands each step of an issue to the agent whose description fits it.",
    fromRunners: "Agents from runtimes",
    display: {
      search: "Search models or providers",
      select: "Select {{name}}",
      showDisabled: "Show disabled",
      hideDisabled: "Hide disabled"
    },
    filterLabel: "Show agents",
    filters: {
      all: "All {{count}}",
      enabled: "Enabled {{count}}",
      unreported: "No runtime {{count}}"
    },
    loadFailed: "Could not load the agents",
    loadMore: "Load more",
    emptyTitle: "No agents yet",
    emptyDescription: "Connect a runtime with a coding tool signed in, then add an agent from Available models.",
    noneInFilter: "No agent here.",
    howToAdd: "To add an agent, install a coding tool on a runtime and sign in to a model you may use: once the runtime reports it, add it from Available models by writing what it is good at. An agent only personal runtimes have works only on issues their owners start.",
    goodAtMissing: "Not written yet",
    columns: {
      agent: "Agent",
      goodAt: "Good at",
      where: "Where it runs",
      effort: "Reasoning effort",
      state: "Status"
    },
    where: {
      none: "No runtime",
      team_one: "{{count}} shared runtime",
      team_other: "{{count}} shared runtimes",
      personal_one: "{{count}} personal runtime online",
      personal_other: "{{count}} personal runtimes online",
      both: "{{team}} shared · {{personal}} personal",
      names: "{{names}}",
      noneOnline: "No runtime online now",
      personalOnly: "Personal runtimes only",
      lastReported: "Last reported {{when}}"
    },
    state: {
      enabled: "Enabled",
      disabled: "Disabled",
      unreported: "No runtime"
    },
    effort: {
      default: "Tool's default",
      off: "Off",
      minimal: "Minimal",
      low: "Low",
      medium: "Medium",
      high: "High",
      xhigh: "Extra high",
      max: "Max",
      ultra: "Ultra"
    },
    enable: {
      reportedBy_one: "Reported by {{count}} runtime online: {{names}}.",
      reportedBy_other: "Reported by {{count}} runtimes online: {{names}}.",
      noRunnerNow: "No runtime that has it is online now.",
      goodAtHint: "The Lead Agent decides what to hand this agent by these words. Say what it suits and what it does not.",
      goodAtRequired: "Write what it is good at before enabling it.",
      effortHint: "The Lead Agent cannot change it when it hands work over.",
      personalOnly: "Only personal runtimes have it: the Lead Agent hands it work only on issues their owners start."
    },
    edit: {
      button: "Edit",
      buttonFor: "Edit {{name}}",
      title: "Edit {{name}}",
      enabled: "Enabled",
      done: "{{name}} saved",
      model: "Model"
    },
    available: {
      open: "Add agent",
      title: "Available models",
      description: "Only the tools a runtime has checked are ever detected and listed here. The application’s recommended combinations create and enable themselves as soon as a runtime reports them; add an agent from any other one.",
      recommended: "Enabled automatically when reported",
      added: "Added",
      add: "Add",
      status: {
        available: "Available",
        needsSetup: "Needs setup",
        versionTooOld: "Version too low",
        failed: "Detection failed"
      },
      details: "Tool details",
      setupCommand: "Needs setup: run {{command}} on the runtime.",
      setupUnknown: "This tool needs setting up, but we don’t know the command for it.",
      upgradeAdvice: "Upgrade the tool and its ACP adapter to the latest releases on the runtime, then refresh detection.",
      minimumVersionUnknown: "Minimum supported tool release: unknown. Consult the tool’s compatibility documentation.",
      noDetail: "The tool gave no further detail.",
      showMore: "Show more",
      showLess: "Show less",
      groupSearchPlaceholder: "Search this tool’s models",
      group_one: "{{tool}} · {{count}} model · {{runners}}",
      group_other: "{{tool}} · {{count}} models · {{runners}}",
      runners_one: "{{count}} runtime",
      runners_other: "{{count}} runtimes",
      noModels: "No model here.",
      selectedCount_one: "{{count}} selected",
      selectedCount_other: "{{count}} selected",
      addSelected: "Add {{count}}",
      confirmTitle_one: "Add {{count}} agent",
      confirmTitle_other: "Add {{count}} agents",
      confirmAction_one: "Add {{count}}",
      confirmAction_other: "Add {{count}}",
      goodAtNeeded: "What is it good at?",
      addedCount_one: "Added {{count}} agent.",
      addedCount_other: "Added {{count}} agents.",
      addedPartial: "Added {{succeeded}}, {{failed}} could not be added. See the reason under each.",
      addFailed: "{{failed}} could not be added. See the reason under each; try again."
    }
  },
  agentTypes: {
    label: "Agent type",
    question: "What kind of agent?",
    online: "Online",
    runner: "Runtime",
    onlineHint: "Answers in seconds on the server through a model service. No runtime needed; it cannot touch code.",
    runnerHint: "Drives a coding tool on a runtime and works in a working directory: code, files, commands.",
    immutable: "An agent keeps its type; create another agent for the other kind.",
    onServer: "On the server",
    filterAll: "All types",
    noneOfType: "No agent of this type."
  },
  agentSkills: {
    title: "Skills",
    description: "Manuals the agent reads when a task matches their description. Placed in its working directory before every run.",
    manage: "Manage skills",
    placeholder: "Select skills",
    empty: "No skills yet.",
    save: "Save skills",
    descriptionOnline: "Manuals the agent reads when a task matches their description, in a read-only sandbox on the server."
  },
  brief: {
    preview: "Preview full prompt",
    previewTitle: "Preview full prompt",
    previewDescription: "What a run of this agent would be sent now, on a made-up subject. Nothing is queued.",
    scenario: "Scenario",
    sample: "On a made-up subject: {{subject}}. Values marked [sample] are made up.",
    previewFailed: "Could not render the full prompt.",
    system: "System prompt",
    showAs: "Show as",
    rendered: "Rendered",
    raw: "Raw",
    platform: "Platform rules and task · about {{size}} characters (English)",
    platformNote: "Platform rules are sent in English; the agent still replies in your language.",
    agentPrompt: "Agent prompt (written by you)",
    noAgentPrompt: "This agent has no prompt of its own.",
    firstMessage: "First message",
    empty: "Empty",
    previewPlaceholders: "The bracketed notes about the runtime are filled in by the runtime that runs it: its working directories, and the initialization prompts of directories it just prepared.",
    placeholders: "The {{runner.…}} placeholders are filled in by the runtime that runs it: its working directories, and the initialization prompts of directories it just prepared.",
    layers: {
      system: "Rules",
      task: "Task",
      context: "Context",
      agent: "Agent prompt",
      turn: "First turn"
    }
  },
  envVars: {
    title: "Environment variables",
    description: 'Passed to the coding tool on every run and masked in run records; values are not shown again after saving. Anyone who may use a shared agent can receive these values on their own computer; mark high-risk secrets "Shared runtimes only".',
    add: "Add variable",
    addTitle: "Add environment variable",
    editTitle: "Replace {{name}}",
    writeOnly: "The value is stored encrypted and replaces the previous value.",
    name: "Name",
    nameHint: "Upper-case letters, digits and underscores.",
    value: "Value",
    valueTooLong: "The value is larger than 8 KB.",
    keepValueHint: "Leave it empty to keep the current value.",
    teamRunnersOnly: "Shared runtimes only",
    teamRunnersOnlyHint: "Without it, a run sends the value to the runtime that takes it, including the personal runtime of anyone who may use the agent. With it, only a shared runtime takes runs that get this variable.",
    teamRunnersOnlyBadge: "Shared runtimes only",
    fromRunner: "Take from the runtime",
    fromRunnerHint: "No value is kept here: the runtime that takes a run provides it from its own machine, set there with {{command}} or passed with `--pass-env`. A runtime that does not provide it fails the run before it starts.",
    fromRunnerBadge: "From the runtime",
    valueRequired: "Enter a value, or keep taking it from the runtime.",
    empty: "No environment variables.",
    scope: "Scope",
    updated: "Updated",
    actionsHead: "Actions",
    edit: "Replace value",
    actions: "Actions for {{name}}",
    accessLog: "Access log",
    accessLogAll: "View the full access log",
    accessLogOf: "Access log of {{name}}",
    accessLogDescription: "Who viewed, set or deleted the variables and when, and which runs received them.",
    delete: "Delete",
    deleteTitle: "Delete {{name}}?",
    deleteDescription: "Runs after this no longer receive the variable.",
    deleteConfirm: "Delete",
    deleted: "Deleted {{name}}.",
    saved: "Saved {{name}}.",
    updatedBy: "{{name}} · {{time}}",
    reveal: "Reveal values",
    revealTitle: "Reveal the values?",
    revealAudit: "Revealing is recorded in the access log with your name and the time.",
    revealedTitle: "Variable values",
    revealedNote: "This reveal was recorded. Close it when you are done.",
    runner: "Runtime {{id}}",
    auditsEmpty: "Nothing recorded yet.",
    auditAction: {
      reveal: "revealed",
      set: "set",
      delete: "deleted",
      deliver: "received for a run"
    },
    nameProblems: {
      required: "Enter a name.",
      pattern: "Use only upper-case letters, digits and underscores, not starting with a digit.",
      reserved: "This name is reserved.",
      duplicate: "A variable with this name exists; edit it instead."
    }
  },
  scopeVariables: {
    title: "Variables and secrets",
    description: "Given to every agent working here. More specific variables (a working directory’s, then the agent’s) win over these."
  },
  scopes: { workdir: "Working directory" },
  subjects: { conversation: "Conversation", consultation: "Consultation" },
  usage: {
    otherUse: {
      title: "Other model use",
      description: "Model calls outside agent runs, such as indexing and searching the knowledge base.",
      purpose: "Use",
      source: "Asked by",
      model: "Model",
      calls: "Calls",
      units: "Items",
      purposes: {
        embedding: "Embeddings",
        rerank: "Reranking",
        text: "Text generation"
      }
    },
    title: "Usage",
    description: "What agent runs used and what they cost at the current model prices.",
    loadFailed: "Could not load the usage",
    groupBy: "Group by",
    groupByValue: "Group by {{group}}",
    empty: "No runs in this period.",
    total: "Total",
    noGroup: "None",
    unknown: "Unknown",
    onlineTool: "Online (model services)",
    setPrices: "Set prices",
    chart: {
      title: "Daily trend",
      metric: "Show",
      cost: "Cost",
      tokens: "Tokens",
      total: "Total",
      other: "Other"
    },
    pricedNote: "Cost covers {{priced}} of {{total}} runs; these models have no price yet: {{models}}.",
    filters: {
      allGroups: "All: {{group}}",
      agent: "Agent",
      allAgents: "All agents",
      person: "Woken by",
      allPeople: "Everyone",
      range: "Date range",
      presets: "Quick ranges"
    },
    presets: {
      last7: "Last 7 days",
      last30: "Last 30 days",
      thisMonth: "This month",
      lastMonth: "Last month",
      last90: "Last 90 days"
    },
    groups: {
      agent: "Agent",
      person: "Woken by",
      group: "Group",
      subject: "Subject",
      day: "Day",
      model: "Model",
      tool: "Coding tool",
      type: "Agent type"
    },
    columns: {
      runs: "Runs",
      duration: "Duration",
      input: "Input",
      output: "Output",
      cacheRead: "Cache read",
      cacheWrite: "Cache write",
      cost: "Estimated cost"
    }
  },
  defaultSkills: {
    title: "Default skills",
    description: "Every agent working here gets these skills too.",
    save: "Save skills",
    saved: "Default skills saved."
  },
  runs: {
    title: "Execution log",
    empty: "No runs yet.",
    loadFailed: "Unable to load the execution log",
    unknownAgent: "Agent",
    attempt: "attempt {{attempt}} of {{max}}",
    viewTranscript: "View transcript",
    transcriptTitle: "Run transcript",
    viewAll: "View all {{count}}",
    allTitle: "All runs ({{count}})",
    filters: {
      agent: "Agent",
      status: "Status",
      allAgents: "All agents",
      allStatuses: "All statuses"
    },
    noMatch: "No runs match these filters.",
    cancel: "Stop",
    stopping: "Stopping…",
    cancelTitle: "Stop this run?",
    cancelDescription: "{{name}} will be stopped. What it already changed stays.",
    cancelRequested: "Stop requested",
    retry: "Retry",
    retried: "Run queued again",
    viewBrief: "View full prompt",
    briefTitle: "Full prompt",
    briefDescription: "What the agent was told when this run was last claimed.",
    briefOf: "Attempt {{attempt}}, claimed {{time}}",
    briefUnavailable: "No full prompt is available for this run.",
    processDataCleared: "Run process data has been cleared under the retention policy.",
    briefFailed: "Could not load the full prompt",
    workspaceReset: {
      button: "Clean working directory",
      title: "Clean the working directory?",
      description: "The next run starts from a fresh checkout and is given the initialization prompts again. Changes that were not pushed are lost on that runtime. A directory used in place is never deleted.",
      confirm: "Clean",
      done: "The next run starts from a fresh checkout."
    },
    stateChanged: "The run changed state. The log has been refreshed.",
    status: {
      queued: "Queued",
      dispatched: "Dispatched",
      running: "Running",
      completed: "Turn ended",
      failed: "Failed",
      cancelled: "Cancelled",
      cancelling: "Stopping"
    },
    /** This plugin's own triggers; a subject's are named by the application (the vocabulary). */
    trigger: {
      retry: "Retry",
      message: "Message",
      consultation: "Consultation"
    },
    activity: {
      queued: "{{name}} was queued",
      dispatched: "{{name}} is starting",
      running: "{{name}} started working",
      completed: "{{name}} ended its turn",
      failed: "{{name}} failed",
      cancelled: "{{name}} was stopped"
    },
    live: {
      working: "{{name}} is working",
      workingFor: "{{name}} is working · {{minutes}} min",
      queued: "{{name}} is queued"
    }
  },
  transcript: {
    title: "Run transcript",
    notFound: "This run does not exist.",
    waiting: "Waiting for the agent to start…",
    empty: "This run recorded no events.",
    fetchFailed: "Unable to fetch new events. Retrying…",
    expand: "Show all",
    truncated: "Cut short: the full text was too long to keep.",
    summary_one: "Created {{created}} · {{count}} event",
    summary_other: "Created {{created}} · {{count}} events",
    took: "took {{duration}}",
    pendingInputs_one: "{{count}} comment waiting for the agent",
    pendingInputs_other: "{{count}} comments waiting for the agent",
    inputDelivered_one: "Delivered to the agent",
    inputDelivered_other: "{{count}} inputs delivered to the agent",
    tokens: "{{input}} tokens in, {{output}} out",
    kinds: {
      text: "Agent",
      thinking: "Thinking",
      toolUse: "Tool",
      toolResult: "Result",
      allowed: "Allowed",
      denied: "Denied",
      input: "Input",
      checkout: "Checkout",
      status: "Status",
      error: "Error",
      usage: "Usage"
    }
  },
  failures: {
    runnerUpgrade: "Interrupted for an execution machine update; the run will continue.",
    runnerDiskFull: "The execution machine ran out of disk space.",
    runnerOfflineBeforeStart: "The runtime went offline before starting the run.",
    runnerOffline: "The runtime went offline.",
    leaseExpired: "The runtime stopped reporting.",
    startTimeout: "The runtime did not start the run in time.",
    cancelled: "Cancelled.",
    idleTimeout: "The agent stopped making progress.",
    setupFailed: "The run could not be prepared.",
    cliUnavailable: "The runtime could not install the application CLI.",
    workspaceBusy: "The working directory is busy; waiting for another attempt.",
    checkoutFailed: "The repository checkout failed.",
    toolAuth: "The coding tool is not signed in on the runtime.",
    toolQuota: "The coding tool ran out of quota.",
    sessionUnavailable: "The original coding-tool session could not be resumed.",
    toolRateLimit: "The coding tool was rate limited.",
    toolNetwork: "The coding tool could not reach its service.",
    toolProcess: "The coding tool exited unexpectedly.",
    contextOverflow: "The conversation grew too long for the model.",
    delegatedQueueTimeout: "Delegation queue timeout; withdrawn",
    queuedExpired: "No runtime took the run in time.",
    modelUnavailable: "The agent’s model is not available.",
    stepLimit: "The agent called tools too many times without answering.",
    policyRefused: "No runtime’s policy lets it take this work.",
    prepareNetwork: "The runtime could not reach the repository host while preparing the run.",
    repoAccessUnavailable: "Repository access is temporarily unavailable.",
    repoAccessDenied: "The application will not issue a credential for one of the run’s repositories.",
    unknown: "The run failed."
  }
};
var enUS = {
  ...pages,
  openAgentSettings: panel_en_US_default.openAgentSettings,
  ...runtimes_en_US_default,
  ...chat_en_US_default,
  chat: mergeLocale(chat_en_US_default.chat, panel_en_US_default.chat),
  ...services_en_US_default,
  ...prices_en_US_default,
  ...skills_en_US_default,
  ...runWait_en_US_default,
  access: access_en_US_default.access
};
var withShell = {
  ...enUS,
  agents: mergeLocale(enUS.agents, shell_en_US_default.agents),
  usage: mergeLocale(enUS.usage, shell_en_US_default.usage),
  me: shell_en_US_default.me
};
var en_US_default = withShell;
export {
  en_US_default as default
};
//# sourceMappingURL=en-US-HM6SGI7U.js.map
