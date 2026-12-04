import {
  CONVERSATIONS_TOPIC,
  MESSAGE_CONTENT_MAX,
  chatPath
} from "./chunk-RLPP4SRK.js";
import {
  isReasoningLevel
} from "./chunk-KHZXR2QF.js";
import {
  useQuotaExpiry
} from "./chunk-FZCILYX7.js";
import {
  _enum,
  _instanceof,
  _null,
  any,
  array,
  boolean,
  custom,
  discriminatedUnion,
  external_exports,
  json,
  lazy,
  literal,
  looseObject,
  never,
  number,
  object,
  record,
  safeParseAsync,
  string,
  toJSONSchema,
  union,
  unknown
} from "./chunk-DUFL22DQ.js";
import {
  errorText
} from "./chunk-U2WZXX4Z.js";
import {
  RUNNERS_TOPIC,
  agentsQueryClient,
  useRealtimeTopic
} from "./chunk-T5AM4V2L.js";
import {
  ACCESS_NAMESPACE
} from "./chunk-MFOQNEN6.js";
import {
  agentsKeys
} from "./chunk-3H2N5UFO.js";
import {
  ApiClientError,
  CancelledError,
  createRealtimeRefresh,
  createUuid,
  errorToastOptions,
  hashKey,
  keepPreviousData,
  refreshRealtimeQueries,
  useApiClient,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useRealtimeReadiness,
  useToaster
} from "./chunk-6C2YBHAY.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  require_shim
} from "./chunk-PGNBNOZM.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __commonJS,
  __privateAdd,
  __privateGet,
  __privateSet,
  __publicField,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@vercel+oidc@3.2.0/node_modules/@vercel/oidc/dist/get-context.js
var require_get_context = __commonJS({
  "node_modules/.pnpm/@vercel+oidc@3.2.0/node_modules/@vercel/oidc/dist/get-context.js"(exports, module) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __export = (target, all) => {
      for (var name5 in all)
        __defProp2(target, name5, { get: all[name5], enumerable: true });
    };
    var __copyProps = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames(from))
          if (!__hasOwnProp.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS = (mod) => __copyProps(__defProp2({}, "__esModule", { value: true }), mod);
    var get_context_exports = {};
    __export(get_context_exports, {
      SYMBOL_FOR_REQ_CONTEXT: () => SYMBOL_FOR_REQ_CONTEXT,
      getContext: () => getContext3
    });
    module.exports = __toCommonJS(get_context_exports);
    var SYMBOL_FOR_REQ_CONTEXT = Symbol.for("@vercel/request-context");
    function getContext3() {
      var _a3, _b;
      const fromSymbol = globalThis;
      return ((_b = (_a3 = fromSymbol[SYMBOL_FOR_REQ_CONTEXT]) == null ? void 0 : _a3.get) == null ? void 0 : _b.call(_a3)) ?? {};
    }
  }
});

// node_modules/.pnpm/@vercel+oidc@3.2.0/node_modules/@vercel/oidc/dist/auth-errors.js
var require_auth_errors = __commonJS({
  "node_modules/.pnpm/@vercel+oidc@3.2.0/node_modules/@vercel/oidc/dist/auth-errors.js"(exports, module) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __export = (target, all) => {
      for (var name5 in all)
        __defProp2(target, name5, { get: all[name5], enumerable: true });
    };
    var __copyProps = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames(from))
          if (!__hasOwnProp.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS = (mod) => __copyProps(__defProp2({}, "__esModule", { value: true }), mod);
    var auth_errors_exports = {};
    __export(auth_errors_exports, {
      AccessTokenMissingError: () => AccessTokenMissingError2,
      RefreshAccessTokenFailedError: () => RefreshAccessTokenFailedError2
    });
    module.exports = __toCommonJS(auth_errors_exports);
    var AccessTokenMissingError2 = class extends Error {
      constructor() {
        super(
          "No authentication found. Please log in with the Vercel CLI (vercel login)."
        );
        this.name = "AccessTokenMissingError";
      }
    };
    var RefreshAccessTokenFailedError2 = class extends Error {
      constructor(cause) {
        super("Failed to refresh authentication token.", { cause });
        this.name = "RefreshAccessTokenFailedError";
      }
    };
  }
});

// node_modules/.pnpm/@vercel+oidc@3.2.0/node_modules/@vercel/oidc/dist/index-browser.js
var require_index_browser = __commonJS({
  "node_modules/.pnpm/@vercel+oidc@3.2.0/node_modules/@vercel/oidc/dist/index-browser.js"(exports, module) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __export = (target, all) => {
      for (var name5 in all)
        __defProp2(target, name5, { get: all[name5], enumerable: true });
    };
    var __copyProps = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames(from))
          if (!__hasOwnProp.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS = (mod) => __copyProps(__defProp2({}, "__esModule", { value: true }), mod);
    var index_browser_exports = {};
    __export(index_browser_exports, {
      AccessTokenMissingError: () => import_auth_errors.AccessTokenMissingError,
      RefreshAccessTokenFailedError: () => import_auth_errors.RefreshAccessTokenFailedError,
      getContext: () => import_get_context.getContext,
      getVercelOidcToken: () => getVercelOidcToken2,
      getVercelOidcTokenSync: () => getVercelOidcTokenSync,
      getVercelToken: () => getVercelToken
    });
    module.exports = __toCommonJS(index_browser_exports);
    var import_get_context = require_get_context();
    var import_auth_errors = require_auth_errors();
    async function getVercelOidcToken2() {
      return "";
    }
    function getVercelOidcTokenSync() {
      return "";
    }
    async function getVercelToken() {
      throw new Error("getVercelToken is not supported in browser environments");
    }
  }
});

// node_modules/.pnpm/throttleit@2.1.0/node_modules/throttleit/index.js
var require_throttleit = __commonJS({
  "node_modules/.pnpm/throttleit@2.1.0/node_modules/throttleit/index.js"(exports, module) {
    function throttle2(function_, wait) {
      if (typeof function_ !== "function") {
        throw new TypeError(`Expected the first argument to be a \`function\`, got \`${typeof function_}\`.`);
      }
      let timeoutId;
      let lastCallTime = 0;
      return function throttled(...arguments_) {
        clearTimeout(timeoutId);
        const now = Date.now();
        const timeSinceLastCall = now - lastCallTime;
        const delayForNextCall = wait - timeSinceLastCall;
        if (delayForNextCall <= 0) {
          lastCallTime = now;
          function_.apply(this, arguments_);
        } else {
          timeoutId = setTimeout(() => {
            lastCallTime = Date.now();
            function_.apply(this, arguments_);
          }, delayForNextCall);
        }
      };
    }
    module.exports = throttle2;
  }
});

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/shared/page-ui-context.js
var PAGE_UI_CONTEXT_LIMITS = {
  items: 10,
  depth: 12,
  bytes: 64 * 1024,
  kind: 64,
  id: 200,
  string: 16 * 1024,
  key: 200,
  nodes: 4096
};
var dangerousKeys = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]);
function clonePageUIContext(value) {
  const ancestors = /* @__PURE__ */ new Set();
  let nodes = 0;
  let bytes = 0;
  const encoder2 = new TextEncoder();
  function charge(text2) {
    bytes += encoder2.encode(text2).byteLength;
    if (bytes > PAGE_UI_CONTEXT_LIMITS.bytes)
      throw new Error(`UI context exceeds ${PAGE_UI_CONTEXT_LIMITS.bytes} bytes.`);
  }
  function visit2(input, depth) {
    nodes += 1;
    if (nodes > PAGE_UI_CONTEXT_LIMITS.nodes)
      throw new Error(`UI context exceeds ${PAGE_UI_CONTEXT_LIMITS.nodes} JSON values.`);
    if (depth > PAGE_UI_CONTEXT_LIMITS.depth)
      throw new Error(`UI context exceeds depth ${PAGE_UI_CONTEXT_LIMITS.depth}.`);
    if (input === null || typeof input === "boolean") {
      charge(String(input));
      return input;
    }
    if (typeof input === "string") {
      if (input.length > PAGE_UI_CONTEXT_LIMITS.string)
        throw new Error("UI context string is too long.");
      charge(JSON.stringify(input));
      return input;
    }
    if (typeof input === "number" && Number.isFinite(input)) {
      charge(JSON.stringify(input));
      return input;
    }
    if (typeof input !== "object" || input === null || ancestors.has(input))
      throw new Error("UI context must contain only finite, acyclic JSON data.");
    const array2 = Array.isArray(input);
    const prototype = Object.getPrototypeOf(input);
    if (array2 ? prototype !== Array.prototype : prototype !== Object.prototype && prototype !== null)
      throw new Error("UI context must contain only plain JSON objects and arrays.");
    ancestors.add(input);
    const keys = Reflect.ownKeys(input);
    if (array2 && keys.length !== input.length + 1)
      throw new Error("UI context arrays must not contain holes or extra properties.");
    const result = array2 ? [] : {};
    charge(array2 ? "[]" : "{}");
    let first = true;
    for (const key of keys) {
      if (array2 && key === "length")
        continue;
      if (typeof key !== "string" || dangerousKeys.has(key))
        throw new Error("UI context contains a dangerous or non-JSON property key.");
      if (key.length > PAGE_UI_CONTEXT_LIMITS.key)
        throw new Error("UI context property key is too long.");
      if (array2 && (!/^(0|[1-9][0-9]*)$/u.test(key) || Number(key) >= input.length))
        throw new Error("UI context arrays must not contain extra properties.");
      const descriptor = Object.getOwnPropertyDescriptor(input, key);
      if (!descriptor || !descriptor.enumerable || !("value" in descriptor))
        throw new Error("UI context must not contain accessors or hidden properties.");
      charge((first ? "" : ",") + (array2 ? "" : JSON.stringify(key) + ":"));
      first = false;
      const child = visit2(descriptor.value, depth + 1);
      if (Array.isArray(result))
        result.push(child);
      else
        result[key] = child;
    }
    ancestors.delete(input);
    return result;
  }
  const cloned = visit2(value, 0);
  if (!cloned || Array.isArray(cloned) || typeof cloned !== "object" || Object.keys(cloned).some((key) => key !== "version" && key !== "items") || cloned.version !== 1 || !Array.isArray(cloned.items))
    throw new Error("UI context must be { version: 1, items: [...] }.");
  if (cloned.items.length > PAGE_UI_CONTEXT_LIMITS.items)
    throw new Error(`UI context allows at most ${PAGE_UI_CONTEXT_LIMITS.items} items.`);
  const identities = /* @__PURE__ */ new Set();
  const items = [];
  for (const item of cloned.items) {
    if (!item || Array.isArray(item) || typeof item !== "object" || typeof item.kind !== "string" || !item.kind.trim() || item.kind.length > PAGE_UI_CONTEXT_LIMITS.kind || typeof item.id !== "string" || !item.id.trim() || item.id.length > PAGE_UI_CONTEXT_LIMITS.id)
      throw new Error("UI items require nonempty kind and id within their length budgets.");
    const identity = JSON.stringify([item.kind, item.id]);
    if (identities.has(identity))
      throw new Error("Duplicate UI context item identity.");
    identities.add(identity);
    items.push({ ...item, kind: item.kind, id: item.id });
  }
  return { version: 1, items };
}
var pageUIContextSchema = external_exports.unknown().transform((value, ctx) => {
  try {
    return clonePageUIContext(value);
  } catch (error) {
    ctx.addIssue({
      code: "custom",
      message: error instanceof Error ? error.message : "Invalid UI context."
    });
    return external_exports.NEVER;
  }
});

// node_modules/.pnpm/ai@7.0.128_zod@4.6.7/node_modules/ai/dist/rolldown-runtime-D7D4PA-g.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
  let target = {};
  for (var name5 in all) __defProp(target, name5, {
    get: all[name5],
    enumerable: true
  });
  if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
  return target;
};

// node_modules/.pnpm/@ai-sdk+provider@4.0.22/node_modules/@ai-sdk/provider/dist/index.js
var marker$15 = "vercel.ai.error";
var symbol$15 = Symbol.for(marker$15);
var AISDKError = class AISDKError2 extends Error {
  /**
  * Creates an AI SDK Error.
  *
  * @param {Object} params - The parameters for creating the error.
  * @param {string} params.name - The name of the error.
  * @param {string} params.message - The error message.
  * @param {unknown} [params.cause] - The underlying cause of the error.
  */
  constructor({ name: name5, message, cause }) {
    super(message);
    this[symbol$15] = true;
    this.name = name5;
    this.cause = cause;
  }
  /**
  * Checks if the given error is an AI SDK Error.
  * @param {unknown} error - The error to check.
  * @returns {boolean} True if the error is an AI SDK Error, false otherwise.
  */
  static isInstance(error) {
    return AISDKError2.hasMarker(error, marker$15);
  }
  static hasMarker(error, marker5) {
    const markerSymbol = Symbol.for(marker5);
    return error != null && typeof error === "object" && markerSymbol in error && typeof error[markerSymbol] === "boolean" && error[markerSymbol] === true;
  }
};
var name$14 = "AI_DecisionUnsupportedQuestionTypeError";
var marker$14 = `vercel.ai.error.${name$14}`;
var symbol$14 = Symbol.for(marker$14);
var name$13 = "AI_APICallError";
var marker$13 = `vercel.ai.error.${name$13}`;
var symbol$13 = Symbol.for(marker$13);
var APICallError = class extends AISDKError {
  constructor({ message, url, requestBodyValues, statusCode, responseHeaders, responseBody, cause, isRetryable = statusCode != null && (statusCode === 408 || statusCode === 409 || statusCode === 429 || statusCode >= 500), data }) {
    super({
      name: name$13,
      message,
      cause
    });
    this[symbol$13] = true;
    this.url = url;
    this.requestBodyValues = requestBodyValues;
    this.statusCode = statusCode;
    this.responseHeaders = responseHeaders;
    this.responseBody = responseBody;
    this.isRetryable = isRetryable;
    this.data = data;
  }
  static isInstance(error) {
    return AISDKError.hasMarker(error, marker$13);
  }
};
var name$12 = "AI_EmptyResponseBodyError";
var marker$12 = `vercel.ai.error.${name$12}`;
var symbol$12 = Symbol.for(marker$12);
var EmptyResponseBodyError = class extends AISDKError {
  constructor({ message = "Empty response body" } = {}) {
    super({
      name: name$12,
      message
    });
    this[symbol$12] = true;
  }
  static isInstance(error) {
    return AISDKError.hasMarker(error, marker$12);
  }
};
function getErrorMessage(error) {
  if (error == null) return "unknown error";
  if (typeof error === "string") return error;
  if (error instanceof Error) return error.toString();
  return JSON.stringify(error);
}
var name$11 = "AI_InvalidArgumentError";
var marker$11 = `vercel.ai.error.${name$11}`;
var symbol$11 = Symbol.for(marker$11);
var InvalidArgumentError = class extends AISDKError {
  constructor({ message, cause, argument }) {
    super({
      name: name$11,
      message,
      cause
    });
    this[symbol$11] = true;
    this.argument = argument;
  }
  static isInstance(error) {
    return AISDKError.hasMarker(error, marker$11);
  }
};
var name$10 = "AI_InvalidPromptError";
var marker$10 = `vercel.ai.error.${name$10}`;
var symbol$10 = Symbol.for(marker$10);
var name$9 = "AI_InvalidResponseDataError";
var marker$9 = `vercel.ai.error.${name$9}`;
var symbol$9 = Symbol.for(marker$9);
var name$8 = "AI_JSONParseError";
var marker$8 = `vercel.ai.error.${name$8}`;
var symbol$8 = Symbol.for(marker$8);
var JSONParseError = class extends AISDKError {
  constructor({ text: text2, cause }) {
    super({
      name: name$8,
      message: `JSON parsing failed: Text: ${text2}.
Error message: ${getErrorMessage(cause)}`,
      cause
    });
    this[symbol$8] = true;
    this.text = text2;
  }
  static isInstance(error) {
    return AISDKError.hasMarker(error, marker$8);
  }
};
var name$7 = "AI_LoadAPIKeyError";
var marker$7 = `vercel.ai.error.${name$7}`;
var symbol$7 = Symbol.for(marker$7);
var name$6 = "AI_LoadSettingError";
var marker$6 = `vercel.ai.error.${name$6}`;
var symbol$6 = Symbol.for(marker$6);
var name$5 = "AI_NoContentGeneratedError";
var marker$5 = `vercel.ai.error.${name$5}`;
var symbol$5 = Symbol.for(marker$5);
var name$4 = "AI_NoSuchModelError";
var marker$4 = `vercel.ai.error.${name$4}`;
var symbol$4 = Symbol.for(marker$4);
var name$3 = "AI_NoSuchProviderReferenceError";
var marker$3 = `vercel.ai.error.${name$3}`;
var symbol$3 = Symbol.for(marker$3);
var name$2 = "AI_TooManyEmbeddingValuesForCallError";
var marker$2 = `vercel.ai.error.${name$2}`;
var symbol$2 = Symbol.for(marker$2);
var name$1 = "AI_TypeValidationError";
var marker$1 = `vercel.ai.error.${name$1}`;
var symbol$1 = Symbol.for(marker$1);
var TypeValidationError = class TypeValidationError2 extends AISDKError {
  constructor({ value, cause, context }) {
    let contextPrefix = "Type validation failed";
    if (context == null ? void 0 : context.field) contextPrefix += ` for ${context.field}`;
    if ((context == null ? void 0 : context.entityName) || (context == null ? void 0 : context.entityId)) {
      contextPrefix += " (";
      const parts = [];
      if (context.entityName) parts.push(context.entityName);
      if (context.entityId) parts.push(`id: "${context.entityId}"`);
      contextPrefix += parts.join(", ");
      contextPrefix += ")";
    }
    super({
      name: name$1,
      message: `${contextPrefix}: Value: ${JSON.stringify(value)}.
Error message: ${getErrorMessage(cause)}`,
      cause
    });
    this[symbol$1] = true;
    this.value = value;
    this.context = context;
  }
  static isInstance(error) {
    return AISDKError.hasMarker(error, marker$1);
  }
  /**
  * Wraps an error into a TypeValidationError.
  * If the cause is already a TypeValidationError with the same value and context, it returns the cause.
  * Otherwise, it creates a new TypeValidationError.
  *
  * @param {Object} params - The parameters for wrapping the error.
  * @param {unknown} params.value - The value that failed validation.
  * @param {unknown} params.cause - The original error or cause of the validation failure.
  * @param {TypeValidationContext} params.context - Optional context about what is being validated.
  * @returns {TypeValidationError} A TypeValidationError instance.
  */
  static wrap({ value, cause, context }) {
    var _a3, _b, _c;
    if (TypeValidationError2.isInstance(cause) && cause.value === value && ((_a3 = cause.context) == null ? void 0 : _a3.field) === (context == null ? void 0 : context.field) && ((_b = cause.context) == null ? void 0 : _b.entityName) === (context == null ? void 0 : context.entityName) && ((_c = cause.context) == null ? void 0 : _c.entityId) === (context == null ? void 0 : context.entityId)) return cause;
    return new TypeValidationError2({
      value,
      cause,
      context
    });
  }
};
var name = "AI_UnsupportedFunctionalityError";
var marker = `vercel.ai.error.${name}`;
var symbol = Symbol.for(marker);
var UnsupportedFunctionalityError = class extends AISDKError {
  constructor({ functionality, message = `'${functionality}' functionality not supported.` }) {
    super({
      name,
      message
    });
    this[symbol] = true;
    this.functionality = functionality;
  }
  static isInstance(error) {
    return AISDKError.hasMarker(error, marker);
  }
};

// node_modules/.pnpm/eventsource-parser@3.1.0/node_modules/eventsource-parser/dist/index.js
var ParseError = class extends Error {
  constructor(message, options) {
    super(message), this.name = "ParseError", this.type = options.type, this.field = options.field, this.value = options.value, this.line = options.line;
  }
};
var LF = 10;
var CR = 13;
var SPACE = 32;
function noop(_arg) {
}
function createParser(config) {
  if (typeof config == "function")
    throw new TypeError(
      "`config` must be an object, got a function instead. Did you mean `createParser({onEvent: fn})`?"
    );
  const { onEvent = noop, onError = noop, onRetry = noop, onComment, maxBufferSize } = config, pendingFragments = [];
  let pendingFragmentsLength = 0, isFirstChunk = true, id, data = "", dataLines = 0, eventType, terminated = false;
  function feed(chunk) {
    if (terminated)
      throw new Error(
        "Cannot feed parser: it was terminated after exceeding the configured max buffer size. Call `reset()` to resume parsing."
      );
    if (isFirstChunk && (isFirstChunk = false, chunk.charCodeAt(0) === 239 && chunk.charCodeAt(1) === 187 && chunk.charCodeAt(2) === 191 && (chunk = chunk.slice(3))), pendingFragments.length === 0) {
      const trailing2 = processLines(chunk);
      trailing2 !== "" && (pendingFragments.push(trailing2), pendingFragmentsLength = trailing2.length), checkBufferSize();
      return;
    }
    if (chunk.indexOf(`
`) === -1 && chunk.indexOf("\r") === -1) {
      pendingFragments.push(chunk), pendingFragmentsLength += chunk.length, checkBufferSize();
      return;
    }
    pendingFragments.push(chunk);
    const input = pendingFragments.join("");
    pendingFragments.length = 0, pendingFragmentsLength = 0;
    const trailing = processLines(input);
    trailing !== "" && (pendingFragments.push(trailing), pendingFragmentsLength = trailing.length), checkBufferSize();
  }
  function checkBufferSize() {
    maxBufferSize !== void 0 && (pendingFragmentsLength + data.length <= maxBufferSize || (terminated = true, pendingFragments.length = 0, pendingFragmentsLength = 0, id = void 0, data = "", dataLines = 0, eventType = void 0, onError(
      new ParseError(`Buffered data exceeded max buffer size of ${maxBufferSize} characters`, {
        type: "max-buffer-size-exceeded"
      })
    )));
  }
  function processLines(chunk) {
    let searchIndex = 0;
    if (chunk.indexOf("\r") === -1) {
      let lfIndex = chunk.indexOf(`
`, searchIndex);
      for (; lfIndex !== -1; ) {
        if (searchIndex === lfIndex) {
          dataLines > 0 && onEvent({ id, event: eventType, data }), id = void 0, data = "", dataLines = 0, eventType = void 0, searchIndex = lfIndex + 1, lfIndex = chunk.indexOf(`
`, searchIndex);
          continue;
        }
        const firstCharCode = chunk.charCodeAt(searchIndex);
        if (isDataPrefix(chunk, searchIndex, firstCharCode)) {
          const valueStart = chunk.charCodeAt(searchIndex + 5) === SPACE ? searchIndex + 6 : searchIndex + 5, value = chunk.slice(valueStart, lfIndex);
          if (dataLines === 0 && chunk.charCodeAt(lfIndex + 1) === LF) {
            onEvent({ id, event: eventType, data: value }), id = void 0, data = "", eventType = void 0, searchIndex = lfIndex + 2, lfIndex = chunk.indexOf(`
`, searchIndex);
            continue;
          }
          data = dataLines === 0 ? value : `${data}
${value}`, dataLines++;
        } else isEventPrefix(chunk, searchIndex, firstCharCode) ? eventType = chunk.slice(
          chunk.charCodeAt(searchIndex + 6) === SPACE ? searchIndex + 7 : searchIndex + 6,
          lfIndex
        ) || void 0 : parseLine(chunk, searchIndex, lfIndex);
        searchIndex = lfIndex + 1, lfIndex = chunk.indexOf(`
`, searchIndex);
      }
      return chunk.slice(searchIndex);
    }
    for (; searchIndex < chunk.length; ) {
      const crIndex = chunk.indexOf("\r", searchIndex), lfIndex = chunk.indexOf(`
`, searchIndex);
      let lineEnd = -1;
      if (crIndex !== -1 && lfIndex !== -1 ? lineEnd = crIndex < lfIndex ? crIndex : lfIndex : crIndex !== -1 ? crIndex === chunk.length - 1 ? lineEnd = -1 : lineEnd = crIndex : lfIndex !== -1 && (lineEnd = lfIndex), lineEnd === -1)
        break;
      parseLine(chunk, searchIndex, lineEnd), searchIndex = lineEnd + 1, chunk.charCodeAt(searchIndex - 1) === CR && chunk.charCodeAt(searchIndex) === LF && searchIndex++;
    }
    return chunk.slice(searchIndex);
  }
  function parseLine(chunk, start, end) {
    if (start === end) {
      dispatchEvent();
      return;
    }
    const firstCharCode = chunk.charCodeAt(start);
    if (isDataPrefix(chunk, start, firstCharCode)) {
      const valueStart = chunk.charCodeAt(start + 5) === SPACE ? start + 6 : start + 5, value2 = chunk.slice(valueStart, end);
      data = dataLines === 0 ? value2 : `${data}
${value2}`, dataLines++;
      return;
    }
    if (isEventPrefix(chunk, start, firstCharCode)) {
      eventType = chunk.slice(chunk.charCodeAt(start + 6) === SPACE ? start + 7 : start + 6, end) || void 0;
      return;
    }
    if (firstCharCode === 105 && chunk.charCodeAt(start + 1) === 100 && chunk.charCodeAt(start + 2) === 58) {
      const value2 = chunk.slice(chunk.charCodeAt(start + 3) === SPACE ? start + 4 : start + 3, end);
      id = value2.includes("\0") ? void 0 : value2;
      return;
    }
    if (firstCharCode === 58) {
      if (onComment) {
        const line2 = chunk.slice(start, end);
        onComment(line2.slice(chunk.charCodeAt(start + 1) === SPACE ? 2 : 1));
      }
      return;
    }
    const line = chunk.slice(start, end), fieldSeparatorIndex = line.indexOf(":");
    if (fieldSeparatorIndex === -1) {
      processField(line, "", line);
      return;
    }
    const field = line.slice(0, fieldSeparatorIndex), offset = line.charCodeAt(fieldSeparatorIndex + 1) === SPACE ? 2 : 1, value = line.slice(fieldSeparatorIndex + offset);
    processField(field, value, line);
  }
  function processField(field, value, line) {
    switch (field) {
      case "event":
        eventType = value || void 0;
        break;
      case "data":
        data = dataLines === 0 ? value : `${data}
${value}`, dataLines++;
        break;
      case "id":
        id = value.includes("\0") ? void 0 : value;
        break;
      case "retry":
        /^\d+$/.test(value) ? onRetry(parseInt(value, 10)) : onError(
          new ParseError(`Invalid \`retry\` value: "${value}"`, {
            type: "invalid-retry",
            value,
            line
          })
        );
        break;
      default:
        onError(
          new ParseError(
            `Unknown field "${field.length > 20 ? `${field.slice(0, 20)}…` : field}"`,
            { type: "unknown-field", field, value, line }
          )
        );
        break;
    }
  }
  function dispatchEvent() {
    dataLines > 0 && onEvent({
      id,
      event: eventType,
      data
    }), id = void 0, data = "", dataLines = 0, eventType = void 0;
  }
  function reset(options = {}) {
    if (options.consume && pendingFragments.length > 0) {
      const incompleteLine = pendingFragments.join("");
      parseLine(incompleteLine, 0, incompleteLine.length);
    }
    isFirstChunk = true, id = void 0, data = "", dataLines = 0, eventType = void 0, pendingFragments.length = 0, pendingFragmentsLength = 0, terminated = false;
  }
  return { feed, reset };
}
function isDataPrefix(chunk, i, firstCharCode) {
  return firstCharCode === 100 && chunk.charCodeAt(i + 1) === 97 && chunk.charCodeAt(i + 2) === 116 && chunk.charCodeAt(i + 3) === 97 && chunk.charCodeAt(i + 4) === 58;
}
function isEventPrefix(chunk, i, firstCharCode) {
  return firstCharCode === 101 && chunk.charCodeAt(i + 1) === 118 && chunk.charCodeAt(i + 2) === 101 && chunk.charCodeAt(i + 3) === 110 && chunk.charCodeAt(i + 4) === 116 && chunk.charCodeAt(i + 5) === 58;
}

// node_modules/.pnpm/eventsource-parser@3.1.0/node_modules/eventsource-parser/dist/stream.js
var EventSourceParserStream = class extends TransformStream {
  constructor({ onError, onRetry, onComment, maxBufferSize } = {}) {
    let parser;
    super({
      start(controller) {
        parser = createParser({
          onEvent: (event) => {
            controller.enqueue(event);
          },
          onError(error) {
            typeof onError == "function" && onError(error), (onError === "terminate" || error.type === "max-buffer-size-exceeded") && controller.error(error);
          },
          onRetry,
          onComment,
          maxBufferSize
        });
      },
      transform(chunk) {
        parser.feed(chunk);
      }
    });
  }
};

// node_modules/.pnpm/@workflow+serde@4.1.0/node_modules/@workflow/serde/dist/index.js
var WORKFLOW_SERIALIZE = Symbol.for("workflow-serialize");
var WORKFLOW_DESERIALIZE = Symbol.for("workflow-deserialize");

// node_modules/.pnpm/@ai-sdk+provider-utils@5.0.54_zod@4.6.7/node_modules/@ai-sdk/provider-utils/dist/index.js
function combineHeaders(...headers) {
  return headers.reduce((combinedHeaders, currentHeaders) => ({
    ...combinedHeaders,
    ...currentHeaders
  }), {});
}
function removeUndefinedEntries(record2) {
  return Object.fromEntries(Object.entries(record2).filter(([_key, value]) => value != null));
}
async function delay(delayInMs, options) {
  if (delayInMs == null) return;
  const signal = options == null ? void 0 : options.abortSignal;
  return new Promise((resolve2, reject) => {
    if (signal == null ? void 0 : signal.aborted) {
      reject(createAbortError());
      return;
    }
    const timeoutId = setTimeout(() => {
      cleanup();
      resolve2();
    }, delayInMs);
    const cleanup = () => {
      clearTimeout(timeoutId);
      signal == null ? void 0 : signal.removeEventListener("abort", onAbort);
    };
    const onAbort = () => {
      cleanup();
      reject(createAbortError());
    };
    signal == null ? void 0 : signal.addEventListener("abort", onAbort);
  });
}
function createAbortError() {
  return new DOMException("Delay was aborted", "AbortError");
}
function getWebSocketConstructor(webSocket) {
  const WebSocketConstructor = webSocket ?? globalThis.WebSocket;
  if (WebSocketConstructor == null) throw new Error("No WebSocket implementation available.");
  return WebSocketConstructor;
}
var textDecoder$1 = new TextDecoder();
async function readWebSocketMessageText(data) {
  if (typeof data === "string") return data;
  if (data instanceof ArrayBuffer) return textDecoder$1.decode(data);
  if (ArrayBuffer.isView(data)) return textDecoder$1.decode(data);
  if (typeof Blob !== "undefined" && data instanceof Blob) return data.text();
  return String(data);
}
var WEBSOCKET_OPEN_STATE = 1;
async function waitForWebSocketBufferDrain(socket, { highWaterMark = 1048576, pollIntervalMs = 20, abortSignal } = {}) {
  while (socket.readyState === WEBSOCKET_OPEN_STATE && (socket.bufferedAmount ?? 0) > highWaterMark) {
    if ((abortSignal == null ? void 0 : abortSignal.aborted) === true) return;
    await delay(pollIntervalMs);
  }
}
function connectToWebSocket({ url, protocols, headers, webSocket, abortSignal, onOpen, onMessageText, onProcessingError, onSocketError, onClose, onAbort }) {
  let socket;
  let abortListener;
  const close = (code) => {
    if (abortListener != null) {
      abortSignal == null ? void 0 : abortSignal.removeEventListener("abort", abortListener);
      abortListener = void 0;
    }
    try {
      socket == null ? void 0 : socket.close(code);
    } catch {
    }
  };
  if (abortSignal == null ? void 0 : abortSignal.aborted) {
    onAbort == null ? void 0 : onAbort(abortSignal.reason ?? new Error("Aborted"));
    return {
      socket: void 0,
      close
    };
  }
  try {
    socket = new (getWebSocketConstructor(webSocket))(url, protocols, { headers: removeUndefinedEntries(headers ?? {}) });
  } catch (error) {
    onProcessingError(error);
    return {
      socket: void 0,
      close
    };
  }
  if (abortSignal != null && onAbort != null) {
    abortListener = () => onAbort(abortSignal.reason ?? new Error("Aborted"));
    abortSignal.addEventListener("abort", abortListener, { once: true });
  }
  const openedSocket = socket;
  socket.onopen = () => {
    try {
      onOpen == null ? void 0 : onOpen(openedSocket);
    } catch (error) {
      onProcessingError(error);
    }
  };
  let tail = Promise.resolve();
  socket.onmessage = (event) => {
    tail = tail.then(() => readWebSocketMessageText(event.data)).then((text2) => onMessageText(text2)).catch(onProcessingError);
  };
  socket.onerror = () => {
    tail = tail.then(() => onSocketError == null ? void 0 : onSocketError()).catch(onProcessingError);
  };
  socket.onclose = (event) => {
    const closeEvent = event;
    const code = typeof (closeEvent == null ? void 0 : closeEvent.code) === "number" ? closeEvent.code : void 0;
    const reason = typeof (closeEvent == null ? void 0 : closeEvent.reason) === "string" ? closeEvent.reason : void 0;
    tail = tail.then(() => onClose == null ? void 0 : onClose({
      code,
      reason
    })).catch(onProcessingError);
  };
  return {
    socket,
    close
  };
}
function convertAsyncIteratorToReadableStream(iterator) {
  let cancelled = false;
  return new ReadableStream({
    /**
    * Called when the consumer wants to pull more data from the stream.
    *
    * @param {ReadableStreamDefaultController<T>} controller - The controller to enqueue data into the stream.
    * @returns {Promise<void>}
    */
    async pull(controller) {
      if (cancelled) return;
      try {
        const { value, done } = await iterator.next();
        if (done) controller.close();
        else controller.enqueue(value);
      } catch (error) {
        controller.error(error);
      }
    },
    /**
    * Called when the consumer cancels the stream.
    */
    async cancel(reason) {
      cancelled = true;
      if (iterator.return) try {
        await iterator.return(reason);
      } catch {
      }
    }
  });
}
var { btoa: btoa2, atob: atob2 } = globalThis;
function convertBase64ToUint8Array(base64String) {
  const base64Url = base64String.replace(/-/g, "+").replace(/_/g, "/");
  const latin1string = atob2(base64Url);
  return Uint8Array.from(latin1string, (byte) => byte.codePointAt(0));
}
function convertUint8ArrayToBase64(array2) {
  const chunks = [];
  const chunkSize = 4096;
  for (let i = 0; i < array2.length; i += chunkSize) chunks.push(String.fromCodePoint(...array2.subarray(i, i + chunkSize)));
  return btoa2(chunks.join(""));
}
var marker$22 = Symbol.for("vercel.ai.providerStreamError");
function extractResponseHeaders(response) {
  return Object.fromEntries([...response.headers]);
}
function getRuntimeEnvironmentUserAgent(globalThisAny = globalThis) {
  var _a3, _b, _c;
  if ((_a3 = globalThisAny.navigator) == null ? void 0 : _a3.userAgent) return globalThisAny.navigator.userAgent.toLowerCase();
  if ((_c = (_b = globalThisAny.process) == null ? void 0 : _b.versions) == null ? void 0 : _c.node) return `node.js/${globalThisAny.process.version}`;
  if (globalThisAny.EdgeRuntime) return "vercel-edge";
  return "";
}
function isAbortError(error) {
  return (error instanceof Error || typeof DOMException === "function" && error instanceof DOMException) && (error.name === "AbortError" || error.name === "ResponseAborted" || error.name === "TimeoutError");
}
var FETCH_FAILED_ERROR_MESSAGES = ["fetch failed", "failed to fetch"];
var RETRYABLE_NETWORK_ERROR_CODES = /* @__PURE__ */ new Set([
  "ConnectionRefused",
  "ConnectionClosed",
  "FailedToOpenSocket",
  "ECONNRESET",
  "ECONNREFUSED",
  "ETIMEDOUT",
  "EPIPE",
  "UND_ERR_SOCKET",
  "UND_ERR_HEADERS_TIMEOUT",
  "UND_ERR_BODY_TIMEOUT",
  "UND_ERR_CONNECT_TIMEOUT"
]);
function findNetworkError(error) {
  const visited = /* @__PURE__ */ new Set();
  let current = error;
  while (current instanceof Error && !visited.has(current)) {
    visited.add(current);
    const errorWithCode = current;
    if (typeof errorWithCode.code === "string" && RETRYABLE_NETWORK_ERROR_CODES.has(errorWithCode.code)) return errorWithCode;
    current = current.cause;
  }
}
function handleFetchError({ error, url, requestBodyValues }) {
  if (isAbortError(error)) return error;
  if (error instanceof TypeError && FETCH_FAILED_ERROR_MESSAGES.includes(error.message.toLowerCase())) {
    const cause = error.cause;
    if (cause != null) return new APICallError({
      message: `Cannot connect to API: ${cause.message}`,
      cause,
      url,
      requestBodyValues,
      isRetryable: true
    });
  }
  const networkError = findNetworkError(error);
  if (networkError != null) {
    if (APICallError.isInstance(error)) return new APICallError({
      message: error.message,
      cause: error.cause,
      url: error.url,
      requestBodyValues: error.requestBodyValues,
      statusCode: error.statusCode,
      responseHeaders: error.responseHeaders,
      responseBody: error.responseBody,
      data: error.data,
      isRetryable: true
    });
    return new APICallError({
      message: `Cannot connect to API: ${error instanceof Error ? error.message : networkError.message}`,
      cause: error,
      url,
      requestBodyValues,
      isRetryable: true
    });
  }
  return error;
}
var VERSION = "5.0.54";
function normalizeHeaders(headers) {
  if (headers == null) return {};
  const normalized = {};
  if (headers instanceof Headers) headers.forEach((value, key) => {
    normalized[key.toLowerCase()] = value;
  });
  else {
    if (!Array.isArray(headers)) headers = Object.entries(headers);
    for (const [key, value] of headers) if (value != null) normalized[key.toLowerCase()] = value;
  }
  return normalized;
}
function withUserAgentSuffix(headers, ...userAgentSuffixParts) {
  const normalizedHeaders = new Headers(normalizeHeaders(headers));
  const currentUserAgentHeader = normalizedHeaders.get("user-agent") || "";
  normalizedHeaders.set("user-agent", [currentUserAgentHeader, ...userAgentSuffixParts].filter(Boolean).join(" "));
  return Object.fromEntries(normalizedHeaders.entries());
}
var audioMediaTypeSignaturesWithoutMp4 = [
  {
    mediaType: "audio/aac",
    bytesPrefix: [255, 240]
  },
  {
    mediaType: "audio/aac",
    bytesPrefix: [255, 241]
  },
  {
    mediaType: "audio/aac",
    bytesPrefix: [255, 248]
  },
  {
    mediaType: "audio/aac",
    bytesPrefix: [255, 249]
  },
  {
    mediaType: "audio/mpeg",
    bytesPrefix: [255, 251]
  },
  {
    mediaType: "audio/mpeg",
    bytesPrefix: [255, 250]
  },
  {
    mediaType: "audio/mpeg",
    bytesPrefix: [255, 243]
  },
  {
    mediaType: "audio/mpeg",
    bytesPrefix: [255, 242]
  },
  {
    mediaType: "audio/mpeg",
    bytesPrefix: [255, 227]
  },
  {
    mediaType: "audio/mpeg",
    bytesPrefix: [255, 226]
  },
  {
    mediaType: "audio/wav",
    bytesPrefix: [
      82,
      73,
      70,
      70,
      null,
      null,
      null,
      null,
      87,
      65,
      86,
      69
    ]
  },
  {
    mediaType: "audio/ogg",
    bytesPrefix: [
      79,
      103,
      103,
      83
    ]
  },
  {
    mediaType: "audio/flac",
    bytesPrefix: [
      102,
      76,
      97,
      67
    ]
  },
  {
    mediaType: "audio/aac",
    bytesPrefix: [
      64,
      21,
      0,
      0
    ]
  },
  {
    mediaType: "audio/webm",
    bytesPrefix: [
      26,
      69,
      223,
      163
    ]
  }
];
var audioMediaTypeSignatures = [...audioMediaTypeSignaturesWithoutMp4, {
  mediaType: "audio/mp4",
  bytesPrefix: [
    0,
    0,
    0,
    null,
    102,
    116,
    121,
    112
  ]
}];
async function cancelResponseBody(response) {
  var _a3;
  try {
    await ((_a3 = response.body) == null ? void 0 : _a3.cancel());
  } catch {
  }
}
var name$15 = "AI_DownloadError";
var marker$16 = `vercel.ai.error.${name$15}`;
var symbol$16 = Symbol.for(marker$16);
var DownloadError = class extends AISDKError {
  constructor({ url, statusCode, statusText, cause, message = cause == null ? `Failed to download ${url}: ${statusCode} ${statusText}` : `Failed to download ${url}: ${cause}` }) {
    super({
      name: name$15,
      message,
      cause
    });
    this[symbol$16] = true;
    this.url = url;
    this.statusCode = statusCode;
    this.statusText = statusText;
  }
  static isInstance(error) {
    return AISDKError.hasMarker(error, marker$16);
  }
};
function isBrowserRuntime(globalThisAny = globalThis) {
  return globalThisAny.window != null;
}
function isSameOrigin(url, baseUrl) {
  try {
    return new URL(url).origin === new URL(baseUrl).origin;
  } catch {
    return false;
  }
}
function validateDownloadUrl(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw new DownloadError({
      url,
      message: `Invalid URL: ${url}`
    });
  }
  if (parsed.protocol === "data:") return;
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") throw new DownloadError({
    url,
    message: `URL scheme must be http, https, or data, got ${parsed.protocol}`
  });
  const hostname = parsed.hostname.toLowerCase().replace(/\.+$/, "");
  if (!hostname) throw new DownloadError({
    url,
    message: `URL must have a hostname`
  });
  if (hostname === "localhost" || hostname.endsWith(".local") || hostname.endsWith(".localhost")) throw new DownloadError({
    url,
    message: `URL with hostname ${hostname} is not allowed`
  });
  if (hostname.startsWith("[") && hostname.endsWith("]")) {
    if (isPrivateIPv6(hostname.slice(1, -1))) throw new DownloadError({
      url,
      message: `URL with IPv6 address ${hostname} is not allowed`
    });
    return;
  }
  if (isIPv4(hostname)) {
    if (isPrivateIPv4(hostname)) throw new DownloadError({
      url,
      message: `URL with IP address ${hostname} is not allowed`
    });
  }
}
function validateDownloadAddress({ address, family, hostname }) {
  if (family === 4 ? !isIPv4(address) || isPrivateIPv4(address) : family === 6 ? isPrivateIPv6(address) : true) throw new DownloadError({
    url: hostname,
    message: `Hostname ${hostname} resolved to disallowed IP address ${address}`
  });
}
function isIPv4(hostname) {
  const parts = hostname.split(".");
  if (parts.length !== 4) return false;
  return parts.every((part) => {
    const num = Number(part);
    return Number.isInteger(num) && num >= 0 && num <= 255 && String(num) === part;
  });
}
function isPrivateIPv4(ip) {
  const [a, b, c] = ip.split(".").map(Number);
  if (a === 0) return true;
  if (a === 10) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 0 && c === 0) return true;
  if (a === 192 && b === 0 && c === 2) return true;
  if (a === 192 && b === 168) return true;
  if (a === 198 && (b === 18 || b === 19)) return true;
  if (a === 198 && b === 51 && c === 100) return true;
  if (a === 203 && b === 0 && c === 113) return true;
  if (a >= 224) return true;
  return false;
}
function parseIPv6(ip) {
  let address = ip.toLowerCase();
  const zoneIndex = address.indexOf("%");
  if (zoneIndex !== -1) address = address.slice(0, zoneIndex);
  const halves = address.split("::");
  if (halves.length > 2) return null;
  const toGroups = (segment) => {
    if (segment === "") return [];
    const groups = [];
    const parts = segment.split(":");
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (part.includes(".")) {
        if (i !== parts.length - 1 || !isIPv4(part)) return null;
        const [a, b, c, d] = part.split(".").map(Number);
        groups.push(a << 8 | b, c << 8 | d);
        continue;
      }
      if (!/^[0-9a-f]{1,4}$/.test(part)) return null;
      groups.push(parseInt(part, 16));
    }
    return groups;
  };
  const head = toGroups(halves[0]);
  if (head === null) return null;
  if (halves.length === 2) {
    const tail = toGroups(halves[1]);
    if (tail === null) return null;
    const fill = 8 - head.length - tail.length;
    if (fill < 0) return null;
    return [
      ...head,
      ...new Array(fill).fill(0),
      ...tail
    ];
  }
  return head.length === 8 ? head : null;
}
function isPrivateIPv6(ip) {
  const groups = parseIPv6(ip);
  if (groups === null) return true;
  const topZero = (count) => groups.slice(0, count).every((group) => group === 0);
  if (topZero(7) && (groups[7] === 0 || groups[7] === 1)) return true;
  if ((groups[0] & 65024) === 64512) return true;
  if ((groups[0] & 65472) === 65152) return true;
  if ((groups[0] & 65472) === 65216) return true;
  if ((groups[0] & 65280) === 65280) return true;
  if (groups[0] === 8193 && groups[1] === 3512) return true;
  if (groups[0] === 16383 && (groups[1] & 61440) === 0) return true;
  if (topZero(6) || topZero(5) && groups[5] === 65535 || topZero(4) && groups[4] === 65535 && groups[5] === 0 || groups[0] === 100 && groups[1] === 65435 && groups[2] === 0 && groups[3] === 0 && groups[4] === 0 && groups[5] === 0 || groups[0] === 100 && groups[1] === 65435 && groups[2] === 1) return isPrivateIPv4(`${groups[6] >> 8 & 255}.${groups[6] & 255}.${groups[7] >> 8 & 255}.${groups[7] & 255}`);
  return false;
}
function createSafeLookup(lookup) {
  return ((hostname, options, callback) => {
    lookup(hostname, {
      ...options,
      all: true
    }, (error, addresses) => {
      if (error) {
        callback(error);
        return;
      }
      try {
        const [firstAddress] = addresses;
        if (firstAddress == null) throw new Error(`Hostname ${hostname} did not resolve to an address`);
        for (const { address, family } of addresses) validateDownloadAddress({
          address,
          family,
          hostname
        });
        if (options.all === true) callback(null, addresses);
        else callback(null, firstAddress.address, firstAddress.family);
      } catch (error2) {
        callback(error2 instanceof Error ? error2 : new Error(String(error2)));
      }
    });
  });
}
var safeNodeFetchPromise;
function isNodeRuntime() {
  var _a3, _b, _c;
  const runtimeProcess = globalThis.process;
  return ((_a3 = runtimeProcess == null ? void 0 : runtimeProcess.release) == null ? void 0 : _a3.name) === "node" && ((_b = runtimeProcess.versions) == null ? void 0 : _b.bun) == null && ((_c = runtimeProcess.versions) == null ? void 0 : _c.deno) == null && runtimeProcess.title !== "workerd" && globalThis.EdgeRuntime == null;
}
async function getDefaultDownloadFetch() {
  if (!isNodeRuntime()) return globalThis.fetch;
  return safeNodeFetchPromise ?? (safeNodeFetchPromise = Promise.resolve().then(createSafeNodeFetch));
}
function createSafeNodeFetch() {
  const module = loadBuiltinModule("node:module");
  const { lookup } = loadBuiltinModule("node:dns");
  const { Agent, fetch: fetch2 } = module.createRequire(getCurrentModulePath())("undici");
  const dispatcher = new Agent({ connect: { lookup: createSafeLookup(lookup) } });
  return ((input, init) => fetch2(input, {
    ...init,
    dispatcher
  }));
}
function loadBuiltinModule(id) {
  var _a3, _b;
  const builtinModule = (_b = (_a3 = globalThis.process) == null ? void 0 : _a3.getBuiltinModule) == null ? void 0 : _b.call(_a3, id);
  if (builtinModule == null) throw new Error(`Node.js built-in module ${id} is unavailable`);
  return builtinModule;
}
function getCurrentModulePath() {
  const originalPrepareStackTrace = Error.prepareStackTrace;
  try {
    Error.prepareStackTrace = (_error2, callSites) => callSites;
    const error = new Error("Capture current module path");
    Error.captureStackTrace(error, getCurrentModulePath);
    const [caller] = error.stack;
    const fileName = caller == null ? void 0 : caller.getFileName();
    if (fileName == null) throw new Error("Unable to determine the current module path");
    return fileName;
  } finally {
    Error.prepareStackTrace = originalPrepareStackTrace;
  }
}
var BLOCKED_REQUEST_HEADERS = [
  "connection",
  "keep-alive",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "host",
  "forwarded",
  "proxy-authorization",
  "via",
  "x-forwarded-for",
  "x-forwarded-host",
  "x-forwarded-proto",
  "x-real-ip",
  "metadata",
  "metadata-flavor",
  "x-aws-ec2-metadata-token",
  "x-metadata-token",
  "cookie",
  "set-cookie"
];
function sanitizeRequestHeaders(input) {
  const headers = new Headers(input);
  for (const name5 of BLOCKED_REQUEST_HEADERS) headers.delete(name5);
  return headers;
}
var MAX_DOWNLOAD_REDIRECTS = 10;
var REDIRECT_STATUS_CODES = /* @__PURE__ */ new Set([
  301,
  302,
  303,
  307,
  308
]);
async function getValidatedFetch(customFetch) {
  return customFetch == null || customFetch === globalThis.fetch ? await getDefaultDownloadFetch() : customFetch;
}
async function fetchWithValidatedRedirects({ url, headers, abortSignal, maxRedirects = MAX_DOWNLOAD_REDIRECTS, fetch: customFetch, trustedOrigin }) {
  var _a3;
  let currentHeaders = headers === void 0 ? void 0 : sanitizeRequestHeaders(headers);
  const perHopInit = (redirect) => {
    const init = {
      signal: abortSignal,
      redirect
    };
    if (currentHeaders !== void 0) init.headers = new Headers(currentHeaders);
    return init;
  };
  let currentUrl = url;
  for (let redirectCount = 0; redirectCount <= maxRedirects; redirectCount++) {
    const isTrustedHop = trustedOrigin !== void 0 && isSameOrigin(currentUrl, trustedOrigin);
    if (!isTrustedHop) validateDownloadUrl(currentUrl);
    const fetch2 = isTrustedHop && customFetch != null ? customFetch : isTrustedHop ? globalThis.fetch : await getValidatedFetch(customFetch);
    const response = await fetch2(currentUrl, perHopInit("manual"));
    if (response.type === "opaqueredirect") {
      if (!isBrowserRuntime()) throw new DownloadError({
        url,
        message: `Redirect from ${currentUrl} could not be validated and was blocked`
      });
      return await fetch2(currentUrl, perHopInit("follow"));
    }
    const location = (_a3 = response.headers) == null ? void 0 : _a3.get("location");
    if (REDIRECT_STATUS_CODES.has(response.status) && location) {
      cancelResponseBody(response);
      const nextUrl = new URL(location, currentUrl).toString();
      if (currentHeaders !== void 0 && !isSameOrigin(nextUrl, currentUrl)) {
        const userAgent = currentHeaders.get("user-agent");
        currentHeaders = new Headers(userAgent == null ? void 0 : { "user-agent": userAgent });
      }
      currentUrl = nextUrl;
      continue;
    }
    return response;
  }
  throw new DownloadError({
    url,
    message: `Too many redirects (max ${maxRedirects})`
  });
}
var SAFE_UNTRUSTED_FIRST_HOP_HEADERS = /* @__PURE__ */ new Set([
  "accept",
  "accept-language",
  "baggage",
  "cache-control",
  "idempotency-key",
  "if-match",
  "if-modified-since",
  "if-none-match",
  "if-range",
  "if-unmodified-since",
  "pragma",
  "range",
  "traceparent",
  "tracestate",
  "user-agent",
  "x-correlation-id",
  "x-request-id"
]);
async function fetchUntrustedUrl({ headers, credentialedOrigin, untrustedFirstHopHeaders, ...options }) {
  let firstHopHeaders;
  if (headers !== void 0) {
    firstHopHeaders = sanitizeRequestHeaders(headers);
    const origin = credentialedOrigin ?? options.trustedOrigin;
    if (origin === void 0 || !isSameOrigin(options.url, origin)) {
      const allowedHeaders = /* @__PURE__ */ new Set([...SAFE_UNTRUSTED_FIRST_HOP_HEADERS, ...(untrustedFirstHopHeaders ?? []).map((name5) => name5.toLowerCase())]);
      firstHopHeaders = new Headers([...firstHopHeaders].filter(([name5]) => allowedHeaders.has(name5)));
    }
  }
  return fetchWithValidatedRedirects({
    ...options,
    headers: firstHopHeaders
  });
}
var DEFAULT_MAX_DOWNLOAD_SIZE = 2147483648;
async function readResponseWithSizeLimit({ response, url, maxBytes = DEFAULT_MAX_DOWNLOAD_SIZE }) {
  const contentLength = response.headers.get("content-length");
  if (contentLength != null) {
    const length = parseInt(contentLength, 10);
    if (!isNaN(length) && length > maxBytes) {
      await cancelResponseBody(response);
      throw new DownloadError({
        url,
        message: `Download of ${url} exceeded maximum size of ${maxBytes} bytes (Content-Length: ${length}).`
      });
    }
  }
  const body = response.body;
  if (body == null) return new Uint8Array(0);
  const reader = body.getReader();
  const chunks = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.length;
      if (totalBytes > maxBytes) throw new DownloadError({
        url,
        message: `Download of ${url} exceeded maximum size of ${maxBytes} bytes.`
      });
      chunks.push(value);
    }
  } finally {
    try {
      await reader.cancel();
    } catch {
    } finally {
      reader.releaseLock();
    }
  }
  const result = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.length;
  }
  return result;
}
var EMBEDDING_MODEL_MAX_INPUT_BYTES_PER_CALL = Symbol.for("vercel.ai.embeddingModel.maxInputBytesPerCall");
var EMBEDDING_MODEL_PROVIDER_OPTIONS_TRANSFORMER = Symbol.for("vercel.ai.embeddingModel.providerOptionsTransformer");
var createIdGenerator = ({ prefix, size = 16, alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", separator = "-" } = {}) => {
  const generator = () => {
    const alphabetLength = alphabet.length;
    const chars = new Array(size);
    for (let i = 0; i < size; i++) chars[i] = alphabet[Math.random() * alphabetLength | 0];
    return chars.join("");
  };
  if (prefix == null) return generator;
  if (alphabet.includes(separator)) throw new InvalidArgumentError({
    argument: "separator",
    message: `The separator "${separator}" must not be part of the alphabet "${alphabet}".`
  });
  return () => `${prefix}${separator}${generator()}`;
};
var generateId = createIdGenerator();
var getOriginalFetch$2 = () => globalThis.fetch;
var getFromApi = async ({ url, headers = {}, successfulResponseHandler, failedResponseHandler, abortSignal, fetch: fetch2, validateUrl, credentialedOrigin, trustedOrigin }) => {
  try {
    const requestFetch = fetch2 ?? getOriginalFetch$2();
    const requestHeaders = withUserAgentSuffix(credentialedOrigin !== void 0 && !isSameOrigin(url, credentialedOrigin) ? {} : headers, `ai-sdk-provider-utils/${VERSION}`, getRuntimeEnvironmentUserAgent());
    const response = validateUrl ? await fetchWithValidatedRedirects({
      url,
      headers: requestHeaders,
      abortSignal,
      fetch: fetch2,
      trustedOrigin
    }) : await requestFetch(url, {
      method: "GET",
      headers: requestHeaders,
      signal: abortSignal
    });
    const responseHeaders = extractResponseHeaders(response);
    if (!response.ok) {
      let errorInformation;
      try {
        errorInformation = await failedResponseHandler({
          response,
          url,
          requestBodyValues: {}
        });
      } catch (error) {
        if (isAbortError(error) || APICallError.isInstance(error)) throw error;
        throw new APICallError({
          message: "Failed to process error response",
          cause: error,
          statusCode: response.status,
          url,
          responseHeaders,
          requestBodyValues: {}
        });
      }
      throw errorInformation.value;
    }
    try {
      return await successfulResponseHandler({
        response,
        url,
        requestBodyValues: {}
      });
    } catch (error) {
      if (error instanceof Error) {
        if (isAbortError(error) || APICallError.isInstance(error)) throw error;
      }
      throw new APICallError({
        message: "Failed to process successful response",
        cause: error,
        statusCode: response.status,
        url,
        responseHeaders,
        requestBodyValues: {}
      });
    }
  } catch (error) {
    throw handleFetchError({
      error,
      url,
      requestBodyValues: {}
    });
  }
};
function isBuffer(value) {
  var _a3;
  return ((_a3 = globalThis.Buffer) == null ? void 0 : _a3.isBuffer(value)) ?? false;
}
function isRecord(value) {
  return value != null && typeof value === "object" && !Array.isArray(value);
}
function loadOptionalSetting({ settingValue, environmentVariableName }) {
  if (typeof settingValue === "string") return settingValue;
  if (settingValue != null || typeof process === "undefined") return;
  settingValue = process.env[environmentVariableName];
  if (settingValue == null || typeof settingValue !== "string") return;
  return settingValue;
}
function normalizeBatchRequestCounts({ total, pending, completed, failed }) {
  if (isNonNegativeSafeInteger(total) && isNonNegativeSafeInteger(pending) && isNonNegativeSafeInteger(completed) && isNonNegativeSafeInteger(failed) && pending + completed + failed === total) return {
    total,
    pending,
    completed,
    failed
  };
}
function isNonNegativeSafeInteger(value) {
  return value != null && Number.isSafeInteger(value) && value >= 0;
}
var suspectProtoRx = /"(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])"\s*:/;
var suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
function _parse(text2) {
  const obj = JSON.parse(text2);
  if (obj === null || typeof obj !== "object") return obj;
  if (suspectProtoRx.test(text2) === false && suspectConstructorRx.test(text2) === false) return obj;
  return filter(obj);
}
function filter(obj) {
  let next = [obj];
  while (next.length) {
    const nodes = next;
    next = [];
    for (const node of nodes) {
      if (Object.prototype.hasOwnProperty.call(node, "__proto__")) throw new SyntaxError("Object contains forbidden prototype property");
      if (Object.prototype.hasOwnProperty.call(node, "constructor") && node.constructor !== null && typeof node.constructor === "object" && Object.prototype.hasOwnProperty.call(node.constructor, "prototype")) throw new SyntaxError("Object contains forbidden prototype property");
      for (const key in node) {
        const value = node[key];
        if (value && typeof value === "object") next.push(value);
      }
    }
  }
  return obj;
}
function secureJsonParse(text2) {
  const { stackTraceLimit } = Error;
  try {
    Error.stackTraceLimit = 0;
  } catch {
    return _parse(text2);
  }
  try {
    return _parse(text2);
  } finally {
    Error.stackTraceLimit = stackTraceLimit;
  }
}
function addAdditionalPropertiesToJsonSchema(jsonSchema2) {
  if (jsonSchema2.type === "object" || Array.isArray(jsonSchema2.type) && jsonSchema2.type.includes("object")) {
    const { additionalProperties } = jsonSchema2;
    jsonSchema2.additionalProperties = additionalProperties != null && typeof additionalProperties !== "boolean" ? visit(additionalProperties) : false;
    const { properties } = jsonSchema2;
    if (properties != null) for (const key of Object.keys(properties)) properties[key] = visit(properties[key]);
  }
  if (jsonSchema2.items != null) jsonSchema2.items = Array.isArray(jsonSchema2.items) ? jsonSchema2.items.map(visit) : visit(jsonSchema2.items);
  if (jsonSchema2.anyOf != null) jsonSchema2.anyOf = jsonSchema2.anyOf.map(visit);
  if (jsonSchema2.allOf != null) jsonSchema2.allOf = jsonSchema2.allOf.map(visit);
  if (jsonSchema2.oneOf != null) jsonSchema2.oneOf = jsonSchema2.oneOf.map(visit);
  const { definitions } = jsonSchema2;
  if (definitions != null) for (const key of Object.keys(definitions)) definitions[key] = visit(definitions[key]);
  return jsonSchema2;
}
function visit(def) {
  if (typeof def === "boolean") return def;
  return addAdditionalPropertiesToJsonSchema(def);
}
var ignoreOverride = Symbol("Let zodToJsonSchema decide on which parser to use");
var defaultOptions = {
  name: void 0,
  $refStrategy: "root",
  basePath: ["#"],
  effectStrategy: "input",
  pipeStrategy: "all",
  dateStrategy: "format:date-time",
  mapStrategy: "entries",
  removeAdditionalStrategy: "passthrough",
  allowedAdditionalProperties: true,
  rejectedAdditionalProperties: false,
  definitionPath: "definitions",
  strictUnions: false,
  definitions: {},
  errorMessages: false,
  patternStrategy: "escape",
  applyRegexFlags: false,
  emailStrategy: "format:email",
  base64Strategy: "contentEncoding:base64",
  nameStrategy: "ref"
};
var getDefaultOptions = (options) => typeof options === "string" ? {
  ...defaultOptions,
  name: options
} : {
  ...defaultOptions,
  ...options
};
function parseAnyDef() {
  return {};
}
function parseArrayDef(def, refs) {
  var _a3, _b, _c;
  const res = { type: "array" };
  if (((_a3 = def.type) == null ? void 0 : _a3._def) && ((_c = (_b = def.type) == null ? void 0 : _b._def) == null ? void 0 : _c.typeName) !== "ZodAny") res.items = parseDef(def.type._def, {
    ...refs,
    currentPath: [...refs.currentPath, "items"]
  });
  if (def.minLength) res.minItems = def.minLength.value;
  if (def.maxLength) res.maxItems = def.maxLength.value;
  if (def.exactLength) {
    res.minItems = def.exactLength.value;
    res.maxItems = def.exactLength.value;
  }
  return res;
}
function parseBigintDef(def) {
  const res = {
    type: "integer",
    format: "int64"
  };
  if (!def.checks) return res;
  for (const check of def.checks) switch (check.kind) {
    case "min":
      if (check.inclusive) res.minimum = check.value;
      else res.exclusiveMinimum = check.value;
      break;
    case "max":
      if (check.inclusive) res.maximum = check.value;
      else res.exclusiveMaximum = check.value;
      break;
    case "multipleOf":
      res.multipleOf = check.value;
  }
  return res;
}
function parseBooleanDef() {
  return { type: "boolean" };
}
function parseBrandedDef(_def, refs) {
  return parseDef(_def.type._def, refs);
}
var parseCatchDef = (def, refs) => {
  return parseDef(def.innerType._def, refs);
};
function parseDateDef(def, refs, overrideDateStrategy) {
  const strategy = overrideDateStrategy ?? refs.dateStrategy;
  if (Array.isArray(strategy)) return { anyOf: strategy.map((item) => parseDateDef(def, refs, item)) };
  switch (strategy) {
    case "string":
    case "format:date-time":
      return {
        type: "string",
        format: "date-time"
      };
    case "format:date":
      return {
        type: "string",
        format: "date"
      };
    case "integer":
      return integerDateParser(def);
  }
}
var integerDateParser = (def) => {
  const res = {
    type: "integer",
    format: "unix-time"
  };
  for (const check of def.checks) switch (check.kind) {
    case "min":
      res.minimum = check.value;
      break;
    case "max":
      res.maximum = check.value;
  }
  return res;
};
function parseDefaultDef(_def, refs) {
  return {
    ...parseDef(_def.innerType._def, refs),
    default: _def.defaultValue()
  };
}
function parseEffectsDef(_def, refs) {
  return refs.effectStrategy === "input" ? parseDef(_def.schema._def, refs) : parseAnyDef();
}
function parseEnumDef(def) {
  return {
    type: "string",
    enum: Array.from(def.values)
  };
}
var isJsonSchema7AllOfType = (type) => {
  if ("type" in type && type.type === "string") return false;
  return "allOf" in type;
};
function parseIntersectionDef(def, refs) {
  const allOf = [parseDef(def.left._def, {
    ...refs,
    currentPath: [
      ...refs.currentPath,
      "allOf",
      "0"
    ]
  }), parseDef(def.right._def, {
    ...refs,
    currentPath: [
      ...refs.currentPath,
      "allOf",
      "1"
    ]
  })].filter((x) => !!x);
  const mergedAllOf = [];
  allOf.forEach((schema) => {
    if (isJsonSchema7AllOfType(schema)) mergedAllOf.push(...schema.allOf);
    else {
      let nestedSchema = schema;
      if ("additionalProperties" in schema && schema.additionalProperties === false) {
        const { additionalProperties: _additionalProperties, ...rest } = schema;
        nestedSchema = rest;
      }
      mergedAllOf.push(nestedSchema);
    }
  });
  return mergedAllOf.length ? { allOf: mergedAllOf } : void 0;
}
function parseLiteralDef(def) {
  const parsedType = typeof def.value;
  if (parsedType !== "bigint" && parsedType !== "number" && parsedType !== "boolean" && parsedType !== "string") return { type: Array.isArray(def.value) ? "array" : "object" };
  return {
    type: parsedType === "bigint" ? "integer" : parsedType,
    const: def.value
  };
}
var emojiRegex = void 0;
var zodPatterns = {
  /**
  * `c` was changed to `[cC]` to replicate /i flag
  */
  cuid: /^[cC][^\s-]{8,}$/,
  cuid2: /^[0-9a-z]+$/,
  ulid: /^[0-9A-HJKMNP-TV-Z]{26}$/,
  /**
  * `a-z` was added to replicate /i flag
  */
  email: /^(?!\.)(?!.*\.\.)([a-zA-Z0-9_'+\-.]*)[a-zA-Z0-9_+-]@([a-zA-Z0-9][a-zA-Z0-9-]*\.)+[a-zA-Z]{2,}$/,
  /**
  * Constructed a valid Unicode RegExp
  *
  * Lazily instantiate since this type of regex isn't supported
  * in all envs (e.g. React Native).
  *
  * See:
  * https://github.com/colinhacks/zod/issues/2433
  * Fix in Zod:
  * https://github.com/colinhacks/zod/commit/9340fd51e48576a75adc919bff65dbc4a5d4c99b
  */
  emoji: () => {
    if (emojiRegex === void 0) emojiRegex = RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u");
    return emojiRegex;
  },
  /**
  * Unused
  */
  uuid: /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/,
  /**
  * Unused
  */
  ipv4: /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  ipv4Cidr: /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
  /**
  * Unused
  */
  ipv6: /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
  ipv6Cidr: /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  base64: /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
  base64url: /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
  nanoid: /^[a-zA-Z0-9_-]{21}$/,
  jwt: /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/
};
function parseStringDef(def, refs) {
  const res = { type: "string" };
  if (def.checks) for (const check of def.checks) switch (check.kind) {
    case "min":
      res.minLength = typeof res.minLength === "number" ? Math.max(res.minLength, check.value) : check.value;
      break;
    case "max":
      res.maxLength = typeof res.maxLength === "number" ? Math.min(res.maxLength, check.value) : check.value;
      break;
    case "email":
      switch (refs.emailStrategy) {
        case "format:email":
          addFormat(res, "email", check.message, refs);
          break;
        case "format:idn-email":
          addFormat(res, "idn-email", check.message, refs);
          break;
        case "pattern:zod":
          addPattern(res, zodPatterns.email, check.message, refs);
      }
      break;
    case "url":
      addFormat(res, "uri", check.message, refs);
      break;
    case "uuid":
      addFormat(res, "uuid", check.message, refs);
      break;
    case "regex":
      addPattern(res, check.regex, check.message, refs);
      break;
    case "cuid":
      addPattern(res, zodPatterns.cuid, check.message, refs);
      break;
    case "cuid2":
      addPattern(res, zodPatterns.cuid2, check.message, refs);
      break;
    case "startsWith":
      addPattern(res, RegExp(`^${escapeLiteralCheckValue(check.value, refs)}`), check.message, refs);
      break;
    case "endsWith":
      addPattern(res, RegExp(`${escapeLiteralCheckValue(check.value, refs)}$`), check.message, refs);
      break;
    case "datetime":
      addFormat(res, "date-time", check.message, refs);
      break;
    case "date":
      addFormat(res, "date", check.message, refs);
      break;
    case "time":
      addFormat(res, "time", check.message, refs);
      break;
    case "duration":
      addFormat(res, "duration", check.message, refs);
      break;
    case "length":
      res.minLength = typeof res.minLength === "number" ? Math.max(res.minLength, check.value) : check.value;
      res.maxLength = typeof res.maxLength === "number" ? Math.min(res.maxLength, check.value) : check.value;
      break;
    case "includes":
      addPattern(res, RegExp(escapeLiteralCheckValue(check.value, refs)), check.message, refs);
      break;
    case "ip":
      if (check.version !== "v6") addFormat(res, "ipv4", check.message, refs);
      if (check.version !== "v4") addFormat(res, "ipv6", check.message, refs);
      break;
    case "base64url":
      addPattern(res, zodPatterns.base64url, check.message, refs);
      break;
    case "jwt":
      addPattern(res, zodPatterns.jwt, check.message, refs);
      break;
    case "cidr":
      if (check.version !== "v6") addPattern(res, zodPatterns.ipv4Cidr, check.message, refs);
      if (check.version !== "v4") addPattern(res, zodPatterns.ipv6Cidr, check.message, refs);
      break;
    case "emoji":
      addPattern(res, zodPatterns.emoji(), check.message, refs);
      break;
    case "ulid":
      addPattern(res, zodPatterns.ulid, check.message, refs);
      break;
    case "base64":
      switch (refs.base64Strategy) {
        case "format:binary":
          addFormat(res, "binary", check.message, refs);
          break;
        case "contentEncoding:base64":
          res.contentEncoding = "base64";
          break;
        case "pattern:zod":
          addPattern(res, zodPatterns.base64, check.message, refs);
      }
      break;
    case "nanoid":
      addPattern(res, zodPatterns.nanoid, check.message, refs);
  }
  return res;
}
function escapeLiteralCheckValue(literal2, refs) {
  return refs.patternStrategy === "escape" ? escapeNonAlphaNumeric(literal2) : literal2;
}
var ALPHA_NUMERIC = new Set("ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz0123456789");
function escapeNonAlphaNumeric(source) {
  let result = "";
  for (let i = 0; i < source.length; i++) {
    if (!ALPHA_NUMERIC.has(source[i])) result += "\\";
    result += source[i];
  }
  return result;
}
function addFormat(schema, value, message, refs) {
  var _a3;
  if (schema.format || ((_a3 = schema.anyOf) == null ? void 0 : _a3.some((x) => x.format))) {
    if (!schema.anyOf) schema.anyOf = [];
    if (schema.format) {
      schema.anyOf.push({ format: schema.format });
      delete schema.format;
    }
    schema.anyOf.push({
      format: value,
      ...message && refs.errorMessages && { errorMessage: { format: message } }
    });
  } else schema.format = value;
}
function addPattern(schema, regex, message, refs) {
  var _a3;
  if (schema.pattern || ((_a3 = schema.allOf) == null ? void 0 : _a3.some((x) => x.pattern))) {
    if (!schema.allOf) schema.allOf = [];
    if (schema.pattern) {
      schema.allOf.push({ pattern: schema.pattern });
      delete schema.pattern;
    }
    schema.allOf.push({
      pattern: stringifyRegExpWithFlags(regex, refs),
      ...message && refs.errorMessages && { errorMessage: { pattern: message } }
    });
  } else schema.pattern = stringifyRegExpWithFlags(regex, refs);
}
function stringifyRegExpWithFlags(regex, refs) {
  var _a3;
  if (!refs.applyRegexFlags || !regex.flags) return regex.source;
  const flags = {
    i: regex.flags.includes("i"),
    m: regex.flags.includes("m"),
    s: regex.flags.includes("s")
  };
  const source = flags.i ? regex.source.toLowerCase() : regex.source;
  let pattern = "";
  let isEscaped = false;
  let inCharGroup = false;
  let inCharRange = false;
  for (let i = 0; i < source.length; i++) {
    if (isEscaped) {
      pattern += source[i];
      isEscaped = false;
      continue;
    }
    if (flags.i) {
      if (inCharGroup) {
        if (source[i].match(/[a-z]/)) {
          if (inCharRange) {
            pattern += source[i];
            pattern += `${source[i - 2]}-${source[i]}`.toUpperCase();
            inCharRange = false;
          } else if (source[i + 1] === "-" && ((_a3 = source[i + 2]) == null ? void 0 : _a3.match(/[a-z]/))) {
            pattern += source[i];
            inCharRange = true;
          } else pattern += `${source[i]}${source[i].toUpperCase()}`;
          continue;
        }
      } else if (source[i].match(/[a-z]/)) {
        pattern += `[${source[i]}${source[i].toUpperCase()}]`;
        continue;
      }
    }
    if (flags.m) {
      if (source[i] === "^") {
        pattern += `(^|(?<=[\r
]))`;
        continue;
      } else if (source[i] === "$") {
        pattern += `($|(?=[\r
]))`;
        continue;
      }
    }
    if (flags.s && source[i] === ".") {
      pattern += inCharGroup ? `${source[i]}\r
` : `[${source[i]}\r
]`;
      continue;
    }
    pattern += source[i];
    if (source[i] === "\\") isEscaped = true;
    else if (inCharGroup && source[i] === "]") inCharGroup = false;
    else if (!inCharGroup && source[i] === "[") inCharGroup = true;
  }
  try {
    new RegExp(pattern);
  } catch {
    console.warn(`Could not convert regex pattern at ${refs.currentPath.join("/")} to a flag-independent form! Falling back to the flag-ignorant source`);
    return regex.source;
  }
  return pattern;
}
function parseRecordDef(def, refs) {
  var _a3, _b, _c, _d, _e;
  const schema = {
    type: "object",
    additionalProperties: parseDef(def.valueType._def, {
      ...refs,
      currentPath: [...refs.currentPath, "additionalProperties"]
    }) ?? refs.allowedAdditionalProperties
  };
  if (((_a3 = def.keyType) == null ? void 0 : _a3._def.typeName) === "ZodString" && ((_b = def.keyType._def.checks) == null ? void 0 : _b.length)) {
    const { type: _type, ...keyType } = parseStringDef(def.keyType._def, refs);
    return {
      ...schema,
      propertyNames: keyType
    };
  } else if (((_c = def.keyType) == null ? void 0 : _c._def.typeName) === "ZodEnum") return {
    ...schema,
    propertyNames: { enum: def.keyType._def.values }
  };
  else if (((_d = def.keyType) == null ? void 0 : _d._def.typeName) === "ZodBranded" && def.keyType._def.type._def.typeName === "ZodString" && ((_e = def.keyType._def.type._def.checks) == null ? void 0 : _e.length)) {
    const { type: _type, ...keyType } = parseBrandedDef(def.keyType._def, refs);
    return {
      ...schema,
      propertyNames: keyType
    };
  }
  return schema;
}
function parseMapDef(def, refs) {
  if (refs.mapStrategy === "record") return parseRecordDef(def, refs);
  return {
    type: "array",
    maxItems: 125,
    items: {
      type: "array",
      items: [parseDef(def.keyType._def, {
        ...refs,
        currentPath: [
          ...refs.currentPath,
          "items",
          "items",
          "0"
        ]
      }) || parseAnyDef(), parseDef(def.valueType._def, {
        ...refs,
        currentPath: [
          ...refs.currentPath,
          "items",
          "items",
          "1"
        ]
      }) || parseAnyDef()],
      minItems: 2,
      maxItems: 2
    }
  };
}
function parseNativeEnumDef(def) {
  const object2 = def.values;
  const actualValues = Object.keys(def.values).filter((key) => {
    return typeof object2[object2[key]] !== "number";
  }).map((key) => object2[key]);
  const parsedTypes = Array.from(new Set(actualValues.map((values) => typeof values)));
  return {
    type: parsedTypes.length === 1 ? parsedTypes[0] === "string" ? "string" : "number" : ["string", "number"],
    enum: actualValues
  };
}
function parseNeverDef() {
  return { not: parseAnyDef() };
}
function parseNullDef() {
  return { type: "null" };
}
var primitiveMappings = {
  ZodString: "string",
  ZodNumber: "number",
  ZodBigInt: "integer",
  ZodBoolean: "boolean",
  ZodNull: "null"
};
function parseUnionDef(def, refs) {
  const options = def.options instanceof Map ? Array.from(def.options.values()) : def.options;
  if (options.every((x) => x._def.typeName in primitiveMappings && (!x._def.checks || !x._def.checks.length))) {
    const types = options.reduce((types2, x) => {
      const type = primitiveMappings[x._def.typeName];
      return type && !types2.includes(type) ? [...types2, type] : types2;
    }, []);
    return { type: types.length > 1 ? types : types[0] };
  } else if (options.every((x) => x._def.typeName === "ZodLiteral" && !x.description)) {
    const types = options.reduce((acc, x) => {
      const type = typeof x._def.value;
      switch (type) {
        case "string":
        case "number":
        case "boolean":
          return [...acc, type];
        case "bigint":
          return [...acc, "integer"];
        case "object":
          if (x._def.value === null) return [...acc, "null"];
        default:
          return acc;
      }
    }, []);
    if (types.length === options.length) {
      const uniqueTypes = types.filter((x, i, a) => a.indexOf(x) === i);
      return {
        type: uniqueTypes.length > 1 ? uniqueTypes : uniqueTypes[0],
        enum: options.reduce((acc, x) => {
          return acc.includes(x._def.value) ? acc : [...acc, x._def.value];
        }, [])
      };
    }
  } else if (options.every((x) => x._def.typeName === "ZodEnum")) return {
    type: "string",
    enum: options.reduce((acc, x) => [...acc, ...x._def.values.filter((x2) => !acc.includes(x2))], [])
  };
  return asAnyOf(def, refs);
}
var asAnyOf = (def, refs) => {
  const anyOf = (def.options instanceof Map ? Array.from(def.options.values()) : def.options).map((x, i) => parseDef(x._def, {
    ...refs,
    currentPath: [
      ...refs.currentPath,
      "anyOf",
      `${i}`
    ]
  })).filter((x) => !!x && (!refs.strictUnions || typeof x === "object" && Object.keys(x).length > 0));
  return anyOf.length ? { anyOf } : void 0;
};
function parseNullableDef(def, refs) {
  if ([
    "ZodString",
    "ZodNumber",
    "ZodBigInt",
    "ZodBoolean",
    "ZodNull"
  ].includes(def.innerType._def.typeName) && (!def.innerType._def.checks || !def.innerType._def.checks.length)) return { type: [primitiveMappings[def.innerType._def.typeName], "null"] };
  const base = parseDef(def.innerType._def, {
    ...refs,
    currentPath: [
      ...refs.currentPath,
      "anyOf",
      "0"
    ]
  });
  return base && { anyOf: [base, { type: "null" }] };
}
function parseNumberDef(def) {
  const res = { type: "number" };
  if (!def.checks) return res;
  for (const check of def.checks) switch (check.kind) {
    case "int":
      res.type = "integer";
      break;
    case "min":
      if (check.inclusive) res.minimum = check.value;
      else res.exclusiveMinimum = check.value;
      break;
    case "max":
      if (check.inclusive) res.maximum = check.value;
      else res.exclusiveMaximum = check.value;
      break;
    case "multipleOf":
      res.multipleOf = check.value;
  }
  return res;
}
function parseObjectDef(def, refs) {
  const result = {
    type: "object",
    properties: {}
  };
  const required = [];
  const shape = def.shape();
  for (const propName in shape) {
    let propDef = shape[propName];
    if (propDef === void 0 || propDef._def === void 0) continue;
    const propOptional = safeIsOptional(propDef);
    const parsedDef = parseDef(propDef._def, {
      ...refs,
      currentPath: [
        ...refs.currentPath,
        "properties",
        propName
      ],
      propertyPath: [
        ...refs.currentPath,
        "properties",
        propName
      ]
    });
    if (parsedDef === void 0) continue;
    result.properties[propName] = parsedDef;
    if (!propOptional) required.push(propName);
  }
  if (required.length) result.required = required;
  const additionalProperties = decideAdditionalProperties(def, refs);
  if (additionalProperties !== void 0) result.additionalProperties = additionalProperties;
  return result;
}
function decideAdditionalProperties(def, refs) {
  if (def.catchall._def.typeName !== "ZodNever") return parseDef(def.catchall._def, {
    ...refs,
    currentPath: [...refs.currentPath, "additionalProperties"]
  });
  switch (def.unknownKeys) {
    case "passthrough":
      return refs.allowedAdditionalProperties;
    case "strict":
      return refs.rejectedAdditionalProperties;
    case "strip":
      return refs.removeAdditionalStrategy === "strict" ? refs.allowedAdditionalProperties : refs.rejectedAdditionalProperties;
  }
}
function safeIsOptional(schema) {
  try {
    return schema.isOptional();
  } catch {
    return true;
  }
}
var parseOptionalDef = (def, refs) => {
  var _a3;
  if (refs.currentPath.toString() === ((_a3 = refs.propertyPath) == null ? void 0 : _a3.toString())) return parseDef(def.innerType._def, refs);
  const innerSchema = parseDef(def.innerType._def, {
    ...refs,
    currentPath: [
      ...refs.currentPath,
      "anyOf",
      "1"
    ]
  });
  return innerSchema ? { anyOf: [{ not: parseAnyDef() }, innerSchema] } : parseAnyDef();
};
var parsePipelineDef = (def, refs) => {
  if (refs.pipeStrategy === "input") return parseDef(def.in._def, refs);
  else if (refs.pipeStrategy === "output") return parseDef(def.out._def, refs);
  const inputSchema = parseDef(def.in._def, {
    ...refs,
    currentPath: [
      ...refs.currentPath,
      "allOf",
      "0"
    ]
  });
  return { allOf: [inputSchema, parseDef(def.out._def, {
    ...refs,
    currentPath: [
      ...refs.currentPath,
      "allOf",
      inputSchema ? "1" : "0"
    ]
  })].filter((schema) => schema !== void 0) };
};
function parsePromiseDef(def, refs) {
  return parseDef(def.type._def, refs);
}
function parseSetDef(def, refs) {
  const schema = {
    type: "array",
    uniqueItems: true,
    items: parseDef(def.valueType._def, {
      ...refs,
      currentPath: [...refs.currentPath, "items"]
    })
  };
  if (def.minSize) schema.minItems = def.minSize.value;
  if (def.maxSize) schema.maxItems = def.maxSize.value;
  return schema;
}
function parseTupleDef(def, refs) {
  if (def.rest) return {
    type: "array",
    minItems: def.items.length,
    items: def.items.map((x, i) => parseDef(x._def, {
      ...refs,
      currentPath: [
        ...refs.currentPath,
        "items",
        `${i}`
      ]
    })).reduce((acc, x) => x === void 0 ? acc : [...acc, x], []),
    additionalItems: parseDef(def.rest._def, {
      ...refs,
      currentPath: [...refs.currentPath, "additionalItems"]
    })
  };
  else return {
    type: "array",
    minItems: def.items.length,
    maxItems: def.items.length,
    items: def.items.map((x, i) => parseDef(x._def, {
      ...refs,
      currentPath: [
        ...refs.currentPath,
        "items",
        `${i}`
      ]
    })).reduce((acc, x) => x === void 0 ? acc : [...acc, x], [])
  };
}
function parseUndefinedDef() {
  return { not: parseAnyDef() };
}
function parseUnknownDef() {
  return parseAnyDef();
}
var parseReadonlyDef = (def, refs) => {
  return parseDef(def.innerType._def, refs);
};
var selectParser = (def, typeName, refs) => {
  switch (typeName) {
    case "ZodString":
      return parseStringDef(def, refs);
    case "ZodNumber":
      return parseNumberDef(def);
    case "ZodObject":
      return parseObjectDef(def, refs);
    case "ZodBigInt":
      return parseBigintDef(def);
    case "ZodBoolean":
      return parseBooleanDef();
    case "ZodDate":
      return parseDateDef(def, refs);
    case "ZodUndefined":
      return parseUndefinedDef();
    case "ZodNull":
      return parseNullDef();
    case "ZodArray":
      return parseArrayDef(def, refs);
    case "ZodUnion":
    case "ZodDiscriminatedUnion":
      return parseUnionDef(def, refs);
    case "ZodIntersection":
      return parseIntersectionDef(def, refs);
    case "ZodTuple":
      return parseTupleDef(def, refs);
    case "ZodRecord":
      return parseRecordDef(def, refs);
    case "ZodLiteral":
      return parseLiteralDef(def);
    case "ZodEnum":
      return parseEnumDef(def);
    case "ZodNativeEnum":
      return parseNativeEnumDef(def);
    case "ZodNullable":
      return parseNullableDef(def, refs);
    case "ZodOptional":
      return parseOptionalDef(def, refs);
    case "ZodMap":
      return parseMapDef(def, refs);
    case "ZodSet":
      return parseSetDef(def, refs);
    case "ZodLazy":
      return () => def.getter()._def;
    case "ZodPromise":
      return parsePromiseDef(def, refs);
    case "ZodNaN":
    case "ZodNever":
      return parseNeverDef();
    case "ZodEffects":
      return parseEffectsDef(def, refs);
    case "ZodAny":
      return parseAnyDef();
    case "ZodUnknown":
      return parseUnknownDef();
    case "ZodDefault":
      return parseDefaultDef(def, refs);
    case "ZodBranded":
      return parseBrandedDef(def, refs);
    case "ZodReadonly":
      return parseReadonlyDef(def, refs);
    case "ZodCatch":
      return parseCatchDef(def, refs);
    case "ZodPipeline":
      return parsePipelineDef(def, refs);
    case "ZodFunction":
    case "ZodVoid":
    case "ZodSymbol":
      return;
    default:
      return /* @__PURE__ */ ((_) => void 0)(typeName);
  }
};
var getRelativePath = (pathA, pathB) => {
  let i = 0;
  for (; i < pathA.length && i < pathB.length; i++) if (pathA[i] !== pathB[i]) break;
  return [(pathA.length - i).toString(), ...pathB.slice(i)].join("/");
};
function parseDef(def, refs, forceResolution = false) {
  var _a3;
  const seenItem = refs.seen.get(def);
  if (refs.override) {
    const overrideResult = (_a3 = refs.override) == null ? void 0 : _a3.call(refs, def, refs, seenItem, forceResolution);
    if (overrideResult !== ignoreOverride) return overrideResult;
  }
  if (seenItem && !forceResolution) {
    const seenSchema = get$ref(seenItem, refs);
    if (seenSchema !== void 0) return seenSchema;
  }
  const newItem = {
    def,
    path: refs.currentPath,
    jsonSchema: void 0
  };
  refs.seen.set(def, newItem);
  const jsonSchemaOrGetter = selectParser(def, def.typeName, refs);
  const jsonSchema2 = typeof jsonSchemaOrGetter === "function" ? parseDef(jsonSchemaOrGetter(), refs) : jsonSchemaOrGetter;
  if (jsonSchema2) addMeta(def, refs, jsonSchema2);
  if (refs.postProcess) {
    const postProcessResult = refs.postProcess(jsonSchema2, def, refs);
    newItem.jsonSchema = jsonSchema2;
    return postProcessResult;
  }
  newItem.jsonSchema = jsonSchema2;
  return jsonSchema2;
}
var get$ref = (item, refs) => {
  switch (refs.$refStrategy) {
    case "root":
      return { $ref: item.path.join("/") };
    case "relative":
      return { $ref: getRelativePath(refs.currentPath, item.path) };
    case "none":
    case "seen":
      if (item.path.length < refs.currentPath.length && item.path.every((value, index) => refs.currentPath[index] === value)) {
        console.warn(`Recursive reference detected at ${refs.currentPath.join("/")}! Defaulting to any`);
        return parseAnyDef();
      }
      return refs.$refStrategy === "seen" ? parseAnyDef() : void 0;
  }
};
var addMeta = (def, refs, jsonSchema2) => {
  if (def.description) jsonSchema2.description = def.description;
  return jsonSchema2;
};
var getRefs = (options) => {
  const _options = getDefaultOptions(options);
  const currentPath = _options.name !== void 0 ? [
    ..._options.basePath,
    _options.definitionPath,
    _options.name
  ] : _options.basePath;
  return {
    ..._options,
    currentPath,
    propertyPath: void 0,
    seen: new Map(Object.entries(_options.definitions).map(([name5, def]) => [def._def, {
      def: def._def,
      path: [
        ..._options.basePath,
        _options.definitionPath,
        name5
      ],
      jsonSchema: void 0
    }]))
  };
};
var zod3ToJsonSchema = (schema, options) => {
  const refs = getRefs(options);
  let definitions = typeof options === "object" && options.definitions ? Object.entries(options.definitions).reduce((acc, [name6, schema2]) => ({
    ...acc,
    [name6]: parseDef(schema2._def, {
      ...refs,
      currentPath: [
        ...refs.basePath,
        refs.definitionPath,
        name6
      ]
    }, true) ?? parseAnyDef()
  }), {}) : void 0;
  const name5 = typeof options === "string" ? options : (options == null ? void 0 : options.nameStrategy) === "title" ? void 0 : options == null ? void 0 : options.name;
  const main = parseDef(schema._def, name5 === void 0 ? refs : {
    ...refs,
    currentPath: [
      ...refs.basePath,
      refs.definitionPath,
      name5
    ]
  }, false) ?? parseAnyDef();
  const title = typeof options === "object" && options.name !== void 0 && options.nameStrategy === "title" ? options.name : void 0;
  if (title !== void 0) main.title = title;
  const combined = name5 === void 0 ? definitions ? {
    ...main,
    [refs.definitionPath]: definitions
  } : main : {
    $ref: [
      ...refs.$refStrategy === "relative" ? [] : refs.basePath,
      refs.definitionPath,
      name5
    ].join("/"),
    [refs.definitionPath]: {
      ...definitions,
      [name5]: main
    }
  };
  combined.$schema = "http://json-schema.org/draft-07/schema#";
  return combined;
};
var schemaSymbol = Symbol.for("vercel.ai.schema");
function lazySchema(createSchema) {
  let schema;
  return () => {
    if (schema == null) schema = createSchema();
    return schema;
  };
}
function jsonSchema(jsonSchema2, { validate } = {}) {
  return {
    [schemaSymbol]: true,
    _type: void 0,
    get jsonSchema() {
      if (typeof jsonSchema2 === "function") jsonSchema2 = jsonSchema2();
      return jsonSchema2;
    },
    validate
  };
}
function isSchema(value) {
  return typeof value === "object" && value !== null && schemaSymbol in value && value[schemaSymbol] === true && "jsonSchema" in value && "validate" in value;
}
function asSchema(schema) {
  return schema == null ? jsonSchema({
    type: "object",
    properties: {},
    additionalProperties: false
  }) : isSchema(schema) ? schema : "~standard" in schema ? schema["~standard"].vendor === "zod" ? zodSchema(schema) : standardSchema(schema) : schema();
}
function standardSchema(standardSchema2) {
  return jsonSchema(() => {
    if (!hasStandardJsonSchema(standardSchema2)) throw new Error(`Standard schema vendor '${standardSchema2["~standard"].vendor}' does not support JSON Schema conversion.`);
    return addAdditionalPropertiesToJsonSchema(standardSchema2["~standard"].jsonSchema.input({ target: "draft-07" }));
  }, { validate: async (value) => {
    const result = await standardSchema2["~standard"].validate(value);
    return "value" in result ? {
      success: true,
      value: result.value
    } : {
      success: false,
      error: new TypeValidationError({
        value,
        cause: result.issues
      })
    };
  } });
}
function hasStandardJsonSchema(schema) {
  return schema["~standard"].jsonSchema != null;
}
function zod3Schema(zodSchema2, options) {
  const useReferences = (options == null ? void 0 : options.useReferences) ?? false;
  return jsonSchema(() => zod3ToJsonSchema(zodSchema2, { $refStrategy: useReferences ? "root" : "none" }), { validate: async (value) => {
    const result = await zodSchema2.safeParseAsync(value);
    return result.success ? {
      success: true,
      value: result.data
    } : {
      success: false,
      error: result.error
    };
  } });
}
function zod4Schema(zodSchema2, options) {
  const useReferences = (options == null ? void 0 : options.useReferences) ?? false;
  return jsonSchema(() => addAdditionalPropertiesToJsonSchema(toJSONSchema(zodSchema2, {
    target: "draft-7",
    io: "input",
    reused: useReferences ? "ref" : "inline"
  })), { validate: async (value) => {
    const result = await safeParseAsync(zodSchema2, value);
    return result.success ? {
      success: true,
      value: result.data
    } : {
      success: false,
      error: result.error
    };
  } });
}
function isZod4Schema(zodSchema2) {
  return "_zod" in zodSchema2;
}
function zodSchema(zodSchema2, options) {
  if (isZod4Schema(zodSchema2)) return zod4Schema(zodSchema2, options);
  else return zod3Schema(zodSchema2, options);
}
async function validateTypes({ value, schema, context }) {
  const result = await safeValidateTypes({
    value,
    schema,
    context
  });
  if (!result.success) throw TypeValidationError.wrap({
    value,
    cause: result.error,
    context
  });
  return result.value;
}
async function safeValidateTypes({ value, schema, context }) {
  const actualSchema = asSchema(schema);
  try {
    if (actualSchema.validate == null) return {
      success: true,
      value,
      rawValue: value
    };
    const result = await actualSchema.validate(value);
    if (result.success) return {
      success: true,
      value: result.value,
      rawValue: value
    };
    return {
      success: false,
      error: TypeValidationError.wrap({
        value,
        cause: result.error,
        context
      }),
      rawValue: value
    };
  } catch (error) {
    return {
      success: false,
      error: TypeValidationError.wrap({
        value,
        cause: error,
        context
      }),
      rawValue: value
    };
  }
}
async function parseJSON({ text: text2, schema }) {
  try {
    const value = secureJsonParse(text2);
    if (schema == null) return value;
    return await validateTypes({
      value,
      schema
    });
  } catch (error) {
    if (JSONParseError.isInstance(error) || TypeValidationError.isInstance(error)) throw error;
    throw new JSONParseError({
      text: text2,
      cause: error
    });
  }
}
async function safeParseJSON({ text: text2, schema }) {
  try {
    const value = secureJsonParse(text2);
    if (schema == null) return {
      success: true,
      value,
      rawValue: value
    };
    return await safeValidateTypes({
      value,
      schema
    });
  } catch (error) {
    return {
      success: false,
      error: JSONParseError.isInstance(error) ? error : new JSONParseError({
        text: text2,
        cause: error
      }),
      rawValue: void 0
    };
  }
}
function parseJsonEventStream({ stream, schema }) {
  return stream.pipeThrough(new TextDecoderStream()).pipeThrough(new EventSourceParserStream()).pipeThrough(new TransformStream({ async transform({ data }, controller) {
    if (data === "[DONE]") return;
    controller.enqueue(await safeParseJSON({
      text: data,
      schema
    }));
  } }));
}
async function parseProviderOptions({ provider, providerOptions, schema }) {
  if ((providerOptions == null ? void 0 : providerOptions[provider]) == null) return;
  const parsedProviderOptions = await safeValidateTypes({
    value: providerOptions[provider],
    schema
  });
  if (!parsedProviderOptions.success) throw new InvalidArgumentError({
    argument: "providerOptions",
    message: `invalid ${provider} provider options`,
    cause: parsedProviderOptions.error
  });
  return parsedProviderOptions.value;
}
var getOriginalFetch = () => globalThis.fetch;
var postJsonToApi = async ({ url, headers, body, failedResponseHandler, successfulResponseHandler, abortSignal, fetch: fetch2 }) => await postToApi({
  url,
  headers: {
    "Content-Type": "application/json",
    ...headers
  },
  body: {
    content: JSON.stringify(body),
    values: body
  },
  failedResponseHandler,
  successfulResponseHandler,
  abortSignal,
  fetch: fetch2
});
var postToApi = async ({ url, headers = {}, body, successfulResponseHandler, failedResponseHandler, abortSignal, fetch: fetch2 = getOriginalFetch() }) => {
  try {
    const response = await fetch2(url, {
      method: "POST",
      headers: withUserAgentSuffix(headers, `ai-sdk-provider-utils/${VERSION}`, getRuntimeEnvironmentUserAgent()),
      body: body.content,
      signal: abortSignal
    });
    const responseHeaders = extractResponseHeaders(response);
    if (!response.ok) {
      let errorInformation;
      try {
        errorInformation = await failedResponseHandler({
          response,
          url,
          requestBodyValues: body.values
        });
      } catch (error) {
        if (isAbortError(error) || APICallError.isInstance(error)) throw error;
        throw new APICallError({
          message: "Failed to process error response",
          cause: error,
          statusCode: response.status,
          url,
          responseHeaders,
          requestBodyValues: body.values
        });
      }
      throw errorInformation.value;
    }
    try {
      return await successfulResponseHandler({
        response,
        url,
        requestBodyValues: body.values
      });
    } catch (error) {
      if (error instanceof Error) {
        if (isAbortError(error) || APICallError.isInstance(error)) throw error;
      }
      throw new APICallError({
        message: "Failed to process successful response",
        cause: error,
        statusCode: response.status,
        url,
        responseHeaders,
        requestBodyValues: body.values
      });
    }
  } catch (error) {
    throw handleFetchError({
      error,
      url,
      requestBodyValues: body.values
    });
  }
};
function tool(tool2) {
  return tool2;
}
function createProviderExecutedToolFactory({ id, inputSchema, outputSchema: outputSchema2, supportsDeferredResults }) {
  return ({ onInputStart, onInputDelta, onInputAvailable, ...args }) => tool({
    type: "provider",
    isProviderExecuted: true,
    id,
    args,
    inputSchema,
    outputSchema: outputSchema2,
    onInputStart,
    onInputDelta,
    onInputAvailable,
    supportsDeferredResults
  });
}
async function resolve(value) {
  if (typeof value === "function") value = value();
  return value;
}
var textDecoder = new TextDecoder();
function wrapResponseBodyStream({ stream, url, requestBodyValues, statusCode, responseHeaders }) {
  const reader = stream.getReader();
  let readerReleased = false;
  const releaseReader = () => {
    if (!readerReleased) {
      reader.releaseLock();
      readerReleased = true;
    }
  };
  return new ReadableStream({
    async pull(controller) {
      try {
        const { done, value } = await reader.read();
        if (done) {
          releaseReader();
          controller.close();
        } else controller.enqueue(value);
      } catch (error) {
        releaseReader();
        if (isAbortError(error)) {
          controller.error(error);
          return;
        }
        controller.error(handleFetchError({
          error: new APICallError({
            message: "Failed to process successful response",
            cause: error,
            statusCode,
            url,
            responseHeaders,
            requestBodyValues
          }),
          url,
          requestBodyValues
        }));
      }
    },
    async cancel(reason) {
      try {
        await reader.cancel(reason);
      } finally {
        releaseReader();
      }
    }
  });
}
async function readResponseBodyAsText({ response, url }) {
  return textDecoder.decode(await readResponseWithSizeLimit({
    response,
    url
  }));
}
var createJsonErrorResponseHandler = ({ errorSchema, errorToMessage, isRetryable }) => async ({ response, url, requestBodyValues }) => {
  const responseBody = await readResponseBodyAsText({
    response,
    url
  });
  const responseHeaders = extractResponseHeaders(response);
  if (responseBody.trim() === "") return {
    responseHeaders,
    value: new APICallError({
      message: response.statusText,
      url,
      requestBodyValues,
      statusCode: response.status,
      responseHeaders,
      responseBody,
      isRetryable: isRetryable == null ? void 0 : isRetryable(response)
    })
  };
  try {
    const parsedError = await parseJSON({
      text: responseBody,
      schema: errorSchema
    });
    return {
      responseHeaders,
      value: new APICallError({
        message: errorToMessage(parsedError),
        url,
        requestBodyValues,
        statusCode: response.status,
        responseHeaders,
        responseBody,
        data: parsedError,
        isRetryable: isRetryable == null ? void 0 : isRetryable(response, parsedError)
      })
    };
  } catch {
    return {
      responseHeaders,
      value: new APICallError({
        message: response.statusText,
        url,
        requestBodyValues,
        statusCode: response.status,
        responseHeaders,
        responseBody,
        isRetryable: isRetryable == null ? void 0 : isRetryable(response)
      })
    };
  }
};
var createEventSourceResponseHandler = (chunkSchema) => async ({ response, url, requestBodyValues }) => {
  const responseHeaders = extractResponseHeaders(response);
  if (response.body == null) throw new EmptyResponseBodyError({});
  return {
    responseHeaders,
    value: parseJsonEventStream({
      stream: wrapResponseBodyStream({
        stream: response.body,
        url,
        requestBodyValues,
        statusCode: response.status,
        responseHeaders
      }),
      schema: chunkSchema
    })
  };
};
var createJsonResponseHandler = (responseSchema) => async ({ response, url, requestBodyValues }) => {
  const responseBody = await readResponseBodyAsText({
    response,
    url
  });
  const parsedResult = await safeParseJSON({
    text: responseBody,
    schema: responseSchema
  });
  const responseHeaders = extractResponseHeaders(response);
  if (!parsedResult.success) throw new APICallError({
    message: "Invalid JSON response",
    cause: parsedResult.error,
    statusCode: response.status,
    responseHeaders,
    responseBody,
    url,
    requestBodyValues
  });
  return {
    responseHeaders,
    value: parsedResult.value,
    rawValue: parsedResult.rawValue
  };
};
var createJsonLinesResponseHandler = (responseSchema) => async ({ response }) => {
  const responseHeaders = extractResponseHeaders(response);
  if (response.body == null) throw new EmptyResponseBodyError({});
  return {
    responseHeaders,
    value: parseJsonLines({
      stream: response.body,
      schema: responseSchema
    })
  };
};
async function* parseJsonLines({ stream, schema }) {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let finished = false;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        finished = true;
        buffer += decoder.decode();
        break;
      }
      buffer += decoder.decode(value, { stream: true });
      let lineEnd = buffer.indexOf("\n");
      while (lineEnd !== -1) {
        const line = buffer.slice(0, lineEnd).replace(/\r$/, "");
        buffer = buffer.slice(lineEnd + 1);
        if (line.trim().length > 0) yield await parseJSON({
          text: line,
          schema
        });
        lineEnd = buffer.indexOf("\n");
      }
    }
    const finalLine = buffer.replace(/\r$/, "");
    if (finalLine.trim().length > 0) yield await parseJSON({
      text: finalLine,
      schema
    });
  } finally {
    if (!finished) await reader.cancel().catch(() => {
    });
    reader.releaseLock();
  }
}
function isJSONSerializable(value) {
  if (value === null || value === void 0) return true;
  const type = typeof value;
  if (type === "string" || type === "number" || type === "boolean") return true;
  if (type === "function" || type === "symbol" || type === "bigint") return false;
  if (Array.isArray(value)) return value.every(isJSONSerializable);
  if (Object.getPrototypeOf(value) === Object.prototype) return Object.values(value).every(isJSONSerializable);
  return false;
}
var name2 = "AI_SerializationError";
var marker2 = `vercel.ai.error.${name2}`;
var symbol2 = Symbol.for(marker2);
var SerializationError = class extends AISDKError {
  constructor({ message = "Failed to serialize value.", cause } = {}) {
    super({
      name: name2,
      message,
      cause
    });
    this[symbol2] = true;
  }
  static isInstance(error) {
    return AISDKError.hasMarker(error, marker2);
  }
};
function serializeModelOptions(options) {
  const serializableConfig = {};
  for (const [key, value] of Object.entries(options.config)) if (key === "headers") {
    const resolvedHeaders = resolveSync(value);
    if (isJSONSerializable(resolvedHeaders)) serializableConfig[key] = resolvedHeaders;
  } else if (isJSONSerializable(value)) serializableConfig[key] = value;
  return {
    modelId: options.modelId,
    config: serializableConfig
  };
}
function resolveSync(value) {
  let next = value;
  if (typeof value === "function") next = value();
  if (next instanceof Promise) throw new SerializationError({ message: "Cannot serialize asynchronous model options." });
  return next;
}
var TRANSCRIPTION_STREAM_START_FRAME_TYPE = "transcription-stream.start";
var TRANSCRIPTION_STREAM_AUDIO_DONE_FRAME_TYPE = "transcription-stream.audio-done";
function parseTranscriptionStreamPart(text2) {
  let value;
  try {
    value = secureJsonParse(text2);
  } catch {
    return;
  }
  if (value == null || typeof value !== "object" || Array.isArray(value)) return;
  const part = value;
  switch (part.type) {
    case "stream-start":
      return Array.isArray(part.warnings) && part.warnings.every(isWarning) ? part : void 0;
    case "transcript-delta":
      return isString(part.delta) && isOptional(part.id, isString) && isOptional(part.providerMetadata, isRecord) ? part : void 0;
    case "transcript-partial":
      return isString(part.text) && isOptional(part.id, isString) && isOptional(part.startSecond, isNumber) && isOptional(part.durationInSeconds, isNumber) && isOptional(part.channelIndex, isNumber) && isOptional(part.providerMetadata, isRecord) ? part : void 0;
    case "transcript-final":
      return isString(part.text) && isOptional(part.id, isString) && isOptional(part.startSecond, isNumber) && isOptional(part.endSecond, isNumber) && isOptional(part.channelIndex, isNumber) && isOptional(part.providerMetadata, isRecord) ? part : void 0;
    case "finish":
      return isString(part.text) && Array.isArray(part.segments) && part.segments.every(isSegment) && isOptional(part.language, isString) && isOptional(part.durationInSeconds, isNumber) && isOptional(part.usage, isRecord) && isOptional(part.providerMetadata, isRecord) ? part : void 0;
    case "response-metadata": {
      if (!(isOptional(part.modelId, isString) && isOptional(part.headers, isRecord))) return;
      const timestamp = part.timestamp;
      if (timestamp == null) return {
        ...part,
        timestamp: void 0
      };
      if (typeof timestamp !== "string") return;
      const revived = new Date(timestamp);
      return Number.isNaN(revived.getTime()) ? void 0 : {
        ...part,
        timestamp: revived
      };
    }
    case "raw":
      return "rawValue" in part ? part : void 0;
    case "error":
      return "error" in part ? part : void 0;
    default:
      return;
  }
}
function isString(value) {
  return typeof value === "string";
}
function isNumber(value) {
  return typeof value === "number";
}
function isOptional(value, check) {
  return value === void 0 || check(value);
}
function isWarning(value) {
  return isRecord(value) && isString(value.type);
}
function isSegment(value) {
  return isRecord(value) && isString(value.text) && isNumber(value.startSecond) && isNumber(value.endSecond);
}
function withoutTrailingSlash(url) {
  return url == null ? void 0 : url.replace(/\/$/, "");
}

// node_modules/.pnpm/@ai-sdk+gateway@4.0.104_zod@4.6.7/node_modules/@ai-sdk/gateway/dist/index.js
var import_oidc = __toESM(require_index_browser());
var GATEWAY_REALTIME_SUBPROTOCOL = "ai-gateway-realtime.v1";
var GATEWAY_TRANSCRIPTION_SUBPROTOCOL = "ai-gateway-transcription.v1";
var GATEWAY_AUTH_SUBPROTOCOL_PREFIX = "ai-gateway-auth.";
var GATEWAY_TEAM_SUBPROTOCOL_PREFIX = "ai-gateway-team.";
function getGatewayRealtimeProtocols(token, options) {
  return buildGatewayProtocols(GATEWAY_REALTIME_SUBPROTOCOL, token, options);
}
function getGatewayTranscriptionProtocols(token, options) {
  return buildGatewayProtocols(GATEWAY_TRANSCRIPTION_SUBPROTOCOL, token, options);
}
function buildGatewayProtocols(marker5, token, options) {
  const protocols = [marker5, `${GATEWAY_AUTH_SUBPROTOCOL_PREFIX}${token}`];
  if (options == null ? void 0 : options.teamIdOrSlug) protocols.push(`${GATEWAY_TEAM_SUBPROTOCOL_PREFIX}${encodeSubprotocolValue(options.teamIdOrSlug)}`);
  return protocols;
}
function encodeSubprotocolValue(value) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/u, "");
}
var z = {
  any,
  array,
  boolean,
  discriminatedUnion,
  enum: _enum,
  literal,
  json,
  number,
  object,
  record,
  string,
  union,
  unknown
};
var symbol$102 = Symbol.for("vercel.ai.gateway.error");
var GatewayError = class GatewayError2 extends Error {
  constructor({ message, statusCode = 500, cause, generationId, isRetryable = statusCode != null && (statusCode === 408 || statusCode === 409 || statusCode === 429 || statusCode >= 500) }) {
    super(generationId ? `${message} [${generationId}]` : message);
    this[symbol$102] = true;
    this.statusCode = statusCode;
    this.cause = cause;
    this.generationId = generationId;
    this.isRetryable = isRetryable;
  }
  /**
  * Checks if the given error is a Gateway Error.
  * @param {unknown} error - The error to check.
  * @returns {boolean} True if the error is a Gateway Error, false otherwise.
  */
  static isInstance(error) {
    return GatewayError2.hasMarker(error);
  }
  static hasMarker(error) {
    return typeof error === "object" && error !== null && symbol$102 in error && error[symbol$102] === true;
  }
};
var name$92 = "GatewayAuthenticationError";
var marker$92 = `vercel.ai.gateway.error.${name$92}`;
var symbol$92 = Symbol.for(marker$92);
var GatewayAuthenticationError = class GatewayAuthenticationError2 extends GatewayError {
  constructor({ message = "Authentication failed", statusCode = 401, cause, generationId } = {}) {
    super({
      message,
      statusCode,
      cause,
      generationId
    });
    this[symbol$92] = true;
    this.name = name$92;
    this.type = "authentication_error";
  }
  static isInstance(error) {
    return GatewayError.hasMarker(error) && symbol$92 in error;
  }
  /**
  * Creates a contextual error message when authentication fails
  */
  static createContextualError({ apiKeyProvided, oidcTokenProvided, statusCode = 401, cause, generationId }) {
    let contextualMessage;
    if (apiKeyProvided) contextualMessage = `AI Gateway authentication failed: Invalid API key or token.

Create a new API key: https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai%2Fapi-keys

Provide an API key or Vercel access token via 'apiKey' option or 'AI_GATEWAY_API_KEY' environment variable.`;
    else if (oidcTokenProvided) contextualMessage = `AI Gateway authentication failed: Invalid OIDC token.

Run 'npx vercel link' to link your project, then 'vc env pull' to fetch the token.

Alternatively, use an API key: https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai%2Fapi-keys
or pass a Vercel access token via the 'apiKey' option.`;
    else contextualMessage = `AI Gateway authentication failed: No authentication provided.

Option 1 - API key:
Create an API key: https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai%2Fapi-keys
Provide via 'apiKey' option or 'AI_GATEWAY_API_KEY' environment variable.

Option 2 - Vercel access token:
Pass a Vercel personal access token or Vercel app access token via the 'apiKey' option.

Option 3 - OIDC token:
Run 'npx vercel link' to link your project, then 'vc env pull' to fetch the token.`;
    return new GatewayAuthenticationError2({
      message: contextualMessage,
      statusCode,
      cause,
      generationId
    });
  }
};
var name$82 = "GatewayInvalidRequestError";
var marker$82 = `vercel.ai.gateway.error.${name$82}`;
var symbol$82 = Symbol.for(marker$82);
var GatewayInvalidRequestError = class extends GatewayError {
  constructor({ message = "Invalid request", statusCode = 400, cause, generationId } = {}) {
    super({
      message,
      statusCode,
      cause,
      generationId
    });
    this[symbol$82] = true;
    this.name = name$82;
    this.type = "invalid_request_error";
  }
  static isInstance(error) {
    return GatewayError.hasMarker(error) && symbol$82 in error;
  }
};
var name$72 = "GatewayRateLimitError";
var marker$72 = `vercel.ai.gateway.error.${name$72}`;
var symbol$72 = Symbol.for(marker$72);
var GatewayRateLimitError = class extends GatewayError {
  constructor({ message = "Rate limit exceeded", statusCode = 429, cause, generationId } = {}) {
    super({
      message,
      statusCode,
      cause,
      generationId
    });
    this[symbol$72] = true;
    this.name = name$72;
    this.type = "rate_limit_exceeded";
  }
  static isInstance(error) {
    return GatewayError.hasMarker(error) && symbol$72 in error;
  }
};
var name$62 = "GatewayModelNotFoundError";
var marker$62 = `vercel.ai.gateway.error.${name$62}`;
var symbol$62 = Symbol.for(marker$62);
var modelNotFoundParamSchema = lazySchema(() => zodSchema(z.object({ modelId: z.string() })));
var GatewayModelNotFoundError = class extends GatewayError {
  constructor({ message = "Model not found", statusCode = 404, modelId, cause, generationId } = {}) {
    super({
      message,
      statusCode,
      cause,
      generationId
    });
    this[symbol$62] = true;
    this.name = name$62;
    this.type = "model_not_found";
    this.modelId = modelId;
  }
  static isInstance(error) {
    return GatewayError.hasMarker(error) && symbol$62 in error;
  }
};
var name$52 = "GatewayNotFoundError";
var marker$52 = `vercel.ai.gateway.error.${name$52}`;
var symbol$52 = Symbol.for(marker$52);
var GatewayNotFoundError = class extends GatewayError {
  constructor({ message = "Resource not found", statusCode = 404, cause, generationId } = {}) {
    super({
      message,
      statusCode,
      cause,
      generationId
    });
    this[symbol$52] = true;
    this.name = name$52;
    this.type = "not_found";
  }
  static isInstance(error) {
    return GatewayError.hasMarker(error) && symbol$52 in error;
  }
};
var name$42 = "GatewayInternalServerError";
var marker$42 = `vercel.ai.gateway.error.${name$42}`;
var symbol$42 = Symbol.for(marker$42);
var GatewayInternalServerError = class extends GatewayError {
  constructor({ message = "Internal server error", statusCode = 500, cause, generationId } = {}) {
    super({
      message,
      statusCode,
      cause,
      generationId
    });
    this[symbol$42] = true;
    this.name = name$42;
    this.type = "internal_server_error";
  }
  static isInstance(error) {
    return GatewayError.hasMarker(error) && symbol$42 in error;
  }
};
var name$32 = "GatewayFailedDependencyError";
var marker$32 = `vercel.ai.gateway.error.${name$32}`;
var symbol$32 = Symbol.for(marker$32);
var GatewayFailedDependencyError = class extends GatewayError {
  constructor({ message = "Failed dependency", statusCode = 424, cause, generationId } = {}) {
    super({
      message,
      statusCode,
      cause,
      generationId
    });
    this[symbol$32] = true;
    this.name = name$32;
    this.type = "failed_dependency";
  }
  static isInstance(error) {
    return GatewayError.hasMarker(error) && symbol$32 in error;
  }
};
var name$22 = "GatewayForbiddenError";
var marker$23 = `vercel.ai.gateway.error.${name$22}`;
var symbol$22 = Symbol.for(marker$23);
var forbiddenParamSchema = lazySchema(() => zodSchema(z.object({ ruleId: z.string() })));
var GatewayForbiddenError = class extends GatewayError {
  constructor({ message = "Forbidden", statusCode = 403, cause, generationId, ruleId } = {}) {
    super({
      message,
      statusCode,
      cause,
      generationId
    });
    this[symbol$22] = true;
    this.name = name$22;
    this.type = "forbidden";
    this.ruleId = ruleId;
  }
  static isInstance(error) {
    return GatewayError.hasMarker(error) && symbol$22 in error;
  }
};
var name$16 = "GatewayResponseError";
var marker$17 = `vercel.ai.gateway.error.${name$16}`;
var symbol$17 = Symbol.for(marker$17);
var GatewayResponseError = class extends GatewayError {
  constructor({ message = "Invalid response from Gateway", statusCode = 502, response, validationError, cause, generationId, isRetryable } = {}) {
    super({
      message,
      statusCode,
      cause,
      generationId,
      isRetryable
    });
    this[symbol$17] = true;
    this.name = name$16;
    this.type = "response_error";
    this.response = response;
    this.validationError = validationError;
  }
  static isInstance(error) {
    return GatewayError.hasMarker(error) && symbol$17 in error;
  }
};
async function createGatewayErrorFromResponse({ response, statusCode, defaultMessage = "Gateway request failed", cause, authMethod, isRetryable }) {
  const parseResult = await safeValidateTypes({
    value: response,
    schema: gatewayErrorResponseSchema
  });
  if (!parseResult.success) {
    const rawGenerationId = typeof response === "object" && response !== null && "generationId" in response ? response.generationId : void 0;
    return new GatewayResponseError({
      message: `Invalid error response format: ${defaultMessage}`,
      statusCode,
      response,
      validationError: parseResult.error,
      cause,
      generationId: rawGenerationId,
      isRetryable
    });
  }
  const validatedResponse = parseResult.value;
  const errorType = validatedResponse.error.type;
  const message = validatedResponse.error.message;
  const generationId = validatedResponse.generationId ?? void 0;
  switch (errorType) {
    case "authentication_error":
      return GatewayAuthenticationError.createContextualError({
        apiKeyProvided: authMethod === "api-key",
        oidcTokenProvided: authMethod === "oidc",
        statusCode,
        cause,
        generationId
      });
    case "invalid_request_error":
      return new GatewayInvalidRequestError({
        message,
        statusCode,
        cause,
        generationId
      });
    case "rate_limit_exceeded":
      return new GatewayRateLimitError({
        message,
        statusCode,
        cause,
        generationId
      });
    case "model_not_found": {
      const modelResult = await safeValidateTypes({
        value: validatedResponse.error.param,
        schema: modelNotFoundParamSchema
      });
      return new GatewayModelNotFoundError({
        message,
        statusCode,
        modelId: modelResult.success ? modelResult.value.modelId : void 0,
        cause,
        generationId
      });
    }
    case "not_found":
      return new GatewayNotFoundError({
        message,
        statusCode,
        cause,
        generationId
      });
    case "internal_server_error":
      return new GatewayInternalServerError({
        message,
        statusCode,
        cause,
        generationId
      });
    case "failed_dependency":
      return new GatewayFailedDependencyError({
        message,
        statusCode,
        cause,
        generationId
      });
    case "forbidden": {
      const ruleResult = await safeValidateTypes({
        value: validatedResponse.error.param,
        schema: forbiddenParamSchema
      });
      return new GatewayForbiddenError({
        message,
        statusCode,
        cause,
        generationId,
        ruleId: ruleResult.success ? ruleResult.value.ruleId : void 0
      });
    }
    default:
      return new GatewayInternalServerError({
        message,
        statusCode,
        cause,
        generationId
      });
  }
}
var gatewayErrorResponseSchema = lazySchema(() => zodSchema(z.object({
  error: z.object({
    message: z.string(),
    type: z.string().nullish(),
    param: z.unknown().nullish(),
    code: z.union([z.string(), z.number()]).nullish()
  }),
  generationId: z.string().nullish()
})));
function extractApiCallResponse(error) {
  if (error.data !== void 0) return error.data;
  if (error.responseBody != null) try {
    return secureJsonParse(error.responseBody);
  } catch {
    return error.responseBody;
  }
  return {};
}
var name3 = "GatewayTimeoutError";
var marker3 = `vercel.ai.gateway.error.${name3}`;
var symbol3 = Symbol.for(marker3);
var GatewayTimeoutError = class GatewayTimeoutError2 extends GatewayError {
  constructor({ message = "Request timed out", statusCode = 408, cause, generationId } = {}) {
    super({
      message,
      statusCode,
      cause,
      generationId
    });
    this[symbol3] = true;
    this.name = name3;
    this.type = "timeout_error";
  }
  static isInstance(error) {
    return GatewayError.hasMarker(error) && symbol3 in error;
  }
  /**
  * Creates a helpful timeout error message with troubleshooting guidance
  */
  static createTimeoutError({ originalMessage, statusCode = 408, cause, generationId }) {
    const message = `Gateway request timed out: ${originalMessage}

    This is a client-side timeout. To resolve this, increase your timeout configuration: https://vercel.com/docs/ai-gateway/capabilities/video-generation#extending-timeouts-for-node.js`;
    return new GatewayTimeoutError2({
      message,
      statusCode,
      cause,
      generationId
    });
  }
};
function isTimeoutError(error) {
  if (!(error instanceof Error)) return false;
  const errorCode = error.code;
  if (typeof errorCode === "string") return [
    "UND_ERR_HEADERS_TIMEOUT",
    "UND_ERR_BODY_TIMEOUT",
    "UND_ERR_CONNECT_TIMEOUT"
  ].includes(errorCode);
  return false;
}
async function asGatewayError(error, authMethod) {
  if (GatewayError.isInstance(error)) return error;
  if (isTimeoutError(error)) return GatewayTimeoutError.createTimeoutError({
    originalMessage: error instanceof Error ? error.message : "Unknown error",
    cause: error
  });
  if (APICallError.isInstance(error)) {
    if (error.cause && isTimeoutError(error.cause)) return GatewayTimeoutError.createTimeoutError({
      originalMessage: error.message,
      cause: error
    });
    return await createGatewayErrorFromResponse({
      response: extractApiCallResponse(error),
      statusCode: error.statusCode ?? 500,
      defaultMessage: "Gateway request failed",
      cause: error,
      authMethod,
      isRetryable: error.isRetryable && (error.statusCode == null || error.statusCode < 400) ? true : void 0
    });
  }
  return await createGatewayErrorFromResponse({
    response: {},
    statusCode: 500,
    defaultMessage: error instanceof Error ? `Gateway request failed: ${error.message}` : "Unknown Gateway error",
    cause: error,
    authMethod
  });
}
var GATEWAY_AUTH_METHOD_HEADER = "ai-gateway-auth-method";
var VERCEL_AI_GATEWAY_TEAM_HEADER = "x-vercel-ai-gateway-team";
async function parseAuthMethod(headers) {
  const result = await safeValidateTypes({
    value: headers[GATEWAY_AUTH_METHOD_HEADER],
    schema: gatewayAuthMethodSchema
  });
  return result.success ? result.value : void 0;
}
var gatewayAuthMethodSchema = lazySchema(() => zodSchema(z.union([z.literal("api-key"), z.literal("oidc")])));
var KNOWN_MODEL_TYPES = [
  "embedding",
  "decision",
  "evaluation",
  "image",
  "language",
  "realtime",
  "reranking",
  "speech",
  "transcription",
  "video"
];
var GatewayFetchMetadata = class {
  constructor(config) {
    this.config = config;
  }
  async getAvailableModels() {
    try {
      const { value } = await getFromApi({
        url: `${this.config.baseURL}/config`,
        validateUrl: false,
        headers: this.config.headers ? await resolve(this.config.headers) : void 0,
        successfulResponseHandler: createJsonResponseHandler(gatewayAvailableModelsResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        fetch: this.config.fetch
      });
      return value;
    } catch (error) {
      throw await asGatewayError(error);
    }
  }
  async getCredits() {
    try {
      const baseUrl = new URL(this.config.baseURL);
      const headers = this.config.headers ? await resolve(this.config.headers) : void 0;
      const url = new URL("/v1/credits", baseUrl.origin);
      const teamIdOrSlug = getTeamIdOrSlug(headers);
      if (teamIdOrSlug) url.searchParams.set(teamIdOrSlug.startsWith("team_") ? "teamId" : "slug", teamIdOrSlug);
      const { value } = await getFromApi({
        url: url.toString(),
        validateUrl: false,
        headers,
        successfulResponseHandler: createJsonResponseHandler(gatewayCreditsResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        fetch: this.config.fetch
      });
      return value;
    } catch (error) {
      throw await asGatewayError(error);
    }
  }
};
function getTeamIdOrSlug(headers) {
  if (!headers) return void 0;
  for (const [name5, value] of Object.entries(headers)) if (name5.toLowerCase() === "x-vercel-ai-gateway-team") return (value == null ? void 0 : value.trim()) || void 0;
}
var gatewayAvailableModelsResponseSchema = lazySchema(() => zodSchema(z.object({ models: z.array(z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullish(),
  pricing: z.object({
    input: z.string(),
    output: z.string(),
    input_cache_read: z.string().nullish(),
    input_cache_write: z.string().nullish()
  }).transform(({ input, output, input_cache_read, input_cache_write }) => ({
    input,
    output,
    ...input_cache_read ? { cachedInputTokens: input_cache_read } : {},
    ...input_cache_write ? { cacheCreationInputTokens: input_cache_write } : {}
  })).nullish(),
  specification: z.object({
    specificationVersion: z.literal("v4"),
    provider: z.string(),
    modelId: z.string()
  }),
  modelType: z.string().nullish()
})).transform((models) => models.filter((m) => m.modelType == null || KNOWN_MODEL_TYPES.includes(m.modelType))) })));
var gatewayCreditsResponseSchema = lazySchema(() => zodSchema(z.object({
  balance: z.string(),
  total_used: z.string()
}).transform(({ balance, total_used }) => ({
  balance,
  totalUsed: total_used
}))));
var GatewaySpendReport = class {
  constructor(config) {
    this.config = config;
  }
  async getSpendReport(params) {
    try {
      const baseUrl = new URL(this.config.baseURL);
      const searchParams = new URLSearchParams();
      searchParams.set("start_date", params.startDate);
      searchParams.set("end_date", params.endDate);
      if (params.groupBy) searchParams.set("group_by", params.groupBy);
      if (params.datePart) searchParams.set("date_part", params.datePart);
      if (params.userId) searchParams.set("user_id", params.userId);
      if (params.model) searchParams.set("model", params.model);
      if (params.provider) searchParams.set("provider", params.provider);
      if (params.credentialType) searchParams.set("credential_type", params.credentialType);
      if (params.tags && params.tags.length > 0) searchParams.set("tags", params.tags.join(","));
      const { value } = await getFromApi({
        url: `${baseUrl.origin}/v1/report?${searchParams.toString()}`,
        validateUrl: false,
        headers: this.config.headers ? await resolve(this.config.headers) : void 0,
        successfulResponseHandler: createJsonResponseHandler(gatewaySpendReportResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        fetch: this.config.fetch
      });
      return value;
    } catch (error) {
      throw await asGatewayError(error);
    }
  }
};
var gatewaySpendReportResponseSchema = lazySchema(() => zodSchema(z.object({ results: z.array(z.object({
  day: z.string().optional(),
  hour: z.string().optional(),
  user: z.string().optional(),
  model: z.string().optional(),
  tag: z.string().optional(),
  provider: z.string().optional(),
  credential_type: z.enum(["byok", "system"]).optional(),
  total_cost: z.number(),
  market_cost: z.number().optional(),
  input_tokens: z.number().optional(),
  output_tokens: z.number().optional(),
  cached_input_tokens: z.number().optional(),
  cache_creation_input_tokens: z.number().optional(),
  reasoning_tokens: z.number().optional(),
  request_count: z.number().optional()
}).transform(({ credential_type, total_cost, market_cost, input_tokens, output_tokens, cached_input_tokens, cache_creation_input_tokens, reasoning_tokens, request_count, ...rest }) => ({
  ...rest,
  ...credential_type !== void 0 ? { credentialType: credential_type } : {},
  totalCost: total_cost,
  ...market_cost !== void 0 ? { marketCost: market_cost } : {},
  ...input_tokens !== void 0 ? { inputTokens: input_tokens } : {},
  ...output_tokens !== void 0 ? { outputTokens: output_tokens } : {},
  ...cached_input_tokens !== void 0 ? { cachedInputTokens: cached_input_tokens } : {},
  ...cache_creation_input_tokens !== void 0 ? { cacheCreationInputTokens: cache_creation_input_tokens } : {},
  ...reasoning_tokens !== void 0 ? { reasoningTokens: reasoning_tokens } : {},
  ...request_count !== void 0 ? { requestCount: request_count } : {}
}))) })));
var GatewayGenerationInfoFetcher = class {
  constructor(config) {
    this.config = config;
  }
  async getGenerationInfo(params) {
    try {
      const baseUrl = new URL(this.config.baseURL);
      const { value } = await getFromApi({
        url: `${baseUrl.origin}/v1/generation?id=${encodeURIComponent(params.id)}`,
        validateUrl: false,
        headers: this.config.headers ? await resolve(this.config.headers) : void 0,
        successfulResponseHandler: createJsonResponseHandler(gatewayGenerationInfoResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        fetch: this.config.fetch
      });
      return value;
    } catch (error) {
      throw await asGatewayError(error);
    }
  }
};
var gatewayGenerationInfoResponseSchema = lazySchema(() => zodSchema(z.object({ data: z.object({
  id: z.string(),
  total_cost: z.number(),
  upstream_inference_cost: z.number(),
  usage: z.number(),
  created_at: z.string(),
  model: z.string(),
  is_byok: z.boolean(),
  provider_name: z.string(),
  streamed: z.boolean(),
  finish_reason: z.string(),
  latency: z.number(),
  generation_time: z.number(),
  native_tokens_prompt: z.number(),
  native_tokens_completion: z.number(),
  native_tokens_reasoning: z.number(),
  native_tokens_cached: z.number(),
  native_tokens_cache_creation: z.number(),
  billable_web_search_calls: z.number()
}).transform(({ total_cost, upstream_inference_cost, created_at, is_byok, provider_name, finish_reason, generation_time, native_tokens_prompt, native_tokens_completion, native_tokens_reasoning, native_tokens_cached, native_tokens_cache_creation, billable_web_search_calls, ...rest }) => ({
  ...rest,
  totalCost: total_cost,
  upstreamInferenceCost: upstream_inference_cost,
  createdAt: created_at,
  isByok: is_byok,
  providerName: provider_name,
  finishReason: finish_reason,
  generationTime: generation_time,
  promptTokens: native_tokens_prompt,
  completionTokens: native_tokens_completion,
  reasoningTokens: native_tokens_reasoning,
  cachedTokens: native_tokens_cached,
  cacheCreationTokens: native_tokens_cache_creation,
  billableWebSearchCalls: billable_web_search_calls
})) }).transform(({ data }) => data)));
var GatewayBatch = class {
  constructor(config) {
    this.config = config;
    this.specificationVersion = "v4";
    this.supportedUrls = { "*/*": [/.*/] };
    this.provider = `${config.provider}.batch`;
  }
  /**
  * Starts a durable batch of text-generation requests through the Gateway's
  * async batch surface (`POST {baseURL}/batch/start`). The returned
  * `batchId` is the Gateway job id — provider-native batch ids stay
  * server-side, so status and results always route back through the
  * Gateway job.
  */
  async doStartBatch({ requests, providerOptions, headers, abortSignal, webhookUrl }) {
    assertTextBatchRequests(requests);
    const modelId = validateSingleModel(requests);
    const resolvedHeaders = this.config.headers ? await resolve(this.config.headers) : void 0;
    const idempotencyKey = getGatewayBatchIdempotencyKey(providerOptions);
    const forwardedProviderOptions = omitGatewayIdempotencyKey(providerOptions);
    try {
      const { value: responseBody } = await postJsonToApi({
        url: this.getBatchUrl("start"),
        headers: combineHeaders(resolvedHeaders, headers, { "ai-model-id": modelId }, await resolve(this.config.o11yHeaders), idempotencyKey != null ? { "idempotency-key": idempotencyKey } : void 0),
        body: {
          ...webhookUrl != null && { callbackUrl: webhookUrl },
          requests: requests.map((request) => ({
            id: request.id,
            type: request.type,
            modelId: request.modelId,
            options: maybeEncodeBatchFileParts(request.options)
          })),
          ...forwardedProviderOptions != null && { providerOptions: forwardedProviderOptions }
        },
        successfulResponseHandler: createJsonResponseHandler(gatewayBatchStartResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        ...abortSignal && { abortSignal },
        fetch: this.config.fetch
      });
      return {
        batchId: responseBody.batchId,
        ...convertGatewayBatchStatus(responseBody),
        warnings: responseBody.warnings ?? []
      };
    } catch (error) {
      if (isAbortOrTimeoutError(error)) throw error;
      throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
    }
  }
  /**
  * Retrieves the lifecycle status of a Gateway batch job
  * (`POST {baseURL}/batch/status`).
  */
  async doGetBatchStatus({ batchId, headers, abortSignal }) {
    const resolvedHeaders = this.config.headers ? await resolve(this.config.headers) : void 0;
    try {
      const { value: responseBody } = await postJsonToApi({
        url: this.getBatchUrl("status"),
        headers: combineHeaders(resolvedHeaders, headers, await resolve(this.config.o11yHeaders)),
        body: { batchId },
        successfulResponseHandler: createJsonResponseHandler(gatewayBatchStatusResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        ...abortSignal && { abortSignal },
        fetch: this.config.fetch
      });
      return convertGatewayBatchStatus(responseBody);
    } catch (error) {
      if (isAbortOrTimeoutError(error)) throw error;
      throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
    }
  }
  /**
  * Streams the per-request results of a terminal Gateway batch job
  * (`POST {baseURL}/batch/results`, `application/x-ndjson`: one
  * `BatchV4ItemResult` JSON object per line). Items are validated minimally
  * (id + status) and passed through — the Gateway sanitizes them
  * server-side. The route responds 400 while the batch is non-terminal.
  */
  async doGetBatchResults({ batchId, headers, abortSignal }) {
    const resolvedHeaders = this.config.headers ? await resolve(this.config.headers) : void 0;
    try {
      const { value: lines } = await postJsonToApi({
        url: this.getBatchUrl("results"),
        headers: combineHeaders(resolvedHeaders, headers, await resolve(this.config.o11yHeaders)),
        body: { batchId },
        successfulResponseHandler: createJsonLinesResponseHandler(gatewayBatchItemResultLineSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        ...abortSignal && { abortSignal },
        fetch: this.config.fetch
      });
      return convertAsyncIteratorToReadableStream(convertGatewayBatchResultLines(lines));
    } catch (error) {
      if (isAbortOrTimeoutError(error)) throw error;
      throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
    }
  }
  /** Requests cancellation; status and partial results remain separate reads. */
  async doCancelBatch({ batchId, headers, abortSignal }) {
    const resolvedHeaders = this.config.headers ? await resolve(this.config.headers) : void 0;
    try {
      const { value: responseBody } = await postJsonToApi({
        url: this.getBatchUrl("cancel"),
        headers: combineHeaders(resolvedHeaders, headers, await resolve(this.config.o11yHeaders)),
        body: { batchId },
        successfulResponseHandler: createJsonResponseHandler(gatewayBatchStatusResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        ...abortSignal && { abortSignal },
        fetch: this.config.fetch
      });
      return { ...responseBody.providerMetadata != null && { providerMetadata: responseBody.providerMetadata } };
    } catch (error) {
      if (isAbortOrTimeoutError(error)) throw error;
      throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
    }
  }
  getBatchUrl(path) {
    return `${this.config.baseURL}/batch/${path}`;
  }
};
function maybeEncodeBatchFileParts(options) {
  for (const message of options.prompt) {
    if (!Array.isArray(message.content)) continue;
    for (const part of message.content) if (part.type === "file" || part.type === "reasoning-file") part.data = maybeBase64EncodeFileData$1(part.data);
    else if (part.type === "tool-result" && part.output.type === "content") {
      for (const contentPart of part.output.value) if (contentPart.type === "file") contentPart.data = maybeBase64EncodeFileData$1(contentPart.data);
    }
  }
  return options;
}
function maybeBase64EncodeFileData$1(data) {
  if (data.type === "data") {
    const bytes = data.data;
    if (bytes instanceof Uint8Array) return {
      ...data,
      data: Buffer.from(bytes).toString("base64")
    };
  }
  return data;
}
function validateSingleModel(requests) {
  var _a3;
  const modelId = (_a3 = requests[0]) == null ? void 0 : _a3.modelId;
  if (modelId == null) throw new InvalidArgumentError({
    argument: "requests",
    message: "The AI Gateway Batch API requires at least one request."
  });
  for (const request of requests) if (request.modelId !== modelId) throw new InvalidArgumentError({
    argument: "requests",
    message: `The AI Gateway Batch API requires all requests in a batch to use the same model. Found "${modelId}" and "${request.modelId}".`
  });
  return modelId;
}
function assertTextBatchRequests(requests) {
  for (const request of requests) {
    const requestType = request.type;
    if (requestType !== "text") throw new UnsupportedFunctionalityError({
      functionality: `batch request type: ${requestType}`,
      message: `The AI Gateway Batch API does not support batch requests with type "${requestType}".`
    });
  }
}
function getGatewayBatchIdempotencyKey(providerOptions) {
  const gatewayOptions = providerOptions == null ? void 0 : providerOptions.gateway;
  if (gatewayOptions == null || typeof gatewayOptions !== "object" || Array.isArray(gatewayOptions)) return;
  const key = gatewayOptions.idempotencyKey;
  return typeof key === "string" && key.length > 0 ? key : void 0;
}
function omitGatewayIdempotencyKey(providerOptions) {
  const gatewayOptions = providerOptions == null ? void 0 : providerOptions.gateway;
  if (gatewayOptions == null || typeof gatewayOptions !== "object" || Array.isArray(gatewayOptions) || !("idempotencyKey" in gatewayOptions)) return providerOptions;
  const { idempotencyKey: _idempotencyKey, ...restGatewayOptions } = gatewayOptions;
  const restProviderOptions = { ...providerOptions };
  if (Object.keys(restGatewayOptions).length === 0) delete restProviderOptions.gateway;
  else restProviderOptions.gateway = restGatewayOptions;
  if (Object.keys(restProviderOptions).length === 0) return;
  return restProviderOptions;
}
function isAbortOrTimeoutError(error) {
  if (!(error instanceof Error || error instanceof DOMException)) return false;
  return error.name === "AbortError" || error.name === "TimeoutError";
}
function convertGatewayBatchStatus(body) {
  var _a3, _b, _c, _d;
  const requestCounts = normalizeBatchRequestCounts({
    total: (_a3 = body.requestCounts) == null ? void 0 : _a3.total,
    pending: (_b = body.requestCounts) == null ? void 0 : _b.pending,
    completed: (_c = body.requestCounts) == null ? void 0 : _c.completed,
    failed: (_d = body.requestCounts) == null ? void 0 : _d.failed
  });
  return {
    status: body.status,
    ...body.rawStatus != null && { rawStatus: body.rawStatus },
    ...requestCounts != null && { requestCounts },
    ...body.error != null && { error: {
      message: body.error.message,
      ...body.error.type != null && { type: body.error.type },
      ...body.error.code != null && { code: body.error.code },
      ...body.error.statusCode != null && { statusCode: body.error.statusCode }
    } },
    ...body.createdAt != null && { createdAt: body.createdAt },
    ...body.expiresAt != null && { expiresAt: body.expiresAt },
    ...body.providerMetadata != null && { providerMetadata: body.providerMetadata }
  };
}
async function* convertGatewayBatchResultLines(lines) {
  var _a3;
  for await (const line of lines) {
    const item = line;
    if (item.status === "succeeded") {
      const response = (_a3 = item.result) == null ? void 0 : _a3.response;
      if (response !== void 0 && typeof response.timestamp === "string") response.timestamp = new Date(response.timestamp);
    }
    yield item;
  }
}
var gatewayBatchItemResultLineSchema = z.object({
  type: z.literal("text"),
  id: z.string(),
  status: z.enum([
    "cancelled",
    "expired",
    "failed",
    "succeeded"
  ])
}).catchall(z.unknown());
var gatewayBatchErrorSchema = z.object({
  message: z.string(),
  type: z.string().nullish(),
  code: z.string().nullish(),
  statusCode: z.number().nullish()
});
var gatewayBatchRequestCountsSchema = z.object({
  total: z.number().nullish(),
  pending: z.number().nullish(),
  completed: z.number().nullish(),
  failed: z.number().nullish()
});
var gatewayBatchProviderMetadataSchema = z.record(z.string(), z.record(z.string(), z.unknown()));
var gatewayBatchStatusFieldsSchema = z.object({
  status: z.enum([
    "completed",
    "failed",
    "pending"
  ]),
  rawStatus: z.string().nullish(),
  requestCounts: gatewayBatchRequestCountsSchema.nullish(),
  error: gatewayBatchErrorSchema.nullish(),
  createdAt: z.string().nullish(),
  expiresAt: z.string().nullish(),
  providerMetadata: gatewayBatchProviderMetadataSchema.nullish()
});
var gatewayBatchStartResponseSchema = gatewayBatchStatusFieldsSchema.extend({
  batchId: z.string(),
  warnings: z.array(z.object({
    requestId: z.string().nullish(),
    warning: z.unknown()
  }).catchall(z.unknown())).nullish()
});
var gatewayBatchStatusResponseSchema = gatewayBatchStatusFieldsSchema;
var GatewayLanguageModel = class GatewayLanguageModel2 {
  static [WORKFLOW_SERIALIZE](model) {
    return serializeModelOptions({
      modelId: model.modelId,
      config: model.config
    });
  }
  static [WORKFLOW_DESERIALIZE](options) {
    return new GatewayLanguageModel2(options.modelId, options.config);
  }
  constructor(modelId, config) {
    this.modelId = modelId;
    this.config = config;
    this.specificationVersion = "v4";
    this.supportedUrls = { "*/*": [/.*/] };
  }
  get provider() {
    return this.config.provider;
  }
  async getArgs(options) {
    const { abortSignal: _abortSignal, ...optionsWithoutSignal } = options;
    return {
      args: this.maybeEncodeFileParts(optionsWithoutSignal),
      warnings: []
    };
  }
  async doGenerate(options) {
    const { args, warnings } = await this.getArgs(options);
    const { abortSignal } = options;
    const resolvedHeaders = this.config.headers ? await resolve(this.config.headers) : void 0;
    try {
      const { responseHeaders, value: responseBody, rawValue: rawResponse } = await postJsonToApi({
        url: this.getUrl(),
        headers: combineHeaders(resolvedHeaders, options.headers, this.getModelConfigHeaders(this.modelId, false), await resolve(this.config.o11yHeaders)),
        body: args,
        successfulResponseHandler: createJsonResponseHandler(z.any()),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        ...abortSignal && { abortSignal },
        fetch: this.config.fetch
      });
      return {
        ...responseBody,
        request: { body: args },
        response: {
          headers: responseHeaders,
          body: rawResponse
        },
        warnings: [...responseBody.warnings ?? [], ...warnings]
      };
    } catch (error) {
      throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
    }
  }
  async doStream(options) {
    const { args, warnings } = await this.getArgs(options);
    const { abortSignal } = options;
    const resolvedHeaders = this.config.headers ? await resolve(this.config.headers) : void 0;
    try {
      const { value: response, responseHeaders } = await postJsonToApi({
        url: this.getUrl(),
        headers: combineHeaders(resolvedHeaders, options.headers, this.getModelConfigHeaders(this.modelId, true), await resolve(this.config.o11yHeaders)),
        body: args,
        successfulResponseHandler: createEventSourceResponseHandler(z.any()),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        ...abortSignal && { abortSignal },
        fetch: this.config.fetch
      });
      return {
        stream: response.pipeThrough(new TransformStream({
          start(controller) {
            if (warnings.length > 0) controller.enqueue({
              type: "stream-start",
              warnings
            });
          },
          transform(chunk, controller) {
            if (chunk.success) {
              const streamPart = chunk.value;
              if (streamPart.type === "raw" && !options.includeRawChunks) return;
              if (streamPart.type === "response-metadata" && streamPart.timestamp && typeof streamPart.timestamp === "string") streamPart.timestamp = new Date(streamPart.timestamp);
              controller.enqueue(streamPart);
            } else controller.error(chunk.error);
          }
        })),
        request: { body: args },
        response: { headers: responseHeaders }
      };
    } catch (error) {
      throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
    }
  }
  /**
  * Encodes inline `Uint8Array` file data to a base64 string in place.
  * @param options - The options to encode.
  * @returns The options with the file data encoded.
  */
  maybeEncodeFileParts(options) {
    for (const message of options.prompt) {
      if (!Array.isArray(message.content)) continue;
      for (const part of message.content) if (part.type === "file" || part.type === "reasoning-file") part.data = maybeBase64EncodeFileData(part.data);
      else if (part.type === "tool-result" && part.output.type === "content") {
        for (const contentPart of part.output.value) if (contentPart.type === "file") contentPart.data = maybeBase64EncodeFileData(contentPart.data);
      }
    }
    return options;
  }
  getUrl() {
    return `${this.config.baseURL}/language-model`;
  }
  getModelConfigHeaders(modelId, streaming) {
    return {
      "ai-language-model-specification-version": "4",
      "ai-language-model-id": modelId,
      "ai-language-model-streaming": String(streaming)
    };
  }
};
function maybeBase64EncodeFileData(data) {
  if (data.type === "data") {
    const bytes = data.data;
    if (bytes instanceof Uint8Array) return {
      ...data,
      data: Buffer.from(bytes).toString("base64")
    };
  }
  return data;
}
var GatewayEmbeddingModel = class GatewayEmbeddingModel2 {
  static [WORKFLOW_SERIALIZE](model) {
    return serializeModelOptions({
      modelId: model.modelId,
      config: model.config
    });
  }
  static [WORKFLOW_DESERIALIZE](options) {
    return new GatewayEmbeddingModel2(options.modelId, options.config);
  }
  constructor(modelId, config) {
    this.modelId = modelId;
    this.config = config;
    this.specificationVersion = "v4";
    this.maxEmbeddingsPerCall = 2048;
    this.supportsParallelCalls = true;
  }
  get provider() {
    return this.config.provider;
  }
  async doEmbed({ values, headers, abortSignal, providerOptions }) {
    const resolvedHeaders = this.config.headers ? await resolve(this.config.headers) : void 0;
    try {
      const { responseHeaders, value: responseBody, rawValue } = await postJsonToApi({
        url: this.getUrl(),
        headers: combineHeaders(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await resolve(this.config.o11yHeaders)),
        body: {
          values,
          ...providerOptions ? { providerOptions } : {}
        },
        successfulResponseHandler: createJsonResponseHandler(gatewayEmbeddingResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        ...abortSignal && { abortSignal },
        fetch: this.config.fetch
      });
      return {
        embeddings: responseBody.embeddings,
        usage: responseBody.usage ?? void 0,
        providerMetadata: responseBody.providerMetadata,
        response: {
          headers: responseHeaders,
          body: rawValue
        },
        warnings: responseBody.warnings ?? []
      };
    } catch (error) {
      throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
    }
  }
  getUrl() {
    return `${this.config.baseURL}/embedding-model`;
  }
  getModelConfigHeaders() {
    return {
      "ai-embedding-model-specification-version": "4",
      "ai-model-id": this.modelId
    };
  }
};
var gatewayEmbeddingWarningSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("unsupported"),
    feature: z.string(),
    details: z.string().optional()
  }),
  z.object({
    type: z.literal("compatibility"),
    feature: z.string(),
    details: z.string().optional()
  }),
  z.object({
    type: z.literal("deprecated"),
    setting: z.string(),
    message: z.string()
  }),
  z.object({
    type: z.literal("other"),
    message: z.string()
  })
]);
var gatewayEmbeddingResponseSchema = lazySchema(() => zodSchema(z.object({
  embeddings: z.array(z.array(z.number())),
  usage: z.object({ tokens: z.number() }).nullish(),
  warnings: z.array(gatewayEmbeddingWarningSchema).optional(),
  providerMetadata: z.record(z.string(), z.record(z.string(), z.unknown())).optional()
})));
var GatewayImageModel = class GatewayImageModel2 {
  static [WORKFLOW_SERIALIZE](model) {
    return serializeModelOptions({
      modelId: model.modelId,
      config: model.config
    });
  }
  static [WORKFLOW_DESERIALIZE](options) {
    return new GatewayImageModel2(options.modelId, options.config);
  }
  constructor(modelId, config) {
    this.modelId = modelId;
    this.config = config;
    this.specificationVersion = "v4";
    this.maxImagesPerCall = Number.MAX_SAFE_INTEGER;
  }
  get provider() {
    return this.config.provider;
  }
  async doGenerate({ prompt, n, size, aspectRatio, seed, files, mask, providerOptions, headers, abortSignal }) {
    const resolvedHeaders = this.config.headers ? await resolve(this.config.headers) : void 0;
    try {
      const { responseHeaders, value: responseBody } = await postJsonToApi({
        url: this.getUrl(),
        headers: combineHeaders(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await resolve(this.config.o11yHeaders)),
        body: {
          prompt,
          n,
          ...size && { size },
          ...aspectRatio && { aspectRatio },
          ...seed && { seed },
          ...providerOptions && { providerOptions },
          ...files && { files: files.map((file) => maybeEncodeImageFile(file)) },
          ...mask && { mask: maybeEncodeImageFile(mask) }
        },
        successfulResponseHandler: createJsonResponseHandler(gatewayImageResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        ...abortSignal && { abortSignal },
        fetch: this.config.fetch
      });
      return {
        images: responseBody.images,
        ...responseBody.isRetryable != null && { isRetryable: responseBody.isRetryable },
        warnings: responseBody.warnings ?? [],
        providerMetadata: responseBody.providerMetadata,
        response: {
          timestamp: /* @__PURE__ */ new Date(),
          modelId: this.modelId,
          headers: responseHeaders
        },
        ...responseBody.usage != null && { usage: {
          inputTokens: responseBody.usage.inputTokens ?? void 0,
          outputTokens: responseBody.usage.outputTokens ?? void 0,
          totalTokens: responseBody.usage.totalTokens ?? void 0
        } }
      };
    } catch (error) {
      throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
    }
  }
  getUrl() {
    return `${this.config.baseURL}/image-model`;
  }
  getModelConfigHeaders() {
    return {
      "ai-image-model-specification-version": "4",
      "ai-model-id": this.modelId
    };
  }
};
function maybeEncodeImageFile(file) {
  if (file.type === "file" && file.data instanceof Uint8Array) return {
    ...file,
    data: convertUint8ArrayToBase64(file.data)
  };
  return file;
}
var providerMetadataEntrySchema$3 = z.object({ images: z.array(z.unknown()).optional() }).catchall(z.unknown());
var gatewayImageWarningSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("unsupported"),
    feature: z.string(),
    details: z.string().optional()
  }),
  z.object({
    type: z.literal("compatibility"),
    feature: z.string(),
    details: z.string().optional()
  }),
  z.object({
    type: z.literal("deprecated"),
    setting: z.string(),
    message: z.string()
  }),
  z.object({
    type: z.literal("other"),
    message: z.string()
  })
]);
var gatewayImageUsageSchema = z.object({
  inputTokens: z.number().nullish(),
  outputTokens: z.number().nullish(),
  totalTokens: z.number().nullish()
});
var gatewayImageResponseSchema = z.object({
  images: z.array(z.string()),
  isRetryable: z.boolean().optional(),
  warnings: z.array(gatewayImageWarningSchema).optional(),
  providerMetadata: z.record(z.string(), providerMetadataEntrySchema$3).optional(),
  usage: gatewayImageUsageSchema.optional()
});
var GatewayVideoModel = class {
  constructor(modelId, config) {
    this.modelId = modelId;
    this.config = config;
    this.specificationVersion = "v4";
    this.maxVideosPerCall = Number.MAX_SAFE_INTEGER;
  }
  get provider() {
    return this.config.provider;
  }
  async doGenerate(options) {
    const { headers, abortSignal } = options;
    const resolvedHeaders = this.config.headers ? await resolve(this.config.headers) : void 0;
    try {
      const { responseHeaders, value: responseBody } = await postJsonToApi({
        url: this.getUrl(),
        headers: combineHeaders(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await resolve(this.config.o11yHeaders), { accept: "text/event-stream" }),
        body: this.buildRequestBody(options),
        successfulResponseHandler: async ({ response, url, requestBodyValues }) => {
          if (response.body == null) throw new APICallError({
            message: "SSE response body is empty",
            url,
            requestBodyValues,
            statusCode: response.status
          });
          const reader = parseJsonEventStream({
            stream: response.body,
            schema: gatewayVideoEventSchema
          }).getReader();
          const { done, value: parseResult } = await reader.read();
          reader.releaseLock();
          if (done || !parseResult) throw new APICallError({
            message: "SSE stream ended without a data event",
            url,
            requestBodyValues,
            statusCode: response.status
          });
          if (!parseResult.success) throw new APICallError({
            message: "Failed to parse video SSE event",
            cause: parseResult.error,
            url,
            requestBodyValues,
            statusCode: response.status
          });
          const event = parseResult.value;
          if (event.type === "error") throw new APICallError({
            message: event.message,
            statusCode: event.statusCode,
            url,
            requestBodyValues,
            responseHeaders: Object.fromEntries([...response.headers]),
            responseBody: JSON.stringify(event),
            data: { error: {
              message: event.message,
              type: event.errorType,
              param: event.param
            } }
          });
          return {
            value: {
              videos: event.videos,
              warnings: event.warnings,
              providerMetadata: event.providerMetadata
            },
            responseHeaders: Object.fromEntries([...response.headers])
          };
        },
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        ...abortSignal && { abortSignal },
        fetch: this.config.fetch
      });
      return {
        videos: responseBody.videos,
        warnings: responseBody.warnings ?? [],
        providerMetadata: responseBody.providerMetadata ?? void 0,
        response: {
          timestamp: /* @__PURE__ */ new Date(),
          modelId: this.modelId,
          headers: responseHeaders
        }
      };
    } catch (error) {
      throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
    }
  }
  async handleWebhookOption({ webhook }) {
    const { url, received } = await webhook();
    return {
      webhookUrl: url,
      received
    };
  }
  async doStart(options) {
    const { headers, abortSignal, webhookUrl } = options;
    const resolvedHeaders = this.config.headers ? await resolve(this.config.headers) : void 0;
    try {
      const { responseHeaders, value: responseBody } = await postJsonToApi({
        url: this.getStartUrl(),
        headers: combineHeaders(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await resolve(this.config.o11yHeaders)),
        body: {
          ...this.buildRequestBody(options),
          ...webhookUrl && { callbackUrl: webhookUrl }
        },
        successfulResponseHandler: createJsonResponseHandler(gatewayVideoStartResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        ...abortSignal && { abortSignal },
        fetch: this.config.fetch
      });
      return {
        operation: responseBody.operation,
        warnings: responseBody.warnings ?? [],
        providerMetadata: responseBody.providerMetadata ?? void 0,
        response: {
          timestamp: /* @__PURE__ */ new Date(),
          modelId: this.modelId,
          headers: responseHeaders
        }
      };
    } catch (error) {
      throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
    }
  }
  async doStatus({ operation, abortSignal, headers }) {
    const resolvedHeaders = this.config.headers ? await resolve(this.config.headers) : void 0;
    try {
      const { responseHeaders, value: responseBody } = await postJsonToApi({
        url: this.getStatusUrl(),
        headers: combineHeaders(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await resolve(this.config.o11yHeaders)),
        body: { operation },
        successfulResponseHandler: createJsonResponseHandler(gatewayVideoStatusResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        ...abortSignal && { abortSignal },
        fetch: this.config.fetch
      });
      const response = {
        timestamp: /* @__PURE__ */ new Date(),
        modelId: this.modelId,
        headers: responseHeaders
      };
      if (responseBody.status === "completed") return {
        status: "completed",
        videos: responseBody.videos,
        warnings: responseBody.warnings ?? [],
        providerMetadata: responseBody.providerMetadata ?? void 0,
        response
      };
      if (responseBody.status === "error") return {
        status: "error",
        error: responseBody.error,
        providerMetadata: responseBody.providerMetadata ?? void 0,
        response
      };
      if (responseBody.status === "cancelled") return {
        status: "error",
        error: "Video generation was cancelled.",
        providerMetadata: responseBody.providerMetadata ?? void 0,
        response
      };
      return {
        status: "pending",
        warnings: responseBody.warnings ?? [],
        providerMetadata: responseBody.providerMetadata ?? void 0,
        response
      };
    } catch (error) {
      throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
    }
  }
  buildRequestBody({ prompt, n, aspectRatio, resolution, duration, fps, seed, generateAudio, image, frameImages, inputReferences, providerOptions }) {
    return {
      prompt,
      n,
      ...aspectRatio && { aspectRatio },
      ...resolution && { resolution },
      ...duration && { duration },
      ...fps && { fps },
      ...seed && { seed },
      ...generateAudio !== void 0 && { generateAudio },
      ...providerOptions && { providerOptions },
      ...image && { image: maybeEncodeVideoFile(image) },
      ...frameImages && { frameImages: frameImages.map((frame) => ({
        ...frame,
        image: maybeEncodeVideoFile(frame.image)
      })) },
      ...inputReferences && { inputReferences: inputReferences.map((reference) => maybeEncodeVideoFile(reference)) }
    };
  }
  getUrl() {
    return `${this.config.baseURL}/video-model`;
  }
  getStartUrl() {
    return `${this.config.baseURL}/video-model/start`;
  }
  getStatusUrl() {
    return `${this.config.baseURL}/video-model/status`;
  }
  getModelConfigHeaders() {
    return {
      "ai-video-model-specification-version": "4",
      "ai-model-id": this.modelId
    };
  }
};
function maybeEncodeVideoFile(file) {
  if (file.type === "file" && file.data instanceof Uint8Array) return {
    ...file,
    data: convertUint8ArrayToBase64(file.data)
  };
  return file;
}
var providerMetadataEntrySchema$2 = z.object({ videos: z.array(z.unknown()).optional() }).catchall(z.unknown());
var gatewayVideoDataSchema = z.union([z.object({
  type: z.literal("url"),
  url: z.string(),
  mediaType: z.string()
}), z.object({
  type: z.literal("base64"),
  data: z.string(),
  mediaType: z.string()
})]);
var gatewayVideoWarningSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("unsupported"),
    feature: z.string(),
    details: z.string().optional()
  }),
  z.object({
    type: z.literal("compatibility"),
    feature: z.string(),
    details: z.string().optional()
  }),
  z.object({
    type: z.literal("deprecated"),
    setting: z.string(),
    message: z.string()
  }),
  z.object({
    type: z.literal("other"),
    message: z.string()
  })
]);
var gatewayVideoEventSchema = z.discriminatedUnion("type", [z.object({
  type: z.literal("result"),
  videos: z.array(gatewayVideoDataSchema),
  warnings: z.array(gatewayVideoWarningSchema).optional(),
  providerMetadata: z.record(z.string(), providerMetadataEntrySchema$2).optional()
}), z.object({
  type: z.literal("error"),
  message: z.string(),
  errorType: z.string(),
  statusCode: z.number(),
  param: z.unknown().nullable()
})]);
var gatewayVideoStartResponseSchema = z.object({
  operation: z.unknown(),
  warnings: z.array(gatewayVideoWarningSchema).nullish(),
  providerMetadata: z.record(z.string(), providerMetadataEntrySchema$2).nullish()
});
var gatewayVideoStatusResponseSchema = z.discriminatedUnion("status", [
  z.object({
    status: z.literal("pending"),
    warnings: z.array(gatewayVideoWarningSchema).nullish(),
    providerMetadata: z.record(z.string(), providerMetadataEntrySchema$2).nullish()
  }),
  z.object({
    status: z.literal("completed"),
    videos: z.array(gatewayVideoDataSchema),
    warnings: z.array(gatewayVideoWarningSchema).nullish(),
    providerMetadata: z.record(z.string(), providerMetadataEntrySchema$2).nullish()
  }),
  z.object({
    status: z.literal("error"),
    error: z.string(),
    providerMetadata: z.record(z.string(), providerMetadataEntrySchema$2).nullish()
  }),
  z.object({
    status: z.literal("cancelled"),
    providerMetadata: z.record(z.string(), providerMetadataEntrySchema$2).nullish()
  })
]);
var gatewayDecisionProviderOptionsSchema = lazySchema(() => zodSchema(z.object({ models: gatewayModelFallbacksSchema.optional() }).catchall(z.unknown())));
var probabilitySchema = z.number().finite().min(0).max(1);
var questionSchema = z.string().min(1).max(256);
var directConditionSchema = z.union([z.object({
  question: questionSchema.optional(),
  confidenceBelow: probabilitySchema
}).strict(), z.object({
  question: questionSchema.optional(),
  probabilityBetween: z.array(probabilitySchema).length(2).refine(([minimum, maximum]) => minimum <= maximum, { message: "probabilityBetween minimum must be less than or equal to maximum" })
}).strict()]);
var groupBeyondMaxDepthSchema = z.union([
  z.object({ any: z.unknown() }),
  z.object({ all: z.unknown() }),
  z.object({ atLeast: z.unknown() })
]).superRefine((_, context) => {
  context.addIssue({
    code: "custom",
    message: `conditions can be nested at most 5 levels deep`
  });
});
var conditionalModelFallbackSchema = z.object({
  model: z.string().min(1),
  when: conditionSchema(1)
}).strict();
var gatewayModelFallbacksSchema = z.array(z.union([z.string(), conditionalModelFallbackSchema])).superRefine((entries, context) => {
  const conditionalIndexes = entries.flatMap((entry, index) => typeof entry === "string" ? [] : [index]);
  if (conditionalIndexes.length > 1) context.addIssue({
    code: "custom",
    message: "models supports at most one conditional decision fallback"
  });
  if (conditionalIndexes[0] !== void 0 && conditionalIndexes[0] !== 0) context.addIssue({
    code: "custom",
    message: "a conditional decision fallback must be the first models entry",
    path: [conditionalIndexes[0]]
  });
});
function conditionSchema(depth) {
  if (depth === 5) return z.union([directConditionSchema, groupBeyondMaxDepthSchema]);
  const childConditionSchema = conditionSchema(depth + 1);
  const conditionListSchema = z.array(childConditionSchema).min(1).max(20);
  return z.union([
    directConditionSchema,
    z.object({ any: conditionListSchema }).strict(),
    z.object({ all: conditionListSchema }).strict(),
    z.object({ atLeast: z.object({
      count: z.number().int().min(1),
      conditions: conditionListSchema
    }).strict().refine(({ count, conditions }) => count <= conditions.length, {
      message: "atLeast count cannot exceed the number of conditions",
      path: ["count"]
    }) }).strict()
  ]);
}
var GatewayDecisionModel = class {
  constructor(modelId, config) {
    this.modelId = modelId;
    this.config = config;
    this.specificationVersion = "v4";
    this.supportedQuestionTypes = [
      "choice",
      "score",
      "boolean"
    ];
  }
  get provider() {
    return this.config.provider;
  }
  /** @deprecated Use `doDecide` instead. */
  doEvaluate(options) {
    return this.doDecide(options);
  }
  async doDecide({ state, questions, headers, abortSignal, providerOptions }) {
    const gatewayOptions = await parseProviderOptions({
      provider: "gateway",
      providerOptions,
      schema: gatewayDecisionProviderOptionsSchema
    });
    const validatedProviderOptions = gatewayOptions == null ? providerOptions : {
      ...providerOptions,
      gateway: gatewayOptions
    };
    const resolvedHeaders = this.config.headers ? await resolve(this.config.headers) : void 0;
    try {
      const { responseHeaders, value: responseBody, rawValue } = await postJsonToApi({
        url: this.getUrl(),
        headers: combineHeaders(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await resolve(this.config.o11yHeaders)),
        body: {
          state,
          questions,
          ...validatedProviderOptions ? { providerOptions: validatedProviderOptions } : {}
        },
        successfulResponseHandler: createJsonResponseHandler(gatewayDecisionResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        ...abortSignal && { abortSignal },
        fetch: this.config.fetch
      });
      return {
        answers: responseBody.answers,
        ...responseBody.rounding ? { rounding: responseBody.rounding } : {},
        ...responseBody.usage ? { usage: responseBody.usage } : {},
        warnings: responseBody.warnings ?? [],
        providerMetadata: responseBody.providerMetadata,
        response: {
          modelId: responseBody.model ?? this.modelId,
          headers: responseHeaders,
          body: rawValue
        }
      };
    } catch (error) {
      throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
    }
  }
  getUrl() {
    return `${this.config.baseURL}/decision-model`;
  }
  getModelConfigHeaders() {
    return {
      "ai-decision-model-specification-version": "4",
      "ai-model-id": this.modelId
    };
  }
};
var gatewayDecisionAnswerSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("choice"),
    choice: z.string(),
    probabilities: z.record(z.string(), z.number()).optional()
  }),
  z.object({
    type: z.literal("score"),
    score: z.number(),
    probabilities: z.record(z.string(), z.number()).optional()
  }),
  z.object({
    type: z.literal("boolean"),
    probability: z.number()
  })
]);
var gatewayDecisionWarningSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("unsupported"),
    feature: z.string(),
    details: z.string().optional()
  }),
  z.object({
    type: z.literal("compatibility"),
    feature: z.string(),
    details: z.string().optional()
  }),
  z.object({
    type: z.literal("deprecated"),
    setting: z.string(),
    message: z.string()
  }),
  z.object({
    type: z.literal("other"),
    message: z.string()
  })
]);
var gatewayDecisionResponseSchema = lazySchema(() => zodSchema(z.object({
  answers: z.record(z.string(), gatewayDecisionAnswerSchema),
  model: z.string().optional(),
  rounding: z.object({
    probabilityDecimals: z.number().optional(),
    scoreDecimals: z.number().optional()
  }).optional(),
  usage: z.object({
    inputTokens: z.number().optional(),
    outputTokens: z.number().optional()
  }).optional(),
  warnings: z.array(gatewayDecisionWarningSchema).optional(),
  providerMetadata: z.record(z.string(), z.record(z.string(), z.unknown())).optional()
})));
var GatewayRerankingModel = class {
  constructor(modelId, config) {
    this.modelId = modelId;
    this.config = config;
    this.specificationVersion = "v4";
  }
  get provider() {
    return this.config.provider;
  }
  async doRerank({ documents, query, topN, headers, abortSignal, providerOptions }) {
    const resolvedHeaders = this.config.headers ? await resolve(this.config.headers) : void 0;
    try {
      const { responseHeaders, value: responseBody, rawValue } = await postJsonToApi({
        url: this.getUrl(),
        headers: combineHeaders(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await resolve(this.config.o11yHeaders)),
        body: {
          documents,
          query,
          ...topN != null ? { topN } : {},
          ...providerOptions ? { providerOptions } : {}
        },
        successfulResponseHandler: createJsonResponseHandler(gatewayRerankingResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        ...abortSignal && { abortSignal },
        fetch: this.config.fetch
      });
      return {
        ranking: responseBody.ranking,
        providerMetadata: responseBody.providerMetadata,
        response: {
          headers: responseHeaders,
          body: rawValue
        },
        warnings: responseBody.warnings ?? []
      };
    } catch (error) {
      throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
    }
  }
  getUrl() {
    return `${this.config.baseURL}/reranking-model`;
  }
  getModelConfigHeaders() {
    return {
      "ai-reranking-model-specification-version": "4",
      "ai-model-id": this.modelId
    };
  }
};
var gatewayRerankingWarningSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("unsupported"),
    feature: z.string(),
    details: z.string().optional()
  }),
  z.object({
    type: z.literal("compatibility"),
    feature: z.string(),
    details: z.string().optional()
  }),
  z.object({
    type: z.literal("deprecated"),
    setting: z.string(),
    message: z.string()
  }),
  z.object({
    type: z.literal("other"),
    message: z.string()
  })
]);
var gatewayRerankingResponseSchema = lazySchema(() => zodSchema(z.object({
  ranking: z.array(z.object({
    index: z.number(),
    relevanceScore: z.number()
  })),
  warnings: z.array(gatewayRerankingWarningSchema).optional(),
  providerMetadata: z.record(z.string(), z.record(z.string(), z.unknown())).optional()
})));
var GatewaySpeechModel = class {
  constructor(modelId, config) {
    this.modelId = modelId;
    this.config = config;
    this.specificationVersion = "v4";
  }
  get provider() {
    return this.config.provider;
  }
  async doGenerate({ text: text2, voice, outputFormat, instructions, speed, language, providerOptions, headers, abortSignal }) {
    const resolvedHeaders = this.config.headers ? await resolve(this.config.headers) : void 0;
    try {
      const { responseHeaders, value: responseBody, rawValue } = await postJsonToApi({
        url: this.getUrl(),
        headers: combineHeaders(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await resolve(this.config.o11yHeaders)),
        body: {
          text: text2,
          ...voice && { voice },
          ...outputFormat && { outputFormat },
          ...instructions && { instructions },
          ...speed != null && { speed },
          ...language && { language },
          ...providerOptions && { providerOptions }
        },
        successfulResponseHandler: createJsonResponseHandler(gatewaySpeechResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        ...abortSignal && { abortSignal },
        fetch: this.config.fetch
      });
      return {
        audio: responseBody.audio,
        warnings: responseBody.warnings ?? [],
        ...responseBody.usage != null && { usage: responseBody.usage },
        providerMetadata: responseBody.providerMetadata,
        response: {
          timestamp: /* @__PURE__ */ new Date(),
          modelId: this.modelId,
          headers: responseHeaders,
          body: rawValue
        }
      };
    } catch (error) {
      throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
    }
  }
  getUrl() {
    return `${this.config.baseURL}/speech-model`;
  }
  getModelConfigHeaders() {
    return {
      "ai-speech-model-specification-version": "4",
      "ai-model-id": this.modelId
    };
  }
};
var providerMetadataEntrySchema$1 = z.object({}).catchall(z.unknown());
var gatewaySpeechWarningSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("unsupported"),
    feature: z.string(),
    details: z.string().optional()
  }),
  z.object({
    type: z.literal("compatibility"),
    feature: z.string(),
    details: z.string().optional()
  }),
  z.object({
    type: z.literal("deprecated"),
    setting: z.string(),
    message: z.string()
  }),
  z.object({
    type: z.literal("other"),
    message: z.string()
  })
]);
var gatewaySpeechResponseSchema = z.object({
  audio: z.string(),
  warnings: z.array(gatewaySpeechWarningSchema).optional(),
  usage: z.record(z.string(), z.json()).optional(),
  providerMetadata: z.record(z.string(), providerMetadataEntrySchema$1).optional()
});
var GatewayTranscriptionModel = class {
  constructor(modelId, config) {
    this.modelId = modelId;
    this.config = config;
    this.specificationVersion = "v4";
  }
  get provider() {
    return this.config.provider;
  }
  async doGenerate({ audio, mediaType, providerOptions, headers, abortSignal }) {
    const resolvedHeaders = this.config.headers ? await resolve(this.config.headers) : void 0;
    try {
      const { responseHeaders, value: responseBody, rawValue } = await postJsonToApi({
        url: this.getUrl(),
        headers: combineHeaders(resolvedHeaders, headers ?? {}, this.getModelConfigHeaders(), await resolve(this.config.o11yHeaders)),
        body: {
          audio: audio instanceof Uint8Array ? convertUint8ArrayToBase64(audio) : audio,
          mediaType,
          ...providerOptions && { providerOptions }
        },
        successfulResponseHandler: createJsonResponseHandler(gatewayTranscriptionResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        ...abortSignal && { abortSignal },
        fetch: this.config.fetch
      });
      return {
        text: responseBody.text,
        segments: responseBody.segments ?? [],
        language: responseBody.language ?? void 0,
        durationInSeconds: responseBody.durationInSeconds ?? void 0,
        warnings: responseBody.warnings ?? [],
        ...responseBody.usage != null && { usage: responseBody.usage },
        providerMetadata: responseBody.providerMetadata,
        response: {
          timestamp: /* @__PURE__ */ new Date(),
          modelId: this.modelId,
          headers: responseHeaders,
          body: rawValue
        }
      };
    } catch (error) {
      throw await asGatewayError(error, await parseAuthMethod(resolvedHeaders ?? {}));
    }
  }
  async doStream(options) {
    var _a3, _b;
    const currentDate = ((_b = (_a3 = this.config._internal) == null ? void 0 : _a3.currentDate) == null ? void 0 : _b.call(_a3)) ?? /* @__PURE__ */ new Date();
    const headers = combineHeaders(await resolve(this.config.headers ?? {}), options.headers ?? {}, this.getModelConfigHeaders(), await resolve(this.config.o11yHeaders));
    const authMethod = await parseAuthMethod(headers);
    const startFrame = {
      type: TRANSCRIPTION_STREAM_START_FRAME_TYPE,
      inputAudioFormat: options.inputAudioFormat,
      ...options.providerOptions != null && { providerOptions: options.providerOptions },
      ...options.includeRawChunks != null && { includeRawChunks: options.includeRawChunks }
    };
    return {
      stream: createGatewayTranscriptionStream({
        webSocket: this.config.webSocket,
        url: toGatewayTranscriptionUrl(this.config.baseURL, this.modelId),
        protocols: getProtocolsFromHeaders(headers),
        headers,
        startFrame,
        audio: options.audio,
        abortSignal: options.abortSignal,
        authMethod
      }),
      request: { body: startFrame },
      response: {
        timestamp: currentDate,
        modelId: this.modelId
      }
    };
  }
  getUrl() {
    return `${this.config.baseURL}/transcription-model`;
  }
  getModelConfigHeaders() {
    return {
      "ai-transcription-model-specification-version": "4",
      "ai-model-id": this.modelId
    };
  }
};
function toGatewayTranscriptionUrl(baseURL, modelId) {
  const url = new URL(`${baseURL.replace(/^http/, "ws")}/transcription-model`);
  url.searchParams.set("ai-model-id", modelId);
  return url.toString();
}
function getProtocolsFromHeaders(headers) {
  const normalizedHeaders = normalizeHeaders(headers);
  const authorization = normalizedHeaders.authorization;
  const token = (authorization == null ? void 0 : authorization.startsWith("Bearer ")) ? authorization.slice(7) : void 0;
  return token == null ? [GATEWAY_TRANSCRIPTION_SUBPROTOCOL] : getGatewayTranscriptionProtocols(token, { teamIdOrSlug: normalizedHeaders[VERCEL_AI_GATEWAY_TEAM_HEADER] });
}
var MAX_AUDIO_FRAME_BYTES = 65536;
function createGatewayTranscriptionStream({ webSocket, url, protocols, headers, startFrame, audio, abortSignal, authMethod }) {
  let finished = false;
  let cleanup = () => {
  };
  return new ReadableStream({
    start: (controller) => {
      let audioReader;
      let hasServerErrorPart = false;
      let lastServerError;
      let audioStopped = false;
      let connection;
      cleanup = (closeCode) => {
        if (audioReader != null) audioReader.cancel().catch(() => {
        });
        else audio.cancel().catch(() => {
        });
        connection == null ? void 0 : connection.close(closeCode);
      };
      const stopAudio = () => {
        audioStopped = true;
        if (audioReader != null) {
          audioReader.cancel().catch(() => {
          });
          audioReader = void 0;
        } else audio.cancel().catch(() => {
        });
      };
      const finishWithError = (error) => {
        if (finished) return;
        finished = true;
        cleanup();
        errorControllerWithGatewayError(controller, error, authMethod);
      };
      const sendAudio = async (socket) => {
        const reader = audio.getReader();
        audioReader = reader;
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done || finished) break;
            const bytes = typeof value === "string" ? convertBase64ToUint8Array(value) : value;
            for (let offset = 0; offset < bytes.length; offset += MAX_AUDIO_FRAME_BYTES) {
              if (finished) break;
              socket.send(bytes.subarray(offset, offset + MAX_AUDIO_FRAME_BYTES));
              await waitForWebSocketBufferDrain(socket);
            }
          }
        } finally {
          reader.releaseLock();
          if (audioReader === reader) audioReader = void 0;
        }
        if (!finished && !audioStopped) socket.send(JSON.stringify({ type: TRANSCRIPTION_STREAM_AUDIO_DONE_FRAME_TYPE }));
      };
      connection = connectToWebSocket({
        url,
        protocols,
        headers,
        webSocket,
        abortSignal,
        onAbort: (reason) => {
          if (finished) return;
          finished = true;
          cleanup();
          controller.error(reason);
        },
        onProcessingError: finishWithError,
        onOpen: (socket) => {
          socket.send(JSON.stringify(startFrame));
          sendAudio(socket).catch(finishWithError);
        },
        onMessageText: (text2) => {
          if (finished) return;
          const part = parseTranscriptionStreamPart(text2);
          if (part == null) return;
          if (part.type === "finish") {
            finished = true;
            controller.enqueue(part);
            controller.close();
            cleanup(1e3);
            return;
          }
          if (part.type === "error") {
            hasServerErrorPart = true;
            lastServerError = part.error;
            stopAudio();
          }
          controller.enqueue(part);
        },
        onSocketError: () => {
          finishWithError(new Error("Connection error on AI Gateway transcription stream"));
        },
        onClose: () => {
          if (hasServerErrorPart) {
            if (finished) return;
            createErrorFromServerErrorPart(lastServerError, authMethod).then(finishWithError);
            return;
          }
          finishWithError(new Error("AI Gateway transcription stream closed before a finish part was received"));
        }
      });
    },
    cancel: () => {
      if (finished) return;
      finished = true;
      cleanup();
    }
  });
}
var providerMetadataEntrySchema = z.object({}).catchall(z.unknown());
var gatewayTranscriptionWarningSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("unsupported"),
    feature: z.string(),
    details: z.string().optional()
  }),
  z.object({
    type: z.literal("compatibility"),
    feature: z.string(),
    details: z.string().optional()
  }),
  z.object({
    type: z.literal("deprecated"),
    setting: z.string(),
    message: z.string()
  }),
  z.object({
    type: z.literal("other"),
    message: z.string()
  })
]);
var gatewayTranscriptionResponseSchema = z.object({
  text: z.string(),
  segments: z.array(z.object({
    text: z.string(),
    startSecond: z.number(),
    endSecond: z.number()
  })).optional(),
  language: z.string().nullish(),
  durationInSeconds: z.number().nullish(),
  warnings: z.array(gatewayTranscriptionWarningSchema).optional(),
  usage: z.record(z.string(), z.json()).optional(),
  providerMetadata: z.record(z.string(), providerMetadataEntrySchema).optional()
});
async function errorControllerWithGatewayError(controller, error, authMethod) {
  controller.error(await asGatewayError(error, authMethod));
}
function getServerErrorMessage(error) {
  if (error != null && typeof error === "object" && "message" in error && typeof error.message === "string") return error.message;
  return getErrorMessage(error);
}
var SERVER_ERROR_STATUS_CODES = {
  authentication_error: 401,
  failed_dependency: 424,
  forbidden: 403,
  internal_server_error: 500,
  invalid_request_error: 400,
  model_not_found: 404,
  rate_limit_exceeded: 429
};
async function createErrorFromServerErrorPart(error, authMethod) {
  if (typeof error === "object" && error != null && "message" in error && typeof error.message === "string" && "type" in error && typeof error.type === "string" && error.type in SERVER_ERROR_STATUS_CODES) return createGatewayErrorFromResponse({
    response: { error: {
      message: error.message,
      type: error.type
    } },
    statusCode: SERVER_ERROR_STATUS_CODES[error.type],
    authMethod
  });
  return new Error(`AI Gateway transcription stream failed: ${getServerErrorMessage(error)}`);
}
var GatewayRealtimeModel = class {
  constructor(modelId, config) {
    this.specificationVersion = "v4";
    this.modelId = modelId;
    this.provider = config.provider;
    this.config = config;
  }
  /**
  * Mints a single-use, short-lived client secret (`vcst_`) the browser uses to
  * open the realtime WebSocket without ever holding the long-lived Gateway
  * credential. The customer's server calls this (via
  * `gateway.experimental_realtime.getToken`) and hands the returned token to
  * the browser, which connects with it through the `ai-gateway-auth.<token>`
  * subprotocol. `expiresAfterSeconds` is forwarded to the mint endpoint;
  * `sessionConfig` is intentionally unused here — it is applied later via the
  * normalized `session-update` event.
  */
  async doCreateClientSecret(options) {
    const secret = await this.config.createClientSecret({
      modelId: this.modelId,
      ...(options == null ? void 0 : options.expiresAfterSeconds) != null && { expiresAfterSeconds: options.expiresAfterSeconds }
    });
    return {
      token: secret.token,
      url: toGatewayRealtimeUrl(this.config.baseURL, this.modelId),
      ...secret.expiresAt != null && { expiresAt: secret.expiresAt }
    };
  }
  getWebSocketConfig(options) {
    return {
      url: options.url,
      protocols: getGatewayRealtimeProtocols(options.token, { teamIdOrSlug: this.config.teamIdOrSlug })
    };
  }
  parseServerEvent(raw) {
    return raw;
  }
  serializeClientEvent(event) {
    return event;
  }
  buildSessionConfig(config) {
    return config;
  }
};
function toGatewayRealtimeUrl(baseURL, modelId) {
  const url = new URL(`${baseURL.replace(/^http/, "ws")}/realtime-model`);
  url.searchParams.set("ai-model-id", modelId);
  return url.toString();
}
var jsonObjectSchema = z.record(z.string(), z.unknown());
var browserbaseFetchInputSchema = lazySchema(() => zodSchema(z.object({
  url: z.string().url().describe("URL of the page to fetch."),
  allow_redirects: z.boolean().optional().describe("Whether to follow HTTP redirects (default: false)."),
  allow_insecure_ssl: z.boolean().optional().describe("Whether to bypass TLS certificate verification (default: false). Only use for trusted hosts."),
  proxies: z.boolean().optional().describe("Whether to route the request through Browserbase proxies (default: false)."),
  format: z.enum([
    "raw",
    "json",
    "markdown"
  ]).optional().describe("Output format. raw returns the response body unchanged, markdown returns page content as Markdown, and json returns structured content using schema."),
  schema: jsonObjectSchema.optional().describe("JSON Schema for structured extraction. Only use with format set to json.")
})));
var browserbaseFetchOutputSchema = lazySchema(() => zodSchema(z.union([z.object({
  id: z.string(),
  content: z.union([z.string(), jsonObjectSchema]),
  contentType: z.string(),
  encoding: z.string(),
  headers: z.record(z.string(), z.string()),
  statusCode: z.number()
}), z.object({
  error: z.enum([
    "api_error",
    "configuration_error",
    "execution_error",
    "invalid_input",
    "rate_limit",
    "timeout",
    "unknown"
  ]),
  statusCode: z.number().optional(),
  message: z.string()
})])));
var browserbaseFetchToolFactory = createProviderExecutedToolFactory({
  id: "gateway.browserbase_fetch",
  inputSchema: browserbaseFetchInputSchema,
  outputSchema: browserbaseFetchOutputSchema
});
var browserbaseFetch = (config = {}) => browserbaseFetchToolFactory(config);
var browserbaseSearchInputSchema = lazySchema(() => zodSchema(z.object({
  query: z.string().min(1).max(200).describe("Web search query. Must be between 1 and 200 characters."),
  num_results: z.number().int().min(1).max(25).optional().describe("Maximum number of results to return (1-25, default: 10).")
})));
var browserbaseSearchOutputSchema = lazySchema(() => zodSchema(z.union([z.object({
  query: z.string(),
  requestId: z.string(),
  results: z.array(z.object({
    id: z.string(),
    title: z.string(),
    url: z.string(),
    author: z.string().optional(),
    favicon: z.string().optional(),
    image: z.string().optional(),
    publishedDate: z.string().optional()
  }))
}), z.object({
  error: z.enum([
    "api_error",
    "configuration_error",
    "execution_error",
    "invalid_input",
    "rate_limit",
    "timeout",
    "unknown"
  ]),
  statusCode: z.number().optional(),
  message: z.string()
})])));
var browserbaseSearchToolFactory = createProviderExecutedToolFactory({
  id: "gateway.browserbase_search",
  inputSchema: browserbaseSearchInputSchema,
  outputSchema: browserbaseSearchOutputSchema
});
var browserbaseSearch = (config = {}) => browserbaseSearchToolFactory(config);
var exaSearchInputSchema = lazySchema(() => zodSchema(z.object({
  query: z.string().describe("Natural-language web search query. This is required."),
  type: z.enum([
    "auto",
    "fast",
    "instant"
  ]).optional().describe("Search method. Use auto for the default balance of speed and quality."),
  num_results: z.number().optional().describe("Maximum number of results to return (1-100, default: 10)."),
  category: z.enum([
    "company",
    "people",
    "research paper",
    "news",
    "personal site",
    "financial report"
  ]).optional().describe("Optional content category to focus results."),
  user_location: z.string().optional().describe("Two-letter ISO country code such as 'US'."),
  include_domains: z.array(z.string()).optional().describe("Only return results from these domains."),
  exclude_domains: z.array(z.string()).optional().describe("Exclude results from these domains."),
  start_published_date: z.string().optional().describe("Only return links published after this ISO 8601 date."),
  end_published_date: z.string().optional().describe("Only return links published before this ISO 8601 date."),
  contents: z.object({
    text: z.union([z.boolean(), z.object({
      max_characters: z.number().optional(),
      include_html_tags: z.boolean().optional(),
      verbosity: z.enum([
        "compact",
        "standard",
        "full"
      ]).optional(),
      include_sections: z.array(z.enum([
        "header",
        "navigation",
        "banner",
        "body",
        "sidebar",
        "footer",
        "metadata"
      ])).optional(),
      exclude_sections: z.array(z.enum([
        "header",
        "navigation",
        "banner",
        "body",
        "sidebar",
        "footer",
        "metadata"
      ])).optional()
    })]).optional(),
    highlights: z.union([z.boolean(), z.object({
      query: z.string().optional(),
      max_characters: z.number().optional()
    })]).optional(),
    max_age_hours: z.number().optional(),
    livecrawl_timeout: z.number().optional(),
    subpages: z.number().optional(),
    subpage_target: z.union([z.string(), z.array(z.string())]).optional(),
    extras: z.object({
      links: z.number().optional(),
      image_links: z.number().optional()
    }).optional()
  }).optional().describe("Controls extracted page content and freshness.")
})));
var exaSearchOutputSchema = lazySchema(() => zodSchema(z.union([z.object({
  requestId: z.string(),
  searchType: z.string().optional(),
  resolvedSearchType: z.string().optional(),
  results: z.array(z.object({
    title: z.string(),
    url: z.string(),
    id: z.string(),
    publishedDate: z.string().nullable().optional(),
    author: z.string().nullable().optional(),
    image: z.string().nullable().optional(),
    favicon: z.string().nullable().optional(),
    text: z.string().optional(),
    highlights: z.array(z.string()).optional(),
    highlightScores: z.array(z.number()).optional(),
    summary: z.string().optional(),
    subpages: z.array(z.any()).optional(),
    extras: z.object({
      links: z.array(z.string()).optional(),
      imageLinks: z.array(z.string()).optional()
    }).optional()
  })),
  costDollars: z.object({
    total: z.number().optional(),
    search: z.record(z.string(), z.number()).optional()
  }).optional()
}), z.object({
  error: z.enum([
    "api_error",
    "rate_limit",
    "timeout",
    "invalid_input",
    "configuration_error",
    "execution_error",
    "unknown"
  ]),
  statusCode: z.number().optional(),
  message: z.string()
})])));
var exaSearchToolFactory = createProviderExecutedToolFactory({
  id: "gateway.exa_search",
  inputSchema: exaSearchInputSchema,
  outputSchema: exaSearchOutputSchema
});
var exaSearch = (config = {}) => exaSearchToolFactory(config);
var parallelSearchInputSchema = lazySchema(() => zodSchema(z.object({
  objective: z.string().describe("Natural-language description of the web research goal, including source or freshness guidance and broader context from the task. Maximum 5000 characters."),
  search_queries: z.array(z.string()).optional().describe("Optional search queries to supplement the objective. Maximum 200 characters per query."),
  mode: z.enum(["one-shot", "agentic"]).optional().describe('Mode preset: "one-shot" for comprehensive results with longer excerpts (default), "agentic" for concise, token-efficient results for multi-step workflows.'),
  max_results: z.number().optional().describe("Maximum number of results to return (1-20). Defaults to 10 if not specified."),
  source_policy: z.object({
    include_domains: z.array(z.string()).optional().describe("Limit results to these domains. Use plain domain names only — e.g. example.com or sub.example.gov, or a bare extension like .edu. Do not include a scheme, path, or port (e.g. not https://example.com/page)."),
    exclude_domains: z.array(z.string()).optional().describe("Exclude results from these domains. Use plain domain names only — e.g. example.com or sub.example.gov, or a bare extension like .edu. Do not include a scheme, path, or port (e.g. not https://example.com/page)."),
    after_date: z.string().optional().describe("Only include results published after this date. Use an ISO 8601 calendar date formatted YYYY-MM-DD (e.g. 2025-01-01); do not include a time.")
  }).optional().describe("Source policy for controlling which domains to include/exclude and freshness."),
  excerpts: z.object({
    max_chars_per_result: z.number().optional().describe("Maximum characters per result."),
    max_chars_total: z.number().optional().describe("Maximum total characters across all results.")
  }).optional().describe("Excerpt configuration for controlling result length."),
  fetch_policy: z.object({ max_age_seconds: z.number().optional().describe("Maximum age in seconds for cached content. Set to 0 to always fetch fresh content.") }).optional().describe("Fetch policy for controlling content freshness.")
})));
var parallelSearchOutputSchema = lazySchema(() => zodSchema(z.union([z.object({
  searchId: z.string(),
  results: z.array(z.object({
    url: z.string(),
    title: z.string(),
    excerpt: z.string(),
    publishDate: z.string().nullable().optional(),
    relevanceScore: z.number().optional()
  }))
}), z.object({
  error: z.enum([
    "api_error",
    "rate_limit",
    "timeout",
    "invalid_input",
    "configuration_error",
    "unknown"
  ]),
  statusCode: z.number().optional(),
  message: z.string()
})])));
var parallelSearchToolFactory = createProviderExecutedToolFactory({
  id: "gateway.parallel_search",
  inputSchema: parallelSearchInputSchema,
  outputSchema: parallelSearchOutputSchema
});
var parallelSearch = (config = {}) => parallelSearchToolFactory(config);
var perplexitySearchInputSchema = lazySchema(() => zodSchema(z.object({
  query: z.union([z.string(), z.array(z.string())]).describe("Search query (string) or multiple queries (array of up to 5 strings). Multi-query searches return combined results from all queries."),
  max_results: z.number().optional().describe("Maximum number of search results to return (1-20, default: 10)"),
  max_tokens_per_page: z.number().optional().describe("Maximum number of tokens to extract per search result page (256-2048, default: 2048)"),
  max_tokens: z.number().optional().describe("Maximum total tokens across all search results (default: 25000, max: 1000000)"),
  country: z.string().optional().describe("Two-letter ISO 3166-1 alpha-2 country code for regional search results (e.g., 'US', 'GB', 'FR')"),
  search_domain_filter: z.array(z.string()).optional().describe("List of domains to include or exclude from search results (max 20). To include: ['nature.com', 'science.org']. To exclude: ['-example.com', '-spam.net']"),
  search_language_filter: z.array(z.string()).optional().describe("List of ISO 639-1 language codes to filter results (max 10, lowercase). Examples: ['en', 'fr', 'de']"),
  search_after_date: z.string().optional().describe("Include only results published after this date. Format: 'MM/DD/YYYY' (e.g., '3/1/2025'). Cannot be used with search_recency_filter."),
  search_before_date: z.string().optional().describe("Include only results published before this date. Format: 'MM/DD/YYYY' (e.g., '3/15/2025'). Cannot be used with search_recency_filter."),
  last_updated_after_filter: z.string().optional().describe("Include only results last updated after this date. Format: 'MM/DD/YYYY' (e.g., '3/1/2025'). Cannot be used with search_recency_filter."),
  last_updated_before_filter: z.string().optional().describe("Include only results last updated before this date. Format: 'MM/DD/YYYY' (e.g., '3/15/2025'). Cannot be used with search_recency_filter."),
  search_recency_filter: z.enum([
    "day",
    "week",
    "month",
    "year"
  ]).optional().describe("Filter results by relative time period. Cannot be used with search_after_date or search_before_date.")
})));
var perplexitySearchOutputSchema = lazySchema(() => zodSchema(z.union([z.object({
  results: z.array(z.object({
    title: z.string(),
    url: z.string(),
    snippet: z.string(),
    date: z.string().optional(),
    lastUpdated: z.string().optional()
  })),
  id: z.string()
}), z.object({
  error: z.enum([
    "api_error",
    "rate_limit",
    "timeout",
    "invalid_input",
    "unknown"
  ]),
  statusCode: z.number().optional(),
  message: z.string()
})])));
var perplexitySearchToolFactory = createProviderExecutedToolFactory({
  id: "gateway.perplexity_search",
  inputSchema: perplexitySearchInputSchema,
  outputSchema: perplexitySearchOutputSchema
});
var perplexitySearch = (config = {}) => perplexitySearchToolFactory(config);
var takoDataSourceInputSchema = z.object({
  count: z.number().optional().describe("Maximum number of data results to return (1-20). When include_contents is true, each additional result adds its own data surcharge."),
  include_contents: z.boolean().optional().describe("Inline rows for each data result. This adds a data surcharge based on row count and dataset source. To estimate cost, search with include_contents disabled and inspect cards.content.export_pricing. This applies to every returned card; limit sources.data.count and sources.data.max_rows to control cost."),
  mode: z.enum(["inline", "url"]).optional().describe("Requested data delivery mode. Search card data is always inline."),
  content_format: z.enum([
    "card_json",
    "csv",
    "json_compact",
    "json_records"
  ]).optional().describe("Serialization for inlined card data."),
  max_rows: z.number().optional().describe("Maximum rows to inline per result. Omit to use the allowance in cards.content.export_pricing. A data surcharge applies per 1,000 exported rows; lower values reduce cost."),
  node_ids: z.array(z.string()).optional().describe("Data Graph node IDs to prioritize. Maximum 20."),
  strict: z.boolean().optional().describe("Only return cards matching node_ids. Requires a non-empty node_ids.")
});
var takoWebSourceInputSchema = z.object({
  count: z.number().optional().describe("Maximum number of web results to return (1-20)."),
  include_contents: z.boolean().optional().describe("Inline extracted web page text. This can add a data charge."),
  category: z.enum([
    "finance",
    "news",
    "sports"
  ]).optional().describe("Optional web-result category filter."),
  include_domains: z.array(z.string()).optional().describe("Only return results from these bare domains."),
  exclude_domains: z.array(z.string()).optional().describe("Exclude results from these bare domains."),
  snippet_max_chars: z.number().optional().describe("Maximum characters in each web-result snippet."),
  highlights: z.boolean().optional().describe("Include highlighted passages in web results. Defaults to true in AI Gateway."),
  article_content_max_chars: z.number().optional().describe("Maximum extracted characters per web page when including contents."),
  published_after: z.string().optional().describe("Keep results published on or after this ISO date (YYYY-MM-DD)."),
  published_before: z.string().optional().describe("Keep results published on or before this ISO date (YYYY-MM-DD).")
});
var takoSearchInputSchema = lazySchema(() => zodSchema(z.object({
  query: z.string().describe('Natural-language search query. Include the entity, metric, and time period. Quote a phrase to force it to one entity, for example "Tesla":PRODUCT price.'),
  effort: z.enum([
    "deep",
    "fast",
    "instant"
  ]).optional().describe("Search effort. fast is the balanced default, instant favors cached results and low latency, and deep broadens retrieval with reranking at higher cost and latency."),
  sources: z.object({
    data: takoDataSourceInputSchema.optional(),
    web: takoWebSourceInputSchema.optional()
  }).optional().describe("Sources to search. Omit to search both curated data and the web. When provided, only keys present are searched."),
  location: z.object({
    latitude: z.number().describe("Latitude between -90 and 90."),
    longitude: z.number().describe("Longitude between -180 and 180.")
  }).optional().describe("End-user coordinates for localized results."),
  country_code: z.string().optional().describe("Two-letter ISO 3166-1 country code, such as 'US'."),
  locale: z.string().optional().describe("BCP-47 locale, such as 'en-US'."),
  timezone: z.string().optional().describe("IANA timezone, such as 'America/New_York'."),
  output_settings: z.object({
    image_dark_mode: z.boolean().optional().describe("Render card preview images in dark mode."),
    force_refresh: z.boolean().optional().describe("Instant-effort only. Request a refreshed instant result.")
  }).optional().describe("Controls card rendering in the search response."),
  include_related: z.number().optional().describe("Maximum related search suggestions to include (1-20).")
})));
var takoDatasetCellSchema = z.union([
  z.boolean(),
  z.number(),
  z.string()
]).nullable();
var takoResultContentSchema = z.object({
  content_format: z.enum([
    "card_json",
    "csv",
    "json_compact",
    "json_records"
  ]).nullish(),
  cost: z.number().optional(),
  data: z.string().nullish(),
  records: z.array(z.record(z.string(), takoDatasetCellSchema)).nullish(),
  dataset: z.object({
    columns: z.array(z.object({
      name: z.string(),
      type: z.enum([
        "boolean",
        "date",
        "datetime",
        "number",
        "string"
      ]),
      unit: z.string().nullish()
    })),
    rows: z.array(z.array(takoDatasetCellSchema)),
    total_rows: z.number(),
    truncated: z.boolean(),
    ref: z.string(),
    sources: z.array(z.object({
      name: z.string(),
      index: z.enum(["data", "web"]).optional()
    })),
    provenance: z.enum(["query", "web_extraction"]).optional()
  }).nullish(),
  card_data: z.object({}).passthrough().nullish(),
  card_data_schema: z.object({}).passthrough().nullish(),
  url: z.string().nullish(),
  expires_at: z.string().nullish(),
  total_rows: z.number().nullish(),
  truncated: z.boolean().optional(),
  export_pricing: z.object({
    baseline_usd: z.number(),
    free_rows: z.number(),
    max_rows_ceiling: z.number(),
    row_cpm_usd: z.number()
  }).nullish(),
  manifest: z.array(z.object({
    dtype: z.enum([
      "boolean",
      "date",
      "datetime",
      "number",
      "string"
    ]).nullish(),
    entity: z.string().nullish(),
    metric: z.string().nullish(),
    name: z.string().nullish(),
    unit: z.string().nullish()
  })).nullish()
}).passthrough();
var takoCardSchema = z.object({
  card_id: z.string().nullish(),
  title: z.string().nullish(),
  description: z.string().nullish(),
  semantic_description: z.string().nullish(),
  webpage_url: z.string().nullish(),
  image_url: z.string().nullish(),
  embed_url: z.string().nullish(),
  sources: z.array(z.object({
    source_name: z.string().nullish(),
    source_description: z.string().nullish(),
    source_index: z.enum(["data", "web"]),
    source_text: z.string().nullish(),
    url: z.string().nullish()
  })).nullish(),
  methodologies: z.array(z.object({
    methodology_name: z.string().nullable(),
    methodology_description: z.string().nullable()
  })).nullish(),
  source_indexes: z.array(z.enum(["data", "web"])).nullish(),
  card_type: z.string().nullish(),
  relevance: z.enum([
    "High",
    "Low",
    "Medium"
  ]).nullish(),
  content: takoResultContentSchema.nullish(),
  exportable: z.boolean().optional(),
  nodes: z.array(z.object({
    id: z.string(),
    type: z.enum(["entity", "metric"]),
    name: z.string(),
    description: z.string().nullish()
  })).nullish(),
  metric_definitions: z.array(z.object({
    name: z.string(),
    definition: z.string()
  })).nullish(),
  data_freshness: z.object({
    coverage_end: z.string().nullish(),
    data_as_of: z.string().nullish(),
    last_updated: z.string().nullish()
  }).nullish()
}).passthrough();
var takoWebResultSchema = z.object({
  title: z.string(),
  url: z.string(),
  snippet: z.string().nullish(),
  source_name: z.string().nullish(),
  publish_date: z.string().nullish(),
  content: takoResultContentSchema.nullish()
}).passthrough();
var takoSearchOutputSchema = lazySchema(() => zodSchema(z.union([z.object({
  request_id: z.string(),
  cards: z.array(takoCardSchema).optional(),
  web_results: z.array(takoWebResultSchema).optional(),
  usage: z.object({
    total_cost_usd: z.number(),
    compute: z.object({ cost_usd: z.number() }).nullish(),
    data: z.object({
      cost_usd: z.number(),
      datasets: z.number()
    }).nullish()
  }).nullish(),
  related: z.array(z.object({}).passthrough()).nullish()
}).passthrough(), z.object({
  error: z.enum([
    "api_error",
    "configuration_error",
    "execution_error",
    "invalid_input",
    "rate_limit",
    "timeout",
    "unknown_tool"
  ]),
  statusCode: z.number().optional(),
  message: z.string()
})])));
var takoSearchToolFactory = createProviderExecutedToolFactory({
  id: "gateway.tako_search",
  inputSchema: takoSearchInputSchema,
  outputSchema: takoSearchOutputSchema
});
var takoSearch = (config = {}) => takoSearchToolFactory(config);
var gatewayTools = {
  /**
  * Fetch page content using Browserbase's lightweight Fetch API.
  *
  * Supports raw, Markdown, and schema-driven JSON output as well as redirects,
  * proxy routing, and TLS controls.
  */
  browserbaseFetch,
  /**
  * Search the web using Browserbase's Search API for fast, structured results.
  *
  * Returns titles, URLs, and available publication metadata without requiring
  * a browser session.
  */
  browserbaseSearch,
  /**
  * Search the web using Exa for current information and token-efficient
  * excerpts optimized for agent workflows.
  *
  * Supports search type, category, domain, date, location, and content
  * extraction controls.
  */
  exaSearch,
  /**
  * Search the web using Parallel AI's Search API for LLM-optimized excerpts.
  *
  * Takes a natural language objective and returns relevant excerpts,
  * replacing multiple keyword searches with a single call for broad
  * or complex queries. Supports different search types for depth vs
  * breadth tradeoffs.
  */
  parallelSearch,
  /**
  * Search the web using Perplexity's Search API for real-time information,
  * news, research papers, and articles.
  *
  * Provides ranked search results with advanced filtering options including
  * domain, language, date range, and recency filters.
  */
  perplexitySearch,
  /**
  * Search the web and Tako's curated knowledge graph in one call for
  * token-efficient web excerpts and structured data results grounded in
  * premium sources, each with an embed-ready visualization.
  *
  * Supports effort, per-source web and data controls, localization, and inline
  * contents for agents that need to reason over underlying data.
  */
  takoSearch
};
async function getVercelRequestId() {
  var _a3;
  return (_a3 = (0, import_oidc.getContext)().headers) == null ? void 0 : _a3["x-vercel-id"];
}
var VERSION2 = "4.0.104";
var AI_GATEWAY_PROTOCOL_VERSION = "0.0.1";
var gatewayClientSecretResponseSchema = z.object({
  token: z.string(),
  expiresAt: z.number().nullish()
});
function createGateway(options = {}) {
  let pendingMetadata = null;
  let metadataCache = null;
  const cacheRefreshMillis = options.metadataCacheRefreshMillis ?? 3e5;
  let lastFetchTime = 0;
  const baseURL = withoutTrailingSlash(options.baseURL) ?? "https://ai-gateway.vercel.sh/v4/ai";
  const createAuthHeaders = (auth) => withUserAgentSuffix({
    Authorization: `Bearer ${auth.token}`,
    "ai-gateway-protocol-version": AI_GATEWAY_PROTOCOL_VERSION,
    [GATEWAY_AUTH_METHOD_HEADER]: auth.authMethod,
    ...options.teamIdOrSlug != null ? { [VERCEL_AI_GATEWAY_TEAM_HEADER]: options.teamIdOrSlug } : {},
    ...options.headers
  }, `ai-sdk-gateway/${VERSION2}`);
  const getHeaders = async () => {
    try {
      return createAuthHeaders(await getGatewayAuthToken(options));
    } catch (error) {
      throw GatewayAuthenticationError.createContextualError({
        apiKeyProvided: false,
        oidcTokenProvided: false,
        statusCode: 401,
        cause: error
      });
    }
  };
  const getRealtimeAuthToken = async () => {
    try {
      return await getGatewayAuthToken(options);
    } catch (error) {
      throw GatewayAuthenticationError.createContextualError({
        apiKeyProvided: false,
        oidcTokenProvided: false,
        statusCode: 401,
        cause: error
      });
    }
  };
  const mintClientSecret = async (params) => {
    assertGatewayClientSecretServerEnvironment();
    const auth = await getRealtimeAuthToken();
    const headers = createAuthHeaders(auth);
    const url = new URL("/v1/realtime/client-secrets", baseURL).toString();
    try {
      const { value } = await postJsonToApi({
        url,
        headers,
        body: {
          model: params.modelId,
          ...params.routeKind != null && { routeKind: params.routeKind },
          ...params.expiresAfterSeconds != null && { expiresIn: params.expiresAfterSeconds }
        },
        successfulResponseHandler: createJsonResponseHandler(gatewayClientSecretResponseSchema),
        failedResponseHandler: createJsonErrorResponseHandler({
          errorSchema: z.any(),
          errorToMessage: (data) => getErrorMessage(data) ?? "unknown error"
        }),
        fetch: options.fetch
      });
      return {
        token: value.token,
        ...value.expiresAt != null && { expiresAt: value.expiresAt }
      };
    } catch (error) {
      throw await asGatewayError(error, await parseAuthMethod(headers));
    }
  };
  const createO11yHeaders = () => {
    const deploymentId = loadOptionalSetting({
      settingValue: void 0,
      environmentVariableName: "VERCEL_DEPLOYMENT_ID"
    });
    const environment = loadOptionalSetting({
      settingValue: void 0,
      environmentVariableName: "VERCEL_ENV"
    });
    const region = loadOptionalSetting({
      settingValue: void 0,
      environmentVariableName: "VERCEL_REGION"
    });
    const projectId = loadOptionalSetting({
      settingValue: void 0,
      environmentVariableName: "VERCEL_PROJECT_ID"
    });
    return async () => {
      const requestId = await getVercelRequestId();
      return {
        ...deploymentId && { "ai-o11y-deployment-id": deploymentId },
        ...environment && { "ai-o11y-environment": environment },
        ...region && { "ai-o11y-region": region },
        ...requestId && { "ai-o11y-request-id": requestId },
        ...projectId && { "ai-o11y-project-id": projectId }
      };
    };
  };
  const createLanguageModel = (modelId) => {
    return new GatewayLanguageModel(modelId, {
      provider: "gateway",
      baseURL,
      headers: getHeaders,
      fetch: options.fetch,
      o11yHeaders: createO11yHeaders()
    });
  };
  const createBatch = () => new GatewayBatch({
    provider: "gateway",
    baseURL,
    headers: getHeaders,
    fetch: options.fetch,
    o11yHeaders: createO11yHeaders()
  });
  const getAvailableModels = async () => {
    var _a3, _b;
    const now = ((_b = (_a3 = options._internal) == null ? void 0 : _a3.currentDate) == null ? void 0 : _b.call(_a3).getTime()) ?? Date.now();
    if (!pendingMetadata || now - lastFetchTime > cacheRefreshMillis) {
      lastFetchTime = now;
      pendingMetadata = new GatewayFetchMetadata({
        baseURL,
        headers: getHeaders,
        fetch: options.fetch
      }).getAvailableModels().then((metadata) => {
        metadataCache = metadata;
        return metadata;
      }).catch(async (error) => {
        throw await asGatewayError(error, await parseAuthMethod(await getHeaders()));
      });
    }
    return metadataCache ? Promise.resolve(metadataCache) : pendingMetadata;
  };
  const getCredits = async () => {
    return new GatewayFetchMetadata({
      baseURL,
      headers: getHeaders,
      fetch: options.fetch
    }).getCredits().catch(async (error) => {
      throw await asGatewayError(error, await parseAuthMethod(await getHeaders()));
    });
  };
  const getSpendReport = async (params) => {
    return new GatewaySpendReport({
      baseURL,
      headers: getHeaders,
      fetch: options.fetch
    }).getSpendReport(params).catch(async (error) => {
      throw await asGatewayError(error, await parseAuthMethod(await getHeaders()));
    });
  };
  const getGenerationInfo = async (params) => {
    return new GatewayGenerationInfoFetcher({
      baseURL,
      headers: getHeaders,
      fetch: options.fetch
    }).getGenerationInfo(params).catch(async (error) => {
      throw await asGatewayError(error, await parseAuthMethod(await getHeaders()));
    });
  };
  const provider = function(modelId) {
    if (new.target) throw new Error("The Gateway Provider model function cannot be called with the new keyword.");
    return createLanguageModel(modelId);
  };
  provider.specificationVersion = "v4";
  provider.getAvailableModels = getAvailableModels;
  provider.getCredits = getCredits;
  provider.getSpendReport = getSpendReport;
  provider.getGenerationInfo = getGenerationInfo;
  provider.imageModel = (modelId) => {
    return new GatewayImageModel(modelId, {
      provider: "gateway",
      baseURL,
      headers: getHeaders,
      fetch: options.fetch,
      o11yHeaders: createO11yHeaders()
    });
  };
  provider.languageModel = createLanguageModel;
  provider.experimental_batch = createBatch;
  const createEmbeddingModel = (modelId) => {
    return new GatewayEmbeddingModel(modelId, {
      provider: "gateway",
      baseURL,
      headers: getHeaders,
      fetch: options.fetch,
      o11yHeaders: createO11yHeaders()
    });
  };
  provider.embeddingModel = createEmbeddingModel;
  provider.textEmbeddingModel = createEmbeddingModel;
  provider.videoModel = (modelId) => {
    return new GatewayVideoModel(modelId, {
      provider: "gateway",
      baseURL,
      headers: getHeaders,
      fetch: options.fetch,
      o11yHeaders: createO11yHeaders()
    });
  };
  const createRerankingModel = (modelId) => {
    return new GatewayRerankingModel(modelId, {
      provider: "gateway",
      baseURL,
      headers: getHeaders,
      fetch: options.fetch,
      o11yHeaders: createO11yHeaders()
    });
  };
  provider.rerankingModel = createRerankingModel;
  provider.reranking = createRerankingModel;
  const createDecisionModel = (modelId) => {
    return new GatewayDecisionModel(modelId, {
      provider: "gateway",
      baseURL,
      headers: getHeaders,
      fetch: options.fetch,
      o11yHeaders: createO11yHeaders()
    });
  };
  provider.decisionModel = createDecisionModel;
  provider.decision = createDecisionModel;
  provider.evaluationModel = createDecisionModel;
  provider.evaluation = createDecisionModel;
  const createSpeechModel = (modelId) => {
    return new GatewaySpeechModel(modelId, {
      provider: "gateway",
      baseURL,
      headers: getHeaders,
      fetch: options.fetch,
      o11yHeaders: createO11yHeaders()
    });
  };
  provider.speechModel = createSpeechModel;
  provider.speech = createSpeechModel;
  const createTranscriptionModel = (modelId) => {
    return new GatewayTranscriptionModel(modelId, {
      provider: "gateway",
      baseURL,
      headers: getHeaders,
      fetch: options.fetch,
      o11yHeaders: createO11yHeaders(),
      webSocket: options.webSocket
    });
  };
  provider.transcriptionModel = createTranscriptionModel;
  provider.transcription = createTranscriptionModel;
  provider.experimental_transcription = Object.assign((modelId) => createTranscriptionModel(modelId), { getToken: async (tokenOptions) => {
    const secret = await mintClientSecret({
      modelId: tokenOptions.model,
      routeKind: "transcription",
      ...tokenOptions.expiresAfterSeconds != null && { expiresAfterSeconds: tokenOptions.expiresAfterSeconds }
    });
    return {
      token: secret.token,
      url: toGatewayTranscriptionUrl(baseURL, tokenOptions.model),
      ...secret.expiresAt != null && { expiresAt: secret.expiresAt }
    };
  } });
  const createRealtimeModel = (modelId) => new GatewayRealtimeModel(modelId, {
    provider: "gateway.realtime",
    baseURL,
    teamIdOrSlug: options.teamIdOrSlug,
    createClientSecret: mintClientSecret
  });
  provider.experimental_realtime = Object.assign((modelId) => createRealtimeModel(modelId), { getToken: async (tokenOptions) => {
    const { model: modelId, ...secretOptions } = tokenOptions;
    const secret = await createRealtimeModel(modelId).doCreateClientSecret(secretOptions);
    return {
      token: secret.token,
      url: secret.url,
      ...secret.expiresAt != null && { expiresAt: secret.expiresAt }
    };
  } });
  provider.chat = provider.languageModel;
  provider.embedding = provider.embeddingModel;
  provider.image = provider.imageModel;
  provider.video = provider.videoModel;
  provider.tools = gatewayTools;
  return provider;
}
var gateway = createGateway();
async function getGatewayAuthToken(options) {
  const apiKey = loadOptionalSetting({
    settingValue: options.apiKey,
    environmentVariableName: "AI_GATEWAY_API_KEY"
  });
  if (apiKey) return {
    token: apiKey,
    authMethod: "api-key"
  };
  return {
    token: await (0, import_oidc.getVercelOidcToken)(),
    authMethod: "oidc"
  };
}
function assertGatewayClientSecretServerEnvironment() {
  if (typeof globalThis.window !== "undefined") throw new Error("AI Gateway client secrets must be minted server-side: minting needs your Gateway credential, which must never reach the browser. Call gateway.experimental_realtime.getToken() or gateway.experimental_transcription.getToken() from your server and pass the returned token to the client.");
}

// node_modules/.pnpm/ai@7.0.128_zod@4.6.7/node_modules/ai/dist/index.js
var name$23 = "AI_InvalidArgumentError";
var marker$232 = `vercel.ai.error.${name$23}`;
var symbol$23 = Symbol.for(marker$232);
var InvalidArgumentError2 = class extends AISDKError {
  constructor({ parameter, value, message }) {
    super({
      name: name$23,
      message: `Invalid argument for parameter ${parameter}: ${message}`
    });
    this[symbol$23] = true;
    this.parameter = parameter;
    this.value = value;
  }
  static isInstance(error) {
    return AISDKError.hasMarker(error, marker$232);
  }
};
var name$222 = "AI_InvalidStreamPartError";
var marker$222 = `vercel.ai.error.${name$222}`;
var symbol$222 = Symbol.for(marker$222);
var name$21 = "AI_InvalidToolApprovalError";
var marker$21 = `vercel.ai.error.${name$21}`;
var symbol$21 = Symbol.for(marker$21);
var name$20 = "AI_InvalidToolApprovalSignatureError";
var marker$20 = `vercel.ai.error.${name$20}`;
var symbol$20 = Symbol.for(marker$20);
var name$19 = "AI_InvalidToolInputError";
var marker$19 = `vercel.ai.error.${name$19}`;
var symbol$19 = Symbol.for(marker$19);
var name$18 = "AI_ToolCallNotFoundForApprovalError";
var marker$18 = `vercel.ai.error.${name$18}`;
var symbol$18 = Symbol.for(marker$18);
var name$17 = "AI_MissingToolResultsError";
var marker$172 = `vercel.ai.error.${name$17}`;
var symbol$172 = Symbol.for(marker$172);
var name$162 = "AI_NoImageGeneratedError";
var marker$162 = `vercel.ai.error.${name$162}`;
var symbol$162 = Symbol.for(marker$162);
var name$152 = "AI_NoObjectGeneratedError";
var marker$152 = `vercel.ai.error.${name$152}`;
var symbol$152 = Symbol.for(marker$152);
var NoObjectGeneratedError = class extends AISDKError {
  constructor({ message = "No object generated.", cause, text: text2, response, usage, finishReason }) {
    super({
      name: name$152,
      message,
      cause
    });
    this[symbol$152] = true;
    this.text = text2;
    this.response = response;
    this.usage = usage;
    this.finishReason = finishReason;
  }
  static isInstance(error) {
    return AISDKError.hasMarker(error, marker$152);
  }
};
var name$142 = "AI_NoOutputGeneratedError";
var marker$142 = `vercel.ai.error.${name$142}`;
var symbol$142 = Symbol.for(marker$142);
var name$132 = "AI_NoSpeechGeneratedError";
var marker$132 = `vercel.ai.error.${name$132}`;
var symbol$132 = Symbol.for(marker$132);
var name$122 = "AI_NoTranscriptGeneratedError";
var marker$122 = `vercel.ai.error.${name$122}`;
var symbol$122 = Symbol.for(marker$122);
var name$112 = "AI_NoTranslationGeneratedError";
var marker$112 = `vercel.ai.error.${name$112}`;
var symbol$112 = Symbol.for(marker$112);
var name$102 = "AI_NoVideoGeneratedError";
var marker$102 = `vercel.ai.error.${name$102}`;
var symbol$103 = Symbol.for(marker$102);
var name$93 = "AI_NoSuchToolError";
var marker$93 = `vercel.ai.error.${name$93}`;
var symbol$93 = Symbol.for(marker$93);
var name$83 = "AI_StreamProviderError";
var marker$83 = `vercel.ai.error.${name$83}`;
var symbol$83 = Symbol.for(marker$83);
var name$73 = "AI_ToolCallRepairError";
var marker$73 = `vercel.ai.error.${name$73}`;
var symbol$73 = Symbol.for(marker$73);
var name$63 = "AI_ToolChoiceViolationError";
var marker$63 = `vercel.ai.error.${name$63}`;
var symbol$63 = Symbol.for(marker$63);
var name$53 = "AI_UIMessageStreamError";
var marker$53 = `vercel.ai.error.${name$53}`;
var symbol$53 = Symbol.for(marker$53);
var UIMessageStreamError = class extends AISDKError {
  constructor({ chunkType, chunkId, message }) {
    super({
      name: name$53,
      message
    });
    this[symbol$53] = true;
    this.chunkType = chunkType;
    this.chunkId = chunkId;
  }
  static isInstance(error) {
    return AISDKError.hasMarker(error, marker$53);
  }
};
var name$43 = "AI_InvalidDataContentError";
var marker$43 = `vercel.ai.error.${name$43}`;
var symbol$43 = Symbol.for(marker$43);
var name$33 = "AI_InvalidMessageRoleError";
var marker$33 = `vercel.ai.error.${name$33}`;
var symbol$33 = Symbol.for(marker$33);
var name$24 = "AI_MessageConversionError";
var marker$24 = `vercel.ai.error.${name$24}`;
var symbol$24 = Symbol.for(marker$24);
var name$110 = "AI_RetryError";
var marker$110 = `vercel.ai.error.${name$110}`;
var symbol$110 = Symbol.for(marker$110);
var VERSION3 = "7.0.128";
var download = async ({ url, maxBytes, abortSignal }) => {
  const urlText = url.toString();
  try {
    const headers = withUserAgentSuffix({}, `ai-sdk/${VERSION3}`, getRuntimeEnvironmentUserAgent());
    const response = await fetchUntrustedUrl({
      url: urlText,
      headers,
      abortSignal
    });
    if (!response.ok) {
      await cancelResponseBody(response);
      throw new DownloadError({
        url: urlText,
        statusCode: response.status,
        statusText: response.statusText
      });
    }
    return {
      data: await readResponseWithSizeLimit({
        response,
        url: urlText,
        maxBytes: maxBytes ?? DEFAULT_MAX_DOWNLOAD_SIZE
      }),
      mediaType: response.headers.get("content-type") ?? void 0
    };
  } catch (error) {
    if (DownloadError.isInstance(error)) throw error;
    throw new DownloadError({
      url: urlText,
      cause: error
    });
  }
};
function mergeObjects(base, overrides) {
  if (base === void 0 && overrides === void 0) return;
  if (base === void 0) return overrides;
  if (overrides === void 0) return base;
  const result = { ...base };
  for (const key in overrides) {
    if (key === "__proto__" || key === "constructor" || key === "prototype") continue;
    if (Object.prototype.hasOwnProperty.call(overrides, key)) {
      const overridesValue = overrides[key];
      if (overridesValue === void 0) continue;
      const baseValue = key in base ? base[key] : void 0;
      const isSourceObject = overridesValue !== null && typeof overridesValue === "object" && !Array.isArray(overridesValue) && !(overridesValue instanceof Date) && !(overridesValue instanceof RegExp);
      const isTargetObject = baseValue !== null && baseValue !== void 0 && typeof baseValue === "object" && !Array.isArray(baseValue) && !(baseValue instanceof Date) && !(baseValue instanceof RegExp);
      if (isSourceObject && isTargetObject) result[key] = mergeObjects(baseValue, overridesValue);
      else result[key] = overridesValue;
    }
  }
  return result;
}
var z2 = {
  array,
  boolean,
  custom,
  discriminatedUnion,
  enum: _enum,
  instanceof: _instanceof,
  lazy,
  literal,
  looseObject,
  never,
  null: _null,
  number,
  object,
  record,
  string,
  union,
  unknown
};
var jsonValueSchema = z2.lazy(() => z2.union([
  z2.null(),
  z2.string(),
  z2.number(),
  z2.boolean(),
  z2.record(z2.string(), jsonValueSchema.optional()),
  z2.array(jsonValueSchema)
]));
var providerMetadataSchema = z2.record(z2.string(), z2.record(z2.string(), jsonValueSchema.optional()));
var fileInlineDataSchema = z2.union([
  z2.string(),
  z2.instanceof(Uint8Array),
  z2.instanceof(ArrayBuffer),
  z2.custom(isBuffer, { message: "Must be a Buffer" })
]);
var providerReferenceSchema$1 = z2.record(z2.string(), z2.string());
var textPartSchema = z2.object({
  type: z2.literal("text"),
  text: z2.string(),
  providerOptions: providerMetadataSchema.optional()
});
var imagePartSchema = z2.object({
  type: z2.literal("image"),
  image: z2.union([
    fileInlineDataSchema,
    z2.instanceof(URL),
    providerReferenceSchema$1
  ]),
  mediaType: z2.string().optional(),
  providerOptions: providerMetadataSchema.optional()
});
var taggedFileDataSchema = z2.discriminatedUnion("type", [
  z2.object({
    type: z2.literal("data"),
    data: fileInlineDataSchema
  }),
  z2.object({
    type: z2.literal("url"),
    url: z2.instanceof(URL)
  }),
  z2.object({
    type: z2.literal("reference"),
    reference: providerReferenceSchema$1
  }),
  z2.object({
    type: z2.literal("text"),
    text: z2.string()
  })
]);
var taggedReasoningFileDataSchema = z2.discriminatedUnion("type", [z2.object({
  type: z2.literal("data"),
  data: fileInlineDataSchema
}), z2.object({
  type: z2.literal("url"),
  url: z2.instanceof(URL)
})]);
var filePartSchema = z2.object({
  type: z2.literal("file"),
  data: z2.union([
    taggedFileDataSchema,
    fileInlineDataSchema,
    z2.instanceof(URL),
    providerReferenceSchema$1
  ]),
  filename: z2.string().optional(),
  mediaType: z2.string(),
  providerOptions: providerMetadataSchema.optional()
});
var reasoningPartSchema = z2.object({
  type: z2.literal("reasoning"),
  text: z2.string(),
  providerOptions: providerMetadataSchema.optional()
});
var customPartSchema = z2.object({
  type: z2.literal("custom"),
  kind: z2.string().transform((value) => value),
  providerOptions: providerMetadataSchema.optional()
});
var reasoningFilePartSchema = z2.object({
  type: z2.literal("reasoning-file"),
  data: z2.union([
    taggedReasoningFileDataSchema,
    fileInlineDataSchema,
    z2.instanceof(URL)
  ]),
  mediaType: z2.string(),
  providerOptions: providerMetadataSchema.optional()
});
var toolCallPartSchema = z2.object({
  type: z2.literal("tool-call"),
  toolCallId: z2.string(),
  toolName: z2.string(),
  input: z2.unknown(),
  providerOptions: providerMetadataSchema.optional(),
  providerExecuted: z2.boolean().optional()
});
var outputSchema = z2.discriminatedUnion("type", [
  z2.object({
    type: z2.literal("text"),
    value: z2.string(),
    providerOptions: providerMetadataSchema.optional()
  }),
  z2.object({
    type: z2.literal("json"),
    value: jsonValueSchema,
    providerOptions: providerMetadataSchema.optional()
  }),
  z2.object({
    type: z2.literal("execution-denied"),
    reason: z2.string().optional(),
    providerOptions: providerMetadataSchema.optional()
  }),
  z2.object({
    type: z2.literal("error-text"),
    value: z2.string(),
    providerOptions: providerMetadataSchema.optional()
  }),
  z2.object({
    type: z2.literal("error-json"),
    value: jsonValueSchema,
    providerOptions: providerMetadataSchema.optional()
  }),
  z2.object({
    type: z2.literal("content"),
    value: z2.array(z2.union([
      z2.object({
        type: z2.literal("text"),
        text: z2.string(),
        providerOptions: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("file"),
        data: taggedFileDataSchema,
        mediaType: z2.string(),
        filename: z2.string().optional(),
        providerOptions: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("file-data"),
        data: z2.string(),
        mediaType: z2.string(),
        filename: z2.string().optional(),
        providerOptions: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("file-url"),
        url: z2.string(),
        mediaType: z2.string().optional(),
        providerOptions: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("file-id"),
        fileId: z2.union([z2.string(), z2.record(z2.string(), z2.string())]),
        providerOptions: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("file-reference"),
        providerReference: z2.record(z2.string(), z2.string()),
        providerOptions: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("image-data"),
        data: z2.string(),
        mediaType: z2.string(),
        providerOptions: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("image-url"),
        url: z2.string(),
        providerOptions: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("image-file-id"),
        fileId: z2.union([z2.string(), z2.record(z2.string(), z2.string())]),
        providerOptions: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("image-file-reference"),
        providerReference: z2.record(z2.string(), z2.string()),
        providerOptions: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("custom"),
        providerOptions: providerMetadataSchema.optional()
      })
    ]))
  })
]);
var toolResultPartSchema = z2.object({
  type: z2.literal("tool-result"),
  toolCallId: z2.string(),
  toolName: z2.string(),
  output: outputSchema,
  providerOptions: providerMetadataSchema.optional()
});
var toolApprovalRequestSchema = z2.object({
  type: z2.literal("tool-approval-request"),
  approvalId: z2.string(),
  toolCallId: z2.string(),
  reason: z2.string().optional(),
  isAutomatic: z2.boolean().optional(),
  signature: z2.string().optional(),
  inputSchemaInput: z2.unknown().optional()
});
var toolApprovalResponseSchema = z2.object({
  type: z2.literal("tool-approval-response"),
  approvalId: z2.string(),
  approved: z2.boolean(),
  reason: z2.string().optional()
});
var systemModelMessageSchema = z2.object({
  role: z2.literal("system"),
  content: z2.string(),
  providerOptions: providerMetadataSchema.optional()
});
var userModelMessageSchema = z2.object({
  role: z2.literal("user"),
  content: z2.union([z2.string(), z2.array(z2.union([
    textPartSchema,
    imagePartSchema,
    filePartSchema
  ]))]),
  providerOptions: providerMetadataSchema.optional()
});
var assistantModelMessageSchema = z2.object({
  role: z2.literal("assistant"),
  content: z2.union([z2.string(), z2.array(z2.union([
    textPartSchema,
    customPartSchema,
    filePartSchema,
    reasoningPartSchema,
    reasoningFilePartSchema,
    toolCallPartSchema,
    toolResultPartSchema,
    toolApprovalRequestSchema
  ]))]),
  providerOptions: providerMetadataSchema.optional()
});
var toolModelMessageSchema = z2.object({
  role: z2.literal("tool"),
  content: z2.array(z2.union([toolResultPartSchema, toolApprovalResponseSchema])),
  providerOptions: providerMetadataSchema.optional()
});
var modelMessageSchema = z2.union([
  systemModelMessageSchema,
  userModelMessageSchema,
  assistantModelMessageSchema,
  toolModelMessageSchema
]);
var toolSearchSymbol = Symbol.for("vercel.ai.toolSearch");
var toolSearchFunctionSymbol = Symbol.for("vercel.ai.toolSearch.search");
var toolSearchMaxResultsSymbol = Symbol.for("vercel.ai.toolSearch.maxResults");
function fixJson(input) {
  const stack = ["ROOT"];
  let lastValidIndex = -1;
  let literalStart = null;
  let unicodeEscapeDigits = 0;
  function isHexDigit(char) {
    return char >= "0" && char <= "9" || char >= "A" && char <= "F" || char >= "a" && char <= "f";
  }
  function processValueStart(char, i, swapState) {
    switch (char) {
      case '"':
        lastValidIndex = i;
        stack.pop();
        stack.push(swapState);
        stack.push("INSIDE_STRING");
        break;
      case "f":
      case "t":
      case "n":
        lastValidIndex = i;
        literalStart = i;
        stack.pop();
        stack.push(swapState);
        stack.push("INSIDE_LITERAL");
        break;
      case "-":
        stack.pop();
        stack.push(swapState);
        stack.push("INSIDE_NUMBER");
        break;
      case "0":
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
        lastValidIndex = i;
        stack.pop();
        stack.push(swapState);
        stack.push("INSIDE_NUMBER");
        break;
      case "{":
        lastValidIndex = i;
        stack.pop();
        stack.push(swapState);
        stack.push("INSIDE_OBJECT_START");
        break;
      case "[":
        lastValidIndex = i;
        stack.pop();
        stack.push(swapState);
        stack.push("INSIDE_ARRAY_START");
    }
  }
  function processAfterObjectValue(char, i) {
    switch (char) {
      case ",":
        stack.pop();
        stack.push("INSIDE_OBJECT_AFTER_COMMA");
        break;
      case "}":
        lastValidIndex = i;
        stack.pop();
    }
  }
  function processAfterArrayValue(char, i) {
    switch (char) {
      case ",":
        stack.pop();
        stack.push("INSIDE_ARRAY_AFTER_COMMA");
        break;
      case "]":
        lastValidIndex = i;
        stack.pop();
    }
  }
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    switch (stack[stack.length - 1]) {
      case "ROOT":
        processValueStart(char, i, "FINISH");
        break;
      case "INSIDE_OBJECT_START":
        switch (char) {
          case '"':
            stack.pop();
            stack.push("INSIDE_OBJECT_KEY");
            break;
          case "}":
            lastValidIndex = i;
            stack.pop();
        }
        break;
      case "INSIDE_OBJECT_AFTER_COMMA":
        switch (char) {
          case '"':
            stack.pop();
            stack.push("INSIDE_OBJECT_KEY");
        }
        break;
      case "INSIDE_OBJECT_KEY":
        switch (char) {
          case '"':
            stack.pop();
            stack.push("INSIDE_OBJECT_AFTER_KEY");
        }
        break;
      case "INSIDE_OBJECT_AFTER_KEY":
        switch (char) {
          case ":":
            stack.pop();
            stack.push("INSIDE_OBJECT_BEFORE_VALUE");
        }
        break;
      case "INSIDE_OBJECT_BEFORE_VALUE":
        processValueStart(char, i, "INSIDE_OBJECT_AFTER_VALUE");
        break;
      case "INSIDE_OBJECT_AFTER_VALUE":
        processAfterObjectValue(char, i);
        break;
      case "INSIDE_STRING":
        switch (char) {
          case '"':
            stack.pop();
            lastValidIndex = i;
            break;
          case "\\":
            stack.push("INSIDE_STRING_ESCAPE");
            break;
          default:
            lastValidIndex = i;
        }
        break;
      case "INSIDE_ARRAY_START":
        switch (char) {
          case "]":
            lastValidIndex = i;
            stack.pop();
            break;
          default:
            lastValidIndex = i;
            processValueStart(char, i, "INSIDE_ARRAY_AFTER_VALUE");
        }
        break;
      case "INSIDE_ARRAY_AFTER_VALUE":
        switch (char) {
          case ",":
            stack.pop();
            stack.push("INSIDE_ARRAY_AFTER_COMMA");
            break;
          case "]":
            lastValidIndex = i;
            stack.pop();
            break;
          default:
            lastValidIndex = i;
        }
        break;
      case "INSIDE_ARRAY_AFTER_COMMA":
        processValueStart(char, i, "INSIDE_ARRAY_AFTER_VALUE");
        break;
      case "INSIDE_STRING_ESCAPE":
        stack.pop();
        if (char === "u") {
          unicodeEscapeDigits = 0;
          stack.push("INSIDE_STRING_UNICODE_ESCAPE");
        } else lastValidIndex = i;
        break;
      case "INSIDE_STRING_UNICODE_ESCAPE":
        if (isHexDigit(char)) {
          unicodeEscapeDigits++;
          if (unicodeEscapeDigits === 4) {
            stack.pop();
            lastValidIndex = i;
          }
        }
        break;
      case "INSIDE_NUMBER":
        switch (char) {
          case "0":
          case "1":
          case "2":
          case "3":
          case "4":
          case "5":
          case "6":
          case "7":
          case "8":
          case "9":
            lastValidIndex = i;
            break;
          case "e":
          case "E":
          case "-":
          case ".":
            break;
          case ",":
            stack.pop();
            if (stack[stack.length - 1] === "INSIDE_ARRAY_AFTER_VALUE") processAfterArrayValue(char, i);
            if (stack[stack.length - 1] === "INSIDE_OBJECT_AFTER_VALUE") processAfterObjectValue(char, i);
            break;
          case "}":
            stack.pop();
            if (stack[stack.length - 1] === "INSIDE_OBJECT_AFTER_VALUE") processAfterObjectValue(char, i);
            break;
          case "]":
            stack.pop();
            if (stack[stack.length - 1] === "INSIDE_ARRAY_AFTER_VALUE") processAfterArrayValue(char, i);
            break;
          default:
            stack.pop();
        }
        break;
      case "INSIDE_LITERAL": {
        const partialLiteral = input.substring(literalStart, i + 1);
        if (!"false".startsWith(partialLiteral) && !"true".startsWith(partialLiteral) && !"null".startsWith(partialLiteral)) {
          stack.pop();
          if (stack[stack.length - 1] === "INSIDE_OBJECT_AFTER_VALUE") processAfterObjectValue(char, i);
          else if (stack[stack.length - 1] === "INSIDE_ARRAY_AFTER_VALUE") processAfterArrayValue(char, i);
        } else lastValidIndex = i;
        break;
      }
    }
  }
  let result = input.slice(0, lastValidIndex + 1);
  for (let i = stack.length - 1; i >= 0; i--) switch (stack[i]) {
    case "INSIDE_STRING":
      result += '"';
      break;
    case "INSIDE_OBJECT_KEY":
    case "INSIDE_OBJECT_AFTER_KEY":
    case "INSIDE_OBJECT_AFTER_COMMA":
    case "INSIDE_OBJECT_START":
    case "INSIDE_OBJECT_BEFORE_VALUE":
    case "INSIDE_OBJECT_AFTER_VALUE":
      result += "}";
      break;
    case "INSIDE_ARRAY_START":
    case "INSIDE_ARRAY_AFTER_COMMA":
    case "INSIDE_ARRAY_AFTER_VALUE":
      result += "]";
      break;
    case "INSIDE_LITERAL": {
      const partialLiteral = input.substring(literalStart, input.length);
      if ("true".startsWith(partialLiteral)) result += "true".slice(partialLiteral.length);
      else if ("false".startsWith(partialLiteral)) result += "false".slice(partialLiteral.length);
      else if ("null".startsWith(partialLiteral)) result += "null".slice(partialLiteral.length);
    }
  }
  return result;
}
async function parsePartialJson(jsonText) {
  if (jsonText === void 0) return {
    value: void 0,
    state: "undefined-input"
  };
  let result = await safeParseJSON({ text: jsonText });
  if (result.success) return {
    value: result.value,
    state: "successful-parse"
  };
  result = await safeParseJSON({ text: fixJson(jsonText) });
  if (result.success) return {
    value: result.value,
    state: "repaired-parse"
  };
  return {
    value: void 0,
    state: "failed-parse"
  };
}
var output_exports = __exportAll({
  array: () => array$1,
  choice: () => choice,
  json: () => json2,
  object: () => object$1,
  text: () => text
});
var text = () => ({
  name: "text",
  responseFormat: Promise.resolve({ type: "text" }),
  async parseCompleteOutput({ text: text2 }) {
    return text2;
  },
  async parsePartialOutput({ text: text2 }) {
    return { partial: text2 };
  },
  createElementStreamTransform() {
  }
});
var object$1 = ({ schema: inputSchema, name: name5, description }) => {
  const schema = asSchema(inputSchema);
  return {
    name: "object",
    responseFormat: resolve(schema.jsonSchema).then((jsonSchema2) => ({
      type: "json",
      schema: jsonSchema2,
      ...name5 != null && { name: name5 },
      ...description != null && { description }
    })),
    async parseCompleteOutput({ text: text2 }, context) {
      const parseResult = await safeParseJSON({ text: text2 });
      if (!parseResult.success) throw new NoObjectGeneratedError({
        message: "No object generated: could not parse the response.",
        cause: parseResult.error,
        text: text2,
        response: context.response,
        usage: context.usage,
        finishReason: context.finishReason
      });
      const validationResult = await safeValidateTypes({
        value: parseResult.value,
        schema
      });
      if (!validationResult.success) throw new NoObjectGeneratedError({
        message: "No object generated: response did not match schema.",
        cause: validationResult.error,
        text: text2,
        response: context.response,
        usage: context.usage,
        finishReason: context.finishReason
      });
      return validationResult.value;
    },
    async parsePartialOutput({ text: text2 }) {
      const result = await parsePartialJson(text2);
      switch (result.state) {
        case "failed-parse":
        case "undefined-input":
          return;
        case "repaired-parse":
        case "successful-parse":
          return { partial: result.value };
      }
    },
    createElementStreamTransform() {
    }
  };
};
var array$1 = ({ element: inputElementSchema, minItems, maxItems, name: name5, description }) => {
  validateArrayBound({
    name: "minItems",
    value: minItems
  });
  validateArrayBound({
    name: "maxItems",
    value: maxItems
  });
  if (minItems != null && maxItems != null && minItems > maxItems) throw new InvalidArgumentError2({
    parameter: "minItems",
    value: minItems,
    message: "minItems must be less than or equal to maxItems"
  });
  const elementSchema = asSchema(inputElementSchema);
  return {
    name: "array",
    responseFormat: resolve(elementSchema.jsonSchema).then((jsonSchema2) => {
      const { $schema: _$schema, definitions, $defs, ...itemSchema } = jsonSchema2;
      return {
        type: "json",
        schema: {
          $schema: "http://json-schema.org/draft-07/schema#",
          ...definitions != null && { definitions },
          ...$defs != null && { $defs },
          type: "object",
          properties: { elements: {
            type: "array",
            items: itemSchema,
            ...minItems != null && { minItems },
            ...maxItems != null && { maxItems }
          } },
          required: ["elements"],
          additionalProperties: false
        },
        ...name5 != null && { name: name5 },
        ...description != null && { description }
      };
    }),
    async parseCompleteOutput({ text: text2 }, context) {
      const parseResult = await safeParseJSON({ text: text2 });
      if (!parseResult.success) throw new NoObjectGeneratedError({
        message: "No object generated: could not parse the response.",
        cause: parseResult.error,
        text: text2,
        response: context.response,
        usage: context.usage,
        finishReason: context.finishReason
      });
      const outerValue = parseResult.value;
      if (outerValue == null || typeof outerValue !== "object" || !("elements" in outerValue) || !Array.isArray(outerValue.elements)) throw new NoObjectGeneratedError({
        message: "No object generated: response did not match schema.",
        cause: new TypeValidationError({
          value: outerValue,
          cause: "response must be an object with an elements array"
        }),
        text: text2,
        response: context.response,
        usage: context.usage,
        finishReason: context.finishReason
      });
      const lengthValidationError = getArrayLengthValidationError({
        value: outerValue.elements,
        minItems,
        maxItems
      });
      if (lengthValidationError != null) throw new NoObjectGeneratedError({
        message: "No object generated: response did not match schema.",
        cause: lengthValidationError,
        text: text2,
        response: context.response,
        usage: context.usage,
        finishReason: context.finishReason
      });
      const validatedElements = [];
      for (const element of outerValue.elements) {
        const validationResult = await safeValidateTypes({
          value: element,
          schema: elementSchema
        });
        if (!validationResult.success) throw new NoObjectGeneratedError({
          message: "No object generated: response did not match schema.",
          cause: validationResult.error,
          text: text2,
          response: context.response,
          usage: context.usage,
          finishReason: context.finishReason
        });
        validatedElements.push(validationResult.value);
      }
      return validatedElements;
    },
    async parsePartialOutput({ text: text2 }) {
      const result = await parsePartialJson(text2);
      switch (result.state) {
        case "failed-parse":
        case "undefined-input":
          return;
        case "repaired-parse":
        case "successful-parse": {
          const outerValue = result.value;
          if (outerValue == null || typeof outerValue !== "object" || !("elements" in outerValue) || !Array.isArray(outerValue.elements)) return;
          const rawElements = result.state === "repaired-parse" && outerValue.elements.length > 0 ? outerValue.elements.slice(0, -1) : outerValue.elements;
          const parsedElements = [];
          for (const rawElement of rawElements) {
            const validationResult = await safeValidateTypes({
              value: rawElement,
              schema: elementSchema
            });
            if (validationResult.success) parsedElements.push(validationResult.value);
          }
          return { partial: parsedElements };
        }
      }
    },
    createElementStreamTransform() {
      let publishedElements = 0;
      return new TransformStream({ transform({ partialOutput }, controller) {
        if (partialOutput != null) for (; publishedElements < partialOutput.length; publishedElements++) {
          if (maxItems != null && publishedElements >= maxItems) {
            controller.error(getArrayLengthValidationError({
              value: partialOutput,
              maxItems
            }));
            return;
          }
          controller.enqueue(partialOutput[publishedElements]);
        }
      } });
    }
  };
};
function validateArrayBound({ name: name5, value }) {
  if (value == null) return;
  if (!Number.isInteger(value)) throw new InvalidArgumentError2({
    parameter: name5,
    value,
    message: `${name5} must be an integer`
  });
  if (value < 0) throw new InvalidArgumentError2({
    parameter: name5,
    value,
    message: `${name5} must be greater than or equal to 0`
  });
}
function getArrayLengthValidationError({ value, minItems, maxItems }) {
  if (minItems != null && value.length < minItems) return new TypeValidationError({
    value,
    cause: `elements array must contain at least ${minItems} items`
  });
  if (maxItems != null && value.length > maxItems) return new TypeValidationError({
    value,
    cause: `elements array must contain at most ${maxItems} items`
  });
}
var choice = ({ options: choiceOptions, name: name5, description }) => {
  return {
    name: "choice",
    responseFormat: Promise.resolve({
      type: "json",
      schema: {
        $schema: "http://json-schema.org/draft-07/schema#",
        type: "object",
        properties: { result: {
          type: "string",
          enum: choiceOptions
        } },
        required: ["result"],
        additionalProperties: false
      },
      ...name5 != null && { name: name5 },
      ...description != null && { description }
    }),
    async parseCompleteOutput({ text: text2 }, context) {
      const parseResult = await safeParseJSON({ text: text2 });
      if (!parseResult.success) throw new NoObjectGeneratedError({
        message: "No object generated: could not parse the response.",
        cause: parseResult.error,
        text: text2,
        response: context.response,
        usage: context.usage,
        finishReason: context.finishReason
      });
      const outerValue = parseResult.value;
      if (outerValue == null || typeof outerValue !== "object" || !("result" in outerValue) || typeof outerValue.result !== "string" || !choiceOptions.includes(outerValue.result)) throw new NoObjectGeneratedError({
        message: "No object generated: response did not match schema.",
        cause: new TypeValidationError({
          value: outerValue,
          cause: "response must be an object that contains a choice value."
        }),
        text: text2,
        response: context.response,
        usage: context.usage,
        finishReason: context.finishReason
      });
      return outerValue.result;
    },
    async parsePartialOutput({ text: text2 }) {
      const result = await parsePartialJson(text2);
      switch (result.state) {
        case "failed-parse":
        case "undefined-input":
          return;
        case "repaired-parse":
        case "successful-parse": {
          const outerValue = result.value;
          if (outerValue == null || typeof outerValue !== "object" || !("result" in outerValue) || typeof outerValue.result !== "string") return;
          const potentialMatches = choiceOptions.filter((choiceOption) => choiceOption.startsWith(outerValue.result));
          if (result.state === "successful-parse") return potentialMatches.includes(outerValue.result) ? { partial: outerValue.result } : void 0;
          else return potentialMatches.length === 1 ? { partial: potentialMatches[0] } : void 0;
        }
      }
    },
    createElementStreamTransform() {
    }
  };
};
var json2 = ({ name: name5, description } = {}) => {
  return {
    name: "json",
    responseFormat: Promise.resolve({
      type: "json",
      ...name5 != null && { name: name5 },
      ...description != null && { description }
    }),
    async parseCompleteOutput({ text: text2 }, context) {
      const parseResult = await safeParseJSON({ text: text2 });
      if (!parseResult.success) throw new NoObjectGeneratedError({
        message: "No object generated: could not parse the response.",
        cause: parseResult.error,
        text: text2,
        response: context.response,
        usage: context.usage,
        finishReason: context.finishReason
      });
      return parseResult.value;
    },
    async parsePartialOutput({ text: text2 }) {
      const result = await parsePartialJson(text2);
      switch (result.state) {
        case "failed-parse":
        case "undefined-input":
          return;
        case "repaired-parse":
        case "successful-parse":
          return result.value === void 0 ? void 0 : { partial: result.value };
      }
    },
    createElementStreamTransform() {
    }
  };
};
var inputSchemaInputSymbol = Symbol("ai-sdk-tool-call-input-schema-input");
var encoder$1 = new TextEncoder();
var encoder = new TextEncoder();
var originalGenerateId$4 = createIdGenerator({
  prefix: "aitxt",
  size: 24
});
var originalGenerateCallId$9 = createIdGenerator({
  prefix: "call",
  size: 24
});
var JsonToSseTransformStream = class extends TransformStream {
  constructor() {
    super({
      transform(part, controller) {
        controller.enqueue(`data: ${JSON.stringify(part)}

`);
      },
      flush(controller) {
        controller.enqueue("data: [DONE]\n\n");
      }
    });
  }
};
var UI_MESSAGE_STREAM_HEADERS = {
  "content-type": "text/event-stream",
  "cache-control": "no-cache",
  connection: "keep-alive",
  "x-vercel-ai-ui-message-stream": "v1",
  "x-accel-buffering": "no"
};
var toolMetadataSchema$1 = z2.record(z2.string(), jsonValueSchema.optional());
var uiMessageChunkSchema = lazySchema(() => zodSchema(z2.union([
  z2.looseObject({
    type: z2.literal("text-start"),
    id: z2.string(),
    providerMetadata: providerMetadataSchema.optional()
  }),
  z2.looseObject({
    type: z2.literal("text-delta"),
    id: z2.string(),
    delta: z2.string(),
    providerMetadata: providerMetadataSchema.optional()
  }),
  z2.looseObject({
    type: z2.literal("text-end"),
    id: z2.string(),
    providerMetadata: providerMetadataSchema.optional()
  }),
  z2.looseObject({
    type: z2.literal("error"),
    errorText: z2.string()
  }),
  z2.looseObject({
    type: z2.literal("tool-input-start"),
    toolCallId: z2.string(),
    toolName: z2.string(),
    providerExecuted: z2.boolean().optional(),
    providerMetadata: providerMetadataSchema.optional(),
    toolMetadata: toolMetadataSchema$1.optional(),
    dynamic: z2.boolean().optional(),
    title: z2.string().optional()
  }),
  z2.looseObject({
    type: z2.literal("tool-input-delta"),
    toolCallId: z2.string(),
    inputTextDelta: z2.string()
  }),
  z2.looseObject({
    type: z2.literal("tool-input-available"),
    toolCallId: z2.string(),
    toolName: z2.string(),
    input: z2.unknown(),
    providerExecuted: z2.boolean().optional(),
    providerMetadata: providerMetadataSchema.optional(),
    toolMetadata: toolMetadataSchema$1.optional(),
    dynamic: z2.boolean().optional(),
    title: z2.string().optional()
  }),
  z2.looseObject({
    type: z2.literal("tool-input-error"),
    toolCallId: z2.string(),
    toolName: z2.string(),
    input: z2.unknown(),
    providerExecuted: z2.boolean().optional(),
    providerMetadata: providerMetadataSchema.optional(),
    toolMetadata: toolMetadataSchema$1.optional(),
    dynamic: z2.boolean().optional(),
    errorText: z2.string(),
    title: z2.string().optional()
  }),
  z2.looseObject({
    type: z2.literal("tool-approval-request"),
    approvalId: z2.string(),
    toolCallId: z2.string(),
    approvalDescriptor: z2.unknown().optional(),
    inputSchemaInput: z2.unknown().optional(),
    reason: z2.string().optional(),
    isAutomatic: z2.boolean().optional(),
    signature: z2.string().optional()
  }),
  z2.looseObject({
    type: z2.literal("tool-approval-response"),
    approvalId: z2.string(),
    approved: z2.boolean(),
    reason: z2.string().optional(),
    providerExecuted: z2.boolean().optional(),
    providerMetadata: providerMetadataSchema.optional()
  }),
  z2.looseObject({
    type: z2.literal("tool-output-available"),
    toolCallId: z2.string(),
    output: z2.unknown(),
    providerExecuted: z2.boolean().optional(),
    providerMetadata: providerMetadataSchema.optional(),
    toolMetadata: toolMetadataSchema$1.optional(),
    dynamic: z2.boolean().optional(),
    preliminary: z2.boolean().optional()
  }),
  z2.looseObject({
    type: z2.literal("tool-output-error"),
    toolCallId: z2.string(),
    errorText: z2.string(),
    providerExecuted: z2.boolean().optional(),
    providerMetadata: providerMetadataSchema.optional(),
    toolMetadata: toolMetadataSchema$1.optional(),
    dynamic: z2.boolean().optional()
  }),
  z2.looseObject({
    type: z2.literal("tool-output-denied"),
    toolCallId: z2.string()
  }),
  z2.looseObject({
    type: z2.literal("reasoning-start"),
    id: z2.string(),
    providerMetadata: providerMetadataSchema.optional()
  }),
  z2.looseObject({
    type: z2.literal("reasoning-delta"),
    id: z2.string(),
    delta: z2.string(),
    providerMetadata: providerMetadataSchema.optional()
  }),
  z2.looseObject({
    type: z2.literal("reasoning-end"),
    id: z2.string(),
    providerMetadata: providerMetadataSchema.optional()
  }),
  z2.looseObject({
    type: z2.literal("custom"),
    kind: z2.string().transform((value) => value),
    providerMetadata: providerMetadataSchema.optional()
  }),
  z2.looseObject({
    type: z2.literal("source-url"),
    sourceId: z2.string(),
    url: z2.string(),
    title: z2.string().optional(),
    providerMetadata: providerMetadataSchema.optional()
  }),
  z2.looseObject({
    type: z2.literal("source-document"),
    sourceId: z2.string(),
    mediaType: z2.string(),
    title: z2.string(),
    filename: z2.string().optional(),
    providerMetadata: providerMetadataSchema.optional()
  }),
  z2.looseObject({
    type: z2.literal("file"),
    url: z2.string(),
    mediaType: z2.string(),
    providerMetadata: providerMetadataSchema.optional()
  }),
  z2.looseObject({
    type: z2.literal("reasoning-file"),
    url: z2.string(),
    mediaType: z2.string(),
    providerMetadata: providerMetadataSchema.optional()
  }),
  z2.looseObject({
    type: z2.custom((value) => typeof value === "string" && value.startsWith("data-"), { message: 'Type must start with "data-"' }),
    id: z2.string().optional(),
    data: z2.unknown(),
    transient: z2.boolean().optional()
  }),
  z2.looseObject({ type: z2.literal("start-step") }),
  z2.looseObject({ type: z2.literal("finish-step") }),
  z2.looseObject({ type: z2.literal("reset-step") }),
  z2.looseObject({
    type: z2.literal("start"),
    messageId: z2.string().optional(),
    messageMetadata: z2.unknown().optional()
  }),
  z2.looseObject({
    type: z2.literal("finish"),
    finishReason: z2.enum([
      "stop",
      "length",
      "content-filter",
      "tool-calls",
      "error",
      "other"
    ]).optional(),
    messageMetadata: z2.unknown().optional()
  }),
  z2.looseObject({
    type: z2.literal("abort"),
    reason: z2.string().optional()
  }),
  z2.looseObject({
    type: z2.literal("message-metadata"),
    messageMetadata: z2.unknown()
  })
])));
function isDataUIMessageChunk(chunk) {
  return chunk.type.startsWith("data-");
}
function createIdMap() {
  return /* @__PURE__ */ Object.create(null);
}
function isStaticToolUIPart(part) {
  return part.type.startsWith("tool-");
}
function isDynamicToolUIPart(part) {
  return part.type === "dynamic-tool";
}
function isToolUIPart(part) {
  return isStaticToolUIPart(part) || isDynamicToolUIPart(part);
}
function getStaticToolName(part) {
  return part.type.split("-").slice(1).join("-");
}
function getToolName(part) {
  return isDynamicToolUIPart(part) ? part.toolName : getStaticToolName(part);
}
function createStreamingUIMessageState({ lastMessage, messageId }) {
  const message = (lastMessage == null ? void 0 : lastMessage.role) === "assistant" ? lastMessage : {
    id: messageId,
    metadata: void 0,
    role: "assistant",
    parts: []
  };
  const partialToolCalls = createIdMap();
  const lastStepStartIndex = message.parts.findLastIndex((part) => part.type === "step-start");
  let staticToolIndex = 0;
  for (const part of message.parts.slice(lastStepStartIndex + 1)) {
    if (!isToolUIPart(part)) continue;
    const index = staticToolIndex;
    if (isStaticToolUIPart(part)) staticToolIndex++;
    if (part.state !== "input-streaming") continue;
    partialToolCalls[part.toolCallId] = {
      text: part.rawInput ?? "",
      index,
      toolName: part.type === "dynamic-tool" ? part.toolName : getStaticToolName(part),
      dynamic: part.type === "dynamic-tool",
      title: part.title,
      toolMetadata: part.toolMetadata
    };
  }
  return {
    message,
    activeTextParts: createIdMap(),
    activeReasoningParts: createIdMap(),
    partialToolCalls
  };
}
function processUIMessageStream({ stream, messageMetadataSchema, dataPartSchemas, runUpdateMessageJob, onError, onToolCall, onData, resetStateOnMessageIdChange = false }) {
  return stream.pipeThrough(new TransformStream({ async transform(chunk, controller) {
    await runUpdateMessageJob(async ({ state, write }) => {
      function getCurrentStepParts() {
        const parts = state.message.parts;
        let currentStepStartIndex = parts.length - 1;
        while (currentStepStartIndex >= 0 && parts[currentStepStartIndex].type !== "step-start") currentStepStartIndex--;
        return parts.slice(currentStepStartIndex + 1);
      }
      function getCurrentStepToolInvocations() {
        return getCurrentStepParts().filter(isToolUIPart);
      }
      function getToolInvocation(toolCallId) {
        let toolInvocation = getCurrentStepToolInvocations().find((invocation) => invocation.toolCallId === toolCallId);
        if (toolInvocation == null) {
          const parts = state.message.parts;
          for (let i = parts.length - 1; i >= 0; i--) {
            const part = parts[i];
            if (isToolUIPart(part) && part.toolCallId === toolCallId) {
              toolInvocation = part;
              break;
            }
          }
        }
        if (toolInvocation == null) throw new UIMessageStreamError({
          chunkType: "tool-invocation",
          chunkId: toolCallId,
          message: `No tool invocation found for tool call ID "${toolCallId}".`
        });
        return toolInvocation;
      }
      function getToolInvocationByApprovalId(approvalId) {
        const toolInvocation = state.message.parts.filter(isToolUIPart).find((invocation) => {
          var _a3;
          return ((_a3 = invocation.approval) == null ? void 0 : _a3.id) === approvalId;
        });
        if (toolInvocation == null) throw new UIMessageStreamError({
          chunkType: "tool-approval-response",
          chunkId: approvalId,
          message: `No tool invocation found for approval ID "${approvalId}".`
        });
        return toolInvocation;
      }
      function updateToolPart(options, existingPart) {
        const part = existingPart ?? getCurrentStepParts().find((part2) => isStaticToolUIPart(part2) && part2.toolCallId === options.toolCallId);
        const anyOptions = options;
        const anyPart = part;
        if (part != null) {
          part.state = options.state;
          anyPart.input = anyOptions.input;
          anyPart.output = anyOptions.output;
          anyPart.errorText = anyOptions.errorText;
          anyPart.rawInput = anyOptions.rawInput;
          anyPart.preliminary = anyOptions.preliminary;
          if (options.title !== void 0) anyPart.title = options.title;
          if (options.toolMetadata !== void 0) anyPart.toolMetadata = options.toolMetadata;
          anyPart.providerExecuted = anyOptions.providerExecuted ?? part.providerExecuted;
          const providerMetadata = anyOptions.providerMetadata;
          if (providerMetadata != null) {
            if (options.state === "output-available" || options.state === "output-error") {
              const resultPart = part;
              resultPart.resultProviderMetadata = providerMetadata;
            } else part.callProviderMetadata = providerMetadata;
          }
        } else state.message.parts.push({
          type: `tool-${options.toolName}`,
          toolCallId: options.toolCallId,
          state: options.state,
          title: options.title,
          ...options.toolMetadata !== void 0 ? { toolMetadata: options.toolMetadata } : {},
          input: anyOptions.input,
          output: anyOptions.output,
          rawInput: anyOptions.rawInput,
          errorText: anyOptions.errorText,
          providerExecuted: anyOptions.providerExecuted,
          preliminary: anyOptions.preliminary,
          ...anyOptions.providerMetadata != null && (options.state === "output-available" || options.state === "output-error") ? { resultProviderMetadata: anyOptions.providerMetadata } : {},
          ...anyOptions.providerMetadata != null && !(options.state === "output-available" || options.state === "output-error") ? { callProviderMetadata: anyOptions.providerMetadata } : {}
        });
      }
      function updateDynamicToolPart(options, existingPart) {
        const part = existingPart ?? getCurrentStepParts().find((part2) => part2.type === "dynamic-tool" && part2.toolCallId === options.toolCallId);
        const anyOptions = options;
        const anyPart = part;
        if (part != null) {
          part.state = options.state;
          anyPart.toolName = options.toolName;
          anyPart.input = anyOptions.input;
          anyPart.output = anyOptions.output;
          anyPart.errorText = anyOptions.errorText;
          anyPart.rawInput = anyOptions.rawInput;
          anyPart.preliminary = anyOptions.preliminary;
          if (options.title !== void 0) anyPart.title = options.title;
          if (options.toolMetadata !== void 0) anyPart.toolMetadata = options.toolMetadata;
          anyPart.providerExecuted = anyOptions.providerExecuted ?? part.providerExecuted;
          const providerMetadata = anyOptions.providerMetadata;
          if (providerMetadata != null) {
            if (options.state === "output-available" || options.state === "output-error") {
              const resultPart = part;
              resultPart.resultProviderMetadata = providerMetadata;
            } else part.callProviderMetadata = providerMetadata;
          }
        } else state.message.parts.push({
          type: "dynamic-tool",
          toolName: options.toolName,
          toolCallId: options.toolCallId,
          state: options.state,
          input: anyOptions.input,
          output: anyOptions.output,
          errorText: anyOptions.errorText,
          preliminary: anyOptions.preliminary,
          providerExecuted: anyOptions.providerExecuted,
          title: options.title,
          ...options.toolMetadata !== void 0 ? { toolMetadata: options.toolMetadata } : {},
          ...anyOptions.providerMetadata != null && (options.state === "output-available" || options.state === "output-error") ? { resultProviderMetadata: anyOptions.providerMetadata } : {},
          ...anyOptions.providerMetadata != null && !(options.state === "output-available" || options.state === "output-error") ? { callProviderMetadata: anyOptions.providerMetadata } : {}
        });
      }
      async function updateMessageMetadata(metadata) {
        if (metadata != null) {
          const mergedMetadata = state.message.metadata != null ? mergeObjects(state.message.metadata, metadata) : metadata;
          if (messageMetadataSchema != null) await validateTypes({
            value: mergedMetadata,
            schema: messageMetadataSchema,
            context: {
              field: "message.metadata",
              entityId: state.message.id
            }
          });
          state.message.metadata = mergedMetadata;
        }
      }
      switch (chunk.type) {
        case "text-start": {
          const textPart = {
            type: "text",
            text: "",
            providerMetadata: chunk.providerMetadata,
            state: "streaming"
          };
          state.activeTextParts[chunk.id] = textPart;
          state.message.parts.push(textPart);
          write();
          break;
        }
        case "text-delta": {
          const textPart = state.activeTextParts[chunk.id];
          if (textPart == null) throw new UIMessageStreamError({
            chunkType: "text-delta",
            chunkId: chunk.id,
            message: `Received text-delta for missing text part with ID "${chunk.id}". Ensure a "text-start" chunk is sent before any "text-delta" chunks.`
          });
          textPart.text += chunk.delta;
          textPart.providerMetadata = chunk.providerMetadata ?? textPart.providerMetadata;
          write();
          break;
        }
        case "text-end": {
          const textPart = state.activeTextParts[chunk.id];
          if (textPart == null) throw new UIMessageStreamError({
            chunkType: "text-end",
            chunkId: chunk.id,
            message: `Received text-end for missing text part with ID "${chunk.id}". Ensure a "text-start" chunk is sent before any "text-end" chunks.`
          });
          textPart.state = "done";
          textPart.providerMetadata = chunk.providerMetadata ?? textPart.providerMetadata;
          delete state.activeTextParts[chunk.id];
          write();
          break;
        }
        case "custom": {
          const customPart = {
            type: "custom",
            kind: chunk.kind,
            providerMetadata: chunk.providerMetadata
          };
          state.message.parts.push(customPart);
          write();
          break;
        }
        case "reasoning-start": {
          const reasoningPart = {
            type: "reasoning",
            id: chunk.id,
            text: "",
            providerMetadata: chunk.providerMetadata,
            state: "streaming"
          };
          state.activeReasoningParts[chunk.id] = reasoningPart;
          state.message.parts.push(reasoningPart);
          write();
          break;
        }
        case "reasoning-delta": {
          const reasoningPart = state.activeReasoningParts[chunk.id];
          if (reasoningPart == null) throw new UIMessageStreamError({
            chunkType: "reasoning-delta",
            chunkId: chunk.id,
            message: `Received reasoning-delta for missing reasoning part with ID "${chunk.id}". Ensure a "reasoning-start" chunk is sent before any "reasoning-delta" chunks.`
          });
          reasoningPart.text += chunk.delta;
          reasoningPart.providerMetadata = chunk.providerMetadata ?? reasoningPart.providerMetadata;
          write();
          break;
        }
        case "reasoning-end": {
          const reasoningPart = state.activeReasoningParts[chunk.id];
          if (reasoningPart == null) throw new UIMessageStreamError({
            chunkType: "reasoning-end",
            chunkId: chunk.id,
            message: `Received reasoning-end for missing reasoning part with ID "${chunk.id}". Ensure a "reasoning-start" chunk is sent before any "reasoning-end" chunks.`
          });
          reasoningPart.providerMetadata = chunk.providerMetadata ?? reasoningPart.providerMetadata;
          reasoningPart.state = "done";
          delete state.activeReasoningParts[chunk.id];
          write();
          break;
        }
        case "file":
        case "reasoning-file":
          state.message.parts.push({
            type: chunk.type,
            mediaType: chunk.mediaType,
            url: chunk.url,
            ...chunk.providerMetadata != null ? { providerMetadata: chunk.providerMetadata } : {}
          });
          write();
          break;
        case "source-url":
          state.message.parts.push({
            type: "source-url",
            sourceId: chunk.sourceId,
            url: chunk.url,
            title: chunk.title,
            providerMetadata: chunk.providerMetadata
          });
          write();
          break;
        case "source-document":
          state.message.parts.push({
            type: "source-document",
            sourceId: chunk.sourceId,
            mediaType: chunk.mediaType,
            title: chunk.title,
            filename: chunk.filename,
            providerMetadata: chunk.providerMetadata
          });
          write();
          break;
        case "tool-input-start": {
          const toolInvocations = getCurrentStepParts().filter(isStaticToolUIPart);
          state.partialToolCalls[chunk.toolCallId] = {
            text: "",
            toolName: chunk.toolName,
            index: toolInvocations.length,
            dynamic: chunk.dynamic,
            title: chunk.title,
            toolMetadata: chunk.toolMetadata
          };
          if (chunk.dynamic) updateDynamicToolPart({
            toolCallId: chunk.toolCallId,
            toolName: chunk.toolName,
            state: "input-streaming",
            input: void 0,
            providerExecuted: chunk.providerExecuted,
            title: chunk.title,
            toolMetadata: chunk.toolMetadata,
            providerMetadata: chunk.providerMetadata
          });
          else updateToolPart({
            toolCallId: chunk.toolCallId,
            toolName: chunk.toolName,
            state: "input-streaming",
            input: void 0,
            providerExecuted: chunk.providerExecuted,
            title: chunk.title,
            toolMetadata: chunk.toolMetadata,
            providerMetadata: chunk.providerMetadata
          });
          write();
          break;
        }
        case "tool-input-delta": {
          const partialToolCall = state.partialToolCalls[chunk.toolCallId];
          if (partialToolCall == null) throw new UIMessageStreamError({
            chunkType: "tool-input-delta",
            chunkId: chunk.toolCallId,
            message: `Received tool-input-delta for missing tool call with ID "${chunk.toolCallId}". Ensure a "tool-input-start" chunk is sent before any "tool-input-delta" chunks.`
          });
          partialToolCall.text += chunk.inputTextDelta;
          const { value: partialArgs } = await parsePartialJson(partialToolCall.text);
          if (partialToolCall.dynamic) updateDynamicToolPart({
            toolCallId: chunk.toolCallId,
            toolName: partialToolCall.toolName,
            state: "input-streaming",
            input: partialArgs,
            rawInput: partialToolCall.text,
            title: partialToolCall.title,
            toolMetadata: partialToolCall.toolMetadata
          });
          else updateToolPart({
            toolCallId: chunk.toolCallId,
            toolName: partialToolCall.toolName,
            state: "input-streaming",
            input: partialArgs,
            rawInput: partialToolCall.text,
            title: partialToolCall.title,
            toolMetadata: partialToolCall.toolMetadata
          });
          write();
          break;
        }
        case "tool-input-available":
          if (chunk.dynamic) updateDynamicToolPart({
            toolCallId: chunk.toolCallId,
            toolName: chunk.toolName,
            state: "input-available",
            input: chunk.input,
            providerExecuted: chunk.providerExecuted,
            providerMetadata: chunk.providerMetadata,
            title: chunk.title,
            toolMetadata: chunk.toolMetadata
          });
          else updateToolPart({
            toolCallId: chunk.toolCallId,
            toolName: chunk.toolName,
            state: "input-available",
            input: chunk.input,
            providerExecuted: chunk.providerExecuted,
            providerMetadata: chunk.providerMetadata,
            title: chunk.title,
            toolMetadata: chunk.toolMetadata
          });
          write();
          if (onToolCall && !chunk.providerExecuted) await onToolCall({ toolCall: chunk });
          break;
        case "tool-input-error": {
          const existingPart = getCurrentStepParts().filter(isToolUIPart).find((p) => p.toolCallId === chunk.toolCallId);
          if (existingPart != null ? existingPart.type === "dynamic-tool" : !!chunk.dynamic) updateDynamicToolPart({
            toolCallId: chunk.toolCallId,
            toolName: chunk.toolName,
            state: "output-error",
            input: chunk.input,
            errorText: chunk.errorText,
            providerExecuted: chunk.providerExecuted,
            providerMetadata: chunk.providerMetadata,
            toolMetadata: chunk.toolMetadata
          });
          else updateToolPart({
            toolCallId: chunk.toolCallId,
            toolName: chunk.toolName,
            state: "output-error",
            input: chunk.input,
            errorText: chunk.errorText,
            providerExecuted: chunk.providerExecuted,
            providerMetadata: chunk.providerMetadata,
            toolMetadata: chunk.toolMetadata
          });
          write();
          break;
        }
        case "tool-approval-request": {
          const toolInvocation = getToolInvocation(chunk.toolCallId);
          toolInvocation.state = "approval-requested";
          toolInvocation.approval = {
            id: chunk.approvalId,
            ...chunk.approvalDescriptor != null ? { descriptor: chunk.approvalDescriptor } : {},
            ...Object.prototype.hasOwnProperty.call(chunk, "inputSchemaInput") ? { inputSchemaInput: chunk.inputSchemaInput } : {},
            ...chunk.reason != null ? { requestReason: chunk.reason } : {},
            ...chunk.isAutomatic === true ? { isAutomatic: true } : {},
            ...chunk.signature != null ? { signature: chunk.signature } : {}
          };
          write();
          break;
        }
        case "tool-approval-response": {
          const toolInvocation = getToolInvocationByApprovalId(chunk.approvalId);
          const approval = toolInvocation.approval == null ? { id: chunk.approvalId } : toolInvocation.approval;
          toolInvocation.state = "approval-responded";
          toolInvocation.approval = {
            ...approval,
            id: chunk.approvalId,
            approved: chunk.approved,
            ...chunk.reason != null ? { reason: chunk.reason } : {}
          };
          if (chunk.providerExecuted != null) toolInvocation.providerExecuted = chunk.providerExecuted;
          if (chunk.providerMetadata != null) toolInvocation.callProviderMetadata = chunk.providerMetadata;
          write();
          break;
        }
        case "tool-output-denied": {
          const toolInvocation = getToolInvocation(chunk.toolCallId);
          toolInvocation.state = "output-denied";
          write();
          break;
        }
        case "tool-output-available": {
          const toolInvocation = getToolInvocation(chunk.toolCallId);
          if (toolInvocation.type === "dynamic-tool") updateDynamicToolPart({
            toolCallId: chunk.toolCallId,
            toolName: toolInvocation.toolName,
            state: "output-available",
            input: toolInvocation.input,
            output: chunk.output,
            preliminary: chunk.preliminary,
            providerExecuted: chunk.providerExecuted,
            providerMetadata: chunk.providerMetadata,
            title: toolInvocation.title,
            toolMetadata: chunk.toolMetadata ?? toolInvocation.toolMetadata
          }, toolInvocation);
          else updateToolPart({
            toolCallId: chunk.toolCallId,
            toolName: getStaticToolName(toolInvocation),
            state: "output-available",
            input: toolInvocation.input,
            output: chunk.output,
            providerExecuted: chunk.providerExecuted,
            preliminary: chunk.preliminary,
            providerMetadata: chunk.providerMetadata,
            title: toolInvocation.title,
            toolMetadata: chunk.toolMetadata ?? toolInvocation.toolMetadata
          }, toolInvocation);
          write();
          break;
        }
        case "tool-output-error": {
          const toolInvocation = getToolInvocation(chunk.toolCallId);
          if (toolInvocation.type === "dynamic-tool") updateDynamicToolPart({
            toolCallId: chunk.toolCallId,
            toolName: toolInvocation.toolName,
            state: "output-error",
            input: toolInvocation.input,
            errorText: chunk.errorText,
            providerExecuted: chunk.providerExecuted,
            providerMetadata: chunk.providerMetadata,
            title: toolInvocation.title,
            toolMetadata: chunk.toolMetadata ?? toolInvocation.toolMetadata
          }, toolInvocation);
          else updateToolPart({
            toolCallId: chunk.toolCallId,
            toolName: getStaticToolName(toolInvocation),
            state: "output-error",
            input: toolInvocation.input,
            rawInput: toolInvocation.rawInput,
            errorText: chunk.errorText,
            providerExecuted: chunk.providerExecuted,
            providerMetadata: chunk.providerMetadata,
            title: toolInvocation.title,
            toolMetadata: chunk.toolMetadata ?? toolInvocation.toolMetadata
          }, toolInvocation);
          write();
          break;
        }
        case "start-step":
          state.message.parts.push({ type: "step-start" });
          break;
        case "finish-step":
          break;
        case "reset-step": {
          const currentStepParts = getCurrentStepParts();
          state.activeTextParts = createIdMap();
          state.activeReasoningParts = createIdMap();
          state.partialToolCalls = createIdMap();
          if (currentStepParts.length > 0) {
            state.message.parts.splice(state.message.parts.length - currentStepParts.length, currentStepParts.length);
            write();
          }
          break;
        }
        case "start":
          if (resetStateOnMessageIdChange && chunk.messageId != null && chunk.messageId !== state.message.id) Object.assign(state, createStreamingUIMessageState({
            lastMessage: void 0,
            messageId: chunk.messageId
          }), { finishReason: void 0 });
          if (chunk.messageId != null) state.message.id = chunk.messageId;
          await updateMessageMetadata(chunk.messageMetadata);
          if (chunk.messageId != null || chunk.messageMetadata != null) write({ updateStatus: false });
          break;
        case "finish":
          if (chunk.finishReason != null) state.finishReason = chunk.finishReason;
          await updateMessageMetadata(chunk.messageMetadata);
          if (chunk.messageMetadata != null) write();
          break;
        case "message-metadata":
          await updateMessageMetadata(chunk.messageMetadata);
          if (chunk.messageMetadata != null) write();
          break;
        case "error":
          onError == null ? void 0 : onError(new Error(chunk.errorText));
          break;
        default:
          if (isDataUIMessageChunk(chunk)) {
            if ((dataPartSchemas == null ? void 0 : dataPartSchemas[chunk.type]) != null) {
              const partIdx = state.message.parts.findIndex((p) => "id" in p && "data" in p && p.id === chunk.id && p.type === chunk.type);
              const actualPartIdx = partIdx >= 0 ? partIdx : state.message.parts.length;
              await validateTypes({
                value: chunk.data,
                schema: dataPartSchemas[chunk.type],
                context: {
                  field: `message.parts[${actualPartIdx}].data`,
                  entityName: chunk.type,
                  entityId: chunk.id
                }
              });
            }
            const dataChunk = chunk;
            if (dataChunk.transient) {
              onData == null ? void 0 : onData(dataChunk);
              break;
            }
            const existingUIPart = dataChunk.id != null ? state.message.parts.find((chunkArg) => dataChunk.type === chunkArg.type && dataChunk.id === chunkArg.id) : void 0;
            if (existingUIPart != null) existingUIPart.data = dataChunk.data;
            else state.message.parts.push(dataChunk);
            onData == null ? void 0 : onData(dataChunk);
            write();
          }
      }
      controller.enqueue(chunk);
    });
  } }));
}
async function consumeStream({ stream, onError, abortSignal }) {
  const reader = stream.getReader();
  const cancelOnAbort = () => {
    reader.cancel().catch(() => {
    });
  };
  if (abortSignal == null ? void 0 : abortSignal.aborted) cancelOnAbort();
  else abortSignal == null ? void 0 : abortSignal.addEventListener("abort", cancelOnAbort, { once: true });
  try {
    while (true) {
      const { done } = await reader.read();
      if (done) break;
    }
  } catch (error) {
    onError == null ? void 0 : onError(error);
  } finally {
    abortSignal == null ? void 0 : abortSignal.removeEventListener("abort", cancelOnAbort);
    reader.releaseLock();
  }
}
var streamRetryAttemptBoundarySymbol = Symbol("streamRetryAttemptBoundary");
var originalGenerateId$3 = createIdGenerator({
  prefix: "aitxt",
  size: 24
});
var originalGenerateCallId$8 = createIdGenerator({
  prefix: "call",
  size: 24
});
var originalGenerateId$2 = createIdGenerator({
  prefix: "aitxt",
  size: 24
});
var originalGenerateCallId$7 = createIdGenerator({
  prefix: "call",
  size: 24
});
var streamRetryBoundarySymbol = Symbol("streamRetryBoundary");
var toolMetadataSchema = z2.record(z2.string(), jsonValueSchema.optional());
var providerReferenceSchema = z2.record(z2.string(), z2.string());
var uiMessagesSchema = lazySchema(() => {
  const approvalRequestedSchema = z2.object({
    id: z2.string(),
    approved: z2.never().optional(),
    descriptor: z2.unknown().optional(),
    requestReason: z2.string().optional(),
    reason: z2.never().optional(),
    isAutomatic: z2.boolean().optional(),
    signature: z2.string().optional(),
    inputSchemaInput: z2.unknown().optional()
  });
  const approvalRespondedSchema = approvalRequestedSchema.extend({
    approved: z2.boolean(),
    reason: z2.string().optional()
  });
  const approvalGrantedSchema = approvalRespondedSchema.extend({ approved: z2.literal(true) });
  const approvalDeniedSchema = approvalRespondedSchema.extend({ approved: z2.literal(false) });
  return zodSchema(z2.array(z2.object({
    id: z2.string(),
    role: z2.enum([
      "system",
      "user",
      "assistant"
    ]),
    metadata: z2.unknown().optional(),
    parts: z2.array(z2.union([
      z2.object({
        type: z2.literal("text"),
        text: z2.string(),
        state: z2.enum(["streaming", "done"]).optional(),
        providerMetadata: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("reasoning"),
        id: z2.string().optional(),
        text: z2.string(),
        state: z2.enum(["streaming", "done"]).optional(),
        providerMetadata: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("custom"),
        kind: z2.string(),
        providerMetadata: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("source-url"),
        sourceId: z2.string(),
        url: z2.string(),
        title: z2.string().optional(),
        providerMetadata: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("source-document"),
        sourceId: z2.string(),
        mediaType: z2.string(),
        title: z2.string(),
        filename: z2.string().optional(),
        providerMetadata: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("file"),
        mediaType: z2.string(),
        filename: z2.string().optional(),
        url: z2.string(),
        providerReference: providerReferenceSchema.optional(),
        providerMetadata: providerMetadataSchema.optional()
      }),
      z2.object({
        type: z2.literal("reasoning-file"),
        mediaType: z2.string(),
        url: z2.string(),
        providerMetadata: providerMetadataSchema.optional()
      }),
      z2.object({ type: z2.literal("step-start") }),
      z2.object({
        type: z2.string().startsWith("data-"),
        id: z2.string().optional(),
        data: z2.unknown()
      }),
      z2.object({
        type: z2.literal("dynamic-tool"),
        toolName: z2.string(),
        toolCallId: z2.string(),
        title: z2.string().optional(),
        toolMetadata: toolMetadataSchema.optional(),
        state: z2.literal("input-streaming"),
        input: z2.unknown().optional(),
        rawInput: z2.string().optional(),
        providerExecuted: z2.boolean().optional(),
        callProviderMetadata: providerMetadataSchema.optional(),
        output: z2.never().optional(),
        errorText: z2.never().optional(),
        approval: z2.never().optional()
      }),
      z2.object({
        type: z2.literal("dynamic-tool"),
        toolName: z2.string(),
        toolCallId: z2.string(),
        title: z2.string().optional(),
        toolMetadata: toolMetadataSchema.optional(),
        state: z2.literal("input-available"),
        input: z2.unknown(),
        providerExecuted: z2.boolean().optional(),
        output: z2.never().optional(),
        errorText: z2.never().optional(),
        callProviderMetadata: providerMetadataSchema.optional(),
        approval: z2.never().optional()
      }),
      z2.object({
        type: z2.literal("dynamic-tool"),
        toolName: z2.string(),
        toolCallId: z2.string(),
        title: z2.string().optional(),
        toolMetadata: toolMetadataSchema.optional(),
        state: z2.literal("approval-requested"),
        input: z2.unknown(),
        providerExecuted: z2.boolean().optional(),
        output: z2.never().optional(),
        errorText: z2.never().optional(),
        callProviderMetadata: providerMetadataSchema.optional(),
        approval: approvalRequestedSchema
      }),
      z2.object({
        type: z2.literal("dynamic-tool"),
        toolName: z2.string(),
        toolCallId: z2.string(),
        title: z2.string().optional(),
        toolMetadata: toolMetadataSchema.optional(),
        state: z2.literal("approval-responded"),
        input: z2.unknown(),
        providerExecuted: z2.boolean().optional(),
        output: z2.never().optional(),
        errorText: z2.never().optional(),
        callProviderMetadata: providerMetadataSchema.optional(),
        approval: approvalRespondedSchema
      }),
      z2.object({
        type: z2.literal("dynamic-tool"),
        toolName: z2.string(),
        toolCallId: z2.string(),
        title: z2.string().optional(),
        toolMetadata: toolMetadataSchema.optional(),
        state: z2.literal("output-available"),
        input: z2.unknown(),
        providerExecuted: z2.boolean().optional(),
        output: z2.unknown(),
        errorText: z2.never().optional(),
        callProviderMetadata: providerMetadataSchema.optional(),
        resultProviderMetadata: providerMetadataSchema.optional(),
        preliminary: z2.boolean().optional(),
        approval: approvalGrantedSchema.optional()
      }),
      z2.object({
        type: z2.literal("dynamic-tool"),
        toolName: z2.string(),
        toolCallId: z2.string(),
        title: z2.string().optional(),
        toolMetadata: toolMetadataSchema.optional(),
        state: z2.literal("output-error"),
        input: z2.unknown().optional(),
        rawInput: z2.unknown().optional(),
        providerExecuted: z2.boolean().optional(),
        output: z2.never().optional(),
        errorText: z2.string(),
        callProviderMetadata: providerMetadataSchema.optional(),
        resultProviderMetadata: providerMetadataSchema.optional(),
        approval: approvalGrantedSchema.optional()
      }),
      z2.object({
        type: z2.literal("dynamic-tool"),
        toolName: z2.string(),
        toolCallId: z2.string(),
        title: z2.string().optional(),
        toolMetadata: toolMetadataSchema.optional(),
        state: z2.literal("output-denied"),
        input: z2.unknown(),
        providerExecuted: z2.boolean().optional(),
        output: z2.never().optional(),
        errorText: z2.never().optional(),
        callProviderMetadata: providerMetadataSchema.optional(),
        approval: approvalDeniedSchema
      }),
      z2.object({
        type: z2.string().startsWith("tool-"),
        toolCallId: z2.string(),
        title: z2.string().optional(),
        toolMetadata: toolMetadataSchema.optional(),
        state: z2.literal("input-streaming"),
        providerExecuted: z2.boolean().optional(),
        callProviderMetadata: providerMetadataSchema.optional(),
        input: z2.unknown().optional(),
        rawInput: z2.string().optional(),
        output: z2.never().optional(),
        errorText: z2.never().optional(),
        approval: z2.never().optional()
      }),
      z2.object({
        type: z2.string().startsWith("tool-"),
        toolCallId: z2.string(),
        title: z2.string().optional(),
        toolMetadata: toolMetadataSchema.optional(),
        state: z2.literal("input-available"),
        providerExecuted: z2.boolean().optional(),
        input: z2.unknown(),
        output: z2.never().optional(),
        errorText: z2.never().optional(),
        callProviderMetadata: providerMetadataSchema.optional(),
        approval: z2.never().optional()
      }),
      z2.object({
        type: z2.string().startsWith("tool-"),
        toolCallId: z2.string(),
        title: z2.string().optional(),
        toolMetadata: toolMetadataSchema.optional(),
        state: z2.literal("approval-requested"),
        input: z2.unknown(),
        providerExecuted: z2.boolean().optional(),
        output: z2.never().optional(),
        errorText: z2.never().optional(),
        callProviderMetadata: providerMetadataSchema.optional(),
        approval: approvalRequestedSchema
      }),
      z2.object({
        type: z2.string().startsWith("tool-"),
        toolCallId: z2.string(),
        title: z2.string().optional(),
        toolMetadata: toolMetadataSchema.optional(),
        state: z2.literal("approval-responded"),
        input: z2.unknown(),
        providerExecuted: z2.boolean().optional(),
        output: z2.never().optional(),
        errorText: z2.never().optional(),
        callProviderMetadata: providerMetadataSchema.optional(),
        approval: approvalRespondedSchema
      }),
      z2.object({
        type: z2.string().startsWith("tool-"),
        toolCallId: z2.string(),
        title: z2.string().optional(),
        toolMetadata: toolMetadataSchema.optional(),
        state: z2.literal("output-available"),
        providerExecuted: z2.boolean().optional(),
        input: z2.unknown(),
        output: z2.unknown(),
        errorText: z2.never().optional(),
        callProviderMetadata: providerMetadataSchema.optional(),
        resultProviderMetadata: providerMetadataSchema.optional(),
        preliminary: z2.boolean().optional(),
        approval: approvalGrantedSchema.optional()
      }),
      z2.object({
        type: z2.string().startsWith("tool-"),
        toolCallId: z2.string(),
        title: z2.string().optional(),
        toolMetadata: toolMetadataSchema.optional(),
        state: z2.literal("output-error"),
        providerExecuted: z2.boolean().optional(),
        input: z2.unknown().optional(),
        rawInput: z2.unknown().optional(),
        output: z2.never().optional(),
        errorText: z2.string(),
        callProviderMetadata: providerMetadataSchema.optional(),
        resultProviderMetadata: providerMetadataSchema.optional(),
        approval: approvalGrantedSchema.optional()
      }),
      z2.object({
        type: z2.string().startsWith("tool-"),
        toolCallId: z2.string(),
        title: z2.string().optional(),
        toolMetadata: toolMetadataSchema.optional(),
        state: z2.literal("output-denied"),
        providerExecuted: z2.boolean().optional(),
        input: z2.unknown(),
        output: z2.never().optional(),
        errorText: z2.never().optional(),
        callProviderMetadata: providerMetadataSchema.optional(),
        approval: approvalDeniedSchema
      })
    ]))
  }).superRefine((message, context) => {
    if (message.role !== "assistant" && message.parts.length === 0) context.addIssue({
      origin: "array",
      code: "too_small",
      minimum: 1,
      inclusive: true,
      input: message.parts,
      path: ["parts"],
      message: "Message must contain at least one part"
    });
  })).nonempty("Messages array must not be empty"));
});
var originalGenerateCallId$6 = createIdGenerator({
  prefix: "call",
  size: 24
});
var originalGenerateCallId$5 = createIdGenerator({
  prefix: "call",
  size: 24
});
var textEncoder = new TextEncoder();
var originalGenerateCallId$4 = createIdGenerator({
  prefix: "call",
  size: 24
});
var originalGenerateId$1 = createIdGenerator({
  prefix: "aiobj",
  size: 24
});
function createDownload(options) {
  return ({ url, abortSignal }) => download({
    url,
    maxBytes: options == null ? void 0 : options.maxBytes,
    abortSignal
  });
}
var { atob: atob$1 } = globalThis;
var SerialJobExecutor = class {
  constructor() {
    this.queue = [];
    this.isProcessing = false;
  }
  async processQueue() {
    if (this.isProcessing) return;
    this.isProcessing = true;
    while (this.queue.length > 0) {
      await this.queue[0]();
      this.queue.shift();
    }
    this.isProcessing = false;
  }
  async run(job) {
    return new Promise((resolve2, reject) => {
      this.queue.push(async () => {
        try {
          await job();
          resolve2();
        } catch (error) {
          reject(error);
        }
      });
      this.processQueue();
    });
  }
};
var originalGenerateId = createIdGenerator({
  prefix: "aiobj",
  size: 24
});
var originalGenerateCallId$3 = createIdGenerator({
  prefix: "call",
  size: 24
});
var defaultDownload$1 = createDownload();
var setupSchema = z2.object({
  token: z2.string().refine((value) => value.trim().length > 0),
  url: z2.string().refine((value) => {
    try {
      const url = new URL(value);
      return (url.protocol === "ws:" || url.protocol === "wss:") && url.hostname !== "";
    } catch {
      return false;
    }
  }),
  expiresAt: z2.number().positive().max(Number.MAX_SAFE_INTEGER).optional(),
  tools: z2.array(z2.object({
    type: z2.literal("function"),
    name: z2.string().min(1),
    description: z2.string().optional(),
    parameters: z2.record(z2.string(), z2.unknown())
  })).optional()
});
var name4 = "AI_NoSuchProviderError";
var marker4 = `vercel.ai.error.${name4}`;
var symbol4 = Symbol.for(marker4);
var originalGenerateCallId$2 = createIdGenerator({
  prefix: "call",
  size: 24
});
var originalGenerateCallId$1 = createIdGenerator({
  prefix: "call",
  size: 24
});
var defaultDownload = createDownload();
var originalGenerateCallId = createIdGenerator({
  prefix: "call",
  size: 24
});
async function createUIApiCallError({ response, url, fallbackMessage }) {
  const responseBody = await response.text();
  return new APICallError({
    message: responseBody || fallbackMessage,
    url,
    requestBodyValues: void 0,
    statusCode: response.status,
    responseBody
  });
}
async function convertFileListToFileUIParts(files) {
  if (files == null) return [];
  if (!globalThis.FileList || !(files instanceof globalThis.FileList)) throw new UnsupportedFunctionalityError({
    functionality: "FileList",
    message: "FileList is not supported in the current environment"
  });
  return Promise.all(Array.from(files).map(async (file) => {
    const { name: name5, type } = file;
    return {
      type: "file",
      mediaType: type,
      filename: name5,
      url: await new Promise((resolve2, reject) => {
        const reader = new FileReader();
        reader.onload = (readerEvent) => {
          var _a3;
          resolve2((_a3 = readerEvent.target) == null ? void 0 : _a3.result);
        };
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(file);
      })
    };
  }));
}
function appendPathToUrl(url, path) {
  const queryOrFragmentStart = url.search(/[?#]/);
  return queryOrFragmentStart === -1 ? `${url}${path}` : `${url.slice(0, queryOrFragmentStart)}${path}${url.slice(queryOrFragmentStart)}`;
}
var HttpChatTransport = class {
  constructor({ api = "/api/chat", credentials, headers, body, fetch: fetch2, prepareSendMessagesRequest, prepareReconnectToStreamRequest }) {
    this.api = api;
    this.credentials = credentials;
    this.headers = headers;
    this.body = body;
    this.fetch = fetch2;
    this.prepareSendMessagesRequest = prepareSendMessagesRequest;
    this.prepareReconnectToStreamRequest = prepareReconnectToStreamRequest;
  }
  async sendMessages({ abortSignal, ...options }) {
    var _a3;
    const resolvedBody = await resolve(this.body);
    const resolvedHeaders = await resolve(this.headers);
    const resolvedCredentials = await resolve(this.credentials);
    const baseHeaders = {
      ...normalizeHeaders(resolvedHeaders),
      ...normalizeHeaders(options.headers)
    };
    const preparedRequest = await ((_a3 = this.prepareSendMessagesRequest) == null ? void 0 : _a3.call(this, {
      api: this.api,
      id: options.chatId,
      messages: options.messages,
      body: {
        ...resolvedBody,
        ...options.body
      },
      headers: baseHeaders,
      credentials: resolvedCredentials,
      requestMetadata: options.metadata,
      trigger: options.trigger,
      messageId: options.messageId
    }));
    const api = (preparedRequest == null ? void 0 : preparedRequest.api) ?? this.api;
    const headers = (preparedRequest == null ? void 0 : preparedRequest.headers) !== void 0 ? normalizeHeaders(preparedRequest.headers) : baseHeaders;
    const body = (preparedRequest == null ? void 0 : preparedRequest.body) !== void 0 ? preparedRequest.body : {
      ...resolvedBody,
      ...options.body,
      id: options.chatId,
      messages: options.messages,
      trigger: options.trigger,
      messageId: options.messageId
    };
    const credentials = (preparedRequest == null ? void 0 : preparedRequest.credentials) ?? resolvedCredentials;
    const response = await (this.fetch ?? globalThis.fetch)(api, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...headers
      },
      body: JSON.stringify(body),
      credentials,
      signal: abortSignal
    });
    if (!response.ok) throw await createUIApiCallError({
      response,
      url: api,
      fallbackMessage: "Failed to fetch the chat response."
    });
    if (!response.body) throw new EmptyResponseBodyError({ message: "The response body is empty." });
    return this.processResponseStream(response.body);
  }
  async reconnectToStream(options) {
    var _a3;
    const resolvedBody = await resolve(this.body);
    const resolvedHeaders = await resolve(this.headers);
    const resolvedCredentials = await resolve(this.credentials);
    const baseHeaders = {
      ...normalizeHeaders(resolvedHeaders),
      ...normalizeHeaders(options.headers)
    };
    const preparedRequest = await ((_a3 = this.prepareReconnectToStreamRequest) == null ? void 0 : _a3.call(this, {
      api: this.api,
      id: options.chatId,
      body: {
        ...resolvedBody,
        ...options.body
      },
      headers: baseHeaders,
      credentials: resolvedCredentials,
      requestMetadata: options.metadata
    }));
    let api = preparedRequest == null ? void 0 : preparedRequest.api;
    if (api == null) {
      if (options.chatId === "." || options.chatId === "..") throw new InvalidArgumentError2({
        parameter: "chatId",
        value: options.chatId,
        message: 'Chat IDs must not be "." or ".." when using the default reconnect URL.'
      });
      api = appendPathToUrl(this.api, `/${encodeURIComponent(options.chatId)}/stream`);
    }
    const headers = (preparedRequest == null ? void 0 : preparedRequest.headers) !== void 0 ? normalizeHeaders(preparedRequest.headers) : baseHeaders;
    const credentials = (preparedRequest == null ? void 0 : preparedRequest.credentials) ?? resolvedCredentials;
    const response = await (this.fetch ?? globalThis.fetch)(api, {
      method: "GET",
      headers,
      credentials,
      signal: options.abortSignal
    });
    if (response.status === 204) return null;
    if (!response.ok) throw await createUIApiCallError({
      response,
      url: api,
      fallbackMessage: "Failed to fetch the chat response."
    });
    if (!response.body) throw new EmptyResponseBodyError({ message: "The response body is empty." });
    return this.processResponseStream(response.body);
  }
};
var DefaultChatTransport = class extends HttpChatTransport {
  constructor(options = {}) {
    super(options);
  }
  processResponseStream(stream) {
    return parseJsonEventStream({
      stream,
      schema: uiMessageChunkSchema
    }).pipeThrough(new TransformStream({ async transform(chunk, controller) {
      if (!chunk.success) throw chunk.error;
      controller.enqueue(chunk.value);
    } }));
  }
};
var AbstractChat = class {
  constructor({ generateId: generateId2 = generateId, id = generateId2(), transport = new DefaultChatTransport(), messageMetadataSchema, dataPartSchemas, state, onError, onToolCall, onFinish, onData, sendAutomaticallyWhen }) {
    this.pendingMessagePreparations = /* @__PURE__ */ new Set();
    this.activeResponse = void 0;
    this.activeResumeRequest = void 0;
    this.resumableStreamState = void 0;
    this.jobExecutor = new SerialJobExecutor();
    this.sendMessage = async (message, options) => {
      var _a3;
      if (message == null) {
        let messageId = this.pendingApprovalMessageId;
        if (messageId == null) {
          messageId = (_a3 = this.lastMessage) == null ? void 0 : _a3.id;
          for (let i = this.state.messages.length - 1; i >= 0; i--) {
            const candidate = this.state.messages[i];
            if (candidate.role === "assistant" && candidate.parts.some((part) => isToolUIPart(part) && part.state === "approval-responded")) {
              messageId = candidate.id;
              break;
            }
          }
        }
        const pendingApprovalMessageIndex = messageId != null && messageId === this.pendingApprovalMessageId ? this.state.messages.findIndex((message2) => message2.id === messageId) : -1;
        await this.makeRequestForToolApproval({
          messageId,
          messageIndex: pendingApprovalMessageIndex,
          ...options
        });
        return;
      }
      let uiMessage;
      if ("text" in message || "files" in message) {
        const abortController = new AbortController();
        this.pendingMessagePreparations.add(abortController);
        let fileParts;
        try {
          fileParts = Array.isArray(message.files) ? message.files : await convertFileListToFileUIParts(message.files);
        } finally {
          this.pendingMessagePreparations.delete(abortController);
        }
        if (abortController.signal.aborted) return;
        uiMessage = { parts: [...fileParts, ..."text" in message && message.text != null ? [{
          type: "text",
          text: message.text
        }] : []] };
      } else uiMessage = message;
      if (message.messageId != null) {
        const messageIndex = this.state.messages.findIndex((m) => m.id === message.messageId);
        if (messageIndex === -1) throw new InvalidArgumentError2({
          parameter: "message.messageId",
          value: message.messageId,
          message: `message with id ${message.messageId} not found`
        });
        if (this.state.messages[messageIndex].role !== "user") throw new InvalidArgumentError2({
          parameter: "message.messageId",
          value: message.messageId,
          message: `message with id ${message.messageId} is not a user message`
        });
        this.state.messages = this.state.messages.slice(0, messageIndex + 1);
        this.state.replaceMessage(messageIndex, {
          id: message.messageId,
          ...uiMessage,
          role: uiMessage.role ?? "user",
          metadata: message.metadata
        });
      } else this.state.pushMessage({
        ...uiMessage,
        id: uiMessage.id ?? this.generateId(),
        role: uiMessage.role ?? "user",
        metadata: message.metadata
      });
      await this.makeRequest({
        trigger: "submit-message",
        messageId: message.messageId,
        ...options
      });
    };
    this.regenerate = async ({ messageId, ...options } = {}) => {
      const messageIndex = messageId == null ? this.state.messages.length - 1 : this.state.messages.findIndex((message) => message.id === messageId);
      if (messageIndex === -1) throw new InvalidArgumentError2({
        parameter: "messageId",
        value: messageId,
        message: `message ${messageId} not found`
      });
      this.state.messages = this.state.messages.slice(0, this.messages[messageIndex].role === "assistant" ? messageIndex : messageIndex + 1);
      await this.makeRequest({
        trigger: "regenerate-message",
        messageId,
        ...options
      });
    };
    this.resumeStream = async (options = {}) => {
      await this.makeRequest({
        trigger: "resume-stream",
        ...options
      });
    };
    this.clearError = () => {
      if (this.status === "error") {
        this.state.error = void 0;
        this.setStatus({ status: "ready" });
      }
    };
    this.addToolApprovalResponse = async ({ id: id2, approved, reason, options }) => this.jobExecutor.run(async () => {
      const messages = this.state.messages;
      const updatePart = (part) => isToolUIPart(part) && part.state === "approval-requested" && part.approval.id === id2 ? {
        ...part,
        state: "approval-responded",
        approval: {
          ...part.approval,
          id: id2,
          approved,
          reason
        }
      } : part;
      const messageIndex = messages.findIndex((message) => message.parts.some((part) => isToolUIPart(part) && part.state === "approval-requested" && part.approval.id === id2));
      if (messageIndex !== -1) {
        const message = messages[messageIndex];
        this.state.replaceMessage(messageIndex, {
          ...message,
          parts: message.parts.map(updatePart)
        });
        this.pendingApprovalMessageId = message.id;
      }
      if (this.activeResponse) this.activeResponse.state.message.parts = this.activeResponse.state.message.parts.map(updatePart);
      if (this.status !== "streaming" && this.status !== "submitted" && this.sendAutomaticallyWhen) this.shouldSendAutomatically().then((shouldSend) => {
        var _a3;
        if (shouldSend) {
          const messageId = messageIndex === -1 ? (_a3 = this.lastMessage) == null ? void 0 : _a3.id : messages[messageIndex].id;
          this.makeRequestForToolApproval({
            messageId,
            messageIndex,
            ...options
          });
        }
      });
    });
    this.addToolOutput = async ({ state: state2, toolCallId, output, errorText: errorText2, options }) => this.jobExecutor.run(async () => {
      const messages = this.state.messages;
      const lastMessage = messages[messages.length - 1];
      const updatePart = (part) => {
        if (!isToolUIPart(part) || part.toolCallId !== toolCallId) return part;
        const { approval: existingApproval, ...toolPart } = part;
        const approval = (existingApproval == null ? void 0 : existingApproval.approved) === true ? { approval: {
          ...existingApproval,
          approved: existingApproval.approved
        } } : {};
        return state2 === "output-error" ? {
          ...toolPart,
          ...approval,
          state: state2,
          input: part.input,
          output: void 0,
          errorText: errorText2
        } : {
          ...toolPart,
          ...approval,
          state: "output-available",
          input: part.input,
          output,
          errorText: void 0
        };
      };
      this.state.replaceMessage(messages.length - 1, {
        ...lastMessage,
        parts: lastMessage.parts.map(updatePart)
      });
      if (this.activeResponse) this.activeResponse.state.message.parts = this.activeResponse.state.message.parts.map(updatePart);
      if (this.status !== "streaming" && this.status !== "submitted" && this.sendAutomaticallyWhen) this.shouldSendAutomatically().then((shouldSend) => {
        var _a3;
        if (shouldSend) this.makeRequest({
          trigger: "submit-message",
          messageId: (_a3 = this.lastMessage) == null ? void 0 : _a3.id,
          ...options
        });
      });
    });
    this.addToolResult = this.addToolOutput;
    this.stop = async () => {
      var _a3, _b;
      for (const controller of this.pendingMessagePreparations) controller.abort();
      (_a3 = this.activeResumeRequest) == null ? void 0 : _a3.abortController.abort();
      (_b = this.activeResponse) == null ? void 0 : _b.abortController.abort();
    };
    this.id = id;
    this.transport = transport;
    this.generateId = generateId2;
    this.messageMetadataSchema = messageMetadataSchema;
    this.dataPartSchemas = dataPartSchemas;
    this.state = state;
    this.onError = onError;
    this.onToolCall = onToolCall;
    this.onFinish = onFinish;
    this.onData = onData;
    this.sendAutomaticallyWhen = sendAutomaticallyWhen;
  }
  /**
  * Hook status:
  *
  * - `submitted`: The message has been sent to the API and we're awaiting the start of the response stream.
  * - `streaming`: The response is actively streaming in from the API, receiving chunks of data.
  * - `ready`: The full response has been received and processed; a new user message can be submitted.
  * - `error`: An error occurred during the API request, preventing successful completion.
  */
  get status() {
    return this.state.status;
  }
  setStatus({ status, error }) {
    if (this.status === status) return;
    this.state.status = status;
    this.state.error = error;
  }
  get error() {
    return this.state.error;
  }
  get messages() {
    return this.state.messages;
  }
  get lastMessage() {
    return this.state.messages[this.state.messages.length - 1];
  }
  set messages(messages) {
    this.state.messages = messages;
  }
  async shouldSendAutomatically() {
    if (!this.sendAutomaticallyWhen) return false;
    const result = this.sendAutomaticallyWhen({ messages: this.state.messages });
    if (result && typeof result === "object" && "then" in result) return await result;
    return result;
  }
  async makeRequestForToolApproval({ messageId, messageIndex, ...options }) {
    var _a3;
    const consumesPendingApproval = messageId != null && messageId === this.pendingApprovalMessageId;
    if (consumesPendingApproval) this.pendingApprovalMessageId = void 0;
    await this.makeRequest({
      trigger: "submit-message",
      messageId,
      ...options
    });
    if (consumesPendingApproval && this.status === "error" && this.pendingApprovalMessageId == null) this.pendingApprovalMessageId = ((_a3 = this.state.messages[messageIndex]) == null ? void 0 : _a3.id) ?? messageId;
  }
  async makeRequest({ trigger, metadata, headers, body, messageId }) {
    var _a3, _b, _c;
    if (trigger !== "resume-stream") this.resumableStreamState = void 0;
    const abortController = new AbortController();
    const activeResumeRequest = trigger === "resume-stream" ? { abortController } : void 0;
    if (activeResumeRequest) {
      (_a3 = this.activeResumeRequest) == null ? void 0 : _a3.abortController.abort();
      this.activeResumeRequest = activeResumeRequest;
    }
    const isCurrentRequest = () => activeResumeRequest == null || this.activeResumeRequest === activeResumeRequest;
    const clearActiveResumeRequest = () => {
      if (this.activeResumeRequest === activeResumeRequest) this.activeResumeRequest = void 0;
    };
    let resumeStream;
    if (trigger === "resume-stream") try {
      const reconnect = await this.transport.reconnectToStream({
        chatId: this.id,
        abortSignal: abortController.signal,
        metadata,
        headers,
        body
      });
      if (abortController.signal.aborted || !isCurrentRequest()) {
        await (reconnect == null ? void 0 : reconnect.cancel().catch(() => {
        }));
        if (isCurrentRequest()) {
          this.setStatus({ status: "ready" });
          this.resumableStreamState = void 0;
        }
        clearActiveResumeRequest();
        return;
      }
      if (reconnect == null) {
        this.setStatus({ status: "ready" });
        this.resumableStreamState = void 0;
        clearActiveResumeRequest();
        return;
      }
      resumeStream = reconnect;
    } catch (err) {
      if (abortController.signal.aborted || err.name === "AbortError") {
        if (isCurrentRequest()) {
          this.setStatus({ status: "ready" });
          this.resumableStreamState = void 0;
        }
        clearActiveResumeRequest();
        return;
      }
      if (!isCurrentRequest()) return;
      if (this.onError && err instanceof Error) this.onError(err);
      this.setStatus({
        status: "error",
        error: err
      });
      clearActiveResumeRequest();
      return;
    }
    this.setStatus({
      status: "submitted",
      error: void 0
    });
    const lastMessage = this.lastMessage;
    const responseMessageIndex = trigger === "submit-message" && messageId != null ? this.state.messages.findIndex((message) => message.id === messageId) : this.state.messages.length - 1;
    const responseMessage = responseMessageIndex === -1 ? lastMessage : this.state.messages[responseMessageIndex];
    const resumableResponseMessage = trigger === "resume-stream" && (responseMessage == null ? void 0 : responseMessage.role) === "assistant" && responseMessage.parts.some((part) => isToolUIPart(part) && (part.state === "input-streaming" || part.state === "approval-responded")) ? this.state.snapshot(responseMessage) : void 0;
    const usesEarlierAssistantMessage = responseMessageIndex !== -1 && responseMessageIndex < this.state.messages.length - 1 && (responseMessage == null ? void 0 : responseMessage.role) === "assistant";
    let isAbort = false;
    let isDisconnect = false;
    let isError = false;
    let activeResponse;
    try {
      const response = {
        state: trigger === "resume-stream" && this.resumableStreamState != null ? this.resumableStreamState : createStreamingUIMessageState({
          lastMessage: trigger === "resume-stream" ? resumableResponseMessage : trigger === "regenerate-message" ? void 0 : this.state.snapshot(responseMessage),
          messageId: this.generateId()
        }),
        abortController
      };
      activeResponse = response;
      response.abortController.signal.addEventListener("abort", () => {
        isAbort = true;
      });
      this.activeResponse = response;
      let stream;
      if (trigger === "resume-stream") stream = resumeStream;
      else stream = await this.transport.sendMessages({
        chatId: this.id,
        messages: this.state.messages,
        abortSignal: response.abortController.signal,
        metadata,
        headers,
        body,
        trigger,
        messageId
      });
      const runUpdateMessageJob = (job) => this.jobExecutor.run(() => {
        if (response.abortController.signal.aborted) return Promise.resolve();
        return job({
          state: response.state,
          write: ({ updateStatus = true } = {}) => {
            var _a4;
            if (response.abortController.signal.aborted) return;
            if (updateStatus) this.setStatus({ status: "streaming" });
            if (usesEarlierAssistantMessage) this.state.replaceMessage(responseMessageIndex, response.state.message);
            else if (response.state.message.id === ((_a4 = this.lastMessage) == null ? void 0 : _a4.id)) this.state.replaceMessage(this.state.messages.length - 1, response.state.message);
            else this.state.pushMessage(response.state.message);
          }
        });
      });
      await consumeStream({
        stream: processUIMessageStream({
          stream,
          resetStateOnMessageIdChange: trigger === "resume-stream",
          onToolCall: this.onToolCall,
          onData: this.onData,
          messageMetadataSchema: this.messageMetadataSchema,
          dataPartSchemas: this.dataPartSchemas,
          runUpdateMessageJob,
          onError: (error) => {
            throw error;
          }
        }),
        abortSignal: response.abortController.signal,
        onError: (error) => {
          throw error;
        }
      });
      if (isAbort) {
        if (isCurrentRequest()) {
          this.setStatus({ status: "ready" });
          if (this.resumableStreamState === response.state) this.resumableStreamState = void 0;
        }
        return null;
      }
      if (isCurrentRequest()) {
        this.setStatus({ status: "ready" });
        if (this.resumableStreamState === response.state) this.resumableStreamState = void 0;
      }
    } catch (err) {
      if (isAbort || err.name === "AbortError") {
        isAbort = true;
        if (isCurrentRequest()) {
          this.setStatus({ status: "ready" });
          if (this.resumableStreamState === (activeResponse == null ? void 0 : activeResponse.state)) this.resumableStreamState = void 0;
        }
        return null;
      }
      if (!isCurrentRequest()) return null;
      isError = true;
      if (err instanceof TypeError && (err.message.toLowerCase().includes("fetch") || err.message.toLowerCase().includes("network"))) isDisconnect = true;
      if (isDisconnect) this.resumableStreamState = activeResponse == null ? void 0 : activeResponse.state;
      else if (this.resumableStreamState === (activeResponse == null ? void 0 : activeResponse.state)) this.resumableStreamState = void 0;
      if (this.onError && err instanceof Error) this.onError(err);
      this.setStatus({
        status: "error",
        error: err
      });
    } finally {
      try {
        if (activeResponse) (_b = this.onFinish) == null ? void 0 : _b.call(this, {
          message: activeResponse.state.message,
          messages: this.state.messages,
          isAbort,
          isDisconnect,
          isError,
          finishReason: activeResponse.state.finishReason
        });
      } finally {
        if (this.activeResponse === activeResponse) this.activeResponse = void 0;
        clearActiveResumeRequest();
      }
    }
    if (!isError && await this.shouldSendAutomatically()) await this.makeRequest({
      trigger: "submit-message",
      messageId: (_c = this.lastMessage) == null ? void 0 : _c.id,
      metadata,
      headers,
      body
    });
  }
};

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/api.js
function tokenOf(value) {
  return typeof value === "string" && value !== "" ? value : null;
}
function clean(query) {
  return Object.fromEntries(Object.entries(query).filter((entry) => entry[1] !== void 0 && entry[1] !== ""));
}
var ChatApi = class {
  constructor(api) {
    __publicField(this, "api");
    this.api = api;
  }
  /** How many of the caller's conversations wait for them (`GET /api/agents/conversationAttention`). */
  attention() {
    return this.get(chatPath("attention"));
  }
  conversationLinks(id) {
    return this.get(`${chatPath("conversation", id)}/links`);
  }
  async shareCandidates(id) {
    return this.get(`${chatPath("conversation", id)}/shareCandidates`);
  }
  async shares(id) {
    return this.get(`${chatPath("conversation", id)}/shares`);
  }
  share(id, userId) {
    return this.send(`${chatPath("conversation", id)}/shares/${encodeURIComponent(userId)}`, "PUT");
  }
  revokeShare(id, userId) {
    return this.api.request({
      path: `${chatPath("conversation", id)}/shares/${encodeURIComponent(userId)}`,
      method: "DELETE"
    });
  }
  configuration(id, signal) {
    return this.get(chatPath("config", id), void 0, signal);
  }
  configure(id, config, selectedModel) {
    return this.send(chatPath("config", id), "PATCH", {
      config,
      selectedModel
    });
  }
  /** Use the host's authenticated HTTP boundary; framing, parsing and replay remain the SDK's. */
  transport(id, accepted, resent, reconnecting) {
    return new DefaultChatTransport({
      api: chatPath("messages", id),
      prepareSendMessagesRequest: ({ messages, body }) => {
        if (body == null ? void 0 : body.resendInput)
          return {
            api: `${chatPath("conversation", id)}/resend`,
            body: body.resendInput
          };
        if (body == null ? void 0 : body.approvalInput)
          return {
            api: `${chatPath("conversation", id)}/approval`,
            body: body.approvalInput
          };
        const current = messages.at(-1);
        return {
          body: {
            ...body,
            message: {
              id: current.id,
              role: "user",
              parts: current.parts.filter((part) => part.type === "text")
            }
          }
        };
      },
      prepareReconnectToStreamRequest: () => ({ api: chatPath("events", id) }),
      fetch: async (input, init) => {
        const recovered = (init == null ? void 0 : init.method) === "GET" ? reconnecting == null ? void 0 : reconnecting() : void 0;
        try {
          const body = typeof (init == null ? void 0 : init.body) === "string" ? JSON.parse(init.body) : void 0;
          const stream = await this.api.stream({
            path: typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url,
            method: (init == null ? void 0 : init.method) === "POST" ? "POST" : "GET",
            ...body ? { json: body } : {},
            ...(init == null ? void 0 : init.signal) ? { signal: init.signal } : {}
          });
          recovered == null ? void 0 : recovered(true);
          const path = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
          if ((init == null ? void 0 : init.method) === "POST" && path.endsWith("/resend")) {
            try {
              await (resent == null ? void 0 : resent(body));
            } catch (error) {
              await stream.cancel().catch(() => {
              });
              throw error;
            }
          }
          if ((init == null ? void 0 : init.method) === "POST" && (body == null ? void 0 : body.message) && typeof body.message === "object" && "id" in body.message && typeof body.message.id === "string")
            accepted(body.message.id);
          return new Response(stream, { headers: UI_MESSAGE_STREAM_HEADERS });
        } catch (error) {
          if (error instanceof ApiClientError && error.status === 204) {
            recovered == null ? void 0 : recovered(false);
            return new Response(null, { status: 204 });
          }
          throw error;
        }
      }
    });
  }
  async conversations(query = {}) {
    const page = await this.page(chatPath("conversations"), {
      q: query.q,
      archived: query.archived === void 0 ? void 0 : String(query.archived),
      agentId: query.agentId,
      mode: query.mode,
      source: query.source,
      pageToken: query.pageToken,
      pageSize: query.pageSize
    });
    return {
      items: page.data,
      nextCursor: tokenOf(page.meta.nextPageToken)
    };
  }
  createConversation(request) {
    return this.send(chatPath("conversations"), "POST", request);
  }
  conversation(id) {
    return this.get(chatPath("conversation", id));
  }
  updateConversation(id, patch) {
    return this.send(chatPath("conversation", id), "PATCH", patch);
  }
  /** A page of messages; `nextCursor` asks for the older ones. */
  async messages(id, query = {}) {
    const page = await this.page(chatPath("messages", id), {
      ...query
    });
    const nextCursor = tokenOf(page.meta.nextPageToken);
    return {
      items: page.data,
      hasMore: nextCursor !== null,
      lastSeq: Number(page.meta.lastSeq ?? 0),
      nextCursor,
      ...typeof page.meta.nextAfter === "number" ? { nextAfter: page.meta.nextAfter } : {}
    };
  }
  finalize(id) {
    return this.send(`${chatPath("conversation", id)}/finalize`, "POST", {});
  }
  /** Uploads a file to send with a message; it is the caller's alone until sent (`attachmentIds`). */
  async uploadAttachment(file, signal) {
    const form = new FormData();
    form.set("file", file);
    const { data } = await this.api.request({
      path: chatPath("attachments"),
      method: "POST",
      body: form,
      ...signal ? { signal } : {}
    });
    return data;
  }
  /** Discards an upload not sent yet. */
  async discardAttachment(id) {
    await this.api.request({
      path: chatPath("attachment", id),
      method: "DELETE"
    });
  }
  markRead(id) {
    return this.send(chatPath("markRead", id), "POST");
  }
  /**
   * One message while the agent works on the conversation: it joins that work (steered into the running turn, or
   * taken as the next one). Answers the saved message, `metadata.queue` `queued` until the agent takes it; refused
   * (`409`) when the agent is not working, when it is sent as usual instead.
   */
  queue(id, input) {
    var _a3;
    return this.send(chatPath("queue", id), "POST", {
      message: {
        id: input.clientId,
        role: "user",
        parts: [{ type: "text", text: input.content }]
      },
      ...input.context ? { context: input.context } : {},
      ...((_a3 = input.attachmentIds) == null ? void 0 : _a3.length) ? { attachmentIds: input.attachmentIds } : {}
    });
  }
  /** Deletes the conversation for good, with its messages and files. */
  async deleteConversation(id) {
    await this.api.request({
      path: chatPath("conversation", id),
      method: "DELETE"
    });
  }
  /** Takes back a queued message its runner has not taken (`409` once it has). */
  async withdraw(id, messageId) {
    await this.api.request({
      path: `${chatPath("messages", id)}/${encodeURIComponent(messageId)}/withdraw`,
      method: "POST",
      json: {}
    });
  }
  /** Tokens, context window and cost over the conversation's runs, as far as their tools report them. */
  usage(id, signal) {
    return this.get(chatPath("usage", id), void 0, signal);
  }
  /** Requests cancellation. Only execution.status=idle confirms termination and synchronized history. */
  stop(id) {
    return this.send(chatPath("stop", id), "POST");
  }
  async agents() {
    return (await this.page(chatPath("agents"))).data;
  }
  /** The public catalog of enabled chat models, never the service-management resource. */
  models(signal) {
    return this.get("agents/models", { kind: "chat" }, signal);
  }
  preferences() {
    return this.get(chatPath("preferences"));
  }
  updatePreferences(patch) {
    return this.send(chatPath("preferences"), "PATCH", patch);
  }
  settings() {
    return this.get(chatPath("settings"));
  }
  updateSettings(patch) {
    return this.send(chatPath("settings"), "PATCH", patch);
  }
  page(path, query) {
    return this.read(path, query);
  }
  async get(path, query, signal) {
    return (await this.read(path, query, signal)).data;
  }
  read(path, query, signal) {
    const values = query ? clean(query) : {};
    return this.api.request({
      path,
      ...Object.keys(values).length > 0 ? { query: values } : {},
      ...signal ? { signal } : {}
    });
  }
  async send(path, method, json3) {
    const { data } = await this.api.request({
      path,
      method,
      ...json3 === void 0 ? {} : { json: json3 }
    });
    return data;
  }
};

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/coalesced-invalidation.js
var CHAT_INVALIDATION_MS = 150;
function coalescedInvalidation(client, delay2 = CHAT_INVALIDATION_MS) {
  const keys = /* @__PURE__ */ new Map();
  const scheduled = createRealtimeRefresh(async (signal) => {
    const due = [...keys.values()];
    keys.clear();
    await Promise.all(due.filter(({ queryKey: key, exact }) => !due.some((other) => !other.exact && (other.queryKey.length < key.length || exact && other.queryKey.length === key.length) && other.queryKey.every((part, index) => part === key[index]))).map(({ queryKey, exact }) => refreshRealtimeQueries(client, { queryKey, exact }, signal)));
  }, { delayMs: delay2 });
  return {
    add(queryKey, exact = false) {
      keys.set(JSON.stringify([queryKey, exact]), { queryKey, exact });
      scheduled.request();
    },
    stop: scheduled.close
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/feedback.js
function chatIsRunning(conversation) {
  return (conversation == null ? void 0 : conversation.execution) ? conversation.execution.status === "running" : Boolean(conversation == null ? void 0 : conversation.run);
}
function chatFeedback(input) {
  var _a3, _b, _c, _d, _e, _f, _g;
  const status = ((_a3 = input.submission) == null ? void 0 : _a3.released) ? void 0 : (_b = input.submission) == null ? void 0 : _b.status;
  if (status === "unknown" || status === "creationUnknown")
    return "unknown";
  if (status === "sending" || status === "creating")
    return "sending";
  if (status === "notSubmitted")
    return "failed";
  if (input.stopping && input.running)
    return "stopping";
  if (!input.running && ((_c = input.execution) == null ? void 0 : _c.requiresEffectReview))
    return "effectReview";
  if ((_d = input.stream) == null ? void 0 : _d.error)
    return "unknown";
  if (input.running) {
    if (input.hasOutput)
      return null;
    return input.execution || ((_e = input.stream) == null ? void 0 : _e.status) === "streaming" ? "thinking" : "waiting";
  }
  return ((_f = input.execution) == null ? void 0 : _f.outcome) === "completed" ? null : ((_g = input.execution) == null ? void 0 : _g.outcome) ?? null;
}
function chatNearBottom(element) {
  return element.scrollHeight - element.clientHeight - element.scrollTop <= 64;
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/submissions.js
var ChatSubmissions = class {
  constructor(api, updated, timeoutMs = 3e4, confirmed = () => {
  }) {
    __publicField(this, "api");
    __publicField(this, "updated");
    __publicField(this, "timeoutMs");
    __publicField(this, "confirmed");
    __publicField(this, "records", []);
    __publicField(this, "generation", 0);
    __publicField(this, "observers", /* @__PURE__ */ new Set());
    __publicField(this, "listeners", /* @__PURE__ */ new Set());
    __publicField(this, "subscribe", (listener) => {
      this.listeners.add(listener);
      return () => this.listeners.delete(listener);
    });
    __publicField(this, "snapshot", () => this.records);
    this.api = api;
    this.updated = updated;
    this.timeoutMs = timeoutMs;
    this.confirmed = confirmed;
  }
  onUpdated(callback) {
    this.observers.add(callback);
    return () => this.observers.delete(callback);
  }
  notify(detail, record2, created) {
    this.updated(detail, record2, created);
    for (const callback of this.observers)
      callback(detail, record2, created);
  }
  publish() {
    this.records = [...this.records];
    for (const listener of this.listeners)
      listener();
  }
  blocked(id, key) {
    return this.records.some((record2) => (id ? record2.conversationId === id : record2.editorKey === key) && !record2.released && !["confirmed", "rejected"].includes(record2.status));
  }
  submit(input) {
    var _a3;
    if (!input.content.trim() && !input.attachments.length || [...input.content].length > MESSAGE_CONTENT_MAX || this.blocked(input.conversationId, input.editorKey))
      return false;
    const ui = ((_a3 = input.context) == null ? void 0 : _a3.ui) ? clonePageUIContext(input.context.ui) : void 0;
    const record2 = {
      ...structuredClone(input),
      ...input.context ? {
        context: {
          ...structuredClone(input.context),
          ...ui ? { ui } : {}
        }
      } : {},
      clientId: createUuid(),
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      operation: 0,
      status: input.conversationId ? "sending" : "creating"
    };
    this.records.push(record2);
    this.publish();
    void this.run(record2);
    return true;
  }
  async deadline(request) {
    let timer;
    try {
      return await Promise.race([
        request,
        new Promise((_resolve, reject) => {
          timer = setTimeout(() => reject(new Error("Chat response timed out")), this.timeoutMs);
        })
      ]);
    } finally {
      if (timer)
        clearTimeout(timer);
    }
  }
  valid(record2, generation, operation) {
    return generation === this.generation && record2.operation === operation;
  }
  /** Audited before-write protocol errors only. NOT_FOUND may occur after send commits. */
  refused(error, creating) {
    if (!error || typeof error !== "object")
      return false;
    const value = error;
    return value.domain === "agents" && typeof value.reason === "string" && (["INVALID_REQUEST", "FORBIDDEN", "CONFLICT"].includes(value.reason) || creating && ["AGENT_NOT_FOUND", "CONVERSATION_CONFLICT"].includes(value.reason));
  }
  async run(record2) {
    const generation = this.generation;
    const operation = record2.operation;
    let id = record2.conversationId;
    if (!id) {
      try {
        const created = await this.deadline(this.api.createConversation(record2.create));
        if (!this.valid(record2, generation, operation))
          return;
        id = created.id;
        record2.conversationId = id;
        record2.status = "sending";
        this.notify(created, record2, true);
        this.publish();
      } catch (error) {
        if (!this.valid(record2, generation, operation))
          return;
        record2.error = error;
        record2.status = this.refused(error, true) ? "notSubmitted" : "creationUnknown";
        this.publish();
        return;
      }
    }
    try {
      const result = await this.deadline(this.api.sendMessage(id, {
        ...record2.agentId ? { agentId: record2.agentId } : {},
        ...record2.runnerId ? { runnerId: record2.runnerId } : {},
        ...record2.effort !== void 0 ? { effort: record2.effort } : {},
        content: record2.content,
        clientId: record2.clientId,
        ...record2.context ? { context: record2.context } : {},
        ...record2.attachments.length ? { attachmentIds: record2.attachments.map((file) => file.id) } : {}
      }));
      if (!this.valid(record2, generation, operation))
        return;
      this.confirm(record2, result.message);
      this.notify(result.conversation, record2, false);
      this.publish();
    } catch (error) {
      if (!this.valid(record2, generation, operation) || record2.message)
        return;
      record2.error = error;
      record2.status = this.refused(error, false) ? "notSubmitted" : "unknown";
      this.publish();
      if (record2.status === "unknown")
        void this.reconcile(record2.clientId);
    }
  }
  confirm(record2, message) {
    record2.message = message;
    record2.status = "confirmed";
    this.confirmed(message.metadata.conversationId, message);
  }
  observe(id, messages) {
    let changed = false;
    for (const record2 of this.records) {
      if (record2.conversationId !== id || record2.status === "confirmed")
        continue;
      const found = messages.find((message) => {
        var _a3;
        return (((_a3 = message.metadata) == null ? void 0 : _a3.clientId) ?? message.id) === record2.clientId;
      });
      if (found) {
        this.confirm(record2, found);
        changed = true;
      }
    }
    if (changed)
      this.publish();
  }
  /**
   * Looks for an uncertain message in the saved history and confirms it once it appears. It never concludes the send
   * failed: the request may have timed out only in the page while the server still writes it, so an idle conversation
   * whose history lacks the message proves nothing. Only a refusal the server returns before writing (`refused`)
   * makes a send `notSubmitted`.
   */
  async reconcile(clientId) {
    const record2 = this.records.find((item) => item.clientId === clientId);
    if (!(record2 == null ? void 0 : record2.conversationId) || record2.status !== "unknown")
      return;
    const generation = this.generation;
    const operation = record2.operation;
    let cursor = null;
    const seen = /* @__PURE__ */ new Set();
    try {
      do {
        const page = await this.deadline(this.api.messages(record2.conversationId, {
          ...cursor ? { pageToken: cursor } : {}
        }));
        if (!this.valid(record2, generation, operation))
          return;
        this.observe(record2.conversationId, page.items);
        if (record2.message)
          return;
        cursor = page.nextCursor;
        if (cursor && seen.has(cursor))
          return;
        if (cursor)
          seen.add(cursor);
      } while (cursor);
    } catch {
    }
  }
  resumeCreation(clientId, id) {
    const record2 = this.records.find((item) => item.clientId === clientId);
    if (!record2 || record2.status !== "creationUnknown" || id && this.blocked(id, record2.editorKey))
      return false;
    record2.operation += 1;
    record2.conversationId = id;
    record2.status = id ? "sending" : "creating";
    this.publish();
    void this.run(record2);
    return true;
  }
  releaseUnknown(clientId) {
    const record2 = this.records.find((item) => item.clientId === clientId);
    if ((record2 == null ? void 0 : record2.status) !== "unknown" || record2.released)
      return false;
    record2.released = true;
    record2.operation += 1;
    this.publish();
    return true;
  }
  /**
   * Puts back a message an existing conversation refused before writing it, as the application kept it across a
   * reload; it is not sent again. Refused when its conversation already has a message in flight or it is known.
   */
  restore(record2) {
    if (this.records.some((item) => item.clientId === record2.clientId) || this.blocked(record2.conversationId, record2.editorKey))
      return false;
    this.records.push({
      ...record2,
      operation: 0,
      status: "notSubmitted"
    });
    this.publish();
    return true;
  }
  editRejected(clientId) {
    const record2 = this.records.find((item) => item.clientId === clientId);
    if ((record2 == null ? void 0 : record2.status) !== "notSubmitted")
      return null;
    record2.status = "rejected";
    this.publish();
    return record2;
  }
  invalidate() {
    this.generation += 1;
  }
  dispose() {
    this.invalidate();
    this.records = [];
    this.listeners.clear();
    this.observers.clear();
  }
};

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/keys.js
var chatKeys = {
  all: ["agents", "chat"],
  lists: ["agents", "chat", "conversations"],
  list: (query) => ["agents", "chat", "conversations", query],
  conversation: (id) => ["agents", "chat", "conversation", id],
  configuration: (id) => ["agents", "chat", "configuration", id],
  agents: agentsKeys.chatAgents,
  models: ["agents", "chat", "models"],
  preferences: ["agents", "chat", "preferences"],
  settings: ["agents", "chat", "settings"],
  presets: ["agents", "chat", "presets"]
};

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/shared/file-input-failures.js
var fileInputFailureTitles = {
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
};
function isFileInputFailureReason(value) {
  return typeof value === "string" && Object.hasOwn(fileInputFailureTitles, value);
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/lib/tool-summary.js
function toolSummary(input) {
  if (typeof input === "string")
    return firstLine(input) || null;
  if (!input || typeof input !== "object")
    return null;
  const record2 = input;
  const command = record2.command ?? record2.cmd;
  if (typeof command === "string" && command.trim())
    return `$ ${firstLine(command)}`;
  if (Array.isArray(command) && command.every((part) => typeof part === "string")) {
    const parts = command;
    const script = parts.length === 3 && /^(ba|z)?sh$/u.test(parts[0] ?? "") && (parts[1] ?? "").startsWith("-") ? parts[2] ?? "" : parts.join(" ");
    return script.trim() ? `$ ${firstLine(script)}` : null;
  }
  for (const key of [
    "file_path",
    "filePath",
    "path",
    "pattern",
    "url",
    "query",
    "description"
  ]) {
    const value = record2[key];
    if (typeof value === "string" && value.trim())
      return firstLine(value);
  }
  return null;
}
function firstLine(text2) {
  const line = text2.trim().split("\n", 1)[0] ?? "";
  return line.length > 200 ? `${line.slice(0, 199)}…` : line;
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/message-model.js
var EMPTY_MESSAGES = {
  items: [],
  pending: [],
  hasMore: false,
  olderToken: null,
  lastSeq: 0,
  loaded: false
};
function mergeUIMessages(current, batch, activeId) {
  var _a3, _b;
  const accepted = new Set(batch.flatMap((message) => {
    var _a4;
    return message.role === "user" ? [((_a4 = message.metadata) == null ? void 0 : _a4.clientId) ?? message.id] : [];
  }));
  const byId = new Map(current.filter((message) => {
    var _a4;
    return !(message.role === "user" && ((_a4 = message.metadata) == null ? void 0 : _a4.seq) === void 0 && accepted.has(message.id) && !batch.some((item) => item.id === message.id));
  }).map((message) => [message.id, message]));
  for (const message of batch) {
    const previous = byId.get(message.id);
    if (previous && (message.id === activeId || (((_a3 = previous.metadata) == null ? void 0 : _a3.revision) ?? 0) > (((_b = message.metadata) == null ? void 0 : _b.revision) ?? 0)))
      continue;
    byId.set(message.id, message);
  }
  const ordered = [...byId.values()].sort((a, b) => {
    var _a4, _b2, _c, _d;
    const left = (_a4 = a.metadata) == null ? void 0 : _a4.seq, right = (_b2 = b.metadata) == null ? void 0 : _b2.seq;
    if (left !== void 0 && right !== void 0)
      return left - right;
    if (left !== void 0)
      return -1;
    if (right !== void 0)
      return 1;
    return (((_c = a.metadata) == null ? void 0 : _c.createdAt) ?? "").localeCompare(((_d = b.metadata) == null ? void 0 : _d.createdAt) ?? "");
  });
  const active = activeId ? byId.get(activeId) : void 0;
  return active ? [...ordered.filter((message) => message.id !== activeId), active] : ordered;
}
function messagesReducer(state, action) {
  var _a3;
  switch (action.type) {
    case "replaceHistory":
      return {
        ...state,
        items: state.items.filter((message) => {
          var _a4, _b;
          return ((_a4 = message.metadata) == null ? void 0 : _a4.seq) !== void 0 && message.metadata.seq <= action.seq || message.role === "assistant" && ((_b = message.metadata) == null ? void 0 : _b.executionId) === action.executionId;
        }),
        lastSeq: Math.max(state.lastSeq, action.lastSeq)
      };
    case "page": {
      const items = mergeUIMessages(state.items, action.page.items);
      return {
        ...state,
        items,
        pending: state.pending.filter((pending) => !items.some((message) => {
          var _a4;
          return message.id === pending.clientId || ((_a4 = message.metadata) == null ? void 0 : _a4.clientId) === pending.clientId;
        })),
        hasMore: action.older || !state.loaded ? action.page.hasMore : state.hasMore,
        olderToken: action.older || !state.loaded ? action.page.nextCursor : state.olderToken,
        lastSeq: Math.max(state.lastSeq, action.page.lastSeq),
        loaded: true
      };
    }
    case "confirmed":
      return messagesReducer(state, {
        type: "page",
        page: {
          items: [action.message],
          lastSeq: ((_a3 = action.message.metadata) == null ? void 0 : _a3.seq) ?? state.lastSeq,
          hasMore: state.hasMore,
          nextCursor: state.olderToken
        }
      });
    case "sending":
      return { ...state, pending: [...state.pending, action.message] };
    case "unknown":
    case "failed":
      return {
        ...state,
        pending: state.pending.map((message) => message.clientId === action.clientId ? {
          ...message,
          status: action.type === "unknown" ? "unknown" : "failed"
        } : message)
      };
    case "discard":
      return {
        ...state,
        pending: state.pending.filter((message) => message.clientId !== action.clientId)
      };
    case "reset":
      return EMPTY_MESSAGES;
  }
}
function chatMessageSegments(messages) {
  return messages.flatMap((message) => {
    var _a3, _b, _c, _d, _e, _f, _g;
    const partIndexes = message.parts.flatMap((part, index) => {
      var _a4, _b2;
      return part.type === "text" && !part.text.trim() && !((_b2 = (_a4 = message.metadata) == null ? void 0 : _a4.sourceRecords) == null ? void 0 : _b2.some((source) => source.partIndex === index && source.output)) || part.type === "step-start" || part.type === "reasoning" && !part.text.trim() || part.type === "data-notice" && part.id === "execution-status" && part.data.type === "completed" ? [] : [index];
    });
    if (!partIndexes.length && message.role !== "user")
      return [];
    const sources = (_a3 = message.metadata) == null ? void 0 : _a3.sourceRecords;
    if (!(sources == null ? void 0 : sources.length) || !partIndexes.length)
      return [
        {
          key: message.id,
          message,
          partIndexes,
          seq: (_b = message.metadata) == null ? void 0 : _b.seq,
          at: ((_c = message.metadata) == null ? void 0 : _c.createdAt) ?? "",
          first: true,
          last: true
        }
      ];
    if (message.role === "assistant") {
      const visible = new Set(partIndexes);
      const ordered = [...sources].sort((a, b) => a.seq - b.seq).filter((source) => visible.has(source.partIndex));
      return [
        {
          key: message.id,
          message,
          partIndexes: [
            .../* @__PURE__ */ new Set([
              ...ordered.map((source) => source.partIndex),
              ...partIndexes
            ])
          ],
          seq: ((_d = ordered[0]) == null ? void 0 : _d.seq) ?? ((_e = message.metadata) == null ? void 0 : _e.seq),
          at: ((_f = ordered[0]) == null ? void 0 : _f.createdAt) ?? ((_g = message.metadata) == null ? void 0 : _g.createdAt) ?? "",
          first: true,
          last: true
        }
      ];
    }
    const groups = /* @__PURE__ */ new Map();
    const visibleIndexes = new Set(partIndexes);
    for (const source of sources) {
      if (!message.parts[source.partIndex])
        continue;
      const group = groups.get(source.recordId) ?? {
        indexes: [],
        seq: source.seq,
        at: source.createdAt ?? message.metadata.createdAt
      };
      if (visibleIndexes.has(source.partIndex))
        group.indexes.push(source.partIndex);
      groups.set(source.recordId, group);
    }
    const entries = [...groups].filter(([, group]) => group.indexes.length);
    return entries.map(([recordId, group], index) => ({
      key: `${message.id}:${recordId}`,
      message,
      partIndexes: group.indexes,
      seq: group.seq,
      at: group.at,
      first: index === 0,
      last: index === entries.length - 1
    }));
  }).sort((a, b) => a.seq !== void 0 && b.seq !== void 0 ? a.seq - b.seq : a.at.localeCompare(b.at));
}
var READ_TOOLS = /* @__PURE__ */ new Set([
  "read",
  "grep",
  "glob",
  "ls",
  "webfetch",
  "websearch",
  "search",
  "view"
]);
var READ_COMMAND = /\b(get|list|ls|search|show|view|find|cat|grep|rg|read|status|log|diff|inbox|roster)\b/u;
var STEP_TYPES = /* @__PURE__ */ new Set(["thinking", "toolUse", "toolResult", "permission"]);
function subjectOf(event) {
  const summary = toolSummary(event.input);
  const text2 = (summary == null ? void 0 : summary.startsWith("$ ")) ? summary.slice(2) : summary;
  return text2 || event.tool || "";
}
function lineOf(event) {
  if (!event || event.type !== "toolUse")
    return { kind: "thinking" };
  const subject = subjectOf(event);
  if (!subject)
    return { kind: "thinking" };
  const tool2 = (event.tool ?? "").toLowerCase();
  const head = subject.split(/\s+/u).slice(0, 4).join(" ");
  const reads = READ_TOOLS.has(tool2) || READ_COMMAND.test(head);
  return reads ? { kind: "reading", subject } : { kind: "working", subject };
}
function liveStepsView(events2) {
  let start = 0;
  events2.forEach((event, index) => {
    var _a3;
    if (event.type === "text" && ((_a3 = event.content) == null ? void 0 : _a3.trim()))
      start = index + 1;
  });
  const steps = events2.slice(start).filter((event) => STEP_TYPES.has(event.type));
  const lastTool = [...steps].reverse().find((event) => event.type === "toolUse");
  const lastStep = steps.at(-1);
  return {
    steps,
    line: (lastStep == null ? void 0 : lastStep.type) === "thinking" ? { kind: "thinking" } : lineOf(lastTool)
  };
}
function newConversationAgent(agents, picked, lastUsed = null) {
  if (!agents)
    return null;
  return (picked ? agents.find((agent) => agent.id === picked) : void 0) ?? (lastUsed ? agents.find((agent) => agent.id === lastUsed) : void 0) ?? agents.find((agent) => agent.isMyDefault) ?? agents.find((agent) => agent.isSystemDefault) ?? null;
}
function timelineOrder(entries) {
  const timed = (values) => values.map((entry, index) => ({ entry, index })).sort((a, b) => a.entry.at.localeCompare(b.entry.at) || a.entry.rank - b.entry.rank || a.index - b.index).map(({ entry }) => entry);
  const messages = entries.filter((entry) => entry.rank === 0 && entry.seq !== void 0).sort((a, b) => a.seq - b.seq);
  if (!messages.length)
    return timed(entries);
  const remaining = timed(entries.filter((entry) => entry.rank !== 0 || entry.seq === void 0));
  const result = [];
  let cursor = 0;
  for (const message of messages) {
    while (cursor < remaining.length && remaining[cursor].at < message.at)
      result.push(remaining[cursor++]);
    result.push(message);
  }
  return [...result, ...remaining.slice(cursor)];
}
function stepLineText(t, line) {
  if (line.kind === "thinking")
    return t("chat.steps.thinking");
  return t(`chat.steps.${line.kind}`, { subject: line.subject });
}
function noticeText(t, notice, fallback, agentName, newsText, consultationIdentity) {
  var _a3, _b, _c;
  if (!notice)
    return fallback;
  switch (notice.code) {
    case "switchedToDefault":
      return t("chat.notice.switchedToDefault", {
        name: agentName(notice.agentId),
        own: agentName(notice.fromAgentId)
      });
    case "switchedToOnline":
      return t("chat.notice.switchedToOnline", {
        name: agentName(notice.agentId),
        own: agentName(notice.fromAgentId)
      });
    case "onlineFallbackUnavailable":
      return t("chat.notice.onlineFallbackUnavailable", {
        own: agentName(notice.fromAgentId),
        reason: t(`chat.availability.${notice.reason}`)
      });
    case "switchedAgent":
      return t("chat.notice.switchedAgent", {
        name: agentName(notice.agentId)
      });
    case "switchedBack":
      return t("chat.notice.switchedBack", { name: agentName(notice.agentId) });
    case "runFailed":
      return notice.reason ? t("chat.notice.runFailedReason", {
        reason: t(`failures.${notice.reason}`)
      }) : t("chat.notice.runFailed");
    // The historical code names a cancellation request, not a terminal outcome.
    case "runCancelled":
      return t("chat.notice.runCancelled");
    case "news": {
      const custom2 = newsText == null ? void 0 : newsText(notice, t);
      if (custom2 !== void 0 && custom2 !== null)
        return custom2;
      const reason = (_a3 = notice.params) == null ? void 0 : _a3.fileInputReason;
      if (notice.type === "failed" && reason !== void 0)
        return t(`chat.fileInputFailures.${isFileInputFailureReason(reason) ? reason : "preparationFailed"}`);
      if (notice.type === "failed" && notice.title === "Interrupted")
        return t("chat.executionFailed");
      if (notice.type === "thinkingAdjusted" && ((_b = notice.params) == null ? void 0 : _b.requested)) {
        const used = notice.params.used ?? "default";
        return used === "default" ? t("chat.thinking.adjustedToDefault", {
          requested: thinkingLevelText(notice.params.requested, t)
        }) : t("chat.thinking.adjusted", {
          requested: thinkingLevelText(notice.params.requested, t),
          used: thinkingLevelText(used, t)
        });
      }
      if (notice.type === "thinkingWarning" && ((_c = notice.params) == null ? void 0 : _c.level))
        return t("chat.thinking.warning", {
          level: thinkingLevelText(notice.params.level, t)
        });
      return notice.title;
    }
    case "consultation":
      if ((consultationIdentity == null ? void 0 : consultationIdentity.state) === "unavailable")
        return t("chat.consultation.unavailableTitle");
      return t((consultationIdentity == null ? void 0 : consultationIdentity.state) === "snapshot" || !consultationIdentity && (notice.identitySnapshot || !notice.agentId) ? "chat.consultation.snapshotTitle" : "chat.consultation.title", {
        name: consultationIdentity ? consultationIdentity.state === "loading" ? "…" : consultationIdentity.name : notice.agentId && !notice.identitySnapshot ? agentName(notice.agentId) : notice.agentName
      });
    default:
      return fallback;
  }
}
function thinkingLevelText(level, t) {
  return isReasoningLevel(level) ? t(`chat.thinking.levels.${level}`) : level;
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/controller.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@ai-sdk+react@4.0.131_react@19.3.1_zod@4.6.7/node_modules/@ai-sdk/react/dist/index.js
var import_react4 = __toESM(require_react());

// node_modules/.pnpm/swr@2.5.1_react@19.3.1/node_modules/swr/dist/use-swr-emll9s78.mjs
var import_react3 = __toESM(require_react(), 1);
var import_shim = __toESM(require_shim(), 1);

// node_modules/.pnpm/swr@2.5.1_react@19.3.1/node_modules/swr/dist/config-context-ext53wcz.mjs
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/dequal@2.0.3/node_modules/dequal/lite/index.mjs
var has = Object.prototype.hasOwnProperty;
function dequal(foo, bar) {
  var ctor, len;
  if (foo === bar) return true;
  if (foo && bar && (ctor = foo.constructor) === bar.constructor) {
    if (ctor === Date) return foo.getTime() === bar.getTime();
    if (ctor === RegExp) return foo.toString() === bar.toString();
    if (ctor === Array) {
      if ((len = foo.length) === bar.length) {
        while (len-- && dequal(foo[len], bar[len])) ;
      }
      return len === -1;
    }
    if (!ctor || typeof foo === "object") {
      len = 0;
      for (ctor in foo) {
        if (has.call(foo, ctor) && ++len && !has.call(bar, ctor)) return false;
        if (!(ctor in bar) || !dequal(foo[ctor], bar[ctor])) return false;
      }
      return Object.keys(bar).length === len;
    }
  }
  return foo !== foo && bar !== bar;
}

// node_modules/.pnpm/swr@2.5.1_react@19.3.1/node_modules/swr/dist/config-context-ext53wcz.mjs
var FOCUS_EVENT = 0;
var RECONNECT_EVENT = 1;
var MUTATE_EVENT = 2;
var ERROR_REVALIDATE_EVENT = 3;
var UNLOAD_EVENT = 4;
var SWRGlobalState = /* @__PURE__ */ new WeakMap();
var noop2 = () => {
};
var UNDEFINED = (
  /*#__NOINLINE__*/
  noop2()
);
var OBJECT = Object;
var isUndefined = (v) => v === UNDEFINED;
var isFunction = (v) => typeof v == "function";
var mergeObjects2 = (a, b) => ({
  ...a,
  ...b
});
var isPromiseLike = (x) => isFunction(x.then);
var EMPTY_CACHE = {};
var INITIAL_CACHE = {};
var STR_UNDEFINED = "undefined";
var isWindowDefined = typeof window != STR_UNDEFINED;
var isDocumentDefined = typeof document != STR_UNDEFINED;
var isLegacyDeno = isWindowDefined && "Deno" in window;
var hasRequestAnimationFrame = () => isWindowDefined && typeof window["requestAnimationFrame"] != STR_UNDEFINED;
var createCacheHelper = (cache2, key) => {
  const state = SWRGlobalState.get(cache2);
  return [
    // Getter
    () => !isUndefined(key) && cache2.get(key) || EMPTY_CACHE,
    // Setter
    (info) => {
      if (!isUndefined(key)) {
        const prev = cache2.get(key);
        if (!(key in INITIAL_CACHE)) {
          INITIAL_CACHE[key] = prev;
        }
        state[5](key, mergeObjects2(prev, info), prev || EMPTY_CACHE);
      }
    },
    // Subscriber
    state[6],
    // Get server cache snapshot
    () => {
      if (!isUndefined(key)) {
        if (key in INITIAL_CACHE) return INITIAL_CACHE[key];
      }
      return !isUndefined(key) && cache2.get(key) || EMPTY_CACHE;
    }
  ];
};
var online = true;
var isOnline = () => online;
var [onWindowEvent, offWindowEvent] = isWindowDefined && window.addEventListener ? [
  window.addEventListener.bind(window),
  window.removeEventListener.bind(window)
] : [
  noop2,
  noop2
];
var isVisible = () => {
  const visibilityState = isDocumentDefined && document.visibilityState;
  return isUndefined(visibilityState) || visibilityState !== "hidden";
};
var initFocus = (callback) => {
  if (isDocumentDefined) {
    document.addEventListener("visibilitychange", callback);
  }
  onWindowEvent("focus", callback);
  return () => {
    if (isDocumentDefined) {
      document.removeEventListener("visibilitychange", callback);
    }
    offWindowEvent("focus", callback);
  };
};
var initReconnect = (callback) => {
  const onOnline = () => {
    online = true;
    callback();
  };
  const onOffline = () => {
    online = false;
  };
  onWindowEvent("online", onOnline);
  onWindowEvent("offline", onOffline);
  return () => {
    offWindowEvent("online", onOnline);
    offWindowEvent("offline", onOffline);
  };
};
var preset = {
  isOnline,
  isVisible
};
var defaultConfigOptions = {
  initFocus,
  initReconnect
};
var IS_REACT_LEGACY = !import_react.default.useId;
var IS_SERVER = !isWindowDefined || isLegacyDeno;
var rAF = (f) => hasRequestAnimationFrame() ? window["requestAnimationFrame"](f) : setTimeout(f, 1);
var useIsomorphicLayoutEffect = IS_SERVER ? import_react.useEffect : import_react.useLayoutEffect;
var navigatorConnection = typeof navigator !== "undefined" && navigator.connection;
var slowConnection = !IS_SERVER && navigatorConnection && ([
  "slow-2g",
  "2g"
].includes(navigatorConnection.effectiveType) || navigatorConnection.saveData);
var table = /* @__PURE__ */ new WeakMap();
var getTypeName = (value) => OBJECT.prototype.toString.call(value);
var isObjectTypeName = (typeName, type) => typeName === `[object ${type}]`;
var counter = 0;
var stableHash = (arg) => {
  const type = typeof arg;
  const typeName = getTypeName(arg);
  const isDate = isObjectTypeName(typeName, "Date");
  const isRegex = isObjectTypeName(typeName, "RegExp");
  const isPlainObject = isObjectTypeName(typeName, "Object");
  let result;
  let index;
  if (OBJECT(arg) === arg && !isDate && !isRegex) {
    result = table.get(arg);
    if (result) return result;
    result = ++counter + "~";
    table.set(arg, result);
    if (Array.isArray(arg)) {
      result = "@";
      for (index = 0; index < arg.length; index++) {
        result += stableHash(arg[index]) + ",";
      }
      table.set(arg, result);
    }
    if (isPlainObject) {
      result = "#";
      const keys = OBJECT.keys(arg).sort();
      while (!isUndefined(index = keys.pop())) {
        if (!isUndefined(arg[index])) {
          result += index + ":" + stableHash(arg[index]) + ",";
        }
      }
      table.set(arg, result);
    }
  } else {
    result = isDate ? arg.toJSON() : type == "symbol" ? arg.toString() : type == "string" ? JSON.stringify(arg) : "" + arg;
  }
  return result;
};
var serialize = (key) => {
  if (isFunction(key)) {
    try {
      key = key();
    } catch (err) {
      key = "";
    }
  }
  const args = key;
  key = typeof key == "string" ? key : (Array.isArray(key) ? key.length : key) ? stableHash(key) : "";
  return [
    key,
    args
  ];
};
var __timestamp = 0;
var getTimestamp = () => ++__timestamp;
async function internalMutate(...args) {
  const [cache2, _key, _data, _opts] = args;
  const options = mergeObjects2({
    populateCache: true,
    throwOnError: true
  }, typeof _opts === "boolean" ? {
    revalidate: _opts
  } : _opts || {});
  let populateCache = options.populateCache;
  const rollbackOnErrorOption = options.rollbackOnError;
  let optimisticData = options.optimisticData;
  const rollbackOnError = (error) => {
    return typeof rollbackOnErrorOption === "function" ? rollbackOnErrorOption(error) : rollbackOnErrorOption !== false;
  };
  const throwOnError = options.throwOnError;
  if (isFunction(_key)) {
    const keyFilter = _key;
    const matchedKeys = [];
    const it = cache2.keys();
    for (const key of it) {
      if (
        // Skip the special useSWRInfinite and useSWRSubscription keys.
        !/^\$(inf|sub)\$/.test(key) && keyFilter(cache2.get(key)._k)
      ) {
        matchedKeys.push(key);
      }
    }
    return Promise.all(matchedKeys.map(mutateByKey));
  }
  return mutateByKey(_key);
  async function mutateByKey(_k) {
    const [key] = serialize(_k);
    if (!key) return;
    const [get, set] = createCacheHelper(cache2, key);
    const [EVENT_REVALIDATORS, MUTATION, FETCH, PRELOAD] = SWRGlobalState.get(cache2);
    const startRevalidate = () => {
      const revalidators = EVENT_REVALIDATORS[key];
      const revalidate = isFunction(options.revalidate) ? options.revalidate(get().data, _k) : options.revalidate !== false;
      if (revalidate) {
        delete FETCH[key];
        delete PRELOAD[key];
        if (revalidators && revalidators[0]) {
          return revalidators[0](MUTATE_EVENT).then(() => get().data);
        }
      }
      return get().data;
    };
    if (args.length < 3) {
      return startRevalidate();
    }
    let data = _data;
    let error;
    let isError = false;
    const beforeMutationTs = getTimestamp();
    MUTATION[key] = [
      beforeMutationTs,
      0
    ];
    const hasOptimisticData = !isUndefined(optimisticData);
    const state = get();
    const displayedData = state.data;
    const currentData = state._c;
    const committedData = isUndefined(currentData) ? displayedData : currentData;
    if (hasOptimisticData) {
      optimisticData = isFunction(optimisticData) ? optimisticData(committedData, displayedData) : optimisticData;
      set({
        data: optimisticData,
        _c: committedData
      });
    }
    if (isFunction(data)) {
      try {
        data = data(committedData);
      } catch (err) {
        error = err;
        isError = true;
      }
    }
    if (data && isPromiseLike(data)) {
      data = await data.catch((err) => {
        error = err;
        isError = true;
      });
      if (beforeMutationTs !== MUTATION[key][0]) {
        if (isError) throw error;
        return data;
      } else if (isError && hasOptimisticData && rollbackOnError(error)) {
        populateCache = true;
        set({
          data: committedData,
          _c: UNDEFINED
        });
      }
    }
    if (populateCache) {
      if (!isError) {
        if (isFunction(populateCache)) {
          const populateCachedData = populateCache(data, committedData);
          set({
            data: populateCachedData,
            error: UNDEFINED,
            _c: UNDEFINED
          });
        } else {
          set({
            data,
            error: UNDEFINED,
            _c: UNDEFINED
          });
        }
      }
    }
    MUTATION[key][1] = getTimestamp();
    Promise.resolve(startRevalidate()).then(() => {
      set({
        _c: UNDEFINED
      });
    });
    if (isError) {
      if (throwOnError) throw error;
      return;
    }
    return data;
  }
}
var revalidateAllKeys = (revalidators, type) => {
  for (const key in revalidators) {
    if (revalidators[key][0]) revalidators[key][0](type);
  }
};
var initCache = (provider, options) => {
  if (!SWRGlobalState.has(provider)) {
    const opts = mergeObjects2(defaultConfigOptions, options);
    const EVENT_REVALIDATORS = /* @__PURE__ */ Object.create(null);
    const mutate2 = internalMutate.bind(UNDEFINED, provider);
    let unmount = noop2;
    const subscriptions = /* @__PURE__ */ Object.create(null);
    const subscribe = (key, callback) => {
      const subs = subscriptions[key] || [];
      subscriptions[key] = subs;
      subs.push(callback);
      return () => {
        const index = subs.indexOf(callback);
        if (index >= 0) {
          subs[index] = subs[subs.length - 1];
          subs.pop();
        }
      };
    };
    const setter = (key, value, prev) => {
      provider.set(key, value);
      const subs = subscriptions[key];
      if (subs) {
        for (const fn of subs) {
          fn(value, prev);
        }
      }
    };
    const unload2 = (unloadOptions) => {
      const state2 = SWRGlobalState.get(provider);
      const [, MUTATION, FETCH, PRELOAD] = state2;
      const ts = getTimestamp();
      state2[8]++;
      for (const key in FETCH) delete FETCH[key];
      for (const key in PRELOAD) delete PRELOAD[key];
      for (const key in MUTATION) MUTATION[key] = [
        ts,
        ts
      ];
      const emptyState = {};
      for (const key of [
        ...provider.keys()
      ]) {
        const prev = provider.get(key);
        provider.delete(key);
        const subs = subscriptions[key];
        if (subs) {
          for (const fn of subs) {
            fn(emptyState, prev);
          }
        }
      }
      const revalidate = !unloadOptions || unloadOptions.revalidate !== false;
      for (const key in EVENT_REVALIDATORS) {
        const revalidators = EVENT_REVALIDATORS[key];
        for (let i = 0; i < revalidators.length; i++) {
          revalidators[i](UNLOAD_EVENT, {
            revalidate: revalidate && !i
          });
        }
      }
    };
    const initProvider = () => {
      if (!SWRGlobalState.has(provider)) {
        SWRGlobalState.set(provider, [
          EVENT_REVALIDATORS,
          /* @__PURE__ */ Object.create(null),
          /* @__PURE__ */ Object.create(null),
          /* @__PURE__ */ Object.create(null),
          mutate2,
          setter,
          subscribe,
          unload2,
          0
        ]);
        if (!IS_SERVER) {
          const releaseFocus = opts.initFocus(setTimeout.bind(UNDEFINED, revalidateAllKeys.bind(UNDEFINED, EVENT_REVALIDATORS, FOCUS_EVENT)));
          const releaseReconnect = opts.initReconnect(setTimeout.bind(UNDEFINED, revalidateAllKeys.bind(UNDEFINED, EVENT_REVALIDATORS, RECONNECT_EVENT)));
          unmount = () => {
            releaseFocus && releaseFocus();
            releaseReconnect && releaseReconnect();
            SWRGlobalState.delete(provider);
          };
        }
      }
    };
    initProvider();
    return [
      provider,
      mutate2,
      initProvider,
      unmount,
      unload2
    ];
  }
  const state = SWRGlobalState.get(provider);
  return [
    provider,
    state[4],
    UNDEFINED,
    UNDEFINED,
    state[7]
  ];
};
var onErrorRetry = (_, __, config, revalidate, opts) => {
  const maxRetryCount = config.errorRetryCount;
  const currentRetryCount = opts.retryCount;
  const timeout = ~~((Math.random() + 0.5) * (1 << (currentRetryCount < 8 ? currentRetryCount : 8))) * config.errorRetryInterval;
  if (!isUndefined(maxRetryCount) && currentRetryCount > maxRetryCount) {
    return;
  }
  setTimeout(revalidate, timeout, opts);
};
var compare = dequal;
var [cache, mutate, , , unload] = initCache(/* @__PURE__ */ new Map());
var defaultConfig = mergeObjects2(
  {
    // events
    onLoadingSlow: noop2,
    onSuccess: noop2,
    onError: noop2,
    onErrorRetry,
    onDiscarded: noop2,
    // switches
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    revalidateIfStale: true,
    shouldRetryOnError: true,
    // timeouts
    errorRetryInterval: slowConnection ? 1e4 : 5e3,
    focusThrottleInterval: 5 * 1e3,
    dedupingInterval: 2 * 1e3,
    loadingTimeout: slowConnection ? 5e3 : 3e3,
    // providers
    compare,
    isPaused: () => false,
    cache,
    mutate,
    unload,
    fallback: {}
  },
  // use web preset by default
  preset
);
var mergeConfigs = (a, b) => {
  const v = mergeObjects2(a, b);
  if (b) {
    const { use: u1, fallback: f1, cacheData: c1 } = a;
    const { use: u2, fallback: f2, cacheData: c2 } = b;
    if (u1 && u2) {
      v.use = u1.concat(u2);
    }
    if (f1 && f2) {
      v.fallback = mergeObjects2(f1, f2);
    }
    if (c1 && c2) {
      v.cacheData = mergeObjects2(c1, c2);
    }
  }
  return v;
};
var SWRConfigContext = (0, import_react.createContext)({});
var SWRConfig = (props) => {
  const { value } = props;
  const parentConfig = (0, import_react.useContext)(SWRConfigContext);
  const isFunctionalConfig = isFunction(value);
  const config = (0, import_react.useMemo)(() => isFunctionalConfig ? value(parentConfig) : value, [
    isFunctionalConfig,
    parentConfig,
    value
  ]);
  const extendedConfig = (0, import_react.useMemo)(() => isFunctionalConfig ? config : mergeConfigs(parentConfig, config), [
    isFunctionalConfig,
    parentConfig,
    config
  ]);
  const provider = config && config.provider;
  const cacheContextRef = (0, import_react.useRef)(UNDEFINED);
  if (provider && !cacheContextRef.current) {
    cacheContextRef.current = initCache(provider(extendedConfig.cache || cache), config);
  }
  const cacheContext = cacheContextRef.current;
  if (cacheContext) {
    extendedConfig.cache = cacheContext[0];
    extendedConfig.mutate = cacheContext[1];
    extendedConfig.unload = cacheContext[4];
  }
  useIsomorphicLayoutEffect(() => {
    if (cacheContext) {
      cacheContext[2] && cacheContext[2]();
      return cacheContext[3];
    }
  }, []);
  return (0, import_react.createElement)(SWRConfigContext.Provider, mergeObjects2(props, {
    value: extendedConfig
  }));
};

// node_modules/.pnpm/swr@2.5.1_react@19.3.1/node_modules/swr/dist/_internal/constants.mjs
var INFINITE_PREFIX = "$inf$";

// node_modules/.pnpm/swr@2.5.1_react@19.3.1/node_modules/swr/dist/_internal/index.mjs
var import_react2 = __toESM(require_react(), 1);
var enableDevtools = isWindowDefined && window.__SWR_DEVTOOLS_USE__;
var use = enableDevtools ? window.__SWR_DEVTOOLS_USE__ : [];
var setupDevTools = () => {
  if (enableDevtools) {
    window.__SWR_DEVTOOLS_REACT__ = import_react2.default;
  }
};
var normalize = (args) => {
  return isFunction(args[1]) ? [
    args[0],
    args[1],
    args[2] || {}
  ] : [
    args[0],
    null,
    (args[1] === null ? args[2] : args[1]) || {}
  ];
};
var useSWRConfig = () => {
  const parentConfig = (0, import_react2.useContext)(SWRConfigContext);
  const mergedConfig = (0, import_react2.useMemo)(() => mergeObjects2(defaultConfig, parentConfig), [
    parentConfig
  ]);
  return mergedConfig;
};
var middleware = (useSWRNext) => (key_, fetcher_, config) => {
  const fetcher = fetcher_ && ((...args) => {
    const [key] = serialize(key_);
    const [, , , PRELOAD] = SWRGlobalState.get(cache);
    if (key.startsWith(INFINITE_PREFIX)) {
      return fetcher_(...args);
    }
    const req = PRELOAD[key];
    if (isUndefined(req)) return fetcher_(...args);
    delete PRELOAD[key];
    return req;
  });
  return useSWRNext(key_, fetcher, config);
};
var BUILT_IN_MIDDLEWARE = use.concat(middleware);
var withArgs = (hook) => {
  return function useSWRArgs(...args) {
    const fallbackConfig = useSWRConfig();
    const [key, fn, _config] = normalize(args);
    const config = mergeConfigs(fallbackConfig, _config);
    let next = hook;
    const { use: use3 } = config;
    const middleware2 = (use3 || []).concat(BUILT_IN_MIDDLEWARE);
    for (let i = middleware2.length; i--; ) {
      next = middleware2[i](next);
    }
    return next(key, fn || config.fetcher || null, config);
  };
};
var subscribeCallback = (key, callbacks, callback) => {
  const keyedRevalidators = callbacks[key] || (callbacks[key] = []);
  keyedRevalidators.push(callback);
  return () => {
    const index = keyedRevalidators.indexOf(callback);
    if (index >= 0) {
      keyedRevalidators[index] = keyedRevalidators[keyedRevalidators.length - 1];
      keyedRevalidators.pop();
    }
  };
};
setupDevTools();

// node_modules/.pnpm/swr@2.5.1_react@19.3.1/node_modules/swr/dist/use-swr-emll9s78.mjs
var use2 = import_react3.default.use || // This extra generic is to avoid TypeScript mixing up the generic and JSX sytax
// and emitting an error.
// We assume that this is only for the `use(thenable)` case, not `use(context)`.
// https://github.com/facebook/react/blob/aed00dacfb79d17c53218404c52b1c7aa59c4a89/packages/react-server/src/ReactFizzThenable.js#L45
((thenable) => {
  switch (thenable.status) {
    case "pending":
      throw thenable;
    case "fulfilled":
      return thenable.value;
    case "rejected":
      throw thenable.reason;
    default:
      thenable.status = "pending";
      thenable.then((v) => {
        thenable.status = "fulfilled";
        thenable.value = v;
      }, (e) => {
        thenable.status = "rejected";
        thenable.reason = e;
      });
      throw thenable;
  }
});
var WITH_DEDUPE = {
  dedupe: true
};
var isCacheDataConsumed = (consumedCacheData, cacheData, key) => {
  var _consumedCacheData_get;
  return cacheData ? ((_consumedCacheData_get = consumedCacheData.get(cacheData)) == null ? void 0 : _consumedCacheData_get.has(key)) === true : false;
};
var markCacheDataConsumed = (consumedCacheData, cacheData, key) => {
  if (!cacheData) return;
  let consumedKeys = consumedCacheData.get(cacheData);
  if (!consumedKeys) {
    consumedKeys = /* @__PURE__ */ new Set();
    consumedCacheData.set(cacheData, consumedKeys);
  }
  consumedKeys.add(key);
};
var commitCacheData = ({ value, getCacheData, canCommit, setCache }) => {
  const commit = (state) => {
    if (canCommit() && isUndefined(getCacheData())) {
      setCache(state);
    }
  };
  Promise.resolve(value).then((data) => {
    commit({
      data,
      error: UNDEFINED
    });
  }, (error) => {
    commit({
      error
    });
  });
};
var resolvedUndef = Promise.resolve(UNDEFINED);
resolvedUndef.status = "fulfilled";
resolvedUndef.value = UNDEFINED;
var sub = () => noop2;
var useSWRHandler = (_key, fetcher, config) => {
  const { cache: cache2, compare: compare2, suspense, fallbackData, revalidateOnMount, revalidateIfStale, refreshInterval, refreshWhenHidden, refreshWhenOffline, keepPreviousData: keepPreviousData2, strictServerPrefetchWarning } = config;
  const [EVENT_REVALIDATORS, MUTATION, FETCH, PRELOAD] = SWRGlobalState.get(cache2);
  const [key, fnArg] = serialize(_key);
  const initialMountedRef = (0, import_react3.useRef)(false);
  const unmountedRef = (0, import_react3.useRef)(false);
  const keyRef = (0, import_react3.useRef)(key);
  const fetcherRef = (0, import_react3.useRef)(fetcher);
  const configRef = (0, import_react3.useRef)(config);
  const getConfig = () => configRef.current;
  const isActive = () => getConfig().isVisible() && getConfig().isOnline();
  const [getCache, setCache, subscribeCache, getInitialCache] = createCacheHelper(cache2, key);
  const stateDependencies = (0, import_react3.useRef)({}).current;
  const fallback = isUndefined(fallbackData) ? isUndefined(config.fallback) ? UNDEFINED : config.fallback[key] : fallbackData;
  const serverCacheData = config.cacheData;
  const configCacheData = !key ? UNDEFINED : serverCacheData == null ? void 0 : serverCacheData[key];
  const req = key ? PRELOAD[key] : UNDEFINED;
  const hasCacheData = isUndefined(req) && !isUndefined(configCacheData);
  const preloadedData = hasCacheData ? configCacheData : req;
  const isEqual = (prev, current) => {
    for (const _ in stateDependencies) {
      const t = _;
      if (t === "data") {
        if (!compare2(prev[t], current[t])) {
          if (!isUndefined(prev[t])) {
            return false;
          }
          if (!compare2(returnedData, current[t])) {
            return false;
          }
        }
      } else {
        if (current[t] !== prev[t]) {
          return false;
        }
      }
    }
    return true;
  };
  const isInitialMount = !initialMountedRef.current;
  const getSnapshot = (0, import_react3.useMemo)(() => {
    const cachedData2 = getCache();
    const initialData = getInitialCache();
    const getSelectedCache = (state) => {
      const snapshot = mergeObjects2(state);
      delete snapshot._k;
      const shouldStartRequest = (() => {
        if (!key) return false;
        if (!fetcher) return false;
        if (getConfig().isPaused()) return false;
        if (isInitialMount && !isUndefined(revalidateOnMount)) return revalidateOnMount;
        const data2 = !isUndefined(fallback) ? fallback : snapshot.data;
        if (suspense && hasCacheData && isUndefined(data2)) return false;
        if (suspense) return isUndefined(data2) || revalidateIfStale;
        return isUndefined(data2) || revalidateIfStale;
      })();
      if (!shouldStartRequest) {
        return snapshot;
      }
      return {
        isValidating: true,
        isLoading: true,
        ...snapshot
      };
    };
    const clientSnapshot = getSelectedCache(cachedData2);
    const serverSnapshot = cachedData2 === initialData ? clientSnapshot : getSelectedCache(initialData);
    let memorizedSnapshot = clientSnapshot;
    return [
      () => {
        const newSnapshot = getSelectedCache(getCache());
        const compareResult = isEqual(newSnapshot, memorizedSnapshot);
        if (compareResult) {
          memorizedSnapshot.data = newSnapshot.data;
          memorizedSnapshot.isLoading = newSnapshot.isLoading;
          memorizedSnapshot.isValidating = newSnapshot.isValidating;
          memorizedSnapshot.error = newSnapshot.error;
          return memorizedSnapshot;
        } else {
          memorizedSnapshot = newSnapshot;
          return newSnapshot;
        }
      },
      () => serverSnapshot
    ];
  }, [
    cache2,
    key
  ]);
  const cached = (0, import_shim.useSyncExternalStore)((0, import_react3.useCallback)(
    (callback) => subscribeCache(key, (current, prev) => {
      if (!isEqual(prev, current)) callback();
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      cache2,
      key
    ]
  ), getSnapshot[0], getSnapshot[1]);
  const hasRevalidator = EVENT_REVALIDATORS[key] && EVENT_REVALIDATORS[key].length > 0;
  const cachedData = cached.data;
  let data = isUndefined(cachedData) ? fallback && isPromiseLike(fallback) ? use2(fallback) : fallback : cachedData;
  const error = cached.error;
  const laggyDataRef = (0, import_react3.useRef)(data);
  const consumedCacheDataRef = (0, import_react3.useRef)(UNDEFINED);
  let consumedCacheData = consumedCacheDataRef.current;
  if (!consumedCacheData) {
    consumedCacheData = /* @__PURE__ */ new WeakMap();
    consumedCacheDataRef.current = consumedCacheData;
  }
  const preloadCacheRef = (0, import_react3.useRef)(null);
  let returnedData = keepPreviousData2 ? isUndefined(cachedData) ? isUndefined(laggyDataRef.current) ? data : laggyDataRef.current : cachedData : data;
  const hasKeyButNoData = key && isUndefined(data);
  const hydrationRef = (0, import_react3.useRef)(null);
  !IS_SERVER && // getServerSnapshot is only called during hydration
  // eslint-disable-next-line react-hooks/rules-of-hooks
  (0, import_shim.useSyncExternalStore)(sub, () => {
    hydrationRef.current = false;
    return hydrationRef;
  }, () => {
    hydrationRef.current = true;
    return hydrationRef;
  });
  const isHydration = hydrationRef.current;
  if (strictServerPrefetchWarning && isHydration && !suspense && hasKeyButNoData) {
    console.warn(`Missing pre-initiated data for serialized key "${key}" during server-side rendering. Data fetching should be initiated on the server and provided to SWR via fallback data. You can set "strictServerPrefetchWarning: false" to disable this warning.`);
  }
  const shouldDoInitialRevalidation = (() => {
    if (!key || !fetcher) return false;
    if (getConfig().isPaused()) return false;
    if (hasRevalidator && !isUndefined(error)) return false;
    if (isInitialMount && !isUndefined(revalidateOnMount)) return revalidateOnMount;
    if (suspense && hasCacheData && hasKeyButNoData) return false;
    if (suspense) return isUndefined(data) ? false : revalidateIfStale;
    return isUndefined(data) || revalidateIfStale;
  })();
  const defaultValidatingState = isInitialMount && shouldDoInitialRevalidation;
  const isValidating = isUndefined(cached.isValidating) ? defaultValidatingState : cached.isValidating;
  const isLoading = isUndefined(cached.isLoading) ? defaultValidatingState : cached.isLoading;
  const revalidate = (0, import_react3.useCallback)(
    async (revalidateOpts) => {
      const currentFetcher = fetcherRef.current;
      if (!key || !currentFetcher || unmountedRef.current || getConfig().isPaused()) {
        return false;
      }
      let newData;
      let startAt;
      let loading = true;
      const opts = revalidateOpts || {};
      const shouldStartNewRequest = !FETCH[key] || !opts.dedupe;
      const shouldUseRSCPreload = hasCacheData && !isCacheDataConsumed(consumedCacheData, serverCacheData, key) && !isUndefined(preloadedData) && isUndefined(getCache().data);
      const callbackSafeguard = () => {
        if (IS_REACT_LEGACY) {
          return !unmountedRef.current && key === keyRef.current && initialMountedRef.current;
        }
        return key === keyRef.current;
      };
      const finalState = {
        isValidating: false,
        isLoading: false
      };
      const finishRequestAndUpdateState = () => {
        setCache(finalState);
      };
      const cleanupState = () => {
        const requestInfo = FETCH[key];
        if (requestInfo && requestInfo[1] === startAt) {
          delete FETCH[key];
        }
      };
      const initialState = {
        isValidating: true
      };
      if (isUndefined(getCache().data)) {
        initialState.isLoading = true;
      }
      try {
        if (shouldStartNewRequest) {
          setCache(initialState);
          if (config.loadingTimeout && isUndefined(getCache().data)) {
            setTimeout(() => {
              if (loading && callbackSafeguard()) {
                getConfig().onLoadingSlow(key, config);
              }
            }, config.loadingTimeout);
          }
          if (shouldUseRSCPreload) {
            markCacheDataConsumed(consumedCacheData, serverCacheData, key);
          }
          FETCH[key] = [
            shouldUseRSCPreload ? preloadedData : currentFetcher(fnArg),
            getTimestamp()
          ];
          if (shouldUseRSCPreload && PRELOAD[key]) {
            delete PRELOAD[key];
          }
        }
        ;
        [newData, startAt] = FETCH[key];
        newData = await newData;
        if (shouldStartNewRequest) {
          setTimeout(cleanupState, config.dedupingInterval);
        }
        if (!FETCH[key] || FETCH[key][1] !== startAt) {
          if (shouldStartNewRequest) {
            if (callbackSafeguard()) {
              getConfig().onDiscarded(key);
            }
          }
          return false;
        }
        finalState.error = UNDEFINED;
        const mutationInfo = MUTATION[key];
        if (!isUndefined(mutationInfo) && // case 1
        (startAt <= mutationInfo[0] || // case 2
        startAt <= mutationInfo[1] || // case 3
        mutationInfo[1] === 0)) {
          finishRequestAndUpdateState();
          if (shouldStartNewRequest) {
            if (callbackSafeguard()) {
              getConfig().onDiscarded(key);
            }
          }
          return false;
        }
        const cacheData = getCache().data;
        finalState.data = compare2(cacheData, newData) ? cacheData : newData;
        if (shouldStartNewRequest) {
          if (callbackSafeguard()) {
            getConfig().onSuccess(newData, key, config);
          }
        }
      } catch (err) {
        cleanupState();
        const currentConfig = getConfig();
        const { shouldRetryOnError } = currentConfig;
        if (!currentConfig.isPaused()) {
          finalState.error = err;
          if (shouldStartNewRequest && callbackSafeguard()) {
            currentConfig.onError(err, key, currentConfig);
            if (shouldRetryOnError === true || isFunction(shouldRetryOnError) && shouldRetryOnError(err)) {
              if (!getConfig().revalidateOnFocus || !getConfig().revalidateOnReconnect || isActive()) {
                currentConfig.onErrorRetry(err, key, currentConfig, (_opts) => {
                  const revalidators = EVENT_REVALIDATORS[key];
                  if (revalidators && revalidators[0]) {
                    revalidators[0](ERROR_REVALIDATE_EVENT, _opts);
                  }
                }, {
                  retryCount: (opts.retryCount || 0) + 1,
                  dedupe: true
                });
              }
            }
          }
        }
      }
      loading = false;
      finishRequestAndUpdateState();
      return true;
    },
    // `setState` is immutable, and `eventsCallback`, `fnArg`, and
    // `keyValidating` are depending on `key`, so we can exclude them from
    // the deps array.
    //
    // FIXME:
    // `fn` and `config` might be changed during the lifecycle,
    // but they might be changed every render like this.
    // `useSWR('key', () => fetch('/api/'), { suspense: true })`
    // So we omit the values from the deps array
    // even though it might cause unexpected behaviors.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      key,
      cache2
    ]
  );
  const boundMutate = (0, import_react3.useCallback)(
    // Use callback to make sure `keyRef.current` returns latest result every time
    (...args) => {
      return internalMutate(cache2, keyRef.current, ...args);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  useIsomorphicLayoutEffect(() => {
    const preloaded = preloadCacheRef.current;
    if (!preloaded) return;
    preloadCacheRef.current = null;
    markCacheDataConsumed(consumedCacheData, preloaded.cacheData, preloaded.key);
    if (isUndefined(getCache().data)) {
      setCache({
        data: preloaded.data,
        error: UNDEFINED,
        _k: preloaded._k
      });
    }
    if (PRELOAD[preloaded.key]) {
      delete PRELOAD[preloaded.key];
    }
  });
  useIsomorphicLayoutEffect(() => {
    fetcherRef.current = fetcher;
    configRef.current = config;
    if (!isUndefined(cachedData)) {
      laggyDataRef.current = cachedData;
    }
  });
  useIsomorphicLayoutEffect(() => {
    if (fetcher || !hasCacheData || isUndefined(preloadedData) || isCacheDataConsumed(consumedCacheData, serverCacheData, key) || !isUndefined(getCache().data)) {
      return;
    }
    markCacheDataConsumed(consumedCacheData, serverCacheData, key);
    const mutation = MUTATION[key];
    commitCacheData({
      value: preloadedData,
      getCacheData: () => getCache().data,
      canCommit: () => !unmountedRef.current && key === keyRef.current && MUTATION[key] === mutation,
      setCache: (state) => setCache({
        ...state,
        _k: fnArg
      })
    });
  });
  useIsomorphicLayoutEffect(() => {
    if (!key) return;
    const softRevalidate = revalidate.bind(UNDEFINED, WITH_DEDUPE);
    let nextFocusRevalidatedAt = 0;
    if (getConfig().revalidateOnFocus) {
      const initNow = Date.now();
      nextFocusRevalidatedAt = initNow + getConfig().focusThrottleInterval;
    }
    const onRevalidate = (type, opts = {}) => {
      if (type == FOCUS_EVENT) {
        const now = Date.now();
        if (getConfig().revalidateOnFocus && now > nextFocusRevalidatedAt && isActive()) {
          nextFocusRevalidatedAt = now + getConfig().focusThrottleInterval;
          softRevalidate();
        }
      } else if (type == RECONNECT_EVENT) {
        if (getConfig().revalidateOnReconnect && isActive()) {
          softRevalidate();
        }
      } else if (type == MUTATE_EVENT) {
        return revalidate();
      } else if (type == ERROR_REVALIDATE_EVENT) {
        return revalidate(opts);
      } else if (type == UNLOAD_EVENT) {
        laggyDataRef.current = UNDEFINED;
        if (opts.revalidate) {
          return revalidate();
        }
      }
      return;
    };
    const unsubEvents = subscribeCallback(key, EVENT_REVALIDATORS, onRevalidate);
    unmountedRef.current = false;
    keyRef.current = key;
    initialMountedRef.current = true;
    setCache({
      _k: fnArg
    });
    if (shouldDoInitialRevalidation) {
      if (!FETCH[key]) {
        if (isUndefined(data) || IS_SERVER) {
          softRevalidate();
        } else {
          rAF(softRevalidate);
        }
      }
    }
    return () => {
      unmountedRef.current = true;
      unsubEvents();
    };
  }, [
    key
  ]);
  useIsomorphicLayoutEffect(() => {
    let timer;
    function next() {
      const interval = isFunction(refreshInterval) ? refreshInterval(getCache().data) : refreshInterval;
      if (interval && timer !== -1) {
        timer = setTimeout(execute, interval);
      }
    }
    function execute() {
      if (!getCache().error && (refreshWhenHidden || getConfig().isVisible()) && (refreshWhenOffline || getConfig().isOnline())) {
        revalidate(WITH_DEDUPE).then(next);
      } else {
        next();
      }
    }
    next();
    return () => {
      if (timer) {
        clearTimeout(timer);
        timer = -1;
      }
    };
  }, [
    refreshInterval,
    refreshWhenHidden,
    refreshWhenOffline,
    key
  ]);
  (0, import_react3.useDebugValue)(returnedData);
  if (suspense) {
    if (!IS_REACT_LEGACY && IS_SERVER && hasKeyButNoData && isUndefined(preloadedData)) {
      throw new Error("Fallback data is required when using Suspense in SSR.");
    }
    if (hasKeyButNoData) {
      fetcherRef.current = fetcher;
      configRef.current = config;
      unmountedRef.current = false;
    }
    const shouldConsumePreload = !isUndefined(preloadedData) && hasKeyButNoData;
    let preloadData = UNDEFINED;
    if (shouldConsumePreload && hasCacheData) {
      preloadData = preloadedData && isPromiseLike(preloadedData) ? use2(preloadedData) : preloadedData;
      data = preloadData;
      returnedData = preloadData;
      if (!IS_SERVER) {
        preloadCacheRef.current = {
          data: preloadData,
          _k: fnArg,
          key,
          cacheData: serverCacheData
        };
      }
    } else {
      const mutateReq = shouldConsumePreload ? boundMutate(preloadedData) : resolvedUndef;
      use2(mutateReq);
    }
    if (!isUndefined(error) && hasKeyButNoData) {
      throw error;
    }
    const revalidation = hasKeyButNoData && isUndefined(preloadData) ? revalidate(WITH_DEDUPE) : resolvedUndef;
    if (!isUndefined(returnedData) && hasKeyButNoData) {
      revalidation.status = "fulfilled";
      revalidation.value = true;
    }
    use2(revalidation);
  }
  const swrResponse = {
    mutate: boundMutate,
    get data() {
      stateDependencies.data = true;
      return returnedData;
    },
    get error() {
      stateDependencies.error = true;
      return error;
    },
    get isValidating() {
      stateDependencies.isValidating = true;
      return isValidating;
    },
    get isLoading() {
      stateDependencies.isLoading = true;
      return isLoading;
    }
  };
  return swrResponse;
};
var SWRConfig2 = OBJECT.defineProperty(SWRConfig, "defaultValue", {
  value: defaultConfig
});
var useSWR = withArgs(useSWRHandler);

// node_modules/.pnpm/@ai-sdk+react@4.0.131_react@19.3.1_zod@4.6.7/node_modules/@ai-sdk/react/dist/index.js
var import_throttleit = __toESM(require_throttleit());
var import_jsx_runtime = __toESM(require_jsx_runtime());
function throttle(fn, waitMs) {
  return waitMs != null ? (0, import_throttleit.default)(fn, waitMs) : fn;
}
function cloneMetadata(metadata) {
  if (Array.isArray(metadata)) return [...metadata];
  if (metadata != null && typeof metadata === "object" && (Object.getPrototypeOf(metadata) === Object.prototype || Object.getPrototypeOf(metadata) === null)) return { ...metadata };
  return metadata;
}
var _messages, _status, _error, _messagesCallbacks, _statusCallbacks, _errorCallbacks, _callMessagesCallbacks, _callStatusCallbacks, _callErrorCallbacks, _a;
var ReactChatState = (_a = class {
  constructor(initialMessages = []) {
    __privateAdd(this, _messages);
    __privateAdd(this, _status);
    __privateAdd(this, _error);
    __privateAdd(this, _messagesCallbacks);
    __privateAdd(this, _statusCallbacks);
    __privateAdd(this, _errorCallbacks);
    __privateAdd(this, _callMessagesCallbacks);
    __privateAdd(this, _callStatusCallbacks);
    __privateAdd(this, _callErrorCallbacks);
    __privateSet(this, _status, "ready");
    __privateSet(this, _error, void 0);
    __privateSet(this, _messagesCallbacks, /* @__PURE__ */ new Set());
    __privateSet(this, _statusCallbacks, /* @__PURE__ */ new Set());
    __privateSet(this, _errorCallbacks, /* @__PURE__ */ new Set());
    this.pushMessage = (message) => {
      __privateSet(this, _messages, __privateGet(this, _messages).concat(message));
      __privateGet(this, _callMessagesCallbacks).call(this);
    };
    this.popMessage = () => {
      __privateSet(this, _messages, __privateGet(this, _messages).slice(0, -1));
      __privateGet(this, _callMessagesCallbacks).call(this);
    };
    this.replaceMessage = (index, message) => {
      __privateSet(this, _messages, [
        ...__privateGet(this, _messages).slice(0, index),
        this.snapshot(message),
        ...__privateGet(this, _messages).slice(index + 1)
      ]);
      __privateGet(this, _callMessagesCallbacks).call(this);
    };
    this.snapshot = (value) => {
      if (value == null || typeof value !== "object" || !("parts" in value) || !Array.isArray(value.parts)) return value;
      const message = value;
      const snapshot = {
        ...message,
        parts: message.parts.map((part) => ({ ...part }))
      };
      if ("metadata" in message) snapshot.metadata = cloneMetadata(message.metadata);
      return snapshot;
    };
    this["~registerMessagesCallback"] = (onChange, throttleWaitMs) => {
      const callback = throttleWaitMs ? throttle(onChange, throttleWaitMs) : onChange;
      __privateGet(this, _messagesCallbacks).add(callback);
      return () => {
        __privateGet(this, _messagesCallbacks).delete(callback);
      };
    };
    this["~registerStatusCallback"] = (onChange) => {
      __privateGet(this, _statusCallbacks).add(onChange);
      return () => {
        __privateGet(this, _statusCallbacks).delete(onChange);
      };
    };
    this["~registerErrorCallback"] = (onChange) => {
      __privateGet(this, _errorCallbacks).add(onChange);
      return () => {
        __privateGet(this, _errorCallbacks).delete(onChange);
      };
    };
    __privateSet(this, _callMessagesCallbacks, () => {
      __privateGet(this, _messagesCallbacks).forEach((callback) => callback());
    });
    __privateSet(this, _callStatusCallbacks, () => {
      __privateGet(this, _statusCallbacks).forEach((callback) => callback());
    });
    __privateSet(this, _callErrorCallbacks, () => {
      __privateGet(this, _errorCallbacks).forEach((callback) => callback());
    });
    __privateSet(this, _messages, initialMessages);
  }
  get status() {
    return __privateGet(this, _status);
  }
  set status(newStatus) {
    __privateSet(this, _status, newStatus);
    __privateGet(this, _callStatusCallbacks).call(this);
  }
  get error() {
    return __privateGet(this, _error);
  }
  set error(newError) {
    __privateSet(this, _error, newError);
    __privateGet(this, _callErrorCallbacks).call(this);
  }
  get messages() {
    return __privateGet(this, _messages);
  }
  set messages(newMessages) {
    __privateSet(this, _messages, [...newMessages]);
    __privateGet(this, _callMessagesCallbacks).call(this);
  }
}, _messages = new WeakMap(), _status = new WeakMap(), _error = new WeakMap(), _messagesCallbacks = new WeakMap(), _statusCallbacks = new WeakMap(), _errorCallbacks = new WeakMap(), _callMessagesCallbacks = new WeakMap(), _callStatusCallbacks = new WeakMap(), _callErrorCallbacks = new WeakMap(), _a);
var _state, _a2;
var Chat = (_a2 = class extends AbstractChat {
  constructor({ messages, ...init }) {
    const state = new ReactChatState(messages);
    super({
      ...init,
      state
    });
    __privateAdd(this, _state);
    this["~registerMessagesCallback"] = (onChange, throttleWaitMs) => __privateGet(this, _state)["~registerMessagesCallback"](onChange, throttleWaitMs);
    this["~registerStatusCallback"] = (onChange) => __privateGet(this, _state)["~registerStatusCallback"](onChange);
    this["~registerErrorCallback"] = (onChange) => __privateGet(this, _state)["~registerErrorCallback"](onChange);
    __privateSet(this, _state, state);
  }
}, _state = new WeakMap(), _a2);
var automaticResumeRegistrations = /* @__PURE__ */ new WeakMap();
function registerAutomaticResume({ chat, registration }) {
  let registrations = automaticResumeRegistrations.get(chat);
  if (registrations == null) {
    registrations = /* @__PURE__ */ new Set();
    automaticResumeRegistrations.set(chat, registrations);
  }
  const shouldResume = registrations.size === 0;
  registrations.add(registration);
  if (shouldResume) chat.resumeStream();
  return () => {
    registrations.delete(registration);
    if (registrations.size === 0) automaticResumeRegistrations.delete(chat);
  };
}
function readChatSnapshot(chat) {
  return {
    chat,
    messages: chat.messages,
    status: chat.status,
    error: chat.error
  };
}
function equalChatSnapshots(current, next) {
  return current.chat === next.chat && current.messages === next.messages && current.status === next.status && current.error === next.error;
}
function useChat({ throttle: throttle2, experimental_throttle, resume = false, ...options } = {}) {
  const throttleWaitMs = throttle2 ?? experimental_throttle;
  const automaticResumeRegistration = (0, import_react4.useRef)({});
  const latestRef = (0, import_react4.useRef)({});
  if (!("chat" in options)) latestRef.current = {
    onToolCall: options.onToolCall,
    onData: options.onData,
    onFinish: options.onFinish,
    onError: options.onError,
    sendAutomaticallyWhen: options.sendAutomaticallyWhen,
    transport: options.transport
  };
  let defaultTransport;
  const getTransport = () => latestRef.current.transport ?? (defaultTransport ?? (defaultTransport = new DefaultChatTransport()));
  const chatOptions = {
    ...options,
    transport: {
      sendMessages: (sendOptions) => getTransport().sendMessages(sendOptions),
      reconnectToStream: (reconnectOptions) => getTransport().reconnectToStream(reconnectOptions)
    },
    onToolCall: (arg) => {
      var _a3, _b;
      return (_b = (_a3 = latestRef.current).onToolCall) == null ? void 0 : _b.call(_a3, arg);
    },
    onData: (arg) => {
      var _a3, _b;
      return (_b = (_a3 = latestRef.current).onData) == null ? void 0 : _b.call(_a3, arg);
    },
    onFinish: (arg) => {
      var _a3, _b;
      return (_b = (_a3 = latestRef.current).onFinish) == null ? void 0 : _b.call(_a3, arg);
    },
    onError: (arg) => {
      var _a3, _b;
      return (_b = (_a3 = latestRef.current).onError) == null ? void 0 : _b.call(_a3, arg);
    },
    sendAutomaticallyWhen: (arg) => {
      var _a3, _b;
      return ((_b = (_a3 = latestRef.current).sendAutomaticallyWhen) == null ? void 0 : _b.call(_a3, arg)) ?? false;
    }
  };
  const chatKey = "chat" in options ? options.chat : options.id;
  const { chat, isExternallyManaged } = (0, import_react4.useMemo)(() => ({
    chat: "chat" in options ? options.chat : new Chat(chatOptions),
    isExternallyManaged: "chat" in options
  }), [chatKey]);
  (0, import_react4.useEffect)(() => {
    if (isExternallyManaged) return;
    return () => {
      chat.stop();
    };
  }, [chat, isExternallyManaged]);
  const [snapshot, setSnapshot] = (0, import_react4.useState)(() => readChatSnapshot(chat));
  if (snapshot.chat !== chat) setSnapshot(readChatSnapshot(chat));
  (0, import_react4.useEffect)(() => {
    let isSubscribed = true;
    const publishSnapshot = () => {
      if (!isSubscribed) return;
      const nextSnapshot2 = readChatSnapshot(chat);
      setSnapshot((current) => current.chat !== chat || equalChatSnapshots(current, nextSnapshot2) ? current : nextSnapshot2);
    };
    const unsubscribes = [
      chat["~registerMessagesCallback"](publishSnapshot, throttleWaitMs),
      chat["~registerStatusCallback"](publishSnapshot),
      chat["~registerErrorCallback"](publishSnapshot)
    ];
    const nextSnapshot = readChatSnapshot(chat);
    setSnapshot((current) => equalChatSnapshots(current, nextSnapshot) ? current : nextSnapshot);
    return () => {
      isSubscribed = false;
      unsubscribes.forEach((unsubscribe) => unsubscribe());
    };
  }, [chat, throttleWaitMs]);
  const { messages, status, error } = snapshot;
  const setMessages = (0, import_react4.useCallback)((messagesParam) => {
    if (typeof messagesParam === "function") messagesParam = messagesParam(chat.messages);
    chat.messages = messagesParam;
  }, [chat]);
  (0, import_react4.useEffect)(() => {
    if (resume) return registerAutomaticResume({
      chat,
      registration: automaticResumeRegistration.current
    });
  }, [resume, chat]);
  return {
    id: chat.id,
    messages,
    setMessages,
    sendMessage: chat.sendMessage,
    regenerate: chat.regenerate,
    clearError: chat.clearError,
    stop: chat.stop,
    error,
    resumeStream: chat.resumeStream,
    status,
    /**
    * @deprecated Use `addToolOutput` instead.
    */
    addToolResult: chat.addToolOutput,
    addToolOutput: chat.addToolOutput,
    addToolApprovalResponse: chat.addToolApprovalResponse
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/controller.js
var import_react6 = __toESM(require_react(), 1);
function deferred() {
  let resolve2, reject;
  const promise = new Promise((yes, no) => {
    resolve2 = yes;
    reject = no;
  });
  return { promise, resolve: resolve2, reject };
}
var ChatController = class {
  constructor(api) {
    __publicField(this, "api");
    __publicField(this, "invalidations");
    __publicField(this, "historyEpochs", /* @__PURE__ */ new Map());
    __publicField(this, "messageEpochs", /* @__PURE__ */ new Map());
    __publicField(this, "replacements", /* @__PURE__ */ new Map());
    __publicField(this, "resendRequests", /* @__PURE__ */ new Map());
    __publicField(this, "streamFollowers", /* @__PURE__ */ new Map());
    __publicField(this, "detailReads", /* @__PURE__ */ new Map());
    __publicField(this, "refreshes", /* @__PURE__ */ new Map());
    __publicField(this, "reconciles", /* @__PURE__ */ new Map());
    __publicField(this, "submissions");
    __publicField(this, "chats", /* @__PURE__ */ new Map());
    __publicField(this, "finishes", /* @__PURE__ */ new Map());
    __publicField(this, "histories", /* @__PURE__ */ new Map());
    __publicField(this, "loads", /* @__PURE__ */ new Map());
    __publicField(this, "messageReads", /* @__PURE__ */ new Map());
    __publicField(this, "catchups", /* @__PURE__ */ new Map());
    __publicField(this, "reconnects", /* @__PURE__ */ new Map());
    __publicField(this, "refreshAgain", /* @__PURE__ */ new Set());
    __publicField(this, "recoveries", /* @__PURE__ */ new Map());
    __publicField(this, "admissions", /* @__PURE__ */ new Map());
    __publicField(this, "watches", /* @__PURE__ */ new Map());
    __publicField(this, "messageVersions", /* @__PURE__ */ new Map());
    __publicField(this, "revisionQueue", /* @__PURE__ */ new Map());
    __publicField(this, "deferredReads", /* @__PURE__ */ new Map());
    __publicField(this, "completionReads", /* @__PURE__ */ new Set());
    __publicField(this, "stopRequests", /* @__PURE__ */ new Set());
    __publicField(this, "approvalRequests", /* @__PURE__ */ new Set());
    __publicField(this, "listeners", /* @__PURE__ */ new Set());
    __publicField(this, "revision", 0);
    __publicField(this, "disposed", false);
    __publicField(this, "generation", 0);
    __publicField(this, "detailVersions", /* @__PURE__ */ new Map());
    __publicField(this, "receiptVersions", /* @__PURE__ */ new Map());
    __publicField(this, "pendingReceipts", /* @__PURE__ */ new Map());
    __publicField(this, "commandVersions", /* @__PURE__ */ new Map());
    __publicField(this, "subscribe", (callback) => {
      this.listeners.add(callback);
      return () => this.listeners.delete(callback);
    });
    __publicField(this, "snapshot", () => this.revision);
    this.api = api;
    this.submissions = new ChatSubmissions({
      createConversation: (input) => api.createConversation(input),
      messages: (id, query) => api.messages(id, query),
      sendMessage: (id, input) => this.command(id, () => this.sendInput(id, input), (result) => result.conversation)
    }, (detail, _record, created) => {
      if (created)
        this.remember(detail);
    }, void 0, (id, message) => this.dispatch(id, { type: "confirmed", message }));
    this.submissions.subscribe(() => this.publish());
  }
  invalidateQuery(key, exact = false) {
    (this.invalidations ?? (this.invalidations = coalescedInvalidation(agentsQueryClient()))).add(key, exact);
  }
  invalidateLists() {
    var _a3;
    for (const query of agentsQueryClient().getQueryCache().findAll({ queryKey: chatKeys.lists })) {
      if (((_a3 = query.queryKey[3]) == null ? void 0 : _a3.archived) !== true)
        this.invalidateQuery(query.queryKey, true);
    }
  }
  /** Reuse a detail snapshot when replacing its row cannot change membership, order or a page cursor. */
  syncLists(detail, lists = agentsQueryClient().getQueryCache().findAll({ queryKey: chatKeys.lists })) {
    var _a3, _b, _c;
    const client = agentsQueryClient();
    for (const query of lists) {
      const filter2 = query.queryKey[3];
      if ((filter2 == null ? void 0 : filter2.archived) === true)
        continue;
      if (query.state.fetchStatus !== "idle") {
        const active = this.lifetime();
        void ((_a3 = query.promise) == null ? void 0 : _a3.then(() => {
          if (active() && client.getQueryCache().get(query.queryHash) === query)
            this.syncLists(detail, [query]);
        }, () => {
        }));
        continue;
      }
      const data = query.state.data;
      const pageIndex = ((_b = data == null ? void 0 : data.pages) == null ? void 0 : _b.findIndex((page2) => page2.items.some((item) => item.id === detail.id))) ?? -1;
      const page = (_c = data == null ? void 0 : data.pages) == null ? void 0 : _c[pageIndex];
      const index = (page == null ? void 0 : page.items.findIndex((item) => item.id === detail.id)) ?? -1;
      const row = page == null ? void 0 : page.items[index];
      if (row && ((row.lastSeq ?? 0) > (detail.lastSeq ?? 0) || row.updatedAt > detail.updatedAt))
        continue;
      const sameOrder = row && (row.lastMessageAt === detail.lastMessageAt || pageIndex === 0 && index === 0 && detail.lastMessageAt >= row.lastMessageAt && (page.items.length > 1 || !page.nextCursor));
      if (!row || !sameOrder || row.archivedAt !== detail.archivedAt || row.showInChatList !== detail.showInChatList || (filter2 == null ? void 0 : filter2.q) || (filter2 == null ? void 0 : filter2.agentId) || (filter2 == null ? void 0 : filter2.mode) || (filter2 == null ? void 0 : filter2.source) || typeof filter2 === "string") {
        this.invalidateQuery(query.queryKey, true);
        continue;
      }
      client.setQueryData(query.queryKey, {
        ...data,
        pages: data.pages.map((item, position) => position === pageIndex ? {
          ...item,
          items: item.items.map((summary) => summary.id === detail.id ? { ...detail } : summary)
        } : item)
      });
    }
  }
  chat(id) {
    let chat = this.chats.get(id);
    if (!chat) {
      chat = new Chat({
        id,
        transport: this.api.transport(id, (clientId) => {
          const admission = this.admissions.get(id);
          if (!this.disposed && (admission == null ? void 0 : admission.clientId) === clientId)
            admission.gate.resolve();
        }, (options) => this.resendAccepted(id, options), () => {
          const active = this.lifetime(), recovery = this.recoveries.get(id);
          return (available) => {
            if (!active() || this.chats.get(id) !== chat || !recovery || this.recoveries.get(id) !== recovery)
              return;
            recovery.phase = available ? "live" : "history";
            recovery.error = void 0;
            this.nextDetailVersion(id);
            this.invalidateReplayReads(id);
            this.publish();
          };
        }),
        onFinish: ({ message, isAbort, isDisconnect, isError, finishReason }) => {
          const owner = this.chats.get(id);
          if (this.disposed || !owner || owner !== chat)
            return;
          if (!isAbort && !isDisconnect && !isError && finishReason)
            this.finishes.set(id, { chat: owner, messageId: message.id });
          else
            this.finishes.delete(id);
          this.scheduleRefresh(id);
        },
        onError: () => {
          if (this.disposed || this.chats.get(id) !== chat)
            return;
          this.scheduleRefresh(id);
        }
      });
      this.chats.set(id, chat);
    }
    return chat;
  }
  renewChat(id, messages) {
    const previous = this.chats.get(id);
    this.chats.delete(id);
    const chat = this.chat(id);
    chat.messages = messages;
    void (previous == null ? void 0 : previous.stop());
    this.publish();
    return chat;
  }
  history(id) {
    const current = this.histories.get(id);
    return {
      state: {
        ...(current == null ? void 0 : current.page) ?? EMPTY_MESSAGES,
        items: this.chat(id).messages,
        pending: []
      },
      error: current == null ? void 0 : current.error,
      loadingOlder: (current == null ? void 0 : current.loadingOlder) ?? false,
      loadedThrough: (current == null ? void 0 : current.loadedThrough) ?? 0
    };
  }
  historyMeta(id) {
    const previous = this.histories.get(id);
    if (previous)
      return previous;
    const { items: _items, pending: _pending, ...page } = EMPTY_MESSAGES;
    const created = { page, loadingOlder: false, loadedThrough: 0 };
    this.histories.set(id, created);
    return created;
  }
  dispatch(id, action) {
    var _a3, _b, _c;
    if (this.disposed)
      return;
    if (action.type === "discard") {
      const record2 = this.submissions.snapshot().find((item) => item.clientId === action.clientId);
      if (record2 && ["notSubmitted", "rejected"].includes(record2.status)) {
        const chat2 = this.chat(id);
        chat2.messages = chat2.messages.filter((message) => {
          var _a4;
          return message.id !== action.clientId || ((_a4 = message.metadata) == null ? void 0 : _a4.seq) !== void 0;
        });
        chat2.clearError();
      }
      this.submissions.editRejected(action.clientId);
      return;
    }
    if (action.type === "confirmed") {
      const boundary = this.replacements.get(id), seq = (_a3 = action.message.metadata) == null ? void 0 : _a3.seq;
      if (boundary && seq !== void 0 && seq > boundary.seq && seq <= boundary.lastSeq && ((_b = action.message.metadata) == null ? void 0 : _b.executionId) !== boundary.executionId)
        return;
    }
    const current = this.historyMeta(id);
    const before = this.history(id).state;
    const next = messagesReducer(before, action);
    const chat = this.chat(id);
    const streaming = chat.status === "submitted" || chat.status === "streaming";
    const activeId = streaming && ((_c = chat.messages.at(-1)) == null ? void 0 : _c.role) === "assistant" ? chat.messages.at(-1).id : void 0;
    if (action.type === "page" || action.type === "confirmed") {
      const incoming = action.type === "page" ? action.page.items : [action.message];
      const lastUser = Math.max(0, ...[...chat.messages, ...incoming].filter((message) => message.role === "user").map((message) => {
        var _a4;
        return ((_a4 = message.metadata) == null ? void 0 : _a4.seq) ?? 0;
      }));
      const batch = incoming.filter((message) => {
        var _a4;
        const allowed = !streaming || Boolean(activeId) || message.role !== "assistant" || (((_a4 = message.metadata) == null ? void 0 : _a4.seq) ?? Infinity) <= lastUser;
        if (!allowed) {
          const pending = this.deferredReads.get(id) ?? /* @__PURE__ */ new Set();
          pending.add(message.id);
          this.deferredReads.set(id, pending);
        }
        return allowed;
      });
      chat.messages = mergeUIMessages(chat.messages, batch, activeId);
    }
    if (action.type === "replaceHistory")
      chat.messages = [...next.items];
    const { items: _items, pending: _pending, ...page } = next;
    this.histories.set(id, {
      ...current,
      page,
      loadedThrough: action.type === "page" && !action.older && !action.reread ? Math.max(current.loadedThrough, action.page.nextAfter ?? action.page.lastSeq) : current.loadedThrough
    });
    this.publish();
  }
  historyLifetime(id) {
    return this.readLifetime(id, this.historyEpochs);
  }
  messageLifetime(id) {
    return this.readLifetime(id, this.messageEpochs);
  }
  readLifetime(id, epochs) {
    const active = this.lifetime(), epoch = epochs.get(id) ?? 0, command = this.commandVersions.get(id);
    return () => active() && (epochs.get(id) ?? 0) === epoch && this.commandVersions.get(id) === command;
  }
  /** A resumed stream replaces replay snapshots, not already requested durable message revisions. */
  invalidateReplayReads(id) {
    this.historyEpochs.set(id, (this.historyEpochs.get(id) ?? 0) + 1);
    this.loads.delete(id);
    this.refreshAgain.delete(id);
    this.historyMeta(id).loadingOlder = false;
  }
  invalidateHistoryReads(id, discardDeferred = false) {
    this.invalidateReplayReads(id);
    this.messageEpochs.set(id, (this.messageEpochs.get(id) ?? 0) + 1);
    this.revisionQueue.delete(id);
    if (discardDeferred)
      this.deferredReads.delete(id);
    for (const key of this.messageVersions.keys())
      if (key.startsWith(`${id}:`))
        this.messageVersions.delete(key);
  }
  historyReplaced(event) {
    if (this.disposed || !this.replaceHistory(event))
      return;
    const active = this.historyLifetime(event.conversationId);
    void this.reread(event.conversationId, [event.messageId]).then(async () => {
      var _a3;
      if (!active())
        return;
      await this.refresh(event.conversationId);
      if (!this.disposed && !this.resendRequests.has(event.conversationId) && ((_a3 = this.replacements.get(event.conversationId)) == null ? void 0 : _a3.executionId) === event.executionId)
        await this.resume(event.conversationId);
    }).catch((error) => {
      if (active()) {
        this.historyMeta(event.conversationId).error = error;
        this.publish();
      }
    });
  }
  replaceHistory(event) {
    const id = event.conversationId, previous = this.replacements.get(id);
    if ((previous == null ? void 0 : previous.executionId) === event.executionId || previous && previous.lastSeq > event.lastSeq)
      return false;
    this.invalidateHistoryReads(id, true);
    this.recoveries.delete(id);
    this.replacements.set(id, event);
    this.dispatch(id, { type: "replaceHistory", ...event });
    this.historyMeta(id).loadedThrough = Math.max(this.historyMeta(id).loadedThrough, event.lastSeq);
    const chat = this.chat(id);
    if (!this.resendRequests.has(id))
      this.renewChat(id, chat.messages);
    return true;
  }
  async resendAccepted(id, options) {
    var _a3;
    const request = this.resendRequests.get(id);
    if (!request || this.disposed)
      throw new CancelledError({ silent: true });
    request.accepted = true;
    const active = this.lifetime();
    try {
      const page = await this.api.messages(id, { ids: options.messageId });
      if (!active() || this.resendRequests.get(id) !== request)
        throw new CancelledError({ silent: true });
      const target = page.items.find((m) => m.id === options.messageId && m.role === "user");
      if (!((_a3 = target == null ? void 0 : target.metadata) == null ? void 0 : _a3.executionId) || target.metadata.seq === void 0)
        throw new Error("Accepted input requires history synchronization.");
      this.replaceHistory({
        kind: "conversation.historyReplaced",
        conversationId: id,
        messageId: target.id,
        seq: target.metadata.seq,
        revision: target.metadata.revision,
        lastSeq: page.lastSeq,
        executionId: target.metadata.executionId
      });
      this.dispatch(id, { type: "confirmed", message: target });
      request.gate.resolve({ outcome: "accepted" });
    } catch (error) {
      request.gate.resolve({ outcome: "accepted", needsSync: true, error });
      throw error;
    }
  }
  isResending(id) {
    return this.resendRequests.has(id);
  }
  async resend(id, options) {
    const detail = agentsQueryClient().getQueryData(chatKeys.conversation(id));
    const chat = this.chat(id);
    if (this.disposed || this.resendRequests.has(id) || this.approvalRequests.has(id) || this.stopRequests.has(id) || chat.status === "submitted" || chat.status === "streaming" || detail && (detail.mode !== "online" || chatIsRunning(detail)))
      return {
        outcome: "rejected",
        error: new Error("This conversation is busy or does not support resend.")
      };
    const request = { accepted: false, gate: deferred() };
    this.resendRequests.set(id, request);
    this.publish();
    const active = this.lifetime();
    this.commandVersions.set(id, (this.commandVersions.get(id) ?? 0) + 1);
    this.nextDetailVersion(id);
    try {
      await agentsQueryClient().cancelQueries({
        queryKey: chatKeys.conversation(id),
        exact: true
      });
      if (!active())
        throw new CancelledError({ silent: true });
      let target = chat.messages.find((message) => message.id === options.messageId && message.role === "user");
      if (!target) {
        const lookupActive = this.historyLifetime(id);
        try {
          const page = await this.api.messages(id, { ids: options.messageId });
          if (!active() || !lookupActive())
            throw new CancelledError({ silent: true });
          target = page.items.find((message) => message.id === options.messageId && message.role === "user");
          if (target)
            this.dispatch(id, { type: "confirmed", message: target });
        } catch (error) {
          return { outcome: "rejected", error };
        }
      }
      if (!target)
        return {
          outcome: "rejected",
          error: new Error("The resend target is no longer available.")
        };
      const before = [...chat.messages];
      this.invalidateHistoryReads(id);
      const historyActive = this.historyLifetime(id);
      chat.clearError();
      const body = { resendInput: structuredClone(options) };
      let textReplaced = false;
      const sending = options.input ? chat.sendMessage({
        ...target,
        messageId: target.id,
        parts: [
          ...target.parts.flatMap((part) => {
            if (part.type !== "text")
              return [part];
            if (textReplaced)
              return [];
            textReplaced = true;
            return [
              { type: "text", text: options.input.text }
            ];
          }),
          ...!target.parts.some((part) => part.type === "text") ? [{ type: "text", text: options.input.text }] : []
        ]
      }, { body }) : chat.regenerate({ messageId: target.id, body });
      const failed = async (error) => {
        if (request.accepted) {
          request.gate.resolve({ outcome: "accepted", needsSync: true, error });
          return;
        }
        const rejected = error instanceof ApiClientError && error.status >= 400 && error.status < 500 && error.status !== 408 && error.status !== 499;
        const outcome = rejected ? "rejected" : "unknown";
        let needsSync = false;
        if (active() && historyActive()) {
          if (outcome === "rejected")
            chat.messages = before;
          try {
            await this.reread(id, before.map((message) => message.id));
          } catch {
            needsSync = true;
          }
        }
        request.gate.resolve({ outcome, needsSync, error });
      };
      void sending.then(() => {
        if (!request.accepted)
          return failed(chat.error ?? new Error("Resend admission is unknown. Synchronize before trying again."));
      }, failed);
      return await request.gate.promise;
    } finally {
      if (active() && this.resendRequests.get(id) === request) {
        this.resendRequests.delete(id);
        this.publish();
        void this.refresh(id).catch(() => {
        });
      }
    }
  }
  /** Only a successful read of every requested ID proves absence; never delete an unqueried message. */
  async reconcile(id, detail) {
    const pending = this.reconciles.get(id);
    if (pending)
      return pending;
    if (this.resendRequests.has(id))
      return;
    this.invalidateReplayReads(id);
    const active = this.historyLifetime(id);
    const initial = this.chat(id).messages.filter((m) => {
      var _a3;
      return ((_a3 = m.metadata) == null ? void 0 : _a3.seq) !== void 0;
    });
    const task = (async () => {
      var _a3, _b, _c, _d, _e;
      const found = [];
      const first = await this.api.messages(id, {});
      if (!active())
        return;
      found.push(...first.items);
      let window2 = first;
      const oldest = Math.min(...initial.map((m) => m.metadata.seq));
      const seen = /* @__PURE__ */ new Set();
      while (window2.nextCursor && window2.items.length && window2.items[0].metadata.seq > oldest) {
        if (seen.has(window2.nextCursor))
          throw new Error("History pagination did not advance.");
        seen.add(window2.nextCursor);
        window2 = await this.api.messages(id, { pageToken: window2.nextCursor });
        if (!active())
          return;
        found.push(...window2.items);
      }
      const present = new Set(found.map((m) => m.id));
      const missing = new Set(initial.filter((m) => !present.has(m.id)).map((m) => m.id));
      this.dispatch(id, { type: "page", page: first });
      this.submissions.observe(id, found);
      this.historyMeta(id).loadedThrough = first.lastSeq;
      this.historyMeta(id).error = void 0;
      if (!active())
        return;
      const changed = found.find((m) => m.role === "user" && initial.some((old) => {
        var _a4, _b2;
        return old.id === m.id && (((_a4 = old.metadata) == null ? void 0 : _a4.revision) ?? 0) < (((_b2 = m.metadata) == null ? void 0 : _b2.revision) ?? 0);
      }));
      if (((_a3 = changed == null ? void 0 : changed.metadata) == null ? void 0 : _a3.executionId) && changed.metadata.seq !== void 0) {
        this.replaceHistory({
          kind: "conversation.historyReplaced",
          conversationId: id,
          messageId: changed.id,
          seq: changed.metadata.seq,
          revision: changed.metadata.revision,
          lastSeq: (window2 == null ? void 0 : window2.lastSeq) ?? this.history(id).state.lastSeq,
          executionId: changed.metadata.executionId
        });
      }
      const owner = this.chat(id), response = owner.messages.at(-1);
      if (owner.status === "streaming" && (response == null ? void 0 : response.id) && ((_b = detail.execution) == null ? void 0 : _b.messageId) && response.id !== detail.execution.messageId) {
        this.renewChat(id, owner.messages.filter((m) => m.id !== response.id));
      }
      const chat = this.chat(id);
      const receiving = chat.status === "submitted" || chat.status === "streaming";
      const activeId = receiving && ((_c = chat.messages.at(-1)) == null ? void 0 : _c.role) === "assistant" ? (_d = chat.messages.at(-1)) == null ? void 0 : _d.id : void 0;
      chat.messages = mergeUIMessages(chat.messages.filter((m) => !missing.has(m.id) || m.id === activeId), found, activeId);
      const deferred2 = this.deferredReads.get(id);
      for (const message of found)
        if ((((_e = message.metadata) == null ? void 0 : _e.revision) ?? 0) >= (this.messageVersions.get(`${id}:${message.id}`) ?? 0))
          deferred2 == null ? void 0 : deferred2.delete(message.id);
      if ((deferred2 == null ? void 0 : deferred2.size) === 0)
        this.deferredReads.delete(id);
      if (window2)
        this.historyMeta(id).page = {
          ...this.historyMeta(id).page,
          hasMore: window2.hasMore,
          olderToken: window2.nextCursor
        };
      this.publish();
    })();
    this.reconciles.set(id, task);
    try {
      await task;
    } finally {
      if (this.reconciles.get(id) === task)
        this.reconciles.delete(id);
    }
  }
  async loadHistory(id, older = false, fresh = false) {
    if (this.disposed)
      return;
    const pending = this.loads.get(id);
    if (pending) {
      if (fresh)
        this.refreshAgain.add(id);
      return pending;
    }
    const active = this.historyLifetime(id);
    const initial = this.history(id);
    if (older && !initial.state.olderToken)
      return;
    this.historyMeta(id).loadingOlder = older;
    this.publish();
    const task = (async () => {
      try {
        let after = initial.state.loaded ? initial.loadedThrough : void 0;
        const seen = /* @__PURE__ */ new Set();
        while (active()) {
          const page = await this.api.messages(id, older ? { pageToken: this.history(id).state.olderToken } : after === void 0 ? {} : { after });
          if (!active())
            return;
          this.dispatch(id, { type: "page", page, older });
          this.submissions.observe(id, page.items);
          const metadata = this.historyMeta(id);
          if (!older)
            metadata.loadedThrough = page.nextAfter ?? page.lastSeq;
          if (!older && page.nextAfter !== void 0) {
            if (seen.has(page.nextAfter))
              throw new Error("History pagination did not advance.");
            seen.add(page.nextAfter);
            after = page.nextAfter;
            continue;
          }
          if (this.refreshAgain.delete(id)) {
            older = false;
            after = this.history(id).loadedThrough;
            continue;
          }
          break;
        }
        if (active()) {
          const pending2 = [...this.deferredReads.get(id) ?? []];
          const owner = this.chat(id);
          if (pending2.length && owner.status !== "submitted" && owner.status !== "streaming")
            await this.reread(id, pending2);
          if (active())
            this.historyMeta(id).error = void 0;
        }
      } catch (error) {
        if (active())
          this.historyMeta(id).error = error;
      } finally {
        if (active()) {
          this.historyMeta(id).loadingOlder = false;
          this.loads.delete(id);
          this.publish();
        }
      }
    })();
    this.loads.set(id, task);
    return task;
  }
  async reread(id, ids) {
    var _a3;
    if (this.disposed)
      return [];
    const found = [];
    const active = this.messageLifetime(id);
    const replayActive = this.historyLifetime(id);
    for (let offset = 0; offset < ids.length; offset += 100) {
      const selection = ids.slice(offset, offset + 100);
      const key = JSON.stringify([id, [...selection].sort()]);
      let pendingRead = this.messageReads.get(key);
      const shared = Boolean(pendingRead);
      if (!pendingRead) {
        pendingRead = this.api.messages(id, { ids: selection.join(",") });
        this.messageReads.set(key, pendingRead);
        const clear = () => {
          if (this.messageReads.get(key) === pendingRead)
            this.messageReads.delete(key);
        };
        void pendingRead.then(clear, clear);
      }
      const response = await pendingRead;
      if (!active())
        return [];
      const page = replayActive() ? response : {
        ...response,
        items: response.items.filter((message) => message.role !== "assistant")
      };
      if (shared && active() && page.items.some((message) => {
        var _a4;
        return (((_a4 = message.metadata) == null ? void 0 : _a4.revision) ?? 0) < (this.messageVersions.get(`${id}:${message.id}`) ?? 0);
      })) {
        const saved = await this.reread(id, selection);
        found.push(...saved);
        continue;
      }
      found.push(...page.items);
      const pending = this.deferredReads.get(id);
      for (const message of page.items) {
        if ((((_a3 = message.metadata) == null ? void 0 : _a3.revision) ?? 0) >= (this.messageVersions.get(`${id}:${message.id}`) ?? 0))
          pending == null ? void 0 : pending.delete(message.id);
      }
      if ((pending == null ? void 0 : pending.size) === 0)
        this.deferredReads.delete(id);
      this.dispatch(id, { type: "page", page, reread: true });
      this.submissions.observe(id, page.items);
    }
    return found;
  }
  /** A cursor announcement shares the current read; only an actual gap needs a trailing page. */
  messagesChanged(id, lastSeq) {
    if (this.disposed || !this.watches.has(id))
      return Promise.resolve();
    const pending = this.catchups.get(id);
    if (pending) {
      pending.lastSeq = Math.max(pending.lastSeq, lastSeq);
      return pending.task;
    }
    const lifetime = this.lifetime(), command = this.commandVersions.get(id), active = () => lifetime() && this.commandVersions.get(id) === command;
    const owner = { lastSeq, task: Promise.resolve() };
    const run = async () => {
      const reading = this.loads.get(id);
      if (reading)
        await reading;
      while (active() && (!this.history(id).state.loaded || this.history(id).loadedThrough < owner.lastSeq)) {
        const before = this.history(id).loadedThrough, epoch = this.historyEpochs.get(id) ?? 0;
        await this.loadHistory(id);
        if (this.history(id).error)
          throw this.history(id).error;
        if (this.history(id).loadedThrough <= before && (this.historyEpochs.get(id) ?? 0) === epoch)
          break;
      }
    };
    owner.task = run().finally(() => {
      if (this.catchups.get(id) === owner)
        this.catchups.delete(id);
    });
    this.catchups.set(id, owner);
    return owner.task;
  }
  isWatching(id) {
    return this.watches.has(id);
  }
  watch(id) {
    let watch = this.watches.get(id);
    if (!watch) {
      const active = this.lifetime();
      const timer = setInterval(() => {
        var _a3;
        if (!active() || document.visibilityState === "hidden")
          return;
        const detail = agentsQueryClient().getQueryData(chatKeys.conversation(id));
        const current = this.watches.get(id);
        const status = (_a3 = this.chats.get(id)) == null ? void 0 : _a3.status;
        const busy = chatIsRunning(detail ?? null) || status === "submitted" || status === "streaming";
        const interval = busy ? 5e3 : 3e4;
        if (Date.now() - current.last < interval)
          return;
        current.last = Date.now();
        void this.refresh(id, true, !busy, false).catch(() => {
        });
      }, 5e3);
      watch = { refs: 0, timer, last: Date.now() };
      this.watches.set(id, watch);
    }
    watch.refs++;
    return () => {
      const current = this.watches.get(id);
      if (current && --current.refs === 0) {
        clearInterval(current.timer);
        this.watches.delete(id);
      }
    };
  }
  reconnect() {
    this.invalidateLists();
    for (const id of this.watches.keys()) {
      if (this.reconnects.has(id))
        continue;
      const task = this.refresh(id).then(() => this.resume(id)).catch(() => {
      }).finally(() => {
        if (this.reconnects.get(id) === task)
          this.reconnects.delete(id);
      });
      this.reconnects.set(id, task);
    }
  }
  messageUpdated(id, messageId, revision) {
    var _a3, _b;
    const saved = this.chat(id).messages.find((message) => message.id === messageId);
    if ((((_a3 = saved == null ? void 0 : saved.metadata) == null ? void 0 : _a3.revision) ?? -1) >= revision)
      return;
    const key = `${id}:${messageId}`;
    if ((this.messageVersions.get(key) ?? -1) >= revision && !((_b = this.deferredReads.get(id)) == null ? void 0 : _b.has(messageId)) || this.disposed)
      return;
    this.messageVersions.set(key, Math.max(this.messageVersions.get(key) ?? -1, revision));
    const previous = this.revisionQueue.get(id);
    if (previous) {
      previous.pending.add(messageId);
      return;
    }
    const queue = { pending: /* @__PURE__ */ new Set([messageId]), task: Promise.resolve() };
    this.revisionQueue.set(id, queue);
    const active = this.messageLifetime(id);
    queue.task = (async () => {
      const attempted = /* @__PURE__ */ new Set();
      try {
        await new Promise((resolve2) => setTimeout(resolve2, CHAT_INVALIDATION_MS));
        const reading = this.loads.get(id);
        if (reading)
          await reading;
        while (active() && queue.pending.size) {
          const ids = [...queue.pending].filter((messageId2) => {
            var _a4, _b2;
            return (((_b2 = (_a4 = this.chat(id).messages.find((message) => message.id === messageId2)) == null ? void 0 : _a4.metadata) == null ? void 0 : _b2.revision) ?? -1) < (this.messageVersions.get(`${id}:${messageId2}`) ?? 0);
          });
          queue.pending.clear();
          if (!ids.length)
            continue;
          ids.forEach((id2) => attempted.add(id2));
          await this.reread(id, ids);
        }
      } catch (error) {
        if (active()) {
          const retry = this.deferredReads.get(id) ?? /* @__PURE__ */ new Set();
          for (const messageId2 of [...attempted, ...queue.pending]) {
            retry.add(messageId2);
          }
          this.deferredReads.set(id, retry);
          this.historyMeta(id).error = error;
          this.publish();
        }
      } finally {
        if (active())
          this.revisionQueue.delete(id);
      }
    })();
  }
  /**
   * A message sent while the agent works: it joins that work and shows as queued until the agent takes it. Throws
   * the server's refusal (`409` when the agent is not working any more), which the caller answers by sending it.
   */
  async queue(id, input) {
    if (this.disposed)
      throw new CancelledError({ silent: true });
    const message = await this.api.queue(id, input);
    this.dispatch(id, { type: "confirmed", message });
    return message;
  }
  /** Takes back a queued message the agent has not taken; rereads it either way, so it shows where it stands. */
  async withdraw(id, messageId) {
    try {
      await this.api.withdraw(id, messageId);
    } finally {
      await this.reread(id, [messageId]).catch(() => {
      });
    }
  }
  async sendInput(id, input) {
    var _a3, _b;
    if (this.disposed)
      throw new CancelledError({ silent: true });
    let chat = this.chat(id);
    if (chat.status === "submitted" || chat.status === "streaming")
      throw new Error("This conversation is already receiving a response.");
    if (this.resendRequests.has(id))
      throw new Error("This conversation is busy.");
    const admitted = deferred();
    this.admissions.set(id, { clientId: input.clientId, gate: admitted });
    this.recoveries.delete(id);
    chat = this.renewChat(id, chat.messages);
    const active = this.lifetime();
    const sending = chat.sendMessage({
      id: input.clientId,
      role: "user",
      metadata: {
        conversationId: id,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        revision: 0,
        ...input.context ? {
          context: {
            route: input.context.route,
            items: [],
            dropped: 0,
            ...input.context.ui ? { ui: structuredClone(input.context.ui) } : {}
          }
        } : {}
      },
      parts: [{ type: "text", text: input.content }]
    }, {
      body: {
        ...input.agentId ? { agentId: input.agentId } : {},
        ...input.runnerId ? { runnerId: input.runnerId } : {},
        ...input.effort !== void 0 ? { effort: input.effort } : {},
        ...input.context ? { context: input.context } : {},
        ...((_a3 = input.attachmentIds) == null ? void 0 : _a3.length) ? { attachmentIds: input.attachmentIds } : {}
      }
    });
    void sending.then(() => admitted.reject(chat.error ?? new Error("The response ended before input admission was confirmed.")), (error) => admitted.reject(error));
    try {
      await admitted.promise;
    } finally {
      if (((_b = this.admissions.get(id)) == null ? void 0 : _b.gate) === admitted)
        this.admissions.delete(id);
    }
    if (!active())
      throw new CancelledError({ silent: true });
    await this.loadHistory(id, false, true);
    const conversation = await this.api.conversation(id);
    if (!active())
      throw new CancelledError({ silent: true });
    const message = this.chat(id).messages.find((message2) => {
      var _a4, _b2;
      return message2.role === "user" && ((_a4 = message2.metadata) == null ? void 0 : _a4.seq) !== void 0 && (((_b2 = message2.metadata) == null ? void 0 : _b2.clientId) ?? message2.id) === input.clientId;
    });
    if (!message)
      throw new Error("Input was accepted; reconcile its saved message before sending again.");
    return { message, conversation };
  }
  state(id) {
    const chat = this.chats.get(id);
    const recovery = this.recoveries.get(id);
    const recovering = (recovery == null ? void 0 : recovery.phase) === "recovering";
    const error = recovering ? void 0 : (chat == null ? void 0 : chat.error) ?? (recovery == null ? void 0 : recovery.error);
    const finished = this.finishes.get(id);
    return chat ? {
      status: chat.status,
      error,
      ...(finished == null ? void 0 : finished.chat) === chat ? { finished: finished.messageId } : {},
      recovery: recovering ? "recovering" : error ? "interrupted" : (recovery == null ? void 0 : recovery.phase) === "history" ? "history" : void 0
    } : void 0;
  }
  recoveryKey(id, detail) {
    var _a3, _b, _c, _d, _e;
    return ((_a3 = detail.run) == null ? void 0 : _a3.id) ?? ((_b = detail.execution) == null ? void 0 : _b.messageId) ?? (((_c = detail.execution) == null ? void 0 : _c.status) === "running" ? (_d = this.recoveries.get(id)) == null ? void 0 : _d.key : void 0) ?? ((_e = [...this.chat(id).messages].reverse().find((m) => m.role === "user")) == null ? void 0 : _e.id) ?? "";
  }
  followStream(id) {
    const count = (this.streamFollowers.get(id) ?? 0) + 1;
    this.streamFollowers.set(id, count);
    if (count === 1)
      this.receive(id);
    return () => {
      const remaining = (this.streamFollowers.get(id) ?? 1) - 1;
      if (remaining === 0)
        this.streamFollowers.delete(id);
      else
        this.streamFollowers.set(id, remaining);
    };
  }
  receive(id, known) {
    var _a3;
    if (this.disposed)
      return;
    const detail = known ?? agentsQueryClient().getQueryData(chatKeys.conversation(id));
    if (!detail || ((_a3 = this.recoveries.get(id)) == null ? void 0 : _a3.key) === this.recoveryKey(id, detail))
      return;
    void this.resume(id, detail);
  }
  async resume(id, known) {
    var _a3;
    if (this.disposed)
      return;
    const detail = known ?? agentsQueryClient().getQueryData(chatKeys.conversation(id));
    if (!detail)
      return;
    if (!chatIsRunning(detail) || ((_a3 = detail.execution) == null ? void 0 : _a3.waitingApproval)) {
      const chat2 = this.chats.get(id);
      if ((chat2 == null ? void 0 : chat2.status) !== "submitted" && (chat2 == null ? void 0 : chat2.status) !== "streaming" && (!this.history(id).state.loaded || this.history(id).loadedThrough < (detail.lastSeq ?? 0)))
        await this.loadHistory(id);
      return;
    }
    const key = this.recoveryKey(id, detail);
    const pending = this.recoveries.get(id);
    let chat = this.chat(id);
    if (chat.status === "submitted" || chat.status === "streaming") {
      if (!pending || pending.key !== key)
        this.recoveries.set(id, { key, phase: "live" });
      return;
    }
    if ((pending == null ? void 0 : pending.key) === key) {
      if (pending.task)
        return pending.task;
      if (pending.phase === "history")
        return;
    }
    const active = this.lifetime();
    const replacement = this.replacements.get(id);
    const command = this.commandVersions.get(id);
    const recovery = { key, phase: "recovering" };
    this.recoveries.set(id, recovery);
    this.publish();
    const current = () => active() && this.commandVersions.get(id) === command && this.recoveries.get(id) === recovery && this.replacements.get(id) === replacement && this.chats.get(id) === chat;
    const canResume = () => current() && chat.status !== "submitted" && chat.status !== "streaming";
    const task = (async () => {
      var _a4, _b, _c;
      let interrupted;
      try {
        await this.loadHistory(id);
        if (!canResume())
          return;
        if (this.history(id).error)
          throw this.history(id).error;
        if (chat.error) {
          const previous = chat;
          interrupted = [...previous.messages].reverse().find((message) => message.role === "assistant");
          if (interrupted == null ? void 0 : interrupted.parts.some((part) => isToolUIPart(part) && (part.state === "input-streaming" || part.state === "approval-responded"))) {
            const saved = await this.reread(id, [interrupted.id]);
            if (!canResume())
              return;
            if (!saved.some((message) => message.id === interrupted.id))
              previous.messages = previous.messages.filter((message) => message.id !== interrupted.id);
          }
          chat = this.renewChat(id, previous.messages);
          if (!active())
            return;
        }
        chat.clearError();
        const response = [...chat.messages].reverse().find((message) => message.role === "assistant");
        if (response && (response === interrupted || !key || ((_a4 = response.metadata) == null ? void 0 : _a4.executionId) === key || response.id === ((_b = detail.execution) == null ? void 0 : _b.messageId))) {
          interrupted ?? (interrupted = response);
          chat.messages = mergeUIMessages(chat.messages, [], response.id);
        }
        await chat.resumeStream();
        if (current()) {
          if (chat.error) {
            recovery.phase = "interrupted";
            recovery.error = chat.error;
          }
          if ((_c = agentsQueryClient().getQueryCache().find({ queryKey: chatKeys.conversation(id), exact: true })) == null ? void 0 : _c.isActive())
            this.scheduleRefresh(id);
          else
            await this.refresh(id);
        }
      } catch (error) {
        if (current()) {
          if (chat.error) {
            recovery.phase = "interrupted";
            recovery.error = chat.error;
          } else {
            this.historyMeta(id).error = error;
            if (recovery.phase === "recovering")
              recovery.phase = "live";
          }
        }
      } finally {
        if (current()) {
          const display = interrupted;
          if (display && canResume() && !chat.messages.some((message) => message.id === display.id))
            chat.messages = mergeUIMessages(chat.messages, [display]);
          recovery.task = void 0;
          if (recovery.phase === "recovering" && (chat.status === "submitted" || chat.status === "streaming"))
            recovery.phase = "live";
          this.publish();
        }
      }
    })();
    recovery.task = task;
    return task;
  }
  async approve(id, input) {
    const active = this.lifetime();
    if (!active())
      throw new CancelledError({ silent: true });
    const chat = this.chat(id);
    if (this.approvalRequests.has(id) || this.resendRequests.has(id) || chat.status === "submitted" || chat.status === "streaming")
      throw new Error("This conversation is busy.");
    this.approvalRequests.add(id);
    this.commandVersions.set(id, (this.commandVersions.get(id) ?? 0) + 1);
    this.nextDetailVersion(id);
    try {
      await agentsQueryClient().cancelQueries({
        queryKey: chatKeys.conversation(id),
        exact: true
      });
      if (!active())
        throw new CancelledError({ silent: true });
      chat.messages = mergeUIMessages(chat.messages, [], input.messageId);
      await chat.addToolApprovalResponse(input.approval);
      if (!active())
        throw new CancelledError({ silent: true });
      await chat.sendMessage(void 0, { body: { approvalInput: input } });
      if (!active())
        return;
      if (chat.error)
        throw chat.error;
      await this.refresh(id);
    } finally {
      if (active())
        this.approvalRequests.delete(id);
    }
  }
  async finalize(id) {
    const active = this.lifetime();
    await this.command(id, () => this.api.finalize(id), (detail) => detail);
    if (active())
      await this.refresh(id);
  }
  /** One detail request shared by the query observer and message reconciliation. */
  readDetail(id, fresh = false) {
    const pending = this.detailReads.get(id);
    if (pending)
      return fresh ? pending.catch(() => void 0).then(() => this.readDetail(id)) : pending;
    const task = this.api.conversation(id);
    this.detailReads.set(id, task);
    const clear = () => {
      if (this.detailReads.get(id) === task)
        this.detailReads.delete(id);
    };
    void task.then(clear, clear);
    return task;
  }
  refresh(id, fresh = true, idleProbe = false, reconcileHistory = true) {
    if (this.disposed)
      return Promise.resolve();
    const pending = this.refreshes.get(id);
    if (pending) {
      if (fresh) {
        pending.trailing = true;
        this.nextDetailVersion(id);
      }
      return pending.task;
    }
    const lifetime = this.lifetime(), commandVersion = this.commandVersions.get(id), active = () => lifetime() && this.commandVersions.get(id) === commandVersion;
    const owner = { trailing: false, task: Promise.resolve() };
    const run = async () => {
      do {
        owner.trailing = false;
        await this.refreshOnce(id, fresh, idleProbe, void 0, reconcileHistory);
        fresh = true;
        idleProbe = false;
      } while (owner.trailing && active());
    };
    owner.task = run().finally(() => {
      if (this.refreshes.get(id) === owner)
        this.refreshes.delete(id);
    });
    this.refreshes.set(id, owner);
    return owner.task;
  }
  async refreshOnce(id, fresh, idleProbe = false, snapshot, reconcileHistory = true) {
    var _a3, _b, _c, _d, _e, _f, _g, _h, _i;
    if (this.disposed)
      return;
    const waiting = this.lifetime();
    if ((!fresh || !reconcileHistory) && !snapshot) {
      const query2 = agentsQueryClient().getQueryCache().find({ queryKey: chatKeys.conversation(id), exact: true });
      if ((query2 == null ? void 0 : query2.state.fetchStatus) === "fetching" && query2.promise)
        snapshot = await query2.promise;
      if (!waiting())
        return;
    }
    const lifetime = this.lifetime(), commandVersion = this.commandVersions.get(id), active = () => lifetime() && this.commandVersions.get(id) === commandVersion, ordered = this.detailRequest(id);
    const submittedOwner = this.chat(id);
    const submittedInput = submittedOwner.status === "submitted" && !this.admissions.has(id) ? [...submittedOwner.messages].reverse().find((message) => {
      var _a4;
      return message.role === "user" && ((_a4 = message.metadata) == null ? void 0 : _a4.seq) !== void 0;
    }) : void 0;
    const query = agentsQueryClient().getQueryCache().find({ queryKey: chatKeys.conversation(id), exact: true });
    const cached = !fresh && (query == null ? void 0 : query.isActive()) && query.state.fetchStatus === "idle" ? query.state.data : void 0;
    const previous = query == null ? void 0 : query.state.data;
    const detail = snapshot ?? cached ?? await this.readDetail(id, fresh);
    if (!active())
      return;
    if (idleProbe && previous && !chatIsRunning(detail) && detail.lastSeq !== void 0 && this.history(id).state.loaded && !this.history(id).error && this.history(id).loadedThrough >= detail.lastSeq && hashKey([previous]) === hashKey([detail])) {
      const latest2 = [...this.chat(id).messages].reverse().find((message) => message.role === "assistant");
      const ids = [
        .../* @__PURE__ */ new Set([
          ...this.deferredReads.get(id) ?? [],
          ...latest2 ? [latest2.id] : []
        ])
      ];
      if (ids.length)
        await this.reread(id, ids);
      if (active() && ordered()) {
        this.remember(detail, false);
        this.publish();
      }
      return;
    }
    if (!active())
      return;
    const reconciled = fresh && !snapshot && reconcileHistory && ordered();
    if (reconciled)
      await this.reconcile(id, detail);
    if (!active())
      return;
    const beforeThrough = this.history(id).loadedThrough;
    if (!snapshot && !reconciled && fresh && detail.lastSeq === void 0 || reconciled && !ordered() || !this.history(id).state.loaded || this.history(id).loadedThrough < (detail.lastSeq ?? 0)) {
      if (!reconcileHistory && detail.lastSeq !== void 0)
        await this.messagesChanged(id, detail.lastSeq);
      else
        await this.loadHistory(id, false, fresh);
    }
    if (!active())
      return;
    const history = this.history(id);
    if (history.error)
      throw history.error instanceof Error ? history.error : new Error("Saved history could not be read.");
    const latest = [...this.chat(id).messages].reverse().find((message) => message.role === "assistant");
    const revisable = [
      .../* @__PURE__ */ new Set([
        ...this.deferredReads.get(id) ?? [],
        ...((_a3 = detail.execution) == null ? void 0 : _a3.messageId) && (!snapshot && !reconciled && this.history(id).loadedThrough === beforeThrough || (((_c = (_b = this.chat(id).messages.find((m) => {
          var _a4;
          return m.id === ((_a4 = detail.execution) == null ? void 0 : _a4.messageId);
        })) == null ? void 0 : _b.metadata) == null ? void 0 : _c.revision) ?? -1) < (detail.execution.revision ?? 0)) ? [detail.execution.messageId] : !snapshot && !reconciled && this.history(id).loadedThrough === beforeThrough && latest ? [latest.id] : []
      ])
    ];
    const saved = revisable.length ? await this.reread(id, revisable) : [...this.chat(id).messages];
    if (!active() || !ordered())
      return;
    const owner = this.chat(id), receiving = owner.messages.at(-1);
    const lastUser = [...owner.messages].reverse().find((message) => message.role === "user");
    const observed = (message) => {
      var _a4;
      return ((_a4 = message.metadata) == null ? void 0 : _a4.seq) !== void 0 && detail.lastSeq !== void 0 && detail.lastSeq >= message.metadata.seq;
    };
    const executionId = ((_d = submittedInput == null ? void 0 : submittedInput.metadata) == null ? void 0 : _d.executionId) ?? ((_e = this.recoveries.get(id)) == null ? void 0 : _e.key);
    const submittedTerminal = owner === submittedOwner && owner.status === "submitted" && submittedInput && (lastUser == null ? void 0 : lastUser.id) === submittedInput.id && ((_f = detail.execution) == null ? void 0 : _f.status) === "idle" && [...saved, ...owner.messages].some((message) => {
      var _a4, _b2;
      return message.role !== "user" && ((_a4 = message.metadata) == null ? void 0 : _a4.seq) !== void 0 && message.metadata.seq > submittedInput.metadata.seq && observed(message) && (executionId && message.metadata.executionId === executionId || message.id === ((_b2 = detail.execution) == null ? void 0 : _b2.messageId));
    });
    if (submittedTerminal || owner.status === "streaming" && (receiving == null ? void 0 : receiving.role) === "assistant" && (((_g = detail.execution) == null ? void 0 : _g.status) === "idle" || ((_h = detail.execution) == null ? void 0 : _h.waitingApproval)) && saved.some((message) => {
      var _a4, _b2, _c2;
      return message.id === receiving.id && observed(message) && ((_a4 = message.metadata) == null ? void 0 : _a4.executionId) === ((_b2 = receiving.metadata) == null ? void 0 : _b2.executionId) && message.metadata.revision >= (((_c2 = detail.execution) == null ? void 0 : _c2.revision) ?? 0);
    })) {
      await owner.stop();
      if (!active() || !ordered())
        return;
      owner.messages = mergeUIMessages(owner.messages, saved);
    }
    if (!active() || !ordered())
      return;
    if (!snapshot)
      this.remember(detail, false);
    const chat = this.chat(id);
    if (((_i = detail.execution) == null ? void 0 : _i.status) === "idle") {
      this.recoveries.delete(id);
      if (chat.error)
        this.renewChat(id, chat.messages);
    }
    this.publish();
  }
  scheduleRefresh(id) {
    var _a3;
    if ((_a3 = agentsQueryClient().getQueryCache().find({ queryKey: chatKeys.conversation(id), exact: true })) == null ? void 0 : _a3.isActive()) {
      this.invalidateQuery(chatKeys.conversation(id), true);
      return;
    }
    if (this.completionReads.has(id))
      return;
    this.completionReads.add(id);
    queueMicrotask(() => {
      this.completionReads.delete(id);
      if (!this.disposed)
        void this.refresh(id).catch(() => {
        });
    });
  }
  observeDetail(detail, refresh = true, synchronizeLists = true) {
    var _a3, _b;
    if (detail.snapshot)
      return;
    if (synchronizeLists)
      this.syncLists(detail);
    if (((_a3 = detail.execution) == null ? void 0 : _a3.status) === "running")
      this.receive(detail.id, detail);
    if (!chatIsRunning(detail)) {
      if (refresh && ["streaming", "submitted", "error"].includes(((_b = this.chats.get(detail.id)) == null ? void 0 : _b.status) ?? ""))
        void this.refreshOnce(detail.id, false, false, detail).catch(() => {
        });
      this.stopRequests.delete(detail.id);
      this.recoveries.delete(detail.id);
      this.publish();
    }
  }
  isStopping(id) {
    return this.stopRequests.has(id);
  }
  async stop(id) {
    const active = this.lifetime();
    this.stopRequests.add(id);
    this.publish();
    try {
      return await this.command(id, () => this.api.stop(id), (detail) => detail);
    } catch (error) {
      if (active()) {
        this.stopRequests.delete(id);
        this.publish();
      }
      throw error;
    }
  }
  lifetime() {
    const generation = this.generation;
    return () => !this.disposed && this.generation === generation;
  }
  nextDetailVersion(id) {
    const version = (this.detailVersions.get(id) ?? 0) + 1;
    this.detailVersions.set(id, version);
    return version;
  }
  detailRequest(id) {
    const active = this.lifetime(), version = this.nextDetailVersion(id);
    return () => active() && this.detailVersions.get(id) === version;
  }
  remember(detail, refresh = true) {
    this.nextDetailVersion(detail.id);
    this.observeDetail(detail, refresh, !this.reconnects.has(detail.id));
    const client = agentsQueryClient();
    client.setQueryData(chatKeys.conversation(detail.id), detail);
  }
  /** The HTTP receipt supplies this tab's snapshot; retain a newer read position for a trailing read. */
  observeReceipt(id, seenSeq) {
    const update = (item) => {
      if (item.id !== id || (item.seenSeq ?? -1) >= seenSeq)
        return item;
      return {
        ...item,
        seenSeq,
        read: seenSeq >= (item.lastSeq ?? 0) || item.read,
        needsYou: item.needsYou && item.needsYou.reason !== "confirm" && item.needsYou.seq <= seenSeq ? null : item.needsYou
      };
    };
    agentsQueryClient().setQueriesData({ queryKey: chatKeys.lists }, (old) => !old ? old : Array.isArray(old) ? old.map(update) : {
      ...old,
      pages: old.pages.map((page) => ({
        ...page,
        items: page.items.map(update)
      }))
    });
  }
  deferReadReceipt(id, seenSeq, refresh) {
    const pending = this.pendingReceipts.get(id);
    if (!pending)
      return false;
    pending.seenSeq = Math.max(pending.seenSeq, seenSeq);
    pending.refresh = refresh;
    return true;
  }
  async markRead(id) {
    var _a3;
    const client = agentsQueryClient();
    const key = chatKeys.conversation(id);
    const before = client.getQueryData(key);
    const active = this.lifetime(), commandVersion = this.commandVersions.get(id), receiptVersion = (this.receiptVersions.get(id) ?? 0) + 1;
    this.receiptVersions.set(id, receiptVersion);
    const pending = { seenSeq: -1 };
    this.pendingReceipts.set(id, pending);
    this.nextDetailVersion(id);
    try {
      const detail = await this.api.markRead(id);
      if (active() && this.commandVersions.get(id) === commandVersion && this.receiptVersions.get(id) === receiptVersion) {
        this.observeReceipt(id, detail.seenSeq ?? 0);
        this.nextDetailVersion(id);
        client.setQueryData(key, (current) => {
          if (!current || current === before || (current.lastSeq ?? 0) < (detail.lastSeq ?? 0) || current.lastSeq === detail.lastSeq && current.updatedAt < detail.updatedAt)
            return detail;
          const seenSeq = Math.max(current.seenSeq ?? 0, detail.seenSeq ?? 0);
          return {
            ...current,
            seenSeq,
            read: seenSeq >= (current.lastSeq ?? 0) || current.read,
            needsYou: current.needsYou && current.needsYou.reason !== "confirm" && current.needsYou.seq <= seenSeq ? null : current.needsYou
          };
        });
      }
      return detail;
    } finally {
      if (this.pendingReceipts.get(id) === pending) {
        this.pendingReceipts.delete(id);
        const current = agentsQueryClient().getQueryData(chatKeys.conversation(id));
        if (active() && pending.seenSeq > ((current == null ? void 0 : current.seenSeq) ?? -1))
          (_a3 = pending.refresh) == null ? void 0 : _a3.call(pending);
      }
    }
  }
  async command(id, request, detail) {
    const active = this.lifetime(), version = (this.commandVersions.get(id) ?? 0) + 1;
    this.commandVersions.set(id, version);
    this.detailReads.delete(id);
    this.refreshes.delete(id);
    this.nextDetailVersion(id);
    this.invalidateHistoryReads(id);
    const recovery = this.recoveries.get(id);
    if ((recovery == null ? void 0 : recovery.phase) === "history")
      this.recoveries.set(id, { key: recovery.key, phase: "history" });
    else
      this.recoveries.delete(id);
    await agentsQueryClient().cancelQueries({
      queryKey: chatKeys.conversation(id),
      exact: true
    });
    if (!active())
      throw new CancelledError({ silent: true });
    const result = await request();
    if (active() && this.commandVersions.get(id) === version)
      this.remember(detail(result));
    return result;
  }
  publish() {
    this.revision++;
    for (const callback of this.listeners)
      callback();
  }
  activate() {
    this.disposed = false;
  }
  invalidate() {
    var _a3;
    (_a3 = this.invalidations) == null ? void 0 : _a3.stop();
    this.invalidations = void 0;
    if (this.disposed)
      return;
    this.disposed = true;
    this.generation++;
    for (const chat of this.chats.values())
      void chat.stop();
    for (const admission of this.admissions.values())
      admission.gate.reject(new CancelledError({ silent: true }));
    for (const request of this.resendRequests.values())
      request.gate.reject(new CancelledError({ silent: true }));
    this.resendRequests.clear();
    this.historyEpochs.clear();
    this.messageEpochs.clear();
    this.replacements.clear();
    this.reconciles.clear();
    this.streamFollowers.clear();
    this.detailReads.clear();
    this.refreshes.clear();
    for (const watch of this.watches.values())
      clearInterval(watch.timer);
    this.watches.clear();
    this.messageVersions.clear();
    this.revisionQueue.clear();
    this.deferredReads.clear();
    this.completionReads.clear();
    this.admissions.clear();
    this.loads.clear();
    this.messageReads.clear();
    this.catchups.clear();
    this.reconnects.clear();
    this.refreshAgain.clear();
    this.commandVersions.clear();
    this.receiptVersions.clear();
    this.pendingReceipts.clear();
    this.stopRequests.clear();
    this.approvalRequests.clear();
    this.recoveries.clear();
    this.submissions.invalidate();
    agentsQueryClient().removeQueries({ queryKey: agentsKeys.all });
  }
  dispose() {
    this.invalidate();
    this.submissions.dispose();
    this.chats.clear();
    this.finishes.clear();
    this.histories.clear();
    this.listeners.clear();
  }
};
var ControllerContext = (0, import_react6.createContext)(null);
function ChatClientProvider({ children }) {
  const host = useApiClient();
  const controller = (0, import_react6.useMemo)(() => new ChatController(new ChatApi(host)), [host]);
  const lifetimesRef = (0, import_react6.useRef)(/* @__PURE__ */ new Map());
  (0, import_react6.useLayoutEffect)(() => {
    controller.activate();
    const lifetimes = lifetimesRef.current;
    lifetimes.set(controller, (lifetimes.get(controller) ?? 0) + 1);
    return () => {
      controller.invalidate();
      lifetimes.set(controller, (lifetimes.get(controller) ?? 1) - 1);
      queueMicrotask(() => {
        if (lifetimes.get(controller) === 0) {
          controller.dispose();
          lifetimes.delete(controller);
        }
      });
    };
  }, [controller]);
  return (0, import_jsx_runtime2.jsx)(ControllerContext.Provider, { value: controller, children });
}
function useChatController() {
  const controller = (0, import_react6.useContext)(ControllerContext);
  if (!controller)
    throw new Error("ChatProvider is required.");
  return controller;
}
function useChatStream(id) {
  const controller = useChatController();
  const ready = useRealtimeReadiness([CONVERSATIONS_TOPIC]);
  useChat({ chat: controller.chat(id ?? "draft") });
  (0, import_react6.useSyncExternalStore)(controller.subscribe, controller.snapshot, controller.snapshot);
  (0, import_react6.useEffect)(() => {
    if (ready && id)
      return controller.followStream(id);
  }, [controller, id, ready]);
  return id ? controller.state(id) : void 0;
}

// node_modules/.pnpm/@nocobase+app-plugin-agents@2.0.0-beta.25_28eacf2725d08dec73a77edcc5f51bec/node_modules/@nocobase/app-plugin-agents/dist/client/chat/use-chat.js
var import_react7 = __toESM(require_react(), 1);
var CHAT_POLL_MS = 6e4;
function useChatApi() {
  const api = useApiClient();
  return (0, import_react7.useMemo)(() => new ChatApi(api), [api]);
}
function noPlaceholder() {
  return void 0;
}
function notRetriedOnClientErrors(count, error) {
  return !(error instanceof ApiClientError && error.status < 500) && count < 1;
}
function isChatPayload(payload) {
  if (!payload || typeof payload !== "object")
    return false;
  const kind = payload.kind;
  return kind === "conversation.messages" || kind === "conversation.historyReplaced" || kind === "conversation.changed" || kind === "conversation.messageUpdated";
}
function useChatAgents(enabled = true) {
  const api = useChatApi();
  const query = useQuery({
    queryKey: chatKeys.agents,
    queryFn: () => api.agents(),
    enabled,
    staleTime: 15e3,
    retry: notRetriedOnClientErrors
  }, agentsQueryClient());
  useQuotaExpiry(query.data ?? []);
  return query;
}
function useChatModels(enabled = true) {
  const api = useChatApi();
  const client = agentsQueryClient();
  const query = useQuery({
    queryKey: chatKeys.models,
    queryFn: ({ signal }) => api.models(signal),
    enabled,
    staleTime: 15e3,
    retry: false,
    refetchOnWindowFocus: "always"
  }, client);
  const { refetch } = query;
  (0, import_react7.useEffect)(() => {
    if (!enabled) {
      void client.cancelQueries({
        queryKey: chatKeys.models,
        exact: true,
        type: "inactive"
      });
      return;
    }
    void refetch({ cancelRefetch: false });
    const refresh = () => void refetch({ cancelRefetch: false });
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [client, enabled, refetch]);
  return query;
}
function useConversation(conversationId, options = {}) {
  const controller = useChatController();
  const ready = useRealtimeReadiness([CONVERSATIONS_TOPIC]);
  return useQuery({
    queryKey: chatKeys.conversation(conversationId ?? ""),
    queryFn: async () => {
      const current = controller.detailRequest(conversationId ?? "");
      if (!current())
        throw new CancelledError({ silent: true });
      const detail = await controller.readDetail(conversationId ?? "");
      if (!current())
        throw new CancelledError({ silent: true });
      controller.observeDetail(detail);
      return detail;
    },
    enabled: ready && conversationId !== null,
    ...options.passive ? { refetchOnMount: false, refetchOnWindowFocus: false } : {},
    placeholderData: noPlaceholder,
    retry: notRetriedOnClientErrors,
    refetchIntervalInBackground: false,
    refetchInterval: (query) => {
      var _a3, _b, _c;
      return !options.passive && (((_a3 = query.state.data) == null ? void 0 : _a3.run) || ((_c = (_b = query.state.data) == null ? void 0 : _b.execution) == null ? void 0 : _c.status) === "running") ? CHAT_POLL_MS : false;
    }
  }, agentsQueryClient());
}
function useConversationList(query, enabled = true) {
  const api = useChatApi();
  const ready = useRealtimeReadiness([CONVERSATIONS_TOPIC]);
  return useInfiniteQuery({
    queryKey: chatKeys.list(query),
    enabled: ready && enabled,
    queryFn: ({ pageParam }) => api.conversations({
      ...query,
      ...pageParam ? { pageToken: pageParam } : {}
    }),
    initialPageParam: null,
    getNextPageParam: (last) => last.nextCursor ?? void 0,
    placeholderData: keepPreviousData
  }, agentsQueryClient());
}
function useChatRealtime(enabled) {
  const queryClient = agentsQueryClient();
  const controller = useChatController();
  useRealtimeTopic(enabled ? RUNNERS_TOPIC : null, () => {
    controller.invalidateQuery(chatKeys.agents);
  }, true);
  useRealtimeTopic(enabled ? CONVERSATIONS_TOPIC : null, (payload) => {
    var _a3;
    if (payload === void 0) {
      for (const query of queryClient.getQueryCache().findAll({ queryKey: chatKeys.all })) {
        const key = query.queryKey;
        if (key[2] === "conversation" && key.length === 4 && controller.isWatching(String(key[3])))
          continue;
        controller.invalidateQuery(key, true);
      }
      controller.reconnect();
      return;
    }
    if (!isChatPayload(payload))
      return;
    const receipt = payload.kind === "conversation.changed" && typeof payload.seenSeq === "number" && Number.isSafeInteger(payload.seenSeq) && payload.seenSeq >= 0;
    if (receipt)
      controller.observeReceipt(payload.conversationId, payload.seenSeq);
    const watched = controller.isWatching(payload.conversationId);
    const ownsSnapshot = watched && ((_a3 = queryClient.getQueryCache().find({
      queryKey: chatKeys.conversation(payload.conversationId),
      exact: true
    })) == null ? void 0 : _a3.isActive());
    if (!receipt && !(watched && payload.kind === "conversation.messageUpdated") && !(ownsSnapshot && payload.kind === "conversation.changed"))
      controller.invalidateLists();
    if (controller.isWatching(payload.conversationId)) {
      if (payload.kind === "conversation.messages")
        void controller.messagesChanged(payload.conversationId, payload.lastSeq).catch(() => {
        });
      else if (payload.kind === "conversation.messageUpdated")
        controller.messageUpdated(payload.conversationId, payload.messageId, payload.revision);
      else if (payload.kind === "conversation.historyReplaced")
        controller.historyReplaced(payload);
    }
    if (payload.kind === "conversation.changed") {
      const key = chatKeys.conversation(payload.conversationId);
      const seenSeq = payload.seenSeq;
      if (typeof seenSeq === "number" && Number.isSafeInteger(seenSeq) && seenSeq >= 0) {
        const current = queryClient.getQueryData(key);
        if (((current == null ? void 0 : current.seenSeq) ?? -1) >= seenSeq)
          return;
        const refresh = () => controller.invalidateQuery(key, true);
        if (!controller.deferReadReceipt(payload.conversationId, seenSeq, refresh))
          refresh();
      } else {
        controller.invalidateQuery(key);
      }
    }
  }, true);
}
function useConversationMessages(conversationId) {
  const controller = useChatController();
  const ready = useRealtimeReadiness([CONVERSATIONS_TOPIC]);
  useChatStream(ready ? conversationId : null);
  (0, import_react7.useSyncExternalStore)(controller.subscribe, controller.snapshot, controller.snapshot);
  const [draft, draftDispatch] = (0, import_react7.useReducer)(messagesReducer, EMPTY_MESSAGES);
  (0, import_react7.useEffect)(() => {
    if (ready && conversationId)
      void controller.refresh(conversationId, false).catch(() => {
      });
  }, [controller, conversationId, ready]);
  const fetchNewer = (0, import_react7.useCallback)(() => {
    if (conversationId)
      void controller.refresh(conversationId).catch(() => {
      });
  }, [controller, conversationId]);
  (0, import_react7.useEffect)(() => ready && conversationId ? controller.watch(conversationId) : void 0, [controller, conversationId, ready]);
  const loaded = conversationId ? controller.history(conversationId) : { state: draft, loadingOlder: false, error: void 0 };
  const records = controller.submissions.snapshot().filter((record2) => record2.conversationId === conversationId && !record2.message && !["rejected", "confirmed"].includes(record2.status));
  const pending = conversationId ? records.map((record2) => ({
    clientId: record2.clientId,
    content: record2.content,
    context: record2.context,
    attachments: record2.attachments,
    createdAt: record2.createdAt,
    status: record2.status === "notSubmitted" ? "failed" : record2.status === "unknown" || record2.status === "creationUnknown" ? "unknown" : "sending"
  })) : loaded.state.pending;
  return {
    ...loaded.state,
    pending,
    // The SDK owns optimistic user messages; recovery controls replace their presentation until admission is reconciled.
    items: loaded.state.items.filter((message) => !records.some((record2) => {
      var _a3;
      return message.id === record2.clientId && ((_a3 = message.metadata) == null ? void 0 : _a3.seq) === void 0;
    })),
    loadingOlder: loaded.loadingOlder,
    error: loaded.error,
    fetchNewer,
    loadOlder: () => {
      if (conversationId)
        void controller.loadHistory(conversationId, true);
    },
    dispatch: (action) => {
      if (action.type === "discard")
        controller.submissions.editRejected(action.clientId);
      if (conversationId)
        controller.dispatch(conversationId, action);
      else
        draftDispatch(action);
    }
  };
}
function useResendMessage(conversationId) {
  const controller = useChatController();
  (0, import_react7.useSyncExternalStore)(controller.subscribe, controller.snapshot, controller.snapshot);
  return {
    isPending: Boolean(conversationId && controller.isResending(conversationId)),
    resend: (options) => {
      if (!conversationId)
        return Promise.resolve({
          outcome: "rejected",
          error: new Error("A conversation is required.")
        });
      return controller.resend(conversationId, options);
    }
  };
}
function useSendMessage({ conversationId, agentId, source, selectedModel, webSearch, thinking, editorRevision = 0, dispatch, onCreated }) {
  const controller = useChatController();
  const editorKey = `registry:${source}:${conversationId ?? "new"}:${editorRevision}`;
  const editorRef = (0, import_react7.useRef)(editorKey);
  const observersRef = (0, import_react7.useRef)(/* @__PURE__ */ new Set());
  (0, import_react7.useLayoutEffect)(() => {
    editorRef.current = editorKey;
    const observers = observersRef.current;
    return () => {
      for (const cleanup of observers)
        cleanup();
      observers.clear();
    };
  }, [controller, editorKey]);
  return (0, import_react7.useCallback)((input) => {
    if (input.clientId) {
      if (!controller.submissions.editRejected(input.clientId))
        return false;
      dispatch({ type: "discard", clientId: input.clientId });
    }
    const submission = { clientId: void 0 };
    const active = controller.lifetime();
    const visible = () => active() && editorRef.current === editorKey && observersRef.current.has(cleanup);
    const cleanup = () => {
      off();
      stop();
      observersRef.current.delete(cleanup);
    };
    const off = controller.submissions.onUpdated((detail, record3, created) => {
      if (record3.clientId !== submission.clientId || !visible())
        return;
      if (created)
        onCreated(detail);
    });
    const stop = controller.submissions.subscribe(() => {
      const record3 = controller.submissions.snapshot().find((record4) => record4.clientId === submission.clientId);
      if (!record3 || !visible())
        return;
      if (record3.status === "confirmed") {
        if (record3.message)
          dispatch({ type: "confirmed", message: record3.message });
        cleanup();
      } else if (["unknown", "creationUnknown", "notSubmitted", "rejected"].includes(record3.status)) {
        dispatch({
          type: record3.status === "notSubmitted" ? "failed" : "unknown",
          clientId: record3.clientId
        });
        cleanup();
      }
    });
    observersRef.current.add(cleanup);
    const submitted = controller.submissions.submit({
      content: input.content,
      context: input.context,
      attachments: input.attachments ?? [],
      conversationId,
      editorKey,
      create: {
        ...agentId ? { agentId } : {},
        source,
        ...!conversationId && agentId === "online" && selectedModel ? {
          selectedModel,
          ...webSearch === void 0 && thinking === void 0 ? {} : {
            config: {
              ...webSearch === void 0 ? {} : { webSearch },
              ...thinking === void 0 ? {} : { thinking }
            }
          }
        } : {}
      }
    });
    if (!submitted) {
      cleanup();
      return false;
    }
    const record2 = controller.submissions.snapshot().at(-1);
    submission.clientId = record2.clientId;
    dispatch({
      type: "sending",
      message: {
        clientId: record2.clientId,
        content: record2.content,
        context: record2.context,
        attachments: record2.attachments,
        createdAt: record2.createdAt,
        status: "sending"
      }
    });
    return true;
  }, [
    controller,
    conversationId,
    agentId,
    source,
    selectedModel,
    webSearch,
    thinking,
    editorKey,
    dispatch,
    onCreated
  ]);
}
function useChatAttachments() {
  const api = useChatApi();
  return (0, import_react7.useMemo)(() => ({
    upload: (file, signal) => api.uploadAttachment(file, signal),
    discard: (attachment) => {
      api.discardAttachment(attachment.id).catch(() => void 0);
    }
  }), [api]);
}
function useConversationActions() {
  const api = useChatApi();
  const queryClient = agentsQueryClient();
  const toaster = useToaster();
  const { t } = useTranslation(ACCESS_NAMESPACE);
  const controller = useChatController();
  const scope = () => ({ active: controller.lifetime() });
  const failed = (error, _input, lifetime) => {
    if (!(lifetime == null ? void 0 : lifetime.active()))
      return;
    void toaster.show({
      type: "error",
      ...errorToastOptions(error),
      title: errorText(t, error, t("common.requestFailed"))
    });
  };
  const rename = useMutation({
    mutationFn: (input) => controller.command(input.id, () => api.updateConversation(input.id, { title: input.title }), (detail) => detail),
    onMutate: scope,
    onSuccess: (_detail, _input, lifetime) => {
      if (!lifetime.active())
        return;
      toaster.show({ type: "success", title: t("chat.renamed") });
    },
    onError: failed
  }, queryClient);
  const archive = useMutation({
    mutationFn: (input) => controller.command(input.id, () => api.updateConversation(input.id, { archived: input.archived }), (detail) => detail),
    onMutate: scope,
    onSuccess: (detail, input, lifetime) => {
      if (!lifetime.active())
        return;
      controller.invalidateQuery(chatKeys.lists);
      if (!input.archived) {
        toaster.show({ type: "success", title: t("chat.unarchived") });
        return;
      }
      const toastId = toaster.show({
        type: "success",
        title: t("chat.archivedNamed", {
          title: detail.title || t("chat.untitled")
        }),
        action: {
          label: t("chat.undo"),
          onClick: () => {
            if (!lifetime.active())
              return;
            toaster.close(toastId);
            archive.mutate({ id: input.id, archived: false });
          }
        }
      });
    },
    onError: failed
  }, queryClient);
  const stop = useMutation({
    mutationFn: (id) => controller.stop(id),
    onMutate: scope,
    onError: failed
  }, queryClient);
  const remove = useMutation({
    mutationFn: (id) => api.deleteConversation(id),
    onMutate: scope,
    onSuccess: (_result, id) => {
      queryClient.removeQueries({ queryKey: chatKeys.conversation(id) });
      void queryClient.invalidateQueries({ queryKey: chatKeys.lists });
    },
    onError: failed
  }, queryClient);
  const markRead = (0, import_react7.useCallback)((id) => {
    void controller.markRead(id).catch(() => void 0);
  }, [controller]);
  return { rename, archive, stop, remove, markRead };
}

export {
  PAGE_UI_CONTEXT_LIMITS,
  clonePageUIContext,
  pageUIContextSchema,
  isToolUIPart,
  getToolName,
  coalescedInvalidation,
  chatIsRunning,
  chatFeedback,
  chatNearBottom,
  chatKeys,
  chatMessageSegments,
  liveStepsView,
  newConversationAgent,
  timelineOrder,
  stepLineText,
  noticeText,
  thinkingLevelText,
  ChatClientProvider,
  useChatController,
  useChatStream,
  useChatApi,
  useChatAgents,
  useChatModels,
  useConversation,
  useConversationList,
  useChatRealtime,
  useConversationMessages,
  useResendMessage,
  useSendMessage,
  useChatAttachments,
  useConversationActions
};
//# sourceMappingURL=chunk-AR7TKKFO.js.map
