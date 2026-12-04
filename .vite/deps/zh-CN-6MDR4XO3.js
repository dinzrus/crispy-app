import {
  mergeLocale
} from "./chunk-RS4OEFQQ.js";
import "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/shared/locales/access.zh-CN.js
var accessZhCN = {
  access: {
    section: "AI",
    businessSection: "AI",
    businesses: {
      agents: {
        title: "Agent 和技能",
        description: "Agents 以及它们使用的技能。",
        actions: {
          edit: {
            title: "管理 Agent 和技能",
            description: "修改 Agent 的设置、技能和环境变量，归档、恢复和删除 Agent，编辑技能。授予 Agent 的能力不能超出自己的权限",
            related: "管理 Agent 和技能（自己负责的 Agent 和自己创建的技能）",
            relatedLabel: "我负责的 Agent 和我创建的技能",
            relatedHint: "我是负责人的 Agent，以及我创建的技能",
            all: "管理 Agent 和技能（全部）"
          }
        }
      }
    },
    settings: {
      agents: {
        agents: "Agent",
        services: "模型服务",
        runners: "运行环境",
        skills: "技能",
        prices: "用量"
      }
    },
    actions: { read: "查看", manage: "管理" },
    humanOnly: {
      servicesManage: "管理模型服务会写入服务商密钥，只能由人操作。"
    },
    keyScopes: {
      agents: {
        title: "Agent",
        description: "查看 Agent、技能和运行；管理 Agent 和技能，取消和重试运行。"
      },
      runners: {
        title: "运行环境",
        description: "查看运行环境和注册令牌；管理运行环境。"
      },
      prices: {
        title: "用量",
        description: "查看所有运行的用量和用于估算成本的模型价格；修改价格。"
      },
      services: {
        title: "模型服务",
        description: "查看模型服务及其提供的模型，不含密钥。"
      }
    }
  }
};
var access_zh_CN_default = accessZhCN;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/chat.zh-CN.js
var chatZhCN = {
  chat: {
    thinking: {
      levels: {
        "provider-default": "默认",
        none: "关闭",
        minimal: "极低",
        low: "低",
        medium: "中",
        high: "高",
        xhigh: "超高"
      },
      adjusted: "当前模型不支持「{{requested}}」思考等级，本次回复使用了「{{used}}」。",
      adjustedToDefault: "当前模型不支持「{{requested}}」思考等级，本次回复使用了厂商默认设置。",
      warning: "模型可能未在本次回复中应用「{{level}}」思考等级。"
    },
    executionFailed: "执行失败。再次执行前请查看已保存历史，核对可能已完成的操作。",
    untitled: "未命名对话",
    renamed: "标题已修改",
    archivedNamed: "已归档“{{title}}”",
    unarchived: "对话已恢复",
    undo: "撤销",
    sendFailed: "消息没有发出，请重试。",
    availability: {
      online: "在线",
      agentMissing: "已删除",
      agentArchived: "未启用",
      forbidden: "你无权使用",
      noModel: "请先配置聊天模型",
      noRunner: "暂无运行环境，选不了",
      othersPersonal: "只有别人的个人运行环境能运行",
      modelUnavailable: "模型不可用"
    },
    offline: {
      fallbackDone: "这条对话已改用其他 Agent",
      restoreDone: "已切回",
      newSession: "Agent 会开一个新会话，重新读这条对话。"
    },
    fileInputFailures: {
      imageCapability: "所选模型尚未配置图片输入能力，请切换已确认支持图片的模型。",
      unsupportedFormat: "所选模型尚未配置此格式的文件输入能力，当前也没有适用的文本提取器。请换用支持的文档格式，或已确认支持此类文件的模型。",
      formatMismatch: "附件的文件名与内容类型不一致，请检查文件格式后重新上传。",
      invalidInline: "附件数据无效或过大，请重新上传或使用更小的文件。",
      fileTooLarge: "单个附件大小超出限制，请使用更小的文件。",
      inputTooLarge: "会话附件总大小超出限制，请缩小文件或新建会话。",
      documentTooLarge: "附件提取出的文字超出限制，请拆分文档或使用更小的文件。",
      contextTooLarge: "会话附件的文字总量超出限制，请缩小文件或新建会话。",
      fileCount: "会话文件输入已超过 100 个，请新建会话。",
      nativeFileCount: "附件数量超出文件输入限制，请减少附件，或改用可提取文字的文档。",
      unreadable: "附件中没有可读取的文字。纯图片或扫描文档需要先做 OCR 文字识别。",
      extractionFailed: "无法提取附件文字，请检查文档是否损坏或受密码保护，然后重新上传。",
      extractionTimeout: "附件文字提取超时，请使用更小的文件或稍后重试。",
      preparationFailed: "无法准备附件，请检查文件访问权限和格式后重试。"
    },
    notice: {
      switchedToDefault: "已临时改用系统默认的 {{name}}，等 {{own}} 恢复后可以切回。",
      switchedToOnline: "{{own}} 现在没有你能用的运行环境，先由 {{name}} 回答，等 {{own}} 恢复后可以切回。",
      onlineFallbackUnavailable: "在线兜底 Agent 暂时无法回答（{{reason}}），这条对话仍由 {{own}} 等待可用的运行环境。",
      switchedAgent: "已切换到 {{name}}，保留此对话的历史。",
      switchedBack: "已切回 {{name}}。",
      runFailed: "Agent 没有回复就停止了。",
      runFailedReason: "Agent 没有回复就停止了：{{reason}}",
      runCancelled: "已请求取消。"
    },
    consultation: {
      unavailableTitle: "咨询对象不可见",
      snapshotTitle: "当时请求的对象：{{name}}",
      title: "咨询了 {{name}}"
    },
    steps: {
      thinking: "正在思考…",
      reading: "正在查 {{subject}}",
      working: "正在执行 {{subject}}"
    },
    agents: {
      personalOnly: "仅个人运行环境",
      hint: "列出已启用的 Agent，你现在用不了的会写明原因。回答跑在运行环境上，第一条回复要等运行环境领取，通常十几秒。",
      chooseFor: "选择 Agent",
      empty: "没有你可以选择的 Agent",
      none: "没有 Agent",
      unknown: "未知 Agent",
      placeholder: "选择 Agent",
      myDefault: "我的默认",
      systemDefault: "系统默认"
    }
  },
  chatProfile: {
    loadFailed: "无法加载你的 Agent 设置",
    defaultAgent: "我的默认对话 Agent",
    systemDefault: "系统默认",
    systemDefaultNamed: "系统默认（{{name}}）",
    noDefault: "还没有设置系统默认。",
    saved: "默认对话 Agent 已保存"
  }
};
var chat_zh_CN_default = chatZhCN;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/shell.zh-CN.js
var shellZhCN = {
  agents: {
    filters: { disabled: "已停用", enabledOnly: "已启用" },
    columns: { chatRoles: "谁可以对话" },
    chatRoles: {
      label: "谁可以对话",
      everyone: "所有成员",
      roles: "指定角色",
      placeholder: "选择角色",
      hint: "不在这些角色里的成员在会话面板里看不到这个 Agent，也不能和它开始会话。管理 Agent 的权限不改变谁可以对话，只有 root 能和所有 Agent 对话。",
      required: "至少选择一个角色。"
    },
    detail: {
      view: "查看",
      viewFor: "查看 {{name}}",
      readOnly: "你可以查看这个 Agent，只有能管理 Agent 的人可以修改。",
      tabs: {
        settings: "设置",
        actions: "业务操作",
        skills: "默认技能",
        runs: "运行记录"
      },
      actionsHint: "所有 Agent 的业务操作都相同，由应用的插件声明。Agent 只在唤起它的人也有权限时执行：要让某人能通过 Agent 做某事，在这里给他的角色授权：",
      actionsRoles: "角色与权限",
      actionsHumanOnly: "只能由人做",
      actionsNone: "这个 Agent 没有业务操作。",
      reachTitle: "按人预览",
      reachPick: "选择一个人",
      reachHint: "选一个人，看他唤起这个 Agent 时能做其中哪些操作。",
      reachUnavailable: "暂时无法预览。",
      reachAll: "{{name}} 唤起这个 Agent 时，这些操作都能做。",
      reachNone: "{{name}} 的角色没有这些权限，这个 Agent 不能替他做任何事。",
      reachSome: "划掉的是 {{name}} 的角色没有的权限，可以去这里授权：",
      skillsHint: "每个 Agent 的每次运行都会带上的团队默认技能，在「技能」页修改。",
      skillsNone: "还没有团队默认技能。",
      skillsUnavailable: "需要查看技能的权限才能看到。"
    },
    teamDefault: {
      label: "团队默认 Agent",
      none: "不设置",
      hint: "成员没有选择自己的默认 Agent 时，新会话交给它。只有已启用、所有成员都能对话的 Agent 可以作为团队默认。",
      saved: "已保存团队默认 Agent"
    }
  },
  usage: { tabs: { usage: "用量", prices: "价格" } },
  me: {
    navigation: "Agent",
    title: "Agent",
    description: "你自己的 Agent 设置：新会话交给谁、你添加的运行环境，以及你的运行用量。",
    defaultAgent: { title: "我的默认 Agent" },
    effort: {
      title: "思考程度",
      description: "你发起的会话里 Agent 的思考程度，会话里另选的除外。编码工具不支持该程度的 Agent 使用它自己的默认值。",
      label: "我的思考程度",
      default: "各 Agent 的默认",
      saved: "已保存思考程度"
    },
    runtimes: {
      title: "我添加的运行环境",
      description: "个人运行环境只运行你自己的工作。可在系统设置的「运行环境」页添加，或请管理员添加。",
      none: "你还没有添加运行环境。",
      loadFailed: "无法加载你的运行环境",
      status: { online: "在线", offline: "离线", revoked: "已撤销" }
    },
    usage: {
      title: "我的用量",
      description: "你的运行在最近 30 天的用量。",
      runs: "运行次数",
      tokens: "Token",
      cost: "估算费用",
      loadFailed: "无法加载你的用量"
    }
  }
};
var shell_zh_CN_default = shellZhCN;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/panel.zh-CN.js
var agentChatZhCN = {
  openAgentSettings: "前往 Agent 设置",
  chat: {
    sharing: {
      related: "关联记录",
      title: "分享快照",
      description: "对方只能看到分享时的内容，不包含正在运行的整轮。再次分享可更新快照。",
      sensitive: "对话可能包含敏感信息，请仅分享给应当查看的人。",
      asOf: "截至 {{time}} 的分享",
      recipient: "选择应用用户（可多选）",
      share: "分享",
      update: "更新",
      revoke: "撤销",
      copy: "复制链接",
      copied: "链接已复制",
      copyFailed: "无法复制链接",
      none: "尚未分享给任何人。",
      failed: "无法读取或更新分享，请重试。",
      failedRecipients: "未能分享给：{{names}}。这些用户仍保留选中，可重试。",
      older: "加载更早的消息",
      empty: "此快照尚无已结束的轮次。"
    },
    thinking: {
      title: "思考等级",
      choose: "思考等级：{{level}}",
      useDefault: "改用厂商默认设置",
      levels: {
        "provider-default": "默认",
        none: "关闭",
        minimal: "极低",
        low: "低",
        medium: "中",
        high: "高",
        xhigh: "超高"
      },
      adjusted: "当前模型不支持「{{requested}}」思考等级，本次回复使用了「{{used}}」。",
      adjustedToDefault: "当前模型不支持「{{requested}}」思考等级，本次回复使用了厂商默认设置。",
      warning: "模型可能未在本次回复中应用「{{level}}」思考等级。"
    },
    webSearch: {
      title: "联网搜索",
      queryCount: "{{count}} 个搜索词",
      expand: "展开",
      collapse: "收起",
      toggle: "联网搜索",
      unsupported: "请选择支持联网搜索的模型。",
      searching: "正在搜索…",
      completed: "已获取来源",
      unverified: "搜索未经核验",
      unverifiedNotice: "服务返回了回答，但未提供搜索证据；无法核验是否实际联网搜索、信息时效或来源。",
      partial: "部分搜索失败",
      failed: "搜索不可用",
      cancelled: "搜索已取消",
      interrupted: "搜索已中断",
      timeout: "搜索超时。",
      unavailable: "搜索暂时不可用。",
      noEvidence: "未返回可验证的网络证据。",
      sources: "来源"
    },
    retrySaving: "重试保存",
    cancel: "取消",
    editMessage: "编辑",
    copyMessage: "复制",
    refreshReply: "重新生成",
    copyFailed: "无法复制消息。",
    resendConfirm: "重新发送",
    resend: {
      rejected: "消息未重新发送，已保留编辑内容。",
      unknown: "重新发送的结果未知，请先刷新历史并等待，再决定是否重试；消息可能已经接收。",
      needsSync: "消息已接收，但历史尚未同步。请刷新历史，不要再次发送。"
    },
    contextFailed: "无法读取所选上下文或发送消息，请检查当前页面后重试。",
    approval: {
      request: "此工具需要您批准后才能执行。",
      approve: "批准",
      deny: "拒绝",
      denied: "已拒绝执行工具。",
      failed: "审批结果尚未确认，请刷新已保存消息后再试。"
    },
    feedback: {
      sending: "正在发送…",
      waiting: "等待 Agent 响应…",
      thinking: "正在思考…",
      stopping: "已请求停止，等待 Agent 确认结束…",
      completed: "已完成。",
      cancelled: "已取消。再次执行前请核对可能已完成的操作。",
      failed: "响应失败。请先查看历史，再决定是否重新发送。",
      unknown: "结果或历史保存尚未确认。请刷新历史后再决定是否重新发送。",
      effectReview: "部分操作可能已完成，再次执行前请核对结果。"
    },
    executionFailed: "执行失败。再次执行前请查看已保存历史，核对可能已完成的操作。",
    historicalReadOnly: "历史会话仅供查看，请新建聊天以继续。",
    connectionUnknown: "连接已中断，结果待确认。请刷新已保存历史后决定是否再次发送。",
    allowAnother: "允许再次发送（可能重复）",
    refreshHistory: "刷新历史",
    title: "Agent 对话",
    ask: "问 Agent",
    launcher: "打开 Agent",
    closeLauncher: "关闭 Agent",
    close: "关闭",
    expand: "全屏",
    restoreSize: "恢复为侧栏",
    openPage: "全屏打开",
    openInPanel: "在侧栏中打开",
    more: "更多",
    newConversation: "新对话",
    untitled: "未命名对话",
    rename: "改标题",
    renameHint: "{{title}}（点击改标题）",
    archive: "归档",
    unarchive: "取消归档",
    you: "我",
    agentGone: "已删除的 Agent",
    anyAgent: "Agent",
    loadFailed: "无法加载这条对话",
    notFound: "这条对话无法打开",
    notFoundDescription: "它可能已不存在，或者属于别人。",
    emptyTitle: "{{name}} 能帮你做什么？",
    emptyDescription: "可以问任何问题，也可以直接描述要安排的工作。当前页面会作为上下文一起发送。",
    noAgent: "没有你可以对话的 Agent。请管理员启用一个，或者连接一个运行环境。",
    chooseAgent: "在下方选择要对话的 Agent。想每次都从同一个 Agent 开始，可以在个人资料里设置默认 Agent。",
    messages: "消息",
    olderMessages: "更早的消息",
    sources: {
      panel: "对话面板"
    },
    availability: {
      online: "在线",
      agentMissing: "已删除",
      agentArchived: "未启用",
      forbidden: "你无权使用",
      noModel: "请先配置聊天模型",
      noRunner: "暂无运行环境，选不了",
      othersPersonal: "只有别人的个人运行环境能运行",
      modelUnavailable: "模型不可用"
    },
    reasoning: {
      title: "推理过程",
      thinking: "正在思考…"
    },
    reply: {
      writing: "正在输入…",
      interrupted: "回复在这里中断了。"
    },
    offline: {
      agentMissing: "{{name}} 已不存在",
      agentArchived: "{{name}} 未启用",
      forbidden: "你已无权使用 {{name}}",
      noModel: "请先配置聊天模型",
      noRunner: "{{name}} 暂时没有在线的运行环境",
      othersPersonal: "只有别人的个人运行环境能运行 {{name}}，请连接你自己的运行环境",
      modelUnavailable: "{{name}} 的模型不可用，请联系管理员",
      kept: "消息已保存，它能回复时会处理。",
      fallback: "这条对话改用其他 Agent",
      usingDefault: "这条对话暂时由 {{name}} 代替 {{own}} 回答。",
      restore: "切回 {{own}}"
    },
    fileInputFailures: {
      imageCapability: "所选模型尚未配置图片输入能力，请切换已确认支持图片的模型。",
      unsupportedFormat: "所选模型尚未配置此格式的文件输入能力，当前也没有适用的文本提取器。请换用支持的文档格式，或已确认支持此类文件的模型。",
      formatMismatch: "附件的文件名与内容类型不一致，请检查文件格式后重新上传。",
      invalidInline: "附件数据无效或过大，请重新上传或使用更小的文件。",
      fileTooLarge: "单个附件大小超出限制，请使用更小的文件。",
      inputTooLarge: "会话附件总大小超出限制，请缩小文件或新建会话。",
      documentTooLarge: "附件提取出的文字超出限制，请拆分文档或使用更小的文件。",
      contextTooLarge: "会话附件的文字总量超出限制，请缩小文件或新建会话。",
      fileCount: "会话文件输入已超过 100 个，请新建会话。",
      nativeFileCount: "附件数量超出文件输入限制，请减少附件，或改用可提取文字的文档。",
      unreadable: "附件中没有可读取的文字。纯图片或扫描文档需要先做 OCR 文字识别。",
      extractionFailed: "无法提取附件文字，请检查文档是否损坏或受密码保护，然后重新上传。",
      extractionTimeout: "附件文字提取超时，请使用更小的文件或稍后重试。",
      preparationFailed: "无法准备附件，请检查文件访问权限和格式后重试。"
    },
    notice: {
      switchedToDefault: "已临时改用系统默认的 {{name}}，等 {{own}} 恢复后可以切回。",
      switchedToOnline: "{{own}} 现在没有你能用的运行环境，先由 {{name}} 回答，等 {{own}} 恢复后可以切回。",
      onlineFallbackUnavailable: "在线兜底 Agent 暂时无法回答（{{reason}}），这条对话仍由 {{own}} 等待可用的运行环境。",
      switchedBack: "已切回 {{name}}。",
      runFailed: "Agent 没有回复就停止了。",
      runFailedReason: "Agent 没有回复就停止了：{{reason}}",
      runCancelled: "已请求取消。"
    },
    consultation: {
      title: "咨询了 {{name}}",
      question: "问题",
      answer: "回答",
      steps: "它的步骤",
      usage: "用了 {{input}} 个输入 token 和 {{output}} 个输出 token。",
      state: {
        running: "回答中…",
        completed: "已回答",
        failed: "失败",
        refused: "被拒绝"
      }
    },
    steps: {
      title: "步骤",
      waiting: "正在等运行环境接手…",
      starting: "正在开始…",
      thinking: "正在思考…",
      reading: "正在查 {{subject}}",
      working: "正在执行 {{subject}}",
      count_one: "{{count}} 步",
      count_other: "{{count}} 步",
      started: "Agent 正在回复。",
      finished: "Agent 回复完成。"
    },
    pending: {
      sending: "正在发送…",
      failed: "没有发出",
      retry: "重新发送",
      discard: "丢弃"
    },
    composer: {
      label: "发给 Agent 的消息",
      placeholder: "提问，或者描述要安排的工作…",
      hint: "Enter 发送，Shift+Enter 换行",
      runningHint: "正在执行，可以显式停止本次执行。",
      tooLong: "最多 {{max}} 个字。",
      send: "发送",
      stop: "停止",
      stopping: "正在停止…"
    },
    attachments: {
      attach: "添加文件",
      label: "下一条消息带上的文件",
      sent: "这条消息带上的文件",
      images: "图片",
      files: "文件",
      remove: "移除 {{name}}",
      uploading: "正在上传…",
      tooLarge: "超过 {{max}}",
      failed: "上传失败",
      tooMany: "每条消息最多 {{max}} 个文件。",
      blocked: "移除上传失败的文件后才能发送。",
      waiting: "文件上传完后发送…",
      drop: "松开即可添加文件",
      preview: "查看 {{name}}",
      download: "下载 {{name}}",
      previous: "上一张",
      next: "下一张"
    },
    context: {
      label: "下一条消息带上的上下文",
      sent: "这条消息带上的上下文",
      filter: "筛选：{{filter}}",
      selection: "选中文字：“{{text}}”",
      remove: "移除上下文：{{label}}",
      inspect: "查看上下文：{{label}}",
      preview: "上下文：{{label}}"
    },
    modes: {
      online: "在线 Agent",
      runner: "运行环境 Agent",
      switchToOnline: "切换到在线 Agent",
      switchToRunner: "切换到运行环境 Agent"
    },
    agents: {
      models: "模型",
      defaultModel: "默认模型",
      runnerAgents: "Agents",
      modelPlaceholder: "选择模型",
      modelSwitch: "模型：{{name}} · {{service}}；选择模型或 Agent",
      modelOnlySwitch: "模型：{{name}} · {{service}}；选择模型",
      modelLoadFailed: "无法加载会话模型",
      modelChangeFailed: "无法确认模型切换结果",
      modelSearch: "搜索模型",
      noMatchingModels: "没有匹配的模型",
      modelHint: "选择与在线大模型对话。",
      mixedHint: "选择与在线大模型或运行环境中的 Agent 对话。",
      search: "搜索模型或 Agent",
      noResults: "没有匹配的模型或 Agent",
      switch: "Agent：{{name}}；选择其他 Agent",
      withStatus: "{{name}}，{{status}}",
      chatWith: "和谁对话",
      startWith: "换一个 Agent 开新对话",
      boundHint: "对话会一直跟着它的 Agent；换 Agent 会开一条新对话。",
      noneToChat: "没有你可以对话的 Agent",
      none: "没有 Agent",
      field: "Agent：{{name}}",
      unknown: "未知 Agent",
      placeholder: "选择 Agent",
      myDefault: "我的默认",
      systemDefault: "系统默认",
      personal: "仅个人运行环境",
      temporary: "临时",
      chatHint: "列出已启用的 Agent，并说明哪个现在无法回答你。在线 Agent 用应用的模型回答；其他 Agent 要等运行环境接手。"
    },
    history: {
      title: "对话历史",
      fold: "收起会话列表",
      unfold: "展开会话列表",
      search: "搜索对话",
      show: "显示",
      active: "进行中",
      archived: "已归档",
      agent: "Agent",
      allAgents: "全部 Agent",
      source: "来源",
      allSources: "全部来源",
      loadFailed: "无法加载对话",
      noMatch: "没有匹配的对话",
      noArchived: "没有已归档的对话",
      empty: "没有对话",
      more: "加载更多",
      unread: "有新回复",
      actions: "{{title}} 的操作",
      waiting: "等你处理",
      running: "进行中",
      recent: "最近",
      ownOnly: "只显示自己的会话。分享出去的会话对方只读。"
    },
    list: {
      label: "会话",
      archivedTitle: "已归档",
      back: "返回会话",
      all: "全部",
      filters: "显示",
      waiting_one: "需要我 {{count}}",
      waiting_other: "需要我 {{count}}",
      active_one: "进行中 {{count}}",
      active_other: "进行中 {{count}}",
      today: "今天",
      yesterday: "昨天",
      week: "本周",
      earlier: "更早",
      restore: "恢复",
      offline: "运行环境离线",
      needsMe: "需要我",
      working: "进行中",
      reply: "新回复",
      failed: "出错了",
      confirm: "等你回答"
    },
    loading: "加载中",
    retry: "重试",
    errors: {
      forbidden: "你没有权限执行此操作。",
      notFound: "它已不存在。",
      requestFailed: "请求失败，请重试。"
    },
    transcript: {
      waiting: "等待 Agent 开始…",
      empty: "这次运行没有记录任何事件。",
      fetchFailed: "无法获取新事件，正在重试…",
      expand: "展开全部",
      truncated: "已截断：完整内容过长，未能保留。",
      events: "运行记录",
      inputDelivered: "{{count}} 条输入已送达 Agent",
      tokens: "输入 {{input}} token，输出 {{output}} token",
      kinds: {
        text: "Agent",
        thinking: "思考",
        toolUse: "工具",
        toolResult: "结果",
        allowed: "已允许",
        denied: "已拒绝",
        input: "输入",
        checkout: "检出",
        status: "状态",
        error: "错误",
        usage: "用量"
      }
    },
    backToList: "返回列表",
    showDetails: "显示详情",
    hideDetails: "隐藏详情",
    detailsTitle: "会话详情",
    sessionDetails: "会话",
    runtime: "运行环境",
    agent: "Agent",
    started: "开始",
    usageTitle: "用量",
    relatedWork: "关联工作",
    unlink: "取消关联",
    unlinkFailed: "取消关联失败。",
    expandPanel: "展开为宽面板",
    restorePanel: "还原面板",
    delete: "删除",
    deleteDialog: {
      menu: "删除",
      title: "删除“{{title}}”？",
      description: "对话中的消息、文件和关联会永久删除，正在执行的运行将停止。关联记录会保留。此操作无法撤销。",
      cancel: "取消",
      confirm: "删除",
      done: "已删除“{{title}}”",
      body: "对话中的消息、文件和关联会永久删除，正在执行的运行将停止。关联记录会保留。此操作无法撤销。"
    },
    usage: {
      title: "用量",
      context: "上下文 {{used}} / {{size}} tokens（{{percent}}%）",
      window: "上下文窗口",
      input: "输入",
      cached: "缓存",
      output: "输出",
      cost: "费用"
    }
  }
};
var panel_zh_CN_default = agentChatZhCN;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/prices.zh-CN.js
var pricesZhCN = {
  prices: {
    loadFailed: "无法加载模型价格",
    section: {
      title: "模型价格",
      description: "按每百万 token 计，输入 / 输出。报表据此计算费用。",
      online: "在线（模型服务）",
      noOnline: "还没有可定价的模型。请先启用模型服务及其模型。",
      runner: "Runner（编码工具）"
    },
    price: {
      model: "模型",
      state: "价格来源与操作",
      input: "输入 / 百万",
      output: "输出 / 百万",
      inputOf: "{{model}} 每百万 token 的输入价格",
      outputOf: "{{model}} 每百万 token 的输出价格",
      save: "保存 {{model}} 的价格",
      saved: "已保存 {{model}} 的价格。",
      remove: "删除 {{model}} 的价格",
      removed: "已删除 {{model}} 的价格。",
      unpriced: "未定价",
      unpricedHint: "设置价格前，报表中它的费用显示为“—”。",
      via: "按 {{pattern}}",
      viaHint: "按规则 {{pattern}} 计价。在这里保存会给这个模型单独定价。",
      invalid: "价格必须是非负数。",
      readOnly: "只有可以管理模型价格的人能修改。"
    },
    tool: {
      description: "{{tool}} 运行的费用，按每次运行上报的模型计价。",
      subscription: "包月/订阅（不计费）",
      subscriptionTag: "订阅",
      subscriptionHint: "按月付费：报表中它的运行不计费用。",
      subscribed: "{{tool}} 已改为订阅计费。",
      unsubscribed: "{{tool}} 已改为按价格计费。",
      seen: "运行中出现的模型",
      noneSeen: "{{tool}} 的运行还没有上报过模型。",
      rules: "价格规则（{{count}}）",
      rulesHint: "规则是模型 ID 或 claude-sonnet-4* 这样的通配；最具体的匹配优先。",
      ruleModel: "模型或通配",
      addRule: "添加价格",
      ruleAdded: "已添加 {{model}} 的价格。"
    }
  }
};
var prices_zh_CN_default = pricesZhCN;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/skills.zh-CN.js
var skillsZhCN = {
  skills: {
    attachments: "挂载范围",
    globalMount: "全局挂载",
    globalMountDescription: "立即保存，之后所有项目的运行都会默认带上此技能。",
    mountSaved: "挂载设置已保存。",
    mountRetry: "无法加载设置，重试",
    unavailableTarget: "不可用的挂载位置",
    noAttachments: "尚未挂载。",
    title: "技能",
    description: "可复用的说明与配套文件，可挂为全局、项目或工作目录默认技能。",
    new: "新建技能",
    newTitle: "新建技能",
    newDescription: "编写 SKILL.md：文件头（front matter）给技能命名并描述它。文件可以现在或之后添加。",
    breadcrumb: "技能",
    loadFailed: "无法加载技能",
    backToList: "返回技能列表",
    emptyTitle: "还没有技能",
    emptyDescription: "添加技能后，Agent 会在任务需要时读取它的 SKILL.md。",
    emptyReadOnly: "请联系管理员添加技能。",
    content: "SKILL.md",
    contentHint: "文件头中的 name 就是技能的目录名，修改它会重命名技能；description 告诉 Agent 何时读取它。",
    contentTooLarge: "SKILL.md 超过 {{max}}。",
    emptyContent: "这个技能还没有内容。",
    created: "已创建技能“{{name}}”",
    saved: "已保存为第 {{version}} 版。",
    saveVersion: "保存新版本",
    editing: "编辑中",
    note: "备注",
    notePlaceholder: "这一版改了什么（可选）",
    deleted: "已删除技能“{{name}}”。",
    edit: "编辑",
    delete: "删除技能",
    deleteTitle: "删除技能“{{name}}”？",
    deleteDescription: "所有使用这个技能的 Agent，以及把它作为默认技能的地方，都会移除它。",
    readOnly: "只有技能的创建者和工作区管理员可以修改这个技能。",
    conflict: "这个技能刚被其他人修改了，已加载最新版本，请重新操作。",
    conflictTitle: "这个技能刚被其他人修改了",
    conflictDraft: "你打开编辑之后，有人保存了新版本，你的修改没有保存。可以先复制需要保留的内容，再加载最新版本重新编辑。",
    loadLatest: "加载最新版本",
    mountedAgents: "挂载的 Agent",
    noAgents: "还没有挂载到任何 Agent。",
    defaults: "作为默认技能用于：{{places}}。",
    defaultsSeparator: "、",
    files: "文件",
    usage: "{{files}}/{{maxFiles}} 个文件 · {{size}}/{{maxSize}}",
    uploadTooLarge: "{{name}} 超过 {{max}}。",
    uploadInvalidName: "{{name}} 不能放在这里，请先重命名。",
    skillTooLarge: "一个技能总共最多 {{max}}。",
    tooManyFiles: "一个技能最多 {{max}} 个文件。",
    filesTooLarge: "超过 {{max}}：{{paths}}。",
    binaryFile: "二进制文件，{{size}}，不能在这里编辑。",
    executable: "可执行",
    scriptBadge: "脚本",
    compatibility: "兼容性：{{value}}",
    fileContent: "{{path}} 的内容",
    export: "导出",
    exportVersion: "把版本 {{version}} 导出为 zip",
    import: "导入",
    importVersion: "导入新版本",
    imported: "已导入技能“{{name}}”。",
    importInvalid: "压缩包中的 SKILL.md 无法使用：{{problem}}",
    tree: {
      label: "技能文件",
      newFile: "新建文件",
      newFolder: "新建文件夹",
      upload: "上传文件",
      actionsFor: "{{name}} 的操作",
      rename: "重命名",
      delete: "删除",
      download: "下载",
      replace: "替换",
      markExecutable: "标记为可执行",
      unmarkExecutable: "取消可执行",
      dropHint: "把文件拖到文件夹上即可上传到该文件夹。"
    },
    entry: {
      description: "名称会与已有的文件比对检查。",
      folderHint: "空文件夹不会被保存：保存前请在其中添加文件。",
      location: "位置",
      root: "技能目录（/）",
      name: "名称",
      renameTitle: "重命名“{{name}}”",
      conventional: {
        scripts: "Agent 可以运行的代码。",
        references: "Agent 需要时读取的文档。",
        assets: "模板、图片等资源。"
      },
      problems: {
        required: "请输入名称。",
        invalid: "名称不能包含“/”，也不能是“.”或“..”。",
        taken: "这里已有同名的文件或文件夹。",
        reserved: "SKILL.md 是技能本身，请换一个名称。"
      },
      deleteFileTitle: "删除文件“{{name}}”？",
      deleteFolderTitle: "删除文件夹“{{name}}”及其中所有内容？",
      deleteDescription: "只从当前草稿中移除；已保存的版本仍保留它。"
    },
    editor: {
      write: "编辑",
      preview: "预览",
      nothingToPreview: "还没有可预览的内容。",
      noPreview: "这类文件无法预览。"
    },
    frontMatter: {
      title: "请修正 SKILL.md 的文件头",
      reasons: {
        missing: "SKILL.md 需以两行“---”之间的文件头开始，并包含 name 和 description。",
        yaml: "文件头不是有效的 YAML。",
        notMapping: "文件头必须是键值对，例如“name: my-skill”。",
        required: "请添加 {{field}}。",
        empty: "{{field}} 不能为空。",
        type: "{{field}} 的类型不正确。",
        tooLong: "{{field}} 超过 {{max}} 个字符。",
        pattern: "name 只能使用小写字母、数字和单个连字符，且不能以连字符开头或结尾。",
        mismatch: "name 必须与存放 SKILL.md 的文件夹同名。",
        taken: "已有其他技能使用这个名称，请换一个。"
      }
    },
    template: {
      description: "这个技能做什么，以及 Agent 应在什么时候使用它。",
      title: "新技能",
      whenToUse: "何时使用",
      whenToUseHint: "描述需要用到这个技能的任务。",
      steps: "步骤",
      stepsHint: "1. 第一步做什么。\n2. 接下来做什么。",
      examples: "示例",
      examplesHint: "给出一个输入，以及好的结果是什么样子。"
    },
    columns: {
      name: "名称",
      description: "描述",
      files: "文件",
      version: "版本",
      agents: "Agent",
      updated: "更新时间"
    },
    versions: {
      title: "版本",
      description: "每次保存都是一个新版本；Agent 总是使用最新版。",
      current: "当前",
      compare: "对比",
      compareTitle: "第 {{version}} 版 → 第 {{current}} 版",
      compareDescription: "此后删除的行为红色，新增的行为绿色。",
      unchanged: "未改动",
      restore: "回滚",
      restoreTitle: "回滚到第 {{version}} 版？",
      restoreDescription: "它会作为最新版本重新保存，Agent 下次运行时使用。不会丢失任何内容：当前版本保留在历史中。",
      restored: "已把第 {{version}} 版回滚为第 {{current}} 版。"
    }
  }
};
var skills_zh_CN_default = skillsZhCN;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/services.zh-CN.js
var servicesZhCN = {
  models: {
    title: "模型服务",
    description: "在线 Agent 调用的模型服务，以及每个服务提供的模型：对话模型供 Agent 使用，向量模型和重排序模型供搜索使用。"
  },
  defaultModel: {
    title: "默认对话模型",
    description: "没有指定模型的在线 Agent 使用它回答，例如新建的 Agent 或应用自带的 Agent。",
    none: "还没有启用的对话模型。添加模型服务并启用一个对话模型后，第一个会成为默认模型。",
    saved: "默认对话模型已改为 {{model}}。"
  },
  services: {
    list: "模型服务",
    columns: {
      name: "名称",
      provider: "服务商",
      status: "状态"
    },
    loadFailed: "无法加载模型服务",
    empty: {
      title: "还没有模型服务",
      description: "添加模型服务后，在线 Agent 就能通过它回答。",
      readOnly: "请联系管理员添加模型服务。"
    },
    add: {
      open: "添加服务",
      title: "添加模型服务",
      provider: "服务商类型",
      created: "已添加 {{title}}。"
    },
    status: {
      on: "已启用",
      off: "已停用",
      noKey: "未设置 API 密钥",
      noModels: "未启用模型"
    },
    service: {
      edit: "编辑 {{title}}",
      defaultHost: "服务商默认地址",
      actions: "{{title}} 的更多操作",
      turnOn: "启用",
      turnOff: "停用",
      turnedOn: "已启用 {{title}}。",
      turnedOff: "已停用 {{title}}。",
      name: "名称",
      enabled: "启用",
      enabledHint: "只有启用时，在线 Agent 才能使用它的模型。",
      saved: "已保存 {{title}}。",
      delete: "删除",
      deleteTitle: "删除 {{title}}？",
      deleteDescription: "使用它的模型的 Agent 将停止回答，直到改用其他模型；它的模型价格也会被删除。",
      deleted: "已删除 {{title}}。"
    },
    connection: {
      apiKey: "API 密钥",
      keyPlaceholder: "粘贴 API 密钥",
      baseUrl: "Base URL",
      baseUrlHint: "留空使用服务商默认地址 {{url}}。",
      baseUrlRequired: "服务商 API 的地址。",
      baseUrlInvalid: "Base URL 需以 http:// 或 https:// 开头。",
      test: "测试连接",
      testing: "正在测试…",
      testOk: "连接成功：{{model}} 有回应。",
      testFailed: "{{model}} 没有回应：{{message}}",
      testNeedsModel: "勾选一个模型后才能测试连接。",
      openCodeHint: "OpenCode 的每次请求会自动带上 x-opencode-session（每个对话一个会话 ID）。它按模型系列使用不同的接口：DeepSeek、GLM、Kimi、MiMo 用 DeepSeek 或 OpenAI-compatible 类型，Claude、MiniMax、Qwen 用 Anthropic 类型，GPT、Grok 用 OpenAI 类型。需要哪类就各添加一个该类型的服务，Base URL 都填这个地址。"
    },
    models: {
      title: "模型",
      description: "勾选这个服务提供的模型，并说明每个模型的用途：对话模型供 Agent 回答，向量模型为搜索建立文本索引，重排序模型为搜索结果排序。向量模型可以指定向量维度。",
      fetching: "正在获取服务商的模型…",
      fetchFailed: "服务商没有返回模型列表：{{message}}",
      fetch: "获取模型",
      search: "搜索模型",
      noMatch: "没有匹配的模型。",
      empty: "还没有模型。可以从服务商获取，也可以按 ID 添加。",
      add: "添加模型",
      addPlaceholder: "模型 ID",
      kind: "{{model}} 的用途",
      kinds: {
        chat: "对话",
        embedding: "向量",
        rerank: "重排序"
      },
      test: "测试 {{model}}",
      testOk: "已按{{kind}}应答。",
      testFailed: "没有应答：{{message}}",
      notKind: {
        chat: "这个模型看起来不是对话模型",
        embedding: "这个模型看起来不是向量模型",
        rerank: "这个模型看起来不是重排序模型"
      },
      looksLike: "{{notKind}}：它按{{kind}}应答。",
      kindNouns: {
        chat: "对话模型",
        embedding: "向量模型",
        rerank: "重排序模型"
      },
      dimensions: "{{model}} 的向量维度",
      dimensionsPlaceholder: "默认",
      counts: {
        chat: "{{count}} 个对话",
        embedding: "{{count}} 个向量",
        rerank: "{{count}} 个重排序"
      }
    }
  }
};
var services_zh_CN_default = servicesZhCN;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/runtimes.zh-CN.js
var runtimesZhCN = {
  runtimes: {
    quota: {
      ceilingReached: "已达额度阈值",
      ceilingLabel: "暂停接活阈值",
      ceilingInput: "{{tool}} 已用额度达到多少百分比时暂停接活",
      ceilingSave: "应用",
      ceilingInvalid: "请输入 1 至 100 的整数百分比，或留空。",
      ceilingPaused: "某额度窗口已达到阈值，受影响的新任务等待重置或调整上限。",
      workspaceStatus: {
        active: "工作进行中",
        ended: "已结束 · 可清理",
        checks: "已结束 · 待检查",
        inUse: "保留：使用中",
        changed: "保留：目录已复用",
        trackedChanges: "保留：文件未提交",
        unpushed: "保留：工作未推送",
        missingEvidence: "保留：待验证",
        gitFailed: "保留：Git 检查失败",
        runNotFound: "保留：运行不存在",
        ownershipUnknown: "保留：归属待验证",
        ambiguousSubject: "保留：任务不明确",
        bindingUnavailable: "保留：绑定不可用",
        subjectUnknown: "保留：任务未知",
        unknown: "保留：未验证"
      },
      usageLimit: "额度限制",
      shortReset: "{{time}} 恢复",
      shortUnknown: "恢复时间未知",
      automatic: "到恢复时间自动解除。",
      since: "始于 {{time}}",
      marks_one: "{{count}} 个额度标记",
      marks_other: "{{count}} 个额度标记",
      queueHint: "额度用完的 Agent 仍可选择，工作会按现有等待期限排队。",
      partial: "可在 {{available}} 运行 · {{blocked}} 额度用完",
      workspaceSize: "工作目录总占用：{{value}}",
      providers_one: "{{count}} 个服务商额度用完",
      providers_other: "{{count}} 个服务商额度用完",
      models_one: "{{count}} 个模型额度用完",
      models_other: "{{count}} 个模型额度用完",
      percent: "{{percent}}%",
      runColumns: {
        issue: "任务 / 对话",
        agent: "Agent",
        status: "状态",
        started: "开始时间",
        duration: "时长"
      },
      filter: {
        all: "全部",
        active: "进行中",
        retained: "保留",
        ended: "已结束"
      },
      columns: {
        directory: "目录 / 任务",
        type: "类型",
        size: "大小",
        push: "推送状态",
        status: "状态",
        lastUsed: "最后使用"
      },
      previous: "上一页",
      next: "下一页",
      working: "工作目录",
      readOnly: "只读副本",
      clean: "已推送",
      unpushed: "待核实",
      overview: "概览",
      workspaces: "工作目录",
      runs: "运行记录",
      title: "额度",
      reached: "额度用完",
      unknown: "恢复时间未知",
      resets: "{{time}} 恢复",
      near: "接近上限",
      clear: "清除",
      clearMark: "清除标记",
      confirmTitle: "清除 {{target}} 的额度标记？",
      confirm: "确认额度已恢复后再清除。清除后 {{target}} 立即可以继续领取工作；如果额度其实仍未恢复，下次运行会重新标记。",
      observed: "上次报告 {{time}}",
      usedPercent: "已用 {{percent}}%",
      noUsage: "暂无额度数据",
      hint: "已知恢复时间到点或工具上报额度未用完时自动解除；手动清除前请确认额度已恢复。只有运行环境主人和管理员可以清除。"
    },
    workspaces: {
      paused: "空间恢复前暂停领取新任务，现有运行继续。",
      working: "类型：工作目录",
      readOnly: "类型：只读副本",
      size: "大小：{{value}}",
      pushed: "推送状态：干净且无未推送工作",
      unpushed: "推送状态：有未提交、未推送或未核实工作",
      notApplicable: "推送状态：不适用",
      title: "工作目录诊断",
      low: "磁盘空间不足",
      previousLow: "上次报告：磁盘空间不足",
      notReported: "尚未收到工作目录报告",
      diskUnknown: "无法获取磁盘空间",
      thresholdOff: "未设置最低保留空间提醒",
      free: "剩余空间：{{value}}",
      threshold: "最低保留空间：{{value}}",
      reportedAt: "最近上报：{{time}}",
      stale: "以上为上次报告读数，当前空间尚未确认。",
      empty: "最近报告中没有工作目录",
      ended: "已结束",
      active: "工作仍在继续",
      unknown: "无法确认是否结束",
      oldRunner: "此运行环境尚未提供诊断原因",
      noCleanup: "尚未收到本地清理结果",
      discardsUntracked: "清理将丢弃未跟踪文件",
      decision: {
        settled: "已结束；仍需本地清理复核",
        active: "工作仍在继续",
        runNotFound: "无法确认是否结束：未找到运行记录",
        ownershipUnknown: "无法确认是否结束：无法验证归属",
        ambiguousSubject: "无法确认是否结束：任务标识有歧义",
        bindingUnavailable: "无法确认是否结束：应用未提供结束判定",
        subjectUnknown: "无法确认是否结束：应用无法解析任务"
      },
      cleanup: {
        allowed: "已结束；允许清理",
        inUse: "仍保留：目录正在使用",
        changed: "仍保留：目录已重新使用",
        trackedChanges: "仍保留：存在已跟踪改动",
        unpushed: "仍保留：存在未推送提交或缺少本地提交对象",
        missingEvidence: "仍保留：提交证据不足",
        gitFailed: "仍保留：Git 检查失败"
      }
    },
    title: "运行环境",
    description: "运行 Agent 的运行环境，以及各自上报的编码工具。",
    add: "添加运行环境",
    loadFailed: "无法加载运行环境",
    emptyTitle: "还没有连接运行环境",
    emptyDescription: "连接运行环境后，Runner Agent 可以在其中使用编码工具承接任务。",
    noneConnected: "没有已连接的运行环境。",
    revokedList_one: "{{count}} 个已吊销的运行环境",
    revokedList_other: "{{count}} 个已吊销的运行环境",
    lastSeen: "最近在线 {{time}}",
    toolUsage: {
      short: "并发 {{used}}/{{limit}}",
      hint: "{{tool}} 最多同时运行 {{limit}} 个，当前 {{used}} 个"
    },
    toolSlots: {
      label: "按编码工具限制",
      hint: "每个编码工具同时运行的上限，比如订阅会话数较少的工具可以设得小一些。留空则只受最大并发数限制。",
      none: "不限",
      invalid: "请输入 1 到 64 之间的整数，或留空。",
      inputLabel: "{{tool}} 同时运行上限",
      overTotal: "{{tools}} 的上限高于最大并发数（{{slots}}），实际最多同时运行 {{slots}} 个。",
      noneChecked: "先在上面勾选编码工具，再为它设置上限。"
    },
    modelDetection: {
      failed: "模型检测失败",
      timedOut: "模型检测超时",
      commandFailed: "模型列表命令执行失败",
      invalidResponse: "模型列表响应无效"
    },
    toolTable: {
      tool: "工具",
      enabled: "启用",
      state: "状态",
      limit: "同时上限",
      active: "当前"
    },
    activity: {
      online: "在线 {{active}}/{{slots}}",
      busy: "忙碌 {{active}}/{{slots}}",
      low_disk: "磁盘不足 {{active}}/{{slots}}",
      offline: "离线 · {{time}}",
      offlineNever: "离线"
    },
    policy: {
      title: "本机策略",
      description: "运行环境的所有者允许它接受的工作，以它上报的为准。本机策略在那台机器上修改，不在这里。",
      none: "没有本机策略：它接受注册给它的任何工作。",
      any: "任意",
      nothing: "不接受",
      agents: "Agent",
      subjects: "对象",
      repos: "仓库"
    },
    variables: {
      title: "本机提供的变量",
      description: "它能提供给「从运行环境取」的变量，只显示名字，值留在那台机器上。在那台机器上用 `nocobase-runner env set NAME` 设置，或用 `--pass-env NAME` 放行。",
      none: "没有：需要从运行环境取变量的运行会在开始前失败。",
      unknown: "未上报：它的运行环境版本较旧。更新运行环境后可以看到。"
    },
    jobs: {
      allow: "允许执行构建作业",
      hint: "本应用配置的构建等步骤，不调用模型。这个运行环境支持：{{kinds}}。",
      unsupported: "这个运行环境的 runner 不支持作业，更新后才能打开。"
    },
    pathHint: "运行环境按它自己的 PATH 查找编码工具。请在能执行 which codex / which claude 的终端里重新执行 nocobase-runner service install 并重启服务（或重新执行 nocobase-runner start），让服务带上正确的 PATH。",
    noTools: "没有发现编码工具",
    actionsFor: "{{name}} 的操作",
    columns: {
      name: "名称",
      status: "状态",
      tools: "工具",
      sharing: "共享",
      version: "版本",
      lastSeen: "最近在线",
      slots: "最大并发数"
    },
    detail: {
      general: "常规",
      tools: "工具",
      toolsDescription: "只检测勾选的工具，并接收这些工具的任务。开关和上限点「保存」后一起生效。",
      version: "runner {{version}}",
      runs: "最近的运行",
      runsEmpty: "还没有运行。",
      runsTotal: "共 {{count}} 条",
      runsPagination: "运行记录分页",
      runsPrevious: "上一页",
      runsNext: "下一页",
      runsPage: "第 {{page}} / {{pageCount}} 页",
      runsFailed: "无法加载它的运行。",
      readOnly: "只有它的所有者可以修改。",
      owner: "所有者 {{name}}"
    },
    status: {
      updatePending: "运行环境等待升级，暂不接活",
      pruning: "运行环境清理共享缓存，暂不接活",
      online: "在线",
      offline: "离线",
      revoked: "已吊销",
      upgrade_required: "需要升级"
    },
    upgradeRequired: {
      title: "这个运行环境需要升级",
      older: "它的 runner {{version}} 使用 Agent 协议 {{protocol}}，本应用需要协议 {{required}}。它会保持连接，但在升级之前不会执行任何任务。",
      newer: "它的 runner {{version}} 使用 Agent 协议 {{protocol}}，比本应用（协议 {{required}}）更新。它会保持连接，但在换成本应用提供的 runner 之前不会执行任何任务。",
      latest: "本应用提供 runner {{latest}}。在它所在的主机上运行以下命令升级：",
      noLatest: "请安装使用协议 {{required}} 的 runner，或在它所在的主机上运行以下命令升级：",
      reinstall: "它的 runner 没有说明安装方式。请在它所在的主机上用“添加运行环境”中的命令重新安装。"
    },
    tool: {
      checking: "等待检测",
      failed: "检测失败",
      redetect: "重新检测",
      notProvided: "未提供",
      signedIn: "已登录",
      signedOut: "需要登录",
      notInstalled: "未安装",
      off: "已关闭",
      offHint: "已关闭：这个工具的工作不会派到这个运行环境。",
      enableLabel: "在 {{name}} 上运行 {{tool}}",
      version: "版本 {{version}}"
    },
    trust: {
      isolationHint: "无论个人还是共享，都建议在虚拟机或隔离环境中运行运行环境：Agent 拥有完全权限，运行环境不是沙箱。",
      label: "使用范围",
      team: "共享",
      teamHint: "可执行所有用户发起的任务，并会收到发起人的变量和密钥。",
      ownerOnly: "个人",
      ownerOnlyHint: "仅执行所属用户发起的任务。你自己添加的运行环境默认是个人。",
      personalOnly: "这个运行环境将是个人的：仅执行所属用户发起的任务。之后可以再共享给所有用户。"
    },
    share: {
      title: "把 {{name}} 共享给所有用户？",
      description: "其他人的运行会在这个运行环境中执行，并带上他们的变量和密钥，也能读取其中的内容。确认没有问题再共享。",
      confirm: "共享给所有用户"
    },
    edit: {
      button: "编辑",
      title: "编辑 {{name}}",
      name: "名称",
      nameRequired: "请输入名称。",
      slotsHint: "这个运行环境同时运行的数量。",
      slotsInvalid: "请输入 1 到 64 之间的整数。",
      saved: "已保存 {{name}}"
    },
    upgrade: {
      show: "版本 {{version}}：runner 有新版本",
      available: "有可用更新",
      badge: "可升级",
      latest: "最新",
      installed: "版本 {{version}}",
      title: "{{name}} 的 runner 有新版本",
      description: "已安装 {{version}}，本应用提供 {{latest}}。",
      hint: "没有 Agent 运行时它会自动更新。如需立即更新，在它所在的主机上运行："
    },
    revoke: {
      title: "吊销 {{name}} 的凭证？",
      description: "它的 runner 会在下一次请求时停止，运行退回队列。要重新连接，请再添加一次这个运行环境。",
      confirm: "吊销",
      done: "已吊销 {{name}} 的凭证"
    },
    delete: {
      title: "删除 {{name}}？",
      description: "已吊销的运行环境将从列表中移除，历史运行记录保留。",
      confirm: "删除",
      done: "已删除 {{name}}"
    }
  },
  connect: {
    title: "添加运行环境",
    description: "选择编码工具和使用范围，然后在目标机器上安装运行环境。",
    createCredential: "生成安装命令",
    advanced: "高级：按编码工具限制",
    run: "在那台主机上运行以下命令。它会从本应用下载 runner（nocobase-runner）和本应用的 CLI，注册 runner 并设置为登录后自动启动：",
    nodeRequired: "主机需要安装 Node.js 24 或更高版本（可用 node --version 查看）。未安装时命令会停止并说明如何安装。",
    installed: "已经装好 nocobase-runner？改为注册它：",
    manual: "或者手动安装",
    promptTitle: "让 Agent 来安装",
    promptCopy: "复制给 Agent 的提示词",
    promptShow: "查看提示词",
    promptHide: "收起提示词",
    promptHint: "把这段提示词复制给目标机器上的 Agent（Claude Code、Codex 等），它会替你完成下面的步骤。其中包含一次性凭证，请只交给该 Agent。",
    windowsPowerShell: "1. 安装 WSL：在 PowerShell 执行，然后重启 Windows：",
    windowsUbuntu: "2. 打开 Ubuntu，执行下面的 Linux 命令。Node.js 和编码工具都安装在 WSL Ubuntu 里。",
    windowsNetwork: "如果 WSL 无法访问外网，请开启 WSL 镜像网络。",
    promptWindows: "首先判断你自己是否运行在 WSL Ubuntu 中。如果不在 WSL Ubuntu 中，立即停止，不要执行任何安装或注册命令；请告诉用户先到 PowerShell 执行 wsl --install、重启 Windows，再到 WSL Ubuntu 中打开 Agent，重新执行这段提示词。只有确认在 WSL Ubuntu 中，才能继续以下步骤。Node.js 和编码工具都必须安装在 WSL 中。如果 WSL 无法访问外网，请开启镜像网络。\n\n",
    promptBody: "请将这台机器配置为 NocoBase 运行环境。建议使用虚拟机或隔离环境：Agent 拥有完全权限，运行环境不是沙箱。\n\n检查 Node.js 24 或更高版本，以及这些编码工具是否已安装并登录：{{tools}}。使用工具的官方安装方式，不要使用 snap 版工具。\n\n运行以下含一次性凭证的注册命令，安装运行环境和应用 CLI，注册运行环境并安装为后台服务：\n{{command}}\n\n处理常见问题：确保服务的 PATH 包含编码工具（在安装终端确认 which codex / which claude，然后重新执行 nocobase-runner service install 并重启服务）；按需为下载和后台服务配置代理；npm 全局安装权限不足时使用当前用户拥有的安装目录或 Node 版本管理器，不要使用 sudo npm install。\n\n最后执行 nocobase-runner status，确认已连上并检测到编码工具。告诉我还需要亲自完成哪些登录或网络步骤。注册凭证属于密钥，请勿写入结果报告。",
    tokenOnce: "命令中带有一次性凭证，用于添加一个「{{trust}}」运行环境。只能使用一次，有效期至 {{time}}。",
    after: "几秒钟后，运行环境会出现在列表中，并列出它发现的每个编码工具…",
    tokenTools: "编码工具：{{tools}}。",
    tools: "编码工具",
    toolsHint: "只有勾选的工具的工作会派到这个运行环境。之后可以随时在运行环境页面修改。",
    toolsRequired: "请至少选择一个编码工具。",
    slots: "最大并发数",
    slotsHint: "这个运行环境同时运行的数量。之后可以随时在运行环境页面修改。",
    tokenSlots: "最大并发数：{{slots}}。",
    tokenToolSlots: "按编码工具：{{limits}}。",
    connected: "{{name}} 已连接。",
    done: "完成",
    system: {
      macos: "macOS",
      linux: "Linux",
      windows: "Windows"
    }
  }
};
var runtimes_zh_CN_default = runtimesZhCN;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/runWait.zh-CN.js
var runWaitZhCN = {
  runWait: {
    capacity: "本应用占用 {{used}}/{{limit}}；{{detail}}；跨应用报告空位 {{reportedFree}}",
    reasons: {
      updatePending: "运行环境等待升级，暂不接活",
      pruning: "运行环境清理共享缓存，暂不接活",
      toolNotInstalled: "在线运行环境未安装此工具",
      incompatible: "运行环境不支持本次负载，需要升级",
      restricted: "运行环境策略、目录或变量限制",
      unknown: "尚不能确认本次负载的可承接条件",
      agentArchived: "Agent 已归档",
      delayed: "计划于 {{until}} 开始",
      noRunnerOnline: "没有在线的运行环境",
      runnersOffline: "它的运行环境都不在线",
      toolQuota: "工具额度用完；恢复时间：{{until}}",
      toolUnavailable: "工具未登录、被禁用或模型不可用（{{tool}}）",
      noSharedRunner: "仅他人的个人运行环境在线",
      missingFeatures: "没有运行环境支持 {{features}}",
      secretsNotAllowed: "需要共享运行环境：{{variables}} 仅限共享运行环境",
      sameWorkActive: "等前一个运行结束",
      concurrencyFull: "并发已满（{{active}}/{{limit}}）",
      runnersBusy: "可承接的运行环境满载",
      toolSlotsFull: "{{tool}} 的槽位已满（{{used}}/{{limit}}）",
      setupRetrying: "准备失败，正在重试：{{detail}}",
      next: "下一个，等空闲的运行环境"
    },
    unknown: "排队中（{{reason}}）",
    quotaResetUnknown: "未知",
    unknownValue: "—"
  }
};
var runWait_zh_CN_default = runWaitZhCN;

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/locales/zh-CN.js
var zhCN = {
  openAgentSettings: panel_zh_CN_default.openAgentSettings,
  myConversations: "我的会话",
  fileUsage: "会话附件",
  modelSuggestions: {
    design: "推理最强：方案设计、架构、疑难排查、重要改动的代码评审；也能做常规实现、跨包改动、写方案",
    large: "较大的实现、跨包改动、重构、常规实现；也能写方案、做代码评审和小改动",
    review: "代码评审、读 CI 失败原因；也能做方案设计和疑难排查",
    routine: "常规实现、小修复、补测试、改文案；也能读 CI 失败原因",
    small: "小改动、机械性修改、补测试，便宜、快；也能读 CI 失败原因",
    explanation: "理解需求、讲解说明、编写方案"
  },
  goodAtTemplates: {
    fill: "从模板填写",
    design: "方案设计与评审",
    large: "较大实现",
    review: "代码评审与 CI",
    routine: "常规实现",
    small: "小改动",
    explanation: "讲解与方案",
    undo: "撤销"
  },
  actions: {
    back: "返回",
    cancel: "取消",
    close: "关闭",
    delete: "删除",
    edit: "编辑",
    save: "保存"
  },
  common: {
    refresh: "刷新",
    cancel: "取消",
    copy: "复制",
    copied: "已复制",
    save: "保存",
    close: "关闭",
    create: "创建",
    createNamed: "创建“{{name}}”",
    creating: "创建中…",
    noOptions: "没有选项",
    forbidden: "你没有权限执行此操作。",
    loading: "加载中",
    notFound: "它已不存在。",
    requestFailed: "请求失败，请重试。",
    retry: "重试",
    secretKept: "已设置，留空则保持不变"
  },
  status: { loading: "加载中" },
  unsavedChanges: {
    description: "已填写的内容还没有提交，关闭后将会丢失。",
    discard: "放弃",
    keepEditing: "继续编辑",
    title: "放弃未提交的内容？"
  },
  errors: {
    boundRunnerIncompatible: "当前运行环境无法运行所选 Agent。请更换运行环境后继续。",
    CONFLICT: "它已被修改，请刷新后重试。",
    REVISION_CONFLICT: "它已被修改，请刷新后重试。",
    FORBIDDEN: "你没有权限执行此操作。",
    AGENT_NOT_FOUND: "它已不存在。",
    RUN_NOT_FOUND: "它已不存在。",
    SKILL_NOT_FOUND: "它已不存在。",
    SKILL_VERSION_NOT_FOUND: "它已不存在。",
    CONVERSATION_NOT_FOUND: "它已不存在。",
    RUNNER_NOT_FOUND: "它已不存在。",
    VARIABLE_NOT_FOUND: "它已不存在。",
    MODEL_SERVICE_NOT_FOUND: "它已不存在。",
    SCOPE_NOT_FOUND: "它已不存在。",
    INVALID_INPUT: "部分内容无效。",
    SECRETS_KEY_MISSING: "无法保存或查看变量：服务器未配置密钥。请联系管理员在应用配置中设置 secrets.keys。"
  },
  command: {
    copy: "复制",
    copied: "已复制",
    copyFailed: "无法复制，请选中文本后手动复制。"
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
    unavailableNow: "当前不可用",
    title: "Agent",
    description: "从运行环境上报的模型中添加 Agent。Lead Agent按「擅长什么」把任务的每一步派给它们。",
    fromRunners: "来自运行环境的 Agent",
    display: {
      search: "搜索模型或服务商",
      select: "选择 {{name}}",
      showDisabled: "显示已停用",
      hideDisabled: "隐藏已停用"
    },
    filterLabel: "按状态筛选",
    filters: {
      all: "全部 {{count}}",
      enabled: "已启用 {{count}}",
      unreported: "暂无运行环境 {{count}}"
    },
    loadFailed: "无法加载 Agent",
    loadMore: "加载更多",
    emptyTitle: "还没有 Agent",
    emptyDescription: "连接一台登录了编码工具的运行环境，再从「可用模型」添加 Agent。",
    noneInFilter: "这里没有 Agent。",
    howToAdd: "想加一个 Agent：在某个运行环境上装好工具、登录可用的模型，运行环境上报后，从「可用模型」写好「擅长什么」即可添加并启用。只有个人运行环境能跑的 Agent，只有运行环境的主人自己发起的任务能用。",
    goodAtMissing: "还没写",
    columns: {
      agent: "Agent",
      goodAt: "擅长什么",
      where: "在哪跑",
      effort: "推理强度",
      state: "状态"
    },
    where: {
      none: "暂无运行环境",
      team_one: "共享 {{count}} 台",
      team_other: "共享 {{count}} 台",
      personal_one: "个人 {{count}} 台在线",
      personal_other: "个人 {{count}} 台在线",
      both: "共享 {{team}} · 个人 {{personal}}",
      names: "{{names}}",
      noneOnline: "现在没有运行环境在线",
      personalOnly: "仅个人运行环境",
      lastReported: "最后上报 {{when}}"
    },
    state: {
      enabled: "已启用",
      disabled: "已停用",
      unreported: "暂无运行环境"
    },
    effort: {
      default: "工具默认",
      off: "关",
      minimal: "最低",
      low: "低",
      medium: "中",
      high: "高",
      xhigh: "很高",
      max: "最高",
      ultra: "极高"
    },
    enable: {
      reportedBy_one: "由 {{count}} 个在线运行环境上报：{{names}}。",
      reportedBy_other: "由 {{count}} 个在线运行环境上报：{{names}}。",
      noRunnerNow: "现在没有在线的运行环境有它。",
      goodAtHint: "Lead Agent靠这段话决定派什么活给它。写清楚适合做什么、不适合做什么。",
      goodAtRequired: "先写好擅长什么，再启用。",
      effortHint: "Lead Agent派活时不能调。",
      personalOnly: "只有个人运行环境能跑：只有这些运行环境的主人自己发起的任务，Lead Agent才会派给它。"
    },
    edit: {
      button: "编辑",
      buttonFor: "编辑 {{name}}",
      title: "编辑 {{name}}",
      enabled: "启用",
      done: "{{name}} 已保存",
      model: "模型"
    },
    available: {
      open: "添加 Agent",
      title: "可用模型",
      description: "只检测、上报运行环境勾选的工具，未勾选的工具不会出现在这里。应用常用清单里的组合在上报时自动创建并启用；其余的可以从这里选中添加。",
      recommended: "上报后自动启用",
      added: "已添加",
      add: "添加",
      status: {
        available: "可用",
        needsSetup: "需要设置",
        versionTooOld: "版本过低",
        failed: "检测失败"
      },
      details: "工具详情",
      setupCommand: "需要设置：在运行环境上运行 {{command}}。",
      setupUnknown: "这个工具需要设置，但我们不知道对应的命令。",
      upgradeAdvice: "在运行环境上将工具及其 ACP 适配器升级至最新版，然后刷新检测。",
      minimumVersionUnknown: "最低支持的工具发布版本未知，请查阅工具的兼容性文档。",
      noDetail: "工具没有提供更多信息。",
      showMore: "展开",
      showLess: "收起",
      groupSearchPlaceholder: "搜索这个工具的模型",
      group_one: "{{tool}} · {{count}} 个模型 · {{runners}}",
      group_other: "{{tool}} · {{count}} 个模型 · {{runners}}",
      runners_one: "{{count}} 个运行环境",
      runners_other: "{{count}} 个运行环境",
      noModels: "没有匹配的模型。",
      selectedCount_one: "已选 {{count}} 个",
      selectedCount_other: "已选 {{count}} 个",
      addSelected: "添加 {{count}} 个",
      confirmTitle_one: "添加 {{count}} 个 Agent",
      confirmTitle_other: "添加 {{count}} 个 Agent",
      confirmAction_one: "添加 {{count}} 个",
      confirmAction_other: "添加 {{count}} 个",
      goodAtNeeded: "擅长什么？",
      addedCount_one: "已添加 {{count}} 个 Agent。",
      addedCount_other: "已添加 {{count}} 个 Agent。",
      addedPartial: "已添加 {{succeeded}} 个，{{failed}} 个未能添加，原因见各自下方。",
      addFailed: "{{failed}} 个未能添加，原因见各自下方，请重试。"
    }
  },
  agentTypes: {
    label: "Agent 类型",
    question: "要创建哪种 Agent？",
    online: "在线",
    runner: "Runner",
    onlineHint: "在服务端通过模型服务秒级回答。不需要运行环境，不能改代码。",
    runnerHint: "在运行环境中驱动编码工具，在工作目录里干活：代码、文件、命令。",
    immutable: "Agent 的类型创建后不能更改；需要另一种时请另建一个 Agent。",
    onServer: "在服务端运行",
    filterAll: "全部类型",
    noneOfType: "没有这种类型的 Agent。"
  },
  agentSkills: {
    title: "技能",
    description: "按需读取的操作手册，只有描述匹配时 Agent 才会打开；每次运行前放入工作目录。",
    manage: "管理技能",
    placeholder: "选择技能",
    empty: "还没有技能。",
    save: "保存技能",
    descriptionOnline: "按需读取的操作手册，只有描述匹配时 Agent 才会打开；在服务器上的只读沙箱中读取。"
  },
  brief: {
    preview: "预览完整提示词",
    previewTitle: "预览完整提示词",
    previewDescription: "这个 Agent 现在运行时会收到的内容，用一个示例对象生成。不会创建运行。",
    scenario: "场景",
    sample: "示例对象：{{subject}}。标有 [sample] 的值是示例。",
    previewFailed: "无法生成完整提示词。",
    system: "系统提示词",
    showAs: "显示为",
    rendered: "渲染",
    raw: "原文",
    platform: "平台规则与任务说明 · 约 {{size}} 字（英文）",
    platformNote: "平台规则以英文发送，不影响 Agent 用中文回复。",
    agentPrompt: "Agent 提示词（你写的）",
    noAgentPrompt: "这个 Agent 没有自己的提示词。",
    firstMessage: "首条消息",
    empty: "空",
    previewPlaceholders: "方括号中关于运行环境的说明，由运行它的运行环境填写：工作目录的说明，以及刚准备好的目录的初始化提示词。",
    placeholders: "{{runner.…}} 占位符由运行它的运行环境填写：工作目录的说明，以及刚准备好的目录的初始化提示词。",
    layers: {
      system: "规则",
      task: "工作说明",
      context: "上下文",
      agent: "Agent 提示词",
      turn: "首轮输入"
    }
  },
  envVars: {
    scope: "作用范围",
    updated: "更新",
    actionsHead: "操作",
    title: "环境变量",
    description: "每次运行都会传给编码工具，并在运行记录中脱敏；保存后不再显示值。共享 Agent 的使用者可以在自己的电脑上拿到这些值；高风险的密钥请勾选「仅限共享运行环境」。",
    add: "添加变量",
    addTitle: "添加环境变量",
    editTitle: "替换 {{name}}",
    writeOnly: "值加密保存，会覆盖原来的值。",
    name: "名称",
    nameHint: "大写字母、数字和下划线。",
    value: "值",
    valueTooLong: "值超过 8 KB。",
    keepValueHint: "留空则保留原来的值。",
    teamRunnersOnly: "仅限共享运行环境",
    teamRunnersOnlyHint: "不勾选时，运行会把这个值发给接活的运行环境，包括能使用这个 Agent 的人自己的个人运行环境。勾选后，带有这个变量的运行只由共享运行环境接。",
    teamRunnersOnlyBadge: "仅限共享运行环境",
    fromRunner: "从运行环境取",
    fromRunnerHint: "这里不保存值：由接活的运行环境从它所在的机器提供，在那台机器上用 {{command}} 设置，或用 `--pass-env` 放行。不提供这个变量的运行环境会在运行开始前失败。",
    fromRunnerBadge: "从运行环境取",
    valueRequired: "请填写值，或继续从运行环境取。",
    empty: "没有环境变量。",
    edit: "替换值",
    actions: "{{name}} 的操作",
    accessLog: "访问记录",
    accessLogAll: "查看全部访问记录",
    accessLogOf: "{{name}} 的访问记录",
    accessLogDescription: "谁在什么时候查看、设置、删除了变量，以及哪些运行接收了它。",
    delete: "删除",
    deleteTitle: "删除 {{name}}？",
    deleteDescription: "之后的运行不再收到这个变量。",
    deleteConfirm: "删除",
    deleted: "已删除 {{name}}。",
    saved: "已保存 {{name}}。",
    updatedBy: "{{name}} · {{time}}",
    reveal: "查看值",
    revealTitle: "查看变量的值？",
    revealAudit: "查看操作会连同你的名字和时间记入访问记录。",
    revealedTitle: "环境变量的值",
    revealedNote: "本次查看已记录，查看完请关闭。",
    runner: "运行环境 {{id}}",
    auditsEmpty: "暂无记录。",
    auditAction: {
      reveal: "查看了",
      set: "设置了",
      delete: "删除了",
      deliver: "在运行中接收了"
    },
    nameProblems: {
      required: "请输入名称。",
      pattern: "只能使用大写字母、数字和下划线，且不能以数字开头。",
      reserved: "这个名称是保留名。",
      duplicate: "已有同名变量，请编辑它。"
    }
  },
  scopeVariables: {
    title: "变量与密钥",
    description: "传给所有在这里工作的 Agent；更具体的变量（工作目录的、Agent 自己的）优先。"
  },
  scopes: { workdir: "工作目录" },
  subjects: { conversation: "对话", consultation: "咨询" },
  usage: {
    otherUse: {
      title: "其他模型用量",
      description: "Agent 运行之外的模型调用，例如为知识库建立索引和搜索。",
      purpose: "用途",
      source: "调用方",
      model: "模型",
      calls: "调用次数",
      units: "条数",
      purposes: {
        embedding: "向量化",
        rerank: "重排序",
        text: "文本生成"
      }
    },
    title: "用量",
    description: "Agent 运行消耗的 token，以及按当前模型价格估算的费用。",
    loadFailed: "无法加载用量",
    groupBy: "汇总方式",
    groupByValue: "按 {{group}} 汇总",
    empty: "这段时间没有运行。",
    total: "合计",
    noGroup: "无",
    unknown: "未知",
    onlineTool: "在线（模型服务）",
    setPrices: "设置价格",
    chart: {
      title: "每日趋势",
      metric: "显示",
      cost: "费用",
      tokens: "Token",
      total: "合计",
      other: "其他"
    },
    pricedNote: "费用覆盖 {{total}} 次运行中的 {{priced}} 次；这些模型还没有价格：{{models}}。",
    filters: {
      allGroups: "全部{{group}}",
      agent: "Agent",
      allAgents: "全部 Agent",
      person: "唤醒人",
      allPeople: "所有人",
      range: "日期范围",
      presets: "快捷范围"
    },
    presets: {
      last7: "近 7 天",
      last30: "近 30 天",
      thisMonth: "本月",
      lastMonth: "上月",
      last90: "近 90 天"
    },
    groups: {
      agent: "Agent",
      person: "唤醒人",
      group: "分组",
      subject: "对象",
      day: "日期",
      model: "模型",
      tool: "编码工具",
      type: "Agent 类型"
    },
    columns: {
      runs: "运行次数",
      duration: "时长",
      input: "输入",
      output: "输出",
      cacheRead: "缓存读取",
      cacheWrite: "缓存写入",
      cost: "估算费用"
    }
  },
  defaultSkills: {
    title: "默认技能",
    description: "所有在这里工作的 Agent 都会带上这些技能。",
    save: "保存技能",
    saved: "默认技能已保存。"
  },
  runs: {
    title: "执行记录",
    empty: "暂无运行。",
    loadFailed: "无法加载执行记录",
    unknownAgent: "Agent",
    attempt: "第 {{attempt}} 次尝试，共 {{max}} 次",
    viewTranscript: "查看执行过程",
    transcriptTitle: "运行记录",
    viewAll: "查看全部 {{count}} 条",
    allTitle: "全部执行记录（{{count}}）",
    filters: {
      agent: "Agent",
      status: "状态",
      allAgents: "全部 Agent",
      allStatuses: "全部状态"
    },
    noMatch: "没有符合筛选条件的运行。",
    cancel: "停止",
    stopping: "正在停止…",
    cancelTitle: "停止这次运行？",
    cancelDescription: "{{name}} 将被停止，已经做出的修改会保留。",
    cancelRequested: "已请求停止",
    retry: "重试",
    retried: "已重新排队",
    viewBrief: "查看完整提示词",
    briefTitle: "完整提示词",
    briefDescription: "这次运行最近一次被认领时 Agent 收到的内容。",
    briefOf: "第 {{attempt}} 次尝试，认领于 {{time}}",
    briefUnavailable: "这次运行没有可查看的完整提示词。",
    processDataCleared: "运行过程数据已按保留期清理。",
    briefFailed: "无法加载完整提示词",
    workspaceReset: {
      button: "清理工作目录",
      title: "清理工作目录？",
      description: "下一次运行将从全新检出开始，并重新收到初始化提示词。那个运行环境中未推送的改动会丢失。就地使用的目录不会被删除。",
      confirm: "清理",
      done: "下一次运行将从全新检出开始。"
    },
    stateChanged: "运行状态已变化，记录已刷新。",
    status: {
      queued: "排队中",
      dispatched: "已派发",
      running: "运行中",
      completed: "本轮结束",
      failed: "失败",
      cancelled: "已停止",
      cancelling: "正在停止"
    },
    trigger: {
      retry: "重试",
      message: "消息",
      consultation: "咨询"
    },
    activity: {
      queued: "{{name}} 已排队",
      dispatched: "{{name}} 正在启动",
      running: "{{name}} 开始工作",
      completed: "{{name}} 本轮结束",
      failed: "{{name}} 运行失败",
      cancelled: "{{name}} 已被停止"
    },
    live: {
      working: "{{name}} 正在工作",
      workingFor: "{{name}} 正在工作 · {{minutes}} 分钟",
      queued: "{{name}} 排队中"
    }
  },
  transcript: {
    title: "运行记录",
    notFound: "该运行不存在。",
    waiting: "等待 Agent 开始…",
    empty: "这次运行没有记录任何事件。",
    fetchFailed: "无法获取新事件，正在重试…",
    expand: "展开全部",
    truncated: "已截断：完整内容过长，未能保留。",
    summary_one: "创建于 {{created}} · {{count}} 条事件",
    summary_other: "创建于 {{created}} · {{count}} 条事件",
    took: "用时 {{duration}}",
    pendingInputs_one: "{{count}} 条评论等待 Agent 处理",
    pendingInputs_other: "{{count}} 条评论等待 Agent 处理",
    inputDelivered_one: "已送达 Agent",
    inputDelivered_other: "{{count}} 条输入已送达 Agent",
    tokens: "输入 {{input}} token，输出 {{output}} token",
    kinds: {
      text: "Agent",
      thinking: "思考",
      toolUse: "工具",
      toolResult: "结果",
      allowed: "已允许",
      denied: "已拒绝",
      input: "输入",
      checkout: "检出",
      status: "状态",
      error: "错误",
      usage: "用量"
    }
  },
  failures: {
    runnerUpgrade: "因运行环境升级中断，运行将继续。",
    runnerDiskFull: "运行环境磁盘空间不足。",
    runnerOfflineBeforeStart: "运行环境在启动前离线。",
    runnerOffline: "运行环境已离线。",
    leaseExpired: "运行环境停止了上报。",
    startTimeout: "运行环境没有及时开始运行。",
    cancelled: "已取消。",
    idleTimeout: "Agent 长时间没有进展。",
    setupFailed: "无法准备这次运行。",
    cliUnavailable: "运行环境无法安装应用的 CLI。",
    workspaceBusy: "工作目录被另一个运行占用，等待重试。",
    checkoutFailed: "仓库检出失败。",
    toolAuth: "运行环境中的编码工具未登录。",
    toolQuota: "编码工具的额度已用完。",
    sessionUnavailable: "无法恢复原编码工具会话。",
    toolRateLimit: "编码工具被限流。",
    toolNetwork: "编码工具无法连接到它的服务。",
    toolProcess: "编码工具意外退出。",
    contextOverflow: "对话过长，超出了模型的上下文。",
    delegatedQueueTimeout: "委派排队超时，已撤回",
    queuedExpired: "排队太久，没有运行环境接手。",
    modelUnavailable: "Agent 的模型不可用。",
    stepLimit: "Agent 调用工具次数过多，仍未作答。",
    policyRefused: "没有运行环境的策略允许接这项工作。",
    prepareNetwork: "准备运行时运行环境无法连接到仓库所在的服务器。",
    repoAccessUnavailable: "暂时无法访问仓库。",
    repoAccessDenied: "应用拒绝为运行的某个仓库签发凭据。",
    unknown: "运行失败。"
  },
  ...runtimes_zh_CN_default,
  ...chat_zh_CN_default,
  chat: mergeLocale(chat_zh_CN_default.chat, panel_zh_CN_default.chat),
  ...services_zh_CN_default,
  ...prices_zh_CN_default,
  ...skills_zh_CN_default,
  ...runWait_zh_CN_default,
  access: access_zh_CN_default.access
};
var withShell = {
  ...zhCN,
  agents: mergeLocale(zhCN.agents, shell_zh_CN_default.agents),
  usage: mergeLocale(zhCN.usage, shell_zh_CN_default.usage),
  me: shell_zh_CN_default.me
};
var zh_CN_default = withShell;
export {
  zh_CN_default as default
};
//# sourceMappingURL=zh-CN-6MDR4XO3.js.map
