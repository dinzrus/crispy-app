// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/shared/conversations.js
var CONVERSATION_TITLE_MAX = 200;
var MESSAGE_CONTENT_MAX = 5e4;
var CHAT_ATTACHMENTS_PER_MESSAGE_MAX = 10;
var PANEL_SOURCE = "panel";
var PAGE_CONTEXT_LIMITS = {
  /** Characters of `route`. */
  route: 500,
  /** References in `items`. */
  items: 10,
  /** Keys of `filter.params`. */
  filterKeys: 20,
  /** Characters of each `filter.params` value. */
  filterValue: 500,
  /** Characters of `filter.label`. */
  filterLabel: 200,
  /** Characters of `selection.text`. */
  selection: 2e3
};
var CHAT_ROUTES = {
  conversations: "agents/conversations",
  conversation: "agents/conversations/:conversationId",
  messages: "agents/conversations/:conversationId/messages",
  queue: "agents/conversations/:conversationId/queue",
  usage: "agents/conversations/:conversationId/usage",
  events: "agents/conversations/:conversationId/events",
  config: "agents/conversations/:conversationId/config",
  markRead: "agents/conversations/:conversationId/markRead",
  markSeen: "agents/conversations/:conversationId/markSeen",
  switchRunner: "agents/conversations/:conversationId/switchRunner",
  runners: "agents/conversations/:conversationId/runners",
  switchAgent: "agents/conversations/:conversationId/switchAgent",
  links: "agents/conversations/:conversationId/links",
  attention: "agents/conversationAttention",
  stop: "agents/conversations/:conversationId/stop",
  agents: "agents/chatAgents",
  preferences: "agents/chatPreferences",
  settings: "agents/chatSettings",
  attachments: "agents/chatAttachments",
  attachment: "agents/chatAttachments/:attachmentId",
  attachmentContent: "agents/chatAttachments/:attachmentId/content"
};
function chatPath(route, id) {
  const path = CHAT_ROUTES[route];
  return id === void 0 ? path : path.replace(/:[A-Za-z]+/u, encodeURIComponent(id));
}
var CONVERSATIONS_TOPIC = "agents:conversations";

export {
  CONVERSATION_TITLE_MAX,
  MESSAGE_CONTENT_MAX,
  CHAT_ATTACHMENTS_PER_MESSAGE_MAX,
  PANEL_SOURCE,
  PAGE_CONTEXT_LIMITS,
  chatPath,
  CONVERSATIONS_TOPIC
};
//# sourceMappingURL=chunk-RLPP4SRK.js.map
