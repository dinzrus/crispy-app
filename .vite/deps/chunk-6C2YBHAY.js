import {
  BrowserRouter,
  LocationContext,
  NavigationContext,
  RouteContext,
  createPath,
  parsePath,
  useHref,
  useLocation,
  useNavigate
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  ServiceContainer,
  ServiceProvider,
  ServiceProviderRegistry,
  createServiceToken
} from "./chunk-2TJ5XQQR.js";
import {
  resolveAppUrl
} from "./chunk-5PPJBEGS.js";
import {
  applyDocumentLocale
} from "./chunk-JDB2SGBJ.js";
import {
  ClientApplicationContext,
  PERSONAL_SETTINGS_ROUTE_PATH
} from "./chunk-MN5O5DO6.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __privateAdd,
  __privateGet,
  __privateMethod,
  __privateSet,
  __privateWrapper,
  __publicField,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/avatar-initials.js
function getAvatarInitials(name, options = {}) {
  if (options.cjk !== false && /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(name)) {
    return Array.from(name.replace(/\s/gu, "")).slice(-2).join("");
  }
  return options.fallback ?? (name.trim().split(/\s+/u).filter(Boolean).slice(0, 2).map((word) => {
    var _a13;
    return ((_a13 = word[0]) == null ? void 0 : _a13.toUpperCase()) ?? "";
  }).join("") || "?");
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/realtime-readiness.js
function watchReadiness(realtime, topics, options = {}) {
  var _a13;
  const names = [...new Set(topics)];
  const acknowledged = /* @__PURE__ */ new Set();
  let prepared = false;
  let synchronized = false;
  let fallback = false;
  let closed = false;
  let resolve = () => {
  };
  let gate = new Promise((done) => {
    resolve = done;
  });
  let timer;
  const open = (offline, refused = false) => {
    var _a14, _b;
    if (closed || synchronized || offline && fallback)
      return;
    clearTimeout(timer);
    const recovery = prepared && (!offline || refused);
    fallback = offline;
    synchronized = !offline;
    if (recovery)
      (_a14 = options.onRecovery) == null ? void 0 : _a14.call(options);
    resolve();
    if (!prepared) {
      prepared = true;
      (_b = options.onOpen) == null ? void 0 : _b.call(options);
    }
  };
  const arm = (ms) => {
    clearTimeout(timer);
    timer = setTimeout(() => open(true), ms);
  };
  const pending = (topic) => {
    var _a14;
    acknowledged.delete(topic);
    if (!synchronized && !fallback)
      return;
    synchronized = false;
    fallback = false;
    gate = new Promise((done) => {
      resolve = done;
    });
    (_a14 = options.onPending) == null ? void 0 : _a14.call(options);
    arm(1e3);
  };
  const stopState = (_a13 = realtime.onStateChange) == null ? void 0 : _a13.call(realtime, (state) => {
    if (synchronized || closed)
      return;
    arm(state === "connecting" ? 1e4 : 1e3);
  });
  arm(realtime.state === "connecting" ? 1e4 : 1e3);
  const subscriptions = names.map((topic) => realtime.watch(topic, {
    onReady: () => {
      acknowledged.add(topic);
      if (acknowledged.size === names.length)
        open(false);
    },
    onStateChange: (state) => {
      if (state !== "subscribed")
        pending(topic);
    },
    onError: () => open(true, true),
    onEvent: (event) => {
      var _a14;
      return (_a14 = options.onEvent) == null ? void 0 : _a14.call(options, topic, event);
    }
  }));
  if (!names.length)
    open(false);
  return {
    wait: () => gate,
    close: () => {
      closed = true;
      clearTimeout(timer);
      resolve();
      stopState == null ? void 0 : stopState();
      subscriptions.forEach((item) => item.close());
    }
  };
}

// node_modules/.pnpm/@nocobase+api-client@1.0.0-beta.7_@nocobase+repository-input@0.1.0-beta.3/node_modules/@nocobase/api-client/dist/errors.js
var ApiClientError = class extends Error {
  constructor(message, options) {
    super(message);
    this.name = "ApiClientError";
    this.status = options.status;
    this.payload = options.payload;
    this.requestId = options.requestId;
    this.retryAfter = options.retryAfter;
    this.reason = options.reason;
    this.domain = options.domain;
    this.method = options.method;
    this.url = options.url;
  }
};

// node_modules/.pnpm/@nocobase+repository-input@0.1.0-beta.3/node_modules/@nocobase/repository-input/dist/errors.js
var repositoryErrorStatuses = Object.freeze({
  // The request names something that does not exist or cannot be used that way.
  FIELD_NOT_FOUND: "INVALID_ARGUMENT",
  FIELD_CAPABILITY_NOT_SUPPORTED: "INVALID_ARGUMENT",
  FIELD_NOT_WRITABLE: "INVALID_ARGUMENT",
  RELATION_NOT_FOUND: "INVALID_ARGUMENT",
  READ_ONLY_COLLECTION: "INVALID_ARGUMENT",
  INVALID_AST: "INVALID_ARGUMENT",
  INVALID_CONTEXT: "INVALID_ARGUMENT",
  INVALID_FILTER: "INVALID_ARGUMENT",
  INVALID_PAGINATION: "INVALID_ARGUMENT",
  INVALID_SELECT: "INVALID_ARGUMENT",
  INVALID_SORT: "INVALID_ARGUMENT",
  INVALID_AGGREGATE: "INVALID_ARGUMENT",
  INVALID_GROUP_BY: "INVALID_ARGUMENT",
  INVALID_DISTINCT: "INVALID_ARGUMENT",
  INVALID_STREAM: "INVALID_ARGUMENT",
  INVALID_MUTATION: "INVALID_ARGUMENT",
  INVALID_UNIQUE_SELECTOR: "INVALID_ARGUMENT",
  VARIABLE_NOT_FOUND: "INVALID_ARGUMENT",
  MUTATION_LIMIT_EXCEEDED: "INVALID_ARGUMENT",
  RELATION_ACTION_NOT_ALLOWED: "INVALID_ARGUMENT",
  // A target the request body refers to is missing, or outside the relation's scope, which reads the same so that
  // forbidden and absent stay indistinguishable. The body named it, so this is a bad request rather than a 404.
  RELATION_TARGET_NOT_FOUND: "INVALID_ARGUMENT",
  // The record the operation addresses does not exist, or is outside the caller's scope.
  RECORD_NOT_FOUND: "NOT_FOUND",
  // SCOPE_VIOLATION is PERMISSION_DENIED rather than NOT_FOUND because the caller can see the record; it was their own
  // values that pushed it out of scope. Saying so leaks nothing about anyone else's data, and the request cannot be
  // repaired without being told. A scope that simply does not match is a different thing: it is RECORD_NOT_FOUND or an
  // empty result, so that forbidden and absent stay indistinguishable.
  READ_FORBIDDEN: "PERMISSION_DENIED",
  FIELD_READ_FORBIDDEN: "PERMISSION_DENIED",
  RELATION_READ_FORBIDDEN: "PERMISSION_DENIED",
  WRITE_FORBIDDEN: "PERMISSION_DENIED",
  FIELD_WRITE_FORBIDDEN: "PERMISSION_DENIED",
  RELATION_WRITE_FORBIDDEN: "PERMISSION_DENIED",
  SCOPE_VIOLATION: "PERMISSION_DENIED",
  // The data changed or matched differently from what the request assumed.
  VERSION_CONFLICT: "ABORTED",
  MULTIPLE_RECORDS_MATCHED: "ABORTED",
  MULTIPLE_RELATION_TARGETS_MATCHED: "ABORTED",
  RELATION_UPSERT_TARGET_OUTSIDE_SCOPE: "ABORTED",
  RECORD_OUTSIDE_SCOPE: "ABORTED",
  RELATION_REASSIGNMENT_REQUIRED: "ABORTED",
  // Policies, write policies and Collections are server-owned, so one that is missing or cannot be built is a
  // misconfiguration rather than something the caller got wrong. The rest are server-side defects.
  COLLECTION_NOT_FOUND: "INTERNAL",
  INVALID_WRITE_POLICY: "INTERNAL",
  INVALID_POLICY: "INTERNAL",
  POLICY_REQUIRED: "INTERNAL",
  INVALID_STORED_VALUE: "INTERNAL",
  QUERY_ALREADY_CONSUMED: "INTERNAL",
  QUERY_TRANSACTION_COMPLETED: "INTERNAL",
  REPOSITORY_EVENT_RECURSION: "INTERNAL"
});
var RepositoryError = class extends Error {
  constructor(code, message, options = {}) {
    super(message, { cause: options.cause });
    this.code = code;
    this.name = "RepositoryError";
    this.status = repositoryErrorStatuses[code];
    this.retryable = options.retryable ?? false;
    this.path = options.path;
    this.collection = options.collection;
    this.field = options.field;
    this.relation = options.relation;
    this.details = options.details;
  }
};

// node_modules/.pnpm/@nocobase+repository-input@0.1.0-beta.3/node_modules/@nocobase/repository-input/dist/filter-builder.js
var DefaultFilterBuilder = class {
  and(items) {
    return { kind: "group", logic: "and", items };
  }
  or(items) {
    return { kind: "group", logic: "or", items };
  }
  variable(path) {
    return { kind: "variable", path };
  }
  string(path) {
    return new StringOperators(normalizePath(path), "string");
  }
  text(path) {
    return new StringOperators(normalizePath(path), "text");
  }
  number(path) {
    return new NumberOperators(normalizePath(path), "number");
  }
  date(path) {
    return new DateOperators(normalizePath(path), "date");
  }
  time(path) {
    return new TimeOperators(normalizePath(path), "time");
  }
  boolean(path) {
    return new BooleanOperators(normalizePath(path), "boolean");
  }
  json(path) {
    return new JsonOperators(normalizePath(path));
  }
  relation(path) {
    return new RelationOperators(normalizePath(path));
  }
};
var JsonOperators = class _JsonOperators {
  constructor(fieldPath, jsonPath) {
    this.fieldPath = fieldPath;
    this.jsonPath = jsonPath;
  }
  path(path) {
    return new _JsonOperators(this.fieldPath, [
      ...this.jsonPath ?? [],
      ...path
    ]);
  }
  eq(value) {
    return this.node("$jsonEq", value);
  }
  ne(value) {
    return this.node("$jsonNe", value);
  }
  has(value) {
    return this.node("$jsonHas", value);
  }
  hasSome(value) {
    return this.node("$jsonHasSome", value);
  }
  hasEvery(value) {
    return this.node("$jsonHasEvery", value);
  }
  isEmpty() {
    return this.node("$jsonEmpty");
  }
  isNotEmpty() {
    return this.node("$jsonNotEmpty");
  }
  isDbNull() {
    return this.node("$jsonDbNull");
  }
  isJsonNull() {
    return this.node("$jsonNull");
  }
  isAnyNull() {
    return this.node("$jsonAnyNull");
  }
  node(operator, value) {
    const node = condition(this.fieldPath, "json", operator, value);
    if (this.jsonPath !== void 0)
      Object.assign(node, { jsonPath: this.jsonPath });
    return node;
  }
};
var BaseOperators = class {
  constructor(path, group) {
    this.path = path;
    this.group = group;
  }
  empty() {
    return condition(this.path, this.group, "$empty");
  }
  notEmpty() {
    return condition(this.path, this.group, "$notEmpty");
  }
};
var StringOperators = class extends BaseOperators {
  includes(value, options) {
    return this.build("$includes", value, options);
  }
  notIncludes(value, options) {
    return this.build("$notIncludes", value, options);
  }
  eq(value, options) {
    return this.build("$eq", value, options);
  }
  ne(value, options) {
    return this.build("$ne", value, options);
  }
  startsWith(value, options) {
    return this.build("$startsWith", value, options);
  }
  endsWith(value, options) {
    return this.build("$endsWith", value, options);
  }
  build(operator, value, options) {
    const node = condition(this.path, this.group, operator, value);
    if ((options == null ? void 0 : options.mode) !== void 0)
      Object.assign(node, { mode: options.mode });
    return node;
  }
};
var NumberOperators = class extends BaseOperators {
  eq(value) {
    return condition(this.path, this.group, "$eq", value);
  }
  ne(value) {
    return condition(this.path, this.group, "$ne", value);
  }
  gt(value) {
    return condition(this.path, this.group, "$gt", value);
  }
  gte(value) {
    return condition(this.path, this.group, "$gte", value);
  }
  lt(value) {
    return condition(this.path, this.group, "$lt", value);
  }
  lte(value) {
    return condition(this.path, this.group, "$lte", value);
  }
};
var DateOperators = class extends BaseOperators {
  on(value) {
    return dateCondition(this.path, this.group, "$dateOn", value);
  }
  notOn(value) {
    return dateCondition(this.path, this.group, "$dateNotOn", value);
  }
  before(value) {
    return dateCondition(this.path, this.group, "$dateBefore", value);
  }
  after(value) {
    return dateCondition(this.path, this.group, "$dateAfter", value);
  }
  notBefore(value) {
    return dateCondition(this.path, this.group, "$dateNotBefore", value);
  }
  notAfter(value) {
    return dateCondition(this.path, this.group, "$dateNotAfter", value);
  }
  between(value) {
    return condition(this.path, this.group, "$dateBetween", value.map(normalizeDateOperand));
  }
};
var TimeOperators = class extends BaseOperators {
  eq(value) {
    return condition(this.path, this.group, "$eq", value);
  }
  ne(value) {
    return condition(this.path, this.group, "$ne", value);
  }
};
var BooleanOperators = class extends BaseOperators {
  isTrue() {
    return condition(this.path, this.group, "$isTruly");
  }
  isFalse() {
    return condition(this.path, this.group, "$isFalsy");
  }
};
var RelationOperators = class {
  constructor(path) {
    this.path = path;
  }
  some(callback) {
    return relationCondition(this.path, "some", callback);
  }
  none(callback) {
    return relationCondition(this.path, "none", callback);
  }
  exists() {
    return { kind: "relation", path: this.path, quantifier: "exists" };
  }
  notExists() {
    return { kind: "relation", path: this.path, quantifier: "notExists" };
  }
  empty() {
    return { kind: "relation", path: this.path, quantifier: "empty" };
  }
  notEmpty() {
    return { kind: "relation", path: this.path, quantifier: "notEmpty" };
  }
};
function condition(path, group, operator, value) {
  const node = value === void 0 ? { kind: "condition", path, operator } : { kind: "condition", path, operator, value };
  Object.defineProperty(node, FILTER_FIELD_GROUP, { value: group });
  return node;
}
function dateCondition(path, group, operator, value) {
  return condition(path, group, operator, normalizeDateOperand(value));
}
function normalizeDateOperand(value) {
  if (value instanceof Date && !Number.isFinite(value.getTime()))
    throw new RepositoryError("INVALID_FILTER", "Date operands must be valid Date instances.");
  return value instanceof Date ? value.toISOString() : value;
}
function relationCondition(path, quantifier, callback) {
  const node = callback(new DefaultFilterBuilder());
  if (typeof node !== "object" || node === null || Array.isArray(node)) {
    throw new RepositoryError("INVALID_FILTER", "Relation Filter callbacks must return a Filter node.", { path: [...path, "filter"] });
  }
  const filter = node.kind === "group" ? node : { kind: "group", logic: "and", items: [node] };
  return { kind: "relation", path, quantifier, filter };
}
function normalizePath(path) {
  return typeof path === "string" ? path.split(".") : [...path];
}
var FILTER_FIELD_GROUP = Symbol("repositoryFilterFieldGroup");

// node_modules/.pnpm/@nocobase+repository-input@0.1.0-beta.3/node_modules/@nocobase/repository-input/dist/select-builder.js
var DefaultSelectBuilder = class {
  constructor() {
    this.selectedFields = [];
    this.fieldsSpecified = false;
    this.includedRelations = [];
  }
  fields(...fields) {
    this.fieldsSpecified = true;
    this.selectedFields.push(...fields);
    return this;
  }
  include(relation, callback) {
    return this.addInclude(relation, callback);
  }
  addInclude(relation, callback) {
    const builder = new DefaultRelationSelectBuilder();
    const state = relationSelectionState(callback ? callback(builder) : builder);
    this.includedRelations.push({
      ...state,
      kind: "include",
      relation,
      select: {
        kind: "selection",
        fields: state.fields,
        includes: state.includes
      },
      filter: state.filter,
      sort: state.sort,
      limit: state.limit,
      cursor: state.cursor,
      direction: state.direction
    });
    return this;
  }
  toState() {
    return {
      kind: "selection",
      fields: this.fieldsSpecified ? [...this.selectedFields] : void 0,
      includes: [...this.includedRelations]
    };
  }
};
var DefaultRelationSelectBuilder = class extends DefaultSelectBuilder {
  clone() {
    const copy = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    copy.selectedFields = [...this.selectedFields];
    copy.includedRelations = [...this.includedRelations];
    return copy;
  }
  fields(...fields) {
    const copy = this.clone();
    copy.fieldsSpecified = true;
    copy.selectedFields.push(...fields);
    return copy;
  }
  include(relation, callback) {
    const copy = this.clone();
    copy.addInclude(relation, callback);
    return copy;
  }
  distinct(fields) {
    const copy = this.clone();
    copy.relationDistinct = [...fields];
    return copy;
  }
  count(field) {
    return new DefaultRelationSelectionExpression(this.toState(), {
      kind: "count",
      field
    });
  }
  sum(field) {
    return new DefaultRelationSelectionExpression(this.toState(), {
      kind: "sum",
      field
    });
  }
  avg(field) {
    return new DefaultRelationSelectionExpression(this.toState(), {
      kind: "avg",
      field
    });
  }
  min(field) {
    return new DefaultRelationSelectionExpression(this.toState(), {
      kind: "min",
      field
    });
  }
  max(field) {
    return new DefaultRelationSelectionExpression(this.toState(), {
      kind: "max",
      field
    });
  }
  combine(branches) {
    return new DefaultRelationSelectionExpression(this.toState(), {
      kind: "combine",
      branches: Object.fromEntries(Object.entries(branches).map(([key, branch]) => {
        const state = relationSelectionState(branch);
        return [
          key,
          {
            ...state,
            select: {
              kind: "selection",
              fields: state.fields,
              includes: state.includes
            }
          }
        ];
      }))
    });
  }
  direction(direction) {
    const copy = this.clone();
    copy.relationDirection = direction;
    return copy;
  }
  filter(filter) {
    const copy = this.clone();
    copy.relationFilter = filter;
    return copy;
  }
  sort(sort) {
    const copy = this.clone();
    copy.relationSort = sort;
    return copy;
  }
  limit(limit) {
    const copy = this.clone();
    copy.relationLimit = limit;
    return copy;
  }
  cursor(cursor) {
    const copy = this.clone();
    copy.relationCursor = cursor;
    return copy;
  }
  toState() {
    return {
      ...super.toState(),
      filter: this.relationFilter,
      sort: this.relationSort,
      limit: this.relationLimit,
      cursor: this.relationCursor,
      direction: this.relationDirection,
      distinct: this.relationDistinct
    };
  }
};
var DefaultRelationSelectionExpression = class {
  constructor(state, result) {
    this.state = state;
    this.result = result;
    this.kind = "relationSelectionExpression";
  }
  toState() {
    return { ...this.state, result: this.result };
  }
};
function relationSelectionState(value) {
  if (value instanceof DefaultRelationSelectBuilder || value instanceof DefaultRelationSelectionExpression)
    return value.toState();
  throw new TypeError("Relation selection callbacks must return a relation builder or expression.");
}

// node_modules/.pnpm/@nocobase+repository-input@0.1.0-beta.3/node_modules/@nocobase/repository-input/dist/sort-builder.js
var DefaultSortBuilder = class {
  field(path) {
    return new DefaultSortFieldBuilder(normalizePath2(path));
  }
  relation(path) {
    return new DefaultSortRelationBuilder(normalizePath2(path));
  }
};
var DefaultSortFieldBuilder = class {
  constructor(path) {
    this.path = path;
  }
  asc() {
    return new DefaultSortExpression({
      kind: "field",
      path: this.path,
      direction: "asc"
    });
  }
  desc() {
    return new DefaultSortExpression({
      kind: "field",
      path: this.path,
      direction: "desc"
    });
  }
};
var DefaultSortRelationBuilder = class {
  constructor(relation) {
    this.relation = relation;
  }
  count() {
    return new DefaultSortAggregateBuilder(this.relation, "count");
  }
  sum(field) {
    return new DefaultSortAggregateBuilder(this.relation, "sum", field);
  }
  avg(field) {
    return new DefaultSortAggregateBuilder(this.relation, "avg", field);
  }
  min(field) {
    return new DefaultSortAggregateBuilder(this.relation, "min", field);
  }
  max(field) {
    return new DefaultSortAggregateBuilder(this.relation, "max", field);
  }
};
var DefaultSortAggregateBuilder = class {
  constructor(relation, aggregate, field) {
    this.relation = relation;
    this.aggregate = aggregate;
    this.field = field;
  }
  asc() {
    return new DefaultSortExpression(this.node("asc"));
  }
  desc() {
    return new DefaultSortExpression(this.node("desc"));
  }
  node(direction) {
    return this.aggregate === "count" ? {
      kind: "aggregate",
      relation: this.relation,
      aggregate: "count",
      direction
    } : {
      kind: "aggregate",
      relation: this.relation,
      aggregate: this.aggregate,
      field: requiredAggregateField(this.field),
      direction
    };
  }
};
var DefaultSortExpression = class _DefaultSortExpression {
  constructor(node) {
    this.node = node;
    this.kind = "sortExpression";
  }
  nullsFirst() {
    return new _DefaultSortExpression(withNulls(this.node, "first"));
  }
  nullsLast() {
    return new _DefaultSortExpression(withNulls(this.node, "last"));
  }
  toNode() {
    return this.node;
  }
};
function sortExpressionToNode(expression) {
  if (!(expression instanceof DefaultSortExpression)) {
    throw new TypeError("Sort callbacks must return Sort Builder expressions.");
  }
  return expression.toNode();
}
function withNulls(node, nulls) {
  return { ...node, nulls };
}
function normalizePath2(path) {
  return typeof path === "string" ? path.split(".") : [...path];
}
function requiredAggregateField(field) {
  if (field === void 0) {
    throw new TypeError("Value aggregate sorts require a Field.");
  }
  return field;
}

// node_modules/.pnpm/@nocobase+repository-input@0.1.0-beta.3/node_modules/@nocobase/repository-input/dist/aggregate-builder.js
var DefaultAggregateBuilder = class {
  count(field) {
    return new DefaultAggregateExpression("count", field);
  }
  sum(field) {
    return new DefaultAggregateExpression("sum", field);
  }
  avg(field) {
    return new DefaultAggregateExpression("avg", field);
  }
  min(field) {
    return new DefaultAggregateExpression("min", field);
  }
  max(field) {
    return new DefaultAggregateExpression("max", field);
  }
};
var DefaultAggregateExpression = class {
  constructor(aggregate, field) {
    this.aggregate = aggregate;
    this.field = field;
    this.kind = "aggregateExpression";
  }
  toNode(alias) {
    return this.aggregate === "count" ? { kind: "count", alias, field: this.field } : {
      kind: this.aggregate,
      alias,
      field: requiredAggregateField2(this.field)
    };
  }
};
function requiredAggregateField2(field) {
  if (field === void 0) {
    throw new TypeError("Value aggregates require a Field.");
  }
  return field;
}
function aggregateExpressionToNode(alias, expression) {
  if (!(expression instanceof DefaultAggregateExpression)) {
    throw new TypeError("Aggregate callbacks must return Aggregate Builder expressions.");
  }
  return expression.toNode(alias);
}

// node_modules/.pnpm/@nocobase+repository-input@0.1.0-beta.3/node_modules/@nocobase/repository-input/dist/json.js
function inputError(path, message) {
  throw new TypeError(`${path.length ? path.join(".") : "input"}: ${message}`);
}
function isRecord(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}
function snapshotJson(value) {
  const ancestors = /* @__PURE__ */ new Set();
  const copy = (input, path) => {
    if (input === void 0 || input === null || typeof input === "string" || typeof input === "boolean")
      return input;
    if (typeof input === "number") {
      if (!Number.isFinite(input))
        inputError(path, "Expected a finite number.");
      return input;
    }
    if (typeof input === "bigint")
      return input.toString();
    if (input instanceof Date) {
      if (!Number.isFinite(input.getTime()))
        inputError(path, "Expected a valid Date.");
      return input.toISOString();
    }
    if (typeof input !== "object")
      inputError(path, "Expected JSON data; callbacks must return synchronous builder results.");
    if (ancestors.has(input))
      inputError(path, "Circular Repository input.");
    ancestors.add(input);
    try {
      if (Array.isArray(input))
        return Array.from(input, (item, i) => copy(item, [...path, i]) ?? null);
      if (!isRecord(input))
        inputError(path, "Expected a plain JSON object.");
      return Object.fromEntries(Object.entries(input).filter(([, item]) => item !== void 0).map(([key, item]) => [key, copy(item, [...path, key])]));
    } finally {
      ancestors.delete(input);
    }
  };
  return copy(value, []);
}

// node_modules/.pnpm/@nocobase+repository-input@0.1.0-beta.3/node_modules/@nocobase/repository-input/dist/build-query.js
function buildFilter(input) {
  let ast;
  if (typeof input === "function") {
    const node = input(new DefaultFilterBuilder());
    if (!isRecord(node) || !["condition", "group", "relation"].includes(node.kind))
      inputError(["filter"], "Callbacks must return a Filter node.");
    ast = {
      kind: "filter",
      version: 1,
      root: node.kind === "group" ? node : { kind: "group", logic: "and", items: [node] }
    };
  } else {
    if (!isRecord(input))
      inputError(["filter"], "Expected a filter object.");
    if (input.kind === "filter" && input.version === 1)
      ast = input;
    else
      ast = {
        kind: "filter",
        version: 1,
        root: {
          kind: "group",
          logic: "and",
          items: Object.entries(input).map(([field, value]) => {
            if (value !== null && !["string", "number", "boolean"].includes(typeof value))
              inputError(["filter", field], "Shorthand filters require scalar values.");
            return {
              kind: "condition",
              path: [field],
              operator: "$eq",
              value
            };
          })
        }
      };
  }
  return snapshotJson(ast);
}
function buildSort(input) {
  if (typeof input !== "function")
    return snapshotJson(input);
  const result = input(new DefaultSortBuilder());
  const expressions = Array.isArray(result) ? result : [result];
  return snapshotJson({
    kind: "sort",
    version: 1,
    items: expressions.map(sortExpressionToNode)
  });
}
function buildAggregate(input) {
  if (typeof input !== "function")
    return snapshotJson(input);
  const selection = input(new DefaultAggregateBuilder());
  if (!isRecord(selection))
    inputError(["aggregate"], "Callbacks must return an object of Aggregate Builder expressions.");
  return snapshotJson({
    kind: "aggregate",
    version: 1,
    items: Object.entries(selection).map(([alias, expression]) => aggregateExpressionToNode(alias, expression))
  });
}
function buildSelect(input) {
  if (typeof input !== "function")
    return snapshotJson(input);
  const builder = new DefaultSelectBuilder();
  if (input(builder) !== builder)
    inputError(["select"], "Callbacks must return their Select Builder.");
  const ancestors = /* @__PURE__ */ new Set();
  const visit = (state, build) => {
    if (ancestors.has(state))
      inputError(["select"], "Circular selection input.");
    ancestors.add(state);
    try {
      return build();
    } finally {
      ancestors.delete(state);
    }
  };
  const branch = (state) => visit(state, () => {
    var _a13;
    return {
      select: selection(state.select),
      filter: state.filter === void 0 ? void 0 : buildFilter(state.filter),
      sort: state.sort === void 0 ? void 0 : buildSort(state.sort),
      limit: state.limit,
      cursor: state.cursor,
      direction: state.direction,
      distinct: state.distinct,
      result: ((_a13 = state.result) == null ? void 0 : _a13.kind) === "combine" ? {
        kind: "combine",
        branches: Object.fromEntries(Object.entries(state.result.branches).map(([alias, value]) => [
          alias,
          branch(value)
        ]))
      } : state.result
    };
  });
  const selection = (state) => visit(state, () => {
    var _a13;
    return {
      kind: "selection",
      fields: state.fields,
      includes: (_a13 = state.includes) == null ? void 0 : _a13.map((include) => ({
        ...branch(include),
        kind: "include",
        relation: include.relation
      }))
    };
  });
  return snapshotJson({
    kind: "select",
    version: 1,
    root: selection(builder.toState())
  });
}

// node_modules/.pnpm/@nocobase+repository-input@0.1.0-beta.3/node_modules/@nocobase/repository-input/dist/relation-mutation-builder.js
var DefaultRelationFieldMutationBuilder = class {
  constructor() {
    this.created = [];
    this.connected = [];
    this.disconnected = [];
    this.clear = false;
    this.updates = [];
    this.upserts = [];
    this.deletes = [];
  }
  create(values, options = {}) {
    this.created.push({
      kind: "create",
      values,
      clientKey: options.clientKey,
      through: options.through
    });
    return this;
  }
  connect(values, options) {
    this.connected.push((options == null ? void 0 : options.through) === void 0 ? values : { where: values, through: options.through });
    return this;
  }
  disconnect(values) {
    if (values === void 0)
      this.clear = true;
    else
      this.disconnected.push(values);
    return this;
  }
  set(values) {
    this.replacement = [...values];
    return this;
  }
  update(input) {
    this.updates.push(input);
    return this;
  }
  upsert(input) {
    this.upserts.push(input);
    return this;
  }
  delete(input = {}) {
    this.deletes.push(input);
    return this;
  }
  toState() {
    return {
      create: [...this.created],
      connect: [...this.connected],
      disconnect: this.clear ? true : this.disconnected.length > 0 ? [...this.disconnected] : void 0,
      set: this.replacement,
      update: [...this.updates],
      upsert: [...this.upserts],
      delete: [...this.deletes]
    };
  }
};

// node_modules/.pnpm/@nocobase+repository-input@0.1.0-beta.3/node_modules/@nocobase/repository-input/dist/value-builders.js
var DefaultValuesBuilder = class {
  variable(path) {
    return { kind: "variable", path };
  }
  literal(value) {
    return { kind: "literal", value };
  }
};
var DefaultNumericMutationBuilder = class {
  increment(value) {
    return { increment: value };
  }
  decrement(value) {
    return { decrement: value };
  }
  multiply(value) {
    return { multiply: value };
  }
  divide(value) {
    return { divide: value };
  }
};

// node_modules/.pnpm/@nocobase+repository-input@0.1.0-beta.3/node_modules/@nocobase/repository-input/dist/build-values.js
var FieldBuilder = class extends DefaultRelationFieldMutationBuilder {
  constructor() {
    super(...arguments);
    this.expressions = /* @__PURE__ */ new Set();
    this.numeric = new DefaultNumericMutationBuilder();
  }
  increment(value) {
    return this.track(this.numeric.increment(value));
  }
  decrement(value) {
    return this.track(this.numeric.decrement(value));
  }
  multiply(value) {
    return this.track(this.numeric.multiply(value));
  }
  divide(value) {
    return this.track(this.numeric.divide(value));
  }
  track(value) {
    this.expressions.add(value);
    return value;
  }
};
function buildCreateValues(input) {
  return buildValues(input, false);
}
function buildUpdateValues(input) {
  return buildValues(input, true);
}
function buildValues(input, updating) {
  const ancestors = /* @__PURE__ */ new Set();
  const visit = (value, path, transform) => {
    if (ancestors.has(value))
      inputError(path, "Circular mutation input.");
    ancestors.add(value);
    try {
      return transform();
    } finally {
      ancestors.delete(value);
    }
  };
  const values = (value, update, path) => {
    const evaluated = typeof value === "function" ? value(new DefaultValuesBuilder()) : value;
    if (!isRecord(evaluated))
      inputError(path, "Values callbacks must return a plain object.");
    return visit(evaluated, path, () => Object.fromEntries(Object.entries(evaluated).map(([key, item]) => [
      key,
      field(item, update, [...path, key])
    ])));
  };
  const list = (value, transform) => Array.isArray(value) ? value.map(transform) : transform(value);
  const filtered = (value, path) => {
    if (!isRecord(value))
      inputError(path, "Expected a relation operation object.");
    return {
      ...value,
      ...typeof value.filter === "function" ? {
        filter: buildFilter(value.filter)
      } : {}
    };
  };
  const create = (value, path) => {
    if (isRecord(value) && (value.kind === "relationCreate" && value.version === 1 || Object.hasOwn(value, "through") && Object.hasOwn(value, "values"))) {
      return {
        ...value,
        values: values(value.values, false, [...path, "values"])
      };
    }
    return values(value, false, path);
  };
  const relation = (value, path) => Object.fromEntries(Object.entries(value).map(([key, item]) => {
    if (key === "create")
      return [key, list(item, (v) => create(v, [...path, key]))];
    if (key === "update")
      return [
        key,
        list(item, (v) => {
          const op = filtered(v, [...path, key]);
          return {
            ...op,
            values: values(op.values, true, [...path, key, "values"])
          };
        })
      ];
    if (key === "upsert")
      return [
        key,
        list(item, (v) => {
          const op = filtered(v, [...path, key]);
          return {
            ...op,
            create: values(op.create, false, [...path, key, "create"]),
            update: values(op.update, true, [...path, key, "update"])
          };
        })
      ];
    if (key === "delete" && item !== true)
      return [key, list(item, (v) => filtered(v, [...path, key]))];
    return [key, item];
  }));
  const field = (value, update, path) => {
    if (typeof value === "function")
      return visit(value, path, () => {
        const builder = new FieldBuilder();
        const result = value(builder);
        if (result === builder) {
          const state = builder.toState();
          if (builder.expressions.size)
            inputError(path, "Do not mix numeric and relation operations in one callback.");
          if (!update && (state.disconnect !== void 0 || state.set !== void 0 || state.update.length || state.upsert.length || state.delete.length))
            inputError(path, "Create callbacks only support create/connect operations.");
          return relation({
            ...state.create.length ? {
              create: state.create.map((target) => target.clientKey !== void 0 ? {
                kind: "relationCreate",
                version: 1,
                values: target.values,
                clientKey: target.clientKey,
                through: target.through
              } : target.through !== void 0 ? { values: target.values, through: target.through } : target.values)
            } : {},
            ...state.connect.length ? { connect: state.connect } : {},
            ...state.disconnect !== void 0 ? { disconnect: state.disconnect } : {},
            ...state.set !== void 0 ? { set: state.set } : {},
            ...state.update.length ? { update: state.update } : {},
            ...state.upsert.length ? { upsert: state.upsert } : {},
            ...state.delete.length ? { delete: state.delete } : {}
          }, path);
        }
        if (update && isRecord(result) && builder.expressions.has(result)) {
          const state = builder.toState();
          if (state.create.length || state.connect.length || state.disconnect !== void 0 || state.set !== void 0 || state.update.length || state.upsert.length || state.delete.length)
            inputError(path, "Do not mix numeric and relation operations in one callback.");
          return result;
        }
        inputError(path, "Callbacks must return their relation builder or numeric update expression.");
      });
    if (!isRecord(value))
      return value;
    if (value.kind === "literal" || value.kind === "variable")
      return value;
    const keys = Object.keys(value);
    if (hasCallback(value) && keys.length && keys.every((key) => [
      "create",
      "connect",
      "disconnect",
      "set",
      "update",
      "upsert",
      "delete"
    ].includes(key))) {
      return visit(value, path, () => relation(value, path));
    }
    return value;
  };
  return snapshotJson(values(input, updating, ["values"]));
}
function hasCallback(value, seen = /* @__PURE__ */ new Set()) {
  if (typeof value === "function")
    return true;
  if (typeof value !== "object" || value === null || seen.has(value))
    return false;
  seen.add(value);
  return Object.values(value).some((item) => hasCallback(item, seen));
}

// node_modules/.pnpm/@nocobase+api-client@1.0.0-beta.7_@nocobase+repository-input@0.1.0-beta.3/node_modules/@nocobase/api-client/dist/repository-options.js
function buildOptions(input, fields) {
  if (!isRecord(input))
    inputError([], "Expected a Repository options object.");
  const output = { ...input };
  delete output.idempotencyKey;
  delete output.signal;
  for (const field of fields) {
    const value = output[field];
    if (value === void 0)
      continue;
    switch (field) {
      case "filter":
      case "having":
        if (typeof value === "function")
          output[field] = buildFilter(value);
        break;
      case "select":
        output[field] = buildSelect(value);
        break;
      case "sort":
        output[field] = buildSort(value);
        break;
      case "aggregate":
        output[field] = buildAggregate(value);
        break;
    }
  }
  return snapshotJson(output);
}
function buildFindManyOptions(input = {}) {
  return buildOptions(input, [
    "filter",
    "select",
    "sort"
  ]);
}
function buildFindOneOptions(input) {
  return buildOptions(input, [
    "filter",
    "select",
    "sort"
  ]);
}
function buildCountOptions(input = {}) {
  return buildOptions(input, ["filter"]);
}
function buildExistsOptions(input = {}) {
  return buildOptions(input, ["filter"]);
}
function buildAggregateOptions(input) {
  return buildOptions(input, [
    "filter",
    "aggregate"
  ]);
}
function buildGroupByOptions(input) {
  return buildOptions(input, [
    "filter",
    "aggregate",
    "having",
    "sort"
  ]);
}
function buildCreateOneOptions(input) {
  return buildOptions({
    ...input,
    values: buildCreateValues(input.values)
  }, ["select"]);
}
function buildUpdateOneOptions(input) {
  return buildOptions({
    ...input,
    values: buildUpdateValues(input.values)
  }, ["filter", "select"]);
}
function buildDeleteOneOptions(input) {
  return buildOptions(input, [
    "filter",
    "select"
  ]);
}

// node_modules/.pnpm/@nocobase+api-client@1.0.0-beta.7_@nocobase+repository-input@0.1.0-beta.3/node_modules/@nocobase/api-client/dist/repository.js
function createRemoteRepository(options) {
  const actionPath = (action) => `/${encodeURIComponent(options.name)}/${action}`;
  const call = (action, json, idempotencyKey, signal) => options.request({
    path: actionPath(action),
    method: "POST",
    ...signal ? { signal } : {},
    ...idempotencyKey ? { headers: { "Idempotency-Key": idempotencyKey } } : {},
    json
  }).then((response) => response.data);
  return {
    findMany: (input = {}) => {
      const snapshot = buildFindManyOptions(input);
      return new DefaultRemoteRepositoryQuery(() => call("findMany", snapshot), () => iterateRepositoryStream(options.stream, actionPath("findMany"), snapshot));
    },
    findOne: async (input) => await call("findOne", buildFindOneOptions(input)) ?? void 0,
    aggregate: (input) => call("aggregate", buildAggregateOptions(input)),
    groupBy: (input) => call("groupBy", buildGroupByOptions(input)),
    count: (input = {}) => call("count", buildCountOptions(input)),
    exists: (input = {}) => call("exists", buildExistsOptions(input)),
    createOne: (input) => call("createOne", buildCreateOneOptions(withoutOperationKey(input)), input.idempotencyKey, input.signal),
    updateOne: (input) => call("updateOne", buildUpdateOneOptions(withoutOperationKey(input)), input.idempotencyKey, input.signal),
    deleteOne: (input) => call("deleteOne", buildDeleteOneOptions(withoutOperationKey(input)), input.idempotencyKey, input.signal)
  };
}
var DefaultRemoteRepositoryQuery = class {
  constructor(execute, iterate) {
    this.execute = execute;
    this.iterate = iterate;
  }
  then(onfulfilled, onrejected) {
    return this.collect().then(onfulfilled, onrejected);
  }
  catch(onrejected) {
    return this.collect().catch(onrejected);
  }
  finally(onfinally) {
    return this.collect().finally(onfinally);
  }
  [Symbol.asyncIterator]() {
    if (this.mode)
      throw queryConsumptionError();
    this.mode = "iterator";
    return this.iterate()[Symbol.asyncIterator]();
  }
  collect() {
    if (this.mode === "iterator") {
      return Promise.reject(queryConsumptionError());
    }
    if (!this.promise) {
      this.mode = "array";
      this.promise = this.execute();
    }
    return this.promise;
  }
};
async function* iterateRepositoryStream(streamRequest, path, input) {
  const controller = new AbortController();
  let reader;
  let ended = false;
  try {
    const body = await streamRequest({
      path,
      method: "POST",
      headers: { Accept: "application/x-ndjson" },
      json: input,
      signal: controller.signal
    });
    reader = body.getReader();
    for await (const line of readLines(reader)) {
      if (!line.trim())
        continue;
      const frame = parseRepositoryStreamFrame(line, path);
      switch (frame.type) {
        case "record":
          yield frame.data;
          break;
        case "end":
          ended = true;
          return;
        case "error":
          throw repositoryStreamError(frame.error.message, frame.error.reason, path, frame, frame.error.domain);
      }
    }
    if (!ended) {
      throw repositoryStreamError("Repository stream ended without an end frame.", "INCOMPLETE_REPOSITORY_STREAM", path);
    }
  } finally {
    await (reader == null ? void 0 : reader.cancel().catch(() => void 0));
    controller.abort();
  }
}
async function* readLines(reader) {
  const decoder = new TextDecoder();
  let buffered = "";
  while (true) {
    const result = await reader.read();
    buffered += decoder.decode(result.value, { stream: !result.done });
    let newline = buffered.indexOf("\n");
    while (newline !== -1) {
      const line = buffered.slice(0, newline).replace(/\r$/u, "");
      buffered = buffered.slice(newline + 1);
      yield line;
      newline = buffered.indexOf("\n");
    }
    if (result.done)
      break;
  }
  if (buffered)
    yield buffered.replace(/\r$/u, "");
}
function parseRepositoryStreamFrame(line, path) {
  let value;
  try {
    value = JSON.parse(line);
  } catch {
    throw repositoryStreamError("Repository stream contains invalid JSON.", "INVALID_REPOSITORY_STREAM", path, line);
  }
  if (!isObject(value) || typeof value.type !== "string") {
    throw invalidFrame(path, value);
  }
  if (value.type === "record" && isObject(value.data)) {
    return value;
  }
  if (value.type === "end")
    return { type: "end" };
  if (value.type === "error" && isObject(value.error) && typeof value.error.message === "string" && (value.error.reason === void 0 || typeof value.error.reason === "string") && (value.error.domain === void 0 || typeof value.error.domain === "string")) {
    return value;
  }
  throw invalidFrame(path, value);
}
function invalidFrame(path, payload) {
  return repositoryStreamError("Repository stream contains an invalid frame.", "INVALID_REPOSITORY_STREAM", path, payload);
}
function repositoryStreamError(message, reason, path, payload, domain) {
  return new ApiClientError(message, {
    status: 200,
    reason,
    domain,
    payload,
    method: "POST",
    url: path
  });
}
function queryConsumptionError() {
  return Object.assign(new Error("A remote Repository query cannot mix consumption modes or be iterated twice. Create a new findMany query to execute again."), { code: "QUERY_ALREADY_CONSUMED" });
}
function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function withoutOperationKey(input) {
  const { idempotencyKey: _key, signal: _signal, ...body } = input;
  return body;
}

// node_modules/.pnpm/@nocobase+api-client@1.0.0-beta.7_@nocobase+repository-input@0.1.0-beta.3/node_modules/@nocobase/api-client/dist/client.js
function createApiClient(options) {
  const fetchRequest = options.fetch ?? globalThis.fetch;
  const baseURL = options.baseURL.replace(/\/+$/u, "");
  const execute = async (requestOptions, accept) => {
    const method = requestOptions.method ?? "GET";
    const url = buildUrl(baseURL, requestOptions.path, requestOptions.query);
    const hasJson = "json" in requestOptions && requestOptions.json !== void 0;
    const headers = await createHeaders(options.headers, requestOptions.headers, accept, hasJson);
    const response = await fetchRequest(url, {
      method,
      headers,
      credentials: requestOptions.credentials ?? options.credentials ?? "include",
      body: hasJson ? JSON.stringify(requestOptions.json) : requestOptions.body,
      signal: requestOptions.signal
    });
    return { response, method, url };
  };
  const request = async (requestOptions) => {
    const executed = await execute(requestOptions, "application/json");
    const payload = await readPayload(executed.response);
    throwIfResponseFailed(executed, payload);
    return payload;
  };
  const stream = async (requestOptions) => {
    const executed = await execute(requestOptions, "text/event-stream");
    if (!executed.response.ok) {
      const payload = await readPayload(executed.response);
      throwResponseError(executed, payload);
    }
    if (executed.response.status === 204 || !executed.response.body) {
      throw new ApiClientError("API streaming response has no body.", {
        status: executed.response.status,
        method: executed.method,
        url: executed.url,
        requestId: executed.response.headers.get("x-request-id") ?? void 0
      });
    }
    return executed.response.body;
  };
  return {
    request,
    stream,
    repository: (name) => createRemoteRepository({
      name,
      request,
      stream
    })
  };
}
function buildUrl(baseURL, path, query) {
  const normalizedPath = path.replace(/^\/+/, "");
  const joined = baseURL ? `${baseURL}/${normalizedPath}` : normalizedPath;
  const fragmentIndex = joined.indexOf("#");
  const url = fragmentIndex === -1 ? joined : joined.slice(0, fragmentIndex);
  const fragment = fragmentIndex === -1 ? "" : joined.slice(fragmentIndex);
  const parameters = new URLSearchParams();
  for (const [name, value] of Object.entries(query ?? {})) {
    if (value === void 0)
      continue;
    const values = Array.isArray(value) ? value : [value];
    for (const item of values) {
      parameters.append(name, item === null ? "" : String(item));
    }
  }
  const search = parameters.toString();
  return search ? `${url}${url.includes("?") ? "&" : "?"}${search}${fragment}` : joined;
}
async function createHeaders(configured, requestHeaders, accept, hasJson) {
  const resolved = typeof configured === "function" ? await configured() : configured;
  const headers = new Headers(resolved);
  new Headers(requestHeaders).forEach((value, name) => {
    headers.set(name, value);
  });
  if (!headers.has("Accept"))
    headers.set("Accept", accept);
  if (hasJson && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  return headers;
}
async function readPayload(response) {
  const text = await response.text();
  if (!text)
    return void 0;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
function throwIfResponseFailed(executed, payload) {
  if (!executed.response.ok)
    throwResponseError(executed, payload);
}
function throwResponseError(executed, payload) {
  throw new ApiClientError(readErrorMessage(payload, executed.response.status), {
    status: executed.response.status,
    payload,
    requestId: executed.response.headers.get("x-request-id") ?? readErrorField(payload, "requestId"),
    retryAfter: executed.response.headers.get("retry-after") ?? void 0,
    reason: readErrorField(payload, "reason"),
    domain: readErrorField(payload, "domain"),
    method: executed.method,
    url: executed.url
  });
}
function readErrorMessage(payload, status) {
  var _a13;
  if (typeof payload === "string" && payload)
    return payload;
  if (payload && typeof payload === "object") {
    const record = payload;
    if (typeof ((_a13 = record.error) == null ? void 0 : _a13.message) === "string") {
      return record.error.message;
    }
    if (typeof record.message === "string")
      return record.message;
  }
  return `API request failed (${status})`;
}
function readErrorField(payload, field) {
  if (!isRecord2(payload) || !isRecord2(payload.error))
    return void 0;
  const value = payload.error[field];
  return typeof value === "string" ? value : void 0;
}
function isRecord2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// node_modules/.pnpm/@nocobase+api-client@1.0.0-beta.7_@nocobase+repository-input@0.1.0-beta.3/node_modules/@nocobase/api-client/dist/operation-key.js
function createOperationKey() {
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = bytes[6] & 15 | 64;
  bytes[8] = bytes[8] & 63 | 128;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${Date.now()}.${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/realtime-query.js
async function refreshRealtimeQueries(client, filters = {}, signal) {
  if (signal == null ? void 0 : signal.aborted)
    return;
  const cache = client.getQueryCache();
  const results = await Promise.allSettled(cache.findAll(filters).map(async (query) => {
    const previous = query.promise;
    const fetching = query.state.fetchStatus !== "idle";
    query.invalidate();
    if (fetching && previous)
      await untilAborted(previous.catch(() => void 0), signal);
    if ((signal == null ? void 0 : signal.aborted) || cache.get(query.queryHash) !== query)
      return;
    query.invalidate();
    if (!query.isActive() || query.isDisabled())
      return;
    try {
      await untilAborted(client.invalidateQueries({ queryKey: query.queryKey, exact: true }, { cancelRefetch: false, throwOnError: true }), signal);
    } catch (error) {
      if (error instanceof ApiClientError && (error.status === 401 || error.status === 403)) {
        query.setState({ data: void 0, dataUpdatedAt: 0 });
      }
      query.invalidate();
      throw error;
    }
  }));
  const failure = results.find((result) => result.status === "rejected");
  if ((failure == null ? void 0 : failure.status) === "rejected")
    throw failure.reason;
}
function untilAborted(promise, signal) {
  if (!signal)
    return promise;
  return new Promise((resolve, reject) => {
    const abort = () => {
      signal.removeEventListener("abort", abort);
      resolve(void 0);
    };
    if (signal.aborted) {
      abort();
      return;
    }
    signal.addEventListener("abort", abort, { once: true });
    void promise.then((value) => {
      signal.removeEventListener("abort", abort);
      resolve(value);
    }, (error) => {
      signal.removeEventListener("abort", abort);
      reject(error instanceof Error ? error : new Error("Realtime query refresh failed.", { cause: error }));
    });
  });
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/create-uuid.js
function createUuid() {
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = bytes[6] & 15 | 64;
  bytes[8] = bytes[8] & 63 | 128;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20)
  ].join("-");
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/copy-text.js
async function copyText(text, options = {}) {
  var _a13, _b;
  const doc = ((_a13 = options.container) == null ? void 0 : _a13.ownerDocument) ?? (typeof document === "undefined" ? void 0 : document);
  if (!doc)
    return false;
  try {
    const clipboard = (_b = doc.defaultView) == null ? void 0 : _b.navigator.clipboard;
    if (typeof (clipboard == null ? void 0 : clipboard.writeText) === "function") {
      await clipboard.writeText(text);
      return true;
    }
  } catch {
  }
  try {
    return copyWithSelection(doc, text, options.container);
  } catch {
    return false;
  }
}
function copyWithSelection(doc, text, container) {
  const view = doc.defaultView;
  if (!view || typeof doc.execCommand !== "function")
    return false;
  const active = doc.activeElement;
  const input = active instanceof view.HTMLInputElement || active instanceof view.HTMLTextAreaElement ? active : null;
  const inputSelection = input && input.selectionStart !== null ? {
    start: input.selectionStart,
    end: input.selectionEnd,
    direction: input.selectionDirection
  } : null;
  const selection = doc.getSelection();
  const ranges = selection ? Array.from({ length: selection.rangeCount }, (_, index) => selection.getRangeAt(index).cloneRange()) : [];
  const parent = container ?? (active == null ? void 0 : active.closest('dialog[open], [role="dialog"], [role="alertdialog"]')) ?? doc.body;
  if (!parent)
    return false;
  const field = doc.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.tabIndex = -1;
  field.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0;font-size:16px;";
  try {
    parent.append(field);
    field.focus({ preventScroll: true });
    field.select();
    field.setSelectionRange(0, text.length);
    return doc.execCommand("copy");
  } finally {
    field.remove();
    if (active instanceof view.HTMLElement && active.isConnected)
      active.focus({ preventScroll: true });
    if (selection) {
      selection.removeAllRanges();
      for (const range of ranges)
        selection.addRange(range);
    }
    if ((input == null ? void 0 : input.isConnected) && inputSelection) {
      input.setSelectionRange(inputSelection.start, inputSelection.end, inputSelection.direction ?? void 0);
    }
  }
}

// node_modules/.pnpm/@nocobase+realtime@1.0.0-beta.2/node_modules/@nocobase/realtime/dist/protocol.js
var REALTIME_MAX_MESSAGE_BYTES = 64 * 1024;
var RealtimeProtocolError = class extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
    this.name = "RealtimeProtocolError";
  }
};
function parseRealtimeServerMessage(data) {
  const value = parseWireMessage(data);
  switch (value.type) {
    case "resync":
      return { type: "resync" };
    case "subscribed":
      return {
        type: "subscribed",
        id: optionalString(value.id),
        topic: requiredTopic(value.topic),
        subscriptionId: requiredString(value.subscriptionId, "Realtime subscription id is required.")
      };
    case "unsubscribed": {
      const subscriptionId = optionalString(value.subscriptionId);
      const topic = value.topic === void 0 ? void 0 : requiredTopic(value.topic);
      if (!subscriptionId && !topic) {
        throw new RealtimeProtocolError("INVALID_UNSUBSCRIBE", "Unsubscribed message requires a subscriptionId or topic.");
      }
      return {
        type: "unsubscribed",
        id: optionalString(value.id),
        subscriptionId,
        topic
      };
    }
    case "event":
      return {
        type: "event",
        eventId: optionalString(value.eventId),
        topic: requiredTopic(value.topic),
        payload: value.payload,
        publishedAt: requiredString(value.publishedAt, "Realtime event publishedAt is required.")
      };
    case "error":
      return {
        type: "error",
        id: optionalString(value.id),
        code: requiredString(value.code, "Realtime error code is required."),
        message: requiredString(value.message, "Realtime error message is required.")
      };
    case "pong":
      return { type: "pong", id: optionalString(value.id) };
    default:
      throw unknownMessageType(value.type);
  }
}
function encodeRealtimeClientMessage(message) {
  return JSON.stringify(message);
}
function validateRealtimeTopic(topic) {
  if (!/^[a-z][a-z0-9:-]{0,127}$/.test(topic)) {
    throw new RealtimeProtocolError("INVALID_TOPIC", "Realtime topic is invalid.");
  }
}
function parseWireMessage(data) {
  const text = decodeRealtimeMessageData(data);
  if (new TextEncoder().encode(text).byteLength > REALTIME_MAX_MESSAGE_BYTES) {
    throw new RealtimeProtocolError("MESSAGE_TOO_LARGE", "Realtime message is too large.");
  }
  let value;
  try {
    value = JSON.parse(text);
  } catch {
    throw new RealtimeProtocolError("INVALID_JSON", "Realtime message must be valid JSON.");
  }
  if (!isRecord3(value) || typeof value.type !== "string") {
    throw new RealtimeProtocolError("INVALID_MESSAGE", "Realtime message type is required.");
  }
  return value;
}
function decodeRealtimeMessageData(data) {
  return typeof data === "string" ? data : new TextDecoder().decode(data);
}
function requiredTopic(value) {
  if (typeof value !== "string") {
    throw new RealtimeProtocolError("INVALID_TOPIC", "Realtime topic is required.");
  }
  validateRealtimeTopic(value);
  return value;
}
function requiredString(value, message) {
  if (typeof value !== "string" || !value) {
    throw new RealtimeProtocolError("INVALID_MESSAGE", message);
  }
  return value;
}
function optionalString(value) {
  return typeof value === "string" && value ? value : void 0;
}
function unknownMessageType(type) {
  return new RealtimeProtocolError("UNKNOWN_MESSAGE_TYPE", `Unknown realtime message type "${String(type)}".`);
}
function isRecord3(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// node_modules/.pnpm/@nocobase+realtime@1.0.0-beta.2/node_modules/@nocobase/realtime/dist/client.js
function createRealtimeClient(options) {
  let socket;
  let state = "idle";
  let reconnectTimer;
  let pingTimer;
  let pongTimer;
  let pingId;
  let reconnectCount = 0;
  let sequence = 0;
  let wasReady = false;
  let manuallyClosed = false;
  let recoveryInstalled = false;
  let hiddenTimer;
  let hiddenSince;
  let suspended = false;
  const topics = /* @__PURE__ */ new Map();
  const openListeners = /* @__PURE__ */ new Set();
  const readyListeners = /* @__PURE__ */ new Set();
  const stateListeners = /* @__PURE__ */ new Set();
  const errorListeners = /* @__PURE__ */ new Set();
  const client = {
    get active() {
      return topics.size > 0;
    },
    get connected() {
      return (socket == null ? void 0 : socket.readyState) === 1;
    },
    get state() {
      return state;
    },
    get ready() {
      return client.connected && topics.size > 0 && [...topics.values()].every((topic) => topic.state === "subscribed");
    },
    watch(name, callbacks = {}) {
      validateRealtimeTopic(name);
      let topic = topics.get(name);
      const fresh = !topic;
      if (!topic) {
        topic = { name, watchers: /* @__PURE__ */ new Set(), state: "pending", retries: 0 };
        topics.set(name, topic);
      }
      const entry = topic;
      const watcher = { ...callbacks };
      entry.watchers.add(watcher);
      let closed = false;
      if (fresh && client.connected)
        subscribe(entry);
      else if (!socket && !reconnectTimer)
        connect();
      if (!fresh && entry.state === "subscribed")
        queueMicrotask(() => {
          if (!closed && entry.state === "subscribed")
            notify(watcher.onReady);
        });
      else if (!fresh && entry.state === "error")
        queueMicrotask(() => {
          if (closed || entry.state !== "error" || !entry.error)
            return;
          notify(() => {
            var _a13;
            return (_a13 = watcher.onStateChange) == null ? void 0 : _a13.call(watcher, "error");
          });
          if (!closed && entry.error)
            notify(() => {
              var _a13;
              return (_a13 = watcher.onError) == null ? void 0 : _a13.call(watcher, entry.error);
            });
        });
      return {
        get state() {
          return closed ? "closed" : entry.state;
        },
        get error() {
          return entry.error;
        },
        retry() {
          if (closed || entry.state === "subscribing" || entry.state === "subscribed")
            return;
          entry.retries = 0;
          if (client.connected)
            subscribe(entry);
          else
            client.reconnect();
        },
        close() {
          if (closed)
            return;
          closed = true;
          entry.watchers.delete(watcher);
          if (entry.watchers.size)
            return;
          clearTimeout(entry.timer);
          clearTimeout(entry.retryTimer);
          topics.delete(name);
          send({ type: "unsubscribe", id: id(), topic: name });
          checkReady();
          if (!topics.size)
            client.close();
        }
      };
    },
    subscribe(topic, listener) {
      const subscription = client.watch(topic, { onEvent: listener });
      return () => subscription.close();
    },
    onOpen: (listener) => addListener(openListeners, listener),
    onReady: (listener) => addListener(readyListeners, listener),
    onStateChange: (listener) => addListener(stateListeners, listener),
    onError: (listener) => addListener(errorListeners, listener),
    reconnect() {
      if (!topics.size)
        return;
      manuallyClosed = false;
      reconnectCount = 0;
      clearTimeout(reconnectTimer);
      reconnectTimer = void 0;
      disposeSocket();
      connect();
    },
    close() {
      manuallyClosed = true;
      clearTimeout(hiddenTimer);
      hiddenTimer = void 0;
      clearTimeout(reconnectTimer);
      reconnectTimer = void 0;
      disposeSocket();
      removeRecovery();
      setState("closed");
    }
  };
  function recover() {
    if (manuallyClosed || !topics.size || suspendIfDue())
      return;
    if (!client.connected) {
      client.reconnect();
      return;
    }
    if (!pingId)
      ping();
    for (const topic of topics.values()) {
      if (topic.state === "error" && topic.error && isTransient(topic.error)) {
        topic.retries = 0;
        subscribe(topic);
      }
    }
  }
  function recoverVisible() {
    if (document.visibilityState === "hidden") {
      watchHidden();
      return;
    }
    clearTimeout(hiddenTimer);
    hiddenTimer = void 0;
    hiddenSince = void 0;
    suspended = false;
    recover();
  }
  function watchHidden() {
    if (typeof document === "undefined" || document.visibilityState !== "hidden") {
      clearTimeout(hiddenTimer);
      hiddenTimer = void 0;
      hiddenSince = void 0;
      suspended = false;
      return;
    }
    const timeout = options.hiddenDisconnectMs ?? 10 * 6e4;
    if (timeout <= 0)
      return;
    hiddenSince ?? (hiddenSince = Date.now());
    if (hiddenTimer || suspended)
      return;
    hiddenTimer = setTimeout(() => {
      hiddenTimer = void 0;
      suspendIfDue();
    }, Math.max(0, hiddenSince + timeout - Date.now()));
  }
  function suspendIfDue() {
    watchHidden();
    const timeout = options.hiddenDisconnectMs ?? 10 * 6e4;
    if (hiddenSince !== void 0 && timeout > 0 && Date.now() - hiddenSince >= timeout) {
      suspended = true;
      clearTimeout(hiddenTimer);
      hiddenTimer = void 0;
      clearTimeout(reconnectTimer);
      reconnectTimer = void 0;
      disposeSocket();
      setState("idle");
    }
    return suspended;
  }
  function installRecovery() {
    var _a13, _b;
    if (recoveryInstalled)
      return;
    recoveryInstalled = true;
    if (typeof window !== "undefined")
      (_a13 = window.addEventListener) == null ? void 0 : _a13.call(window, "online", recover);
    if (typeof document !== "undefined")
      (_b = document.addEventListener) == null ? void 0 : _b.call(document, "visibilitychange", recoverVisible);
  }
  function removeRecovery() {
    var _a13, _b;
    recoveryInstalled = false;
    if (typeof window !== "undefined")
      (_a13 = window.removeEventListener) == null ? void 0 : _a13.call(window, "online", recover);
    if (typeof document !== "undefined")
      (_b = document.removeEventListener) == null ? void 0 : _b.call(document, "visibilitychange", recoverVisible);
  }
  function id() {
    return `rt:${++sequence}`;
  }
  function setState(next) {
    if (state === next)
      return;
    state = next;
    for (const listener of [...stateListeners])
      notify(() => listener(next));
  }
  function setTopic(topic, next, error) {
    topic.state = next;
    topic.error = error;
    const requestId = topic.requestId;
    for (const watcher of [...topic.watchers]) {
      if (topics.get(topic.name) !== topic || topic.requestId !== requestId || topic.state !== next || topic.error !== error)
        break;
      if (topic.watchers.has(watcher))
        notify(() => {
          var _a13;
          return (_a13 = watcher.onStateChange) == null ? void 0 : _a13.call(watcher, next);
        });
    }
    checkReady();
  }
  function checkReady() {
    const ready = client.ready;
    if (ready && !wasReady) {
      wasReady = true;
      reconnectCount = 0;
      const current = socket;
      for (const listener of [...readyListeners]) {
        if (socket !== current || !client.ready)
          break;
        if (readyListeners.has(listener))
          notify(listener);
      }
    } else
      wasReady = ready;
  }
  function isSubscribed(topic) {
    return topics.get(topic.name) === topic && topic.state === "subscribed";
  }
  function resetTopics() {
    for (const topic of topics.values()) {
      clearTimeout(topic.timer);
      clearTimeout(topic.retryTimer);
      topic.retryTimer = void 0;
      topic.retries = 0;
      topic.timer = void 0;
      topic.requestId = void 0;
      topic.subscriptionId = void 0;
      setTopic(topic, "pending");
    }
  }
  function disposeSocket() {
    const previous = socket;
    socket = void 0;
    clearTimeout(pingTimer);
    clearTimeout(pongTimer);
    pingId = void 0;
    resetTopics();
    try {
      previous == null ? void 0 : previous.close();
    } catch {
    }
  }
  function connect() {
    if (typeof WebSocket === "undefined" || !topics.size)
      return;
    manuallyClosed = false;
    installRecovery();
    if (suspendIfDue())
      return;
    if (socket && socket.readyState < 2)
      return;
    installRecovery();
    clearTimeout(reconnectTimer);
    reconnectTimer = void 0;
    setState("connecting");
    if (manuallyClosed || !topics.size || socket)
      return;
    let next;
    try {
      const url = options.resolveUrl();
      if (!url) {
        scheduleReconnect();
        return;
      }
      next = new WebSocket(toWebSocketUrl(url));
    } catch (error) {
      report({
        type: "error",
        code: "CONNECTION_FAILED",
        message: String(error)
      });
      scheduleReconnect();
      return;
    }
    socket = next;
    next.onopen = () => {
      if (socket !== next)
        return;
      setState("open");
      for (const topic of topics.values()) {
        if (socket !== next)
          return;
        subscribe(topic);
      }
      if (socket !== next)
        return;
      startPing();
      for (const listener of [...openListeners]) {
        if (socket !== next)
          break;
        if (openListeners.has(listener))
          notify(listener);
      }
    };
    next.onmessage = (event) => {
      if (socket !== next || typeof event.data !== "string")
        return;
      let message;
      try {
        message = parseRealtimeServerMessage(event.data);
      } catch {
        report({
          type: "error",
          code: "INVALID_MESSAGE",
          message: "Invalid realtime server message."
        });
        return;
      }
      if (message.type === "resync") {
        disposeSocket();
        if (!manuallyClosed && topics.size)
          scheduleReconnect();
        return;
      }
      if (message.type === "pong") {
        if (message.id !== pingId)
          return;
        clearTimeout(pongTimer);
        pingId = void 0;
        startPing();
        return;
      }
      if (message.type === "event") {
        const topic2 = topics.get(message.topic);
        if ((topic2 == null ? void 0 : topic2.state) !== "subscribed")
          return;
        for (const watcher of [...topic2.watchers]) {
          if (socket !== next || !isSubscribed(topic2))
            break;
          if (topic2.watchers.has(watcher))
            notify(() => {
              var _a13;
              return (_a13 = watcher.onEvent) == null ? void 0 : _a13.call(watcher, message);
            });
        }
        return;
      }
      const topic = [...topics.values()].find((entry) => message.id !== void 0 && entry.requestId === message.id);
      if (message.type === "subscribed") {
        if (!topic || topic.name !== message.topic || topic.state !== "subscribing")
          return;
        clearTimeout(topic.timer);
        topic.retries = 0;
        topic.subscriptionId = message.subscriptionId;
        setTopic(topic, "subscribed");
        for (const watcher of [...topic.watchers]) {
          if (socket !== next || topic.requestId !== message.id || !isSubscribed(topic))
            break;
          if (topic.watchers.has(watcher))
            notify(watcher.onReady);
        }
      } else if (message.type === "unsubscribed") {
        if (!topic || topic.subscriptionId !== message.subscriptionId)
          return;
        failTopic(topic, {
          type: "error",
          id: message.id,
          code: "TOPIC_CLOSED",
          message: "Realtime topic was closed."
        });
      } else if (message.type === "error") {
        if (topic && (topic.state === "subscribing" || topic.state === "subscribed"))
          failTopic(topic, message);
        else if (!message.id)
          report(message);
      }
    };
    next.onerror = () => {
    };
    next.onclose = () => {
      if (socket !== next)
        return;
      disposeSocket();
      if (!manuallyClosed && topics.size)
        scheduleReconnect();
    };
  }
  function send(message) {
    if (!client.connected)
      return false;
    try {
      socket == null ? void 0 : socket.send(encodeRealtimeClientMessage(message));
      return true;
    } catch {
      disposeSocket();
      if (!manuallyClosed && topics.size)
        scheduleReconnect();
      return false;
    }
  }
  function subscribe(topic) {
    clearTimeout(topic.timer);
    clearTimeout(topic.retryTimer);
    topic.retryTimer = void 0;
    const current = socket;
    const requestId = id();
    topic.requestId = requestId;
    topic.subscriptionId = void 0;
    setTopic(topic, "subscribing");
    if (socket !== current || topics.get(topic.name) !== topic || topic.requestId !== requestId || topic.state !== "subscribing")
      return;
    if (!send({ type: "subscribe", id: requestId, topic: topic.name }))
      return;
    topic.timer = setTimeout(() => {
      if (topic.state !== "subscribing" || topic.requestId !== requestId)
        return;
      send({ type: "unsubscribe", id: id(), topic: topic.name });
      failTopic(topic, {
        type: "error",
        id: topic.requestId,
        code: "SUBSCRIPTION_TIMEOUT",
        message: "Realtime subscription acknowledgement timed out."
      });
    }, options.subscriptionTimeout ?? 1e4);
  }
  function failTopic(topic, error) {
    clearTimeout(topic.timer);
    const requestId = topic.requestId;
    setTopic(topic, "error", error);
    for (const watcher of [...topic.watchers])
      notify(() => {
        var _a13;
        return (_a13 = watcher.onError) == null ? void 0 : _a13.call(watcher, error);
      });
    report(error);
    if (manuallyClosed || !client.connected || topics.get(topic.name) !== topic || topic.state !== "error" || topic.requestId !== requestId || !isTransient(error) || topic.retries >= (options.subscriptionRetries ?? 5))
      return;
    const ceiling = Math.min(Math.max(1, options.subscriptionRetryMaxInterval ?? 3e4), Math.max(1, options.subscriptionRetryInterval ?? 1e3) * 2 ** Math.min(topic.retries++, 20));
    clearTimeout(topic.retryTimer);
    topic.retryTimer = setTimeout(() => {
      topic.retryTimer = void 0;
      if (client.connected && topics.get(topic.name) === topic && topic.state === "error")
        subscribe(topic);
    }, Math.max(1, Math.floor(ceiling * (0.5 + Math.random() * 0.5))));
  }
  function report(error) {
    for (const listener of [...errorListeners])
      notify(() => listener(error));
  }
  function scheduleReconnect() {
    if (manuallyClosed || !topics.size || suspendIfDue())
      return;
    clearTimeout(reconnectTimer);
    setState("reconnecting");
    const maximum = Math.max(1, options.reconnectMaxInterval ?? 3e4);
    const ceiling = Math.min(maximum, 1e3 * 2 ** Math.min(reconnectCount++, 5));
    reconnectTimer = setTimeout(connect, Math.max(1, Math.floor(ceiling * (0.5 + Math.random() * 0.5))));
  }
  function startPing() {
    clearTimeout(pingTimer);
    if (options.pingInterval === 0)
      return;
    pingTimer = setTimeout(() => {
      if (typeof document !== "undefined" && document.visibilityState === "hidden") {
        startPing();
        return;
      }
      ping();
    }, options.pingInterval ?? 3e4);
  }
  function ping() {
    clearTimeout(pingTimer);
    clearTimeout(pongTimer);
    pingId = id();
    if (!send({ type: "ping", id: pingId }))
      return;
    pongTimer = setTimeout(() => {
      if (typeof document !== "undefined" && document.visibilityState === "hidden") {
        pingId = void 0;
        startPing();
        return;
      }
      disposeSocket();
      scheduleReconnect();
    }, options.pongTimeout ?? 1e4);
  }
  return client;
}
function isTransient(error) {
  return [
    "SUBSCRIPTION_TIMEOUT",
    "AUTHORIZATION_TIMEOUT",
    "AUTHORIZATION_BUSY",
    "REALTIME_ERROR",
    "SERVICE_CLOSED"
  ].includes(error.code);
}
function addListener(listeners, listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
function notify(listener) {
  try {
    listener == null ? void 0 : listener();
  } catch (error) {
    console.error("Realtime listener failed.", error);
  }
}
function toWebSocketUrl(value) {
  const base = typeof window === "undefined" ? void 0 : window.location.href;
  const url = new URL(value, base);
  if (url.protocol === "http:")
    url.protocol = "ws:";
  if (url.protocol === "https:")
    url.protocol = "wss:";
  if (url.protocol !== "ws:" && url.protocol !== "wss:")
    throw new Error("Unsupported realtime URL protocol.");
  return url.toString();
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/application.js
var apiClientToken = createServiceToken("@nocobase/app-client/api-client");
var realtimeClientToken = createServiceToken("@nocobase/app-client/realtime-client");
var CoreClientServiceProvider = class extends ServiceProvider {
  constructor(app, fetch) {
    super(app);
    this.fetch = fetch;
    this.name = "@nocobase/app-client/core";
    this.synchronizeDocumentLocale = () => applyDocumentLocale(this.app.runtime.i18n);
  }
  register() {
    this.app.container.singleton(apiClientToken, () => {
      const baseURL = this.app.config.get("api.baseURL");
      const i18n = this.app.runtime.i18n;
      return createApiClient({
        baseURL: baseURL ?? resolveAppUrl("/api"),
        ...this.fetch ? { fetch: this.fetch } : {},
        // The application keeps its language in the browser, so the server can
        // only learn it from the request. Resolved per request rather than
        // captured once, so subsequent requests use the current language.
        headers: () => ({ "Accept-Language": i18n.getLocale() })
      });
    });
    this.app.container.singleton(realtimeClientToken, () => createRealtimeClient({
      hiddenDisconnectMs: this.app.config.get("api.realtimeHiddenDisconnectMs"),
      resolveUrl: () => {
        const realtimeURL = this.app.config.get("api.realtimeURL");
        const baseURL = this.app.config.get("api.baseURL") ?? resolveAppUrl("/api");
        return realtimeURL ?? `${baseURL.replace(/\/+$/u, "")}/../ws`;
      }
    }));
  }
  start() {
    this.synchronizeDocumentLocale();
    this.app.runtime.i18n.i18n.on("languageChanged", this.synchronizeDocumentLocale);
    return Promise.resolve();
  }
  shutdown() {
    var _a13;
    this.app.runtime.i18n.i18n.off("languageChanged", this.synchronizeDocumentLocale);
    (_a13 = this.app.container.resolveIfCreated(realtimeClientToken)) == null ? void 0 : _a13.close();
    return Promise.resolve();
  }
};
var ClientApplication = class {
  constructor(options) {
    this.providerRegistry = new ServiceProviderRegistry();
    this.state = "created";
    this.runtime = options.runtime;
    this.config = options.runtime.config;
    this.container = new ServiceContainer();
    this.services = this.container;
    this.createRenderConfig = options.createRenderConfig;
    this.providerRegistry.add(new CoreClientServiceProvider(this, options.fetch));
    this.addServiceProviders(options.runtime.serviceProviders);
  }
  get renderConfig() {
    if (this.state !== "started" || !this.resolvedRenderConfig) {
      throw new Error("Client Application must be started before rendering.");
    }
    return this.resolvedRenderConfig;
  }
  addServiceProvider(contribution) {
    if (this.state !== "created") {
      throw new Error("Client ServiceProviders can only be added before Application startup.");
    }
    this.providerRegistry.add(new contribution.Provider(this, contribution.context));
  }
  addServiceProviders(contributions) {
    contributions.forEach((contribution) => this.addServiceProvider(contribution));
  }
  start() {
    this.startPromise ?? (this.startPromise = this.startApplication());
    return this.startPromise;
  }
  shutdown() {
    this.shutdownPromise ?? (this.shutdownPromise = this.shutdownApplication());
    return this.shutdownPromise;
  }
  async startApplication() {
    var _a13, _b;
    if (this.state !== "created") {
      throw new Error(`Cannot start Client Application from state "${this.state}".`);
    }
    this.state = "starting";
    try {
      this.providerRegistry.registerAll();
      await this.providerRegistry.bootAll();
      this.resolvedRenderConfig = Object.freeze(this.createRenderConfig(this));
      await ((_b = (_a13 = this.runtime).validate) == null ? void 0 : _b.call(_a13, this));
      await this.providerRegistry.startAll();
      await this.providerRegistry.readyAll();
      this.state = "started";
    } catch (error) {
      this.state = "failed";
      await this.shutdownAfterFailure(error);
    }
  }
  async shutdownAfterFailure(startupError) {
    try {
      await this.shutdown();
    } catch (shutdownError) {
      throw new AggregateError([startupError, shutdownError], "Client Application startup and shutdown both failed.", { cause: shutdownError });
    }
    throw startupError;
  }
  async shutdownApplication() {
    if (this.state === "shutdown") {
      return;
    }
    this.state = "shutting-down";
    try {
      await this.providerRegistry.shutdown();
    } finally {
      this.state = "shutdown";
    }
  }
};
function createApp(runtime, createRenderConfig) {
  return new ClientApplication({ runtime, createRenderConfig });
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/app-client.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@tanstack+react-query@5.108.4_@types+react@19.3.3_react@19.3.1/node_modules/@tanstack/react-query/build/modern/IsRestoringProvider.js
var React = __toESM(require_react(), 1);
var IsRestoringContext = React.createContext(false);
var useIsRestoring = () => React.useContext(IsRestoringContext);
var IsRestoringProvider = IsRestoringContext.Provider;

// node_modules/.pnpm/@tanstack+react-query@5.108.4_@types+react@19.3.3_react@19.3.1/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js
var React2 = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var QueryClientContext = React2.createContext(void 0);
var useQueryClient = (queryClient) => {
  const client = React2.useContext(QueryClientContext);
  if (queryClient) return queryClient;
  if (!client) throw new Error("No QueryClient set, use QueryClientProvider to set one");
  return client;
};
var QueryClientProvider = ({ client, children }) => {
  React2.useEffect(() => {
    client.mount();
    return () => {
      client.unmount();
    };
  }, [client]);
  return (0, import_jsx_runtime.jsx)(QueryClientContext.Provider, {
    value: client,
    children
  });
};

// node_modules/.pnpm/@tanstack+react-query@5.108.4_@types+react@19.3.3_react@19.3.1/node_modules/@tanstack/react-query/build/modern/QueryErrorResetBoundary.js
var React3 = __toESM(require_react(), 1);
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function createValue() {
  let isReset = false;
  return {
    /**
    * Clears the reset state, so queries know not to try again until the boundary is reset again.
    */
    clearReset: () => {
      isReset = false;
    },
    /**
    * Resets any query errors within the boundary, so queries know they can try again.
    */
    reset: () => {
      isReset = true;
    },
    /**
    * Returns whether the boundary has been reset and not yet cleared.
    * @returns `true` if the boundary has been reset and not yet cleared.
    */
    isReset: () => {
      return isReset;
    }
  };
}
var QueryErrorResetBoundaryContext = React3.createContext(createValue());
var useQueryErrorResetBoundary = () => React3.useContext(QueryErrorResetBoundaryContext);

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/subscribable.js
var Subscribable = class {
  constructor() {
    this.listeners = /* @__PURE__ */ new Set();
    this.subscribe = this.subscribe.bind(this);
  }
  /**
  * Registers a listener to be called on every update this object notifies about. Returns a function
  * that removes the listener again — call it to stop listening. The base class never drops a listener
  * on its own, though some subclasses clear all of theirs in `destroy()`.
  * @param listener - Called on each update, with whatever the subclass passes to its subscribers.
  * @returns A function that removes the listener.
  * @example
  * ```ts
  * const unsubscribe = subscribable.subscribe(() => {
  *   // react to the update
  * })
  *
  * unsubscribe()
  * ```
  */
  subscribe(listener) {
    this.listeners.add(listener);
    this.onSubscribe();
    return () => {
      this.listeners.delete(listener);
      this.onUnsubscribe();
    };
  }
  /**
  * Returns `true` while at least one listener is registered, `false` once they have all unsubscribed.
  * @returns `true` if at least one listener is registered.
  */
  hasListeners() {
    return this.listeners.size > 0;
  }
  /**
  * Called after a listener is added. Does nothing here; subclasses override it, e.g. to start
  * tracking what they observe once the first listener subscribes.
  */
  onSubscribe() {
  }
  /**
  * Called after a listener is removed. Does nothing here; subclasses override it, e.g. to clean up
  * once the last listener unsubscribes.
  */
  onUnsubscribe() {
  }
};

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/focusManager.js
var _focused, _cleanup, _setup, _a;
var FocusManager = (_a = class extends Subscribable {
  constructor() {
    super();
    __privateAdd(this, _focused);
    __privateAdd(this, _cleanup);
    __privateAdd(this, _setup);
    __privateSet(this, _setup, (onFocus) => {
      if (typeof window !== "undefined" && window.addEventListener) {
        const listener = () => onFocus();
        window.addEventListener("visibilitychange", listener, false);
        return () => {
          window.removeEventListener("visibilitychange", listener);
        };
      }
    });
  }
  onSubscribe() {
    if (!__privateGet(this, _cleanup)) this.setEventListener(__privateGet(this, _setup));
  }
  onUnsubscribe() {
    var _a13;
    if (!this.hasListeners()) {
      (_a13 = __privateGet(this, _cleanup)) == null ? void 0 : _a13.call(this);
      __privateSet(this, _cleanup, void 0);
    }
  }
  /**
  * `setEventListener` can be used to set a custom event listener that will
  * be used to determine the focus state. The provided `setup` function
  * receives a `setFocused` callback: call it with a `boolean` to manually
  * set the focus state, or with no arguments to re-evaluate the current
  * focus state and notify subscribers.
  * @param setup - Receives the `setFocused` callback, registers the event listener, and may return
  * a cleanup function that is called when the listener is replaced or no longer needed.
  * @example
  * ```ts
  * import { focusManager } from '@tanstack/query-core'
  *
  * focusManager.setEventListener((handleFocus) => {
  *   const listener = () => handleFocus()
  *   // Listen to visibilitychange
  *   if (typeof window !== 'undefined' && window.addEventListener) {
  *     window.addEventListener('visibilitychange', listener, false)
  *   }
  *
  *   return () => {
  *     // Be sure to unsubscribe if a new handler is set
  *     window.removeEventListener('visibilitychange', listener)
  *   }
  * })
  * ```
  */
  setEventListener(setup) {
    var _a13;
    __privateSet(this, _setup, setup);
    (_a13 = __privateGet(this, _cleanup)) == null ? void 0 : _a13.call(this);
    __privateSet(this, _cleanup, setup((focused) => {
      if (typeof focused === "boolean") this.setFocused(focused);
      else this.onFocus();
    }));
  }
  /**
  * `setFocused` can be used to manually set the focus state. Set `undefined`
  * to fall back to the default focus check.
  * @param focused - The focus state, or `undefined` to use the default focus check.
  * @example
  * ```ts
  * import { focusManager } from '@tanstack/query-core'
  *
  * // Set focused
  * focusManager.setFocused(true)
  *
  * // Set unfocused
  * focusManager.setFocused(false)
  *
  * // Fallback to the default focus check
  * focusManager.setFocused(undefined)
  * ```
  */
  setFocused(focused) {
    if (__privateGet(this, _focused) !== focused) {
      __privateSet(this, _focused, focused);
      this.onFocus();
    }
  }
  /**
  * `onFocus` notifies all subscribed listeners with the current focus state.
  */
  onFocus() {
    const isFocused = this.isFocused();
    this.listeners.forEach((listener) => {
      listener(isFocused);
    });
  }
  /**
  * `isFocused` can be used to get the current focus state.
  * @returns The focus state set with `setFocused`, or otherwise whether the document is visible.
  */
  isFocused() {
    var _a13;
    if (typeof __privateGet(this, _focused) === "boolean") return __privateGet(this, _focused);
    return ((_a13 = globalThis.document) == null ? void 0 : _a13.visibilityState) !== "hidden";
  }
}, _focused = new WeakMap(), _cleanup = new WeakMap(), _setup = new WeakMap(), _a);
var focusManager = new FocusManager();

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/timeoutManager.js
var defaultTimeoutProvider = {
  setTimeout: (callback, delay) => setTimeout(callback, delay),
  clearTimeout: (timeoutId) => clearTimeout(timeoutId),
  setInterval: (callback, delay) => setInterval(callback, delay),
  clearInterval: (intervalId) => clearInterval(intervalId)
};
var _provider, _providerCalled, _a2;
var TimeoutManager = (_a2 = class {
  constructor() {
    __privateAdd(this, _provider, defaultTimeoutProvider);
    __privateAdd(this, _providerCalled, false);
  }
  /**
  * `setTimeoutProvider` can be used to set a custom implementation of the
  * `setTimeout`, `clearTimeout`, `setInterval`, `clearInterval` functions,
  * called a `TimeoutProvider`.
  *
  * This may be useful if you notice event loop performance issues with
  * thousands of queries. A custom TimeoutProvider could also support timer
  * delays longer than the global `setTimeout` maximum delay value of about
  * 24 days.
  *
  * It is important to call `setTimeoutProvider` before creating a
  * QueryClient or queries, so that the same provider is used consistently
  * for all timers in the application, since different TimeoutProviders
  * cannot cancel each others' timers.
  * @param provider - The `TimeoutProvider` to use for all timers from now on.
  * @example
  * ```ts
  * import { timeoutManager, QueryClient } from '@tanstack/query-core'
  * import { CustomTimeoutProvider } from './CustomTimeoutProvider'
  *
  * timeoutManager.setTimeoutProvider(new CustomTimeoutProvider())
  *
  * export const queryClient = new QueryClient()
  * ```
  */
  setTimeoutProvider(provider) {
    if (true) {
      if (__privateGet(this, _providerCalled) && provider !== __privateGet(this, _provider)) console.error(`[timeoutManager]: Switching provider after calls to previous provider might result in unexpected behavior.`, {
        previous: __privateGet(this, _provider),
        provider
      });
    }
    __privateSet(this, _provider, provider);
    if (true) __privateSet(this, _providerCalled, false);
  }
  /**
  * `setTimeout` schedules a callback to run after approximately `delay`
  * milliseconds, like the global `setTimeout` function. The callback can be
  * canceled with `clearTimeout`.
  *
  * It returns a timer ID, which may be a number or an object that can be
  * coerced to a number via `Symbol.toPrimitive`.
  * @param callback - The function to call when the timeout elapses.
  * @param delay - The time to wait before calling `callback`, in milliseconds.
  * @returns The timer ID, to pass to {@link TimeoutManager#clearTimeout}.
  * @example
  * ```ts
  * import { timeoutManager } from '@tanstack/query-core'
  *
  * const timeoutId = timeoutManager.setTimeout(
  *   () => console.log('ran at:', new Date()),
  *   1000,
  * )
  *
  * const timeoutIdNumber: number = Number(timeoutId)
  * ```
  */
  setTimeout(callback, delay) {
    if (true) __privateSet(this, _providerCalled, true);
    return __privateGet(this, _provider).setTimeout(callback, delay);
  }
  /**
  * `clearTimeout` cancels a timeout callback scheduled with `setTimeout`,
  * like the global `clearTimeout` function. It should be called with a
  * timer ID returned by `setTimeout`.
  * @param timeoutId - The timer ID returned by `setTimeout`, or `undefined`.
  * @example
  * ```ts
  * import { timeoutManager } from '@tanstack/query-core'
  *
  * const timeoutId = timeoutManager.setTimeout(
  *   () => console.log('ran at:', new Date()),
  *   1000,
  * )
  *
  * timeoutManager.clearTimeout(timeoutId)
  * ```
  */
  clearTimeout(timeoutId) {
    __privateGet(this, _provider).clearTimeout(timeoutId);
  }
  /**
  * `setInterval` schedules a callback to be called approximately every
  * `delay` milliseconds, like the global `setInterval` function.
  *
  * Like `setTimeout`, it returns a timer ID, which may be a number or an
  * object that can be coerced to a number via `Symbol.toPrimitive`.
  * @param callback - The function to call on every interval.
  * @param delay - The time between calls, in milliseconds.
  * @returns The timer ID, to pass to {@link TimeoutManager#clearInterval}.
  * @example
  * ```ts
  * import { timeoutManager } from '@tanstack/query-core'
  *
  * const intervalId = timeoutManager.setInterval(
  *   () => console.log('ran at:', new Date()),
  *   1000,
  * )
  * ```
  */
  setInterval(callback, delay) {
    if (true) __privateSet(this, _providerCalled, true);
    return __privateGet(this, _provider).setInterval(callback, delay);
  }
  /**
  * `clearInterval` can be used to cancel an interval, like the global
  * `clearInterval` function. It should be called with an interval ID
  * returned by `setInterval`.
  * @param intervalId - The timer ID returned by `setInterval`, or `undefined`.
  * @example
  * ```ts
  * import { timeoutManager } from '@tanstack/query-core'
  *
  * const intervalId = timeoutManager.setInterval(
  *   () => console.log('ran at:', new Date()),
  *   1000,
  * )
  *
  * timeoutManager.clearInterval(intervalId)
  * ```
  */
  clearInterval(intervalId) {
    __privateGet(this, _provider).clearInterval(intervalId);
  }
}, _provider = new WeakMap(), _providerCalled = new WeakMap(), _a2);
var timeoutManager = new TimeoutManager();
function systemSetTimeoutZero(callback) {
  setTimeout(callback, 0);
}

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/utils.js
var isServer = typeof window === "undefined" || "Deno" in globalThis;
function noop() {
}
function functionalUpdate(updater, input) {
  return typeof updater === "function" ? updater(input) : updater;
}
function isValidTimeout(value) {
  return typeof value === "number" && value >= 0 && value !== Infinity;
}
function timeUntilStale(updatedAt, staleTime) {
  return Math.max(updatedAt + (staleTime || 0) - Date.now(), 0);
}
function resolveQueryValue(value, query) {
  return typeof value === "function" ? value(query) : value;
}
function matchQuery(filters, query) {
  const { type = "all", exact, fetchStatus, predicate, queryKey, stale } = filters;
  if (queryKey) {
    if (exact) {
      if (query.queryHash !== hashQueryKeyByOptions(queryKey, query.options)) return false;
    } else if (!partialMatchKey(query.queryKey, queryKey)) return false;
  }
  if (type !== "all") {
    const isActive = query.isActive();
    if (type === "active" && !isActive) return false;
    if (type === "inactive" && isActive) return false;
  }
  if (typeof stale === "boolean" && query.isStale() !== stale) return false;
  if (fetchStatus && fetchStatus !== query.state.fetchStatus) return false;
  if (predicate && !predicate(query)) return false;
  return true;
}
function matchMutation(filters, mutation) {
  const { exact, status, predicate, mutationKey } = filters;
  if (mutationKey) {
    if (!mutation.options.mutationKey) return false;
    if (exact) {
      if (hashKey(mutation.options.mutationKey) !== hashKey(mutationKey)) return false;
    } else if (!partialMatchKey(mutation.options.mutationKey, mutationKey)) return false;
  }
  if (status && mutation.state.status !== status) return false;
  if (predicate && !predicate(mutation)) return false;
  return true;
}
function hashQueryKeyByOptions(queryKey, options) {
  return ((options == null ? void 0 : options.queryKeyHashFn) || hashKey)(queryKey);
}
function hashKey(queryKey) {
  return JSON.stringify(queryKey, (_, val) => isPlainObject(val) ? Object.keys(val).sort().reduce((result, key) => {
    result[key] = val[key];
    return result;
  }, {}) : val);
}
function partialMatchKey(a, b) {
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (a && b && typeof a === "object" && typeof b === "object") {
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (b.length > a.length) return false;
      for (let i = 0; i < b.length; i++) if (!partialMatchKey(a[i], b[i])) return false;
      return true;
    }
    const bKeys = Object.keys(b);
    for (const key of bKeys) if (!partialMatchKey(a[key], b[key])) return false;
    return true;
  }
  return false;
}
var hasOwn = Object.prototype.hasOwnProperty;
function replaceEqualDeep(a, b, depth = 0) {
  if (a === b) return a;
  if (depth > 500) return b;
  const array = isPlainArray(a) && isPlainArray(b);
  if (!array && !(isPlainObject(a) && isPlainObject(b))) return b;
  const aSize = (array ? a : Object.keys(a)).length;
  const bItems = array ? b : Object.keys(b);
  const bSize = bItems.length;
  const copy = array ? new Array(bSize) : {};
  let equalItems = 0;
  for (let i = 0; i < bSize; i++) {
    const key = array ? i : bItems[i];
    const aItem = a[key];
    const bItem = b[key];
    if (aItem === bItem) {
      copy[key] = aItem;
      if (array ? i < aSize : hasOwn.call(a, key)) equalItems++;
      continue;
    }
    if (aItem === null || bItem === null || typeof aItem !== "object" || typeof bItem !== "object") {
      copy[key] = bItem;
      continue;
    }
    const v = replaceEqualDeep(aItem, bItem, depth + 1);
    copy[key] = v;
    if (v === aItem) equalItems++;
  }
  return aSize === bSize && equalItems === aSize ? a : copy;
}
function shallowEqualObjects(a, b) {
  if (!b || Object.keys(a).length !== Object.keys(b).length) return false;
  for (const key of Object.keys(a)) if (!hasOwn.call(b, key) || a[key] !== b[key]) return false;
  return true;
}
function isPlainArray(value) {
  return Array.isArray(value) && value.length === Object.keys(value).length;
}
function isPlainObject(o) {
  if (!hasObjectPrototype(o)) return false;
  const objectPrototype = Object.getPrototypeOf(o);
  const ctor = objectPrototype == null ? void 0 : objectPrototype.constructor;
  if (ctor === void 0) return true;
  if (typeof ctor !== "function") return false;
  const prot = ctor.prototype;
  if (!hasObjectPrototype(prot)) return false;
  if (!prot.hasOwnProperty("isPrototypeOf")) return false;
  if (objectPrototype !== Object.prototype) return false;
  return true;
}
function hasObjectPrototype(o) {
  return Object.prototype.toString.call(o) === "[object Object]";
}
function sleep(timeout) {
  return new Promise((resolve) => {
    timeoutManager.setTimeout(resolve, timeout);
  });
}
function replaceData(prevData, data, options) {
  if (typeof options.structuralSharing === "function") return options.structuralSharing(prevData, data);
  else if (options.structuralSharing !== false) {
    if (true) try {
      return replaceEqualDeep(prevData, data);
    } catch (error) {
      console.error(`Structural sharing requires data to be JSON serializable. To fix this, turn off structuralSharing or return JSON-serializable data from your queryFn. [${options.queryHash}]: ${error}`);
      throw error;
    }
    return replaceEqualDeep(prevData, data);
  }
  return data;
}
function keepPreviousData(previousData) {
  return previousData;
}
function addToArray(items, item, max, prepend) {
  const newItems = prepend ? [item, ...items] : [...items, item];
  if (max && newItems.length > max) return prepend ? newItems.slice(0, max) : newItems.slice(-max);
  return newItems;
}
var skipToken = Symbol();
function ensureQueryFn(options, fetchOptions) {
  if (true) {
    if (options.queryFn === skipToken) console.error(`Attempted to invoke queryFn when set to skipToken. This is likely a configuration error. Query hash: '${options.queryHash}'`);
  }
  if (!options.queryFn && (fetchOptions == null ? void 0 : fetchOptions.initialPromise)) return () => fetchOptions.initialPromise;
  if (!options.queryFn || options.queryFn === skipToken) return () => Promise.reject(new Error(`Missing queryFn: '${options.queryHash}'`));
  return options.queryFn;
}
function shouldThrowError(throwOnError, params) {
  if (typeof throwOnError === "function") return throwOnError(...params);
  return !!throwOnError;
}
var fetchSignal = Symbol();
function addConsumeAwareSignal(object2, getSignal, onCancelled, internalSignal) {
  let consumed = false;
  let signal;
  Object.defineProperties(object2, {
    [fetchSignal]: { value: internalSignal },
    signal: {
      enumerable: true,
      get: () => {
        signal ?? (signal = getSignal());
        if (consumed) return signal;
        consumed = true;
        if (signal.aborted) onCancelled();
        else signal.addEventListener("abort", onCancelled, { once: true });
        return signal;
      }
    }
  });
  return object2;
}

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/environmentManager.js
var isServerFn = () => isServer;
var isServer2 = () => isServerFn();

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/infiniteQueryBehavior.js
function infiniteQueryBehavior(pages) {
  return { onFetch: (context, query) => {
    var _a13, _b, _c, _d, _e;
    const options = context.options;
    const direction = (_c = (_b = (_a13 = context.fetchOptions) == null ? void 0 : _a13.meta) == null ? void 0 : _b.fetchMore) == null ? void 0 : _c.direction;
    const oldPages = ((_d = context.state.data) == null ? void 0 : _d.pages) || [];
    const oldPageParams = ((_e = context.state.data) == null ? void 0 : _e.pageParams) || [];
    let result = {
      pages: [],
      pageParams: []
    };
    let currentPage = 0;
    const fetchFn = async () => {
      let cancelled = false;
      const signalContext = context;
      const addSignalProperty = (object2) => {
        addConsumeAwareSignal(object2, () => context.signal, () => cancelled = true, signalContext[fetchSignal]);
      };
      const queryFn = ensureQueryFn(context.options, context.fetchOptions);
      const fetchPage = async (data, param, previous) => {
        if (cancelled) return Promise.reject(context.signal.reason);
        if (param == null && data.pages.length) return Promise.resolve(data);
        const createQueryFnContext = () => {
          const queryFnContext2 = {
            client: context.client,
            queryKey: context.queryKey,
            pageParam: param,
            direction: previous ? "backward" : "forward",
            meta: context.options.meta
          };
          addSignalProperty(queryFnContext2);
          return queryFnContext2;
        };
        const queryFnContext = createQueryFnContext();
        const page = await queryFn(queryFnContext);
        const { maxPages } = context.options;
        return {
          pages: addToArray(data.pages, page, maxPages, previous),
          pageParams: addToArray(data.pageParams, param, maxPages, previous)
        };
      };
      if (direction && oldPages.length) {
        const previous = direction === "backward";
        const pageParamFn = previous ? getPreviousPageParam : getNextPageParam;
        const oldData = {
          pages: oldPages,
          pageParams: oldPageParams
        };
        result = await fetchPage(oldData, pageParamFn(options, oldData), previous);
      } else {
        const remainingPages = pages ?? oldPages.length;
        do {
          const param = currentPage === 0 ? oldPageParams[0] === void 0 ? options.initialPageParam : oldPageParams[0] : getNextPageParam(options, result);
          if (currentPage > 0 && param == null) break;
          result = await fetchPage(result, param);
          currentPage++;
        } while (currentPage < remainingPages);
      }
      return result;
    };
    if (context.options.persister) context.fetchFn = () => {
      var _a14, _b2;
      return (_b2 = (_a14 = context.options).persister) == null ? void 0 : _b2.call(_a14, fetchFn, {
        client: context.client,
        queryKey: context.queryKey,
        meta: context.options.meta,
        signal: context.signal
      }, query);
    };
    else context.fetchFn = fetchFn;
  } };
}
function getNextPageParam(options, { pages, pageParams }) {
  const lastIndex = pages.length - 1;
  return pages.length > 0 ? options.getNextPageParam(pages[lastIndex], pages, pageParams[lastIndex], pageParams) : void 0;
}
function getPreviousPageParam(options, { pages, pageParams }) {
  var _a13;
  return pages.length > 0 ? (_a13 = options.getPreviousPageParam) == null ? void 0 : _a13.call(options, pages[0], pages, pageParams[0], pageParams) : void 0;
}
function hasNextPage(options, data) {
  if (!data) return false;
  return getNextPageParam(options, data) != null;
}
function hasPreviousPage(options, data) {
  if (!data || !options.getPreviousPageParam) return false;
  return getPreviousPageParam(options, data) != null;
}

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/notifyManager.js
var defaultScheduler = systemSetTimeoutZero;
function createNotifyManager() {
  let queue = [];
  let transactions = 0;
  let notifyFn = (callback) => {
    callback();
  };
  let batchNotifyFn = (callback) => {
    callback();
  };
  let scheduleFn = defaultScheduler;
  const schedule = (callback) => {
    if (transactions) queue.push(callback);
    else scheduleFn(() => {
      notifyFn(callback);
    });
  };
  const flush = () => {
    const originalQueue = queue;
    queue = [];
    if (originalQueue.length) scheduleFn(() => {
      batchNotifyFn(() => {
        originalQueue.forEach((callback) => {
          notifyFn(callback);
        });
      });
    });
  };
  return {
    /**
    * Batches all updates scheduled inside the passed callback.
    * This is mainly used internally to optimize query client updating.
    * Batches can be nested; the queue is only flushed once the outermost `batch` call finishes.
    * The return value of `callback` is passed through.
    * @param callback - The function to run in the batch.
    * @returns The return value of `callback`.
    */
    batch: (callback) => {
      let result;
      transactions++;
      try {
        result = callback();
      } finally {
        transactions--;
        if (!transactions) flush();
      }
      return result;
    },
    /**
    * All calls to the wrapped function will be batched.
    * @param callback - The function to wrap.
    * @returns A function that schedules a call to `callback` with the given arguments.
    */
    batchCalls: (callback) => {
      return (...args) => {
        schedule(() => {
          callback(...args);
        });
      };
    },
    /**
    * Schedules a function to be run on the next batch.
    * By default, the batch is run with a `setTimeout`, but this can be configured via `setScheduler`.
    */
    schedule,
    /**
    * Use this method to set a custom notify function.
    * This can be used to for example wrap notifications with `React.act` while running tests.
    * @param fn - Receives each notification callback and must call it.
    */
    setNotifyFunction: (fn) => {
      notifyFn = fn;
    },
    /**
    * Use this method to set a custom function to batch notifications together into a single tick.
    * Framework adapters use this to plug in their own batching primitive, so that a single query
    * update only triggers one re-render instead of one per subscriber.
    * @param fn - Receives a function that runs a batch of notifications and must call it.
    * @example
    * ```ts
    * import { notifyManager } from '@tanstack/query-core'
    * import { batch } from 'solid-js'
    *
    * notifyManager.setBatchNotifyFunction(batch)
    * ```
    */
    setBatchNotifyFunction: (fn) => {
      batchNotifyFn = fn;
    },
    /**
    * Configures a custom callback that schedules when the next batch runs.
    * The default behavior is `setTimeout(callback, 0)`.
    * @param fn - Receives a callback that runs the next batch, and schedules it.
    * @example
    * ```ts
    * import { notifyManager } from '@tanstack/query-core'
    *
    * // Schedule batches in the next microtask
    * notifyManager.setScheduler(queueMicrotask)
    *
    * // Schedule batches before the next frame is rendered
    * notifyManager.setScheduler(requestAnimationFrame)
    *
    * // Schedule batches some time in the future
    * notifyManager.setScheduler((cb) => setTimeout(cb, 10))
    * ```
    */
    setScheduler: (fn) => {
      scheduleFn = fn;
    }
  };
}
var notifyManager = createNotifyManager();

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/removable.js
var _gcTimeout, _a3;
var Removable = (_a3 = class {
  constructor() {
    __privateAdd(this, _gcTimeout);
  }
  /**
  * Clears the pending garbage collection timeout, so the entry is no longer scheduled for removal.
  * A subclass may override this to release what it holds on to as well — `Query` also cancels any
  * in-flight fetch.
  */
  destroy() {
    this.clearGcTimeout();
  }
  /**
  * Schedules the entry to be removed from its cache after `gcTime`, replacing any timeout scheduled
  * before. Nothing is scheduled if `gcTime` is `Infinity`.
  */
  scheduleGc() {
    this.clearGcTimeout();
    if (isValidTimeout(this.gcTime)) __privateSet(this, _gcTimeout, timeoutManager.setTimeout(() => {
      this.optionalRemove();
    }, this.gcTime));
  }
  /**
  * Updates `gcTime`, keeping the longest one seen so far. Without a value, it defaults to 5 minutes
  * on the client and `Infinity` on the server.
  * @param newGcTime - The `gcTime` from the latest options, if any.
  */
  updateGcTime(newGcTime) {
    this.gcTime = Math.max(this.gcTime || 0, newGcTime ?? (isServer2() ? Infinity : 3e5));
  }
  /**
  * Cancels the scheduled removal, if there is one.
  */
  clearGcTimeout() {
    if (__privateGet(this, _gcTimeout) !== void 0) {
      timeoutManager.clearTimeout(__privateGet(this, _gcTimeout));
      __privateSet(this, _gcTimeout, void 0);
    }
  }
}, _gcTimeout = new WeakMap(), _a3);

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/onlineManager.js
var _online, _cleanup2, _setup2, _a4;
var OnlineManager = (_a4 = class extends Subscribable {
  constructor() {
    super();
    __privateAdd(this, _online, true);
    __privateAdd(this, _cleanup2);
    __privateAdd(this, _setup2);
    __privateSet(this, _setup2, (onOnline) => {
      if (typeof window !== "undefined" && window.addEventListener) {
        const onlineListener = () => onOnline(true);
        const offlineListener = () => onOnline(false);
        window.addEventListener("online", onlineListener, false);
        window.addEventListener("offline", offlineListener, false);
        return () => {
          window.removeEventListener("online", onlineListener);
          window.removeEventListener("offline", offlineListener);
        };
      }
    });
  }
  onSubscribe() {
    if (!__privateGet(this, _cleanup2)) this.setEventListener(__privateGet(this, _setup2));
  }
  onUnsubscribe() {
    var _a13;
    if (!this.hasListeners()) {
      (_a13 = __privateGet(this, _cleanup2)) == null ? void 0 : _a13.call(this);
      __privateSet(this, _cleanup2, void 0);
    }
  }
  /**
  * `setEventListener` can be used to set a custom event listener that will
  * be used to determine the online state. The provided `setup` function
  * receives a `setOnline` callback that should be called with a `boolean`
  * whenever the online state changes.
  * @param setup - Receives the `setOnline` callback, registers the event listener, and may return
  * a cleanup function that is called when the listener is replaced or no longer needed.
  * @example
  * ```ts
  * import NetInfo from '@react-native-community/netinfo'
  * import { onlineManager } from '@tanstack/query-core'
  *
  * onlineManager.setEventListener((setOnline) => {
  *   return NetInfo.addEventListener((state) => {
  *     setOnline(!!state.isConnected)
  *   })
  * })
  * ```
  */
  setEventListener(setup) {
    var _a13;
    __privateSet(this, _setup2, setup);
    (_a13 = __privateGet(this, _cleanup2)) == null ? void 0 : _a13.call(this);
    __privateSet(this, _cleanup2, setup(this.setOnline.bind(this)));
  }
  /**
  * `setOnline` can be used to manually set the online state.
  * @param online - The online state.
  * @example
  * ```ts
  * import { onlineManager } from '@tanstack/query-core'
  *
  * // Set to online
  * onlineManager.setOnline(true)
  *
  * // Set to offline
  * onlineManager.setOnline(false)
  * ```
  */
  setOnline(online) {
    if (__privateGet(this, _online) !== online) {
      __privateSet(this, _online, online);
      this.listeners.forEach((listener) => {
        listener(online);
      });
    }
  }
  /**
  * `isOnline` can be used to get the current online state.
  * @returns `true` if online.
  */
  isOnline() {
    return __privateGet(this, _online);
  }
}, _online = new WeakMap(), _cleanup2 = new WeakMap(), _setup2 = new WeakMap(), _a4);
var onlineManager = new OnlineManager();

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/retryer.js
function defaultRetryDelay(failureCount) {
  return Math.min(1e3 * 2 ** failureCount, 3e4);
}
function canFetch(networkMode) {
  return (networkMode ?? "online") === "online" ? onlineManager.isOnline() : true;
}
var CancelledError = class extends Error {
  constructor(options) {
    super("CancelledError");
    this.revert = options == null ? void 0 : options.revert;
    this.silent = options == null ? void 0 : options.silent;
  }
};
function createRetryer(config) {
  let isRetryCancelled = false;
  let failureCount = 0;
  let continueFn;
  let status = "pending";
  let promiseResolve;
  let promiseReject;
  const promise = new Promise((resolve2, reject2) => {
    promiseResolve = resolve2;
    promiseReject = reject2;
  });
  promise.catch(noop);
  const isResolved = () => status !== "pending";
  const cancel = (cancelOptions) => {
    var _a13;
    if (!isResolved()) {
      const error = new CancelledError(cancelOptions);
      reject(error);
      (_a13 = config.onCancel) == null ? void 0 : _a13.call(config, error);
    }
  };
  const cancelRetry = () => {
    isRetryCancelled = true;
  };
  const continueRetry = () => {
    isRetryCancelled = false;
  };
  const canContinue = () => focusManager.isFocused() && (config.networkMode === "always" || onlineManager.isOnline()) && config.canRun();
  const canStart = () => canFetch(config.networkMode) && config.canRun();
  const resolve = (value) => {
    if (!isResolved()) {
      continueFn == null ? void 0 : continueFn();
      status = "resolved";
      promiseResolve(value);
    }
  };
  const reject = (value) => {
    if (!isResolved()) {
      continueFn == null ? void 0 : continueFn();
      status = "rejected";
      promiseReject(value);
    }
  };
  const pause = (canResume) => {
    return new Promise((continueResolve) => {
      var _a13;
      continueFn = (value) => {
        if (isResolved() || canResume()) continueResolve(value);
      };
      (_a13 = config.onPause) == null ? void 0 : _a13.call(config);
    }).then(() => {
      var _a13;
      continueFn = void 0;
      if (!isResolved()) (_a13 = config.onContinue) == null ? void 0 : _a13.call(config);
    });
  };
  const run = () => {
    if (isResolved()) return;
    let promiseOrValue;
    const initialPromise = failureCount === 0 ? config.initialPromise : void 0;
    try {
      promiseOrValue = initialPromise ?? config.fn();
    } catch (error) {
      promiseOrValue = Promise.reject(error);
    }
    Promise.resolve(promiseOrValue).then(resolve).catch((error) => {
      var _a13;
      if (isResolved()) return;
      const retry = config.retry ?? (isServer2() ? 0 : 3);
      const retryDelay = config.retryDelay ?? defaultRetryDelay;
      const delay = typeof retryDelay === "function" ? retryDelay(failureCount, error) : retryDelay;
      const shouldRetry = retry === true || typeof retry === "number" && failureCount < retry || typeof retry === "function" && retry(failureCount, error);
      if (isRetryCancelled || !shouldRetry) {
        reject(error);
        return;
      }
      failureCount++;
      (_a13 = config.onFail) == null ? void 0 : _a13.call(config, failureCount, error);
      sleep(delay).then(() => {
        return isResolved() || canContinue() ? void 0 : pause(canContinue);
      }).then(() => {
        if (isRetryCancelled) reject(error);
        else run();
      });
    });
  };
  return {
    promise,
    status: () => status,
    cancel,
    continue: () => {
      continueFn == null ? void 0 : continueFn();
      return promise;
    },
    cancelRetry,
    continueRetry,
    canStart,
    start: () => {
      if (canStart()) run();
      else pause(canStart).then(run);
      return promise;
    }
  };
}

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/query.js
var _queryType, _initialState, _revertState, _cache, _client, _retryer, _fetchPromise, _defaultOptions, _abortSignalConsumed, _Query_instances, scheduleGcIfCached_fn, dispatch_fn, _a5;
var Query = (_a5 = class extends Removable {
  constructor(config) {
    super();
    __privateAdd(this, _Query_instances);
    __privateAdd(this, _queryType);
    __privateAdd(this, _initialState);
    __privateAdd(this, _revertState);
    __privateAdd(this, _cache);
    __privateAdd(this, _client);
    __privateAdd(this, _retryer);
    __privateAdd(this, _fetchPromise);
    __privateAdd(this, _defaultOptions);
    __privateAdd(this, _abortSignalConsumed);
    __privateSet(this, _abortSignalConsumed, false);
    __privateSet(this, _defaultOptions, config.defaultOptions);
    this.setOptions(config.options);
    this.observers = [];
    __privateSet(this, _client, config.client);
    __privateSet(this, _cache, __privateGet(this, _client).getQueryCache());
    this.queryKey = config.queryKey;
    this.queryHash = config.queryHash;
    __privateSet(this, _initialState, getDefaultState(this.options));
    this.state = config.state ?? __privateGet(this, _initialState);
    this.scheduleGc();
  }
  /**
  * The `meta` object passed in the query's options, if any.
  * @returns The query's `meta`, or `undefined` if none was set.
  */
  get meta() {
    return this.options.meta;
  }
  /**
  * `'infinite'` for an infinite query, otherwise `undefined`.
  * @internal
  * @returns The type of the query, set from the `_type` option (e.g. `'infinite'`).
  */
  get queryType() {
    return __privateGet(this, _queryType);
  }
  /**
  * The promise for the currently in-flight fetch, if the query is fetching.
  * `undefined` when the query is not fetching.
  * @returns The promise of the in-flight fetch, or `undefined`.
  */
  get promise() {
    var _a13;
    return (_a13 = __privateGet(this, _retryer)) == null ? void 0 : _a13.promise;
  }
  /**
  * Replaces the query's options and applies their `gcTime`. If the query has no data yet, it gets
  * the `initialData` from the new options, if any.
  * @internal
  * @param options - The new query options, merged on top of the query's default options.
  */
  setOptions(options) {
    this.options = {
      ...__privateGet(this, _defaultOptions),
      ...options
    };
    if (options == null ? void 0 : options._type) __privateSet(this, _queryType, options._type);
    this.updateGcTime(this.options.gcTime);
    if (this.state && this.state.data === void 0) {
      const defaultState = getDefaultState(this.options);
      if (defaultState.data !== void 0) {
        this.setState(successState(defaultState.data, defaultState.dataUpdatedAt));
        __privateSet(this, _initialState, defaultState);
      }
    }
  }
  optionalRemove() {
    if (!this.observers.length && this.state.fetchStatus === "idle") __privateGet(this, _cache).remove(this);
  }
  /**
  * Writes new data to the query and marks it as successfully fetched.
  * @internal
  * @param newData - The data to write. Structural sharing with the current data is applied.
  * @param options - Set `updatedAt` to override the timestamp, and `manual` to mark the write as
  * manual (e.g. from `queryClient.setQueryData`).
  * @returns The data that was written.
  */
  setData(newData, options) {
    const data = replaceData(this.state.data, newData, this.options);
    __privateMethod(this, _Query_instances, dispatch_fn).call(this, {
      data,
      type: "success",
      dataUpdatedAt: options == null ? void 0 : options.updatedAt,
      manual: options == null ? void 0 : options.manual
    });
    return data;
  }
  /**
  * Merges the given partial state directly into this query's state, notifying observers. Used
  * by persistence and broadcast plugins to restore a state snapshot, and by devtools to let a
  * user manually trigger a loading/error state or edit the cached data.
  * @param state - The partial state to merge into the query's state.
  */
  setState(state) {
    __privateMethod(this, _Query_instances, dispatch_fn).call(this, {
      type: "setState",
      state
    });
  }
  /**
  * Cancels the query's currently in-flight fetch, if any.
  * - Returns a promise that resolves once the cancellation has settled.
  * - If no fetch is in progress, resolves immediately.
  * @param options - Set `revert` to restore the state from before the fetch started, and `silent`
  * to suppress the cancellation error when a new fetch replaces the cancelled one.
  * @returns A promise that resolves once the cancellation has settled.
  * @example
  * ```ts
  * await query.cancel()
  * ```
  */
  cancel(options) {
    var _a13, _b;
    const promise = (_a13 = __privateGet(this, _retryer)) == null ? void 0 : _a13.promise;
    (_b = __privateGet(this, _retryer)) == null ? void 0 : _b.cancel(options);
    return promise ? promise.then(noop).catch(noop) : Promise.resolve();
  }
  /**
  * Silently cancels any in-flight fetch, then clears the query's garbage
  * collection timeout. Called by `QueryCache` when the query is removed from
  * the cache.
  * @see {@link Query#cancel}
  */
  destroy() {
    this.cancel({ silent: true });
    super.destroy();
  }
  /**
  * The state the query was created with.
  * @internal
  * @returns The state the query had when it was first created, used by {@link Query#reset}.
  */
  get resetState() {
    return __privateGet(this, _initialState);
  }
  /**
  * Resets the query back to its initial state (the state it had when it was
  * first created, e.g. any `initialData`), destroying it first to cancel any
  * in-flight fetch.
  */
  reset() {
    this.destroy();
    this.setState(this.resetState);
  }
  /**
  * Returns `true` if the query has at least one observer for which `enabled`
  * does not resolve to `false`.
  * @returns `true` if the query has an enabled observer.
  */
  isActive() {
    return this.observers.some((observer) => resolveQueryValue(observer.options.enabled, this) !== false);
  }
  /**
  * Returns `true` if the query is disabled, meaning it will not fetch
  * automatically.
  * - If the query has observers, it is disabled when none of them are active
  *   (see `isActive`).
  * - If the query has no observers, it is disabled when its `queryFn` is
  *   `skipToken` or it has never been fetched.
  * @returns `true` if the query is disabled.
  */
  isDisabled() {
    if (this.getObserversCount() > 0) return !this.isActive();
    return this.options.queryFn === skipToken || !this.isFetched();
  }
  /**
  * Returns `true` if the query has been fetched, i.e. it has resolved with
  * either data or an error at least once.
  * @returns `true` if the query has been fetched.
  */
  isFetched() {
    return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
  }
  /**
  * Returns `true` if the query has data and at least one observer configured with
  * `staleTime: 'static'`, meaning it is treated as never stale.
  * @returns `true` if the query is static.
  */
  isStatic() {
    if (this.state.data === void 0) return false;
    if (this.getObserversCount() > 0) return this.observers.some((observer) => resolveQueryValue(observer.options.staleTime, this) === "static");
    return false;
  }
  /**
  * Returns `true` if the query is stale.
  * - If the query has observers, defers to whether any observer's current
  *   result reports `isStale` (which accounts for each observer's own
  *   `staleTime` and `enabled` state).
  * - If the query has no observers, it is considered stale when it has no
  *   data or has been invalidated.
  * @returns `true` if the query is stale.
  * @see {@link Query#isStaleByTime}
  * @example
  * ```ts
  * if (query.isStale()) {
  *   // refetch or otherwise treat the cached data as outdated
  * }
  * ```
  */
  isStale() {
    if (this.getObserversCount() > 0) return this.observers.some((observer) => observer.getCurrentResult().isStale);
    return this.state.data === void 0 || this.state.isInvalidated;
  }
  /**
  * Returns `true` if the query's data is stale relative to the given
  * `staleTime` (defaults to `0`).
  * - A query with no data is always stale.
  * - `staleTime: 'static'` is never stale.
  * - An invalidated query is always stale.
  * - Otherwise, staleness is based on elapsed time since `dataUpdatedAt`.
  * @param staleTime - The time, in milliseconds, after which data is considered stale, or
  * `'static'` to never treat existing data as stale. A query without data is stale either way.
  * @returns `true` if the query's data is stale.
  * @see {@link Query#isStale}
  * @example
  * ```ts
  * const isStale = query.isStaleByTime(60 * 1000)
  * ```
  */
  isStaleByTime(staleTime = 0) {
    if (this.state.data === void 0) return true;
    if (staleTime === "static") return false;
    if (this.state.isInvalidated) return true;
    return !timeUntilStale(this.state.dataUpdatedAt, staleTime);
  }
  /**
  * Refetches the query when the window regains focus, if an observer wants that, and continues a
  * paused fetch.
  * @internal
  */
  onFocus() {
    var _a13, _b;
    (_a13 = this.observers.find((x) => x.shouldFetchOnWindowFocus())) == null ? void 0 : _a13.refetch({ cancelRefetch: false });
    (_b = __privateGet(this, _retryer)) == null ? void 0 : _b.continue();
  }
  /**
  * Refetches the query when the app reconnects, if an observer wants that, and continues a paused
  * fetch.
  * @internal
  */
  onOnline() {
    var _a13, _b;
    (_a13 = this.observers.find((x) => x.shouldFetchOnReconnect())) == null ? void 0 : _a13.refetch({ cancelRefetch: false });
    (_b = __privateGet(this, _retryer)) == null ? void 0 : _b.continue();
  }
  /**
  * Subscribes an observer to the query and stops its garbage collection.
  * @internal
  * @param observer - The observer to add. Adding an observer that is already subscribed does
  * nothing.
  */
  addObserver(observer) {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
      this.clearGcTimeout();
      __privateGet(this, _cache).notify({
        type: "observerAdded",
        query: this,
        observer
      });
    }
  }
  /**
  * Unsubscribes an observer from the query.
  * @internal
  * @param observer - The observer to remove. When the last observer is removed, the in-flight
  * fetch is cancelled if its abort signal was consumed (otherwise only its retries are stopped),
  * and garbage collection is scheduled if the query is still in the cache.
  */
  removeObserver(observer) {
    const index = this.observers.indexOf(observer);
    if (index !== -1) {
      this.observers.splice(index, 1);
      if (!this.observers.length) {
        if (__privateGet(this, _retryer)) {
          if (__privateGet(this, _abortSignalConsumed) || this.state.fetchStatus === "paused" && this.state.status === "pending") __privateGet(this, _retryer).cancel({ revert: true });
          else __privateGet(this, _retryer).cancelRetry();
        }
        __privateMethod(this, _Query_instances, scheduleGcIfCached_fn).call(this);
      }
      __privateGet(this, _cache).notify({
        type: "observerRemoved",
        query: this,
        observer
      });
    }
  }
  /**
  * Returns the number of observers currently subscribed to this query.
  * @returns The number of observers.
  * @example
  * ```ts
  * if (query.getObserversCount() === 0) {
  *   // no component is currently watching this query
  * }
  * ```
  */
  getObserversCount() {
    return this.observers.length;
  }
  /**
  * Marks the query as invalidated, unless it is already invalidated. This
  * updates `state.isInvalidated` and notifies observers, but does not by
  * itself trigger a refetch.
  * @example
  * ```ts
  * query.invalidate()
  * ```
  */
  invalidate() {
    if (!this.state.isInvalidated) __privateMethod(this, _Query_instances, dispatch_fn).call(this, { type: "invalidate" });
  }
  /**
  * Fetches the query, i.e. runs its `queryFn` (through any configured
  * retryer/behavior) and updates the query's state with the result.
  * - If a fetch is already in flight, returns its promise instead of
  *   starting a new one, unless `fetchOptions.cancelRefetch` is set and the
  *   query already has data, in which case the current fetch is silently
  *   cancelled first.
  * - If `options` is passed, it replaces the query's current options
  *   before fetching.
  * @param options - Query options that replace the query's current options before fetching. They
  * are not applied when an in-flight fetch is reused.
  * @param fetchOptions - Set `cancelRefetch` to cancel an in-flight fetch first (only if the query
  * already has data), and `meta` to pass extra information to the query's behavior.
  * @returns A promise that resolves with the fetched data, or rejects with the fetch error. If the
  * fetch is cancelled with `revert` while the query has data, it resolves with the restored data
  * instead.
  */
  async fetch(options, fetchOptions) {
    var _a13, _b, _c, _d;
    if (this.state.fetchStatus !== "idle" && ((_a13 = __privateGet(this, _retryer)) == null ? void 0 : _a13.status()) !== "rejected") {
      if (this.state.data !== void 0 && (fetchOptions == null ? void 0 : fetchOptions.cancelRefetch)) this.cancel({ silent: true });
      else if (__privateGet(this, _retryer) && __privateGet(this, _fetchPromise)) {
        __privateGet(this, _retryer).continueRetry();
        return __privateGet(this, _fetchPromise);
      }
    }
    if (options) this.setOptions(options);
    if (!this.options.queryFn) {
      const observer = this.observers.find((x) => x.options.queryFn);
      if (observer) this.setOptions(observer.options);
    }
    if (true) {
      if (!Array.isArray(this.options.queryKey)) console.error(`As of v4, queryKey needs to be an Array. If you are using a string like 'repoData', please change it to an Array, e.g. ['repoData']`);
    }
    const abortController = new AbortController();
    const addSignalProperty = (object2) => {
      Object.defineProperties(object2, {
        [fetchSignal]: {
          value: abortController.signal,
          enumerable: true
        },
        signal: {
          enumerable: true,
          get: () => {
            __privateSet(this, _abortSignalConsumed, true);
            return abortController.signal;
          }
        }
      });
    };
    const fetchFn = () => {
      const queryFn = ensureQueryFn(this.options, fetchOptions);
      const createQueryFnContext = () => {
        const queryFnContext2 = {
          client: __privateGet(this, _client),
          queryKey: this.queryKey,
          meta: this.meta
        };
        addSignalProperty(queryFnContext2);
        return queryFnContext2;
      };
      const queryFnContext = createQueryFnContext();
      __privateSet(this, _abortSignalConsumed, false);
      if (this.options.persister) return this.options.persister(queryFn, queryFnContext, this);
      return queryFn(queryFnContext);
    };
    const createFetchContext = () => {
      const context2 = {
        fetchOptions,
        options: this.options,
        queryKey: this.queryKey,
        client: __privateGet(this, _client),
        state: this.state,
        fetchFn
      };
      addSignalProperty(context2);
      return context2;
    };
    const context = createFetchContext();
    (_b = __privateGet(this, _queryType) === "infinite" ? infiniteQueryBehavior(this.options.pages) : this.options.behavior) == null ? void 0 : _b.onFetch(context, this);
    __privateSet(this, _revertState, this.state);
    if (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((_c = context.fetchOptions) == null ? void 0 : _c.meta)) __privateMethod(this, _Query_instances, dispatch_fn).call(this, {
      type: "fetch",
      meta: (_d = context.fetchOptions) == null ? void 0 : _d.meta
    });
    const retryer = __privateSet(this, _retryer, createRetryer({
      initialPromise: fetchOptions == null ? void 0 : fetchOptions.initialPromise,
      fn: context.fetchFn,
      onCancel: (error) => {
        if (error instanceof CancelledError && error.revert) this.setState({
          ...__privateGet(this, _revertState),
          fetchStatus: "idle"
        });
        abortController.abort();
      },
      onFail: (failureCount, error) => {
        __privateMethod(this, _Query_instances, dispatch_fn).call(this, {
          type: "failed",
          failureCount,
          error
        });
      },
      onPause: () => {
        __privateMethod(this, _Query_instances, dispatch_fn).call(this, { type: "pause" });
      },
      onContinue: () => {
        __privateMethod(this, _Query_instances, dispatch_fn).call(this, { type: "continue" });
      },
      retry: context.options.retry,
      retryDelay: context.options.retryDelay,
      networkMode: context.options.networkMode,
      canRun: () => true
    }));
    const fetchPromise = (async () => {
      var _a14, _b2, _c2, _d2, _e, _f, _g, _h;
      try {
        const data = await retryer.promise;
        if (data === void 0) {
          if (true) console.error(`Query data cannot be undefined. Please make sure to return a value other than undefined from your query function. Affected query key: ${this.queryHash}`);
          throw new Error(`${this.queryHash} data is undefined`);
        }
        this.setData(data);
        (_b2 = (_a14 = __privateGet(this, _cache).config).onSuccess) == null ? void 0 : _b2.call(_a14, data, this);
        (_d2 = (_c2 = __privateGet(this, _cache).config).onSettled) == null ? void 0 : _d2.call(_c2, data, this.state.error, this);
        return data;
      } catch (error) {
        if (error instanceof CancelledError) {
          if (error.silent) {
            if (__privateGet(this, _retryer) !== retryer && __privateGet(this, _fetchPromise)) return __privateGet(this, _fetchPromise);
            throw error;
          } else if (error.revert) {
            if (this.state.data === void 0) throw error;
            return this.state.data;
          }
        }
        __privateMethod(this, _Query_instances, dispatch_fn).call(this, {
          type: "error",
          error
        });
        (_f = (_e = __privateGet(this, _cache).config).onError) == null ? void 0 : _f.call(_e, error, this);
        (_h = (_g = __privateGet(this, _cache).config).onSettled) == null ? void 0 : _h.call(_g, this.state.data, error, this);
        throw error;
      } finally {
        if (__privateGet(this, _retryer) === retryer) {
          __privateSet(this, _retryer, void 0);
          __privateSet(this, _fetchPromise, void 0);
        }
        __privateMethod(this, _Query_instances, scheduleGcIfCached_fn).call(this);
      }
    })();
    __privateSet(this, _fetchPromise, fetchPromise);
    retryer.start();
    return fetchPromise;
  }
}, _queryType = new WeakMap(), _initialState = new WeakMap(), _revertState = new WeakMap(), _cache = new WeakMap(), _client = new WeakMap(), _retryer = new WeakMap(), _fetchPromise = new WeakMap(), _defaultOptions = new WeakMap(), _abortSignalConsumed = new WeakMap(), _Query_instances = new WeakSet(), scheduleGcIfCached_fn = function() {
  if (__privateGet(this, _cache).get(this.queryHash) === this) this.scheduleGc();
}, dispatch_fn = function(action) {
  const reducer = (state) => {
    switch (action.type) {
      case "failed":
        return {
          ...state,
          fetchFailureCount: action.failureCount,
          fetchFailureReason: action.error
        };
      case "pause":
        return {
          ...state,
          fetchStatus: "paused"
        };
      case "continue":
        return {
          ...state,
          fetchStatus: "fetching"
        };
      case "fetch":
        return {
          ...state,
          ...fetchState(state.data, this.options),
          fetchMeta: action.meta ?? null
        };
      case "success": {
        const newState = {
          ...state,
          ...successState(action.data, action.dataUpdatedAt),
          dataUpdateCount: state.dataUpdateCount + 1,
          ...!action.manual && {
            fetchStatus: "idle",
            fetchFailureCount: 0,
            fetchFailureReason: null
          }
        };
        __privateSet(this, _revertState, action.manual ? newState : void 0);
        return newState;
      }
      case "error": {
        const error = action.error;
        return {
          ...state,
          error,
          errorUpdateCount: state.errorUpdateCount + 1,
          errorUpdatedAt: Date.now(),
          fetchFailureCount: state.fetchFailureCount + 1,
          fetchFailureReason: error,
          fetchStatus: "idle",
          status: "error",
          isInvalidated: true
        };
      }
      case "invalidate":
        return {
          ...state,
          isInvalidated: true
        };
      case "setState":
        return {
          ...state,
          ...action.state
        };
    }
  };
  this.state = reducer(this.state);
  notifyManager.batch(() => {
    this.observers.slice().forEach((observer) => {
      observer.onQueryUpdate();
    });
    __privateGet(this, _cache).notify({
      query: this,
      type: "updated",
      action
    });
  });
}, _a5);
function fetchState(data, options) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: canFetch(options.networkMode) ? "fetching" : "paused",
    ...data === void 0 && {
      error: null,
      status: "pending"
    }
  };
}
function successState(data, dataUpdatedAt) {
  return {
    data,
    dataUpdatedAt: dataUpdatedAt ?? Date.now(),
    error: null,
    isInvalidated: false,
    status: "success"
  };
}
function getDefaultState(options) {
  const data = typeof options.initialData === "function" ? options.initialData() : options.initialData;
  const hasData = data !== void 0;
  const initialDataUpdatedAt = hasData ? typeof options.initialDataUpdatedAt === "function" ? options.initialDataUpdatedAt() : options.initialDataUpdatedAt : 0;
  return {
    data,
    dataUpdateCount: 0,
    dataUpdatedAt: hasData ? initialDataUpdatedAt ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: false,
    status: hasData ? "success" : "pending",
    fetchStatus: "idle"
  };
}

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/queryObserver.js
var _client2, _currentQuery, _currentQueryInitialState, _currentResult, _currentResultOptions, _selectError, _selectFn, _selectInput, _selectResult, _lastQueryWithDefinedData, _staleTimeoutId, _refetchIntervalId, _currentRefetchInterval, _trackedProps, _QueryObserver_instances, executeFetch_fn, shouldScheduleTimer_fn, updateStaleTimeout_fn, computeRefetchInterval_fn, updateRefetchInterval_fn, updateTimers_fn, clearStaleTimeout_fn, clearRefetchInterval_fn, updateQuery_fn, _a6;
var QueryObserver = (_a6 = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _QueryObserver_instances);
    __privateAdd(this, _client2);
    __privateAdd(this, _currentQuery);
    __privateAdd(this, _currentQueryInitialState);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentResultOptions);
    __privateAdd(this, _selectError);
    __privateAdd(this, _selectFn);
    __privateAdd(this, _selectInput);
    __privateAdd(this, _selectResult);
    __privateAdd(this, _lastQueryWithDefinedData);
    __privateAdd(this, _staleTimeoutId);
    __privateAdd(this, _refetchIntervalId);
    __privateAdd(this, _currentRefetchInterval);
    __privateAdd(this, _trackedProps, /* @__PURE__ */ new Set());
    this.options = options;
    __privateSet(this, _client2, client);
    __privateSet(this, _selectError, null);
    this.bindMethods();
    this.setOptions(options);
  }
  /**
  * Binds the methods of the result (`refetch`) to the observer, so they keep working when destructured
  * from it. Subclasses override it to bind their own result methods as well.
  */
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      __privateGet(this, _currentQuery).addObserver(this);
      if (shouldFetchOnMount(__privateGet(this, _currentQuery), this.options)) __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
      else this.updateResult();
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) this.destroy();
  }
  /**
  * Returns whether the observed query is currently stale and configured
  * (via the `refetchOnReconnect` option) to refetch when the network
  * reconnects.
  * @returns `true` if the observer should refetch the query on reconnect.
  */
  shouldFetchOnReconnect() {
    return shouldFetchOn(__privateGet(this, _currentQuery), this.options, this.options.refetchOnReconnect);
  }
  /**
  * Returns whether the observed query is currently stale and configured
  * (via the `refetchOnWindowFocus` option) to refetch when the window
  * regains focus.
  * @returns `true` if the observer should refetch the query on window focus.
  */
  shouldFetchOnWindowFocus() {
    return shouldFetchOn(__privateGet(this, _currentQuery), this.options, this.options.refetchOnWindowFocus);
  }
  /**
  * Stops observing the current query: clears all listeners, cancels the
  * stale and refetch-interval timers, and removes this observer from the
  * query it was observing.
  */
  destroy() {
    this.listeners = /* @__PURE__ */ new Set();
    __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
    __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
    __privateGet(this, _currentQuery).removeObserver(this);
  }
  /**
  * Updates the observer's options. This will re-resolve the query being
  * observed (switching to a different query if the `queryKey` changed),
  * trigger a fetch if the new options require one and the observer has
  * subscribers, recompute the current result, and reschedule the stale and
  * refetch-interval timers as needed.
  * @param options - The new observer options. They are defaulted with {@link
  * QueryClient#defaultQueryOptions} before being applied.
  * @throws {Error} If `enabled` is neither a boolean nor a function.
  * @example
  * ```ts
  * observer.setOptions({ queryKey: ['posts', 1], queryFn: () => fetchPost(1) })
  * // later: switch to a different query, reusing the same observer
  * observer.setOptions({ queryKey: ['posts', 2], queryFn: () => fetchPost(2) })
  * ```
  */
  setOptions(options) {
    const prevOptions = this.options;
    const prevQuery = __privateGet(this, _currentQuery);
    this.options = __privateGet(this, _client2).defaultQueryOptions(options);
    if (this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof resolveQueryValue(this.options.enabled, __privateGet(this, _currentQuery)) !== "boolean") throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");
    __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
    __privateGet(this, _currentQuery).setOptions(this.options);
    if (prevOptions._defaulted && !shallowEqualObjects(this.options, prevOptions)) __privateGet(this, _client2).getQueryCache().notify({
      type: "observerOptionsUpdated",
      query: __privateGet(this, _currentQuery),
      observer: this
    });
    const mounted = this.hasListeners();
    if (mounted && shouldFetchOptionally(__privateGet(this, _currentQuery), prevQuery, this.options, prevOptions)) __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    this.updateResult();
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveQueryValue(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveQueryValue(prevOptions.enabled, __privateGet(this, _currentQuery)) || resolveQueryValue(this.options.staleTime, __privateGet(this, _currentQuery)) !== resolveQueryValue(prevOptions.staleTime, __privateGet(this, _currentQuery)))) __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
    const nextRefetchInterval = __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this);
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveQueryValue(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveQueryValue(prevOptions.enabled, __privateGet(this, _currentQuery)) || nextRefetchInterval !== __privateGet(this, _currentRefetchInterval))) __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, nextRefetchInterval);
  }
  /**
  * Computes the result the observer would produce for the given (already-defaulted) options
  * right now, building the underlying `Query` if it doesn't exist yet, without waiting for a
  * subscription callback. Called by framework adapters on every render (e.g. `useQuery`) so the
  * returned value is available synchronously, ahead of `setOptions` triggering an actual fetch.
  * @param options - The defaulted observer options to compute the result for.
  * @returns The result for the given options.
  */
  getOptimisticResult(options) {
    const query = __privateGet(this, _client2).getQueryCache().build(__privateGet(this, _client2), options);
    const result = this.createResult(query, options);
    if (!shallowEqualObjects(this.getCurrentResult(), result)) {
      __privateSet(this, _currentResult, result);
      __privateSet(this, _currentResultOptions, options);
    }
    return result;
  }
  /**
  * Returns the most recently computed `QueryObserverResult` for the
  * observed query. This is a point-in-time read; to be notified of updates
  * as they happen, subscribe to the observer instead (its inherited
  * `subscribe` method).
  * @returns The observer's latest result.
  * @example
  * ```ts
  * const result = observer.getCurrentResult()
  * console.log(result.status, result.data)
  * ```
  */
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  /**
  * Wraps a `QueryObserverResult` in a `Proxy` that records which properties are read, via
  * {@link QueryObserver#trackProp} (and an optional `onPropTracked` callback). Used by framework
  * adapters when `notifyOnChangeProps` is not set, to implement its default "only re-render on
  * properties you actually read" behavior.
  * @param result - The result to wrap.
  * @param onPropTracked - Called with the name of each property that is read.
  * @returns A proxy of `result` that tracks property reads.
  */
  trackResult(result, onPropTracked) {
    return new Proxy(result, { get: (target, key) => {
      this.trackProp(key);
      onPropTracked == null ? void 0 : onPropTracked(key);
      return Reflect.get(target, key);
    } });
  }
  /**
  * Records that the given `QueryObserverResult` property was read, so a subsequent update only
  * notifies this observer if a tracked property actually changed. Normally called indirectly via
  * {@link QueryObserver#trackResult}'s proxy; exposed directly for adapters that track property
  * access themselves (e.g. through their own reactivity system) instead of via the proxy.
  * @param key - The name of the property that was read.
  */
  trackProp(key) {
    __privateGet(this, _trackedProps).add(key);
  }
  /**
  * Returns the `Query` instance this observer is currently observing.
  * @returns The observed query.
  */
  getCurrentQuery() {
    return __privateGet(this, _currentQuery);
  }
  /**
  * Refetches the observed query and returns a promise that resolves with
  * the resulting `QueryObserverResult`.
  * @param options - Set `cancelRefetch` to `false` to keep a running fetch instead of cancelling
  * it, and `throwOnError` to `true` to reject when the refetch fails.
  * @returns A promise that resolves with the result after the refetch.
  * @example
  * ```ts
  * const result = await observer.refetch({ cancelRefetch: false })
  * console.log(result.data)
  * ```
  */
  refetch({ ...options } = {}) {
    return this.fetch({ ...options });
  }
  /**
  * Fetches a query defined by the given options without affecting this
  * observer's own tracked query or result, and returns a promise that
  * resolves with the `QueryObserverResult` for that fetch. This is useful
  * for prefetching data that another observer (e.g. a query about to be
  * navigated to) will need, ahead of time.
  * @param options - The observer options of the query to fetch.
  * @returns A promise that resolves with the result for the fetched query.
  * @example
  * ```ts
  * const result = await observer.fetchOptimistic({
  *   queryKey: ['posts', 2],
  *   queryFn: () => fetchPost(2),
  * })
  * console.log(result.data)
  * ```
  */
  fetchOptimistic(options) {
    const defaultedOptions = __privateGet(this, _client2).defaultQueryOptions(options);
    const query = __privateGet(this, _client2).getQueryCache().build(__privateGet(this, _client2), defaultedOptions);
    let unsubscribe = () => {
    };
    let resolveEarly;
    const cachePromise = new Promise((resolve) => {
      resolveEarly = resolve;
      unsubscribe = __privateGet(this, _client2).getQueryCache().subscribe((event) => {
        if (event.type === "updated" && event.query.queryHash === query.queryHash && query.state.data !== void 0) {
          unsubscribe();
          resolve(this.createResult(query, defaultedOptions));
        }
      });
    });
    return Promise.race([query.fetch(defaultedOptions).then(() => {
      const result = this.createResult(query, defaultedOptions);
      resolveEarly == null ? void 0 : resolveEarly(result);
      return result;
    }).finally(() => {
      unsubscribe();
    }), cachePromise]);
  }
  /**
  * Fetches the observed query and updates the result once the fetch settles. Used by `refetch` and,
  * in `InfiniteQueryObserver`, to fetch more pages.
  * @param fetchOptions - Options for this fetch. `cancelRefetch` defaults to `true`.
  * @returns A promise that resolves with the updated result.
  */
  fetch(fetchOptions) {
    return __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this, {
      ...fetchOptions,
      cancelRefetch: fetchOptions.cancelRefetch ?? true
    }).then(() => {
      this.updateResult();
      return __privateGet(this, _currentResult);
    });
  }
  /**
  * Computes the result for a query and options from the query's state, applying `select`,
  * `placeholderData`, and the derived flags. Subclasses override it to add their own fields.
  * @param query - The query to compute the result for.
  * @param options - The observer options to compute the result with.
  * @returns The computed result.
  */
  createResult(query, options) {
    var _a13;
    const prevQuery = __privateGet(this, _currentQuery);
    const prevOptions = this.options;
    const prevResult = __privateGet(this, _currentResult);
    const prevResultOptions = __privateGet(this, _currentResultOptions);
    const queryInitialState = query !== prevQuery ? query.state : __privateGet(this, _currentQueryInitialState);
    const { state } = query;
    let newState = { ...state };
    let isPlaceholderData = false;
    let data;
    if (options._optimisticResults) {
      const mounted = this.hasListeners();
      const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
      const fetchOptionally = mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
      if (fetchOnMount || fetchOptionally) newState = {
        ...newState,
        ...fetchState(state.data, query.options)
      };
      if (options._optimisticResults === "isRestoring") newState.fetchStatus = "idle";
    }
    let { error, errorUpdatedAt, status } = newState;
    data = newState.data;
    let skipSelect = false;
    if (options.placeholderData !== void 0 && data === void 0 && status === "pending") {
      let placeholderData;
      const isMemoizedPlaceholder = (prevResult == null ? void 0 : prevResult.isPlaceholderData) && options.placeholderData === (prevResultOptions == null ? void 0 : prevResultOptions.placeholderData);
      if (isMemoizedPlaceholder) {
        placeholderData = prevResult.data;
        skipSelect = true;
      } else placeholderData = typeof options.placeholderData === "function" ? options.placeholderData((_a13 = __privateGet(this, _lastQueryWithDefinedData)) == null ? void 0 : _a13.state.data, __privateGet(this, _lastQueryWithDefinedData)) : options.placeholderData;
      if (isMemoizedPlaceholder || placeholderData !== void 0) {
        status = "success";
        data = replaceData(options.select && !skipSelect ? __privateGet(this, _selectInput) : prevResult == null ? void 0 : prevResult.data, placeholderData, options);
        isPlaceholderData = true;
      }
    }
    if (options.select && data !== void 0 && !skipSelect) {
      if (data === __privateGet(this, _selectInput) && options.select === __privateGet(this, _selectFn)) data = __privateGet(this, _selectResult);
      else try {
        __privateSet(this, _selectFn, options.select);
        __privateSet(this, _selectInput, data);
        data = options.select(data);
        data = replaceData(prevResult == null ? void 0 : prevResult.data, data, options);
        __privateSet(this, _selectResult, data);
        __privateSet(this, _selectError, null);
      } catch (selectError) {
        __privateSet(this, _selectError, selectError);
      }
    } else if (data === void 0) {
      __privateSet(this, _selectInput, void 0);
      __privateSet(this, _selectError, null);
    }
    if (__privateGet(this, _selectError)) {
      error = __privateGet(this, _selectError);
      data = __privateGet(this, _selectResult);
      errorUpdatedAt = (prevResult == null ? void 0 : prevResult.error) === error ? prevResult.errorUpdatedAt : Date.now();
      status = "error";
      isPlaceholderData = false;
    }
    const isFetching = newState.fetchStatus === "fetching";
    const isPending = status === "pending";
    const isError = status === "error";
    const isLoading = isPending && isFetching;
    const hasData = data !== void 0;
    return {
      status,
      fetchStatus: newState.fetchStatus,
      isPending,
      isSuccess: status === "success",
      isError,
      isInitialLoading: isLoading,
      isLoading,
      data,
      dataUpdatedAt: newState.dataUpdatedAt,
      error,
      errorUpdatedAt,
      failureCount: newState.fetchFailureCount,
      failureReason: newState.fetchFailureReason,
      errorUpdateCount: newState.errorUpdateCount,
      isFetched: query.isFetched(),
      isFetchedAfterMount: newState.dataUpdateCount > queryInitialState.dataUpdateCount || newState.errorUpdateCount > queryInitialState.errorUpdateCount,
      isFetching,
      isRefetching: isFetching && !isPending,
      isLoadingError: isError && !hasData,
      isPaused: newState.fetchStatus === "paused",
      isPlaceholderData,
      isRefetchError: isError && hasData,
      isStale: isStale(query, options),
      refetch: this.refetch,
      isEnabled: resolveQueryValue(options.enabled, query) !== false
    };
  }
  /**
  * Recomputes and stores the current result from the current query/options, notifying listeners
  * if it changed. Framework adapters call this right after subscribing to make sure no query
  * update was missed in the gap between creating the observer and subscribing to it.
  */
  updateResult() {
    const prevResult = __privateGet(this, _currentResult);
    const nextResult = this.createResult(__privateGet(this, _currentQuery), this.options);
    __privateSet(this, _currentResultOptions, this.options);
    if (__privateGet(this, _currentQuery).state.data !== void 0) __privateSet(this, _lastQueryWithDefinedData, __privateGet(this, _currentQuery));
    if (shallowEqualObjects(nextResult, prevResult)) return;
    __privateSet(this, _currentResult, nextResult);
    const shouldNotifyListeners = () => {
      if (!prevResult) return true;
      const { notifyOnChangeProps } = this.options;
      const notifyOnChangePropsValue = typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
      if (notifyOnChangePropsValue === "all" || !notifyOnChangePropsValue && !__privateGet(this, _trackedProps).size) return true;
      if (this.options.throwOnError && __privateGet(this, _currentResult).error !== prevResult.error) return true;
      for (const key of notifyOnChangePropsValue ?? __privateGet(this, _trackedProps)) if (__privateGet(this, _currentResult)[key] !== prevResult[key]) return true;
      return false;
    };
    const notifyListeners = shouldNotifyListeners();
    notifyManager.batch(() => {
      if (notifyListeners) this.listeners.forEach((listener) => {
        listener(__privateGet(this, _currentResult));
      });
      __privateGet(this, _client2).getQueryCache().notify({
        query: __privateGet(this, _currentQuery),
        type: "observerResultsUpdated"
      });
    });
  }
  /**
  * Updates the observer's result when the observed query changes, and reschedules its timers if it
  * has listeners.
  * @internal
  */
  onQueryUpdate() {
    this.updateResult();
    if (this.hasListeners()) __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
  }
}, _client2 = new WeakMap(), _currentQuery = new WeakMap(), _currentQueryInitialState = new WeakMap(), _currentResult = new WeakMap(), _currentResultOptions = new WeakMap(), _selectError = new WeakMap(), _selectFn = new WeakMap(), _selectInput = new WeakMap(), _selectResult = new WeakMap(), _lastQueryWithDefinedData = new WeakMap(), _staleTimeoutId = new WeakMap(), _refetchIntervalId = new WeakMap(), _currentRefetchInterval = new WeakMap(), _trackedProps = new WeakMap(), _QueryObserver_instances = new WeakSet(), executeFetch_fn = function(fetchOptions) {
  __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
  let promise = __privateGet(this, _currentQuery).fetch(this.options, fetchOptions);
  if (!(fetchOptions == null ? void 0 : fetchOptions.throwOnError)) promise = promise.catch(noop);
  return promise;
}, shouldScheduleTimer_fn = function(timeout) {
  return !isServer2() && resolveQueryValue(this.options.enabled, __privateGet(this, _currentQuery)) !== false && isValidTimeout(timeout);
}, updateStaleTimeout_fn = function() {
  __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
  const staleTime = resolveQueryValue(this.options.staleTime, __privateGet(this, _currentQuery));
  if (__privateGet(this, _currentResult).isStale || !__privateMethod(this, _QueryObserver_instances, shouldScheduleTimer_fn).call(this, staleTime)) return;
  const timeout = timeUntilStale(__privateGet(this, _currentResult).dataUpdatedAt, staleTime) + 1;
  __privateSet(this, _staleTimeoutId, timeoutManager.setTimeout(() => {
    if (!__privateGet(this, _currentResult).isStale) this.updateResult();
  }, timeout));
}, computeRefetchInterval_fn = function() {
  return resolveQueryValue(this.options.refetchInterval, __privateGet(this, _currentQuery)) ?? false;
}, updateRefetchInterval_fn = function(nextInterval) {
  __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
  __privateSet(this, _currentRefetchInterval, nextInterval);
  if (__privateGet(this, _currentRefetchInterval) === 0 || !__privateMethod(this, _QueryObserver_instances, shouldScheduleTimer_fn).call(this, __privateGet(this, _currentRefetchInterval))) return;
  __privateSet(this, _refetchIntervalId, timeoutManager.setInterval(() => {
    if (this.options.refetchIntervalInBackground || focusManager.isFocused()) __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
  }, __privateGet(this, _currentRefetchInterval)));
}, updateTimers_fn = function() {
  __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
  __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this));
}, clearStaleTimeout_fn = function() {
  if (__privateGet(this, _staleTimeoutId) !== void 0) {
    timeoutManager.clearTimeout(__privateGet(this, _staleTimeoutId));
    __privateSet(this, _staleTimeoutId, void 0);
  }
}, clearRefetchInterval_fn = function() {
  if (__privateGet(this, _refetchIntervalId) !== void 0) {
    timeoutManager.clearInterval(__privateGet(this, _refetchIntervalId));
    __privateSet(this, _refetchIntervalId, void 0);
  }
}, updateQuery_fn = function() {
  const query = __privateGet(this, _client2).getQueryCache().build(__privateGet(this, _client2), this.options);
  if (query === __privateGet(this, _currentQuery)) return;
  const prevQuery = __privateGet(this, _currentQuery);
  __privateSet(this, _currentQuery, query);
  __privateSet(this, _currentQueryInitialState, query.state);
  if (this.hasListeners()) {
    prevQuery == null ? void 0 : prevQuery.removeObserver(this);
    query.addObserver(this);
  }
}, _a6);
function shouldLoadOnMount(query, options) {
  return resolveQueryValue(options.enabled, query) !== false && query.state.data === void 0 && !(query.state.status === "error" && resolveQueryValue(options.retryOnMount, query) === false);
}
function shouldFetchOnMount(query, options) {
  return shouldLoadOnMount(query, options) || query.state.data !== void 0 && shouldFetchOn(query, options, options.refetchOnMount);
}
function shouldFetchOn(query, options, field) {
  if (resolveQueryValue(options.enabled, query) !== false && resolveQueryValue(options.staleTime, query) !== "static") {
    const value = resolveQueryValue(field, query);
    return value === "always" || value !== false && isStale(query, options);
  }
  return false;
}
function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
  return (query !== prevQuery || resolveQueryValue(prevOptions.enabled, query) === false) && (!options.suspense || query.state.status !== "error") && isStale(query, options);
}
function isStale(query, options) {
  return resolveQueryValue(options.enabled, query) !== false && query.isStaleByTime(resolveQueryValue(options.staleTime, query));
}

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/infiniteQueryObserver.js
var InfiniteQueryObserver = class extends QueryObserver {
  constructor(client, options) {
    super(client, options);
  }
  bindMethods() {
    super.bindMethods();
    this.fetchNextPage = this.fetchNextPage.bind(this);
    this.fetchPreviousPage = this.fetchPreviousPage.bind(this);
  }
  /**
  * Updates the observer's options. Behaves the same as
  * `QueryObserver.setOptions`, additionally marking the options as
  * belonging to an infinite query before delegating to the base
  * implementation.
  * @param options - The new infinite query observer options.
  */
  setOptions(options) {
    options._type = "infinite";
    super.setOptions(options);
  }
  /**
  * The infinite-query counterpart of {@link QueryObserver#getOptimisticResult}, marking the
  * options as an infinite query before delegating to it. Called by framework adapters (e.g.
  * `useInfiniteQuery`) ahead of subscribing, to compute the current `InfiniteQueryObserverResult`
  * synchronously.
  * @param options - The defaulted infinite query observer options to compute the result for.
  * @returns The result for the given options.
  */
  getOptimisticResult(options) {
    options._type = "infinite";
    return super.getOptimisticResult(options);
  }
  /**
  * Fetches the next page of the infinite query and returns a promise that
  * resolves with the resulting `InfiniteQueryObserverResult`. The page
  * param used for the fetch is determined by `getNextPageParam`, which
  * receives the current pages/page params and whose result also determines
  * `hasNextPage`.
  * @param options - Set `cancelRefetch` to `false` to ignore the call while a fetch is running,
  * and `throwOnError` to `true` to reject when the fetch fails.
  * @returns A promise that resolves with the result after the next page is fetched. With
  * `cancelRefetch: false`, a running fetch is reused instead, so the next page may not be fetched.
  * @see {@link InfiniteQueryObserver#fetchPreviousPage}
  * @example
  * ```ts
  * const { hasNextPage } = observer.getCurrentResult()
  *
  * if (hasNextPage) {
  *   await observer.fetchNextPage()
  * }
  * ```
  */
  fetchNextPage(options) {
    return this.fetch({
      ...options,
      meta: { fetchMore: { direction: "forward" } }
    });
  }
  /**
  * Fetches the previous page of the infinite query and returns a promise
  * that resolves with the resulting `InfiniteQueryObserverResult`. The page
  * param used for the fetch is determined by `getPreviousPageParam`, which
  * receives the current pages/page params and whose result also determines
  * `hasPreviousPage`.
  * @param options - Set `cancelRefetch` to `false` to ignore the call while a fetch is running,
  * and `throwOnError` to `true` to reject when the fetch fails.
  * @returns A promise that resolves with the result after the previous page is fetched. With
  * `cancelRefetch: false`, a running fetch is reused instead, so the previous page may not be fetched.
  * @see {@link InfiniteQueryObserver#fetchNextPage}
  * @example
  * ```ts
  * const { hasPreviousPage } = observer.getCurrentResult()
  *
  * if (hasPreviousPage) {
  *   await observer.fetchPreviousPage()
  * }
  * ```
  */
  fetchPreviousPage(options) {
    return this.fetch({
      ...options,
      meta: { fetchMore: { direction: "backward" } }
    });
  }
  createResult(query, options) {
    var _a13, _b;
    const { state } = query;
    const parentResult = super.createResult(query, options);
    const { isFetching, isRefetching, isError, isRefetchError } = parentResult;
    const fetchDirection = (_b = (_a13 = state.fetchMeta) == null ? void 0 : _a13.fetchMore) == null ? void 0 : _b.direction;
    const isFetchNextPageError = isError && fetchDirection === "forward";
    const isFetchingNextPage = isFetching && fetchDirection === "forward";
    const isFetchPreviousPageError = isError && fetchDirection === "backward";
    const isFetchingPreviousPage = isFetching && fetchDirection === "backward";
    return {
      ...parentResult,
      fetchNextPage: this.fetchNextPage,
      fetchPreviousPage: this.fetchPreviousPage,
      hasNextPage: hasNextPage(options, state.data),
      hasPreviousPage: hasPreviousPage(options, state.data),
      isFetchNextPageError,
      isFetchingNextPage,
      isFetchPreviousPageError,
      isFetchingPreviousPage,
      isRefetchError: isRefetchError && !isFetchNextPageError && !isFetchPreviousPageError,
      isRefetching: isRefetching && !isFetchingNextPage && !isFetchingPreviousPage
    };
  }
};

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/mutation.js
var _client3, _observers, _mutationCache, _retryer2, _Mutation_instances, dispatch_fn2, _a7;
var Mutation = (_a7 = class extends Removable {
  constructor(config) {
    super();
    __privateAdd(this, _Mutation_instances);
    __privateAdd(this, _client3);
    __privateAdd(this, _observers);
    __privateAdd(this, _mutationCache);
    __privateAdd(this, _retryer2);
    __privateSet(this, _client3, config.client);
    this.mutationId = config.mutationId;
    __privateSet(this, _mutationCache, config.mutationCache);
    __privateSet(this, _observers, []);
    this.state = config.state || getDefaultState2();
    this.setOptions(config.options);
    this.scheduleGc();
  }
  /**
  * Replaces the mutation's options and applies their `gcTime`.
  * @internal
  * @param options - The new mutation options.
  */
  setOptions(options) {
    this.options = options;
    this.updateGcTime(this.options.gcTime);
  }
  /**
  * The `meta` object passed in the mutation's options, if any.
  * @returns The mutation's `meta`, or `undefined` if none was set.
  */
  get meta() {
    return this.options.meta;
  }
  /**
  * Subscribes an observer to the mutation and stops its garbage collection.
  * @internal
  * @param observer - The observer to add. Adding an observer that is already subscribed does
  * nothing.
  */
  addObserver(observer) {
    if (!__privateGet(this, _observers).includes(observer)) {
      __privateGet(this, _observers).push(observer);
      this.clearGcTimeout();
      __privateGet(this, _mutationCache).notify({
        type: "observerAdded",
        mutation: this,
        observer
      });
    }
  }
  /**
  * Unsubscribes an observer from the mutation.
  * @internal
  * @param observer - The observer to remove. Schedules garbage collection if the mutation
  * is still in the cache.
  */
  removeObserver(observer) {
    __privateSet(this, _observers, __privateGet(this, _observers).filter((x) => x !== observer));
    if (__privateGet(this, _mutationCache).has(this)) this.scheduleGc();
    __privateGet(this, _mutationCache).notify({
      type: "observerRemoved",
      mutation: this,
      observer
    });
  }
  optionalRemove() {
    if (!__privateGet(this, _observers).length) {
      if (this.state.status === "pending") this.scheduleGc();
      else __privateGet(this, _mutationCache).remove(this);
    }
  }
  /**
  * Resumes a mutation that is currently paused or was restored from a
  * dehydrated, still-`pending` state.
  *
  * - If this mutation has an active retryer (it paused mid-attempt, e.g. due
  *   to the network mode or scope-based queuing), its retryer is resumed.
  * - Otherwise, if the mutation's status is still `pending` (e.g. it was
  *   dehydrated while an attempt was in flight and never got a retryer in
  *   this instance), `execute` is called again with the last known variables.
  * - Otherwise the mutation has already settled and this resolves immediately
  *   without running anything again.
  * @returns A promise that settles with the resumed mutation: it rejects if the mutation fails.
  * It resolves immediately if the mutation has already settled.
  * @see {@link Mutation#execute}
  * @example
  * ```ts
  * // typically driven by reconnect handling, e.g. queryClient.resumePausedMutations()
  * const mutation = mutationCache.find({ mutationKey: ['addPost'] })
  * await mutation?.continue()
  * ```
  */
  continue() {
    var _a13;
    return ((_a13 = __privateGet(this, _retryer2)) == null ? void 0 : _a13.continue()) ?? (this.state.status === "pending" ? this.execute(this.state.variables) : Promise.resolve());
  }
  /**
  * Runs the mutation function for the given variables through a retryer, and
  * drives the mutation's state and lifecycle callbacks through to settlement.
  *
  * If this mutation's state is already `pending` when `execute` is called
  * (i.e. it was restored, still in-flight, from a dehydrated state), the
  * `onMutate` step is skipped and a `continue` action is dispatched to
  * unpause it; otherwise a `pending` action is dispatched first, then the
  * mutation cache's `onMutate` and the mutation's own `onMutate` option are
  * awaited in that order, and the resulting context is stored.
  *
  * The mutation function is then run (subject to `retry`/`retryDelay`/
  * `networkMode`, and to the mutation cache's scope-based serialization).
  * On success, the cache's `onSuccess`/`onSettled` callbacks run before the
  * mutation's own `onSuccess`/`onSettled` options, a `success` action is
  * dispatched, and the resolved data is returned. On failure, the same
  * cache-then-option ordering is used for `onError`/`onSettled`, but each of
  * those four callbacks is individually caught so that a throwing callback
  * cannot mask the original error; an `error` action is then dispatched and
  * the original error is re-thrown.
  * @param variables - The variables passed to the `mutationFn`.
  * @returns A promise that resolves with the mutation's data, or rejects with its error.
  * @see {@link Mutation#continue}
  * @example
  * ```ts
  * // Called internally by `MutationObserver.mutate` and `Mutation.continue` —
  * // applications normally trigger mutations through those, not this method.
  * const data = await mutation.execute(variables)
  * ```
  */
  async execute(variables) {
    var _a13, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r;
    const onContinue = () => {
      __privateMethod(this, _Mutation_instances, dispatch_fn2).call(this, { type: "continue" });
    };
    const mutationFnContext = {
      client: __privateGet(this, _client3),
      meta: this.options.meta,
      mutationKey: this.options.mutationKey
    };
    const retryer = __privateSet(this, _retryer2, createRetryer({
      fn: () => {
        if (!this.options.mutationFn) return Promise.reject(new Error("No mutationFn found"));
        return this.options.mutationFn(variables, mutationFnContext);
      },
      onFail: (failureCount, error) => {
        __privateMethod(this, _Mutation_instances, dispatch_fn2).call(this, {
          type: "failed",
          failureCount,
          error
        });
      },
      onPause: () => {
        __privateMethod(this, _Mutation_instances, dispatch_fn2).call(this, { type: "pause" });
      },
      onContinue,
      retry: this.options.retry ?? 0,
      retryDelay: this.options.retryDelay,
      networkMode: this.options.networkMode,
      canRun: () => __privateGet(this, _mutationCache).canRun(this)
    }));
    const restored = this.state.status === "pending";
    const isPaused = !retryer.canStart();
    try {
      if (restored) onContinue();
      else {
        __privateMethod(this, _Mutation_instances, dispatch_fn2).call(this, {
          type: "pending",
          variables,
          isPaused
        });
        if (__privateGet(this, _mutationCache).config.onMutate) await __privateGet(this, _mutationCache).config.onMutate(variables, this, mutationFnContext);
        const context = await ((_b = (_a13 = this.options).onMutate) == null ? void 0 : _b.call(_a13, variables, mutationFnContext));
        if (context !== this.state.context) __privateMethod(this, _Mutation_instances, dispatch_fn2).call(this, {
          type: "pending",
          context,
          variables,
          isPaused
        });
      }
      if (this.state.isPaused && retryer.canStart()) onContinue();
      const data = await retryer.start();
      await ((_d = (_c = __privateGet(this, _mutationCache).config).onSuccess) == null ? void 0 : _d.call(_c, data, variables, this.state.context, this, mutationFnContext));
      await ((_f = (_e = this.options).onSuccess) == null ? void 0 : _f.call(_e, data, variables, this.state.context, mutationFnContext));
      await ((_h = (_g = __privateGet(this, _mutationCache).config).onSettled) == null ? void 0 : _h.call(_g, data, null, this.state.variables, this.state.context, this, mutationFnContext));
      await ((_j = (_i = this.options).onSettled) == null ? void 0 : _j.call(_i, data, null, variables, this.state.context, mutationFnContext));
      __privateMethod(this, _Mutation_instances, dispatch_fn2).call(this, {
        type: "success",
        data
      });
      return data;
    } catch (error) {
      try {
        await ((_l = (_k = __privateGet(this, _mutationCache).config).onError) == null ? void 0 : _l.call(_k, error, variables, this.state.context, this, mutationFnContext));
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await ((_n = (_m = this.options).onError) == null ? void 0 : _n.call(_m, error, variables, this.state.context, mutationFnContext));
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await ((_p = (_o = __privateGet(this, _mutationCache).config).onSettled) == null ? void 0 : _p.call(_o, void 0, error, this.state.variables, this.state.context, this, mutationFnContext));
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await ((_r = (_q = this.options).onSettled) == null ? void 0 : _r.call(_q, void 0, error, variables, this.state.context, mutationFnContext));
      } catch (e) {
        Promise.reject(e);
      }
      __privateMethod(this, _Mutation_instances, dispatch_fn2).call(this, {
        type: "error",
        error
      });
      throw error;
    } finally {
      if (__privateGet(this, _retryer2) === retryer) __privateSet(this, _retryer2, void 0);
      __privateGet(this, _mutationCache).runNext(this);
    }
  }
}, _client3 = new WeakMap(), _observers = new WeakMap(), _mutationCache = new WeakMap(), _retryer2 = new WeakMap(), _Mutation_instances = new WeakSet(), dispatch_fn2 = function(action) {
  const reducer = (state) => {
    switch (action.type) {
      case "failed":
        return {
          ...state,
          failureCount: action.failureCount,
          failureReason: action.error
        };
      case "pause":
        return {
          ...state,
          isPaused: true
        };
      case "continue":
        return {
          ...state,
          isPaused: false
        };
      case "pending":
        return {
          ...state,
          context: action.context,
          data: void 0,
          failureCount: 0,
          failureReason: null,
          error: null,
          isPaused: action.isPaused,
          status: "pending",
          variables: action.variables,
          submittedAt: Date.now()
        };
      case "success":
        return {
          ...state,
          data: action.data,
          failureCount: 0,
          failureReason: null,
          error: null,
          status: "success",
          isPaused: false
        };
      case "error":
        return {
          ...state,
          data: void 0,
          error: action.error,
          failureCount: state.failureCount + 1,
          failureReason: action.error,
          isPaused: false,
          status: "error"
        };
    }
  };
  this.state = reducer(this.state);
  notifyManager.batch(() => {
    __privateGet(this, _observers).forEach((observer) => {
      observer.onMutationUpdate(action);
    });
    __privateGet(this, _mutationCache).notify({
      mutation: this,
      type: "updated",
      action
    });
  });
}, _a7);
function getDefaultState2() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: false,
    status: "idle",
    variables: void 0,
    submittedAt: 0
  };
}

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/mutationCache.js
var _mutations, _scopes, _mutationId, _a8;
var MutationCache = (_a8 = class extends Subscribable {
  constructor(config = {}) {
    super();
    __privateAdd(this, _mutations);
    __privateAdd(this, _scopes);
    __privateAdd(this, _mutationId);
    this.config = config;
    __privateSet(this, _mutations, /* @__PURE__ */ new Set());
    __privateSet(this, _scopes, /* @__PURE__ */ new Map());
    __privateSet(this, _mutationId, 0);
  }
  /**
  * Creates a mutation and adds it to the cache.
  * @internal
  * @param client - The client the mutation belongs to, used to default its options.
  * @param options - The mutation options. They are defaulted with {@link
  * QueryClient#defaultMutationOptions}.
  * @param state - The initial state of the mutation, e.g. when restoring a dehydrated mutation.
  * @returns The new mutation, already added to the cache.
  */
  build(client, options, state) {
    const mutation = new Mutation({
      client,
      mutationCache: this,
      mutationId: ++__privateWrapper(this, _mutationId)._,
      options: client.defaultMutationOptions(options),
      state
    });
    this.add(mutation);
    return mutation;
  }
  /**
  * Adds a mutation to the cache.
  * @internal
  * @param mutation - The mutation to add. If it has a `scope`, it is queued in that scope.
  */
  add(mutation) {
    __privateGet(this, _mutations).add(mutation);
    const scope = scopeFor(mutation);
    if (typeof scope === "string") {
      const scopedMutations = __privateGet(this, _scopes).get(scope);
      if (scopedMutations) scopedMutations.push(mutation);
      else __privateGet(this, _scopes).set(scope, [mutation]);
    }
    this.notify({
      type: "added",
      mutation
    });
  }
  /**
  * Removes a mutation from the cache and clears its garbage collection timer.
  * @internal
  * @param mutation - The mutation to remove, also from its scope's queue.
  */
  remove(mutation) {
    if (__privateGet(this, _mutations).delete(mutation)) {
      mutation.destroy();
      const scope = scopeFor(mutation);
      if (typeof scope === "string") {
        const scopedMutations = __privateGet(this, _scopes).get(scope);
        if (scopedMutations) {
          if (scopedMutations.length > 1) {
            const index = scopedMutations.indexOf(mutation);
            if (index !== -1) scopedMutations.splice(index, 1);
          } else if (scopedMutations[0] === mutation) __privateGet(this, _scopes).delete(scope);
        }
      }
    }
    this.notify({
      type: "removed",
      mutation
    });
  }
  /**
  * Checks whether this cache still holds the given mutation.
  * @internal
  * @param mutation - The mutation to check.
  * @returns Whether the mutation is in the cache.
  */
  has(mutation) {
    return __privateGet(this, _mutations).has(mutation);
  }
  /**
  * Checks whether a mutation can run now, given the other mutations in its `scope`.
  * @internal
  * @param mutation - The mutation to check.
  * @returns `true` if the mutation has no `scope`, or no other mutation in its scope is pending
  * ahead of it.
  */
  canRun(mutation) {
    var _a13;
    const scope = scopeFor(mutation);
    if (typeof scope === "string") {
      const firstPendingMutation = (_a13 = __privateGet(this, _scopes).get(scope)) == null ? void 0 : _a13.find((m) => m.state.status === "pending");
      return !firstPendingMutation || firstPendingMutation === mutation;
    } else return true;
  }
  /**
  * Continues the next paused mutation in the same `scope` after a mutation finishes.
  * @internal
  * @param mutation - The mutation that finished.
  * @returns A promise that resolves once the next paused mutation in the same scope has continued,
  * or immediately if there is none.
  */
  runNext(mutation) {
    var _a13, _b;
    const scope = scopeFor(mutation);
    if (typeof scope === "string") return ((_b = (_a13 = __privateGet(this, _scopes).get(scope)) == null ? void 0 : _a13.find((m) => m !== mutation && m.state.isPaused)) == null ? void 0 : _b.continue()) ?? Promise.resolve();
    else return Promise.resolve();
  }
  /**
  * Removes all mutations and clears their garbage collection timers.
  * Mutations that are already running continue to execute.
  * @example
  * ```ts
  * const mutationCache = queryClient.getMutationCache()
  *
  * mutationCache.clear()
  * ```
  */
  clear() {
    notifyManager.batch(() => {
      const mutations = this.getAll();
      __privateGet(this, _mutations).clear();
      __privateGet(this, _scopes).clear();
      mutations.forEach((mutation) => mutation.destroy());
      mutations.forEach((mutation) => {
        this.notify({
          type: "removed",
          mutation
        });
      });
    });
  }
  /**
  * Returns all mutations within the cache.
  *
  * This is not typically needed for most applications, but can come in handy when needing more
  * information about a mutation in rare scenarios.
  * @returns Every mutation in the cache.
  * @example
  * ```ts
  * const mutationCache = queryClient.getMutationCache()
  *
  * const mutations = mutationCache.getAll()
  * ```
  */
  getAll() {
    return Array.from(__privateGet(this, _mutations));
  }
  /**
  * A slightly more advanced method that can be used to get an existing mutation instance from
  * the cache. If the mutation does not exist, `undefined` is returned.
  *
  * This is not typically needed for most applications, but can come in handy when needing more
  * information about a mutation in rare scenarios.
  * @param filters - The filters to match. `exact` defaults to `true`.
  * @returns The first matching mutation, or `undefined`.
  * @see {@link MutationCache#findAll}
  * @example
  * ```ts
  * const mutationCache = queryClient.getMutationCache()
  *
  * const mutation = mutationCache.find({ mutationKey: ['addPost'] })
  * ```
  */
  find(filters) {
    const defaultedFilters = {
      exact: true,
      ...filters
    };
    return this.getAll().find((mutation) => matchMutation(defaultedFilters, mutation));
  }
  /**
  * An even more advanced method that can be used to get existing mutation instances from the
  * cache that match the given filters. If no mutations match, an empty array is returned.
  *
  * This is not typically needed for most applications, but can come in handy when needing more
  * information about mutations in rare scenarios.
  * @param filters - The filters to match. Without filters, every mutation is returned.
  * @returns The matching mutations.
  * @see {@link MutationCache#find}
  * @example
  * ```ts
  * const mutationCache = queryClient.getMutationCache()
  *
  * const mutations = mutationCache.findAll({ mutationKey: ['addPost'] })
  * ```
  */
  findAll(filters = {}) {
    return this.getAll().filter((mutation) => matchMutation(filters, mutation));
  }
  /**
  * Notifies every cache listener of an event, in one batch.
  * @internal
  * @param event - The event passed to every listener.
  */
  notify(event) {
    notifyManager.batch(() => {
      this.listeners.forEach((listener) => {
        listener(event);
      });
    });
  }
  /**
  * Continues every paused mutation, e.g. when the app comes back online.
  * @internal
  * @returns A promise that resolves once every paused mutation has continued and settled.
  */
  resumePausedMutations() {
    const pausedMutations = this.getAll().filter((x) => x.state.isPaused);
    return notifyManager.batch(() => Promise.all(pausedMutations.map((mutation) => mutation.continue().catch(noop))));
  }
}, _mutations = new WeakMap(), _scopes = new WeakMap(), _mutationId = new WeakMap(), _a8);
function scopeFor(mutation) {
  var _a13;
  return (_a13 = mutation.options.scope) == null ? void 0 : _a13.id;
}

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/mutationObserver.js
var _client4, _currentResult2, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn, _a9;
var MutationObserver = (_a9 = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client4);
    __privateAdd(this, _currentResult2);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client4, client);
    this.setOptions(options);
    this.bindMethods();
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
  }
  /**
  * Binds the methods of the result (`mutate` and `reset`) to the observer, so they keep working when
  * destructured from it.
  */
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  /**
  * Updates the observer's options.
  *
  * If the new `mutationKey` differs from the previous one (and both were
  * defined), the observer is reset, detaching it from the mutation it was
  * observing. Otherwise, if the currently observed mutation is still
  * `pending`, its options are updated in place as well.
  * @param options - The new mutation observer options. They are defaulted with {@link
  * QueryClient#defaultMutationOptions} before being applied.
  * @example
  * ```ts
  * observer.setOptions({
  *   mutationFn: (variables: { title: string }) => addPost(variables),
  *   onSuccess: (data) => console.log(data),
  * })
  * ```
  */
  setOptions(options) {
    var _a13;
    const prevOptions = this.options;
    this.options = __privateGet(this, _client4).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) __privateGet(this, _client4).getMutationCache().notify({
      type: "observerOptionsUpdated",
      mutation: __privateGet(this, _currentMutation),
      observer: this
    });
    if ((prevOptions == null ? void 0 : prevOptions.mutationKey) && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) this.reset();
    else if (((_a13 = __privateGet(this, _currentMutation)) == null ? void 0 : _a13.state.status) === "pending") __privateGet(this, _currentMutation).setOptions(this.options);
  }
  onSubscribe() {
    if (this.listeners.size === 1 && __privateGet(this, _currentMutation)) {
      __privateGet(this, _currentMutation).addObserver(this);
      __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    }
  }
  onUnsubscribe() {
    var _a13;
    if (!this.hasListeners()) (_a13 = __privateGet(this, _currentMutation)) == null ? void 0 : _a13.removeObserver(this);
  }
  /**
  * Updates the observer's result when the observed mutation changes, and notifies its listeners.
  * @internal
  * @param action - The action that updated the observed mutation, passed on to the observer's
  * callbacks.
  */
  onMutationUpdate(action) {
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this, action);
  }
  /**
  * Returns the observer's current result, derived from the observed
  * mutation's state (or the default, `idle` state if no mutation has been
  * built yet, e.g. before the first `mutate()` call or after `reset()`).
  * @returns The observer's latest result.
  */
  getCurrentResult() {
    return __privateGet(this, _currentResult2);
  }
  /**
  * Detaches the observer from the mutation it is currently observing (if
  * any) and resets the observed result back to its default, `idle` state.
  *
  * This does not cancel an in-flight mutation; the mutation itself keeps
  * running to completion and its own callbacks still fire, but this
  * observer stops reflecting its state and a subsequent `mutate()` call
  * will build a brand new mutation.
  * @see {@link MutationObserver#mutate}
  * @example
  * ```ts
  * observer.reset()
  * ```
  */
  reset() {
    var _a13;
    (_a13 = __privateGet(this, _currentMutation)) == null ? void 0 : _a13.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this);
  }
  /**
  * Builds a new `Mutation` in the `MutationCache` using the observer's
  * current options, detaches this observer from any previously observed
  * mutation, attaches it to the new one, and executes it with the given
  * variables.
  *
  * The optional per-call `options` (`onSuccess`/`onError`/`onSettled`) are
  * invoked once the mutation settles, in addition to any callbacks defined
  * on the observer's own options.
  * @param variables - The variables passed to the `mutationFn`.
  * @param options - Per-call `onSuccess`, `onError`, and `onSettled` callbacks.
  * @returns A promise that resolves with the mutation's data, or rejects with its error.
  * @example
  * ```ts
  * await observer.mutate(
  *   { title: 'New post' },
  *   { onSuccess: (data) => console.log(data) },
  * )
  * ```
  */
  mutate(variables, options) {
    var _a13;
    __privateSet(this, _mutateOptions, options);
    (_a13 = __privateGet(this, _currentMutation)) == null ? void 0 : _a13.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client4).getMutationCache().build(__privateGet(this, _client4), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client4 = new WeakMap(), _currentResult2 = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a13;
  const state = ((_a13 = __privateGet(this, _currentMutation)) == null ? void 0 : _a13.state) ?? getDefaultState2();
  __privateSet(this, _currentResult2, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn = function(action) {
  notifyManager.batch(() => {
    var _a13, _b, _c, _d;
    const mutateOptions = __privateGet(this, _mutateOptions);
    if (mutateOptions && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult2).variables;
      const onMutateResult = __privateGet(this, _currentResult2).context;
      const context = {
        client: __privateGet(this, _client4),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_a13 = mutateOptions.onSuccess) == null ? void 0 : _a13.call(mutateOptions, action.data, variables, onMutateResult, context);
        } catch (e) {
          Promise.reject(e);
        }
        try {
          (_b = mutateOptions.onSettled) == null ? void 0 : _b.call(mutateOptions, action.data, null, variables, onMutateResult, context);
        } catch (e) {
          Promise.reject(e);
        }
      } else if ((action == null ? void 0 : action.type) === "error") {
        try {
          (_c = mutateOptions.onError) == null ? void 0 : _c.call(mutateOptions, action.error, variables, onMutateResult, context);
        } catch (e) {
          Promise.reject(e);
        }
        try {
          (_d = mutateOptions.onSettled) == null ? void 0 : _d.call(mutateOptions, void 0, action.error, variables, onMutateResult, context);
        } catch (e) {
          Promise.reject(e);
        }
      }
    }
    this.listeners.forEach((listener) => {
      listener(__privateGet(this, _currentResult2));
    });
  });
}, _a9);

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/queriesObserver.js
function difference(array1, array2) {
  const excludeSet = new Set(array2);
  return array1.filter((x) => !excludeSet.has(x));
}
var _client5, _result, _queries, _options, _observers2, _combinedResult, _lastCombine, _lastResult, _lastQueryHashes, _observerMatches, _QueriesObserver_instances, trackResult_fn, combineResult_fn, shouldSkipCombine_fn, findMatchingObservers_fn, subscribeTo_fn, onUpdate_fn, notify_fn2, _a10;
var QueriesObserver = (_a10 = class extends Subscribable {
  constructor(client, queries, options) {
    super();
    __privateAdd(this, _QueriesObserver_instances);
    __privateAdd(this, _client5);
    __privateAdd(this, _result);
    __privateAdd(this, _queries);
    __privateAdd(this, _options);
    __privateAdd(this, _observers2);
    __privateAdd(this, _combinedResult);
    __privateAdd(this, _lastCombine);
    __privateAdd(this, _lastResult);
    __privateAdd(this, _lastQueryHashes);
    __privateAdd(this, _observerMatches, []);
    __privateSet(this, _client5, client);
    __privateSet(this, _options, options);
    __privateSet(this, _queries, []);
    __privateSet(this, _observers2, []);
    __privateSet(this, _result, []);
    this.setQueries(queries);
  }
  onSubscribe() {
    if (this.listeners.size === 1) __privateGet(this, _observers2).forEach((observer) => __privateMethod(this, _QueriesObserver_instances, subscribeTo_fn).call(this, observer));
  }
  onUnsubscribe() {
    if (!this.listeners.size) this.destroy();
  }
  /**
  * Stops observing all queries: clears all listeners and destroys every
  * underlying `QueryObserver` this observer manages.
  */
  destroy() {
    this.listeners = /* @__PURE__ */ new Set();
    __privateGet(this, _observers2).forEach((observer) => {
      observer.destroy();
    });
  }
  /**
  * Replaces the set of queries being observed. Existing `QueryObserver`s
  * are reused for queries that match an already-observed query hash;
  * observers for queries that are no longer present are destroyed, and new
  * observers are created and subscribed to for newly added queries.
  * @param queries - The options of the queries to observe.
  * @param options - Replaces the observer's options, e.g. its `combine` function.
  * @example
  * ```ts
  * observer.setQueries([
  *   { queryKey: ['post', 1], queryFn: fetchPost },
  *   { queryKey: ['post', 3], queryFn: fetchPost },
  * ])
  * ```
  */
  setQueries(queries, options) {
    __privateSet(this, _queries, queries);
    __privateSet(this, _options, options);
    if (true) {
      const queryHashes = queries.map((query) => __privateGet(this, _client5).defaultQueryOptions(query).queryHash);
      if (new Set(queryHashes).size !== queryHashes.length) console.warn("[QueriesObserver]: Duplicate Queries found. This might result in unexpected behavior.");
    }
    notifyManager.batch(() => {
      const prevObservers = __privateGet(this, _observers2);
      const newObserverMatches = __privateMethod(this, _QueriesObserver_instances, findMatchingObservers_fn).call(this, __privateGet(this, _queries));
      newObserverMatches.forEach((match) => match.observer.setOptions(match.defaultedQueryOptions));
      const newObservers = newObserverMatches.map((match) => match.observer);
      const newResult = newObservers.map((observer) => observer.getCurrentResult());
      const hasLengthChange = prevObservers.length !== newObservers.length;
      const hasIndexChange = newObservers.some((observer, index) => observer !== prevObservers[index]);
      const hasStructuralChange = hasLengthChange || hasIndexChange;
      const hasResultChange = hasStructuralChange ? true : newResult.some((result, index) => {
        const prev = __privateGet(this, _result)[index];
        return !prev || !shallowEqualObjects(result, prev);
      });
      if (!hasStructuralChange && !hasResultChange) return;
      if (hasStructuralChange) {
        __privateSet(this, _observerMatches, newObserverMatches);
        __privateSet(this, _observers2, newObservers);
      }
      __privateSet(this, _result, newResult);
      if (!this.hasListeners()) return;
      if (hasStructuralChange) {
        difference(prevObservers, newObservers).forEach((observer) => {
          observer.destroy();
        });
        difference(newObservers, prevObservers).forEach((observer) => __privateMethod(this, _QueriesObserver_instances, subscribeTo_fn).call(this, observer));
      }
      __privateMethod(this, _QueriesObserver_instances, notify_fn2).call(this);
    });
  }
  /**
  * Returns the most recently computed array of `QueryObserverResult`s, one
  * per observed query, in the same order as the queries passed to the
  * constructor or `setQueries`.
  * @returns The current results.
  * @example
  * ```ts
  * const results = observer.getCurrentResult()
  * const data = results.map((result) => result.data)
  * ```
  */
  getCurrentResult() {
    return __privateGet(this, _result);
  }
  /**
  * Returns the underlying `Query` instances currently being observed, in
  * the same order as the queries passed to the constructor or `setQueries`.
  * @returns The observed queries.
  */
  getQueries() {
    return __privateGet(this, _observers2).map((observer) => observer.getCurrentQuery());
  }
  /**
  * Returns the underlying `QueryObserver` instances this observer manages,
  * in the same order as the queries passed to the constructor or
  * `setQueries`.
  * @returns The managed query observers.
  */
  getObservers() {
    return __privateGet(this, _observers2);
  }
  /**
  * The `QueriesObserver` counterpart of {@link QueryObserver#getOptimisticResult} — computes
  * the result for the given (already-defaulted) queries right now, synchronously. Called by
  * framework adapters (e.g. `useQueries`) ahead of subscribing, returning a tuple of the raw
  * per-query results, a function to compute the combined result from them, and a function to
  * wrap the results for property-access tracking. When the queries match the observed ones, the
  * results also become the current result, so a later `setQueries` call with the same queries
  * does not notify the listeners about them.
  * @param queries - The defaulted options of the queries to compute the result for.
  * @param combine - The `combine` function used by the returned `combineResult`, if any.
  * @returns A tuple of the per-query results, a function that computes the combined result, and a
  * function that returns the results wrapped for property-access tracking.
  */
  getOptimisticResult(queries, combine) {
    const matches = __privateMethod(this, _QueriesObserver_instances, findMatchingObservers_fn).call(this, queries);
    const result = matches.map((match) => match.observer.getOptimisticResult(match.defaultedQueryOptions));
    if (matches.length === __privateGet(this, _observers2).length && matches.some((match, index) => match.observer.getCurrentResult() !== __privateGet(this, _result)[index]) && matches.every((match, index) => match.observer === __privateGet(this, _observers2)[index])) __privateSet(this, _result, matches.map((match) => match.observer.getCurrentResult()));
    const queryHashes = matches.map((match) => match.defaultedQueryOptions.queryHash);
    return [
      result,
      (r) => {
        return __privateMethod(this, _QueriesObserver_instances, combineResult_fn).call(this, r ?? result, combine, queryHashes);
      },
      () => {
        return __privateMethod(this, _QueriesObserver_instances, trackResult_fn).call(this, result, matches);
      }
    ];
  }
}, _client5 = new WeakMap(), _result = new WeakMap(), _queries = new WeakMap(), _options = new WeakMap(), _observers2 = new WeakMap(), _combinedResult = new WeakMap(), _lastCombine = new WeakMap(), _lastResult = new WeakMap(), _lastQueryHashes = new WeakMap(), _observerMatches = new WeakMap(), _QueriesObserver_instances = new WeakSet(), trackResult_fn = function(result, matches) {
  const trackedProps = /* @__PURE__ */ new Set();
  return matches.map((match, index) => {
    const observerResult = result[index];
    return !match.defaultedQueryOptions.notifyOnChangeProps ? match.observer.trackResult(observerResult, (accessedProp) => {
      if (!trackedProps.has(accessedProp)) {
        trackedProps.add(accessedProp);
        matches.forEach((m) => {
          m.observer.trackProp(accessedProp);
        });
      }
    }) : observerResult;
  });
}, combineResult_fn = function(input, combine, queryHashes) {
  if (combine) {
    const lastHashes = __privateGet(this, _lastQueryHashes);
    const queryHashesChanged = queryHashes !== void 0 && lastHashes !== void 0 && (lastHashes.length !== queryHashes.length || queryHashes.some((hash, i) => hash !== lastHashes[i]));
    if (__privateGet(this, _result) !== __privateGet(this, _lastResult) || queryHashesChanged || combine !== __privateGet(this, _lastCombine)) {
      __privateSet(this, _lastCombine, combine);
      __privateSet(this, _lastResult, __privateGet(this, _result));
      if (queryHashes !== void 0) __privateSet(this, _lastQueryHashes, queryHashes);
      __privateSet(this, _combinedResult, replaceEqualDeep(__privateGet(this, _combinedResult), combine(input)));
    }
    return __privateGet(this, _combinedResult);
  }
  return input;
}, shouldSkipCombine_fn = function() {
  var _a13;
  return !((_a13 = __privateGet(this, _options)) == null ? void 0 : _a13.combine) || __privateGet(this, _observers2).some((observer, index) => {
    var _a14;
    return observer.options.suspense && ((_a14 = __privateGet(this, _result)[index]) == null ? void 0 : _a14.data) === void 0;
  });
}, findMatchingObservers_fn = function(queries) {
  const prevObserversMap = /* @__PURE__ */ new Map();
  __privateGet(this, _observers2).forEach((observer) => {
    const key = observer.options.queryHash;
    if (!key) return;
    const previousObservers = prevObserversMap.get(key);
    if (previousObservers) previousObservers.push(observer);
    else prevObserversMap.set(key, [observer]);
  });
  const observers = [];
  queries.forEach((options) => {
    var _a13;
    const defaultedOptions = __privateGet(this, _client5).defaultQueryOptions(options);
    const observer = ((_a13 = prevObserversMap.get(defaultedOptions.queryHash)) == null ? void 0 : _a13.shift()) ?? new QueryObserver(__privateGet(this, _client5), defaultedOptions);
    observers.push({
      defaultedQueryOptions: defaultedOptions,
      observer
    });
  });
  return observers;
}, subscribeTo_fn = function(observer) {
  observer.subscribe((result) => {
    __privateMethod(this, _QueriesObserver_instances, onUpdate_fn).call(this, observer, result);
  });
}, onUpdate_fn = function(observer, result) {
  const index = __privateGet(this, _observers2).indexOf(observer);
  if (index !== -1) {
    __privateSet(this, _result, __privateGet(this, _result).slice());
    __privateGet(this, _result)[index] = result;
    __privateMethod(this, _QueriesObserver_instances, notify_fn2).call(this);
  }
}, notify_fn2 = function() {
  var _a13;
  if (this.hasListeners()) {
    const shouldSkipCombine = __privateMethod(this, _QueriesObserver_instances, shouldSkipCombine_fn).call(this);
    const previousResult = __privateGet(this, _combinedResult);
    const newResult = shouldSkipCombine ? previousResult : __privateMethod(this, _QueriesObserver_instances, combineResult_fn).call(this, __privateMethod(this, _QueriesObserver_instances, trackResult_fn).call(this, __privateGet(this, _result), __privateGet(this, _observerMatches)), (_a13 = __privateGet(this, _options)) == null ? void 0 : _a13.combine, __privateGet(this, _observerMatches).map((match) => match.defaultedQueryOptions.queryHash));
    if (shouldSkipCombine || previousResult !== newResult) notifyManager.batch(() => {
      this.listeners.forEach((listener) => {
        listener(__privateGet(this, _result));
      });
    });
  }
}, _a10);

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/queryCache.js
var _queries2, _a11;
var QueryCache = (_a11 = class extends Subscribable {
  constructor(config = {}) {
    super();
    __privateAdd(this, _queries2);
    this.config = config;
    __privateSet(this, _queries2, /* @__PURE__ */ new Map());
  }
  /**
  * Returns the existing `Query` instance for the given options' `queryKey`/`queryHash`, or
  * builds and adds a new one to the cache if none exists yet. Used by framework adapters and
  * plugins (e.g. broadcast/persistence) that need to get-or-create a `Query` directly, bypassing
  * the reactive `QueryObserver` machinery.
  * @param client - The client the query belongs to, used to default its options.
  * @param options - The query options, including the `queryKey`. A new query is created with the
  * options defaulted by {@link QueryClient#defaultQueryOptions}.
  * @param state - The initial state of a newly created query, e.g. when hydrating. Ignored if the
  * query already exists.
  * @returns The existing or newly created query.
  * @example
  * ```ts
  * const queryCache = queryClient.getQueryCache()
  *
  * const query = queryCache.build(queryClient, {
  *   queryKey: ['posts'],
  *   queryFn: fetchPosts,
  * })
  * ```
  */
  build(client, options, state) {
    const queryKey = options.queryKey;
    const queryHash = options.queryHash ?? hashQueryKeyByOptions(queryKey, options);
    let query = this.get(queryHash);
    if (!query) {
      query = new Query({
        client,
        queryKey,
        queryHash,
        options: client.defaultQueryOptions(options),
        state,
        defaultOptions: client.getQueryDefaults(queryKey)
      });
      this.add(query);
    }
    return query;
  }
  /**
  * Adds a query to the cache.
  * @internal
  * @param query - The query to add. If a query with the same hash is already cached, nothing
  * happens.
  */
  add(query) {
    if (!__privateGet(this, _queries2).has(query.queryHash)) {
      __privateGet(this, _queries2).set(query.queryHash, query);
      this.notify({
        type: "added",
        query
      });
    }
  }
  /**
  * Destroys the given `Query` and removes it from the cache, notifying subscribers with a
  * `'removed'` event. A no-op if the query is no longer the one currently stored under its hash
  * (e.g. it was already replaced). Used by plugins (e.g. the broadcast client) that mirror
  * removals across `QueryCache` instances.
  * @param query - The query to remove.
  * @example
  * ```ts
  * const queryCache = queryClient.getQueryCache()
  * const query = queryCache.find({ queryKey: ['posts'] })
  *
  * if (query) {
  *   queryCache.remove(query)
  * }
  * ```
  */
  remove(query) {
    if (__privateGet(this, _queries2).get(query.queryHash) === query) {
      query.destroy();
      __privateGet(this, _queries2).delete(query.queryHash);
      this.notify({
        type: "removed",
        query
      });
    }
  }
  /**
  * Removes all queries from the cache.
  * @example
  * ```ts
  * const queryCache = queryClient.getQueryCache()
  *
  * queryCache.clear()
  * ```
  */
  clear() {
    notifyManager.batch(() => {
      this.getAll().forEach((query) => {
        this.remove(query);
      });
    });
  }
  /**
  * Returns the `Query` instance stored under the given `queryHash`, or `undefined` if none
  * exists. Unlike {@link QueryCache#find}, this looks up by the already-computed hash rather
  * than by `QueryFilters`. Used by plugins (e.g. broadcast/hydration) that already have a hash
  * to look up directly.
  * @param queryHash - The hash of the query to look up.
  * @returns The query stored under the hash, or `undefined`.
  * @example
  * ```ts
  * const queryCache = queryClient.getQueryCache()
  * const queryHash = hashKey(['posts'])
  *
  * const query = queryCache.get(queryHash)
  * ```
  */
  get(queryHash) {
    return __privateGet(this, _queries2).get(queryHash);
  }
  /**
  * Returns all queries within the cache.
  * @returns Every query in the cache.
  * @example
  * ```ts
  * const queryCache = queryClient.getQueryCache()
  *
  * const queries = queryCache.getAll()
  * ```
  */
  getAll() {
    return [...__privateGet(this, _queries2).values()];
  }
  /**
  * A slightly more advanced method that can be used to get an existing query instance from the
  * cache. This instance not only contains all the state for the query, but all of the instances,
  * and underlying guts of the query as well. If the query does not exist, `undefined` is
  * returned.
  *
  * This is not typically needed for most applications, but can come in handy when needing more
  * information about a query in rare scenarios (e.g. looking at `query.state.dataUpdatedAt` to
  * decide whether a query is fresh enough to be used as an initial value).
  * @param filters - The filters to match, including the required `queryKey`. `exact` defaults to
  * `true`.
  * @returns The first matching query, or `undefined`.
  * @see {@link QueryCache#findAll}
  * @example
  * ```ts
  * const queryCache = queryClient.getQueryCache()
  *
  * const query = queryCache.find({ queryKey: ['posts'] })
  * ```
  */
  find(filters) {
    const defaultedFilters = {
      exact: true,
      ...filters
    };
    return this.getAll().find((query) => matchQuery(defaultedFilters, query));
  }
  /**
  * An even more advanced method that can be used to get existing query instances from the cache
  * that partially match a query key. If no queries match, an empty array is returned.
  *
  * This is not typically needed for most applications, but can come in handy when needing more
  * information about queries in rare scenarios.
  * @param filters - The filters to match. Without filters, every query is returned.
  * @returns The matching queries.
  * @see {@link QueryCache#find}
  * @example
  * ```ts
  * const queryCache = queryClient.getQueryCache()
  *
  * const queries = queryCache.findAll({ queryKey: ['posts'] })
  * ```
  */
  findAll(filters = {}) {
    const queries = this.getAll();
    return Object.keys(filters).length > 0 ? queries.filter((query) => matchQuery(filters, query)) : queries;
  }
  /**
  * Notifies every cache listener of an event, in one batch.
  * @internal
  * @param event - The event passed to every listener.
  */
  notify(event) {
    notifyManager.batch(() => {
      this.listeners.forEach((listener) => {
        listener(event);
      });
    });
  }
  /**
  * Calls {@link Query#onFocus} on every cached query, in one batch.
  * @internal
  */
  onFocus() {
    notifyManager.batch(() => {
      this.getAll().forEach((query) => {
        query.onFocus();
      });
    });
  }
  /**
  * Calls {@link Query#onOnline} on every cached query, in one batch.
  * @internal
  */
  onOnline() {
    notifyManager.batch(() => {
      this.getAll().forEach((query) => {
        query.onOnline();
      });
    });
  }
}, _queries2 = new WeakMap(), _a11);

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/queryClient.js
var _queryCache, _mutationCache2, _defaultOptions2, _queryDefaults, _mutationDefaults, _mountCount, _unsubscribeFocus, _unsubscribeOnline, _a12;
var QueryClient = (_a12 = class {
  constructor(config = {}) {
    __privateAdd(this, _queryCache);
    __privateAdd(this, _mutationCache2);
    __privateAdd(this, _defaultOptions2);
    __privateAdd(this, _queryDefaults);
    __privateAdd(this, _mutationDefaults);
    __privateAdd(this, _mountCount);
    __privateAdd(this, _unsubscribeFocus);
    __privateAdd(this, _unsubscribeOnline);
    __privateSet(this, _queryCache, config.queryCache || new QueryCache());
    __privateSet(this, _mutationCache2, config.mutationCache || new MutationCache());
    __privateSet(this, _defaultOptions2, config.defaultOptions || {});
    __privateSet(this, _queryDefaults, /* @__PURE__ */ new Map());
    __privateSet(this, _mutationDefaults, /* @__PURE__ */ new Map());
    __privateSet(this, _mountCount, 0);
  }
  /**
  * Called by a framework adapter's `QueryClientProvider`-equivalent when it mounts, to start
  * listening for focus/online events and resume paused mutations. Ref-counted via an internal
  * mount count, so nested or multiple providers sharing the same `QueryClient` don't tear down
  * the shared listeners until the last one unmounts.
  */
  mount() {
    __privateWrapper(this, _mountCount)._++;
    if (__privateGet(this, _mountCount) !== 1) return;
    __privateSet(this, _unsubscribeFocus, focusManager.subscribe(async (focused) => {
      if (focused) {
        await this.resumePausedMutations();
        __privateGet(this, _queryCache).onFocus();
      }
    }));
    __privateSet(this, _unsubscribeOnline, onlineManager.subscribe(async (online) => {
      if (online) {
        await this.resumePausedMutations();
        __privateGet(this, _queryCache).onOnline();
      }
    }));
  }
  /**
  * The inverse of {@link QueryClient#mount} — called by a framework adapter's
  * `QueryClientProvider`-equivalent when it unmounts. Only tears down the focus/online
  * listeners once the mount count returns to `0`.
  */
  unmount() {
    var _a13, _b;
    __privateWrapper(this, _mountCount)._--;
    if (__privateGet(this, _mountCount) !== 0) return;
    (_a13 = __privateGet(this, _unsubscribeFocus)) == null ? void 0 : _a13.call(this);
    __privateSet(this, _unsubscribeFocus, void 0);
    (_b = __privateGet(this, _unsubscribeOnline)) == null ? void 0 : _b.call(this);
    __privateSet(this, _unsubscribeOnline, void 0);
  }
  /**
  * Returns the number of queries in the cache that are currently fetching, optionally
  * matching a set of filters. This includes background-fetching, loading new pages, and
  * loading more infinite query results.
  * @param filters - Narrows down which fetching queries are counted. Without filters, every
  * fetching query is counted.
  * @returns The number of matching queries whose `fetchStatus` is `'fetching'`.
  * @example
  * ```ts
  * if (queryClient.isFetching()) {
  *   console.log('At least one query is fetching!')
  * }
  * ```
  */
  isFetching(filters) {
    return __privateGet(this, _queryCache).findAll({
      ...filters,
      fetchStatus: "fetching"
    }).length;
  }
  /**
  * Returns the number of mutations in the cache that are currently pending, optionally
  * matching a set of filters.
  * @param filters - Narrows down which pending mutations are counted. Without filters, every
  * pending mutation is counted.
  * @returns The number of matching mutations whose `status` is `'pending'`.
  * @example
  * ```ts
  * if (queryClient.isMutating()) {
  *   console.log('At least one mutation is pending!')
  * }
  * ```
  */
  isMutating(filters) {
    return __privateGet(this, _mutationCache2).findAll({
      ...filters,
      status: "pending"
    }).length;
  }
  /**
  * Imperative (non-reactive) way to retrieve data for a QueryKey.
  * Should only be used in callbacks or functions where reading the latest data is necessary, e.g. for optimistic updates.
  *
  * Hint: Do not use this function inside a component, because it won't receive updates.
  * Use `useQuery` to create a `QueryObserver` that subscribes to changes.
  * @param queryKey - The query key of the query to read.
  * @returns The cached data for the query, or `undefined` if no query with this key has been observed yet.
  * @see {@link QueryClient#getQueriesData}
  */
  getQueryData(queryKey) {
    var _a13;
    const options = this.defaultQueryOptions({ queryKey });
    return (_a13 = __privateGet(this, _queryCache).get(options.queryHash)) == null ? void 0 : _a13.state.data;
  }
  /**
  * Returns the cached data of a query, or fetches it if there is none. With `revalidateIfStale`,
  * stale cached data is also refetched in the background.
  * @param options - The query options. If the query has no cached data yet, it is fetched with
  * these options.
  * @returns A promise that resolves to the cached data, or to the fetched data if nothing was
  * cached yet.
  * @deprecated Use queryClient.query({ ...options, staleTime: 'static' }) instead. This method will be removed in the next major version.
  */
  ensureQueryData(options) {
    const defaultedOptions = this.defaultQueryOptions(options);
    const query = __privateGet(this, _queryCache).build(this, defaultedOptions);
    const cachedData = query.state.data;
    if (cachedData === void 0) return this.fetchQuery(options);
    if (options.revalidateIfStale && query.isStaleByTime(resolveQueryValue(defaultedOptions.staleTime, query))) this.prefetchQuery(defaultedOptions);
    return Promise.resolve(cachedData);
  }
  /**
  * Imperative (non-reactive) way to retrieve the cached data of multiple queries at once.
  * Only queries matching the given filters are returned; if none match, an empty array is
  * returned.
  *
  * Because the matched queries can hold data of different shapes (e.g. a broad filter can match
  * queries with unrelated data types), the `TQueryFnData` generic defaults to `unknown` rather
  * than being inferred. Passing a more specific type is a convenience for call sites that know
  * every matched query holds the same shape — it is not checked against the actual cache
  * contents.
  * @param filters - The filters that select which queries to read.
  * @returns An array of query key and data pairs. The data is `undefined` for a query with no cached data.
  * @see {@link QueryClient#getQueryData}
  * @example
  * ```ts
  * const data = queryClient.getQueriesData({ queryKey: ['posts'] })
  * ```
  */
  getQueriesData(filters) {
    return __privateGet(this, _queryCache).findAll(filters).map(({ queryKey, state }) => {
      return [queryKey, state.data];
    });
  }
  /**
  * Synchronous way to immediately update a query's cached data. If the updater (or the value
  * passed) resolves to `undefined`, the cache is left untouched and no query is created;
  * otherwise, if the query does not exist yet, it will be created. To update multiple queries
  * at once by partially matching query keys, use {@link QueryClient#setQueriesData} instead.
  *
  * Updates must be performed immutably: do not mutate `oldData`, or data previously retrieved
  * via {@link QueryClient#getQueryData}, in place.
  * @param queryKey - The query key to set data for.
  * @param updater - Either the new data, or a function that receives the current data (which
  * may be `undefined`) and returns the new data.
  * @param options - Set `updatedAt` to override the timestamp the written data is recorded with.
  * @returns The data that was written, or `undefined` if the updater returned `undefined` — in that case
  * the write is skipped and the cache is left unchanged.
  * @example
  * ```ts
  * queryClient.setQueryData(['posts'], newPosts)
  *
  * // Or, using an updater function that receives the current data:
  * queryClient.setQueryData(['posts'], (oldPosts) => [...oldPosts, newPost])
  * ```
  */
  setQueryData(queryKey, updater, options) {
    var _a13;
    const defaultedOptions = this.defaultQueryOptions({ queryKey });
    const prevData = (_a13 = __privateGet(this, _queryCache).get(defaultedOptions.queryHash)) == null ? void 0 : _a13.state.data;
    const data = functionalUpdate(updater, prevData);
    if (data === void 0) return;
    return __privateGet(this, _queryCache).build(this, defaultedOptions).setData(data, {
      ...options,
      manual: true
    });
  }
  /**
  * Synchronous way to immediately update the cached data of multiple queries at once, using
  * filters or partial query key matching. Only queries that already exist and match the given
  * filters are updated; no new cache entries are created. Internally this calls
  * {@link QueryClient#setQueryData} for each matching query.
  * @param filters - The filters that select which existing queries to update.
  * @param updater - Either the new data, or a function that receives each matched query's current
  * data (which may be `undefined`) and returns the new data.
  * @param options - Set `updatedAt` to override the timestamp the written data is recorded with.
  * @returns One `[queryKey, data]` tuple per matched query, in the same shape and with the same
  * `undefined` case as {@link QueryClient#setQueryData}.
  * @example
  * ```ts
  * queryClient.setQueriesData({ queryKey: ['posts'] }, (oldPosts) =>
  *   oldPosts ? oldPosts.filter((post) => post.id !== deletedId) : oldPosts,
  * )
  * ```
  */
  setQueriesData(filters, updater, options) {
    return notifyManager.batch(() => __privateGet(this, _queryCache).findAll(filters).map(({ queryKey }) => [queryKey, this.setQueryData(queryKey, updater, options)]));
  }
  /**
  * Imperative (non-reactive) way to retrieve an existing query's state. If the query does not
  * exist, `undefined` is returned.
  * @param queryKey - The query key of the query to read.
  * @returns The query's state, or `undefined` if no query with this key exists.
  * @example
  * ```ts
  * const state = queryClient.getQueryState(['posts'])
  * console.log(state?.dataUpdatedAt)
  * ```
  */
  getQueryState(queryKey) {
    var _a13;
    const options = this.defaultQueryOptions({ queryKey });
    return (_a13 = __privateGet(this, _queryCache).get(options.queryHash)) == null ? void 0 : _a13.state;
  }
  /**
  * Removes queries from the cache that match the given filters. Unlike
  * {@link QueryClient#invalidateQueries} or {@link QueryClient#refetchQueries}, this removes
  * matching queries from the cache instead of refetching them. Without filters, every query in
  * the cache is removed.
  * @param filters - The filters that select which queries to remove. Without filters, every query
  * is removed.
  * @example
  * ```ts
  * queryClient.removeQueries({ queryKey: ['posts'], exact: true })
  * ```
  */
  removeQueries(filters) {
    const queryCache = __privateGet(this, _queryCache);
    notifyManager.batch(() => {
      queryCache.findAll(filters).forEach((query) => {
        queryCache.remove(query);
      });
    });
  }
  /**
  * Resets queries matching the given filters back to their initial state (e.g. any
  * `initialData`), notifying subscribers rather than removing them. Active queries among the
  * matched set are then refetched, and the returned promise resolves once that refetch settles.
  * @param filters - The filters that select which queries to reset. Without filters, every query
  * is reset.
  * @param options - Passed to the refetch of the active matched queries, e.g. `cancelRefetch` and
  * `throwOnError`.
  * @returns A promise that resolves once the refetch of the active matched queries settles.
  * @example
  * ```ts
  * await queryClient.resetQueries({ queryKey: ['posts'], exact: true })
  * ```
  */
  resetQueries(filters, options) {
    const queryCache = __privateGet(this, _queryCache);
    return notifyManager.batch(() => {
      const matched = queryCache.findAll(filters);
      const queriesToRefetch = new Set(matched);
      matched.forEach((query) => {
        query.reset();
      });
      return this.refetchQueries({
        type: "active",
        predicate: (query) => queriesToRefetch.has(query)
      }, options);
    });
  }
  /**
  * Cancels outgoing fetches for queries matching the given filters. Most useful when performing
  * optimistic updates, since any outgoing refetch that resolves afterwards would otherwise
  * overwrite the optimistic update. By default (`revert: true`), a cancelled query's data is
  * reverted to its state before the outgoing fetch started.
  *
  * The returned promise never rejects, even if individual cancellations fail.
  * @param filters - The filters that select which queries to cancel. Without filters, every query
  * is cancelled.
  * @param cancelOptions - Passed to each matched query's cancellation. `revert` defaults to
  * `true`.
  * @returns A promise that resolves once every cancellation has settled.
  * @example
  * ```ts
  * await queryClient.cancelQueries({ queryKey: ['posts'], exact: true })
  * ```
  */
  cancelQueries(filters, cancelOptions = {}) {
    const defaultedCancelOptions = {
      revert: true,
      ...cancelOptions
    };
    const promises = notifyManager.batch(() => __privateGet(this, _queryCache).findAll(filters).map((query) => query.cancel(defaultedCancelOptions)));
    return Promise.all(promises).then(noop).catch(noop);
  }
  /**
  * Marks queries matching the given filters as invalidated. Unlike
  * {@link QueryClient#removeQueries}, invalidated queries stay in the cache.
  *
  * Unless `filters.refetchType` is `'none'`, matching queries are then refetched via
  * {@link QueryClient#refetchQueries}, using `filters.refetchType` if set, otherwise
  * `filters.type`, otherwise `'active'`.
  * @param filters - The filters that select which queries to invalidate, plus `refetchType` to
  * control which of them to refetch afterwards. Without filters, every query is invalidated.
  * @param options - Passed to {@link QueryClient#refetchQueries}, e.g. `cancelRefetch` and
  * `throwOnError`.
  * @returns A promise that resolves once the refetch settles, or immediately if `refetchType` is
  * `'none'`.
  * @example
  * ```ts
  * await queryClient.invalidateQueries({ queryKey: ['posts'], refetchType: 'active' })
  * ```
  */
  invalidateQueries(filters, options = {}) {
    return notifyManager.batch(() => {
      __privateGet(this, _queryCache).findAll(filters).forEach((query) => {
        query.invalidate();
      });
      if ((filters == null ? void 0 : filters.refetchType) === "none") return Promise.resolve();
      return this.refetchQueries({
        ...filters,
        type: (filters == null ? void 0 : filters.refetchType) ?? (filters == null ? void 0 : filters.type) ?? "active"
      }, options);
    });
  }
  /**
  * Refetches queries matching the given filters, regardless of whether they are stale. Without
  * filters, every query in the cache is refetched. Queries that are disabled, or static (only
  * have observers with a static `staleTime`), are never refetched.
  *
  * By default (`cancelRefetch: true`), a currently running fetch is cancelled before the new
  * one starts. The returned promise does not reject on individual query failures unless
  * `throwOnError` is `true`.
  *
  * Initially paused fetches do not delay the returned promise. Their later errors are handled
  * even when `throwOnError` is `true`.
  * @param filters - The filters that select which queries to refetch. Without filters, every query
  * in the cache is included.
  * @param options - Set `cancelRefetch` to `false` to keep a running fetch instead of cancelling
  * it, and `throwOnError` to `true` to reject when a refetch that was not initially paused fails.
  * @returns A promise that resolves once all matching refetches that were not initially paused
  * have settled.
  * @example
  * ```ts
  * // refetch all active queries partially matching a query key:
  * await queryClient.refetchQueries({ queryKey: ['posts'], type: 'active' })
  * ```
  */
  refetchQueries(filters, options = {}) {
    const fetchOptions = {
      ...options,
      cancelRefetch: options.cancelRefetch ?? true
    };
    const promises = notifyManager.batch(() => __privateGet(this, _queryCache).findAll(filters).filter((query) => !query.isDisabled() && !query.isStatic()).map((query) => {
      let promise = query.fetch(void 0, fetchOptions);
      const isPaused = query.state.fetchStatus === "paused";
      if (!fetchOptions.throwOnError || isPaused) promise = promise.catch(noop);
      return isPaused ? Promise.resolve() : promise;
    }));
    return Promise.all(promises).then(noop);
  }
  /**
  * Asynchronous method to fetch and cache a query, resolving with the data or throwing with
  * the error.
  *
  * If the query already exists in the cache and its data is not stale (per the given
  * `staleTime`), the cached data is returned without fetching. Otherwise, the query is fetched
  * and the promise resolves once the fetch settles. If a `select` function is provided, it is
  * applied to the data in both cases (cached or freshly fetched) before it is returned.
  *
  * Unlike a reactive observer, retries are disabled by default here (`retry: false`) unless
  * explicitly configured, since there is no component to catch a thrown error and retry through
  * re-render.
  *
  * The accepted options are `QueryObserverOptions` minus the fields that only make sense for a
  * reactive observer — `enabled`, `refetchInterval`, `refetchIntervalInBackground`,
  * `refetchOnWindowFocus`, `refetchOnReconnect`, `refetchOnMount`, `retryOnMount`,
  * `notifyOnChangeProps`, `throwOnError`, `suspense`, and `placeholderData` are not part of this
  * method's options.
  *
  * This method replaces the deprecated `fetchQuery`, and — combined with
  * `{ staleTime: 'static' }` — the deprecated `ensureQueryData`.
  * @param options - The query options, including the `queryKey` and the `queryFn` used if the
  * query needs to fetch.
  * @returns A promise that resolves to the data, or to the result of `select` if provided. It
  * rejects with the error from the fetch or from `select`.
  * @example
  * ```ts
  * try {
  *   const data = await queryClient.query({ queryKey, queryFn, staleTime: 10000 })
  * } catch (error) {
  *   console.log(error)
  * }
  * ```
  */
  async query(options) {
    const defaultedOptions = this.defaultQueryOptions(options);
    if (defaultedOptions.retry === void 0) defaultedOptions.retry = false;
    const query = __privateGet(this, _queryCache).build(this, defaultedOptions);
    const queryData = query.isStaleByTime(resolveQueryValue(defaultedOptions.staleTime, query)) ? await query.fetch(defaultedOptions) : query.state.data;
    const select = defaultedOptions.select;
    if (select) return select(queryData);
    return queryData;
  }
  /**
  * Fetches and caches a query, or returns its cached data if it isn't stale. Unlike in observers,
  * the fetch isn't retried unless `retry` is set.
  * @param options - The query options, including the `queryKey` and the `queryFn` used if the
  * query needs to fetch.
  * @returns A promise that resolves to the cached or fetched data, or rejects with the fetch
  * error.
  * @deprecated Use queryClient.query(options) instead. This method will be removed in the next major version.
  */
  fetchQuery(options) {
    const defaultedOptions = this.defaultQueryOptions(options);
    if (defaultedOptions.retry === void 0) defaultedOptions.retry = false;
    const query = __privateGet(this, _queryCache).build(this, defaultedOptions);
    return query.isStaleByTime(resolveQueryValue(defaultedOptions.staleTime, query)) ? query.fetch(defaultedOptions) : Promise.resolve(query.state.data);
  }
  /**
  * Fetches and caches a query like {@link QueryClient#fetchQuery}, but ignores the result and any
  * error.
  * @param options - The query options, including the `queryKey` and the `queryFn` used if the
  * query needs to fetch.
  * @returns A promise that resolves once the fetch settles. It never rejects.
  * @deprecated Use queryClient.query(options) instead. You can swallow errors with `.catch(noop)`. This method will be removed in the next major version.
  */
  prefetchQuery(options) {
    return this.fetchQuery(options).then(noop).catch(noop);
  }
  /**
  * Asynchronous method to fetch and cache an infinite query, resolving with an
  * {@link InfiniteData} object or throwing with the error.
  *
  * Requires `initialPageParam` and `getNextPageParam`. Use `pages` to specify how many
  * pages to fetch. If you omit `pages`, the client fetches up to the number of cached
  * pages, or one page if the cache has no pages.
  *
  * This method replaces the deprecated `fetchInfiniteQuery`, and — combined with
  * `{ staleTime: 'static' }` — the deprecated `ensureInfiniteQueryData`.
  * @param options - The query to fetch and the options that control which pages to fetch.
  * @returns A promise that resolves to the {@link InfiniteData}, or to the result of `select` if
  * provided. It rejects with the error from the fetch or from `select`.
  * @example
  * ```ts
  * try {
  *   const data = await queryClient.infiniteQuery({
  *     queryKey,
  *     queryFn,
  *     initialPageParam: 0,
  *     getNextPageParam: (lastPage) => lastPage.nextCursor,
  *   })
  *   console.log(data.pages)
  * } catch (error) {
  *   console.log(error)
  * }
  * ```
  */
  infiniteQuery(options) {
    options._type = "infinite";
    return this.query(options);
  }
  /**
  * Fetches and caches an infinite query, or returns its cached data if it isn't stale.
  * @param options - The infinite query options, including `initialPageParam` and `getNextPageParam`.
  * @returns A promise that resolves to the cached or fetched {@link InfiniteData}, or rejects with
  * the fetch error.
  * @deprecated Use queryClient.infiniteQuery(options) instead. This method will be removed in the next major version.
  */
  fetchInfiniteQuery(options) {
    options._type = "infinite";
    return this.fetchQuery(options);
  }
  /**
  * Fetches and caches an infinite query like {@link QueryClient#fetchInfiniteQuery}, but ignores
  * the result and any error.
  * @param options - The infinite query options, including `initialPageParam` and `getNextPageParam`.
  * @returns A promise that resolves once the fetch settles. It never rejects.
  * @deprecated Use queryClient.infiniteQuery(options) instead. You can swallow errors with `.catch(noop)`. This method will be removed in the next major version.
  */
  prefetchInfiniteQuery(options) {
    return this.fetchInfiniteQuery(options).then(noop).catch(noop);
  }
  /**
  * Returns the cached data of an infinite query, or fetches it if there is none. With
  * `revalidateIfStale`, stale cached data is also refetched in the background.
  * @param options - The infinite query options, including `initialPageParam` and `getNextPageParam`.
  * @returns A promise that resolves to the cached {@link InfiniteData}, or to the fetched data if
  * nothing was cached yet.
  * @deprecated Use queryClient.infiniteQuery({ ...options, staleTime: 'static' }) instead. This method will be removed in the next major version.
  */
  ensureInfiniteQueryData(options) {
    options._type = "infinite";
    return this.ensureQueryData(options);
  }
  /**
  * Resumes mutations that were paused because there was no network connection. Does nothing
  * (resolving immediately) if the client is currently offline.
  * @returns A promise that resolves once the resumed mutations have settled.
  * @example
  * ```ts
  * import { QueryClient } from '@tanstack/query-core'
  *
  * const queryClient = new QueryClient()
  * await queryClient.resumePausedMutations()
  * ```
  */
  resumePausedMutations() {
    if (onlineManager.isOnline()) return __privateGet(this, _mutationCache2).resumePausedMutations();
    return Promise.resolve();
  }
  /**
  * Returns the query cache this client is connected to.
  * @returns The {@link QueryCache} instance.
  * @example
  * ```ts
  * import { QueryClient } from '@tanstack/query-core'
  *
  * const queryClient = new QueryClient()
  * const queryCache = queryClient.getQueryCache()
  * const queries = queryCache.findAll({ queryKey: ['posts'] })
  * ```
  */
  getQueryCache() {
    return __privateGet(this, _queryCache);
  }
  /**
  * Returns the mutation cache this client is connected to.
  * @returns The {@link MutationCache} instance.
  * @example
  * ```ts
  * import { QueryClient } from '@tanstack/query-core'
  *
  * const queryClient = new QueryClient()
  * const mutationCache = queryClient.getMutationCache()
  * const mutations = mutationCache.findAll({ status: 'pending' })
  * ```
  */
  getMutationCache() {
    return __privateGet(this, _mutationCache2);
  }
  /**
  * Returns the default options that were set when creating the client, or via
  * {@link QueryClient#setDefaultOptions}.
  * @returns The client's current default options.
  * @example
  * ```ts
  * import { QueryClient } from '@tanstack/query-core'
  *
  * const queryClient = new QueryClient()
  * const defaultOptions = queryClient.getDefaultOptions()
  * ```
  */
  getDefaultOptions() {
    return __privateGet(this, _defaultOptions2);
  }
  /**
  * Dynamically sets the default options for this client, overwriting any previously defined
  * default options.
  * @param options - The new default options for queries and mutations.
  * @see {@link QueryClient#getDefaultOptions}
  * @example
  * ```ts
  * import { QueryClient } from '@tanstack/query-core'
  *
  * const queryClient = new QueryClient()
  * queryClient.setDefaultOptions({
  *   queries: {
  *     staleTime: Infinity,
  *   },
  * })
  * ```
  */
  setDefaultOptions(options) {
    __privateSet(this, _defaultOptions2, options);
  }
  /**
  * Sets default options for queries whose query key partially matches the given `queryKey`.
  *
  * If several registered query defaults match a given query key, they are merged together in
  * registration order by {@link QueryClient#getQueryDefaults}, so register defaults from the
  * most generic key to the least generic one — more specific defaults should be registered
  * after more generic ones so they take precedence.
  * @param queryKey - The query key that query keys are partially matched against.
  * @param options - The default options applied to matching queries.
  * @example
  * ```ts
  * queryClient.setQueryDefaults(['posts'], { queryFn: fetchPosts })
  *
  * await queryClient.query({ queryKey: ['posts'] })
  * ```
  */
  setQueryDefaults(queryKey, options) {
    __privateGet(this, _queryDefaults).set(hashKey(queryKey), {
      queryKey,
      defaultOptions: options
    });
  }
  /**
  * Returns the default options registered for queries whose query key partially matches the
  * given `queryKey`, via {@link QueryClient#setQueryDefaults}. If multiple registered defaults
  * match, they are merged together in registration order.
  * @param queryKey - The query key to look up registered defaults for.
  * @returns The merged default options of every registration that matches, or an empty object if
  * none match.
  * @example
  * ```ts
  * const defaultOptions = queryClient.getQueryDefaults(['posts'])
  * ```
  */
  getQueryDefaults(queryKey) {
    const defaults = [...__privateGet(this, _queryDefaults).values()];
    const result = {};
    defaults.forEach((queryDefault) => {
      if (partialMatchKey(queryKey, queryDefault.queryKey)) Object.assign(result, queryDefault.defaultOptions);
    });
    return result;
  }
  /**
  * Sets default options for mutations whose mutation key partially matches the given
  * `mutationKey`. As with {@link QueryClient#setQueryDefaults}, the order of registration
  * matters when several registered defaults match the same mutation key.
  * @param mutationKey - The mutation key that mutation keys are partially matched against.
  * @param options - The default options applied to matching mutations.
  * @see {@link QueryClient#getMutationDefaults}
  * @example
  * ```ts
  * queryClient.setMutationDefaults(['addPost'], { mutationFn: addPost })
  * ```
  */
  setMutationDefaults(mutationKey, options) {
    __privateGet(this, _mutationDefaults).set(hashKey(mutationKey), {
      mutationKey,
      defaultOptions: options
    });
  }
  /**
  * Returns the default options registered for mutations whose mutation key partially matches
  * the given `mutationKey`, via {@link QueryClient#setMutationDefaults}. If multiple registered
  * defaults match, they are merged together in registration order.
  * @param mutationKey - The mutation key to look up registered defaults for.
  * @returns The merged default options of every registration that matches, or an empty object if
  * none match.
  * @example
  * ```ts
  * const defaultOptions = queryClient.getMutationDefaults(['addPost'])
  * ```
  */
  getMutationDefaults(mutationKey) {
    const defaults = [...__privateGet(this, _mutationDefaults).values()];
    const result = {};
    defaults.forEach((queryDefault) => {
      if (partialMatchKey(mutationKey, queryDefault.mutationKey)) Object.assign(result, queryDefault.defaultOptions);
    });
    return result;
  }
  /**
  * Called by framework adapters (e.g. inside `useQuery`) to resolve the options passed by the
  * caller into their final, defaulted form: merging the client's own `defaultOptions.queries`,
  * then `queryClient.setQueryDefaults` for the given `queryKey`, then the caller's options on
  * top. A no-op if the options are already defaulted (`_defaulted: true`).
  * @param options - The query options passed by the caller.
  * @returns The defaulted options, with `queryHash` and dependent defaults (e.g.
  * `refetchOnReconnect`) filled in.
  */
  defaultQueryOptions(options) {
    if (options._defaulted) return options;
    const defaultedOptions = {
      ...__privateGet(this, _defaultOptions2).queries,
      ...this.getQueryDefaults(options.queryKey),
      ...options,
      _defaulted: true
    };
    if (!defaultedOptions.queryHash) defaultedOptions.queryHash = hashQueryKeyByOptions(defaultedOptions.queryKey, defaultedOptions);
    if (defaultedOptions.refetchOnReconnect === void 0) defaultedOptions.refetchOnReconnect = defaultedOptions.networkMode !== "always";
    if (defaultedOptions.throwOnError === void 0) defaultedOptions.throwOnError = !!defaultedOptions.suspense;
    if (!defaultedOptions.networkMode && defaultedOptions.persister) defaultedOptions.networkMode = "offlineFirst";
    if (defaultedOptions.queryFn === skipToken) defaultedOptions.enabled = false;
    return defaultedOptions;
  }
  /**
  * The mutation counterpart of {@link QueryClient#defaultQueryOptions}. Called by framework
  * adapters (e.g. inside `useMutation`) to merge the client's `defaultOptions.mutations`, then
  * `queryClient.setMutationDefaults` for the given `mutationKey`, then the caller's options on
  * top. A no-op if the options are already defaulted (`_defaulted: true`).
  * @param options - The mutation options passed by the caller.
  * @returns The defaulted options.
  */
  defaultMutationOptions(options) {
    if (options == null ? void 0 : options._defaulted) return options;
    return {
      ...__privateGet(this, _defaultOptions2).mutations,
      ...(options == null ? void 0 : options.mutationKey) && this.getMutationDefaults(options.mutationKey),
      ...options,
      _defaulted: true
    };
  }
  /**
  * Clears both the query cache and the mutation cache this client is connected to.
  * This clears their garbage collection timers and cancels in-flight query fetches.
  * Running mutations continue to execute.
  * @example
  * ```ts
  * import { QueryClient } from '@tanstack/query-core'
  *
  * const queryClient = new QueryClient()
  * queryClient.clear()
  * ```
  */
  clear() {
    __privateGet(this, _queryCache).clear();
    __privateGet(this, _mutationCache2).clear();
  }
}, _queryCache = new WeakMap(), _mutationCache2 = new WeakMap(), _defaultOptions2 = new WeakMap(), _queryDefaults = new WeakMap(), _mutationDefaults = new WeakMap(), _mountCount = new WeakMap(), _unsubscribeFocus = new WeakMap(), _unsubscribeOnline = new WeakMap(), _a12);

