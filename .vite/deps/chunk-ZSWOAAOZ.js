import {
  parseMailParticipant
} from "./chunk-E33FSAZD.js";
import {
  Dialog,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  MAIL_REALTIME_TOPIC,
  MAIL_UNREAD_COUNT_CHANGED_EVENT,
  MAIL_VIRTUAL_FOLDER_IDS,
  MailConversationView,
  MailMessageList,
  MailRichTextEditor,
  MailSlotBoundary,
  MailboxSidebar,
  composerImageSources,
  getMailFolderDisplayName,
  getMailFolderSections,
  getVirtualMailFolders,
  mailEditorLabels,
  mailSyncDateMonthsAgo,
  normalizeImageId,
  referencedImageIds,
  removeEditorImage,
  subscribeToMailInvalidations,
  uploadedImageContentId
} from "./chunk-BWCAVYB5.js";
import {
  Checkbox,
  MailHtmlBody,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  htmlToPlainText,
  plainTextToMailHtml,
  renderMailTemplate,
  sanitizeForwardMailHtml,
  sanitizeMailHtml
} from "./chunk-4QQB3N3J.js";
import {
  resolveMailTemplateVariables,
  useMailExtensions
} from "./chunk-XURDXPJQ.js";
import {
  Button,
  Input,
  MAIL_PLUGIN_NS,
  NativeSelect,
  PageContainer,
  PageHeader,
  mailErrorDescription,
  mailErrorMessage,
  useMailClient
} from "./chunk-V452PHRI.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  ChevronLeft,
  ChevronRight,
  Inbox,
  Mailbox,
  Paperclip,
  PenLine,
  RefreshCw,
  X
} from "./chunk-LTCDQ2QN.js";
import {
  ApiClientError,
  createUuid,
  realtimeClientToken,
  useRealtimeRefresh,
  useService
} from "./chunk-6C2YBHAY.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  resolveAppUrl
} from "./chunk-5PPJBEGS.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/contracts/composer.js
var EMPTY_MAIL_COMPOSER = Object.freeze({
  mode: "new",
  to: "",
  cc: "",
  bcc: "",
  subject: "",
  text: "",
  html: "",
  scheduledAt: ""
});

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-forward-content.js
var QUOTE_START = "nocobase-mail-forward:start";
var QUOTE_END = "nocobase-mail-forward:end";
var REPLY_START = "nocobase-mail-reply:start";
var REPLY_END = "nocobase-mail-reply:end";
function createReplyQuote(message) {
  var _a, _b;
  const quote = createForwardQuote(message);
  const document2 = new DOMParser().parseFromString(quote.html, "text/html");
  const attribution = document2.createElement("p");
  const sender = ((_a = message.from) == null ? void 0 : _a.name) || ((_b = message.from) == null ? void 0 : _b.address) || "";
  attribution.textContent = sender ? `${sender} wrote:` : "Original message:";
  document2.body.prepend(attribution);
  return {
    ...quote,
    kind: "reply",
    html: document2.documentElement.outerHTML,
    text: [attribution.textContent, quote.text].join("\n")
  };
}
function createForwardQuote(message) {
  return {
    id: message.id,
    accountId: message.accountId,
    attachments: message.attachments,
    html: sanitizeForwardMailHtml(message.html || plainTextToMailHtml(message.text ?? "")),
    text: message.text || htmlToPlainText(message.html ?? "").trim()
  };
}
function composeMailBody(body) {
  const quote = body.forwardQuote;
  if (!quote)
    return { html: body.html, text: body.text };
  const document2 = new DOMParser().parseFromString(sanitizeForwardMailHtml(quote.html), "text/html");
  if (quote.kind === "reply") {
    const citation = document2.createElement("blockquote");
    citation.setAttribute("type", "cite");
    citation.append(...document2.body.childNodes);
    document2.body.append(citation);
  }
  const comment = document2.createElement("div");
  comment.setAttribute("data-nocobase-mail-comment", "1");
  comment.innerHTML = sanitizeMailHtml(body.html || plainTextToMailHtml(body.text));
  document2.body.prepend(comment, document2.createComment(quote.kind === "reply" ? REPLY_START : QUOTE_START));
  document2.body.append(document2.createComment(quote.kind === "reply" ? REPLY_END : QUOTE_END));
  return {
    html: `<!doctype html>
${document2.documentElement.outerHTML}`,
    text: [
      body.text,
      quote.kind === "reply" ? quote.text.split("\n").map((line) => `> ${line}`).join("\n") : quote.text
    ].filter(Boolean).join("\n\n")
  };
}
function readDraftComposerBody(message) {
  var _a, _b;
  const html = message.html || plainTextToMailHtml(message.text ?? "");
  const document2 = new DOMParser().parseFromString(html, "text/html");
  const comment = document2.body.firstElementChild;
  const nodes = [...document2.body.childNodes];
  const start = nodes.findIndex((node) => node.nodeType === 8 && (node.nodeValue === QUOTE_START || node.nodeValue === REPLY_START));
  const reply = ((_a = nodes[start]) == null ? void 0 : _a.nodeValue) === REPLY_START;
  const end = nodes.map((node) => node.nodeType === 8 ? node.nodeValue : null).lastIndexOf(reply ? REPLY_END : QUOTE_END);
  if ((comment == null ? void 0 : comment.getAttribute("data-nocobase-mail-comment")) !== "1" || start < 0 || end <= start) {
    return { html, text: message.text ?? "" };
  }
  const commentHtml = sanitizeMailHtml(comment.innerHTML + nodes.slice(end + 1).map((node) => {
    const container = document2.createElement("div");
    container.append(node.cloneNode(true));
    return container.innerHTML;
  }).join(""));
  document2.body.replaceChildren(...nodes.slice(start + 1, end));
  if (reply && document2.body.children.length === 1 && ((_b = document2.body.firstElementChild) == null ? void 0 : _b.matches('blockquote[type="cite"]'))) {
    document2.body.replaceChildren(...document2.body.firstElementChild.childNodes);
  }
  const quoteHtml = sanitizeForwardMailHtml(document2.documentElement.outerHTML);
  return {
    html: commentHtml,
    text: htmlToPlainText(commentHtml),
    forwardQuote: {
      kind: reply ? "reply" : "forward",
      id: message.id,
      accountId: message.accountId,
      attachments: message.attachments,
      html: quoteHtml,
      text: htmlToPlainText(document2.body.innerHTML).trim()
    }
  };
}
function removeQuotedImage(quote, contentId) {
  if (!quote || !contentId)
    return quote;
  const document2 = new DOMParser().parseFromString(quote.html, "text/html");
  const source = `cid:${contentId.replace(/^<|>$/gu, "")}`;
  for (const image of document2.querySelectorAll("img")) {
    if (image.getAttribute("src") === source)
      image.remove();
  }
  return { ...quote, html: document2.documentElement.outerHTML };
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-reply-content.js
async function prepareReplyContent(mail, message) {
  const source = message.contentStatus === "deferred" || message.contentStatus === "failed" ? await mail.retryMessageContent(message.accountId, message.id) : message;
  if (source.contentStatus === "deferred" || source.contentStatus === "failed")
    throw new Error("The original message could not be loaded. Please retry before replying.");
  const quote = createReplyQuote(source);
  const document2 = new DOMParser().parseFromString(quote.html, "text/html");
  const uploads = [];
  const attachments = [...quote.attachments];
  const normalize = (value) => {
    let result = value.replace(/^cid:/iu, "");
    try {
      result = decodeURIComponent(result);
    } catch {
    }
    return result.replace(/^<|>$/gu, "").toLowerCase();
  };
  for (const [index, attachment] of attachments.entries()) {
    if (!attachment.inline || !attachment.contentId)
      continue;
    const images = [...document2.querySelectorAll("img[src]")].filter((image) => {
      const src = image.getAttribute("src") ?? "";
      return /^cid:/iu.test(src) && normalize(src) === normalize(attachment.contentId);
    });
    if (!images.length)
      continue;
    const stream = await mail.downloadAttachment(source.accountId, source.id, attachment.id);
    const blob = await new Response(stream).blob();
    const upload = await mail.uploadAttachment(new File([blob], attachment.fileName, { type: attachment.contentType }));
    uploads.push(upload);
    const contentId = uploadedImageContentId(upload.id);
    for (const image of images)
      image.setAttribute("src", `cid:${contentId}`);
    attachments[index] = { ...attachment, contentId };
  }
  return {
    message: source,
    quote: { ...quote, html: document2.documentElement.outerHTML, attachments },
    uploads
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/prepare-mail-reply.js
async function prepareMailReply(mail, message) {
  var _a;
  const { message: source, quote, uploads } = await prepareReplyContent(mail, message);
  return {
    accountId: source.accountId,
    value: {
      ...EMPTY_MAIL_COMPOSER,
      mode: "reply",
      relatedMessageId: source.id,
      forwardQuote: quote,
      to: source.replyTo.length ? source.replyTo.map((address) => address.address).join(", ") : ((_a = source.from) == null ? void 0 : _a.address) ?? "",
      subject: /^re:/iu.test(source.subject.trim()) ? source.subject : `Re: ${source.subject}`
    },
    attachments: [],
    uploads
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/pages/mail-workspace-page.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/shared/original-message.js
var MAIL_ORIGINAL_MAX_BYTES = 40 * 1024 * 1024;
function canHaveOriginalMessage(providerMessageId) {
  return Boolean(providerMessageId && !providerMessageId.startsWith("local-draft:"));
}
function originalMessageFileName(subject) {
  const base = subject.replace(/[<>:"/\\|?*\p{Cc}\p{Cf}\p{Cs}]/gu, " ").trim().replace(/\.eml$/iu, "").replace(/^[. ]+|[. ]+$/gu, "");
  const shortened = Array.from(base).slice(0, 60).join("").replace(/[. ]+$/gu, "");
  const safe = shortened.replace(/^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/iu, "_$&");
  return `${safe || "message"}.eml`;
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-pending-delivery.js
var PREFIX = "nocobase:mail:pending-delivery:v1:";
function writePendingDelivery(delivery) {
  window.localStorage.setItem(`${PREFIX}${delivery.accountId}:${delivery.input.idempotencyKey}`, JSON.stringify(delivery));
}
function clearPendingDelivery(accountId, key) {
  try {
    window.localStorage.removeItem(`${PREFIX}${accountId}:${key}`);
  } catch {
  }
}
function readPendingDeliveries(accountIds) {
  const items = [];
  try {
    for (let index = 0; index < window.localStorage.length; index++) {
      const key = window.localStorage.key(index);
      if (!(key == null ? void 0 : key.startsWith(PREFIX)))
        continue;
      try {
        const value = JSON.parse(window.localStorage.getItem(key) ?? "null");
        if (!value || typeof value !== "object" || !("accountId" in value) || typeof value.accountId !== "string" || !accountIds.includes(value.accountId) || !("mode" in value) || !["normal", "bulk"].includes(String(value.mode)) || !("input" in value) || !value.input || typeof value.input !== "object" || !("idempotencyKey" in value.input) || typeof value.input.idempotencyKey !== "string")
          continue;
        items.push(value);
      } catch {
      }
    }
  } catch {
  }
  return items;
}
function withoutSubmittedDrafts(messages) {
  const pending = readPendingDeliveries([
    ...new Set(messages.map((message) => message.accountId))
  ]);
  return messages.filter((message) => !message.draft || !pending.some((item) => item.accountId === message.accountId && ((item.mode === "normal" ? item.input.draftMessageId : item.input.sourceDraftMessageId) === message.id || item.input.draftKey && message.providerMessageId === `local-draft:${item.input.draftKey}`)));
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/hooks/use-mail-workspace-data.js
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/hooks/use-mail-invalidations.js
var import_react = __toESM(require_react(), 1);
function useMailInvalidations(refresh, onFocus) {
  const realtime = useService(realtimeClientToken);
  const onChange = (0, import_react.useEffectEvent)(refresh);
  const onWindowFocus = (0, import_react.useEffectEvent)(onFocus);
  (0, import_react.useEffect)(() => {
    let timer;
    const scheduleRefresh = () => {
      if (timer !== void 0)
        return;
      timer = setTimeout(() => {
        timer = void 0;
        if (onChange() === false)
          scheduleRefresh();
      }, 100);
    };
    const unsubscribe = subscribeToMailInvalidations(realtime, window, scheduleRefresh, () => onWindowFocus());
    return () => {
      if (timer !== void 0)
        clearTimeout(timer);
      unsubscribe();
    };
  }, [realtime]);
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/hooks/use-mail-workspace-data.js
function useMailWorkspaceData({ mail, accounts, messageQuery, queryEnabled = true, reloadVersion, requestError, setError, onFocus }) {
  const [messages, setMessages] = (0, import_react2.useState)([]);
  const [total, setTotal] = (0, import_react2.useState)();
  const [nextCursor, setNextCursor] = (0, import_react2.useState)();
  const [pageCursors, setPageCursors] = (0, import_react2.useState)([void 0]);
  const [pageIndex, setPageIndex] = (0, import_react2.useState)(0);
  const [listVersion, setListVersion] = (0, import_react2.useState)(0);
  const [selected, setSelected] = (0, import_react2.useState)();
  const [conversation, setConversation] = (0, import_react2.useState)([]);
  const [conversationCursor, setConversationCursor] = (0, import_react2.useState)();
  const [loadingMessages, setLoadingMessages] = (0, import_react2.useState)(false);
  const [loadingConversation, setLoadingConversation] = (0, import_react2.useState)(false);
  const conversationRequestIdRef = (0, import_react2.useRef)(0);
  const markingReadRef = (0, import_react2.useRef)(/* @__PURE__ */ new Map());
  const openedRef = (0, import_react2.useRef)(/* @__PURE__ */ new Set());
  const readIntentRef = (0, import_react2.useRef)(/* @__PURE__ */ new Map());
  const readQueueRef = (0, import_react2.useRef)({ running: 0, waiting: [] });
  const accountsKey = JSON.stringify(accounts.map((account) => [account.id, account.status]).sort());
  const accountCount = accounts.length;
  const messageRequestIdRef = (0, import_react2.useRef)(0);
  const settledMessageQueryRef = (0, import_react2.useRef)(void 0);
  const messagePageRequestRef = (0, import_react2.useRef)(void 0);
  const backgroundRefreshIdRef = (0, import_react2.useRef)(0);
  (0, import_react2.useEffect)(() => () => {
    backgroundRefreshIdRef.current += 1;
    openedRef.current = /* @__PURE__ */ new Set();
  }, []);
  const markOpenedMessagesRead = (0, import_react2.useCallback)((openedMessages, requestId) => {
    for (const message of openedMessages) {
      const key = `${message.accountId}:${message.id}`;
      const opened = openedRef.current;
      if (opened.has(key))
        continue;
      opened.add(key);
      if (message.read || message.draft || markingReadRef.current.has(key) || !accounts.some((account) => account.id === message.accountId && account.status === "active"))
        continue;
      const intent = readIntentRef.current.get(key);
      const operation = enqueueRead(readQueueRef.current, async () => {
        if (!openedRef.current.has(key) || readIntentRef.current.get(key) !== intent)
          return;
        const updated = await mail.updateMessage({
          accountId: message.accountId,
          messageId: message.id,
          read: true
        });
        return updated;
      }).then((updated) => {
        if (!updated || readIntentRef.current.get(key) !== intent)
          return;
        backgroundRefreshIdRef.current += 1;
        const matches = (item) => item.accountId === updated.accountId && item.id === updated.id;
        setMessages((current) => current.map((item) => matches(item) ? { ...item, read: updated.read } : item));
        setConversation((current) => current.map((item) => matches(item) ? { ...item, read: updated.read } : item));
        setSelected((current) => current && matches(current) ? { ...current, read: updated.read } : current);
        window.dispatchEvent(new Event(MAIL_UNREAD_COUNT_CHANGED_EVENT));
      }).catch((cause) => {
        if (conversationRequestIdRef.current === requestId)
          requestError(cause);
      }).finally(() => {
        markingReadRef.current.delete(key);
      });
      markingReadRef.current.set(key, operation);
    }
  }, [accounts, mail, requestError]);
  useMailInvalidations(() => {
    if (!queryEnabled)
      return;
    if (loadingMessages || loadingConversation || settledMessageQueryRef.current !== messageQuery)
      return false;
    const refreshId = ++backgroundRefreshIdRef.current;
    const requestId = messageRequestIdRef.current;
    const refreshSelection = selected && !loadingConversation;
    const conversationRequestId = refreshSelection ? ++conversationRequestIdRef.current : conversationRequestIdRef.current;
    void Promise.allSettled([
      mail.listMessages({
        ...messageQuery,
        pageToken: pageCursors[pageIndex]
      }),
      refreshSelection ? !selected.draft && selected.conversationId ? reloadConversation(mail, selected, conversation.length) : mail.getMessage(selected.accountId, selected.id).then((detail) => ({
        items: detail ? [detail] : [],
        nextCursor: void 0
      })) : void 0
    ]).then(([listResult, detailResult]) => {
      if (refreshId !== backgroundRefreshIdRef.current || requestId !== messageRequestIdRef.current)
        return;
      if (listResult.status === "rejected") {
        requestError(listResult.reason);
        return;
      }
      const page = listResult.value;
      setMessages(withoutSubmittedDrafts(page.items));
      setTotal(page.total);
      setNextCursor(page.nextCursor);
      if (detailResult.status === "rejected") {
        if (detailResult.reason instanceof ApiClientError && (detailResult.reason.reason === "MAIL_MESSAGE_NOT_FOUND" || detailResult.reason.reason === "MAIL_ACCOUNT_NOT_FOUND")) {
          if (conversationRequestId === conversationRequestIdRef.current) {
            setSelected(void 0);
            setConversation([]);
            setConversationCursor(void 0);
          }
        } else
          requestError(detailResult.reason);
        return;
      }
      const detail = detailResult.value;
      if (refreshSelection && conversationRequestId === conversationRequestIdRef.current) {
        const updated = page.items.find((item) => item.id === selected.id && item.accountId === selected.accountId);
        const representative = updated ?? page.items.find((item) => selected.conversationId && item.accountId === selected.accountId && item.conversationId === selected.conversationId);
        const retainedSelection = (detail == null ? void 0 : detail.items.length) ? representative ?? selected : void 0;
        setSelected(retainedSelection);
        setConversation(retainedSelection ? (detail == null ? void 0 : detail.items) ?? [] : []);
        setConversationCursor(retainedSelection ? detail == null ? void 0 : detail.nextCursor : void 0);
        if (retainedSelection && detail) {
          markOpenedMessagesRead(detail.items, conversationRequestId);
        }
      }
    }).catch((cause) => {
      if (refreshId === backgroundRefreshIdRef.current && requestId === messageRequestIdRef.current)
        requestError(cause);
    });
  }, onFocus);
  (0, import_react2.useEffect)(() => {
    const requestId = messageRequestIdRef.current + 1;
    messageRequestIdRef.current = requestId;
    conversationRequestIdRef.current += 1;
    settledMessageQueryRef.current = void 0;
    openedRef.current = /* @__PURE__ */ new Set();
    void Promise.resolve().then(() => {
      if (messageRequestIdRef.current !== requestId)
        return void 0;
      setLoadingMessages(true);
      setMessages([]);
      setTotal(void 0);
      setNextCursor(void 0);
      setPageCursors([void 0]);
      setPageIndex(0);
      setListVersion((version) => version + 1);
      openedRef.current = /* @__PURE__ */ new Set();
      setSelected(void 0);
      setConversation([]);
      setConversationCursor(void 0);
      setLoadingConversation(false);
      setError(void 0);
      if (!queryEnabled) {
        setLoadingMessages(false);
        return void 0;
      }
      return accountCount === 0 ? { items: [], nextCursor: void 0, total: 0 } : mail.listMessages(messageQuery);
    }).then((page) => {
      if (!page || messageRequestIdRef.current !== requestId)
        return;
      settledMessageQueryRef.current = messageQuery;
      setMessages(withoutSubmittedDrafts(page.items));
      setTotal(page.total);
      setNextCursor(page.nextCursor);
      setSelected(void 0);
      setConversation([]);
      setConversationCursor(void 0);
      conversationRequestIdRef.current += 1;
      if (messageRequestIdRef.current === requestId)
        setLoadingMessages(false);
    }, (cause) => {
      if (messageRequestIdRef.current !== requestId)
        return;
      settledMessageQueryRef.current = messageQuery;
      requestError(cause);
      setLoadingMessages(false);
    });
  }, [
    accountsKey,
    accountCount,
    mail,
    messageQuery,
    queryEnabled,
    reloadVersion,
    requestError,
    setError
  ]);
  const selectMessage = (0, import_react2.useCallback)((message) => {
    const requestId = conversationRequestIdRef.current + 1;
    conversationRequestIdRef.current = requestId;
    openedRef.current = /* @__PURE__ */ new Set();
    setSelected(message);
    setConversation([]);
    setConversationCursor(void 0);
    setLoadingConversation(true);
    setError(void 0);
    const request = !message.draft && message.conversationId ? mail.listConversationMessages(message.accountId, message.conversationId, { pageSize: 50 }) : mail.getMessage(message.accountId, message.id).then((detail) => ({ items: [detail], nextCursor: void 0 }));
    void request.then((page) => {
      if (conversationRequestIdRef.current !== requestId)
        return;
      setConversation(page.items);
      setConversationCursor(page.nextCursor);
      markOpenedMessagesRead(page.items, requestId);
    }).catch((cause) => {
      if (conversationRequestIdRef.current === requestId)
        requestError(cause);
    }).finally(() => {
      if (conversationRequestIdRef.current === requestId)
        setLoadingConversation(false);
    });
  }, [mail, markOpenedMessagesRead, requestError, setError]);
  const changeMessagePage = (targetIndex) => {
    if (!queryEnabled || loadingMessages || settledMessageQueryRef.current !== messageQuery || messagePageRequestRef.current === messageRequestIdRef.current || targetIndex < 0 || targetIndex > pageIndex + 1 || targetIndex > pageIndex && !nextCursor)
      return;
    backgroundRefreshIdRef.current += 1;
    const cursor = targetIndex > pageIndex ? nextCursor : pageCursors[targetIndex];
    const requestId = messageRequestIdRef.current;
    messagePageRequestRef.current = requestId;
    setLoadingMessages(true);
    setError(void 0);
    void mail.listMessages({ ...messageQuery, pageToken: cursor }).then((page) => {
      if (messageRequestIdRef.current !== requestId)
        return;
      setMessages(withoutSubmittedDrafts(page.items));
      setTotal(page.total);
      setNextCursor(page.nextCursor);
      setPageCursors((current) => [...current.slice(0, targetIndex), cursor]);
      setPageIndex(targetIndex);
      setListVersion((version) => version + 1);
      openedRef.current = /* @__PURE__ */ new Set();
      setSelected(void 0);
      setConversation([]);
      setConversationCursor(void 0);
      setLoadingConversation(false);
      conversationRequestIdRef.current += 1;
    }).catch((cause) => {
      if (messageRequestIdRef.current === requestId)
        requestError(cause);
    }).finally(() => {
      if (messagePageRequestRef.current === requestId)
        messagePageRequestRef.current = void 0;
      if (messageRequestIdRef.current === requestId)
        setLoadingMessages(false);
    });
  };
  const loadMoreConversation = () => {
    if (!(selected == null ? void 0 : selected.conversationId) || !conversationCursor || loadingConversation)
      return;
    const requestId = ++conversationRequestIdRef.current;
    const { accountId: selectedAccountId, conversationId } = selected;
    setLoadingConversation(true);
    void mail.listConversationMessages(selectedAccountId, conversationId, {
      pageToken: conversationCursor,
      pageSize: 50
    }).then((page) => {
      if (conversationRequestIdRef.current !== requestId)
        return;
      setConversation((current) => [...page.items, ...current]);
      setConversationCursor(page.nextCursor);
      markOpenedMessagesRead(page.items, requestId);
    }).catch((cause) => {
      if (conversationRequestIdRef.current === requestId)
        requestError(cause);
    }).finally(() => {
      if (conversationRequestIdRef.current === requestId)
        setLoadingConversation(false);
    });
  };
  const setMessageRead = async (message, read) => {
    const key = `${message.accountId}:${message.id}`;
    openedRef.current.add(key);
    readIntentRef.current.set(key, (readIntentRef.current.get(key) ?? 0) + 1);
    await markingReadRef.current.get(key);
    return mail.updateMessage({
      accountId: message.accountId,
      messageId: message.id,
      read
    });
  };
  const updateVisibleMessage = (updated) => {
    backgroundRefreshIdRef.current += 1;
    setConversation((current) => current.map((message) => message.id === updated.id ? updated : message));
    setMessages((current) => current.map((message) => message.id === updated.id ? { ...updated, subjectCount: message.subjectCount } : message));
    setSelected((current) => (current == null ? void 0 : current.id) === updated.id ? updated : current);
  };
  const cancelRequests = (0, import_react2.useCallback)(() => {
    messageRequestIdRef.current += 1;
    conversationRequestIdRef.current += 1;
    backgroundRefreshIdRef.current += 1;
    openedRef.current = /* @__PURE__ */ new Set();
  }, []);
  const clearSelection = (0, import_react2.useCallback)(() => {
    conversationRequestIdRef.current += 1;
    openedRef.current = /* @__PURE__ */ new Set();
    setSelected(void 0);
    setConversation([]);
    setConversationCursor(void 0);
    setLoadingConversation(false);
  }, []);
  const resetMailbox = (0, import_react2.useCallback)(() => {
    cancelRequests();
    clearSelection();
    setMessages([]);
    setTotal(void 0);
    setNextCursor(void 0);
    setPageCursors([void 0]);
    setPageIndex(0);
    setListVersion((version) => version + 1);
    settledMessageQueryRef.current = void 0;
    setLoadingMessages(false);
  }, [cancelRequests, clearSelection]);
  return {
    messages,
    total,
    nextCursor,
    pageIndex,
    listVersion,
    selected,
    conversation,
    conversationCursor,
    loadingMessages,
    loadingConversation,
    selectMessage,
    changeMessagePage,
    loadMoreConversation,
    updateVisibleMessage,
    setMessageRead,
    clearSelection,
    resetMailbox,
    cancelRequests
  };
}
async function reloadConversation(mail, selected, loadedCount) {
  const items = [];
  let cursor;
  const target = Math.max(50, loadedCount);
  do {
    const page = await mail.listConversationMessages(selected.accountId, selected.conversationId, { pageSize: Math.min(100, target - items.length), pageToken: cursor });
    items.unshift(...page.items);
    cursor = page.nextCursor;
    if (page.items.length === 0)
      break;
  } while (cursor && items.length < target);
  return { items, nextCursor: cursor };
}
function enqueueRead(queue, task) {
  return new Promise((resolve, reject) => {
    const run = () => {
      queue.running += 1;
      void task().then(resolve, reject).finally(() => {
        var _a;
        queue.running -= 1;
        (_a = queue.waiting.shift()) == null ? void 0 : _a();
      });
    };
    if (queue.running < 4)
      run();
    else
      queue.waiting.push(run);
  });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-signature.js
function replaceMailSignatureContent(content, signatures, signatureId) {
  const text = stripKnownSuffix(content.text, signatures.map((signature2) => `

-- 
${signature2.text}`).filter((suffix) => suffix.trim()));
  const html = stripKnownSuffix(content.html, signatures.map((signature2) => signatureHtmlSuffix(signature2)).filter(Boolean));
  const signature = signatureId === "__none__" ? void 0 : signatures.find((item) => signatureId ? item.id === signatureId : item.isDefault);
  if (!signature)
    return { text, html };
  const signatureHtml = signatureHtmlSuffix(signature);
  return {
    text: signature.text.trim() ? `${text}

-- 
${signature.text}` : text,
    html: signatureHtml ? `${html}${signatureHtml}` : html
  };
}
function signatureHtmlSuffix(signature) {
  const content = sanitizeMailHtml(signature.html ?? escapeHtmlForSignature(signature.text));
  return content.trim() ? `<br><br><div class="nocobase-mail-signature">${content}</div>` : "";
}
function stripKnownSuffix(value, suffixes) {
  const suffix = suffixes.find((candidate) => value.endsWith(candidate));
  return suffix ? value.slice(0, -suffix.length) : value;
}
function escapeHtmlForSignature(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;").replaceAll("\n", "<br>");
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/shared/addresses.js
var controls = new RegExp("\\p{Cc}", "u");
function mailboxError(address) {
  if (!address || address.length > 320 || controls.test(address))
    return "Enter a single email address without control characters (at most 320 characters).";
  const match = /^("(?:[^"\\]|\\.)*"|[^@\s"<>(),;:\\]+)@([^@\s<>(),;\\]+)$/u.exec(address);
  if (!match)
    return "Enter a single email address; put its display name in the name field.";
  const local = match[1];
  const domain = match[2];
  if (!local.startsWith('"') && (local.startsWith(".") || local.endsWith(".") || local.includes("..")))
    return "The email local part contains an empty segment.";
  if (!local.startsWith('"') && /[^\p{L}\p{N}\p{M}!#$%&'*+\-/=?^_`{|}~.]/u.test(local))
    return "The email local part contains unsupported characters.";
  if (domain.startsWith("[")) {
    const ipv4 = /^\[(\d{1,3}(?:\.\d{1,3}){3})\]$/u.exec(domain);
    const ipv6 = /^\[IPv6:([0-9a-f:.]+)\]$/iu.exec(domain);
    if (ipv4 && ipv4[1].split(".").every((part) => Number(part) <= 255))
      return void 0;
    if (ipv6) {
      try {
        new URL(`http://[${ipv6[1]}]`);
        return void 0;
      } catch {
      }
    }
    return "Enter a valid email domain literal.";
  }
  if (!domain.split(".").every((label) => /^[\p{L}\p{N}](?:[\p{L}\p{N}\p{M}-]*[\p{L}\p{N}\p{M}])?$/u.test(label)))
    return "Enter a valid email domain.";
  return void 0;
}
function mailboxNameError(name) {
  return name !== void 0 && (name.length > 255 || controls.test(name)) ? "Display names must not contain control characters and must be at most 255 characters." : void 0;
}
function parseMailboxList(value, maxRecipients = 100) {
  const tokens = [];
  let start = 0;
  let quoted = false;
  let escaped = false;
  let angle = 0;
  for (let index = 0; index < value.length; index += 1) {
    const char = value[index];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (quoted && char === "\\") {
      escaped = true;
      continue;
    }
    if (char === '"')
      quoted = !quoted;
    if (!quoted) {
      if (char === "<")
        angle += 1;
      if (char === ">")
        angle -= 1;
      if (angle === 0 && /[,;\n\r]/u.test(char)) {
        tokens.push(value.slice(start, index));
        start = index + 1;
      }
    }
  }
  tokens.push(value.slice(start));
  const mailboxes = [];
  const issues = [];
  for (const token of tokens) {
    const raw = token.trim();
    if (!raw)
      continue;
    let mailbox = { address: raw };
    const named = /^("(?:[^"\\]|\\.)*"|[^"<>]+)\s*<([^<>]+)>$/u.exec(raw);
    if (named) {
      const display = named[1].trim();
      const name = display.startsWith('"') ? display.slice(1, -1).replace(/\\(.)/gu, "$1") : display;
      if (display.startsWith('"') || !/[(),;:\\]/u.test(display))
        mailbox = { name, address: named[2].trim() };
    }
    const message = mailboxError(mailbox.address) ?? mailboxNameError(mailbox.name);
    if (message) {
      issues.push({
        field: String(mailboxes.length),
        message: `${message} (${raw})`,
        input: raw
      });
      mailbox = { address: raw };
    }
    mailboxes.push(mailbox);
  }
  if (mailboxes.length > maxRecipients)
    issues.push({
      field: "",
      message: "Use at most 100 recipients per field."
    });
  return { mailboxes, issues };
}
function formatMailboxList(addresses) {
  return addresses.map(({ address, name }) => name ? `"${name.replace(/["\\]/gu, "\\$&")}" <${address}>` : address).join(", ");
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-composer-state.js
var EMPTY_COMPOSER = EMPTY_MAIL_COMPOSER;
var COMPOSER_RECOVERY_KEY_PREFIX = "nocobase:mail:composer-recovery:v1:";
function parseAddressList(value) {
  return parseMailboxList(value).mailboxes;
}
function replaceComposerSignature(composer, signatures, signatureId) {
  return {
    ...composer,
    ...replaceMailSignatureContent({ text: composer.text, html: composer.html }, signatures, signatureId)
  };
}
function buildComposerInput(accountId, identityId, _signatureId, composer, attachments, retainedAttachments) {
  var _a, _b, _c, _d, _e, _f;
  const body = composeMailBody(composer);
  return {
    accountId,
    identityId,
    // The editor owns the complete body, including any selected signature.
    signatureId: null,
    to: parseAddressList(composer.to),
    cc: parseAddressList(composer.cc),
    bcc: parseAddressList(composer.bcc),
    subject: composer.subject,
    text: body.text,
    html: body.html || void 0,
    replyBodyIncluded: composer.mode === "reply" || Boolean((_a = composer.draftSource) == null ? void 0 : _a.replyToMessageId) || ((_b = composer.forwardQuote) == null ? void 0 : _b.kind) === "reply" || ((_c = composer.removedForwardQuote) == null ? void 0 : _c.kind) === "reply" || void 0,
    inReplyToMessageId: composer.mode === "reply" ? composer.relatedMessageId : (_d = composer.draftSource) == null ? void 0 : _d.replyToMessageId,
    forwardOfMessageId: composer.mode === "forward" ? composer.relatedMessageId : (_e = composer.draftSource) == null ? void 0 : _e.forwardOfMessageId,
    ...composer.mode === "forward" && composer.forwardBodyIncluded || ((_f = composer.draftSource) == null ? void 0 : _f.forwardOfMessageId) ? { forwardBodyIncluded: true } : {},
    scheduledAt: composer.scheduledAt ? new Date(composer.scheduledAt).toISOString() : void 0,
    draftMessageId: composer.draftMessageId,
    attachmentIds: attachments.map((attachment) => attachment.id),
    retainedAttachmentIds: retainedAttachments.map((attachment) => attachment.id),
    idempotencyKey: createUuid()
  };
}
function buildDraftComposerInput(accountId, identityId, signatureId, composer, attachments, retainedAttachments) {
  return {
    ...buildComposerInput(accountId, identityId, signatureId, composer, attachments, retainedAttachments),
    to: draftAddresses(composer.to),
    cc: draftAddresses(composer.cc),
    bcc: draftAddresses(composer.bcc),
    scheduledAt: void 0
  };
}
function draftAddresses(value) {
  const parsed = parseMailboxList(value);
  return parsed.issues.length ? [{ address: value }] : parsed.mailboxes;
}
function composerFingerprint(composer, identityId, signatureId, attachments, retainedAttachments) {
  return JSON.stringify({
    mode: composer.mode,
    relatedMessageId: composer.relatedMessageId,
    forwardQuote: composer.forwardQuote,
    removedForwardQuote: composer.removedForwardQuote,
    fromAddress: composer.fromAddress,
    to: composer.to,
    cc: composer.cc,
    bcc: composer.bcc,
    subject: composer.subject,
    text: composer.text,
    html: composer.html,
    identityId,
    signatureId,
    attachmentIds: attachments.map((attachment) => attachment.id),
    retainedAttachmentIds: retainedAttachments.map((attachment) => attachment.id)
  });
}
function readComposerRecovery(accountId) {
  try {
    const raw = window.sessionStorage.getItem(composerRecoveryKey(accountId));
    if (!raw)
      return void 0;
    const snapshot = JSON.parse(raw);
    if (!isComposerRecoverySnapshot(snapshot) || snapshot.accountId !== accountId || !hasRecoveryContent(snapshot)) {
      return void 0;
    }
    return {
      ...snapshot,
      composer: {
        ...snapshot.composer,
        html: sanitizeMailHtml(snapshot.composer.html)
      }
    };
  } catch {
    clearComposerRecovery(accountId);
    return void 0;
  }
}
function hasRecoveryContent(snapshot) {
  const { composer } = snapshot;
  return Boolean(composer.to.trim() || composer.cc.trim() || composer.bcc.trim() || composer.subject.trim() || composer.text.trim() || composer.scheduledAt || composer.draftMessageId || snapshot.composeAttachments.length || snapshot.retainedAttachments.length);
}
function writeComposerRecovery(snapshot) {
  try {
    window.sessionStorage.setItem(composerRecoveryKey(snapshot.accountId), JSON.stringify(snapshot));
  } catch {
  }
}
function clearComposerRecovery(accountId) {
  try {
    window.sessionStorage.removeItem(composerRecoveryKey(accountId));
  } catch {
  }
}
function composerRecoveryKey(accountId) {
  return `${COMPOSER_RECOVERY_KEY_PREFIX}${accountId}`;
}
function isComposerRecoverySnapshot(value) {
  if (!isRecord(value) || value.version !== 1)
    return false;
  if (typeof value.accountId !== "string" || typeof value.identityId !== "string" || value.signatureId !== void 0 && typeof value.signatureId !== "string" || !isRecord(value.composer) || !Array.isArray(value.composeAttachments) || !value.composeAttachments.every(isRecoveryAttachment) || !Array.isArray(value.retainedAttachments) || !value.retainedAttachments.every(isRecoveryAttachment) || value.savedFingerprint !== void 0 && typeof value.savedFingerprint !== "string") {
    return false;
  }
  const composer = value.composer;
  const quotes = [composer.forwardQuote, composer.removedForwardQuote];
  return quotes.every((quote) => quote === void 0 || isRecord(quote) && ["id", "accountId", "html", "text"].every((field) => typeof quote[field] === "string") && Array.isArray(quote.attachments) && quote.attachments.every(isRecoveryAttachment)) && ["new", "reply", "forward", "edit"].includes(String(composer.mode)) && ["relatedMessageId", "draftMessageId", "fromAddress"].every((field) => composer[field] === void 0 || typeof composer[field] === "string") && ["to", "cc", "bcc", "subject", "text", "html", "scheduledAt"].every((field) => typeof composer[field] === "string");
}
function isRecoveryAttachment(value) {
  return isRecord(value) && typeof value.id === "string" && typeof value.fileName === "string" && typeof value.contentType === "string" && typeof value.size === "number" && Number.isFinite(value.size) && value.size >= 0;
}
function isRecord(value) {
  return typeof value === "object" && value !== null;
}
function findProviderCapabilities(account, providers) {
  var _a;
  if (!account)
    return void 0;
  return (_a = providers.find((provider) => provider.type === account.provider.type && provider.name === account.provider.name)) == null ? void 0 : _a.capabilities;
}
function formatIdentity(identity) {
  return identity.displayName ? `${identity.displayName} <${identity.address}>` : identity.address;
}
function localDateTimeMinimum() {
  const now = new Date(Date.now() + 6e4);
  const offset = now.getTimezoneOffset() * 6e4;
  return new Date(now.getTime() - offset).toISOString().slice(0, 16);
}
function formatBytes(size) {
  if (size < 1024)
    return `${size} B`;
  if (size < 1024 * 1024)
    return `${Math.ceil(size / 1024)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}
function formatAddressList(addresses) {
  return formatMailboxList(addresses);
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/pages/mail-workspace-page.js
var import_react6 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-workspace-composer.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react5 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-composer.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react4 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-composer-completion.js
function logCompletionFailure() {
  console.error("Mail completion callback failed. Handle integration errors in onComplete or onCompletionError.");
}
function reportComposerCompletionError(handler, error) {
  if (!handler) {
    logCompletionFailure();
    return;
  }
  try {
    void Promise.resolve(handler(error)).catch(logCompletionFailure);
  } catch {
    logCompletionFailure();
  }
}
function notifyComposerCompletion(callback, handler, ...args) {
  try {
    void Promise.resolve(callback(...args)).catch((error) => {
      reportComposerCompletionError(handler, error);
    });
  } catch (error) {
    reportComposerCompletionError(handler, error);
  }
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/hooks/use-mail-composer.js
var import_react3 = __toESM(require_react(), 1);
var AUTO_SAVE_DELAY_MS = 2e3;
var AUTO_SAVE_MAX_WAIT_MS = 1e4;
function useMailComposer({ request, allowBulkSend = false, senderSelection, accounts, providers, onClose, onComplete, onCompletionError }) {
  var _a, _b;
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const mail = useMailClient();
  const complete = (0, import_react3.useCallback)((...args) => {
    notifyComposerCompletion(onComplete, onCompletionError, ...args);
  }, [onComplete, onCompletionError]);
  const [error, setError] = (0, import_react3.useState)();
  const [checkedRecipients, setCheckedRecipients] = (0, import_react3.useState)({});
  const recipientToRef = (0, import_react3.useRef)(null);
  const recipientCcRef = (0, import_react3.useRef)(null);
  const recipientBccRef = (0, import_react3.useRef)(null);
  const [focusRecipient, setFocusRecipient] = (0, import_react3.useState)();
  const [initialRecovery] = (0, import_react3.useState)(() => request.value.mode === "new" ? readComposerRecovery(request.accountId) : void 0);
  const [composer, setComposer] = (0, import_react3.useState)(request.value);
  const composerAccountId = request.accountId;
  const [composerIdentities, setComposerIdentities] = (0, import_react3.useState)([]);
  const [localIdentityId, setLocalIdentityId] = (0, import_react3.useState)("");
  const identityId = (senderSelection == null ? void 0 : senderSelection.identityId) ?? localIdentityId;
  const setIdentityId = (id) => {
    if (senderSelection)
      senderSelection.onChange(composerAccountId, id);
    else
      setLocalIdentityId(id);
  };
  const [ccVisible, setCcVisible] = (0, import_react3.useState)(Boolean(request.value.cc.trim()));
  const [bccVisible, setBccVisible] = (0, import_react3.useState)(Boolean(request.value.bcc.trim()));
  (0, import_react3.useEffect)(() => {
    var _a2;
    if (focusRecipient) {
      const ref = focusRecipient.field === "to" ? recipientToRef : focusRecipient.field === "cc" ? recipientCcRef : recipientBccRef;
      (_a2 = ref.current) == null ? void 0 : _a2.focus();
    }
  }, [focusRecipient]);
  const recipientError = (field, bulk = false) => {
    var _a2;
    const value = (composer == null ? void 0 : composer[field]) ?? "";
    const parsed = parseMailboxList(value, bulk && field === "to" ? Infinity : 100);
    if (field === "to" && parsed.mailboxes.length === 0)
      return t("workspace.recipientRequired");
    if (parsed.issues.length)
      return t("workspace.invalidRecipient", {
        value: (((_a2 = parsed.issues[0]) == null ? void 0 : _a2.input) ?? value).slice(0, 160)
      });
    return void 0;
  };
  const validateRecipient = (field) => {
    setCheckedRecipients((current) => ({
      ...current,
      [field]: {
        value: (composer == null ? void 0 : composer[field]) ?? "",
        message: recipientError(field)
      }
    }));
  };
  const recipientErrors = Object.fromEntries(["to", "cc", "bcc"].map((field) => {
    const checked = checkedRecipients[field];
    return [
      field,
      checked ? checked.value === (composer == null ? void 0 : composer[field]) ? checked.message : recipientError(field) : void 0
    ];
  }));
  const [scheduleEnabled, setScheduleEnabled] = (0, import_react3.useState)(Boolean(request.value.scheduledAt));
  const [signatures, setSignatures] = (0, import_react3.useState)([]);
  const [signatureId, setSignatureId] = (0, import_react3.useState)((initialRecovery == null ? void 0 : initialRecovery.signatureId) ?? "");
  const [sending, setSending] = (0, import_react3.useState)(false);
  const [autoSaving, setAutoSaving] = (0, import_react3.useState)(false);
  const [draftSaveStatus, setDraftSaveStatus] = (0, import_react3.useState)("idle");
  const [recoveryOffer, setRecoveryOffer] = (0, import_react3.useState)(initialRecovery);
  const [templates, setTemplates] = (0, import_react3.useState)([]);
  const [uploading, setUploading] = (0, import_react3.useState)(false);
  const [composeAttachments, setComposeAttachments] = (0, import_react3.useState)(request.uploads ?? []);
  const [retainedAttachments, setRetainedAttachments] = (0, import_react3.useState)(request.attachments);
  const attachmentInputRef = (0, import_react3.useRef)(null);
  const draftMessageIdRef = (0, import_react3.useRef)(request.value.draftMessageId);
  const [lastSavedFingerprint, setLastSavedFingerprint] = (0, import_react3.useState)(() => composerFingerprint(request.value, "", "", [], request.attachments));
  const failedFingerprintRef = (0, import_react3.useRef)(void 0);
  const composerSessionRef = (0, import_react3.useRef)(0);
  const pendingSaveRef = (0, import_react3.useRef)(void 0);
  const [initialDraftKey] = (0, import_react3.useState)(() => (initialRecovery == null ? void 0 : initialRecovery.draftKey) ?? createUuid());
  const draftKeyRef = (0, import_react3.useRef)(initialDraftKey);
  const draftRevisionRef = (0, import_react3.useRef)((initialRecovery == null ? void 0 : initialRecovery.draftRevision) ?? request.value.draftRevision ?? 0);
  const dirtySinceRef = (0, import_react3.useRef)(void 0);
  const endingRef = (0, import_react3.useRef)(false);
  const copiedAttachmentsRef = (0, import_react3.useRef)(/* @__PURE__ */ new Map());
  const requestError = (0, import_react3.useCallback)((cause) => {
    setError(mailErrorMessage(cause, t("errors.requestFailed", { defaultValue: "Mail request failed." })));
  }, [t]);
  const composerAccount = accounts.find((account) => account.id === composerAccountId);
  const composerProviderCapabilities = findProviderCapabilities(composerAccount, providers);
  const sendableComposerIdentities = composerIdentities.filter((identity) => identity.canSend);
  const composerCanSend = Boolean((composerAccount == null ? void 0 : composerAccount.status) === "active" && (composerProviderCapabilities == null ? void 0 : composerProviderCapabilities.send));
  const composerCanDraft = Boolean((composerAccount == null ? void 0 : composerAccount.status) === "active" && (composerProviderCapabilities == null ? void 0 : composerProviderCapabilities.send));
  (0, import_react3.useEffect)(() => {
    let active = true;
    const next = request.value;
    const existingAttachments = request.attachments;
    const targetAccountId = request.accountId;
    const recovery = initialRecovery;
    void mail.listTemplates().then((items) => {
      if (active)
        setTemplates(items);
    }, (cause) => {
      if (active)
        requestError(cause);
    });
    void mail.listSignatures(targetAccountId).then((items) => {
      if (!active)
        return;
      setSignatures(items);
      const nextSignatureId = resolveSignatureSelection(recovery == null ? void 0 : recovery.signatureId, items);
      setSignatureId(nextSignatureId);
      if (next.mode !== "edit" && !next.text.trim() && !next.html.trim()) {
        setComposer((current) => current ? replaceComposerSignature(current, items, nextSignatureId) : current);
      }
    }, (cause) => {
      if (active)
        requestError(cause);
    });
    void mail.listIdentities(targetAccountId).then((items) => {
      var _a2, _b2, _c, _d;
      if (!active)
        return;
      setComposerIdentities(items);
      const nextIdentityId = ((_a2 = items.find((identity) => identity.canSend && identity.id === (recovery == null ? void 0 : recovery.identityId))) == null ? void 0 : _a2.id) ?? ((_b2 = items.find((identity) => {
        var _a3;
        return identity.canSend && identity.address.toLowerCase() === ((_a3 = next.fromAddress) == null ? void 0 : _a3.toLowerCase());
      })) == null ? void 0 : _b2.id) ?? ((_c = items.find((identity) => identity.isPrimary && identity.canSend)) == null ? void 0 : _c.id) ?? ((_d = items.find((identity) => identity.canSend)) == null ? void 0 : _d.id) ?? "";
      setLocalIdentityId(nextIdentityId);
      if (!recovery) {
        setLastSavedFingerprint(composerFingerprint(next, nextIdentityId, "", [], existingAttachments));
      }
    }, (cause) => {
      if (active)
        requestError(cause);
    });
    return () => {
      active = false;
      composerSessionRef.current += 1;
    };
  }, [initialRecovery, mail, request, requestError]);
  const persistDraft = (0, import_react3.useCallback)((snapshot, uploads, retained) => {
    const revision = ++draftRevisionRef.current;
    const pending = (pendingSaveRef.current ?? Promise.resolve()).catch(() => void 0).then(() => mail.saveDraft({
      ...buildDraftComposerInput(composerAccountId, identityId, signatureId, {
        ...snapshot,
        draftMessageId: draftMessageIdRef.current ?? snapshot.draftMessageId
      }, uploads, retained),
      draftKey: draftKeyRef.current,
      draftRevision: revision,
      idempotencyKey: draftKeyRef.current
    })).then((draft) => {
      draftMessageIdRef.current = draft.id;
      if (draft.draftRevision !== void 0) {
        draftRevisionRef.current = Math.max(draftRevisionRef.current, draft.draftRevision);
        if (draft.draftRevision !== revision) {
          throw new Error("The draft snapshot was not persisted.");
        }
      }
      return draft;
    }).catch(async (error2) => {
      const id = draftMessageIdRef.current;
      if (id && !endingRef.current) {
        const current = await mail.getMessage(composerAccountId, id).catch(() => void 0);
        if ((current == null ? void 0 : current.draftRevision) !== void 0)
          draftRevisionRef.current = Math.max(draftRevisionRef.current, current.draftRevision);
      }
      throw error2;
    });
    pendingSaveRef.current = pending;
    return pending;
  }, [mail, composerAccountId, identityId, signatureId]);
  const closeComposer = (sent = false) => {
    if (!sent && (sending || uploading))
      return;
    endingRef.current = true;
    if (!sent && composer && composerHasContent && composerCanDraft) {
      const snapshot = composer;
      void persistDraft(snapshot, composeAttachments, retainedAttachments).then((draft) => {
        const recovery = readComposerRecovery(composerAccountId);
        if ((recovery == null ? void 0 : recovery.draftKey) !== draftKeyRef.current)
          return;
        writeComposerRecovery({
          ...recovery,
          draftRevision: draft.draftRevision ?? draftRevisionRef.current,
          composer: { ...recovery.composer, draftMessageId: draft.id }
        });
      }).catch(() => {
      });
    }
    if (sent)
      clearComposerRecovery(composerAccountId);
    composerSessionRef.current += 1;
    setComposer(void 0);
    onClose();
  };
  const sendComposer = (mode = "normal") => {
    var _a2, _b2;
    if (!composer || !composerAccountId || !identityId || !composerCanSend || sending || uploading || mode === "bulk" && !allowBulkSend)
      return;
    const errors = Object.fromEntries(["to", "cc", "bcc"].map((field) => [
      field,
      recipientError(field, mode === "bulk")
    ]));
    setCheckedRecipients(Object.fromEntries(["to", "cc", "bcc"].map((field) => [
      field,
      { value: composer[field], message: errors[field] }
    ])));
    const firstInvalid = ["to", "cc", "bcc"].find((field) => errors[field]);
    if (firstInvalid) {
      if (errors.cc)
        setCcVisible(true);
      if (errors.bcc)
        setBccVisible(true);
      setFocusRecipient({ field: firstInvalid });
      return;
    }
    const to = parseAddressList(composer.to);
    if (!composer.text.trim() && !/<img\b/iu.test(composer.html) && !((_a2 = composer.forwardQuote) == null ? void 0 : _a2.text.trim()) && !((_b2 = composer.forwardQuote) == null ? void 0 : _b2.html.trim())) {
      setError(t("workspace.messageRequired", {
        defaultValue: "Add a message body."
      }));
      return;
    }
    if (scheduleEnabled && !composer.scheduledAt) {
      setError(t("workspace.scheduledAtRequired", {
        defaultValue: "Choose a send time."
      }));
      return;
    }
    const seenRecipients = /* @__PURE__ */ new Set();
    const recipients = to.filter((recipient) => {
      const address = recipient.address.toLowerCase();
      if (seenRecipients.has(address))
        return false;
      seenRecipients.add(address);
      return true;
    });
    if (mode === "bulk") {
      if (composer.cc.trim() || composer.bcc.trim()) {
        setError(t("dev.sendHub.bulkNoCopies", {
          defaultValue: "Separate sending does not support Cc or Bcc. Clear them to send separately."
        }));
        return;
      }
      if (recipients.length > 100) {
        setError(t("dev.bulkSend.tooManyRecipients", {
          defaultValue: "Bulk sending supports at most 100 recipients."
        }));
        return;
      }
    }
    if (!composer.subject.trim() && !window.confirm(t("workspace.emptySubjectConfirm", {
      defaultValue: "Send this message without a subject?"
    })))
      return;
    endingRef.current = true;
    setSending(true);
    setError(void 0);
    let input = buildComposerInput(composerAccountId, identityId, signatureId, composer, composeAttachments, retainedAttachments);
    let submitted = false;
    let completion = {
      kind: "normal",
      input: structuredClone(input),
      submissions: []
    };
    const sendBulk = async () => {
      const attachmentIds = [...input.attachmentIds ?? []];
      for (const attachment of retainedAttachments) {
        const cachedId = attachment.outboundAttachmentId ?? copiedAttachmentsRef.current.get(attachment.id);
        if (cachedId) {
          attachmentIds.push(cachedId);
          continue;
        }
        const stream = await mail.downloadAttachment(composerAccountId, input.draftMessageId ?? attachment.messageId, attachment.id);
        const blob = await new Response(stream).blob();
        const uploaded = await mail.uploadAttachment(new File([blob], attachment.fileName, {
          type: attachment.contentType
        }));
        copiedAttachmentsRef.current.set(attachment.id, uploaded.id);
        attachmentIds.push(uploaded.id);
      }
      const bulkInput = {
        accountId: input.accountId,
        identityId: input.identityId,
        signatureId: input.signatureId,
        recipients,
        subject: input.subject,
        text: input.text,
        html: input.html,
        attachmentIds: [...new Set(attachmentIds)],
        scheduledAt: input.scheduledAt,
        sourceDraftMessageId: input.draftMessageId,
        draftKey: draftKeyRef.current,
        inReplyToMessageId: input.inReplyToMessageId,
        forwardOfMessageId: input.forwardOfMessageId,
        forwardBodyIncluded: input.forwardBodyIncluded
      };
      const wire = { ...bulkInput, idempotencyKey: input.idempotencyKey };
      completion = {
        kind: "bulk",
        input: structuredClone(wire),
        submissions: []
      };
      writePendingDelivery({
        accountId: composerAccountId,
        mode: "bulk",
        input: wire
      });
      submitted = true;
      return mail.sendBulk(wire);
    };
    const sendSingle = () => {
      completion = {
        kind: "normal",
        input: structuredClone(input),
        submissions: []
      };
      writePendingDelivery({
        accountId: composerAccountId,
        mode: "normal",
        input
      });
      submitted = true;
      return mail.sendMessage(input).then((result) => [result]);
    };
    const operation = (async () => {
      input = {
        ...input,
        draftMessageId: draftMessageIdRef.current ?? input.draftMessageId,
        draftKey: draftKeyRef.current
      };
      return mode === "bulk" ? sendBulk() : sendSingle();
    })();
    void operation.then((results) => {
      var _a3;
      const rejectedRecipients = results.flatMap((result) => {
        var _a4, _b3;
        return ((_b3 = (_a4 = result.error) == null ? void 0 : _a4.recipients) == null ? void 0 : _b3.rejected) ?? [];
      });
      const operationError = (_a3 = results.find((result) => result.error)) == null ? void 0 : _a3.error;
      const outcome = results.some((result) => result.status === "unknown") ? "unknown" : results.some((result) => result.status === "failed") ? "failed" : rejectedRecipients.length > 0 ? "partial" : "accepted";
      clearPendingDelivery(composerAccountId, input.idempotencyKey);
      const details = {
        ...completion,
        submissions: structuredClone(results)
      };
      try {
        closeComposer(true);
      } finally {
        complete(outcome === "accepted" && input.scheduledAt ? "scheduled" : outcome, rejectedRecipients, operationError, details);
      }
    }, (error2) => {
      var _a3, _b3;
      if (!submitted || error2 instanceof ApiClientError && [400, 401, 403, 404, 422].includes(error2.status)) {
        clearPendingDelivery(composerAccountId, input.idempotencyKey);
        endingRef.current = false;
        if (error2 instanceof ApiClientError && error2.status === 400) {
          const payload = error2.payload;
          const fields = (_b3 = (_a3 = payload == null ? void 0 : payload.error) == null ? void 0 : _a3.fieldViolations) == null ? void 0 : _b3.map(({ field }) => field == null ? void 0 : field.split(".")[0]);
          const targets = [
            ...new Set(fields == null ? void 0 : fields.filter((value) => value === "to" || value === "cc" || value === "bcc" || value === "recipients").map((field) => field === "recipients" ? "to" : field))
          ];
          if (targets.length) {
            setCheckedRecipients((current) => ({
              ...current,
              ...Object.fromEntries(targets.map((target) => [
                target,
                {
                  value: composer[target],
                  message: t("workspace.invalidRecipient", {
                    value: composer[target].slice(0, 160)
                  })
                }
              ]))
            }));
            if (targets.includes("cc"))
              setCcVisible(true);
            if (targets.includes("bcc"))
              setBccVisible(true);
            setFocusRecipient({ field: targets[0] });
          }
        }
        requestError(error2);
        return;
      }
      try {
        closeComposer(true);
      } finally {
        complete("unknown", void 0, void 0, completion);
      }
    }).catch((error2) => reportComposerCompletionError(onCompletionError, error2)).finally(() => setSending(false));
  };
  const uploadInlineImage = async (file) => {
    if (!/^image\/(?:png|jpeg|gif|webp)$/iu.test(file.type)) {
      const error2 = new Error(t("workspace.invalidImageType"));
      requestError(error2);
      throw error2;
    }
    setUploading(true);
    setError(void 0);
    try {
      const attachment = await mail.uploadAttachment(file);
      setComposeAttachments((current) => [...current, attachment]);
      return {
        cid: `cid:${uploadedImageContentId(attachment.id)}`,
        src: resolveAppUrl(`/api/mail/attachments/${encodeURIComponent(attachment.id)}`)
      };
    } catch (error2) {
      requestError(error2);
      throw error2;
    } finally {
      setUploading(false);
    }
  };
  const uploadComposerAttachments = (files) => {
    if (!(files == null ? void 0 : files.length) || uploading)
      return;
    setUploading(true);
    setError(void 0);
    void Promise.all([...files].map((file) => mail.uploadAttachment(file))).then((uploaded) => setComposeAttachments((current) => [...current, ...uploaded])).catch(requestError).finally(() => {
      setUploading(false);
      if (attachmentInputRef.current)
        attachmentInputRef.current.value = "";
    });
  };
  const currentComposerFingerprint = composer ? composerFingerprint(composer, identityId, signatureId, composeAttachments, retainedAttachments) : void 0;
  const composerHasContent = Boolean(composer && (composer.to.trim() || composer.cc.trim() || composer.bcc.trim() || composer.subject.trim() || composer.text.trim() || /<img\b/iu.test(composer.html) || composer.scheduledAt || composeAttachments.length || retainedAttachments.length));
  const composerHasRequiredContent = Boolean(composer && (composer.text.trim() || /<img\b/iu.test(composer.html) || ((_a = composer.forwardQuote) == null ? void 0 : _a.text.trim()) || ((_b = composer.forwardQuote) == null ? void 0 : _b.html.trim())) && (!scheduleEnabled || composer.scheduledAt));
  const composerHasUnsavedChanges = Boolean(composer && (currentComposerFingerprint !== lastSavedFingerprint || composer.scheduledAt));
  (0, import_react3.useEffect)(() => {
    if (!composer || !composerAccountId || !currentComposerFingerprint)
      return;
    if (recoveryOffer)
      return;
    if (!composerHasContent && !composer.draftMessageId) {
      clearComposerRecovery(composerAccountId);
      return;
    }
    writeComposerRecovery({
      version: 1,
      accountId: composerAccountId,
      identityId,
      signatureId,
      composer,
      composeAttachments,
      retainedAttachments,
      savedFingerprint: lastSavedFingerprint,
      draftKey: draftKeyRef.current,
      draftRevision: draftRevisionRef.current
    });
  }, [
    composeAttachments,
    composerAccountId,
    composer,
    composerHasContent,
    currentComposerFingerprint,
    draftSaveStatus,
    identityId,
    signatureId,
    lastSavedFingerprint,
    recoveryOffer,
    retainedAttachments
  ]);
  const latestComposerFingerprintRef = (0, import_react3.useRef)(currentComposerFingerprint);
  (0, import_react3.useEffect)(() => {
    latestComposerFingerprintRef.current = currentComposerFingerprint;
  }, [currentComposerFingerprint]);
  const saveComposer = (0, import_react3.useCallback)((closeAfterSave = false) => {
    if (!composer || endingRef.current || !composerAccountId || !identityId || !composerCanDraft || recoveryOffer || sending || uploading || autoSaving)
      return;
    const session = composerSessionRef.current;
    const snapshot = composer;
    const fingerprint = currentComposerFingerprint;
    dirtySinceRef.current = void 0;
    setAutoSaving(true);
    setDraftSaveStatus("saving");
    void persistDraft(snapshot, composeAttachments, retainedAttachments).then((draft) => {
      if (composerSessionRef.current !== session || endingRef.current)
        return;
      setLastSavedFingerprint(fingerprint);
      failedFingerprintRef.current = void 0;
      setComposer((current) => current ? {
        ...current,
        draftMessageId: draft.id,
        draftConflict: void 0
      } : current);
      setDraftSaveStatus("saved");
      if (closeAfterSave && latestComposerFingerprintRef.current === fingerprint) {
        const details = {
          kind: "draft",
          submissions: [],
          draft: { id: draft.id, accountId: draft.accountId }
        };
        endingRef.current = true;
        clearComposerRecovery(composerAccountId);
        composerSessionRef.current += 1;
        setComposer(void 0);
        try {
          onClose();
        } catch (error2) {
          reportComposerCompletionError(onCompletionError, error2);
        }
        complete("draft", void 0, void 0, details);
      }
    }).catch(() => {
      if (composerSessionRef.current !== session || endingRef.current)
        return;
      failedFingerprintRef.current = fingerprint;
      setDraftSaveStatus("failed");
    }).finally(() => {
      if (composerSessionRef.current === session)
        setAutoSaving(false);
    });
  }, [
    onClose,
    onCompletionError,
    complete,
    composer,
    composerAccountId,
    identityId,
    composerCanDraft,
    recoveryOffer,
    sending,
    uploading,
    autoSaving,
    currentComposerFingerprint,
    persistDraft,
    composeAttachments,
    retainedAttachments
  ]);
  (0, import_react3.useEffect)(() => {
    if (!composer || endingRef.current || !composerAccountId || !identityId || !composerCanDraft || recoveryOffer || sending || uploading)
      return;
    if (!composerHasContent && !composer.draftMessageId || currentComposerFingerprint === lastSavedFingerprint) {
      dirtySinceRef.current = void 0;
      return;
    }
    dirtySinceRef.current ?? (dirtySinceRef.current = Date.now());
    if (autoSaving)
      return;
    const fingerprint = currentComposerFingerprint;
    const retrying = failedFingerprintRef.current === fingerprint;
    const delay = retrying ? AUTO_SAVE_MAX_WAIT_MS : Math.max(0, Math.min(AUTO_SAVE_DELAY_MS, AUTO_SAVE_MAX_WAIT_MS - (Date.now() - dirtySinceRef.current)));
    const timer = window.setTimeout(() => {
      if (endingRef.current)
        return;
      saveComposer();
    }, delay);
    return () => window.clearTimeout(timer);
  }, [
    saveComposer,
    persistDraft,
    autoSaving,
    composeAttachments,
    composerAccountId,
    composer,
    composerHasContent,
    currentComposerFingerprint,
    composerCanDraft,
    identityId,
    signatureId,
    lastSavedFingerprint,
    recoveryOffer,
    mail,
    retainedAttachments,
    sending,
    uploading
  ]);
  const restoreDraft = () => {
    if (!recoveryOffer || sending || autoSaving || uploading)
      return;
    composerSessionRef.current += 1;
    draftMessageIdRef.current = recoveryOffer.composer.draftMessageId;
    setLastSavedFingerprint(recoveryOffer.savedFingerprint);
    setComposer(recoveryOffer.composer);
    draftKeyRef.current = recoveryOffer.draftKey ?? draftKeyRef.current;
    draftRevisionRef.current = recoveryOffer.draftRevision ?? draftRevisionRef.current;
    setIdentityId(recoveryOffer.identityId);
    setSignatureId(resolveSignatureSelection(recoveryOffer.signatureId, signatures));
    setCcVisible(Boolean(recoveryOffer.composer.cc.trim()));
    setBccVisible(Boolean(recoveryOffer.composer.bcc.trim()));
    setScheduleEnabled(Boolean(recoveryOffer.composer.scheduledAt));
    setComposeAttachments(recoveryOffer.composeAttachments);
    setRetainedAttachments(recoveryOffer.retainedAttachments);
    setRecoveryOffer(void 0);
  };
  const discardRecovery = () => {
    clearComposerRecovery(composerAccountId);
    setLastSavedFingerprint(currentComposerFingerprint);
    setRecoveryOffer(void 0);
  };
  return {
    restoreDraft,
    discardRecovery,
    t,
    error,
    recipientErrors,
    recipientToRef,
    recipientCcRef,
    recipientBccRef,
    validateRecipient,
    composer,
    setComposer,
    composerAccountId,
    identityId,
    setIdentityId,
    ccVisible,
    setCcVisible,
    bccVisible,
    setBccVisible,
    scheduleEnabled,
    setScheduleEnabled,
    signatures,
    signatureId,
    setSignatureId,
    sending,
    autoSaving,
    draftSaveStatus,
    setDraftSaveStatus,
    recoveryOffer,
    templates,
    uploading,
    composeAttachments,
    setComposeAttachments,
    retainedAttachments,
    setRetainedAttachments,
    attachmentInputRef,
    sendableComposerIdentities,
    composerCanSend,
    composerCanDraft,
    closeComposer,
    saveComposer,
    sendComposer,
    uploadComposerAttachments,
    uploadInlineImage,
    composerHasRequiredContent,
    composerHasUnsavedChanges
  };
}
function resolveSignatureSelection(signatureId, signatures) {
  if (signatureId === "__none__")
    return signatureId;
  if (signatureId && signatures.some((signature) => signature.id === signatureId))
    return signatureId;
  return signatures.some((signature) => signature.isDefault) ? "" : "__none__";
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-composer.js
function MailComposer(props) {
  var _a, _b;
  const fieldId = (0, import_react4.useId)();
  const Surface = props.inline ? "section" : DialogPopup;
  const Title = props.inline ? "h2" : DialogTitle;
  const { templateVariables } = props;
  const extensions = useMailExtensions();
  const toolbarItems = extensions.slots.composeToolbar.list();
  const mobile = (0, import_react4.useSyncExternalStore)(subscribeToMobileLayout, isMobileLayout, () => false);
  const { restoreDraft, discardRecovery, t, error, recipientErrors, recipientToRef, recipientCcRef, recipientBccRef, validateRecipient, composer, setComposer, composerAccountId, identityId, setIdentityId, ccVisible, setCcVisible, bccVisible, setBccVisible, scheduleEnabled, setScheduleEnabled, signatures, signatureId, setSignatureId, sending, draftSaveStatus, setDraftSaveStatus, recoveryOffer, templates, uploading, composeAttachments, setComposeAttachments, retainedAttachments, setRetainedAttachments, attachmentInputRef, sendableComposerIdentities, composerCanSend, composerCanDraft, autoSaving, saveComposer, closeComposer, sendComposer, uploadComposerAttachments, uploadInlineImage, composerHasRequiredContent, composerHasUnsavedChanges } = useMailComposer(props);
  const bodyImageIds = referencedImageIds(((composer == null ? void 0 : composer.html) ?? "") + (((_a = composer == null ? void 0 : composer.forwardQuote) == null ? void 0 : _a.html) ?? ""));
  const visibleUploads = composeAttachments.filter((attachment) => !bodyImageIds.has(normalizeImageId(uploadedImageContentId(attachment.id))));
  const visibleRetained = retainedAttachments.filter((attachment) => !attachment.inline);
  const senderOptions = ((_b = props.senderSelection) == null ? void 0 : _b.options) ?? sendableComposerIdentities.map((identity) => ({
    accountId: composerAccountId,
    identity
  }));
  return (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: (0, import_jsx_runtime.jsx)(ComposerFrame, { inline: props.inline, open: Boolean(composer) && props.active !== false, modal: mobile, disablePointerDismissal: true, onOpenChange: (open, event) => {
    if (!open) {
      if (event.reason === "outside-press" || sending || uploading) {
        event.cancel();
        return;
      }
      closeComposer();
    }
  }, children: composer ? (0, import_jsx_runtime.jsxs)(Surface, { ...props.inline ? {} : { initialFocus: recipientToRef }, "aria-label": t("workspace.composerTitle", {
    defaultValue: "New message"
  }), className: props.inline ? "flex min-h-0 flex-col overflow-hidden rounded-2xl border bg-background shadow-sm" : "fixed inset-0 z-50 flex h-svh w-full flex-col overflow-hidden bg-background shadow-2xl outline-none sm:inset-auto sm:right-5 sm:bottom-5 sm:h-auto sm:max-h-[calc(100svh-2.5rem)] sm:w-[min(42rem,calc(100vw-2.5rem))] sm:rounded-2xl sm:border", children: [(0, import_jsx_runtime.jsxs)("header", { className: "flex items-center border-b bg-muted/30 px-4 py-3", children: [(0, import_jsx_runtime.jsx)(Title, { className: props.inline ? "font-semibold" : "text-base font-semibold", children: t(`workspace.composer.${composer.mode}`, {
    defaultValue: composer.mode === "reply" ? "Reply" : composer.mode === "forward" ? "Forward" : composer.mode === "edit" ? "Edit draft" : "New message"
  }) }), !props.inline ? (0, import_jsx_runtime.jsx)(Button, { "aria-label": t("workspace.closeComposer", {
    defaultValue: "Close composer"
  }), className: "ml-auto size-8 px-0", disabled: sending || uploading, onClick: () => closeComposer(), variant: "ghost", children: (0, import_jsx_runtime.jsx)(X, {}) }) : null] }), error ? (0, import_jsx_runtime.jsx)("div", { role: "alert", className: "shrink-0 border-b border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive", children: error }) : null, (0, import_jsx_runtime.jsxs)("div", { className: "min-h-0 flex-1 space-y-3 overflow-y-auto p-4", children: [recoveryOffer ? (0, import_jsx_runtime.jsxs)("div", { className: "rounded-lg border border-primary/30 bg-primary/5 p-3 text-sm", role: "status", children: [(0, import_jsx_runtime.jsx)("p", { className: "font-medium", children: t("workspace.recoveryAvailable", {
    defaultValue: "An unfinished message can be restored."
  }) }), (0, import_jsx_runtime.jsxs)("div", { className: "mt-2 flex gap-2", children: [(0, import_jsx_runtime.jsx)(Button, { onClick: restoreDraft, type: "button", children: t("workspace.restoreDraft", {
    defaultValue: "Restore"
  }) }), (0, import_jsx_runtime.jsx)(Button, { onClick: discardRecovery, type: "button", variant: "outline", children: t("workspace.discardRecovery", {
    defaultValue: "Discard"
  }) })] })] }) : null, (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap items-end gap-2", children: (0, import_jsx_runtime.jsxs)("label", { className: "grid min-w-0 flex-1 gap-2 text-sm font-medium", children: [t("workspace.from", { defaultValue: "From address" }), (0, import_jsx_runtime.jsxs)(NativeSelect, { disabled: senderOptions.length === 0, onChange: (event) => {
    const selected = senderOptions.find(({ accountId, identity }) => (props.senderSelection ? JSON.stringify([accountId, identity.id]) : identity.id) === event.target.value);
    if (!selected)
      return;
    if (props.senderSelection) {
      props.senderSelection.onChange(selected.accountId, selected.identity.id);
    } else
      setIdentityId(selected.identity.id);
  }, value: props.senderSelection && identityId ? JSON.stringify([composerAccountId, identityId]) : identityId, children: [senderOptions.length === 0 ? (0, import_jsx_runtime.jsx)("option", { value: "", children: t("workspace.noSenders", {
    defaultValue: "No sender addresses available"
  }) }) : null, senderOptions.map(({ accountId, identity }) => (0, import_jsx_runtime.jsx)("option", { value: props.senderSelection ? JSON.stringify([accountId, identity.id]) : identity.id, children: formatIdentity(identity) }, JSON.stringify([accountId, identity.id])))] })] }) }), (0, import_jsx_runtime.jsxs)("div", { className: "space-y-2", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [(0, import_jsx_runtime.jsx)(Input, { disabled: sending, "aria-label": t("workspace.to", { defaultValue: "TO" }), className: "min-w-0 flex-1", id: `${fieldId}-to`, ref: recipientToRef, "aria-invalid": Boolean(recipientErrors.to), "aria-describedby": recipientErrors.to ? `${fieldId}-to-error` : void 0, onBlur: () => validateRecipient("to"), onChange: (event) => setComposer((current) => current ? { ...current, to: event.target.value } : current), placeholder: t("workspace.to", { defaultValue: "TO" }), value: composer.to }), (0, import_jsx_runtime.jsxs)("div", { className: "flex shrink-0 items-center gap-1", children: [(0, import_jsx_runtime.jsx)(Button, { "aria-controls": `${fieldId}-cc`, "aria-expanded": ccVisible, "aria-pressed": ccVisible, className: "h-9 px-1.5 text-sm font-normal text-muted-foreground", onClick: () => setCcVisible((visible) => !visible), type: "button", variant: "ghost", children: t("workspace.showCc", { defaultValue: "Cc" }) }), (0, import_jsx_runtime.jsx)(Button, { "aria-controls": `${fieldId}-bcc`, "aria-expanded": bccVisible, "aria-pressed": bccVisible, className: "h-9 px-1.5 text-sm font-normal text-muted-foreground", onClick: () => setBccVisible((visible) => !visible), type: "button", variant: "ghost", children: t("workspace.showBcc", { defaultValue: "Bcc" }) })] })] }), recipientErrors.to ? (0, import_jsx_runtime.jsx)("p", { id: `${fieldId}-to-error`, className: "text-sm text-destructive", role: "alert", children: recipientErrors.to }) : null, ccVisible ? (0, import_jsx_runtime.jsxs)("div", { children: [(0, import_jsx_runtime.jsx)(Input, { disabled: sending, "aria-label": t("workspace.cc", { defaultValue: "CC" }), id: `${fieldId}-cc`, ref: recipientCcRef, "aria-invalid": Boolean(recipientErrors.cc), "aria-describedby": recipientErrors.cc ? `${fieldId}-cc-error` : void 0, onBlur: () => validateRecipient("cc"), onChange: (event) => setComposer((current) => current ? { ...current, cc: event.target.value } : current), placeholder: t("workspace.cc", { defaultValue: "CC" }), value: composer.cc }), recipientErrors.cc ? (0, import_jsx_runtime.jsx)("p", { id: `${fieldId}-cc-error`, className: "text-sm text-destructive", role: "alert", children: recipientErrors.cc }) : null] }) : null, bccVisible ? (0, import_jsx_runtime.jsxs)("div", { children: [(0, import_jsx_runtime.jsx)(Input, { disabled: sending, "aria-label": t("workspace.bcc", { defaultValue: "BCC" }), id: `${fieldId}-bcc`, ref: recipientBccRef, "aria-invalid": Boolean(recipientErrors.bcc), "aria-describedby": recipientErrors.bcc ? `${fieldId}-bcc-error` : void 0, onBlur: () => validateRecipient("bcc"), onChange: (event) => setComposer((current) => current ? { ...current, bcc: event.target.value } : current), placeholder: t("workspace.bcc", { defaultValue: "BCC" }), value: composer.bcc }), recipientErrors.bcc ? (0, import_jsx_runtime.jsx)("p", { id: `${fieldId}-bcc-error`, className: "text-sm text-destructive", role: "alert", children: recipientErrors.bcc }) : null] }) : null] }), (0, import_jsx_runtime.jsx)(Input, { disabled: sending, "aria-label": t("workspace.subject", {
    defaultValue: "Subject"
  }), onChange: (event) => setComposer((current) => current ? { ...current, subject: event.target.value } : current), placeholder: t("workspace.subject", {
    defaultValue: "Subject"
  }), value: composer.subject }), (0, import_jsx_runtime.jsx)(MailRichTextEditor, { disabled: sending || uploading, onUploadImage: uploadInlineImage, imageSources: composerImageSources(composerAccountId, composer.draftMessageId, composeAttachments, retainedAttachments), ariaLabel: t("workspace.messageBodyLabel", {
    defaultValue: "Message body"
  }), insertActions: {
    signature: {
      label: t("workspace.signature", {
        defaultValue: "Signature"
      }),
      options: [
        ...signatures.some((signature) => signature.isDefault) ? [
          {
            id: "",
            label: t("workspace.defaultSignature", {
              defaultValue: "Default signature"
            })
          }
        ] : [],
        {
          id: "__none__",
          label: t("workspace.noSignature", {
            defaultValue: "No signature"
          })
        },
        ...signatures.map((signature) => ({
          id: signature.id,
          label: signature.name
        }))
      ],
      onSelect: (nextSignatureId) => {
        setComposer((current) => current ? replaceComposerSignature(current, signatures, nextSignatureId) : current);
        setSignatureId(nextSignatureId);
      },
      selectedId: signatureId
    },
    template: {
      label: t("workspace.template", {
        defaultValue: "Template"
      }),
      emptyLabel: t("templates.empty", {
        defaultValue: "No templates yet."
      }),
      options: templates.map((template) => ({
        id: template.id,
        label: template.name
      })),
      onSelect: (templateId) => {
        const template = templates.find((item) => item.id === templateId);
        if (!template)
          return;
        const hasExistingContent = Boolean((composer == null ? void 0 : composer.subject.trim()) || (composer == null ? void 0 : composer.text.trim()) || (composer == null ? void 0 : composer.html.trim()));
        if (hasExistingContent && !window.confirm(t("workspace.templateReplaceConfirm", {
          defaultValue: "This replaces the existing subject and message body. Continue?"
        }))) {
          return;
        }
        void resolveMailTemplateVariables(extensions, {
          accountId: composerAccountId,
          to: (composer == null ? void 0 : composer.to) ?? ""
        }).then((registered) => {
          const rendered = renderMailTemplate(template, {
            ...registered,
            ...templateVariables
          });
          setComposer((current) => current ? {
            ...current,
            subject: rendered.subject,
            text: rendered.text,
            html: rendered.html
          } : current);
        });
      }
    }
  }, labels: mailEditorLabels(t), onChange: (value) => {
    var _a2;
    const remaining = referencedImageIds(value.html + (((_a2 = composer.forwardQuote) == null ? void 0 : _a2.html) ?? ""));
    const removed = (id) => bodyImageIds.has(normalizeImageId(id)) && !remaining.has(normalizeImageId(id));
    setComposeAttachments((current) => current.filter((attachment) => !removed(uploadedImageContentId(attachment.id))));
    setRetainedAttachments((current) => current.filter((attachment) => !attachment.inline || !attachment.contentId || !removed(attachment.contentId)));
    setComposer((current) => current ? { ...current, text: value.text, html: value.html } : current);
  }, placeholder: t("workspace.messageBody", {
    defaultValue: "Write a message…"
  }), value: composer.html }), toolbarItems.length > 0 ? (0, import_jsx_runtime.jsx)("div", { "data-slot": "mail-compose-toolbar", className: "flex flex-wrap items-center gap-2", children: toolbarItems.map((item) => (0, import_jsx_runtime.jsx)(MailSlotBoundary, { children: (0, import_jsx_runtime.jsx)(item.component, { accountId: composerAccountId, state: {
    mode: composer.mode,
    to: composer.to,
    cc: composer.cc,
    bcc: composer.bcc,
    subject: composer.subject,
    text: composer.text,
    html: composer.html
  }, disabled: sending || uploading, insertText: (text) => setComposer((current) => current ? {
    ...current,
    text: current.text ? `${current.text}
${text}` : text,
    html: `${current.html}<p>${escapeComposerText(text)}</p>`
  } : current), insertHtml: (html) => setComposer((current) => current ? {
    ...current,
    text: [current.text, htmlToPlainText(html)].filter(Boolean).join("\n"),
    html: `${current.html}${html}`
  } : current) }) }, item.name)) }) : null, composer.forwardQuote ? (0, import_jsx_runtime.jsxs)("section", { className: "rounded-lg border p-3", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [(0, import_jsx_runtime.jsx)("p", { className: "text-sm font-medium text-muted-foreground", children: t(composer.forwardQuote.kind === "reply" ? "workspace.quotedMessage" : "workspace.forwardedMessage", {
    defaultValue: composer.forwardQuote.kind === "reply" ? "Quoted message" : "Forwarded message"
  }) }), (0, import_jsx_runtime.jsx)(Button, { "aria-label": t("workspace.removeQuote", {
    defaultValue: "Remove quoted content"
  }), title: t("workspace.removeQuote", {
    defaultValue: "Remove quoted content"
  }), className: "size-7 rounded-md border-0 p-1 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2", disabled: sending || uploading, onClick: () => setComposer((current) => current ? {
    ...current,
    removedForwardQuote: current.forwardQuote,
    forwardQuote: void 0
  } : current), type: "button", variant: "ghost", children: (0, import_jsx_runtime.jsx)(X, { "aria-hidden": "true", className: "size-4" }) })] }), (0, import_jsx_runtime.jsx)(MailHtmlBody, { message: composer.forwardQuote, collapseQuotes: false, title: t(composer.forwardQuote.kind === "reply" ? "workspace.quotedMessage" : "workspace.forwardedMessage", {
    defaultValue: composer.forwardQuote.kind === "reply" ? "Quoted message" : "Forwarded message"
  }) })] }) : composer.removedForwardQuote ? (0, import_jsx_runtime.jsx)(Button, { className: "self-start text-muted-foreground", disabled: sending || uploading, onClick: () => setComposer((current) => current ? {
    ...current,
    forwardQuote: current.removedForwardQuote,
    removedForwardQuote: void 0
  } : current), type: "button", variant: "ghost", children: t("workspace.restoreQuote", {
    defaultValue: "Restore quoted content"
  }) }) : null, (0, import_jsx_runtime.jsxs)("div", { className: "space-y-2", children: [(0, import_jsx_runtime.jsx)("input", { className: "sr-only", multiple: true, onChange: (event) => uploadComposerAttachments(event.target.files), ref: attachmentInputRef, type: "file" }), (0, import_jsx_runtime.jsxs)(Button, { disabled: sending || uploading, onClick: () => {
    var _a2;
    return (_a2 = attachmentInputRef.current) == null ? void 0 : _a2.click();
  }, type: "button", variant: "outline", children: [(0, import_jsx_runtime.jsx)(Paperclip, { "aria-hidden": "true", className: "size-4" }), uploading ? t("workspace.uploadingAttachment", {
    defaultValue: "Uploading…"
  }) : t("workspace.addAttachment", {
    defaultValue: "Add attachment"
  })] }), visibleRetained.length > 0 || visibleUploads.length > 0 ? (0, import_jsx_runtime.jsxs)("ul", { className: "space-y-1 text-sm", children: [visibleRetained.map((attachment) => (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center gap-2 rounded-md bg-muted/50 px-2 py-1", children: [(0, import_jsx_runtime.jsx)("span", { className: "min-w-0 flex-1 truncate", children: attachment.fileName }), (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted-foreground", children: formatBytes(attachment.size) }), (0, import_jsx_runtime.jsx)(Button, { "aria-label": t("workspace.removeAttachment", {
    fileName: attachment.fileName,
    defaultValue: "Remove {{fileName}}"
  }).replace("{{fileName}}", attachment.fileName), className: "size-7 px-0", disabled: sending || uploading, onClick: () => {
    setRetainedAttachments((current) => current.filter((item) => item.id !== attachment.id));
    setComposer((current) => current ? {
      ...current,
      html: removeEditorImage(current.html, attachment.contentId),
      forwardQuote: removeQuotedImage(current.forwardQuote, attachment.contentId)
    } : current);
  }, type: "button", variant: "ghost", children: (0, import_jsx_runtime.jsx)(X, { "aria-hidden": "true", className: "size-3.5" }) })] }, attachment.id)), visibleUploads.map((attachment) => (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center gap-2 rounded-md bg-muted/50 px-2 py-1", children: [(0, import_jsx_runtime.jsx)("span", { className: "min-w-0 flex-1 truncate", children: attachment.fileName }), (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-muted-foreground", children: formatBytes(attachment.size) }), (0, import_jsx_runtime.jsx)(Button, { "aria-label": t("workspace.removeAttachment", {
    fileName: attachment.fileName,
    defaultValue: "Remove {{fileName}}"
  }).replace("{{fileName}}", attachment.fileName), className: "size-7 px-0", disabled: sending || uploading, onClick: () => {
    setComposeAttachments((current) => current.filter((item) => item.id !== attachment.id));
    setComposer((current) => current ? {
      ...current,
      html: removeEditorImage(current.html, uploadedImageContentId(attachment.id)),
      forwardQuote: removeQuotedImage(current.forwardQuote, uploadedImageContentId(attachment.id))
    } : current);
  }, type: "button", variant: "ghost", children: (0, import_jsx_runtime.jsx)(X, { "aria-hidden": "true", className: "size-3.5" }) })] }, attachment.id))] }) : null] }), (0, import_jsx_runtime.jsxs)("div", { className: "space-y-2", children: [(0, import_jsx_runtime.jsxs)("label", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [(0, import_jsx_runtime.jsx)(Checkbox, { checked: scheduleEnabled, disabled: sending || uploading, onCheckedChange: (checked) => {
    const enabled = checked === true;
    setScheduleEnabled(enabled);
    setDraftSaveStatus("idle");
    if (!enabled) {
      setComposer((current) => current ? { ...current, scheduledAt: "" } : current);
    }
  } }), t("workspace.scheduleSendToggle", {
    defaultValue: "Schedule send"
  })] }), scheduleEnabled ? (0, import_jsx_runtime.jsxs)("label", { className: "grid gap-2 text-xs text-muted-foreground", htmlFor: `${fieldId}-scheduled-at`, children: [(0, import_jsx_runtime.jsx)("span", { children: t("workspace.scheduledAt", {
    defaultValue: "Send later (optional)"
  }) }), (0, import_jsx_runtime.jsx)(Input, { disabled: sending, id: `${fieldId}-scheduled-at`, min: localDateTimeMinimum(), onChange: (event) => {
    setDraftSaveStatus("idle");
    setComposer((current) => current ? { ...current, scheduledAt: event.target.value } : current);
  }, type: "datetime-local", value: composer.scheduledAt })] }) : null] })] }), (0, import_jsx_runtime.jsxs)("footer", { className: "flex shrink-0 flex-wrap items-center gap-2 border-t px-4 py-3", children: [(0, import_jsx_runtime.jsx)("span", { className: "mr-auto text-xs text-muted-foreground", role: "status", children: draftSaveStatus === "saving" ? t("workspace.draftSaving", { defaultValue: "Saving…" }) : draftSaveStatus === "failed" ? t("workspace.draftSaveFailed", {
    defaultValue: "Draft not saved"
  }) : composerHasUnsavedChanges ? t("workspace.draftPending", {
    defaultValue: "Unsaved changes"
  }) : draftSaveStatus === "saved" ? t("workspace.draftSaved", {
    defaultValue: "Draft saved"
  }) : null }), (0, import_jsx_runtime.jsx)(Button, { disabled: !composerCanDraft || !identityId || sending || uploading || autoSaving || Boolean(recoveryOffer), onClick: () => saveComposer(true), variant: "outline", children: t("workspace.saveDraft", { defaultValue: "Save draft" }) }), !props.inline ? (0, import_jsx_runtime.jsx)(Button, { disabled: sending || uploading, onClick: () => closeComposer(), variant: "outline", children: t("workspace.cancel", { defaultValue: "Cancel" }) }) : null, (0, import_jsx_runtime.jsx)(Button, { disabled: !composerCanSend || !identityId || !composerHasRequiredContent || sending || uploading, onClick: () => sendComposer(), children: sending ? t("workspace.sending", { defaultValue: "Sending…" }) : composer.scheduledAt ? t("workspace.scheduleSend", {
    defaultValue: "Schedule send"
  }) : t("workspace.send", { defaultValue: "Send" }) }), props.allowBulkSend ? (0, import_jsx_runtime.jsx)(Button, { disabled: !composerCanSend || !identityId || !composerHasRequiredContent || sending || uploading || Boolean(composer.cc.trim() || composer.bcc.trim()), onClick: () => sendComposer("bulk"), variant: "outline", children: t("dev.sendHub.sendSeparately", {
    defaultValue: "Send separately"
  }) }) : null, props.allowBulkSend ? (0, import_jsx_runtime.jsx)("p", { className: "w-full text-xs text-muted-foreground", children: composer.cc.trim() || composer.bcc.trim() ? t("dev.sendHub.bulkNoCopies", {
    defaultValue: "Separate sending does not support Cc or Bcc. Clear them to send separately."
  }) : t("dev.sendHub.bulkHelp", {
    defaultValue: "Send separately creates an independent message for each recipient (up to 100); duplicate addresses are removed."
  }) }) : null] })] }) : null }) });
}
function isMobileLayout() {
  return typeof window.matchMedia === "function" && window.matchMedia("(max-width: 639px)").matches;
}
function subscribeToMobileLayout(notify) {
  if (typeof window.matchMedia !== "function")
    return () => void 0;
  const media = window.matchMedia("(max-width: 639px)");
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}
function ComposerFrame({ inline, children, ...props }) {
  if (inline)
    return (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
  return (0, import_jsx_runtime.jsx)(Dialog, { ...props, children: (0, import_jsx_runtime.jsx)(DialogPortal, { children }) });
}
function escapeComposerText(text) {
  return text.replace(/[&<>"']/gu, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character] ?? character);
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-workspace-composer.js
function MailWorkspaceComposer({ onSelectAccount, ...props }) {
  const mail = useMailClient();
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const [accountId, setAccountId] = (0, import_react5.useState)(props.request.accountId);
  const activeAccountRef = (0, import_react5.useRef)(accountId);
  const [sessions, setSessions] = (0, import_react5.useState)([
    props.request
  ]);
  const [identities, setIdentities] = (0, import_react5.useState)({});
  const [options, setOptions] = (0, import_react5.useState)([]);
  const [error, setError] = (0, import_react5.useState)();
  const { accounts, providers } = props;
  (0, import_react5.useEffect)(() => {
    let active = true;
    const sendable = accounts.filter((account) => {
      var _a;
      return account.status === "active" && ((_a = findProviderCapabilities(account, providers)) == null ? void 0 : _a.send);
    });
    void Promise.allSettled(sendable.map(async (account) => {
      const items = await mail.listIdentities(account.id);
      return items.filter((identity) => identity.canSend).map((identity) => ({ accountId: account.id, identity }));
    })).then((groups) => {
      if (!active)
        return;
      setOptions(groups.flatMap((group) => group.status === "fulfilled" ? group.value : []));
      const failure = groups.find((group) => group.status === "rejected");
      setError(failure ? mailErrorMessage(failure.reason, t("errors.requestFailed", {
        defaultValue: "Mail request failed."
      })) : void 0);
    });
    return () => {
      active = false;
    };
  }, [accounts, mail, providers, t]);
  return (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [error ? (0, import_jsx_runtime2.jsx)("p", { role: "alert", className: "text-sm text-destructive", children: error }) : null, sessions.map((request) => (0, import_jsx_runtime2.jsx)(MailComposer, { ...props, active: request.accountId === accountId, request, senderSelection: {
    identityId: identities[request.accountId],
    options,
    onChange: (nextAccountId, identityId) => {
      activeAccountRef.current = nextAccountId;
      setAccountId(nextAccountId);
      setIdentities((current) => ({
        ...current,
        [nextAccountId]: identityId
      }));
      setSessions((current) => current.some((session) => session.accountId === nextAccountId) ? current : [
        ...current,
        {
          accountId: nextAccountId,
          value: EMPTY_COMPOSER,
          attachments: []
        }
      ]);
      onSelectAccount(nextAccountId);
    }
  }, onClose: () => {
    if (activeAccountRef.current === request.accountId)
      props.onClose();
    else
      setSessions((current) => current.filter((session) => session !== request));
  } }, request.accountId))] });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/ui/field.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
function FieldGroup({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)("div", { "data-slot": "field-group", className: cn("group/field-group @container/field-group flex w-full flex-col gap-5 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4", className), ...props });
}
function Field({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)("div", { role: "group", "data-slot": "field", "data-orientation": "vertical", className: cn("group/field flex w-full flex-col gap-2 data-[invalid=true]:text-destructive *:w-full [&>.sr-only]:w-auto", className), ...props });
}
function FieldLabel({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)("label", { "data-slot": "field-label", className: cn("group/field-label peer/field-label flex w-fit items-center gap-2 text-sm font-medium leading-snug select-none group-data-[disabled=true]/field:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", className), ...props });
}
function FieldDescription({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)("p", { "data-slot": "field-description", className: cn("text-left text-sm leading-normal font-normal text-muted-foreground group-has-data-horizontal/field:text-balance [[data-variant=legend]+&]:-mt-1.5", "last:mt-0 nth-last-2:-mt-1", "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", className), ...props });
}
function FieldError({ className, children, ...props }) {
  if (!children)
    return null;
  return (0, import_jsx_runtime3.jsx)("div", { role: "alert", "data-slot": "field-error", className: cn("text-sm font-normal text-destructive", className), ...props, children });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/pages/mail-workspace-page.js
var LAST_COMPOSE_ACCOUNT_KEY_PREFIX = "nocobase:mail:last-compose-account:v1:";
function MailWorkspacePage({ title, description, accountsHref, headerActions, templateVariables = {} } = {}) {
  var _a;
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const mail = useMailClient();
  const extensions = useMailExtensions();
  const [accounts, setAccounts] = (0, import_react6.useState)([]);
  const [providers, setProviders] = (0, import_react6.useState)([]);
  const [accountId, setAccountId] = (0, import_react6.useState)("");
  const [folders, setFolders] = (0, import_react6.useState)([]);
  const [foldersByAccountId, setFoldersByAccountId] = (0, import_react6.useState)(() => /* @__PURE__ */ new Map());
  const [folderId, setFolderId] = (0, import_react6.useState)(MAIL_VIRTUAL_FOLDER_IDS.inbox);
  const [folderAccountId, setFolderAccountId] = (0, import_react6.useState)();
  const [customLabels, setCustomLabels] = (0, import_react6.useState)([]);
  const [labelId, setLabelId] = (0, import_react6.useState)();
  const [smartView, setSmartView] = (0, import_react6.useState)("all");
  const [query, setQuery] = (0, import_react6.useState)("");
  const [participant, setParticipant] = (0, import_react6.useState)("");
  const [debouncedParticipant, setDebouncedParticipant] = (0, import_react6.useState)("");
  const filterId = (0, import_react6.useId)();
  const participantInvalid = participant !== "" && !parseMailParticipant(participant);
  const participantReady = participant === debouncedParticipant && !participantInvalid;
  const [loadingAccounts, setLoadingAccounts] = (0, import_react6.useState)(true);
  const [syncRuns, setSyncRuns] = (0, import_react6.useState)({});
  const syncRunsRef = (0, import_react6.useRef)({});
  const syncPollInFlightRef = (0, import_react6.useRef)(false);
  const [error, setError] = (0, import_react6.useState)();
  const [notice, setNotice] = (0, import_react6.useState)();
  const [reloadVersion, setReloadVersion] = (0, import_react6.useState)(0);
  const accountIdRef = (0, import_react6.useRef)("");
  const [debouncedQuery, setDebouncedQuery] = (0, import_react6.useState)("");
  const [composeAccountId, setComposeAccountId] = (0, import_react6.useState)("");
  const [composerRequest, setComposerRequest] = (0, import_react6.useState)();
  const [navigationOpen, setNavigationOpen] = (0, import_react6.useState)(false);
  const workspaceRef = (0, import_react6.useRef)(null);
  const navigationButtonRef = (0, import_react6.useRef)(null);
  const conversationBackRef = (0, import_react6.useRef)(null);
  const selectedRowRef = (0, import_react6.useRef)(null);
  (0, import_react6.useEffect)(() => {
    if (!navigationOpen || !navigationButtonRef.current || typeof ResizeObserver === "undefined")
      return;
    const observer = new ResizeObserver(() => {
      var _a2;
      if (!((_a2 = navigationButtonRef.current) == null ? void 0 : _a2.getClientRects().length))
        setNavigationOpen(false);
    });
    observer.observe(navigationButtonRef.current);
    return () => observer.disconnect();
  }, [navigationOpen]);
  (0, import_react6.useEffect)(() => {
    syncRunsRef.current = syncRuns;
  }, [syncRuns]);
  const requestError = (0, import_react6.useCallback)((cause) => {
    setError(mailErrorMessage(cause, t("errors.requestFailed", { defaultValue: "Mail request failed." })));
  }, [t]);
  const messageQuery = (0, import_react6.useMemo)(() => ({
    accountId: (folderAccountId ?? accountId) || void 0,
    folderId,
    labelId,
    q: debouncedQuery.trim() || void 0,
    ...debouncedParticipant ? { participant: debouncedParticipant } : {},
    unread: smartView === "unread" ? true : void 0,
    starred: smartView === "starred" ? true : void 0,
    pageSize: 50
  }), [
    accountId,
    debouncedQuery,
    debouncedParticipant,
    folderAccountId,
    folderId,
    labelId,
    smartView
  ]);
  const { messages, total, nextCursor, pageIndex, listVersion, selected, conversation, conversationCursor, loadingMessages, loadingConversation, selectMessage, changeMessagePage, loadMoreConversation, updateVisibleMessage, setMessageRead, clearSelection, resetMailbox, cancelRequests } = useMailWorkspaceData({
    mail,
    accounts,
    messageQuery,
    queryEnabled: participantReady,
    reloadVersion,
    requestError,
    setError,
    onFocus: () => loadAccounts(false)
  });
  const selectedMessageKey = selected ? JSON.stringify([selected.accountId, selected.id]) : void 0;
  (0, import_react6.useEffect)(() => {
    var _a2, _b;
    if (selectedMessageKey && ((_a2 = navigationButtonRef.current) == null ? void 0 : _a2.getClientRects().length))
      (_b = conversationBackRef.current) == null ? void 0 : _b.focus({ preventScroll: true });
  }, [selectedMessageKey]);
  const currentAccount = accounts.find((account) => account.id === accountId);
  const currentProviderCapabilities = findProviderCapabilities2(currentAccount, providers);
  const composeAccount = accounts.find((account) => account.id === composeAccountId);
  const composeProviderCapabilities = findProviderCapabilities2(composeAccount, providers);
  const selectedMessageAccount = selected ? accounts.find((account) => account.id === selected.accountId) : void 0;
  const selectedFullMessage = selected ? conversation.find((message) => message.id === selected.id) : void 0;
  const reauthorizationAccounts = accounts.filter(needsReauthorization);
  const selectedMessageProviderCapabilities = findProviderCapabilities2(selectedMessageAccount, providers);
  const syncableAccounts = accounts.filter((account) => {
    const capabilities = findProviderCapabilities2(account, providers);
    return account.status === "active" && (capabilities == null ? void 0 : capabilities.incrementalSync);
  });
  const isAllAccounts = accountId === "";
  const canSend = Boolean((composeAccount == null ? void 0 : composeAccount.status) === "active" && (composeProviderCapabilities == null ? void 0 : composeProviderCapabilities.send));
  const canSync = isAllAccounts ? syncableAccounts.length > 0 : Boolean((currentAccount == null ? void 0 : currentAccount.status) === "active" && (currentProviderCapabilities == null ? void 0 : currentProviderCapabilities.incrementalSync));
  const imapSourceFolder = (message) => {
    var _a2;
    return (_a2 = foldersByAccountId.get(message.accountId)) == null ? void 0 : _a2.find((folder) => folder.providerFolderId === folderId && (!folderAccountId || folderAccountId === message.accountId) && message.folderIds.includes(folder.providerFolderId));
  };
  const isImapMessage = (message) => {
    var _a2;
    return ((_a2 = accounts.find((account) => account.id === message.accountId)) == null ? void 0 : _a2.provider.type) === "imap-smtp";
  };
  const inTrash = (message) => {
    var _a2;
    return isImapMessage(message) ? ((_a2 = imapSourceFolder(message)) == null ? void 0 : _a2.type) === "trash" : isMessageInTrash(message, foldersByAccountId);
  };
  const deleteDisabledReason = (message) => {
    var _a2, _b;
    if (message.scheduledSend)
      return t("workspace.imapScheduled", {
        defaultValue: "Cancel the scheduled delivery before deleting this draft."
      });
    if ((_a2 = message.providerMessageId) == null ? void 0 : _a2.startsWith("local-draft:"))
      return void 0;
    if (isImapMessage(message)) {
      if (!imapSourceFolder(message))
        return t("workspace.imapSourceRequired", {
          defaultValue: "Open the source folder before moving or deleting this message."
        });
      if (!inTrash(message) && !((_b = foldersByAccountId.get(message.accountId)) == null ? void 0 : _b.some((folder) => folder.type === "trash")))
        return t("workspace.imapTrashMissing", {
          defaultValue: "This account has no Trash folder. Use your mail client."
        });
    }
    if (!(selectedMessageProviderCapabilities == null ? void 0 : selectedMessageProviderCapabilities.moveMessage) && !inTrash(message))
      return t("workspace.deleteUnsupported", {
        defaultValue: "This account does not support deletion. Use your mail client."
      });
    return void 0;
  };
  const selectedMessageCanMove = Boolean((selectedMessageAccount == null ? void 0 : selectedMessageAccount.status) === "active" && (selectedMessageProviderCapabilities == null ? void 0 : selectedMessageProviderCapabilities.moveMessage) && (!selected || !isImapMessage(selected) || imapSourceFolder(selected)) && [...foldersByAccountId.get((selected == null ? void 0 : selected.accountId) ?? "") ?? []].some((folder) => folder.type === "archive"));
  const selectedMessageCanDraft = Boolean((selectedMessageAccount == null ? void 0 : selectedMessageAccount.status) === "active" && (selectedMessageProviderCapabilities == null ? void 0 : selectedMessageProviderCapabilities.send));
  const selectedMessageCanUseLabels = (selectedMessageAccount == null ? void 0 : selectedMessageAccount.status) === "active";
  const selectedMessageInTrash = Boolean(selected && inTrash(selected));
  const loadAccounts = (0, import_react6.useCallback)((clearError = true) => {
    setLoadingAccounts(true);
    if (clearError)
      setError(void 0);
    void Promise.allSettled([
      mail.listAccounts(),
      mail.listProviders(),
      mail.listLabels()
    ]).then(([accountsResult, providersResult, labelsResult]) => {
      if (accountsResult.status === "rejected") {
        requestError(accountsResult.reason);
        return;
      }
      if (providersResult.status === "rejected") {
        requestError(providersResult.reason);
      }
      if (labelsResult.status === "rejected") {
        requestError(labelsResult.reason);
      }
      const nextAccounts = accountsResult.value.filter((account) => account.status !== "suspended" && account.status !== "removing");
      const nextProviders = providersResult.status === "fulfilled" ? providersResult.value : [];
      const nextLabels = labelsResult.status === "fulfilled" ? labelsResult.value : [];
      const nextAccountId = nextAccounts.some((account) => account.id === accountIdRef.current) ? accountIdRef.current : "";
      setProviders((current) => JSON.stringify(current) === JSON.stringify(nextProviders) ? current : nextProviders);
      setAccounts((current) => JSON.stringify(current) === JSON.stringify(nextAccounts) ? current : nextAccounts);
      setCustomLabels(nextLabels);
      setComposeAccountId((current) => {
        var _a2;
        if (nextAccounts.some((account) => account.id === current))
          return current;
        return resolveComposeAccountId(nextAccounts, nextProviders, readLastComposeAccountId((_a2 = nextAccounts[0]) == null ? void 0 : _a2.userId));
      });
      if (nextAccountId !== accountIdRef.current) {
        resetMailbox();
        accountIdRef.current = nextAccountId;
        setAccountId(nextAccountId);
        setFolders([]);
        setFolderId(MAIL_VIRTUAL_FOLDER_IDS.inbox);
        setFolderAccountId(void 0);
        setLabelId(void 0);
      }
    }).catch(requestError).finally(() => setLoadingAccounts(false));
  }, [mail, requestError, resetMailbox]);
  (0, import_react6.useEffect)(() => {
    void Promise.resolve().then(() => loadAccounts());
  }, [loadAccounts]);
  const syncRefresh = useRealtimeRefresh(MAIL_REALTIME_TOPIC, async (signal) => {
    if (syncPollInFlightRef.current)
      return;
    const activeRuns = Object.values(syncRunsRef.current).filter(isActiveSyncRun);
    if (activeRuns.length === 0)
      return;
    syncPollInFlightRef.current = true;
    await Promise.all(activeRuns.map((run) => mail.getSyncRun(run.id).catch((cause) => {
      var _a2;
      if (signal.aborted)
        return void 0;
      if (!(cause instanceof ApiClientError) || cause.status >= 500 || cause.status === 408 || cause.status === 429) {
        requestError(cause);
        throw cause;
      }
      if (((_a2 = syncRunsRef.current[run.accountId]) == null ? void 0 : _a2.id) === run.id) {
        setSyncRuns((current) => {
          var _a3;
          if (((_a3 = current[run.accountId]) == null ? void 0 : _a3.id) !== run.id)
            return current;
          const next = { ...current };
          delete next[run.accountId];
          return next;
        });
        requestError(cause);
      }
      return void 0;
    }))).then((nextRuns) => {
      if (signal.aborted)
        return;
      const resolvedRuns = nextRuns.filter((run) => Boolean(run));
      const currentRuns = syncRunsRef.current;
      const currentResolvedRuns = resolvedRuns.filter((run) => {
        var _a2;
        return ((_a2 = currentRuns[run.accountId]) == null ? void 0 : _a2.id) === run.id;
      });
      setSyncRuns((current) => {
        var _a2;
        const next = { ...current };
        let changed = false;
        for (const run of resolvedRuns) {
          if (((_a2 = current[run.accountId]) == null ? void 0 : _a2.id) !== run.id)
            continue;
          changed = true;
          if (isActiveSyncRun(run))
            next[run.accountId] = run;
          else
            delete next[run.accountId];
        }
        return changed ? next : current;
      });
      const failedRuns = currentResolvedRuns.filter((run) => run.status === "failed" || run.status === "cancelled");
      if (failedRuns.length > 0) {
        const fallback = t("errors.syncFailed", {
          defaultValue: "Could not synchronize the mailbox."
        });
        const syncError = failedRuns[0].error;
        const errorDescription = syncError ? mailErrorDescription(syncError) : void 0;
        const description2 = errorDescription ? t(errorDescription.key, {
          defaultValue: errorDescription.defaultValue
        }) : void 0;
        setError([fallback, description2, syncError == null ? void 0 : syncError.code].filter(Boolean).join(" "));
      }
      if (currentResolvedRuns.length === activeRuns.length && currentResolvedRuns.every((run) => !isActiveSyncRun(run))) {
        loadAccounts(false);
        setReloadVersion((version) => version + 1);
      }
    }).finally(() => {
      syncPollInFlightRef.current = false;
    });
  }, {
    enabled: Object.values(syncRuns).some(isActiveSyncRun),
    refreshIntervalMs: 6e4
  });
  (0, import_react6.useEffect)(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query), 300);
    return () => window.clearTimeout(timer);
  }, [query]);
  (0, import_react6.useEffect)(() => {
    const timer = window.setTimeout(() => setDebouncedParticipant(participant), 300);
    return () => window.clearTimeout(timer);
  }, [participant]);
  const folderNames = (0, import_react6.useMemo)(() => ({
    inbox: t("workspace.defaultFolders.inbox", {
      defaultValue: "Inbox"
    }),
    sent: t("workspace.defaultFolders.sent", {
      defaultValue: "Sent"
    }),
    drafts: t("workspace.defaultFolders.drafts", {
      defaultValue: "Drafts"
    }),
    trash: t("workspace.defaultFolders.trash", {
      defaultValue: "Trash"
    }),
    junk: t("workspace.defaultFolders.junk", {
      defaultValue: "Spam"
    }),
    archive: t("workspace.defaultFolders.archive", {
      defaultValue: "Archive"
    })
  }), [t]);
  const systemFolderNames = (0, import_react6.useMemo)(() => ({
    allMail: t("workspace.systemFolders.allMail", {
      defaultValue: "All Mail"
    }),
    chat: t("workspace.systemFolders.chat", { defaultValue: "Chats" }),
    important: t("workspace.systemFolders.important", {
      defaultValue: "Important"
    }),
    starred: t("workspace.systemFolders.starred", {
      defaultValue: "Starred"
    }),
    unread: t("workspace.systemFolders.unread", { defaultValue: "Unread" }),
    personal: t("workspace.systemFolders.personal", {
      defaultValue: "Personal"
    }),
    social: t("workspace.systemFolders.social", { defaultValue: "Social" }),
    promotions: t("workspace.systemFolders.promotions", {
      defaultValue: "Promotions"
    }),
    updates: t("workspace.systemFolders.updates", {
      defaultValue: "Updates"
    }),
    forums: t("workspace.systemFolders.forums", { defaultValue: "Forums" })
  }), [t]);
  (0, import_react6.useEffect)(() => {
    const requestedAccountIds = accountId ? [accountId] : accounts.map((account) => account.id);
    let active = true;
    void Promise.allSettled(requestedAccountIds.map(async (requestedAccountId) => ({
      accountId: requestedAccountId,
      folders: await mail.listFolders(requestedAccountId)
    }))).then((results) => {
      if (!active)
        return;
      const next = /* @__PURE__ */ new Map();
      for (const result of results) {
        if (result.status === "fulfilled") {
          next.set(result.value.accountId, result.value.folders);
        } else {
          requestError(result.reason);
        }
      }
      setFoldersByAccountId(next);
      setFolders(accountId ? getMailFolderSections(accountId, next.get(accountId) ?? [], folderNames).standard : getVirtualMailFolders(folderNames));
    });
    return () => {
      active = false;
    };
  }, [accountId, accounts, folderNames, mail, reloadVersion, requestError]);
  const accountFolderGroups = (0, import_react6.useMemo)(() => accounts.map((account) => {
    const accountFolders = foldersByAccountId.get(account.id) ?? [];
    const visibleFolders = accountId ? getMailFolderSections(account.id, accountFolders, folderNames).other : accountFolders;
    return {
      accountId: account.id,
      accountLabel: account.address,
      folders: visibleFolders
    };
  }), [accountId, accounts, folderNames, foldersByAccountId]);
  const rememberComposeAccount = (0, import_react6.useCallback)((nextAccountId) => {
    const account = accounts.find((item) => item.id === nextAccountId);
    if (!account)
      return;
    setComposeAccountId(account.id);
    writeLastComposeAccountId(account);
  }, [accounts]);
  const startSync = () => {
    if (!canSync || Object.values(syncRuns).some(isActiveSyncRun))
      return;
    const targetAccounts = accountId ? currentAccount && canSync ? [currentAccount] : [] : syncableAccounts;
    if (targetAccounts.length === 0)
      return;
    setError(void 0);
    void Promise.allSettled(targetAccounts.map((account) => mail.startSync({
      accountId: account.id,
      receivedAfter: account.initialSyncReceivedAfter ?? (/* @__PURE__ */ new Date(`${mailSyncDateMonthsAgo(1)}T00:00:00.000Z`)).toISOString()
    }))).then((results) => {
      const started = results.filter((result) => result.status === "fulfilled");
      if (started.length > 0) {
        setSyncRuns((current) => ({
          ...current,
          ...Object.fromEntries(started.map(({ value }) => [value.accountId, value]))
        }));
      }
      const failed = results.filter((result) => result.status === "rejected");
      if (failed.length > 0) {
        const fallback = t("errors.syncFailed", {
          defaultValue: "Could not synchronize the mailbox."
        });
        setError(failed.length === targetAccounts.length ? fallback : `${fallback} (${failed.length} account${failed.length === 1 ? "" : "s"} failed)`);
      }
      if (started.length > 0 && started.every(({ value }) => !isActiveSyncRun(value))) {
        loadAccounts(false);
        setReloadVersion((version) => version + 1);
      }
    });
  };
  const mutateMessage = (operation, removeMessage = false) => {
    setError(void 0);
    void operation.then((updated) => {
      if (updated) {
        updateVisibleMessage(updated);
        window.dispatchEvent(new Event(MAIL_UNREAD_COUNT_CHANGED_EVENT));
      }
      if (removeMessage) {
        clearSelection();
        setReloadVersion((version) => version + 1);
      }
    }, requestError);
  };
  const cancellingScheduledRef = (0, import_react6.useRef)(false);
  const cancelScheduledDraft = async (message) => {
    if (!message.scheduledSend)
      return message;
    try {
      await mail.cancelSubmission(message.scheduledSend.id);
    } catch {
      setReloadVersion((version) => version + 1);
      throw new Error(t("workspace.scheduledCancelFailed", {
        defaultValue: "Sending has started or the status has changed. Refresh to check the sending status."
      }));
    }
    const restored = { ...message, scheduledSend: void 0 };
    updateVisibleMessage(restored);
    setReloadVersion((version) => version + 1);
    return restored;
  };
  const editScheduledDraft = (message, open) => {
    if (cancellingScheduledRef.current)
      return;
    cancellingScheduledRef.current = true;
    void mail.getMessage(message.accountId, message.id).then((latest) => {
      if (!(latest == null ? void 0 : latest.draft))
        throw new Error(t("errors.messageNotFound"));
      return cancelScheduledDraft(latest);
    }).then((latest) => {
      updateVisibleMessage(latest);
      open(latest);
    }, requestError).finally(() => {
      cancellingScheduledRef.current = false;
    });
  };
  const preparingReplyRef = (0, import_react6.useRef)(false);
  const composerRequestRef = (0, import_react6.useRef)(composerRequest);
  (0, import_react6.useEffect)(() => {
    composerRequestRef.current = composerRequest;
  }, [composerRequest]);
  const openComposer = (value, attachments = [], preferredAccountId = composeAccountId, uploads) => {
    if (composerRequestRef.current || !accounts.some((account) => account.id === preferredAccountId))
      return;
    rememberComposeAccount(preferredAccountId);
    setComposerRequest({
      value,
      attachments,
      accountId: preferredAccountId,
      uploads
    });
  };
  const deleteWorkspaceMessage = (message) => {
    var _a2;
    const permanently = inTrash(message);
    if (permanently && !window.confirm(t("workspace.permanentlyDeleteConfirm", {
      defaultValue: "Permanently delete this message? This action cannot be undone."
    }))) {
      return;
    }
    mutateMessage(isImapMessage(message) ? mail.deleteMessage(message.accountId, message.id, permanently, {
      sourceProviderFolderId: (_a2 = imapSourceFolder(message)) == null ? void 0 : _a2.providerFolderId
    }) : mail.deleteMessage(message.accountId, message.id, permanently), true);
  };
  const syncing = Object.values(syncRuns).some(isActiveSyncRun);
  const accountNames = (0, import_react6.useMemo)(() => new Map(accounts.map((account) => [account.id, account.address])), [accounts]);
  const syncLabel = isAllAccounts ? t("workspace.syncAll", { defaultValue: "Sync all mailboxes" }) : t("workspace.incrementalRefresh", { defaultValue: "Sync mailbox" });
  const closeMailboxNavigation = () => {
    setNavigationOpen(false);
    if (navigationOpen)
      clearSelection();
  };
  const mailboxNavigation = (0, import_jsx_runtime4.jsx)(MailboxSidebar, { accountId, accounts, customLabels, folderId, folderAccountId, folders, accountFolderGroups, labelId, labels: {
    account: t("dev.account", { defaultValue: "Account" }),
    allAccounts: t("workspace.allAccounts", {
      defaultValue: "All accounts"
    }),
    unread: t("workspace.unreadOnly", { defaultValue: "Unread" }),
    starred: t("workspace.starredOnly", { defaultValue: "Starred" }),
    folders: t("workspace.folders", { defaultValue: "Folders" }),
    accounts: t("workspace.accounts", { defaultValue: "Accounts" }),
    labels: t("workspace.labels", { defaultValue: "Labels" }),
    needsReauthorization: t("pages.workspace.needsReauthorization", {
      defaultValue: "needs reauthorization"
    }),
    folderNames,
    systemFolderNames
  }, onAccountChange: (value) => {
    closeMailboxNavigation();
    if (value === accountId)
      return;
    cancelRequests();
    accountIdRef.current = value;
    setAccountId(value);
    if (value)
      rememberComposeAccount(value);
    setFolders([]);
    setFolderId(MAIL_VIRTUAL_FOLDER_IDS.inbox);
    setFolderAccountId(void 0);
    setLabelId(void 0);
    setSmartView("all");
  }, onFolderChange: (value, ownerAccountId) => {
    closeMailboxNavigation();
    if (value === folderId && ownerAccountId === folderAccountId)
      return;
    cancelRequests();
    setFolderId(value);
    setFolderAccountId(ownerAccountId);
    setLabelId(void 0);
    setSmartView("all");
  }, onLabelChange: (value) => {
    closeMailboxNavigation();
    if (value === labelId)
      return;
    cancelRequests();
    setLabelId(value);
    setFolderId(value ? void 0 : MAIL_VIRTUAL_FOLDER_IDS.inbox);
    setFolderAccountId(void 0);
    setSmartView("all");
  }, onSmartViewChange: (value) => {
    closeMailboxNavigation();
    if (value === smartView)
      return;
    cancelRequests();
    setSmartView(value);
    setFolderId(void 0);
    setFolderAccountId(void 0);
    setLabelId(void 0);
  }, smartView });
  const selectedFolder = [
    ...folders,
    ...accountFolderGroups.flatMap((group) => group.folders)
  ].find((folder) => folder.providerFolderId === folderId && (!folderAccountId || folder.accountId === folderAccountId));
  const selectedFolderName = selectedFolder ? getMailFolderDisplayName(selectedFolder, folderNames, systemFolderNames) : folderId === MAIL_VIRTUAL_FOLDER_IDS.inbox ? folderNames.inbox : void 0;
  const viewTitle = (selectedFolderName ? `${selectedFolderName}${folderAccountId && !accountId ? ` — ${accountNames.get(folderAccountId) ?? ""}` : ""}` : void 0) ?? ((_a = customLabels.find((label) => label.id === labelId)) == null ? void 0 : _a.name) ?? (smartView === "unread" ? t("workspace.unreadOnly", { defaultValue: "Unread" }) : smartView === "starred" ? t("workspace.starredOnly", { defaultValue: "Starred" }) : t("workspace.allMail", { defaultValue: "All mail" }));
  return (0, import_jsx_runtime4.jsxs)(PageContainer, { className: "flex h-full min-h-0 min-w-0 flex-col space-y-0 gap-6", children: [(0, import_jsx_runtime4.jsx)(PageHeader, { title: title ?? t("workspace.title", { defaultValue: "Mail" }), description, actions: (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center justify-end gap-2", children: [(0, import_jsx_runtime4.jsxs)(Button, { disabled: !canSend || Boolean(composerRequest), onClick: () => openComposer(EMPTY_COMPOSER), children: [(0, import_jsx_runtime4.jsx)(PenLine, { "aria-hidden": "true", className: "size-4" }), t("workspace.compose", { defaultValue: "Compose" })] }), (0, import_jsx_runtime4.jsxs)(Button, { "aria-label": syncLabel, disabled: !canSync || syncing || loadingAccounts || loadingMessages || loadingConversation, onClick: startSync, variant: "outline", children: [(0, import_jsx_runtime4.jsx)(RefreshCw, { "aria-hidden": "true", className: `size-4 ${syncing ? "animate-spin" : ""}` }), (0, import_jsx_runtime4.jsx)("span", { children: syncing ? t("workspace.syncing", {
    defaultValue: "Synchronizing…"
  }) : syncLabel })] }), accountsHref && accounts.length > 0 ? (0, import_jsx_runtime4.jsx)(Button, { render: (0, import_jsx_runtime4.jsx)("a", { href: resolveAppUrl(accountsHref) }), nativeButton: false, role: "link", variant: "outline", children: t("nav.devAccounts", { defaultValue: "Mail accounts" }) }) : null, headerActions, extensions.slots.workspaceActions.list().map((action) => (0, import_jsx_runtime4.jsx)(MailSlotBoundary, { children: (0, import_jsx_runtime4.jsx)(action.component, { accounts, accountId, selectedMessage: selectedFullMessage, reload: () => setReloadVersion((version) => version + 1) }) }, action.name))] }) }), reauthorizationAccounts.length > 0 ? (0, import_jsx_runtime4.jsxs)("div", { role: "status", "data-slot": "mail-reauthorization-notice", className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive", children: [(0, import_jsx_runtime4.jsx)("span", { children: t("pages.workspace.reauthorizationNotice", {
    addresses: reauthorizationAccounts.map((account) => account.address).join(", "),
    defaultValue: "{{addresses}} must be reconnected: it does not synchronize or send until then."
  }) }), accountsHref ? (0, import_jsx_runtime4.jsx)("a", { className: "font-medium underline underline-offset-4", href: resolveAppUrl(accountsHref), children: t("pages.workspace.reauthorize", {
    defaultValue: "Reconnect in Mail accounts"
  }) }) : null] }) : null, (0, import_jsx_runtime4.jsxs)("div", { ref: workspaceRef, "data-slot": "mail-workspace", className: "@container/mail flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-xl border bg-background", children: [(0, import_jsx_runtime4.jsxs)("div", { className: "grid shrink-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-2 border-b px-4 py-1.5 @min-[44rem]/mail:flex @min-[44rem]/mail:flex-wrap @min-[44rem]/mail:gap-4 @min-[44rem]/mail:py-4", children: [accounts.length > 0 ? (0, import_jsx_runtime4.jsxs)(Button, { ref: navigationButtonRef, variant: "outline", className: "@min-[56rem]/mail:hidden", "aria-haspopup": "dialog", "aria-expanded": navigationOpen, onClick: () => setNavigationOpen(true), children: [(0, import_jsx_runtime4.jsx)(Mailbox, { "aria-hidden": "true", className: "size-4" }), (0, import_jsx_runtime4.jsx)("span", { className: "sr-only @min-[44rem]/mail:not-sr-only", children: t("workspace.mailboxNavigation", {
    defaultValue: "Mailboxes and folders"
  }) })] }) : null, (0, import_jsx_runtime4.jsxs)(FieldGroup, { className: "contents @min-[44rem]/mail:flex @min-[44rem]/mail:min-w-0 @min-[44rem]/mail:flex-1 @min-[44rem]/mail:basis-full @min-[44rem]/mail:flex-row @min-[44rem]/mail:items-start @min-[44rem]/mail:gap-4 @min-[56rem]/mail:basis-auto", children: [(0, import_jsx_runtime4.jsxs)(Field, { className: "col-start-2 min-w-0 @min-[44rem]/mail:w-64", children: [(0, import_jsx_runtime4.jsx)(FieldLabel, { className: "sr-only @min-[44rem]/mail:not-sr-only", htmlFor: `${filterId}-search`, children: t("workspace.search", { defaultValue: "Search mail" }) }), (0, import_jsx_runtime4.jsx)(Input, { id: `${filterId}-search`, onChange: (event) => setQuery(event.target.value), placeholder: t("workspace.search", {
    defaultValue: "Search mail"
  }), value: query })] }), (0, import_jsx_runtime4.jsxs)(Field, { className: "col-span-2 min-w-0 gap-1 @min-[44rem]/mail:w-80 @min-[44rem]/mail:gap-2", "data-invalid": participantInvalid, children: [(0, import_jsx_runtime4.jsx)(FieldLabel, { htmlFor: `${filterId}-participant`, children: t("workspace.participant", { defaultValue: "Participant" }) }), (0, import_jsx_runtime4.jsx)(Input, { id: `${filterId}-participant`, "aria-invalid": participantInvalid, "aria-describedby": `${filterId}-participant-hint`, "aria-errormessage": participantInvalid ? `${filterId}-participant-error` : void 0, onChange: (event) => {
    resetMailbox();
    setParticipant(event.target.value);
  }, placeholder: "alice@example.com / @example.com", value: participant }), (0, import_jsx_runtime4.jsx)(FieldDescription, { id: `${filterId}-participant-hint`, children: t("workspace.participantHint", {
    defaultValue: "Full email address or @domain. Matches From, To and Cc only."
  }) }), participantInvalid ? (0, import_jsx_runtime4.jsx)(FieldError, { id: `${filterId}-participant-error`, children: t("workspace.participantInvalid", {
    defaultValue: "Enter a valid full email address or @domain."
  }) }) : null] })] })] }), error ? (0, import_jsx_runtime4.jsxs)("div", { role: "alert", className: "flex items-center gap-3 border-b bg-destructive/5 px-4 py-2 text-sm text-destructive", children: [(0, import_jsx_runtime4.jsx)("span", { className: "flex-1", children: error }), (0, import_jsx_runtime4.jsx)(Button, { onClick: () => {
    loadAccounts();
    setReloadVersion((version) => version + 1);
    syncRefresh.retry();
  }, variant: "ghost", children: t("workspace.retry", { defaultValue: "Try again" }) })] }) : null, notice ? (0, import_jsx_runtime4.jsxs)("div", { role: "status", className: "flex items-center gap-3 border-b bg-primary/5 px-4 py-2 text-sm", children: [(0, import_jsx_runtime4.jsx)("span", { className: "flex-1", children: notice }), (0, import_jsx_runtime4.jsx)(Button, { variant: "ghost", onClick: () => setNotice(void 0), children: t("workspace.dismiss", { defaultValue: "Dismiss" }) })] }) : null, loadingAccounts && accounts.length === 0 ? (0, import_jsx_runtime4.jsxs)("div", { role: "status", className: "flex min-h-64 flex-1 items-center justify-center gap-2 text-sm text-muted-foreground", children: [(0, import_jsx_runtime4.jsx)(RefreshCw, { "aria-hidden": "true", className: "size-4 animate-spin" }), t("workspace.loading", { defaultValue: "Loading messages…" })] }) : accounts.length === 0 ? (0, import_jsx_runtime4.jsx)("div", { className: "grid flex-1 place-items-center p-8", children: (0, import_jsx_runtime4.jsxs)("div", { className: "max-w-md space-y-4 text-center", children: [(0, import_jsx_runtime4.jsx)("span", { className: "mx-auto grid size-14 place-items-center rounded-2xl bg-muted", children: (0, import_jsx_runtime4.jsx)(Inbox, { "aria-hidden": "true", className: "size-6 text-muted-foreground" }) }), (0, import_jsx_runtime4.jsxs)("div", { children: [(0, import_jsx_runtime4.jsx)("h2", { className: "text-lg font-semibold text-foreground", children: t("workspace.noAccountsTitle", {
    defaultValue: "Connect your first mailbox"
  }) }), (0, import_jsx_runtime4.jsx)("p", { className: "mt-2 text-sm leading-6 text-muted-foreground", children: t("workspace.noAccounts", {
    defaultValue: "Connect a mail account to sync messages, search conversations, and send from this workspace."
  }) })] }), accountsHref ? (0, import_jsx_runtime4.jsxs)(Button, { render: (0, import_jsx_runtime4.jsx)("a", { href: resolveAppUrl(accountsHref) }), nativeButton: false, role: "link", children: [(0, import_jsx_runtime4.jsx)(PenLine, { "aria-hidden": "true", className: "size-4" }), t("workspace.connectAccount", {
    defaultValue: "Connect mail account"
  })] }) : null] }) }) : (0, import_jsx_runtime4.jsxs)("div", { className: "grid min-h-0 min-w-0 flex-1 grid-cols-1 overflow-hidden @min-[56rem]/mail:grid-cols-[13rem_20rem_minmax(0,1fr)]", children: [(0, import_jsx_runtime4.jsx)("div", { "data-slot": "mail-navigation-pane", className: "hidden min-h-0 @min-[56rem]/mail:block", children: mailboxNavigation }), (0, import_jsx_runtime4.jsxs)("div", { "data-slot": "mail-list-pane", onClickCapture: (event) => {
    if (!(event.target instanceof Element))
      return;
    const row = event.target.closest("button");
    const list = event.currentTarget.querySelector("section");
    if (row instanceof HTMLButtonElement && (list == null ? void 0 : list.contains(row)))
      selectedRowRef.current = row;
  }, className: cn("min-h-0 min-w-0 flex-col @min-[56rem]/mail:flex @min-[56rem]/mail:border-r", selected ? "hidden" : "flex"), children: [(0, import_jsx_runtime4.jsx)("div", { className: "flex shrink-0 items-center justify-between gap-3 border-b bg-muted/20 px-4 py-3", children: (0, import_jsx_runtime4.jsx)("h2", { className: "truncate text-sm font-semibold", children: viewTitle }) }), (0, import_jsx_runtime4.jsx)(MailMessageList, { accountNames, availableLabels: customLabels, labels: {
    loading: t("workspace.loading", {
      defaultValue: "Loading messages…"
    }),
    messages: t("workspace.title", { defaultValue: "Mail" }),
    empty: t("workspace.empty", {
      defaultValue: "No messages match this mailbox view."
    }),
    loadMore: t("workspace.loadMore", {
      defaultValue: "Load more"
    }),
    noSubject: t("workspace.noSubject", {
      defaultValue: "(no subject)"
    }),
    subjectCount: (count) => t("workspace.subjectCount", {
      count,
      defaultValue: "{{count}} messages in this conversation"
    }),
    unknownSender: t("workspace.unknownSender", {
      defaultValue: "Unknown sender"
    })
  }, loading: loadingMessages, messages, onLoadMore: () => changeMessagePage(pageIndex + 1), onSelect: selectMessage, showAccount: isAllAccounts, selectedMessageId: selected == null ? void 0 : selected.id }, listVersion), (0, import_jsx_runtime4.jsxs)("nav", { "aria-label": t("workspace.pagination", {
    defaultValue: "Message pages"
  }), className: "flex shrink-0 items-center justify-end gap-2 border-t px-3 py-2", children: [(0, import_jsx_runtime4.jsx)("span", { "aria-live": "polite", className: "min-w-0 overflow-x-auto text-xs whitespace-nowrap tabular-nums text-muted-foreground", children: total === void 0 ? t("workspace.pageNumber", {
    page: pageIndex + 1,
    defaultValue: `Page ${pageIndex + 1}`
  }) : messages.length === 0 ? t("workspace.noResults", { defaultValue: "0 results" }) : t("workspace.pageRange", {
    start: pageIndex * messageQuery.pageSize + 1,
    end: pageIndex * messageQuery.pageSize + messages.length,
    total,
    defaultValue: "{{start}}-{{end}} of {{total}}"
  }) }), (0, import_jsx_runtime4.jsxs)("div", { className: "flex shrink-0 items-center gap-1", children: [(0, import_jsx_runtime4.jsx)(Button, { variant: "ghost", className: "size-7 shrink-0 rounded-md border-0 p-0 text-muted-foreground shadow-none", disabled: loadingMessages || pageIndex === 0, "aria-label": t("workspace.previousPage", {
    defaultValue: "Previous page"
  }), title: t("workspace.previousPage", {
    defaultValue: "Previous page"
  }), type: "button", onClick: () => changeMessagePage(pageIndex - 1), children: (0, import_jsx_runtime4.jsx)(ChevronLeft, { "aria-hidden": "true", className: "size-3.5" }) }), (0, import_jsx_runtime4.jsx)(Button, { variant: "ghost", className: "size-7 shrink-0 rounded-md border-0 p-0 text-muted-foreground shadow-none", disabled: loadingMessages || !nextCursor, "aria-label": t("workspace.nextPage", {
    defaultValue: "Next page"
  }), title: t("workspace.nextPage", {
    defaultValue: "Next page"
  }), type: "button", onClick: () => changeMessagePage(pageIndex + 1), children: (0, import_jsx_runtime4.jsx)(ChevronRight, { "aria-hidden": "true", className: "size-3.5" }) })] })] })] }), (0, import_jsx_runtime4.jsxs)("div", { "data-slot": "mail-conversation-pane", className: cn("min-h-0 min-w-0 flex-col @min-[56rem]/mail:flex", selected ? "flex" : "hidden"), children: [(0, import_jsx_runtime4.jsxs)(Button, { ref: conversationBackRef, variant: "ghost", className: "m-2 shrink-0 self-start @min-[56rem]/mail:hidden", onClick: () => {
    clearSelection();
    window.requestAnimationFrame(() => {
      var _a2;
      if ((_a2 = selectedRowRef.current) == null ? void 0 : _a2.isConnected)
        selectedRowRef.current.focus({ preventScroll: true });
    });
  }, children: [(0, import_jsx_runtime4.jsx)(ChevronLeft, { "aria-hidden": "true", className: "size-4" }), t("workspace.backToMessages", {
    defaultValue: "Back to message list"
  })] }), (0, import_jsx_runtime4.jsx)(MailConversationView, { availableLabels: selectedMessageCanUseLabels ? customLabels : [], actions: (selectedMessageAccount == null ? void 0 : selectedMessageAccount.status) === "active" ? {
    archive: selectedMessageCanMove ? (message) => {
      var _a2, _b;
      const archive = (_a2 = foldersByAccountId.get(message.accountId)) == null ? void 0 : _a2.find((folder) => folder.type === "archive");
      if (archive)
        mutateMessage(mail.moveMessage({
          accountId: message.accountId,
          messageId: message.id,
          providerFolderId: archive.providerFolderId,
          ...isImapMessage(message) ? {
            sourceProviderFolderId: (_b = imapSourceFolder(message)) == null ? void 0 : _b.providerFolderId
          } : {}
        }), true);
    } : void 0,
    delete: (message) => deleteWorkspaceMessage(message),
    canDelete: (message) => !deleteDisabledReason(message),
    deleteDisabledReason,
    canDownloadOriginal: (message) => {
      var _a2;
      const account = accounts.find(({ id }) => id === message.accountId);
      return (account == null ? void 0 : account.status) === "active" && canHaveOriginalMessage(message.providerMessageId) && ((_a2 = findProviderCapabilities2(account, providers)) == null ? void 0 : _a2.downloadOriginal) === true;
    },
    downloadOriginal: (message) => {
      void downloadOriginal(mail, message).catch((cause) => setError(mailErrorMessage(cause, t("workspace.downloadOriginalFailed"))));
    },
    downloadAttachment: (message, attachment) => {
      void downloadAttachment(mail, message, attachment).catch((cause) => setError(mailErrorMessage(cause, t("workspace.downloadFailed", {
        defaultValue: "Unable to download attachment."
      }))));
    },
    reply: (message) => {
      if (preparingReplyRef.current || composerRequest)
        return;
      preparingReplyRef.current = true;
      void prepareMailReply(mail, message).then((reply) => {
        openComposer(reply.value, reply.attachments, reply.accountId, reply.uploads);
      }).catch(requestError).finally(() => {
        preparingReplyRef.current = false;
      });
    },
    forward: (message) => openComposer({
      ...EMPTY_COMPOSER,
      mode: "forward",
      relatedMessageId: message.id,
      subject: forwardSubject(message.subject),
      forwardQuote: createForwardQuote(message),
      forwardBodyIncluded: true
    }, [], message.accountId),
    cancelScheduled: (message) => editScheduledDraft(message, () => {
    }),
    editDraft: selectedMessageCanDraft ? (message) => editScheduledDraft(message, (message2) => {
      var _a2;
      return openComposer({
        ...EMPTY_COMPOSER,
        mode: "edit",
        draftMessageId: message2.id,
        draftRevision: message2.draftRevision,
        draftSource: message2.draftSource,
        fromAddress: (_a2 = message2.from) == null ? void 0 : _a2.address,
        to: formatAddressList(message2.to),
        cc: formatAddressList(message2.cc),
        bcc: formatAddressList(message2.bcc),
        subject: message2.subject,
        ...readDraftComposerBody(message2),
        draftConflict: message2.draftConflict
      }, message2.attachments, message2.accountId);
    }) : void 0,
    toggleRead: (message) => mutateMessage(setMessageRead(message, !message.read)),
    toggleStarred: (message) => mutateMessage(mail.updateMessage({
      accountId: message.accountId,
      messageId: message.id,
      starred: !message.starred
    })),
    toggleTodo: (message) => mutateMessage(mail.updateMessage({
      accountId: message.accountId,
      messageId: message.id,
      todo: !message.todo
    })),
    saveNote: (message, note) => mutateMessage(mail.updateMessage({
      accountId: message.accountId,
      messageId: message.id,
      note: note.trim() || null
    })),
    toggleLabel: selectedMessageCanUseLabels ? (message, labelId2, assigned) => mutateMessage(mail.updateMessageLabels({
      accountId: message.accountId,
      messageId: message.id,
      addLabelIds: assigned ? [labelId2] : [],
      removeLabelIds: assigned ? [] : [labelId2]
    })) : void 0
  } : void 0, actionLabels: {
    archive: t("workspace.archive", { defaultValue: "Archive" }),
    delete: selectedMessageInTrash ? t("workspace.permanentlyDelete", {
      defaultValue: "Permanently delete"
    }) : t("workspace.delete", { defaultValue: "Delete" }),
    download: t("workspace.download", {
      defaultValue: "Download"
    }),
    reply: t("workspace.reply", { defaultValue: "Reply" }),
    forward: t("workspace.forward", { defaultValue: "Forward" }),
    editDraft: t("workspace.editDraft", {
      defaultValue: "Edit draft"
    }),
    markRead: t("workspace.markRead", {
      defaultValue: "Mark read"
    }),
    markUnread: t("workspace.markUnread", {
      defaultValue: "Mark unread"
    }),
    star: t("workspace.star", { defaultValue: "Star" }),
    unstar: t("workspace.unstar", {
      defaultValue: "Remove star"
    }),
    collapseMessage: t("workspace.collapseMessage", {
      defaultValue: "Collapse message"
    }),
    expandMessage: t("workspace.expandMessage", {
      defaultValue: "Expand message"
    })
  }, labels: {
    attachmentCount: (count) => t("workspace.attachmentCount", {
      count,
      defaultValue: "{{count}} attachments"
    }),
    conversation: (count) => t("workspace.conversation", {
      count,
      defaultValue: "{{count}} messages in this conversation"
    }),
    loadMore: t("workspace.loadEarlier", {
      defaultValue: "Load earlier messages"
    }),
    noSubject: t("workspace.noSubject", {
      defaultValue: "(no subject)"
    }),
    selectMessage: t("workspace.selectMessage", {
      defaultValue: "Select a message to read it."
    }),
    unknownSender: t("workspace.unknownSender", {
      defaultValue: "Unknown sender"
    }),
    labels: t("workspace.labels", { defaultValue: "Labels" }),
    note: t("workspace.note", { defaultValue: "Note" }),
    notePlaceholder: t("workspace.notePlaceholder", {
      defaultValue: "Add a private note…"
    }),
    saveNote: t("workspace.saveNote", {
      defaultValue: "Save note"
    }),
    todo: t("workspace.todo", { defaultValue: "To do" }),
    more: t("workspace.more", { defaultValue: "More actions" })
  }, loading: loadingConversation, messages: conversation, nextCursor: conversationCursor, onLoadMore: loadMoreConversation, subject: selected == null ? void 0 : selected.subject }), selectedFullMessage ? (0, import_jsx_runtime4.jsx)(MessageAsides, { accounts, extensions, message: selectedFullMessage }) : null] })] }), (0, import_jsx_runtime4.jsx)(Sheet, { open: navigationOpen, onOpenChange: setNavigationOpen, children: (0, import_jsx_runtime4.jsxs)(SheetContent, { side: "left", closeLabel: t("workspace.closeNavigation", {
    defaultValue: "Close mailbox navigation"
  }), finalFocus: () => {
    var _a2, _b;
    return ((_a2 = navigationButtonRef.current) == null ? void 0 : _a2.getClientRects().length) ? navigationButtonRef.current : (_b = workspaceRef.current) == null ? void 0 : _b.querySelector("input");
  }, children: [(0, import_jsx_runtime4.jsx)(SheetHeader, { className: "pr-14", children: (0, import_jsx_runtime4.jsx)(SheetTitle, { children: t("workspace.mailboxNavigation", {
    defaultValue: "Mailboxes and folders"
  }) }) }), (0, import_jsx_runtime4.jsx)("div", { className: "min-h-0 flex-1 overflow-y-auto", onClickCapture: (event) => {
    if (event.target instanceof Element && event.target.closest('button[aria-current="page"]'))
      closeMailboxNavigation();
  }, children: mailboxNavigation })] }) }), composerRequest ? (0, import_jsx_runtime4.jsx)(MailWorkspaceComposer, { onSelectAccount: rememberComposeAccount, request: composerRequest, accounts, providers, templateVariables, onClose: () => setComposerRequest(void 0), onComplete: (result, rejectedRecipients, operationError, details) => {
    setReloadVersion((version) => version + 1);
    for (const handler of extensions.composer.onComplete.list())
      notifyComposerCompletion(handler, void 0, result, rejectedRecipients, operationError, details);
    const notice2 = result === "partial" ? t("workspace.submissionPartial", {
      recipients: rejectedRecipients == null ? void 0 : rejectedRecipients.join(", "),
      defaultValue: "The provider rejected these recipients: {{recipients}}. Sending requests for the other recipients were accepted. Resend only to the rejected addresses."
    }) : result === "unknown" ? t("workspace.submissionUnknown", {
      defaultValue: "The sending result could not be confirmed. Check your mailbox with the provider before sending again."
    }) : result === "failed" ? t("workspace.submissionFailed", {
      defaultValue: "One or more messages could not be sent. Check the delivery result before retrying."
    }) : result === "scheduled" ? t("workspace.scheduledSaved") : result === "draft" ? t("workspace.draftSaved", {
      defaultValue: "Draft saved"
    }) : void 0;
    const operationErrorDescription = operationError ? mailErrorDescription(operationError) : void 0;
    const detail = operationError && operationErrorDescription ? `${t(operationErrorDescription.key, {
      defaultValue: operationErrorDescription.defaultValue
    })} (${operationError.code})` : void 0;
    setNotice([notice2, detail].filter(Boolean).join(" ") || void 0);
  } }) : null] })] });
}
function isActiveSyncRun(run) {
  return run.status === "pending" || run.status === "running";
}
function resolveComposeAccountId(accounts, providers, preferredId) {
  var _a, _b;
  const preferred = accounts.find((account) => account.id === preferredId);
  if (preferred && isSendCapableAccount(preferred, providers)) {
    return preferred.id;
  }
  return ((_a = accounts.find((account) => isSendCapableAccount(account, providers))) == null ? void 0 : _a.id) ?? (preferred == null ? void 0 : preferred.id) ?? ((_b = accounts[0]) == null ? void 0 : _b.id) ?? "";
}
function isSendCapableAccount(account, providers) {
  var _a;
  return Boolean(account.status === "active" && ((_a = findProviderCapabilities2(account, providers)) == null ? void 0 : _a.send));
}
function readLastComposeAccountId(userId) {
  if (!userId)
    return void 0;
  try {
    return window.localStorage.getItem(`${LAST_COMPOSE_ACCOUNT_KEY_PREFIX}${encodeURIComponent(userId)}`) ?? void 0;
  } catch {
    return void 0;
  }
}
function writeLastComposeAccountId(account) {
  try {
    window.localStorage.setItem(`${LAST_COMPOSE_ACCOUNT_KEY_PREFIX}${encodeURIComponent(account.userId)}`, account.id);
  } catch {
  }
}
function findProviderCapabilities2(account, providers) {
  var _a;
  if (!account)
    return void 0;
  return (_a = providers.find((provider) => provider.type === account.provider.type && provider.name === account.provider.name)) == null ? void 0 : _a.capabilities;
}
function isMessageInTrash(message, foldersByAccountId) {
  var _a;
  const trash = (_a = foldersByAccountId.get(message.accountId)) == null ? void 0 : _a.find((folder) => folder.type === "trash");
  return Boolean(trash && message.folderIds.includes(trash.providerFolderId));
}
function forwardSubject(subject) {
  return /^fwd?:/iu.test(subject.trim()) ? subject : `Fwd: ${subject}`;
}
async function downloadOriginal(mail, message) {
  const stream = await mail.downloadOriginalMessage(message.accountId, message.id, AbortSignal.timeout(65e3));
  let total = 0;
  const bounded = stream.pipeThrough(new TransformStream({
    transform(chunk, controller) {
      total += chunk.byteLength;
      if (total > MAIL_ORIGINAL_MAX_BYTES)
        throw new Error("The original message exceeds the download size limit.");
      controller.enqueue(chunk);
    },
    flush() {
      if (total === 0)
        throw new Error("The original message is empty.");
    }
  }));
  await saveDownload(bounded, "message/rfc822", originalMessageFileName(message.subject));
}
async function downloadAttachment(mail, message, attachment) {
  const stream = await mail.downloadAttachment(message.accountId, message.id, attachment.id);
  await saveDownload(stream, attachment.contentType, attachment.fileName);
}
async function saveDownload(stream, contentType, fileName) {
  const blob = await new Response(stream, {
    headers: { "content-type": contentType }
  }).blob();
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}
function needsReauthorization(account) {
  return account.status === "reauthorizationRequired" || account.status === "revoked";
}
function MessageAsides({ accounts, extensions, message }) {
  const asides = extensions.slots.messageAside.list();
  const addresses = (0, import_react6.useMemo)(() => {
    const own = new Set(accounts.map((account) => account.address.toLowerCase()));
    return [
      ...new Set([message.from, ...message.to, ...message.cc].flatMap((address) => address ? [address.address.toLowerCase()] : []).filter((address) => !own.has(address)))
    ];
  }, [accounts, message]);
  if (asides.length === 0)
    return null;
  return (0, import_jsx_runtime4.jsx)("aside", { "data-slot": "mail-message-aside", className: "shrink-0 space-y-3 border-t bg-muted/10 p-4", children: asides.map((aside) => (0, import_jsx_runtime4.jsx)(MailSlotBoundary, { children: (0, import_jsx_runtime4.jsx)(aside.component, { message, addresses }) }, aside.name)) });
}

export {
  prepareMailReply,
  MailWorkspacePage
};
//# sourceMappingURL=chunk-ZSWOAAOZ.js.map
