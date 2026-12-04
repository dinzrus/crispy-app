import {
  Button,
  MAIL_PLUGIN_NS,
  useMailClient
} from "./chunk-V452PHRI.js";
import {
  index_parts_exports as index_parts_exports2
} from "./chunk-EPOBIX4Z.js";
import {
  index_parts_exports
} from "./chunk-2X2NIWCL.js";
import {
  index_parts_exports as index_parts_exports3
} from "./chunk-77MR5EQN.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  Check,
  Minus,
  X
} from "./chunk-LTCDQ2QN.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-template.js
var TEMPLATE_VARIABLE = /\{\{\s*([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*|\.\d+)*)\s*\}\}/gu;
var UNSAFE_PATH_SEGMENTS = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
var ALLOWED_TAGS = /* @__PURE__ */ new Set([
  "A",
  "B",
  "BLOCKQUOTE",
  "BR",
  "DIV",
  "EM",
  "FONT",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "IMG",
  "I",
  "LI",
  "OL",
  "P",
  "S",
  "SPAN",
  "STRONG",
  "U",
  "UL"
]);
function renderMailTemplate(template, variables = {}) {
  const subject = interpolateMailTemplate(template.subject, variables);
  const text = interpolateMailTemplate(template.text ?? "", variables);
  const html = sanitizeMailHtml(interpolateMailTemplate(template.html, variables, escapeHtml));
  return {
    subject,
    text: text || htmlToPlainText(html),
    html: html || plainTextToMailHtml(text)
  };
}
function interpolateMailTemplate(source, variables, encode = (value) => value) {
  return source.replace(TEMPLATE_VARIABLE, (placeholder, path) => {
    const value = resolveTemplateValue(variables, path);
    return value === void 0 ? placeholder : encode(stringifyValue(value));
  });
}
function plainTextToMailHtml(text) {
  if (!text)
    return "";
  return text.split(/\n{2,}/u).map((paragraph) => `<p>${escapeHtml(paragraph).replaceAll("\n", "<br>")}</p>`).join("");
}
function htmlToPlainText(html) {
  if (!html)
    return "";
  const container = document.createElement("div");
  container.innerHTML = sanitizeMailHtml(html);
  for (const element of container.querySelectorAll("br")) {
    element.replaceWith("\n");
  }
  for (const element of container.querySelectorAll("p, div, li, blockquote")) {
    element.append("\n");
  }
  return (container.textContent ?? "").replace(/\n{3,}/gu, "\n\n").trimEnd();
}
function sanitizeMailHtml(html) {
  if (!html)
    return "";
  const container = document.createElement("div");
  container.innerHTML = html;
  sanitizeChildren(container);
  return container.innerHTML;
}
function sanitizeChildren(parent) {
  for (const child of [...parent.children]) {
    if (child.tagName === "SCRIPT" || child.tagName === "STYLE") {
      child.remove();
      continue;
    }
    if (!ALLOWED_TAGS.has(child.tagName)) {
      sanitizeChildren(child);
      child.replaceWith(...child.childNodes);
      continue;
    }
    const style = document.createElement("span").style;
    style.cssText = child.getAttribute("style") ?? "";
    const pixelFontSize = style.fontSize;
    child.removeAttribute("style");
    for (const attribute of [...child.attributes]) {
      const allowed = child.tagName === "A" && ["href", "rel", "target", "title"].includes(attribute.name);
      const fontSize = child.tagName === "FONT" && attribute.name === "size" && /^[1-7]$/u.test(attribute.value);
      const imageAttribute = child.tagName === "IMG" && (["alt", "title", "src"].includes(attribute.name) || ["width", "height"].includes(attribute.name) && /^[1-9]\d{0,4}$/u.test(attribute.value) && Number(attribute.value) <= 1e4);
      const signatureClass = child.tagName === "DIV" && attribute.name === "class" && attribute.value === "nocobase-mail-signature";
      if (!allowed && !fontSize && !imageAttribute && !signatureClass)
        child.removeAttribute(attribute.name);
    }
    if (/^(?:10|12|14|16|18|24|32|48)px$/u.test(pixelFontSize)) {
      child.setAttribute("style", `font-size: ${pixelFontSize};`);
    }
    if (child.tagName === "FONT" && child.getAttribute("size") === "7") {
      if (!child.hasAttribute("style")) {
        child.setAttribute("style", "font-size: 48px;");
      }
      child.removeAttribute("size");
    }
    if (child.tagName === "A") {
      const href = child.getAttribute("href");
      if (href && !isSafeLink(href))
        child.removeAttribute("href");
      if (child.getAttribute("target") === "_blank") {
        child.setAttribute("rel", "noopener noreferrer");
      } else {
        child.removeAttribute("target");
        child.removeAttribute("rel");
      }
    }
    if (child.tagName === "IMG") {
      const src = child.getAttribute("src");
      if (!src || !isSafeImageSource(src))
        child.removeAttribute("src");
    }
    sanitizeChildren(child);
  }
}
function resolveTemplateValue(variables, path) {
  let value = variables;
  for (const segment of path.split(".")) {
    if (UNSAFE_PATH_SEGMENTS.has(segment))
      return void 0;
    if (Array.isArray(value) && /^\d+$/u.test(segment)) {
      value = value[Number(segment)];
      continue;
    }
    if (!isRecord(value) || !Object.hasOwn(value, segment))
      return void 0;
    value = value[segment];
  }
  return value;
}
function stringifyValue(value) {
  if (value === null)
    return "";
  if (typeof value === "string")
    return value;
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  if (typeof value === "bigint")
    return String(value);
  if (typeof value === "symbol")
    return value.description ?? "";
  if (typeof value === "function")
    return "";
  try {
    return JSON.stringify(value) ?? "";
  } catch {
    return "";
  }
}
function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function isSafeLink(href) {
  return /^(?:https?:|mailto:|tel:|#)/iu.test(href.trim());
}
function isSafeImageSource(src) {
  return /^(?:https?:|cid:|\/(?!\/)|data:image\/(?:gif|jpe?g|png|webp);base64,)/iu.test(src.trim());
}
function isRecord(value) {
  return typeof value === "object" && value !== null;
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/ui/checkbox.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Checkbox({ className, indeterminate = false, ...props }) {
  return (0, import_jsx_runtime.jsx)(index_parts_exports2.Root, { className: cn("peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground data-indeterminate:border-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30", className), "data-slot": "checkbox", indeterminate, ...props, children: (0, import_jsx_runtime.jsx)(index_parts_exports2.Indicator, { className: "grid place-content-center text-current [&>svg]:size-3.5", "data-slot": "checkbox-indicator", children: indeterminate ? (0, import_jsx_runtime.jsx)(Minus, { "aria-hidden": "true" }) : (0, import_jsx_runtime.jsx)(Check, { "aria-hidden": "true" }) }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-message-content.js
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-text-body.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-quoted-content.js
function foldMailQuotedContent(document2, label) {
  const wrap = (nodes2) => {
    const first = nodes2[0];
    if (!(first == null ? void 0 : first.parentNode) || nodes2.length === 0)
      return;
    const details = document2.createElement("details");
    details.className = "nocobase-mail-quoted-content";
    const summary = document2.createElement("summary");
    summary.textContent = label;
    summary.style.cssText = "cursor:pointer;color:#666;padding:8px 0;font:14px/1.5 Arial,sans-serif";
    first.parentNode.insertBefore(details, first);
    details.append(summary, ...nodes2);
  };
  const nodes = [...document2.body.childNodes];
  const start = nodes.findIndex((node) => node.nodeType === 8 && /^nocobase-mail-(?:reply|forward):start$/u.test(node.nodeValue ?? ""));
  if (start >= 0) {
    const endMarker = nodes[start].nodeValue.replace(":start", ":end");
    const end = nodes.map((node) => node.nodeType === 8 ? node.nodeValue : null).lastIndexOf(endMarker);
    if (end > start) {
      wrap(nodes.slice(start + 1, end));
      return;
    }
  }
  const separator = document2.querySelector("#divRplyFwdMsg, .moz-cite-prefix");
  if (separator) {
    const tail = [];
    for (let node = separator; node; node = node.nextSibling)
      tail.push(node);
    wrap(tail);
  }
  for (const quote of document2.querySelectorAll('.gmail_quote, .yahoo_quoted, blockquote[type="cite"]')) {
    if (!quote.closest("details.nocobase-mail-quoted-content"))
      wrap([quote]);
  }
}
function splitMailQuotedText(text) {
  const lines = text.split("\n");
  const start = lines.findIndex((line) => /^\s*>/u.test(line) || /^On .+wrote:\s*$/u.test(line) || /^在.+写道[：:]\s*$/u.test(line) || /^-{2,}\s*(?:Original Message|Forwarded message|原始邮件|转发邮件)\s*-{2,}\s*$/iu.test(line));
  if (start < 0)
    return { body: text };
  if (lines.slice(start).some((line) => /^\s*>/u.test(line)) && lines.slice(/^\s*>/u.test(lines[start]) ? start : start + 1).some((line) => line.trim() && !/^\s*>/u.test(line)))
    return { body: text };
  return {
    body: lines.slice(0, start).join("\n"),
    quote: lines.slice(start).join("\n")
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/ui/collapsible.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function Collapsible(props) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports3.Root, { "data-slot": "collapsible", ...props });
}
function CollapsibleTrigger(props) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports3.Trigger, { "data-slot": "collapsible-trigger", ...props });
}
function CollapsibleContent(props) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports3.Panel, { "data-slot": "collapsible-content", ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-text-body.js
function MailTextBody({ text }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const { body, quote } = splitMailQuotedText(text);
  return (0, import_jsx_runtime3.jsxs)("div", { className: "mt-4 whitespace-pre-wrap break-words text-sm leading-6 text-foreground", children: [body, quote ? (0, import_jsx_runtime3.jsxs)(Collapsible, { children: [(0, import_jsx_runtime3.jsx)(CollapsibleTrigger, { className: "cursor-pointer text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring", children: t("workspace.quotedContent", { defaultValue: "Quoted content" }) }), (0, import_jsx_runtime3.jsx)(CollapsibleContent, { className: "mt-2", children: quote })] }, text) : null] });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-html-body.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-body-theme.js
function observeMailBodyTheme(frame, document2) {
  const host = frame.ownerDocument;
  const root = document2.documentElement;
  const elements = [
    root,
    ...document2.querySelectorAll("body, body *")
  ];
  const originals = elements.map((element) => element.getAttribute("style"));
  const properties = [
    "foreground",
    "primary",
    "muted-foreground",
    "border",
    "font-sans",
    "text-sm",
    "text-sm--line-height"
  ];
  const sync = () => {
    const style = host.defaultView.getComputedStyle(frame);
    const dark = !!frame.closest(".dark");
    frame.style.colorScheme = dark ? "dark" : "light";
    elements.forEach((element, index) => {
      const original = originals[index];
      if (original === null)
        element.removeAttribute("style");
      else
        element.setAttribute("style", original);
      if (!dark)
        return;
      element.style.setProperty("color", element.closest("a[href]") ? "var(--mail-primary)" : "var(--mail-foreground)", "important");
      element.style.setProperty("background-color", "var(--mail-background)", "important");
      element.style.setProperty("background-image", "none", "important");
      element.style.setProperty("border-color", "var(--mail-border)", "important");
      element.style.setProperty("-webkit-text-fill-color", "currentColor", "important");
      element.style.setProperty("text-shadow", "none", "important");
    });
    for (const property of properties) {
      const value = style.getPropertyValue(`--${property}`).trim();
      if (value)
        root.style.setProperty(`--mail-${property}`, value);
    }
    root.style.setProperty("--mail-background", "transparent");
    if (style.color)
      root.style.setProperty("--mail-foreground", style.color);
    root.style.setProperty("color-scheme", dark ? "dark" : "light", "important");
    for (const summary of document2.querySelectorAll(".nocobase-mail-quoted-content > summary")) {
      summary.style.setProperty("color", "var(--mail-muted-foreground)", "important");
    }
  };
  sync();
  const observer = new MutationObserver(sync);
  for (let ancestor = frame.parentElement; ancestor; ancestor = ancestor.parentElement) {
    observer.observe(ancestor, {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme"]
    });
  }
  return () => observer.disconnect();
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-inline-images.js
function rewriteMailInlineImages(document2, message, scope = "personal") {
  var _a;
  for (const image of document2.querySelectorAll("img")) {
    const source = image.getAttribute("src");
    const contentId = (_a = source == null ? void 0 : source.match(/^cid:(.+)$/iu)) == null ? void 0 : _a[1];
    if (!contentId)
      continue;
    const attachment = message.attachments.find((item) => item.inline && normalizeMailContentId(item.contentId) === normalizeMailContentId(contentId));
    if (!attachment) {
      image.removeAttribute("src");
      continue;
    }
    image.setAttribute("src", resolveAppUrl(`/api/mail/${scope === "management" ? "management/" : ""}accounts/${encodeURIComponent(message.accountId)}/messages/${encodeURIComponent(message.id)}/attachments/${encodeURIComponent(attachment.id)}`));
  }
}
function normalizeMailContentId(value) {
  if (!value)
    return void 0;
  let normalized = value.trim().replace(/^cid:/iu, "");
  try {
    normalized = decodeURIComponent(normalized);
  } catch {
  }
  return normalized.replace(/^<|>$/gu, "").trim().toLowerCase();
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/lib/mail-message-document.js
var ALLOWED_TAGS2 = new Set("HTML HEAD BODY TITLE STYLE A ABBR ADDRESS ARTICLE ASIDE B BDI BDO BLOCKQUOTE BR CAPTION CENTER CITE CODE COL COLGROUP DD DEL DETAILS DFN DIV DL DT EM FIGCAPTION FIGURE FONT FOOTER H1 H2 H3 H4 H5 H6 HEADER HR I IMG INS KBD LI MAIN MARK NAV OL P PRE Q S SAMP SECTION SMALL SPAN STRIKE STRONG SUB SUMMARY SUP TABLE TBODY TD TFOOT TH THEAD TIME TR TT U UL VAR WBR".split(" "));
var REMOVED_TAGS = new Set("SCRIPT NOSCRIPT IFRAME FRAME FRAMESET OBJECT EMBED APPLET SVG MATH LINK META BASE TEMPLATE INPUT BUTTON SELECT TEXTAREA".split(" "));
var FORMATTING_ATTRIBUTES = new Set("id class style title lang dir align valign width height bgcolor border cellpadding cellspacing colspan rowspan span color face size nowrap hspace vspace text link alink vlink".split(" "));
function createMailMessageDocument(message, html, scope = "personal", quoteLabel) {
  const document2 = new DOMParser().parseFromString(html, "text/html");
  rewriteMailInlineImages(document2, message, scope);
  sanitizeElement(document2.documentElement);
  if (quoteLabel)
    foldMailQuotedContent(document2, quoteLabel);
  const policy = document2.createElement("meta");
  policy.httpEquiv = "Content-Security-Policy";
  policy.content = "default-src 'none'; script-src 'none'; style-src 'unsafe-inline'; img-src http: https: data:; font-src data:; base-uri 'none'; form-action 'none'";
  const referrer = document2.createElement("meta");
  referrer.name = "referrer";
  referrer.content = "no-referrer";
  const defaults = document2.createElement("style");
  defaults.textContent = "html { color: var(--mail-foreground, #111); background: var(--mail-background, transparent); font: var(--mail-text-sm, 14px)/var(--mail-text-sm--line-height, 1.5) var(--mail-font-sans, Arial, sans-serif); } body { margin: 0; padding: 0; } img { max-width: 100%; } :where(h1, h2, h3, h4, h5, h6) { margin-top: 8px; margin-bottom: 8px; }";
  document2.head.prepend(policy, referrer, defaults);
  return `<!doctype html>
${document2.documentElement.outerHTML}`;
}
function sanitizeForwardMailHtml(html) {
  const document2 = new DOMParser().parseFromString(html, "text/html");
  sanitizeElement(document2.documentElement, true);
  return `<!doctype html>
${document2.documentElement.outerHTML}`;
}
function sanitizeElement(element, allowContentId = false) {
  for (const attribute of [...element.attributes]) {
    const name = attribute.name.toLowerCase();
    const link = element.tagName === "A" && name === "href" && /^(?:https?:|mailto:|tel:|#)/iu.test(attribute.value.trim());
    const image = (element.tagName === "IMG" && name === "src" || name === "background") && (/^(?:https?:|\/(?!\/)|data:image\/(?:gif|jpe?g|png|webp);base64,)/iu.test(attribute.value.trim()) || allowContentId && /^cid:/iu.test(attribute.value.trim()));
    const citation = element.tagName === "BLOCKQUOTE" && name === "type" && attribute.value === "cite";
    const imageText = element.tagName === "IMG" && name === "alt";
    if (!FORMATTING_ATTRIBUTES.has(name) && !link && !image && !imageText && !citation)
      element.removeAttribute(attribute.name);
  }
  if (element.tagName === "A" && element.hasAttribute("href")) {
    element.setAttribute("target", "_blank");
    element.setAttribute("rel", "noopener noreferrer");
  }
  for (const child of [...element.children]) {
    if (REMOVED_TAGS.has(child.tagName)) {
      child.remove();
      continue;
    }
    sanitizeElement(child, allowContentId);
    if (!ALLOWED_TAGS2.has(child.tagName))
      child.replaceWith(...child.childNodes);
  }
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-html-body.js
function MailHtmlBody({ message, title, scope = "personal", collapseQuotes = true }) {
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const quoteLabel = collapseQuotes ? t("workspace.quotedContent", { defaultValue: "Quoted content" }) : void 0;
  const frameRef = (0, import_react.useRef)(null);
  const { accountId, id, attachments, html } = message;
  const source = (0, import_react.useMemo)(() => createMailMessageDocument({ accountId, id, attachments }, html ?? "", scope, quoteLabel), [accountId, id, attachments, html, scope, quoteLabel]);
  (0, import_react.useLayoutEffect)(() => {
    const frame = frameRef.current;
    if (!frame)
      return;
    let observer;
    let stopTheme;
    let animationFrame;
    const measureWhenReady = () => {
      const document2 = frame.contentDocument;
      if ((document2 == null ? void 0 : document2.URL) !== "about:srcdoc" || document2.readyState === "loading" || !document2.body) {
        animationFrame = requestAnimationFrame(measureWhenReady);
        return;
      }
      stopTheme = observeMailBodyTheme(frame, document2);
      const body = document2.body;
      const resize = () => {
        var _a;
        const style = (_a = frame.contentWindow) == null ? void 0 : _a.getComputedStyle(body);
        const margin = Number.parseFloat((style == null ? void 0 : style.marginTop) ?? "0") + Number.parseFloat((style == null ? void 0 : style.marginBottom) ?? "0");
        const height = Math.ceil(Math.max(body.scrollHeight, body.getBoundingClientRect().height) + margin);
        frame.style.height = `${Math.max(96, height)}px`;
      };
      resize();
      if (typeof ResizeObserver !== "undefined") {
        observer = new ResizeObserver(resize);
        observer.observe(body);
      }
    };
    animationFrame = requestAnimationFrame(measureWhenReady);
    return () => {
      cancelAnimationFrame(animationFrame);
      observer == null ? void 0 : observer.disconnect();
      stopTheme == null ? void 0 : stopTheme();
    };
  }, [source]);
  return (0, import_jsx_runtime4.jsx)("iframe", {
    ref: frameRef,
    title,
    className: "mt-4 block min-h-24 w-full border-0 bg-transparent text-inherit",
    // Same-origin access is for measuring height and authenticated CID images.
    // Never add allow-scripts: sender CSS belongs exclusively inside this frame.
    sandbox: "allow-same-origin allow-popups allow-popups-to-escape-sandbox",
    referrerPolicy: "no-referrer",
    srcDoc: source
  }, source);
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/mail-message-content.js
function MailMessageContent(props) {
  if (props.message.contentStatus === "deferred" || props.message.contentStatus === "failed")
    return (0, import_jsx_runtime5.jsx)(IncompleteContent, { ...props }, props.message.id);
  return props.message.html ? (0, import_jsx_runtime5.jsx)(MailHtmlBody, { message: props.message, title: props.title }) : (0, import_jsx_runtime5.jsx)(MailTextBody, { text: props.message.text ?? props.message.preview ?? "" });
}
function IncompleteContent({ message, title }) {
  const mail = useMailClient();
  const { t } = useTranslation(MAIL_PLUGIN_NS);
  const [loaded, setLoaded] = (0, import_react2.useState)();
  const [busy, setBusy] = (0, import_react2.useState)(false);
  const [error, setError] = (0, import_react2.useState)(false);
  const current = (loaded == null ? void 0 : loaded.id) === message.id ? loaded : message;
  const incomplete = current.contentStatus === "deferred" || current.contentStatus === "failed";
  const retry = async () => {
    setBusy(true);
    setError(false);
    try {
      setLoaded(await mail.retryMessageContent(message.accountId, message.id));
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };
  return (0, import_jsx_runtime5.jsxs)("div", { className: "space-y-3", children: [incomplete ? (0, import_jsx_runtime5.jsxs)("div", { className: "rounded-lg border border-border bg-muted p-3 text-sm", role: "status", children: [(0, import_jsx_runtime5.jsx)("p", { children: t(current.contentError === "IMAP_DETAIL_BODY_TOO_LARGE" ? "content.tooLarge" : current.contentStatus === "deferred" ? "content.deferred" : "content.failed") }), current.size !== void 0 ? (0, import_jsx_runtime5.jsx)("p", { className: "text-muted-foreground", children: t("content.size", {
    size: (current.size / 1024 / 1024).toFixed(1)
  }) }) : null, (0, import_jsx_runtime5.jsx)(Button, { className: "mt-2", disabled: busy || current.contentError === "IMAP_DETAIL_BODY_TOO_LARGE", onClick: () => void retry(), variant: "outline", children: t(busy ? "content.loading" : "content.retry") }), error ? (0, import_jsx_runtime5.jsx)("p", { className: "mt-2 text-destructive", role: "alert", children: t("content.retryFailed") }) : null] }) : null, current.html ? (0, import_jsx_runtime5.jsx)(MailHtmlBody, { message: current, title }) : (0, import_jsx_runtime5.jsx)(MailTextBody, { text: current.text ?? current.preview ?? "" })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-mail@1.0.0-beta.33_da8b06b9014e2f3c56f4b1533c7b0f52/node_modules/@nocobase/app-plugin-mail/dist/client/components/ui/sheet.js
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
function Sheet({ ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports.Root, { "data-slot": "sheet", ...props });
}
function SheetPortal({ ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports.Portal, { "data-slot": "sheet-portal", ...props });
}
function SheetOverlay({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports.Backdrop, { "data-slot": "sheet-overlay", className: cn("fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs", className), ...props });
}
function SheetContent({ className, children, side = "right", showCloseButton = true, closeLabel = "Close", ...props }) {
  return (0, import_jsx_runtime6.jsxs)(SheetPortal, { children: [(0, import_jsx_runtime6.jsx)(SheetOverlay, {}), (0, import_jsx_runtime6.jsxs)(index_parts_exports.Popup, { "data-slot": "sheet-content", "data-side": side, className: cn("fixed inset-y-0 right-0 h-full w-full border-l z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm", className), ...props, children: [children, showCloseButton ? (0, import_jsx_runtime6.jsx)(index_parts_exports.Close, { "data-slot": "sheet-close", render: (0, import_jsx_runtime6.jsx)(Button, { "aria-label": closeLabel, className: "absolute top-3 right-3 size-9 p-0", variant: "ghost" }), children: (0, import_jsx_runtime6.jsx)(X, { "aria-hidden": "true" }) }) : null] })] });
}
function SheetHeader({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)("div", { "data-slot": "sheet-header", className: cn("flex flex-col gap-0.5 p-4", className), ...props });
}
function SheetTitle({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports.Title, { "data-slot": "sheet-title", className: cn("text-base font-medium text-foreground", className), ...props });
}
function SheetDescription({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports.Description, { "data-slot": "sheet-description", className: cn("text-sm text-muted-foreground", className), ...props });
}

export {
  renderMailTemplate,
  plainTextToMailHtml,
  htmlToPlainText,
  sanitizeMailHtml,
  sanitizeForwardMailHtml,
  MailHtmlBody,
  Checkbox,
  MailMessageContent,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription
};
//# sourceMappingURL=chunk-4QQB3N3J.js.map