// node_modules/.pnpm/@tanstack+query-core@5.108.4/node_modules/@tanstack/query-core/build/modern/types.js
var dataTagSymbol = Symbol();
var dataTagErrorSymbol = Symbol();
var unsetMarker = Symbol();

// node_modules/.pnpm/@tanstack+react-query@5.108.4_@types+react@19.3.3_react@19.3.1/node_modules/@tanstack/react-query/build/modern/errorBoundaryUtils.js
var React4 = __toESM(require_react(), 1);
var ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query) => {
  const throwOnError = (query == null ? void 0 : query.state.status) === "error" && typeof options.throwOnError === "function" ? shouldThrowError(options.throwOnError, [query.state.error, query]) : options.throwOnError;
  if (options.suspense || throwOnError) {
    if (!errorResetBoundary.isReset()) options.retryOnMount = false;
  }
};
var useClearResetErrorBoundary = (errorResetBoundary) => {
  React4.useEffect(() => {
    errorResetBoundary.clearReset();
  }, [errorResetBoundary]);
};
var getHasError = ({ result, errorResetBoundary, throwOnError, query, suspense }) => {
  return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || shouldThrowError(throwOnError, [result.error, query]));
};

// node_modules/.pnpm/@tanstack+react-query@5.108.4_@types+react@19.3.3_react@19.3.1/node_modules/@tanstack/react-query/build/modern/suspense.js
var ensureSuspenseTimers = (defaultedOptions) => {
  if (defaultedOptions.suspense) {
    const MIN_SUSPENSE_TIME_MS = 1e3;
    const clamp = (value) => value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
    const originalStaleTime = defaultedOptions.staleTime;
    defaultedOptions.staleTime = typeof originalStaleTime === "function" ? (...args) => clamp(originalStaleTime(...args)) : clamp(originalStaleTime);
    if (typeof defaultedOptions.gcTime === "number") defaultedOptions.gcTime = Math.max(defaultedOptions.gcTime, MIN_SUSPENSE_TIME_MS);
  }
};
var shouldSuspend = (defaultedOptions, result) => (defaultedOptions == null ? void 0 : defaultedOptions.suspense) && result.isPending;
var fetchOptimistic = (defaultedOptions, observer, errorResetBoundary) => observer.fetchOptimistic(defaultedOptions).catch(() => {
  errorResetBoundary.clearReset();
});

// node_modules/.pnpm/@tanstack+react-query@5.108.4_@types+react@19.3.3_react@19.3.1/node_modules/@tanstack/react-query/build/modern/useQueries.js
var React5 = __toESM(require_react(), 1);
function useQueries({ queries, ...options }, queryClient) {
  const client = useQueryClient(queryClient);
  const isRestoring = useIsRestoring();
  const errorResetBoundary = useQueryErrorResetBoundary();
  const subscribed = options.subscribed !== false;
  const defaultedQueries = React5.useMemo(() => queries.map((opts) => {
    const defaultedOptions = client.defaultQueryOptions(opts);
    defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : subscribed ? "optimistic" : void 0;
    return defaultedOptions;
  }), [
    queries,
    client,
    isRestoring,
    subscribed
  ]);
  defaultedQueries.forEach((queryOptions2) => {
    ensureSuspenseTimers(queryOptions2);
    const query = client.getQueryCache().get(queryOptions2.queryHash);
    ensurePreventErrorBoundaryRetry(queryOptions2, errorResetBoundary, query);
  });
  useClearResetErrorBoundary(errorResetBoundary);
  const [observer] = React5.useState(() => new QueriesObserver(client, defaultedQueries, options));
  const [optimisticResult, getCombinedResult, trackResult] = observer.getOptimisticResult(defaultedQueries, options.combine);
  React5.useEffect(() => {
    observer.setQueries(defaultedQueries, options);
  }, [
    defaultedQueries,
    options,
    observer
  ]);
  const shouldSubscribe = !isRestoring && subscribed;
  React5.useSyncExternalStore(React5.useCallback((onStoreChange) => shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop, [observer, shouldSubscribe]), () => observer.getCurrentResult(), () => observer.getCurrentResult());
  const suspensePromises = optimisticResult.some((result, index) => shouldSuspend(defaultedQueries[index], result)) ? optimisticResult.flatMap((result, index) => {
    const opts = defaultedQueries[index];
    if (opts && shouldSuspend(opts, result)) {
      const queryObserver = new QueryObserver(client, opts);
      return fetchOptimistic(opts, queryObserver, errorResetBoundary);
    }
    return [];
  }) : [];
  if (suspensePromises.length > 0) throw Promise.all(suspensePromises);
  const firstSingleResultWhichShouldThrow = optimisticResult.find((result, index) => {
    const query = defaultedQueries[index];
    return query && getHasError({
      result,
      errorResetBoundary,
      throwOnError: query.throwOnError,
      query: client.getQueryCache().get(query.queryHash),
      suspense: query.suspense
    });
  });
  if (firstSingleResultWhichShouldThrow) throw firstSingleResultWhichShouldThrow.error;
  return getCombinedResult(trackResult());
}

// node_modules/.pnpm/@tanstack+react-query@5.108.4_@types+react@19.3.3_react@19.3.1/node_modules/@tanstack/react-query/build/modern/useBaseQuery.js
var React6 = __toESM(require_react(), 1);
function useBaseQuery(options, Observer, queryClient) {
  if (true) {
    if (typeof options !== "object" || Array.isArray(options)) throw new Error('Bad argument type. Starting with v5, only the "Object" form is allowed when calling query related functions. Please use the error stack to find the culprit call. More info here: https://tanstack.com/query/latest/docs/react/guides/migrating-to-v5#supports-a-single-signature-one-object');
  }
  const isRestoring = useIsRestoring();
  const errorResetBoundary = useQueryErrorResetBoundary();
  const client = useQueryClient(queryClient);
  const defaultedOptions = client.defaultQueryOptions(options);
  const query = client.getQueryCache().get(defaultedOptions.queryHash);
  if (true) {
    if (!defaultedOptions.queryFn) console.error(`[${defaultedOptions.queryHash}]: No queryFn was passed as an option, and no default queryFn was found. The queryFn parameter is only optional when using a default queryFn. More info here: https://tanstack.com/query/latest/docs/framework/react/guides/default-query-function`);
  }
  const subscribed = options.subscribed !== false;
  defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : subscribed ? "optimistic" : void 0;
  ensureSuspenseTimers(defaultedOptions);
  ensurePreventErrorBoundaryRetry(defaultedOptions, errorResetBoundary, query);
  useClearResetErrorBoundary(errorResetBoundary);
  const [observer] = React6.useState(() => new Observer(client, defaultedOptions));
  const result = observer.getOptimisticResult(defaultedOptions);
  React6.useEffect(() => {
    observer.setOptions(defaultedOptions);
  }, [defaultedOptions, observer]);
  const shouldSubscribe = !isRestoring && subscribed;
  React6.useSyncExternalStore(React6.useCallback((onStoreChange) => {
    const unsubscribe = shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop;
    observer.updateResult();
    return unsubscribe;
  }, [observer, shouldSubscribe]), () => observer.getCurrentResult(), () => observer.getCurrentResult());
  if (shouldSuspend(defaultedOptions, result)) throw fetchOptimistic(defaultedOptions, observer, errorResetBoundary);
  if (getHasError({
    result,
    errorResetBoundary,
    throwOnError: defaultedOptions.throwOnError,
    query,
    suspense: defaultedOptions.suspense
  })) throw result.error;
  return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}

// node_modules/.pnpm/@tanstack+react-query@5.108.4_@types+react@19.3.3_react@19.3.1/node_modules/@tanstack/react-query/build/modern/useQuery.js
function useQuery(options, queryClient) {
  return useBaseQuery(options, QueryObserver, queryClient);
}

// node_modules/.pnpm/@tanstack+react-query@5.108.4_@types+react@19.3.3_react@19.3.1/node_modules/@tanstack/react-query/build/modern/HydrationBoundary.js
var React7 = __toESM(require_react(), 1);

// node_modules/.pnpm/@tanstack+react-query@5.108.4_@types+react@19.3.3_react@19.3.1/node_modules/@tanstack/react-query/build/modern/useIsFetching.js
var React8 = __toESM(require_react(), 1);

// node_modules/.pnpm/@tanstack+react-query@5.108.4_@types+react@19.3.3_react@19.3.1/node_modules/@tanstack/react-query/build/modern/useMutationState.js
var React9 = __toESM(require_react(), 1);
function useIsMutating(filters, queryClient) {
  const client = useQueryClient(queryClient);
  return useMutationState({ filters: {
    ...filters,
    status: "pending"
  } }, client).length;
}
function createSnapshotFactory() {
  let previousResult;
  return (mutationCache, options) => {
    let inputs = [];
    let snapshot;
    return () => {
      const mutations = mutationCache.findAll(options.filters);
      const nextInputs = mutations.flatMap((mutation) => [mutation, mutation.state]);
      if (!snapshot || nextInputs.length !== inputs.length || nextInputs.some((input, index) => !Object.is(input, inputs[index]))) {
        inputs = nextInputs;
        snapshot = replaceEqualDeep(previousResult, mutations.map((mutation) => options.select ? options.select(mutation) : mutation.state));
        previousResult = snapshot;
      }
      return snapshot;
    };
  };
}
function useMutationState(options = {}, queryClient) {
  const mutationCache = useQueryClient(queryClient).getMutationCache();
  const [createSnapshot] = React9.useState(() => createSnapshotFactory());
  const getSnapshot = createSnapshot(mutationCache, options);
  return React9.useSyncExternalStore(React9.useCallback((onStoreChange) => mutationCache.subscribe(notifyManager.batchCalls(onStoreChange)), [mutationCache]), getSnapshot, getSnapshot);
}

// node_modules/.pnpm/@tanstack+react-query@5.108.4_@types+react@19.3.3_react@19.3.1/node_modules/@tanstack/react-query/build/modern/useMutation.js
var React10 = __toESM(require_react(), 1);
function useMutation(options, queryClient) {
  const client = useQueryClient(queryClient);
  const [observer] = React10.useState(() => new MutationObserver(client, options));
  React10.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = React10.useSyncExternalStore(React10.useCallback((onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)), [observer]), () => observer.getCurrentResult(), () => observer.getCurrentResult());
  const mutate = React10.useCallback((...args) => {
    observer.mutate(args[0], args[1]).catch(noop);
  }, [observer]);
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) throw result.error;
  return {
    ...result,
    mutate,
    mutateAsync: result.mutate
  };
}

// node_modules/.pnpm/@tanstack+react-query@5.108.4_@types+react@19.3.3_react@19.3.1/node_modules/@tanstack/react-query/build/modern/useInfiniteQuery.js
function useInfiniteQuery(options, queryClient) {
  return useBaseQuery(options, InfiniteQueryObserver, queryClient);
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/app-client.js
var import_react3 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/navigation-guard-provider.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/navigation-guard.js
var import_react = __toESM(require_react(), 1);
var NavigationGuardContext = (0, import_react.createContext)(null);
function useNavigationGuard(guard) {
  const guards = (0, import_react.useContext)(NavigationGuardContext);
  const guardRef = (0, import_react.useRef)(guard);
  (0, import_react.useLayoutEffect)(() => {
    guardRef.current = guard;
  }, [guard]);
  (0, import_react.useLayoutEffect)(() => {
    if (!guards)
      throw new Error("useNavigationGuard requires NavigationGuardProvider.");
    const decide = (attempt) => guardRef.current(attempt);
    guards.add(decide);
    return () => {
      guards.delete(decide);
    };
  }, [guards]);
}
function runNavigationGuards(guards, attempt) {
  const remaining = [...guards];
  const next = () => {
    const guard = remaining.shift();
    if (!guard)
      return true;
    const decision = guard(attempt);
    return typeof decision === "boolean" ? decision && next() : decision.then((allowed) => allowed && next());
  };
  return next();
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/navigation-guard-provider.js
function historyIndex(navigator) {
  if ("index" in navigator && typeof navigator.index === "number" && Number.isFinite(navigator.index))
    return navigator.index;
  const state = window.history.state;
  return typeof (state == null ? void 0 : state.idx) === "number" && Number.isFinite(state.idx) ? state.idx : void 0;
}
function NavigationGuardProvider({ children }) {
  const incoming = (0, import_react2.useContext)(LocationContext);
  const navigation = (0, import_react2.useContext)(NavigationContext);
  const { navigator } = navigation;
  const [guards] = (0, import_react2.useState)(() => /* @__PURE__ */ new Set());
  const [accepted, setAccepted] = (0, import_react2.useState)(() => ({
    context: incoming,
    index: historyIndex(navigator)
  }));
  const [historyEntries] = (0, import_react2.useState)(() => /* @__PURE__ */ new Map([[incoming.location.key, historyIndex(navigator)]]));
  const restoringRef = (0, import_react2.useRef)(false);
  const approvedRef = (0, import_react2.useRef)(null);
  const generationRef = (0, import_react2.useRef)(0);
  const pendingRef = (0, import_react2.useRef)(false);
  (0, import_react2.useLayoutEffect)(() => {
    generationRef.current += 1;
    return () => {
      generationRef.current += 1;
    };
  }, [incoming]);
  const allows = (0, import_react2.useCallback)((attempt) => {
    if (restoringRef.current)
      return false;
    return runNavigationGuards(guards, attempt);
  }, [guards]);
  const requestNavigation = (0, import_react2.useCallback)((attempt, proceed) => {
    if (pendingRef.current)
      return;
    const generation = generationRef.current;
    const decision = allows(attempt);
    if (typeof decision === "boolean") {
      if (decision)
        proceed();
      return;
    }
    pendingRef.current = true;
    void decision.then((allowed) => {
      if (allowed && generation === generationRef.current)
        proceed();
    }).catch(() => {
    }).finally(() => {
      pendingRef.current = false;
    });
  }, [allows]);
  const target = (0, import_react2.useCallback)((to) => {
    const path = typeof to === "string" ? parsePath(to) : to;
    const base = navigation.basename.replace(/\/$/, "");
    const pathname = path.pathname;
    if (base && (pathname === base || (pathname == null ? void 0 : pathname.startsWith(base + "/"))))
      return { ...path, pathname: pathname.slice(base.length) || "/" };
    return path;
  }, [navigation.basename]);
  const guardedNavigator = (0, import_react2.useMemo)(() => ({
    ...navigator,
    push: (...args) => {
      requestNavigation({ action: "push", destination: target(args[0]) }, () => {
        approvedRef.current = { index: historyIndex(navigator), delta: 1 };
        navigator.push(...args);
      });
    },
    replace: (...args) => {
      requestNavigation({ action: "replace", destination: target(args[0]) }, () => {
        approvedRef.current = { index: historyIndex(navigator), delta: 0 };
        navigator.replace(...args);
      });
    }
  }), [requestNavigation, navigator, target]);
  const scopedNavigation = (0, import_react2.useMemo)(() => ({ ...navigation, navigator: guardedNavigator }), [navigation, guardedNavigator]);
  (0, import_react2.useLayoutEffect)(() => {
    let active = true;
    let timer;
    const decide = async () => {
      if (!active)
        return;
      if (incoming === accepted.context)
        return;
      const index = historyIndex(navigator);
      const wasApproved = approvedRef.current;
      approvedRef.current = null;
      const tracked = index !== void 0 && historyEntries.get(incoming.location.key) === index;
      const contiguous = wasApproved !== null && wasApproved.index !== void 0 && wasApproved.index === accepted.index && index === wasApproved.index + wasApproved.delta;
      const accept = () => {
        if (!tracked && !contiguous)
          historyEntries.clear();
        historyEntries.set(incoming.location.key, index);
        restoringRef.current = false;
        setAccepted({ context: incoming, index });
      };
      if (incoming.location.key === accepted.context.location.key && incoming.location.pathname === accepted.context.location.pathname && incoming.location.search === accepted.context.location.search && incoming.location.hash === accepted.context.location.hash) {
        accept();
        return;
      }
      const allowed = wasApproved || await Promise.resolve().then(() => allows({ action: "pop", destination: incoming.location })).catch(() => false);
      if (!active)
        return;
      if (allowed) {
        accept();
        return;
      }
      if (!tracked || accepted.index === void 0 || index === void 0 || index === accepted.index) {
        historyEntries.clear();
        const location = accepted.context.location;
        const pathname = location.pathname === "/" ? navigation.basename : `${navigation.basename.replace(/\/$/, "")}${location.pathname}`;
        navigator.replace({ ...location, pathname }, location.state);
        return;
      }
      restoringRef.current = true;
      const targetIndex = accepted.index;
      timer = window.setTimeout(() => {
        const current = historyIndex(navigator);
        if (current !== void 0 && current !== targetIndex)
          navigator.go(targetIndex - current);
      }, 0);
    };
    queueMicrotask(() => {
      void decide().catch(() => {
      });
    });
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [
    incoming,
    accepted,
    allows,
    navigator,
    navigation.basename,
    historyEntries
  ]);
  return (0, import_jsx_runtime3.jsx)(NavigationGuardContext.Provider, { value: guards, children: (0, import_jsx_runtime3.jsx)(NavigationContext.Provider, { value: scopedNavigation, children: (0, import_jsx_runtime3.jsx)(LocationContext.Provider, { value: accepted.context, children }) }) });
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/config.js
var FORBIDDEN_CONFIG_KEYS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]);
function createAppClientConfig(context) {
  const rawConfig = assertConfigMap(context.rawConfig, "Client config");
  const rawPublicConfig = assertConfigMap(context.rawPublicConfig ?? {}, "Public client config");
  return new ResolvedAppClientConfig(rawConfig, new ResolvedAppClientPublicConfig(rawPublicConfig));
}
function defineAppClientRenderConfig(config) {
  return Object.freeze({
    ...config,
    reactProviders: config.reactProviders === void 0 ? void 0 : Object.freeze([...config.reactProviders])
  });
}
function normalizeAppClientBasename(basename) {
  const normalized = basename == null ? void 0 : basename.trim();
  if (!normalized || normalized === "/") {
    return void 0;
  }
  return `/${normalized.replace(/^\/+|\/+$/g, "")}`;
}
function isDevelopment() {
  var _a13;
  return !((_a13 = import.meta.env) == null ? void 0 : _a13.PROD);
}
var ResolvedAppClientPublicConfig = class {
  constructor(value) {
    this.value = freezeConfigMap(cloneConfigMap(value));
  }
  get(path, defaultValue) {
    const value = readConfigValue(this.value, path);
    if (value === void 0) {
      if (isDevelopment()) {
        const published = listLeafPaths(this.value);
        console.warn(`${path} is not published by the server.${published.length > 0 ? ` Published paths: ${published.join(", ")}.` : ""} Add it to public in the section's defineAppConfig on the server if the browser needs it.`);
      }
      return defaultValue;
    }
    return cloneConfigValue(value);
  }
  has(path) {
    return readConfigValue(this.value, path) !== void 0;
  }
  raw() {
    return cloneConfigMap(this.value);
  }
};
var ResolvedAppClientConfig = class {
  constructor(overrides, publicConfig) {
    this.public = publicConfig;
    this.defaults = {};
    this.overrides = cloneConfigMap(overrides);
    this.value = freezeConfigMap(cloneConfigMap(overrides));
  }
  mergeDefaults(values) {
    this.defaults = mergeConfigMaps(this.defaults, values);
    this.value = freezeConfigMap(mergeConfigMaps(this.defaults, this.overrides));
  }
  get(path, defaultValue) {
    const value = readConfigValue(this.value, path);
    if (value === void 0) {
      if (isDevelopment() && readConfigValue(this.public.raw(), path) !== void 0) {
        throw new Error(`${path} is published by the server; read it with config.public.get('${path}').`);
      }
      return defaultValue;
    }
    return cloneConfigValue(value);
  }
  has(path) {
    return readConfigValue(this.value, path) !== void 0;
  }
  raw() {
    return cloneConfigMap(this.value);
  }
};
function readConfigValue(root, path) {
  const segments = path ? normalizeConfigPath(path).split(".") : [];
  let value = root;
  for (const segment of segments) {
    if (isConfigArray(value)) {
      if (!/^\d+$/u.test(segment)) {
        return void 0;
      }
      const item = value[Number(segment)];
      if (item === void 0) {
        return void 0;
      }
      value = item;
      continue;
    }
    if (!isConfigMap(value) || !Object.hasOwn(value, segment)) {
      return void 0;
    }
    value = value[segment];
  }
  return value;
}
function listLeafPaths(root, prefix = "") {
  return Object.entries(root).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return isConfigMap(value) ? listLeafPaths(value, path) : [path];
  });
}
function normalizeConfigPath(path) {
  const normalized = path.trim();
  if (!normalized) {
    return "";
  }
  const segments = normalized.split(".");
  for (const segment of segments) {
    if (!segment) {
      throw new Error(`Client config path "${path}" contains an empty segment.`);
    }
    if (FORBIDDEN_CONFIG_KEYS.has(segment)) {
      throw new Error(`Client config path "${path}" contains forbidden segment "${segment}".`);
    }
  }
  return segments.join(".");
}
function assertConfigMap(value, label) {
  assertConfigValue(value, label);
  if (!isConfigMap(value)) {
    throw new Error(`${label} must be a plain object.`);
  }
  return value;
}
function assertConfigValue(value, path) {
  if (value === null || typeof value === "string" || typeof value === "boolean" || typeof value === "number" && Number.isFinite(value)) {
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => assertConfigValue(item, `${path}[${index}]`));
    return;
  }
  if (!isConfigMap(value)) {
    throw new Error(`${path} values must be JSON-compatible strings, finite numbers, booleans, null, arrays, or plain objects.`);
  }
  for (const [key, item] of Object.entries(value)) {
    if (FORBIDDEN_CONFIG_KEYS.has(key)) {
      throw new Error(`${path} contains forbidden key "${key}".`);
    }
    assertConfigValue(item, `${path}.${key}`);
  }
}
function isConfigMap(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value) && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
}
function isConfigArray(value) {
  return Array.isArray(value);
}
function cloneConfigMap(value) {
  return cloneConfigValue(value);
}
function cloneConfigValue(value) {
  if (isConfigArray(value)) {
    return value.map((item) => cloneConfigValue(item));
  }
  if (isConfigMap(value)) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, cloneConfigValue(item)]));
  }
  return value;
}
function freezeConfigMap(value) {
  return freezeConfigValue(value);
}
function freezeConfigValue(value) {
  if (isConfigArray(value)) {
    value.forEach((item) => freezeConfigValue(item));
  } else if (isConfigMap(value)) {
    Object.values(value).forEach((item) => freezeConfigValue(item));
  }
  return isConfigMap(value) || isConfigArray(value) ? Object.freeze(value) : value;
}
function mergeConfigMaps(base, override) {
  const merged = {
    ...cloneConfigMap(base)
  };
  for (const [key, value] of Object.entries(override)) {
    const current = merged[key];
    merged[key] = isConfigMap(current) && isConfigMap(value) ? mergeConfigMaps(current, value) : cloneConfigValue(value);
  }
  return merged;
}
function defineAppConfig(factory) {
  return factory;
}
function defaultAppConfigs(configs) {
  return (runtime) => Object.fromEntries(Object.entries(configs).map(([key, configure]) => [
    key,
    configure(runtime)
  ]));
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/query-client.js
var APP_QUERY_DEFAULTS = Object.freeze({
  queries: Object.freeze({
    refetchOnWindowFocus: false,
    placeholderData: keepPreviousData
  })
});
function createAppQueryClient() {
  return new QueryClient({ defaultOptions: APP_QUERY_DEFAULTS });
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/app-client.js
function AppClientRoot({ app }) {
  const config = app.renderConfig;
  return (0, import_jsx_runtime4.jsx)(BrowserRouter, { basename: normalizeAppClientBasename(config.basename), children: (0, import_jsx_runtime4.jsx)(AppClientProviders, { app, children: config.routes }) });
}
function AppClientProviders({ app, children }) {
  const reactProviders = app.renderConfig.reactProviders ?? [];
  const content = reactProviders.reduceRight((inner, ReactProvider) => (0, import_jsx_runtime4.jsx)(ReactProvider, { children: inner }), (0, import_jsx_runtime4.jsx)(RoutesQueryClientProvider, { children }));
  return (0, import_jsx_runtime4.jsx)(ClientApplicationContext.Provider, { value: app, children: (0, import_jsx_runtime4.jsx)(NavigationGuardProvider, { children: content }) });
}
function RoutesQueryClientProvider({ children }) {
  const [client] = (0, import_react3.useState)(createAppQueryClient);
  return (0, import_jsx_runtime4.jsx)(QueryClientProvider, { client, children });
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/hooks.js
var import_react4 = __toESM(require_react(), 1);
var NO_HEADER_ACTIONS = Object.freeze([]);
function useHeaderActions({ signedIn }) {
  var _a13;
  const actions = ((_a13 = (0, import_react4.useContext)(ClientApplicationContext)) == null ? void 0 : _a13.runtime.headerActions) ?? NO_HEADER_ACTIONS;
  return (0, import_react4.useMemo)(() => signedIn ? actions : actions.flatMap(({ badge: _badge, ...action }) => action.auth === "optional" ? [Object.freeze(action)] : []), [actions, signedIn]);
}
function useHasRoute(routeId) {
  var _a13;
  const routes = (_a13 = (0, import_react4.useContext)(ClientApplicationContext)) == null ? void 0 : _a13.runtime.routes;
  return (0, import_react4.useMemo)(() => {
    const id = routeId == null ? void 0 : routeId.trim();
    if (!id || !routes)
      return false;
    const containsPage = (nodes) => nodes.some((route) => route.id === id && Boolean(route.componentLoader) || route.children !== void 0 && containsPage(route.children));
    return containsPage(routes);
  }, [routeId, routes]);
}
function useClientApplication() {
  const app = (0, import_react4.useContext)(ClientApplicationContext);
  if (!app) {
    throw new Error("useClientApplication() must be used inside AppClientRoot.");
  }
  return app;
}
function useService(token) {
  return useClientApplication().services.resolve(token);
}
function useApiClient() {
  return useService(apiClientToken);
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/page-breadcrumb.js
var import_react5 = __toESM(require_react(), 1);
var PageBreadcrumbSetterContext = (0, import_react5.createContext)(null);
var PageBreadcrumbLevelsContext = (0, import_react5.createContext)(void 0);
var nextOrder = 0;
function PageBreadcrumbProvider({ children }) {
  const [declared, setDeclared] = (0, import_react5.useState)(() => /* @__PURE__ */ new Map());
  const set = (0, import_react5.useCallback)((order, levels) => {
    setDeclared((previous) => {
      const next = new Map(previous);
      if (levels)
        next.set(order, levels);
      else
        next.delete(order);
      return next;
    });
  }, []);
  const current = (0, import_react5.useMemo)(() => {
    let deepest = -1;
    for (const order of declared.keys())
      if (order > deepest)
        deepest = order;
    return declared.get(deepest);
  }, [declared]);
  return (0, import_react5.createElement)(PageBreadcrumbSetterContext.Provider, { value: set }, (0, import_react5.createElement)(PageBreadcrumbLevelsContext.Provider, { value: current }, children));
}
function usePageBreadcrumb(levels) {
  const set = (0, import_react5.useContext)(PageBreadcrumbSetterContext);
  const [order] = (0, import_react5.useState)(() => ++nextOrder);
  const signature = levels ? JSON.stringify(levels) : null;
  (0, import_react5.useEffect)(() => {
    if (!set || signature === null)
      return;
    set(order, JSON.parse(signature));
    return () => set(order, null);
  }, [set, order, signature]);
}
function usePageBreadcrumbLevels() {
  return (0, import_react5.useContext)(PageBreadcrumbLevelsContext);
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/unsaved-changes.js
var import_react6 = __toESM(require_react(), 1);
var UnsavedChangesContext = (0, import_react6.createContext)(null);
function useUnsavedChangesGuard(dirty = false) {
  const sourcesRef = (0, import_react6.useRef)(/* @__PURE__ */ new Set());
  const dirtyRef = (0, import_react6.useRef)(dirty);
  (0, import_react6.useLayoutEffect)(() => {
    dirtyRef.current = dirty;
  }, [dirty]);
  const resolveRef = (0, import_react6.useRef)(null);
  const [asking, setAsking] = (0, import_react6.useState)(false);
  const answer = (0, import_react6.useCallback)((discard) => {
    const resolve = resolveRef.current;
    resolveRef.current = null;
    setAsking(false);
    resolve == null ? void 0 : resolve(discard);
  }, []);
  const scope = (0, import_react6.useMemo)(() => ({
    track: (source, dirty2) => {
      if (dirty2) {
        sourcesRef.current.add(source);
        return;
      }
      sourcesRef.current.delete(source);
      if (resolveRef.current && sourcesRef.current.size === 0 && !dirtyRef.current) {
        answer(true);
      }
    }
  }), [answer]);
  const confirmDiscard = (0, import_react6.useCallback)(() => {
    var _a13;
    if (sourcesRef.current.size === 0 && !dirtyRef.current) {
      return Promise.resolve(true);
    }
    (_a13 = resolveRef.current) == null ? void 0 : _a13.call(resolveRef, false);
    return new Promise((resolve) => {
      resolveRef.current = resolve;
      setAsking(true);
    });
  }, []);
  (0, import_react6.useEffect)(() => () => {
    var _a13;
    return (_a13 = resolveRef.current) == null ? void 0 : _a13.call(resolveRef, false);
  }, []);
  return { scope, confirmDiscard, asking, answer };
}
function useUnsavedChanges(dirty) {
  const scope = (0, import_react6.useContext)(UnsavedChangesContext);
  const sourceRef = (0, import_react6.useRef)(null);
  (0, import_react6.useLayoutEffect)(() => {
    if (!scope || !dirty)
      return;
    const source = {};
    sourceRef.current = source;
    scope.track(source, true);
    return () => {
      scope.track(source, false);
      sourceRef.current = null;
    };
  }, [scope, dirty]);
  return (0, import_react6.useCallback)(() => {
    if (sourceRef.current)
      scope == null ? void 0 : scope.track(sourceRef.current, false);
  }, [scope]);
}
function useGuardedClose(guard, onClose) {
  const { confirmDiscard } = guard;
  return (0, import_react6.useCallback)(() => {
    void confirmDiscard().then((discard) => {
      if (discard)
        onClose();
    });
  }, [confirmDiscard, onClose]);
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/toaster.js
var import_react7 = __toESM(require_react(), 1);
function errorToastOptions(error) {
  return error instanceof ApiClientError ? { requestId: error.requestId } : {};
}
var toasterToken = createServiceToken("@nocobase/app-client/toaster");
var unregisteredToastCount = 0;
var explainedUnregistered = false;
var unregisteredToaster = Object.freeze({
  show(options) {
    const reason = explainedUnregistered ? "Toast not shown: the application registers no toaster." : "Toast not shown: the application registers no toaster. Register one under toasterToken from '@nocobase/app-client' in a client ServiceProvider's register().";
    explainedUnregistered = true;
    const report = options.description === void 0 ? [reason, options.title] : [reason, options.title, options.description];
    if (options.type === "error")
      console.error(...report);
    else
      console.warn(...report);
    unregisteredToastCount += 1;
    return options.id ?? `unregistered-toast-${unregisteredToastCount}`;
  },
  close() {
  }
});
function resolveToaster(services) {
  return services.has(toasterToken) ? services.resolve(toasterToken) : unregisteredToaster;
}
function useToaster() {
  const app = (0, import_react7.useContext)(ClientApplicationContext);
  return app ? resolveToaster(app.services) : unregisteredToaster;
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/realtime.js
var import_react8 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/realtime-refresh.js
var idleRealtimeRefresh = {
  status: "idle",
  stale: false,
  failures: 0
};
function createRealtimeRefresh(refresh, options = {}) {
  let dirty = false;
  let running = false;
  let closed = false;
  let blocked = false;
  let retryAt = 0;
  let timer;
  let snapshot = idleRealtimeRefresh;
  const controller = new AbortController();
  const visible2 = () => typeof document === "undefined" || document.visibilityState !== "hidden";
  const retryable = options.shouldRetry ?? isTransientRefreshError;
  const update = (next) => {
    snapshot = { ...snapshot, ...next };
    notify2(() => {
      var _a13;
      return (_a13 = options.onStateChange) == null ? void 0 : _a13.call(options, snapshot);
    });
  };
  const schedule = () => {
    if (closed || running || timer !== void 0 || !dirty || blocked || !visible2())
      return;
    timer = setTimeout(() => {
      timer = void 0;
      if (closed || !visible2())
        return;
      dirty = false;
      running = true;
      update({ status: "refreshing", stale: true });
      void Promise.resolve().then(() => {
        if (!closed)
          return refresh(controller.signal);
      }).then(() => {
        if (closed)
          return;
        retryAt = 0;
        update({
          status: dirty ? "pending" : "idle",
          stale: dirty,
          failures: 0,
          error: void 0,
          lastSuccessfulRefresh: Date.now()
        });
      }).catch((error) => {
        if (closed)
          return;
        dirty = true;
        const failures = snapshot.failures + 1;
        blocked = failures > (options.retries ?? 3) || !retryable(error);
        const ceiling = Math.min(options.retryMaxDelayMs ?? 3e4, (options.retryDelayMs ?? 1e3) * 2 ** Math.min(failures - 1, 20));
        retryAt = Date.now() + Math.max(1, Math.floor(ceiling * (0.5 + Math.random() * 0.5)));
        update({
          status: blocked ? "failed" : "retrying",
          stale: true,
          failures,
          error
        });
        notify2(() => {
          if (options.onError)
            options.onError(error);
          else
            console.error("Realtime refresh failed.", error);
        });
      }).finally(() => {
        running = false;
        schedule();
      });
    }, Math.max(options.delayMs ?? 100, retryAt - Date.now()));
  };
  const request = () => {
    if (closed)
      return;
    dirty = true;
    update({
      stale: true,
      status: snapshot.status === "idle" ? "pending" : snapshot.status
    });
    schedule();
  };
  const retry = () => {
    if (closed)
      return;
    blocked = false;
    retryAt = 0;
    clearTimeout(timer);
    timer = void 0;
    update({
      failures: 0,
      error: void 0,
      status: running ? "refreshing" : "pending"
    });
    request();
  };
  const wake = () => {
    if (!visible2())
      return;
    if (blocked && retryable(snapshot.error))
      retry();
    else
      request();
  };
  const calibration = options.refreshIntervalMs && options.refreshIntervalMs > 0 ? setInterval(request, options.refreshIntervalMs) : void 0;
  if (typeof document !== "undefined")
    document.addEventListener("visibilitychange", wake);
  if (typeof window !== "undefined")
    window.addEventListener("online", wake);
  return {
    get snapshot() {
      return snapshot;
    },
    request,
    retry,
    close() {
      if (closed)
        return;
      closed = true;
      clearTimeout(timer);
      clearInterval(calibration);
      controller.abort();
      if (typeof document !== "undefined")
        document.removeEventListener("visibilitychange", wake);
      if (typeof window !== "undefined")
        window.removeEventListener("online", wake);
      update({ status: "closed" });
    }
  };
}
function isTransientRefreshError(error) {
  return !(error instanceof ApiClientError) || error.status < 400 || error.status >= 500 || error.status === 408 || error.status === 429;
}
function notify2(callback) {
  try {
    callback();
  } catch (error) {
    console.error("Realtime refresh listener failed.", error);
  }
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/realtime.js
function useRealtimeConnectionState() {
  const realtime = useService(realtimeClientToken);
  return (0, import_react8.useSyncExternalStore)(realtime.onStateChange, () => realtime.state, () => "idle");
}
function useRealtimeTopic(topic, listener, options = {}) {
  const realtime = useService(realtimeClientToken);
  const callbacksRef = (0, import_react8.useRef)({ listener, options });
  (0, import_react8.useEffect)(() => {
    callbacksRef.current = { listener, options };
  });
  const enabled = options.enabled !== false;
  (0, import_react8.useEffect)(() => {
    if (!topic || !enabled)
      return;
    const subscription = realtime.watch(topic, {
      onEvent: (event) => callbacksRef.current.listener(event),
      onReady: () => {
        var _a13, _b;
        return (_b = (_a13 = callbacksRef.current.options).onReady) == null ? void 0 : _b.call(_a13);
      },
      onError: (error) => {
        var _a13, _b;
        return (_b = (_a13 = callbacksRef.current.options).onError) == null ? void 0 : _b.call(_a13, error);
      },
      onStateChange: (state) => {
        var _a13, _b;
        return (_b = (_a13 = callbacksRef.current.options).onStateChange) == null ? void 0 : _b.call(_a13, state);
      }
    });
    return () => subscription.close();
  }, [realtime, topic, enabled]);
}
function useRealtimeReadiness(topics, onRecovery) {
  const realtime = useService(realtimeClientToken);
  const identity = [...new Set(topics)].sort().join("\n");
  const recoveryRef = (0, import_react8.useRef)(onRecovery);
  (0, import_react8.useEffect)(() => {
    recoveryRef.current = onRecovery;
  });
  const [prepared, setPrepared] = (0, import_react8.useState)();
  (0, import_react8.useEffect)(() => {
    if (!identity)
      return;
    const barrier = watchReadiness(realtime, identity.split("\n"), {
      onOpen: () => setPrepared({ realtime, identity }),
      onRecovery: () => {
        var _a13;
        return (_a13 = recoveryRef.current) == null ? void 0 : _a13.call(recoveryRef);
      }
    });
    return barrier.close;
  }, [realtime, identity]);
  return identity.length === 0 || (prepared == null ? void 0 : prepared.realtime) === realtime && prepared.identity === identity;
}
function useRealtimeRefresh(topic, refresh, options = {}) {
  const realtime = useService(realtimeClientToken);
  const callbacksRef = (0, import_react8.useRef)({ refresh, options });
  const retryRef = (0, import_react8.useRef)(() => {
  });
  const [observed, setObserved] = (0, import_react8.useState)();
  (0, import_react8.useEffect)(() => {
    callbacksRef.current = { refresh, options };
  });
  const { enabled = true, delayMs, retries, retryDelayMs, retryMaxDelayMs, refreshIntervalMs } = options;
  (0, import_react8.useEffect)(() => {
    if (!topic || !enabled)
      return;
    let active = true;
    const scheduled = createRealtimeRefresh((signal) => callbacksRef.current.refresh(signal), {
      delayMs,
      retries,
      retryDelayMs,
      retryMaxDelayMs,
      refreshIntervalMs,
      shouldRetry: (error) => {
        var _a13, _b;
        return ((_b = (_a13 = callbacksRef.current.options).shouldRetry) == null ? void 0 : _b.call(_a13, error)) ?? isTransientRefreshError(error);
      },
      onError: (error) => {
        if (callbacksRef.current.options.onError)
          callbacksRef.current.options.onError(error);
        else
          console.error("Realtime refresh failed.", error);
      },
      onStateChange: (snapshot) => {
        var _a13, _b;
        if (!active)
          return;
        setObserved({ topic, snapshot });
        (_b = (_a13 = callbacksRef.current.options).onStateChange) == null ? void 0 : _b.call(_a13, snapshot);
      }
    });
    const subscription = realtime.watch(topic, {
      onEvent: scheduled.request,
      onReady: scheduled.retry,
      onError: (error) => {
        var _a13, _b;
        return (_b = (_a13 = callbacksRef.current.options).onSubscriptionError) == null ? void 0 : _b.call(_a13, error);
      },
      onStateChange: (state) => {
        var _a13, _b;
        return (_b = (_a13 = callbacksRef.current.options).onSubscriptionStateChange) == null ? void 0 : _b.call(_a13, state);
      }
    });
    retryRef.current = () => {
      subscription.retry();
      scheduled.retry();
    };
    return () => {
      active = false;
      retryRef.current = () => {
      };
      subscription.close();
      scheduled.close();
    };
  }, [
    realtime,
    topic,
    enabled,
    delayMs,
    retries,
    retryDelayMs,
    retryMaxDelayMs,
    refreshIntervalMs
  ]);
  const retry = (0, import_react8.useCallback)(() => retryRef.current(), []);
  return {
    ...enabled && observed && observed.topic === topic ? observed.snapshot : idleRealtimeRefresh,
    retry
  };
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/list-state.js
function resolveListState(snapshot, rowCount, filtered = false) {
  const { error } = snapshot;
  if (error instanceof ApiClientError) {
    if (error.status === 401)
      return "unauthenticated";
    if (error.status === 403)
      return "forbidden";
  }
  const hasData = snapshot.data !== void 0 && !snapshot.isPlaceholderData;
  if (error)
    return hasData ? "refresh-failed" : "failed";
  if (!hasData || snapshot.isPending)
    return "loading";
  if (rowCount > 0)
    return "ready";
  return filtered ? "no-results" : "empty";
}
function listStateShowsData(state) {
  return state === "ready" || state === "refresh-failed";
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/submission.js
var import_react9 = __toESM(require_react(), 1);

// node_modules/.pnpm/@noble+hashes@2.3.0/node_modules/@noble/hashes/_u64.js
var U32_MASK64 = (() => BigInt(2 ** 32 - 1))();
var _32n = BigInt(32);
function fromBig(n, le = false) {
  if (le)
    return { h: Number(n & U32_MASK64), l: Number(n >> _32n & U32_MASK64) };
  return { h: Number(n >> _32n & U32_MASK64) | 0, l: Number(n & U32_MASK64) | 0 };
}
function split(lst, le = false) {
  const len = lst.length;
  let Ah = new Uint32Array(len);
  let Al = new Uint32Array(len);
  for (let i = 0; i < len; i++) {
    const { h, l } = fromBig(lst[i], le);
    [Ah[i], Al[i]] = [h, l];
  }
  return [Ah, Al];
}
var fromNumH = (n) => n / 2 ** 32 | 0;
var fromNumL = (n) => n >>> 0;
function setU64FromNum(view, byteOffset, n, isLE2) {
  const h = fromNumH(n);
  const l = fromNumL(n);
  view.setUint32(byteOffset, isLE2 ? l : h, isLE2);
  view.setUint32(byteOffset + 4, isLE2 ? h : l, isLE2);
}
var shrSH = (h, _l, s) => h >>> s;
var shrSL = (h, l, s) => h << 32 - s | l >>> s;
var rotrSH = (h, l, s) => h >>> s | l << 32 - s;
var rotrSL = (h, l, s) => h << 32 - s | l >>> s;
var rotrBH = (h, l, s) => h << 64 - s | l >>> s - 32;
var rotrBL = (h, l, s) => h >>> s - 32 | l << 64 - s;
function add(Ah, Al, Bh, Bl) {
  const l = (Al >>> 0) + (Bl >>> 0);
  return { h: Ah + Bh + (l / 2 ** 32 | 0) | 0, l: l | 0 };
}
var add3L = (Al, Bl, Cl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0);
var add3H = (low, Ah, Bh, Ch) => Ah + Bh + Ch + (low / 2 ** 32 | 0) | 0;
var add4L = (Al, Bl, Cl, Dl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0);
var add4H = (low, Ah, Bh, Ch, Dh) => Ah + Bh + Ch + Dh + (low / 2 ** 32 | 0) | 0;
var add5L = (Al, Bl, Cl, Dl, El) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0) + (El >>> 0);
var add5H = (low, Ah, Bh, Ch, Dh, Eh) => Ah + Bh + Ch + Dh + Eh + (low / 2 ** 32 | 0) | 0;

// node_modules/.pnpm/@noble+hashes@2.3.0/node_modules/@noble/hashes/utils.js
function isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
var atitle = (title) => title ? `"${title}" ` : "";
function anumber(n, title = "") {
  if (typeof n !== "number")
    throw new TypeError(atitle(title) + "expected number, got " + typeof n);
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError(atitle(title) + "expected integer >= 0, got " + n);
  return n;
}
function abytes(value, length, title = "") {
  if (isBytes(value) && (length === void 0 || value.length === length))
    return value;
  if (length !== void 0)
    anumber(length, "length");
  const bytes = isBytes(value);
  const ofLen = length !== void 0 ? ` of length ${length}` : "";
  const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
  const message = atitle(title) + "expected Uint8Array" + ofLen + ", got " + got;
  if (!bytes)
    throw new TypeError(message);
  throw new RangeError(message);
}
var aobject = (value, label) => {
  if (value === null || typeof value !== "object" || Array.isArray(value))
    throw new TypeError((label === "object" ? "" : `"${label}" `) + "expected object, got type=" + typeof value);
};
function aexists(instance, checkFinished = true) {
  if (instance.destroyed)
    throw new Error("hash was destroyed");
  if (checkFinished && instance.finished)
    throw new Error("digest() was already called");
}
function aoutput(out, instance) {
  abytes(out, void 0, "output");
  const min = instance.outputLen;
  if (!(out.length >= min)) {
    throw new RangeError('"output" expected length >= ' + min);
  }
}
function clean(...arrays) {
  for (let i = 0; i < arrays.length; i++) {
    arrays[i].fill(0);
  }
}
function createView(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
function rotr(word, shift) {
  return word << 32 - shift | word >>> shift;
}
var isLE = (() => new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68)();
var hasHexBuiltin = (() => (
  // @ts-ignore
  typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
))();
var hexes = Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, "0"));
function checkOpts(defaults, opts, title = "opts") {
  aobject(defaults, "defaults");
  if (opts !== void 0)
    aobject(opts, title);
  const merged = Object.assign(defaults, opts);
  return merged;
}
function createHasher(hashCons, info = {}) {
  if (typeof hashCons !== "function")
    throw new TypeError('"hashCons" expected function, got type=' + typeof hashCons);
  info = checkOpts({}, info, "info");
  const hashC = (msg, opts) => hashCons(opts).update(msg).digest();
  const tmp = hashCons(void 0);
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.canXOF = tmp.canXOF;
  hashC.create = (opts) => hashCons(opts);
  Object.assign(hashC, info);
  return Object.freeze(hashC);
}
var oidNist = (suffix) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, suffix])
});

// node_modules/.pnpm/@noble+hashes@2.3.0/node_modules/@noble/hashes/_md.js
function Chi(a, b, c) {
  return a & b ^ ~a & c;
}
function Maj(a, b, c) {
  return a & b ^ a & c ^ b & c;
}
var HashMD = class {
  constructor(blockLen, outputLen, padOffset, isLE2) {
    __publicField(this, "blockLen");
    __publicField(this, "outputLen");
    __publicField(this, "canXOF", false);
    __publicField(this, "padOffset");
    __publicField(this, "isLE");
    // For partial updates less than block size
    __publicField(this, "buffer");
    __publicField(this, "view");
    __publicField(this, "finished", false);
    __publicField(this, "length", 0);
    __publicField(this, "pos", 0);
    __publicField(this, "destroyed", false);
    this.blockLen = blockLen;
    this.outputLen = outputLen;
    this.padOffset = padOffset;
    this.isLE = isLE2;
    this.buffer = new Uint8Array(blockLen);
    this.view = createView(this.buffer);
  }
  update(data) {
    aexists(this);
    abytes(data);
    const { view, buffer, blockLen } = this;
    const len = data.length;
    let processed = false;
    for (let pos = 0; pos < len; ) {
      const take = Math.min(blockLen - this.pos, len - pos);
      if (take === blockLen) {
        const dataView = createView(data);
        for (; blockLen <= len - pos; pos += blockLen)
          this.process(dataView, pos);
        processed = true;
        continue;
      }
      buffer.set(pos === 0 && take === len ? data : data.subarray(pos, pos + take), this.pos);
      this.pos += take;
      pos += take;
      if (this.pos === blockLen) {
        this.process(view, 0);
        this.pos = 0;
        processed = true;
      }
    }
    this.length += data.length;
    if (processed)
      this.roundClean();
    return this;
  }
  digestInto(out) {
    aexists(this);
    aoutput(out, this);
    this.finished = true;
    const { buffer, view, blockLen, isLE: isLE2 } = this;
    let { pos } = this;
    buffer[pos++] = 128;
    buffer.fill(0, pos);
    if (this.padOffset > blockLen - pos) {
      this.process(view, 0);
      buffer.fill(0);
    }
    setU64FromNum(view, blockLen - 8, this.length * 8, isLE2);
    this.process(view, 0);
    this.roundClean();
    const oview = out === buffer ? view : createView(out);
    const len = this.outputLen;
    const outLen = len / 4;
    const state = this.get();
    if (len % 4 || outLen > state.length)
      throw new Error("invalid outputLen");
    for (let i = 0; i < outLen; i++)
      oview.setUint32(4 * i, state[i], isLE2);
  }
  digest() {
    const { buffer, outputLen } = this;
    this.digestInto(buffer);
    const res = buffer.slice(0, outputLen);
    this.destroy();
    return res;
  }
  _cloneIntoMeta(to) {
    const { buffer, length, finished, destroyed, pos } = this;
    to.destroyed = destroyed;
    to.finished = finished;
    to.length = length;
    to.pos = pos;
    if (pos)
      to.buffer.set(buffer);
    return to;
  }
  clone() {
    return this._cloneInto();
  }
};
var SHA256_IV = Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
var SHA224_IV = Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]);
var SHA384_IV = Uint32Array.from([
  3418070365,
  3238371032,
  1654270250,
  914150663,
  2438529370,
  812702999,
  355462360,
  4144912697,
  1731405415,
  4290775857,
  2394180231,
  1750603025,
  3675008525,
  1694076839,
  1203062813,
  3204075428
]);
var SHA512_IV = Uint32Array.from([
  1779033703,
  4089235720,
  3144134277,
  2227873595,
  1013904242,
  4271175723,
  2773480762,
  1595750129,
  1359893119,
  2917565137,
  2600822924,
  725511199,
  528734635,
  4215389547,
  1541459225,
  327033209
]);

// node_modules/.pnpm/@noble+hashes@2.3.0/node_modules/@noble/hashes/sha2.js
var SHA256_K = Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
var SHA256_W = new Uint32Array(64);
var SHA2_32B = class extends HashMD {
  constructor(outputLen, IV) {
    super(64, outputLen, 8, false);
    // We cannot use array here since array allows indexing by variable
    // which means optimizer/compiler cannot use registers.
    // Numeric initializers matter: starting the fields as `undefined` changes
    // V8's field representation and makes sha256 3x slower (measured).
    __publicField(this, "A", 0);
    __publicField(this, "B", 0);
    __publicField(this, "C", 0);
    __publicField(this, "D", 0);
    __publicField(this, "E", 0);
    __publicField(this, "F", 0);
    __publicField(this, "G", 0);
    __publicField(this, "H", 0);
    this.A = IV[0] | 0;
    this.B = IV[1] | 0;
    this.C = IV[2] | 0;
    this.D = IV[3] | 0;
    this.E = IV[4] | 0;
    this.F = IV[5] | 0;
    this.G = IV[6] | 0;
    this.H = IV[7] | 0;
  }
  get() {
    const { A, B, C, D, E, F, G, H } = this;
    return [A, B, C, D, E, F, G, H];
  }
  // prettier-ignore
  set(A, B, C, D, E, F, G, H) {
    this.A = A | 0;
    this.B = B | 0;
    this.C = C | 0;
    this.D = D | 0;
    this.E = E | 0;
    this.F = F | 0;
    this.G = G | 0;
    this.H = H | 0;
  }
  _cloneInto(to) {
    (to || (to = new this.constructor())).set(...this.get());
    return this._cloneIntoMeta(to);
  }
  process(view, offset) {
    for (let i = 0; i < 16; i++, offset += 4)
      SHA256_W[i] = view.getUint32(offset, false);
    for (let i = 16; i < 64; i++) {
      const W15 = SHA256_W[i - 15];
      const W2 = SHA256_W[i - 2];
      const s0 = rotr(W15, 7) ^ rotr(W15, 18) ^ W15 >>> 3;
      const s1 = rotr(W2, 17) ^ rotr(W2, 19) ^ W2 >>> 10;
      SHA256_W[i] = s1 + SHA256_W[i - 7] + s0 + SHA256_W[i - 16] | 0;
    }
    let { A, B, C, D, E, F, G, H } = this;
    for (let i = 0; i < 64; i++) {
      const sigma1 = rotr(E, 6) ^ rotr(E, 11) ^ rotr(E, 25);
      const T1 = H + sigma1 + Chi(E, F, G) + SHA256_K[i] + SHA256_W[i] | 0;
      const sigma0 = rotr(A, 2) ^ rotr(A, 13) ^ rotr(A, 22);
      const T2 = sigma0 + Maj(A, B, C) | 0;
      H = G;
      G = F;
      F = E;
      E = D + T1 | 0;
      D = C;
      C = B;
      B = A;
      A = T1 + T2 | 0;
    }
    A = A + this.A | 0;
    B = B + this.B | 0;
    C = C + this.C | 0;
    D = D + this.D | 0;
    E = E + this.E | 0;
    F = F + this.F | 0;
    G = G + this.G | 0;
    H = H + this.H | 0;
    this.set(A, B, C, D, E, F, G, H);
  }
  roundClean() {
    clean(SHA256_W);
  }
  destroy() {
    this.destroyed = true;
    this.set(0, 0, 0, 0, 0, 0, 0, 0);
    clean(this.buffer);
  }
};
var _SHA256 = class extends SHA2_32B {
  constructor() {
    super(32, SHA256_IV);
  }
};
var _SHA224 = class extends SHA2_32B {
  constructor() {
    super(28, SHA224_IV);
  }
};
var K512 = (() => split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((n) => BigInt(n))))();
var SHA512_Kh = (() => K512[0])();
var SHA512_Kl = (() => K512[1])();
var SHA512_W_H = new Uint32Array(80);
var SHA512_W_L = new Uint32Array(80);
var SHA2_64B = class extends HashMD {
  constructor(outputLen, IV) {
    super(128, outputLen, 16, false);
    // We cannot use array here since array allows indexing by variable
    // which means optimizer/compiler cannot use registers.
    // h -- high 32 bits, l -- low 32 bits
    // Numeric initializers matter: starting the fields as `undefined` changes
    // V8's field representation and slows hashing down (measured on sha256).
    __publicField(this, "Ah", 0);
    __publicField(this, "Al", 0);
    __publicField(this, "Bh", 0);
    __publicField(this, "Bl", 0);
    __publicField(this, "Ch", 0);
    __publicField(this, "Cl", 0);
    __publicField(this, "Dh", 0);
    __publicField(this, "Dl", 0);
    __publicField(this, "Eh", 0);
    __publicField(this, "El", 0);
    __publicField(this, "Fh", 0);
    __publicField(this, "Fl", 0);
    __publicField(this, "Gh", 0);
    __publicField(this, "Gl", 0);
    __publicField(this, "Hh", 0);
    __publicField(this, "Hl", 0);
    this.Ah = IV[0] | 0;
    this.Al = IV[1] | 0;
    this.Bh = IV[2] | 0;
    this.Bl = IV[3] | 0;
    this.Ch = IV[4] | 0;
    this.Cl = IV[5] | 0;
    this.Dh = IV[6] | 0;
    this.Dl = IV[7] | 0;
    this.Eh = IV[8] | 0;
    this.El = IV[9] | 0;
    this.Fh = IV[10] | 0;
    this.Fl = IV[11] | 0;
    this.Gh = IV[12] | 0;
    this.Gl = IV[13] | 0;
    this.Hh = IV[14] | 0;
    this.Hl = IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
    return [Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl];
  }
  // prettier-ignore
  set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl) {
    this.Ah = Ah | 0;
    this.Al = Al | 0;
    this.Bh = Bh | 0;
    this.Bl = Bl | 0;
    this.Ch = Ch | 0;
    this.Cl = Cl | 0;
    this.Dh = Dh | 0;
    this.Dl = Dl | 0;
    this.Eh = Eh | 0;
    this.El = El | 0;
    this.Fh = Fh | 0;
    this.Fl = Fl | 0;
    this.Gh = Gh | 0;
    this.Gl = Gl | 0;
    this.Hh = Hh | 0;
    this.Hl = Hl | 0;
  }
  _cloneInto(to) {
    (to || (to = new this.constructor())).set(...this.get());
    return this._cloneIntoMeta(to);
  }
  process(view, offset) {
    for (let i = 0; i < 16; i++, offset += 4) {
      SHA512_W_H[i] = view.getUint32(offset);
      SHA512_W_L[i] = view.getUint32(offset += 4);
    }
    for (let i = 16; i < 80; i++) {
      const W15h = SHA512_W_H[i - 15] | 0;
      const W15l = SHA512_W_L[i - 15] | 0;
      const s0h = rotrSH(W15h, W15l, 1) ^ rotrSH(W15h, W15l, 8) ^ shrSH(W15h, W15l, 7);
      const s0l = rotrSL(W15h, W15l, 1) ^ rotrSL(W15h, W15l, 8) ^ shrSL(W15h, W15l, 7);
      const W2h = SHA512_W_H[i - 2] | 0;
      const W2l = SHA512_W_L[i - 2] | 0;
      const s1h = rotrSH(W2h, W2l, 19) ^ rotrBH(W2h, W2l, 61) ^ shrSH(W2h, W2l, 6);
      const s1l = rotrSL(W2h, W2l, 19) ^ rotrBL(W2h, W2l, 61) ^ shrSL(W2h, W2l, 6);
      const SUMl = add4L(s0l, s1l, SHA512_W_L[i - 7], SHA512_W_L[i - 16]);
      const SUMh = add4H(SUMl, s0h, s1h, SHA512_W_H[i - 7], SHA512_W_H[i - 16]);
      SHA512_W_H[i] = SUMh | 0;
      SHA512_W_L[i] = SUMl | 0;
    }
    let { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
    for (let i = 0; i < 80; i++) {
      const sigma1h = rotrSH(Eh, El, 14) ^ rotrSH(Eh, El, 18) ^ rotrBH(Eh, El, 41);
      const sigma1l = rotrSL(Eh, El, 14) ^ rotrSL(Eh, El, 18) ^ rotrBL(Eh, El, 41);
      const CHIh = Eh & Fh ^ ~Eh & Gh;
      const CHIl = El & Fl ^ ~El & Gl;
      const T1ll = add5L(Hl, sigma1l, CHIl, SHA512_Kl[i], SHA512_W_L[i]);
      const T1h = add5H(T1ll, Hh, sigma1h, CHIh, SHA512_Kh[i], SHA512_W_H[i]);
      const T1l = T1ll | 0;
      const sigma0h = rotrSH(Ah, Al, 28) ^ rotrBH(Ah, Al, 34) ^ rotrBH(Ah, Al, 39);
      const sigma0l = rotrSL(Ah, Al, 28) ^ rotrBL(Ah, Al, 34) ^ rotrBL(Ah, Al, 39);
      const MAJh = Ah & Bh ^ Ah & Ch ^ Bh & Ch;
      const MAJl = Al & Bl ^ Al & Cl ^ Bl & Cl;
      Hh = Gh | 0;
      Hl = Gl | 0;
      Gh = Fh | 0;
      Gl = Fl | 0;
      Fh = Eh | 0;
      Fl = El | 0;
      ({ h: Eh, l: El } = add(Dh | 0, Dl | 0, T1h | 0, T1l | 0));
      Dh = Ch | 0;
      Dl = Cl | 0;
      Ch = Bh | 0;
      Cl = Bl | 0;
      Bh = Ah | 0;
      Bl = Al | 0;
      const All = add3L(T1l, sigma0l, MAJl);
      Ah = add3H(All, T1h, sigma0h, MAJh);
      Al = All | 0;
    }
    ({ h: Ah, l: Al } = add(this.Ah | 0, this.Al | 0, Ah | 0, Al | 0));
    ({ h: Bh, l: Bl } = add(this.Bh | 0, this.Bl | 0, Bh | 0, Bl | 0));
    ({ h: Ch, l: Cl } = add(this.Ch | 0, this.Cl | 0, Ch | 0, Cl | 0));
    ({ h: Dh, l: Dl } = add(this.Dh | 0, this.Dl | 0, Dh | 0, Dl | 0));
    ({ h: Eh, l: El } = add(this.Eh | 0, this.El | 0, Eh | 0, El | 0));
    ({ h: Fh, l: Fl } = add(this.Fh | 0, this.Fl | 0, Fh | 0, Fl | 0));
    ({ h: Gh, l: Gl } = add(this.Gh | 0, this.Gl | 0, Gh | 0, Gl | 0));
    ({ h: Hh, l: Hl } = add(this.Hh | 0, this.Hl | 0, Hh | 0, Hl | 0));
    this.set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl);
  }
  roundClean() {
    clean(SHA512_W_H, SHA512_W_L);
  }
  destroy() {
    this.destroyed = true;
    clean(this.buffer);
    this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
var _SHA512 = class extends SHA2_64B {
  constructor() {
    super(64, SHA512_IV);
  }
};
var _SHA384 = class extends SHA2_64B {
  constructor() {
    super(48, SHA384_IV);
  }
};
var T224_IV = Uint32Array.from([
  2352822216,
  424955298,
  1944164710,
  2312950998,
  502970286,
  855612546,
  1738396948,
  1479516111,
  258812777,
  2077511080,
  2011393907,
  79989058,
  1067287976,
  1780299464,
  286451373,
  2446758561
]);
var T256_IV = Uint32Array.from([
  573645204,
  4230739756,
  2673172387,
  3360449730,
  596883563,
  1867755857,
  2520282905,
  1497426621,
  2519219938,
  2827943907,
  3193839141,
  1401305490,
  721525244,
  746961066,
  246885852,
  2177182882
]);
var _SHA512_224 = class extends SHA2_64B {
  constructor() {
    super(28, T224_IV);
  }
};
var _SHA512_256 = class extends SHA2_64B {
  constructor() {
    super(32, T256_IV);
  }
};
var sha256 = createHasher(
  () => new _SHA256(),
  oidNist(1)
);
var sha224 = createHasher(
  () => new _SHA224(),
  oidNist(4)
);
var sha512 = createHasher(
  () => new _SHA512(),
  oidNist(3)
);
var sha384 = createHasher(
  () => new _SHA384(),
  oidNist(2)
);
var sha512_256 = createHasher(
  () => new _SHA512_256(),
  oidNist(6)
);
var sha512_224 = createHasher(
  () => new _SHA512_224(),
  oidNist(5)
);

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/submission.js
var SubmissionTimeoutError = class extends Error {
  constructor() {
    super("The operation result is unknown. Retry the original operation to confirm it.");
  }
};
var PendingSubmissionError = class extends Error {
  constructor() {
    super("Retry the original operation to confirm its outcome before changing it.");
  }
};
function fingerprint(input) {
  const canonical = (value) => {
    if (Array.isArray(value))
      return value.map(canonical);
    if (value instanceof Date)
      return value.toJSON();
    if (value && typeof value === "object")
      return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([key, value2]) => [key, canonical(value2)]));
    return value;
  };
  const json = JSON.stringify(canonical(input));
  return Array.from(sha256(new TextEncoder().encode(json)), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
var SubmissionController = class {
  constructor(options = {}) {
    this.busy = false;
    this.listeners = /* @__PURE__ */ new Set();
    this.getSnapshot = () => this.busy;
    this.getPendingSnapshot = () => this.pending !== void 0;
    this.subscribe = (listener) => {
      this.listeners.add(listener);
      return () => this.listeners.delete(listener);
    };
    this.timeoutMs = options.timeoutMs ?? 3e4;
    if (!Number.isSafeInteger(this.timeoutMs) || this.timeoutMs < 1 || this.timeoutMs > 2147483647)
      throw new Error("Submission timeout must be a positive timer duration.");
    this.storageKey = options.scope ? `nocobase:submission:${options.scope}` : void 0;
    this.storage = options.storage;
    if (this.storageKey && this.storage) {
      try {
        const saved = JSON.parse(this.storage.getItem(this.storageKey) ?? "null");
        if (saved && typeof saved === "object" && "key" in saved && typeof saved.key === "string" && "digest" in saved && typeof saved.digest === "string")
          this.pending = { key: saved.key, digest: saved.digest };
      } catch {
      }
    }
  }
  publish() {
    for (const listener of this.listeners)
      listener();
  }
  save() {
    if (!this.storageKey || !this.storage)
      return;
    try {
      if (this.pending)
        this.storage.setItem(this.storageKey, JSON.stringify({
          key: this.pending.key,
          digest: this.pending.digest
        }));
      else
        this.storage.removeItem(this.storageKey);
    } catch {
    }
  }
  /** Call only after the original result has been confirmed through an authoritative business read or manual reconciliation. */
  acknowledgeOutcome(outcome) {
    if (this.busy)
      throw new Error("Wait for the active attempt before acknowledging its outcome.");
    if (outcome !== "committed" && outcome !== "not-committed")
      throw new Error("An operation outcome must be confirmed.");
    this.pending = void 0;
    this.save();
  }
  async run(input, execute) {
    var _a13;
    if (this.busy)
      return void 0;
    const recovering = this.pending !== void 0;
    this.busy = true;
    this.publish();
    const abort = new AbortController();
    let timer;
    try {
      const digest = fingerprint(input);
      if (this.pending && this.pending.digest !== digest)
        throw new PendingSubmissionError();
      this.pending ?? (this.pending = { key: createOperationKey(), digest });
      (_a13 = this.pending).snapshot ?? (_a13.snapshot = structuredClone(input));
      this.save();
      const result = await Promise.race([
        execute(this.pending.key, abort.signal, structuredClone(this.pending.snapshot), recovering),
        new Promise((_resolve, reject) => {
          timer = setTimeout(() => {
            abort.abort();
            reject(new SubmissionTimeoutError());
          }, this.timeoutMs);
        })
      ]);
      this.pending = void 0;
      this.save();
      return result;
    } catch (error) {
      if (!recovering && error instanceof ApiClientError && error.status >= 400 && error.status < 500 && ![
        "OPERATION_EXPIRED",
        "OPERATION_CONFLICT",
        "REQUEST_TIMEOUT"
      ].includes(error.reason ?? "")) {
        this.pending = void 0;
        this.save();
      }
      throw error;
    } finally {
      clearTimeout(timer);
      this.busy = false;
      this.publish();
    }
  }
};
function useSubmission(options = {}) {
  const controller = (0, import_react9.useMemo)(() => {
    let storage = options.storage;
    if (!storage && typeof window !== "undefined") {
      try {
        storage = window.sessionStorage;
      } catch {
      }
    }
    return new SubmissionController({
      scope: options.scope,
      storage,
      timeoutMs: options.timeoutMs
    });
  }, [options.scope, options.storage, options.timeoutMs]);
  const submitting = (0, import_react9.useSyncExternalStore)(controller.subscribe, controller.getSnapshot, controller.getSnapshot);
  const pending = (0, import_react9.useSyncExternalStore)(controller.subscribe, controller.getPendingSnapshot, controller.getPendingSnapshot);
  return {
    submitting,
    pending,
    run: controller.run.bind(controller),
    acknowledgeOutcome: controller.acknowledgeOutcome.bind(controller)
  };
}
function deriveSubmissionKey(key, label) {
  const hex = fingerprint([key, label]);
  return `${key.slice(0, 13)}.${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/form-feedback.js
var emptyState = { fields: [], message: void 0 };
function normalizeFormFieldPath(path) {
  return path.replace(/\[(\d+)\]/g, ".$1");
}
function object(value) {
  return value !== null && typeof value === "object" ? value : void 0;
}
function visible(control) {
  if (!control.isConnected || control.closest('[hidden], [inert], [aria-hidden="true"]'))
    return false;
  for (let element = control; element; element = element.parentElement) {
    const style = getComputedStyle(element);
    if (style.display === "none" || style.visibility === "hidden")
      return false;
  }
  return true;
}
var fileIds = /* @__PURE__ */ new WeakMap();
var nextFileId = 0;
function fingerprint2(value) {
  if (typeof File !== "undefined" && value instanceof File)
    return value;
  if (typeof value === "object" && value !== null) {
    try {
      return JSON.stringify(value, (_key, entry) => {
        if (typeof Blob !== "undefined" && entry instanceof Blob) {
          if (!fileIds.has(entry))
            fileIds.set(entry, ++nextFileId);
          return { fileIdentity: fileIds.get(entry) };
        }
        return entry;
      });
    } catch {
      return value;
    }
  }
  return value;
}
var FormFeedback = class {
  constructor(options) {
    this.options = options;
    this.fields = /* @__PURE__ */ new Map();
    this.listeners = /* @__PURE__ */ new Set();
    this.state = emptyState;
    this.sequence = 0;
    this.focusSequence = 0;
    this.subscribe = (listener) => {
      this.listeners.add(listener);
      return () => {
        this.listeners.delete(listener);
      };
    };
    this.getSnapshot = () => this.state;
  }
  configure(options) {
    const previous = this.options.messages;
    this.options = { ...this.options, ...options };
    const translate = (text) => {
      const key = Object.keys(previous).find((key2) => previous[key2] === text);
      return key ? options.messages[key] : text;
    };
    const message = translate(this.state.message);
    const fields = this.state.fields.map((error) => ({
      ...error,
      message: translate(error.message)
    }));
    if (message !== this.state.message || fields.some((error, index) => {
      var _a13;
      return error.message !== ((_a13 = this.state.fields[index]) == null ? void 0 : _a13.message);
    }))
      this.publish({ fields, message });
  }
  publish(state) {
    this.state = state;
    for (const listener of this.listeners)
      listener();
  }
  register(field) {
    this.fields.set(field.id, field);
    return () => {
      if (this.fields.get(field.id) !== field)
        return;
      this.fields.delete(field.id);
      this.clear(field.id);
    };
  }
  hasPath(path) {
    return [...this.fields.values()].some((field) => normalizeFormFieldPath(field.path()) === normalizeFormFieldPath(path));
  }
  clearControl(control) {
    var _a13;
    for (const field of this.fields.values())
      if (field.control() === control || ((_a13 = field.control()) == null ? void 0 : _a13.contains(control)))
        this.clear(field.id);
  }
  field(id) {
    return this.fields.get(id);
  }
  getAttemptSequence() {
    return this.sequence;
  }
  begin() {
    this.focusSequence++;
    this.sequence++;
    this.publish({ ...emptyState });
    return {
      sequence: this.sequence,
      fields: [...this.fields.values()].filter((field) => field.accessible()).map((field) => ({
        field,
        path: normalizeFormFieldPath(field.path()),
        value: fingerprint2(field.value())
      }))
    };
  }
  /** Clear only the changed field; a new attempt clears the form-level error. */
  clear(id) {
    if (id === void 0) {
      this.sequence++;
      this.focusSequence++;
      this.publish(emptyState);
    } else if (this.state.fields.some((error) => error.id === id)) {
      this.focusSequence++;
      const fields = this.state.fields.filter((error) => error.id !== id);
      this.publish({
        fields,
        message: this.state.message
      });
    }
  }
  invalid(errors, attempt) {
    if (attempt.sequence !== this.sequence)
      return;
    const fields = [];
    let unmapped = false;
    for (const error of errors) {
      const submitted = attempt.fields.find((entry) => entry.path === normalizeFormFieldPath(error.field));
      if (!submitted || !this.current(submitted)) {
        unmapped = true;
        continue;
      }
      if (!fields.some((error2) => error2.id === submitted.field.id))
        fields.push({ id: submitted.field.id, message: error.message });
    }
    this.publish({
      fields,
      message: unmapped || !fields.length ? this.options.messages.invalid : void 0
    });
  }
  current(entry) {
    return this.fields.get(entry.field.id) === entry.field && entry.field.accessible() && Object.is(entry.value, fingerprint2(entry.field.value()));
  }
  failure(error, attempt) {
    var _a13, _b, _c;
    if (attempt.sequence !== this.sequence)
      return;
    const messages = this.options.messages;
    if (!(error instanceof ApiClientError)) {
      this.publish({
        fields: [],
        message: error instanceof TypeError ? messages.network : messages.failed
      });
      return;
    }
    if (error.status === 401 || error.status === 403) {
      this.publish({ fields: [], message: messages.denied });
      return;
    }
    const detail = object((_a13 = object(error.payload)) == null ? void 0 : _a13.error);
    const violations = detail == null ? void 0 : detail.fieldViolations;
    const fields = [];
    let unmapped = false;
    if (Array.isArray(violations))
      for (const raw of violations) {
        const violation = object(raw);
        if (typeof (violation == null ? void 0 : violation.field) !== "string") {
          unmapped = true;
          continue;
        }
        const submitted = attempt.fields.find((entry) => entry.path === normalizeFormFieldPath(violation.field));
        if (!submitted || !this.current(submitted)) {
          unmapped = true;
          continue;
        }
        const safeViolation = {
          field: violation.field,
          ...typeof violation.reason === "string" ? { reason: violation.reason } : {}
        };
        if (fields.some((entry) => entry.id === submitted.field.id))
          continue;
        fields.push({
          id: submitted.field.id,
          message: ((_c = (_b = this.options).fieldMessage) == null ? void 0 : _c.call(_b, safeViolation, error)) ?? messages.field ?? messages.invalid
        });
      }
    this.publish({
      fields,
      message: unmapped || !fields.length ? messages.failed : void 0
    });
  }
  /** Re-read permission before rendering: revoked fields must disappear immediately. */
  errors() {
    return this.state.fields.filter((error) => {
      var _a13;
      return (_a13 = this.fields.get(error.id)) == null ? void 0 : _a13.accessible();
    });
  }
  /** Report unavailable focus so a consumer can mount its safe fallback message. */
  async focus(summary, id, onUnavailable) {
    var _a13, _b;
    const sequence = ++this.focusSequence;
    const candidates = this.errors().filter((error) => id === void 0 || error.id === id).map((error) => this.fields.get(error.id)).filter((field) => field.accessible() && field.editable()).sort((a, b) => {
      const left = a.anchor();
      const right = b.anchor();
      if (!left || !right || left === right)
        return 0;
      return left.compareDocumentPosition(right) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
    for (const field of candidates) {
      if (!field.accessible() || !field.editable())
        continue;
      try {
        await ((_a13 = field.reveal) == null ? void 0 : _a13.call(field));
      } catch {
        continue;
      }
      if (sequence !== this.focusSequence)
        return;
      if (!field.accessible() || !field.editable())
        continue;
      const control = field.control();
      if (!control || !visible(control) || control.matches(':disabled, [aria-disabled="true"], [readonly]'))
        continue;
      (_b = control.scrollIntoView) == null ? void 0 : _b.call(control, {
        block: "center",
        inline: "nearest",
        behavior: "instant"
      });
      control.focus({ preventScroll: true });
      if (control.ownerDocument.activeElement === control || control.contains(control.ownerDocument.activeElement))
        return;
    }
    if (sequence === this.focusSequence) {
      onUnavailable == null ? void 0 : onUnavailable();
      summary == null ? void 0 : summary.focus({ preventScroll: false });
    }
  }
};
function formFeedbackErrors(errors, prefix = "") {
  const source = object(errors);
  if (!source)
    return [];
  if (typeof source.message === "string")
    return [{ field: prefix, message: source.message }];
  return Object.entries(source).filter(([key]) => !["ref", "types"].includes(key)).flatMap(([key, value]) => formFeedbackErrors(value, key === "root" ? prefix : prefix ? `${prefix}.${key}` : key));
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/locale-preference.js
var import_react10 = __toESM(require_react(), 1);
var AppLocalePreferenceContext = (0, import_react10.createContext)(void 0);

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/pending-feedback.js
var import_react11 = __toESM(require_react(), 1);
function usePendingFeedback(busy, identity) {
  const [state, setState] = (0, import_react11.useState)({
    busy,
    identity,
    visible: false,
    longWaiting: false
  });
  const changed = state.busy !== busy || !Object.is(state.identity, identity);
  if (changed) {
    setState({ busy, identity, visible: false, longWaiting: false });
  }
  (0, import_react11.useEffect)(() => {
    if (!busy)
      return;
    let active = true;
    const update = (longWaiting) => {
      if (!active)
        return;
      setState((previous) => previous.busy === busy && Object.is(previous.identity, identity) ? { busy, identity, visible: true, longWaiting } : previous);
    };
    const show = setTimeout(() => update(false), 300);
    const explain = setTimeout(() => update(true), 1e4);
    return () => {
      active = false;
      clearTimeout(show);
      clearTimeout(explain);
    };
  }, [busy, identity]);
  return {
    visible: busy && !changed && state.visible,
    longWaiting: busy && !changed && state.longWaiting
  };
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/personal-settings-router.js
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
var import_react12 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/personal-settings-navigation.js
var parameter = "personalSettings";
var historyKey = "__nocobasePersonalSettings";
function settingsPath(path) {
  const pathname = path.toLowerCase();
  return pathname === PERSONAL_SETTINGS_ROUTE_PATH || pathname.startsWith(PERSONAL_SETTINGS_ROUTE_PATH + "/");
}
function overlaySearch(search, value) {
  const params = new URLSearchParams(search);
  if (value === null)
    params.delete(parameter);
  else
    params.set(parameter, value);
  const query = params.toString();
  return query ? "?" + query : "";
}
function overlayEntry(location) {
  const state = location.state;
  return (state == null ? void 0 : state[historyKey]) ?? {
    backgroundKey: location.key,
    backgroundState: location.state
  };
}
function overlayState(location, values) {
  return { [historyKey]: { ...overlayEntry(location), ...values } };
}
function usePersonalSettingsNavigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const value = new URLSearchParams(location.search).get(parameter);
  const entry = overlayEntry(location);
  function open(mode = "page", page = "") {
    if (mode === "page" || settingsPath(location.pathname)) {
      void navigate(page ? PERSONAL_SETTINGS_ROUTE_PATH + "/" + page : PERSONAL_SETTINGS_ROUTE_PATH);
      return;
    }
    void navigate({ ...location, search: overlaySearch(location.search, page) }, {
      replace: value !== null,
      state: overlayState(location, {
        openedHere: value === null || entry.openedHere
      }),
      preventScrollReset: true
    });
  }
  function close() {
    if (entry.openedHere) {
      void navigate(-1);
    } else {
      void navigate({ ...location, search: overlaySearch(location.search, null) }, {
        replace: true,
        state: entry.backgroundState,
        preventScrollReset: true
      });
    }
  }
  return {
    open,
    close,
    isOpen: value !== null && !settingsPath(location.pathname)
  };
}

// node_modules/.pnpm/@nocobase+app-client@4.0.0-beta.17_@noble+hashes@2.3.0_@nocobase+i18n@2.0.0-beta.3_hono_5451aafff9f22c3c9e3b9151dc6e4fd3/node_modules/@nocobase/app-client/dist/personal-settings-router.js
var emptyMatches = { outlet: null, matches: [], isDataRoute: false };
function PersonalSettingsDialogRoutes({ children }) {
  const outer = useLocation();
  const navigate = useNavigate();
  const backgroundHref = useHref({ pathname: outer.pathname });
  const baseHref = useHref("/");
  const navigation = (0, import_react12.useContext)(NavigationContext);
  const location = (0, import_react12.useContext)(LocationContext);
  const value = new URLSearchParams(outer.search).get(parameter) ?? "";
  const inner = parsePath(PERSONAL_SETTINGS_ROUTE_PATH + "/" + value);
  const navigator = (0, import_react12.useMemo)(() => {
    function destination(to, forHref) {
      const path2 = typeof to === "string" ? parsePath(to) : to;
      if (!settingsPath(path2.pathname ?? "")) {
        return forHref ? { ...path2, pathname: baseHref.replace(/\/$/, "") + path2.pathname } : path2;
      }
      const target = createPath(path2).slice(PERSONAL_SETTINGS_ROUTE_PATH.length).replace(/^\//, "");
      return {
        pathname: forHref ? backgroundHref : outer.pathname,
        search: overlaySearch(outer.search, target),
        hash: outer.hash
      };
    }
    function visit(replace) {
      return (to, state, options) => {
        const personal = settingsPath((typeof to === "string" ? parsePath(to) : to).pathname ?? "");
        void navigate(destination(to, false), {
          ...options,
          replace: personal || replace,
          state: personal ? overlayState(outer, { pageState: state }) : state,
          preventScrollReset: personal || (options == null ? void 0 : options.preventScrollReset)
        });
      };
    }
    return {
      createHref: (to) => createPath(destination(to, true)),
      push: visit(false),
      replace: visit(true),
      go: (delta) => {
        void navigate(delta);
      }
    };
  }, [baseHref, backgroundHref, outer, navigate]);
  const path = {
    pathname: inner.pathname ?? PERSONAL_SETTINGS_ROUTE_PATH,
    search: inner.search ?? "",
    hash: inner.hash ?? ""
  };
  return (0, import_jsx_runtime5.jsx)(NavigationContext.Provider, { value: { ...navigation, basename: "/", navigator }, children: (0, import_jsx_runtime5.jsx)(LocationContext.Provider, { value: {
    ...location,
    location: {
      ...path,
      key: outer.key,
      state: overlayEntry(outer).pageState ?? null
    }
  }, children: (0, import_jsx_runtime5.jsx)(RouteContext.Provider, { value: emptyMatches, children }) }) });
}
function PersonalSettingsBackground({ children }) {
  const location = (0, import_react12.useContext)(LocationContext);
  const [guards] = (0, import_react12.useState)(() => /* @__PURE__ */ new Set());
  const current = location.location;
  const params = new URLSearchParams(current.search);
  const modal = params.has(parameter) && !settingsPath(current.pathname);
  useNavigationGuard((attempt) => {
    const dest = attempt.destination;
    if (dest && (modal || new URLSearchParams(dest.search).has(parameter)) && !settingsPath(current.pathname) && (dest.pathname ?? current.pathname) === current.pathname && (dest.hash ?? "") === current.hash && overlaySearch(dest.search ?? "", null) === overlaySearch(current.search, null))
      return true;
    return runNavigationGuards(guards, attempt);
  });
  const background = (0, import_react12.useMemo)(() => modal ? {
    ...location,
    location: {
      ...current,
      key: overlayEntry(current).backgroundKey,
      state: overlayEntry(current).backgroundState,
      search: overlaySearch(current.search, null)
    }
  } : location, [modal, current, location]);
  return (0, import_jsx_runtime5.jsx)(NavigationGuardContext.Provider, { value: guards, children: (0, import_jsx_runtime5.jsx)(LocationContext.Provider, { value: background, children }) });
}

export {
  getAvatarInitials,
  watchReadiness,
  ApiClientError,
  buildFindManyOptions,
  createApiClient,
  refreshRealtimeQueries,
  createUuid,
  copyText,
  apiClientToken,
  realtimeClientToken,
  ClientApplication,
  createApp,
  useQueryClient,
  QueryClientProvider,
  hashKey,
  keepPreviousData,
  CancelledError,
  QueryClient,
  useQueries,
  useQuery,
  useIsMutating,
  useMutation,
  useInfiniteQuery,
  NavigationGuardContext,
  useNavigationGuard,
  NavigationGuardProvider,
  createAppClientConfig,
  defineAppClientRenderConfig,
  normalizeAppClientBasename,
  defineAppConfig,
  defaultAppConfigs,
  AppClientRoot,
  AppClientProviders,
  useHeaderActions,
  useHasRoute,
  useClientApplication,
  useService,
  useApiClient,
  PageBreadcrumbProvider,
  usePageBreadcrumb,
  usePageBreadcrumbLevels,
  UnsavedChangesContext,
  useUnsavedChangesGuard,
  useUnsavedChanges,
  useGuardedClose,
  errorToastOptions,
  toasterToken,
  resolveToaster,
  useToaster,
  createRealtimeRefresh,
  useRealtimeConnectionState,
  useRealtimeTopic,
  useRealtimeReadiness,
  useRealtimeRefresh,
  resolveListState,
  listStateShowsData,
  SubmissionTimeoutError,
  PendingSubmissionError,
  SubmissionController,
  useSubmission,
  deriveSubmissionKey,
  normalizeFormFieldPath,
  FormFeedback,
  formFeedbackErrors,
  AppLocalePreferenceContext,
  usePendingFeedback,
  usePersonalSettingsNavigation,
  PersonalSettingsDialogRoutes,
  PersonalSettingsBackground
};
//# sourceMappingURL=chunk-6C2YBHAY.js.map
