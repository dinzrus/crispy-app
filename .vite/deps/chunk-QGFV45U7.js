import {
  index_parts_exports as index_parts_exports4
} from "./chunk-TQBUKRSU.js";
import {
  index_parts_exports as index_parts_exports2
} from "./chunk-QHUJBAPK.js";
import {
  index_parts_exports as index_parts_exports3
} from "./chunk-EU4FQC6R.js";
import {
  index_parts_exports
} from "./chunk-5CJSOY3M.js";
import {
  Button
} from "./chunk-CVDRQ7NQ.js";
import {
  cva
} from "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronUp,
  CircleAlert,
  CircleCheck,
  Ellipsis,
  Inbox,
  ListTodo,
  LoaderCircle,
  Mail,
  MailOpen,
  Tag,
  Trash2
} from "./chunk-LTCDQ2QN.js";
import {
  ApiClientError,
  createRealtimeRefresh,
  keepPreviousData,
  realtimeClientToken,
  refreshRealtimeQueries,
  useApiClient,
  useClientApplication,
  useInfiniteQuery,
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
  useRealtimeReadiness,
  useService,
  useToaster,
  watchReadiness
} from "./chunk-6C2YBHAY.js";
import {
  Link,
  useNavigate,
  useSearchParams
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  createServiceToken
} from "./chunk-2TJ5XQQR.js";
import {
  NamespaceScope,
  useOptionalI18nRuntime,
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/api.js
var MESSAGES_PATH = "notificationInApp/messages";
async function fetchInbox(client, filters, signal) {
  const query = new URLSearchParams({
    pageSize: String(filters.pageSize ?? 25)
  });
  if (filters.unreadOnly)
    query.set("unreadOnly", "true");
  if (filters.category)
    query.set("category", filters.category);
  if (filters.pageToken)
    query.set("pageToken", filters.pageToken);
  const value = await client.request({
    path: `${MESSAGES_PATH}?${query}`,
    signal
  });
  if (isRecord(value) && Array.isArray(value.data)) {
    const meta = isRecord(value.meta) ? value.meta : {};
    return {
      data: value.data,
      ...typeof meta.nextPageToken === "string" ? { nextPageToken: meta.nextPageToken } : {}
    };
  }
  throw new Error("Inbox returned an invalid response.");
}
async function fetchUnreadCount(client, signal) {
  const response = await client.request({
    path: `${MESSAGES_PATH}/unreadCount`,
    signal
  });
  return response.data.count;
}
async function fetchUnreadByCategory(client, signal) {
  const response = await client.request({ path: `${MESSAGES_PATH}/unreadCount?byCategory=true`, signal });
  return {
    count: response.data.count,
    categories: response.data.categories ?? []
  };
}
async function mutateInboxItem(client, id, action) {
  const path = `${MESSAGES_PATH}/${encodeURIComponent(id)}`;
  if (action === "delete") {
    await mutation(client, path, "DELETE");
    return void 0;
  }
  const response = await mutation(client, `${path}/${action === "read" ? "markRead" : "markUnread"}`, "POST");
  return response.data;
}
async function markInboxRead(client) {
  const response = await mutation(client, `${MESSAGES_PATH}/markAllRead`, "POST");
  return response.data.updated;
}
async function mutation(client, path, method) {
  return client.request({ path, method });
}
function isRecord(value) {
  return value !== null && typeof value === "object";
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/i18n.js
var IN_APP_NOTIFICATION_CLIENT_NAMESPACE = "@nocobase/app-plugin-notification-in-app";

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox/keys.js
var inboxKeys = {
  all: ["notificationInApp", "inbox"],
  items: ["notificationInApp", "inbox", "items"],
  unread: ["notificationInApp", "inbox", "unread"],
  unreadByCategory: ["notificationInApp", "inbox", "unread-by-category"],
  page: (pageSize, filters) => [
    "notificationInApp",
    "inbox",
    "items",
    pageSize,
    (filters == null ? void 0 : filters.category) ?? null,
    (filters == null ? void 0 : filters.unreadOnly) === true
  ]
};
var INBOX_PAGE_SIZE = 25;

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox/use-inbox.js
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/shared/realtime.js
var IN_APP_NOTIFICATION_REALTIME_TOPIC = "notifications:in-app";

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox/use-inbox.js
function useInboxItems(pageSize = INBOX_PAGE_SIZE, filters = {}) {
  const client = useApiClient();
  const ready = useInboxReadiness();
  return useInfiniteQuery({
    enabled: ready,
    queryKey: inboxKeys.page(pageSize, filters),
    queryFn: ({ pageParam, signal }) => fetchInbox(client, {
      pageSize,
      ...filters.category ? { category: filters.category } : {},
      ...filters.unreadOnly ? { unreadOnly: true } : {},
      ...pageParam ? { pageToken: pageParam } : {}
    }, signal),
    initialPageParam: void 0,
    getNextPageParam: (last) => last.nextPageToken,
    placeholderData: keepPreviousData
  });
}
function useInboxUnreadCount() {
  const client = useApiClient();
  const ready = useInboxReadiness();
  return useQuery({
    enabled: ready,
    queryKey: inboxKeys.unread,
    queryFn: ({ signal }) => fetchUnreadCount(client, signal),
    retry: false,
    staleTime: 3e4
  });
}
function useInboxUnreadByCategory() {
  const client = useApiClient();
  const ready = useInboxReadiness();
  return useQuery({
    enabled: ready,
    queryKey: inboxKeys.unreadByCategory,
    queryFn: async ({ signal }) => (await fetchUnreadByCategory(client, signal)).categories,
    retry: false,
    staleTime: 3e4
  });
}
async function snapshot(queryClient) {
  await queryClient.cancelQueries({ queryKey: inboxKeys.all });
  return { entries: queryClient.getQueriesData({ queryKey: inboxKeys.all }) };
}
function restore(queryClient, saved) {
  for (const [key, data] of (saved == null ? void 0 : saved.entries) ?? [])
    queryClient.setQueryData(key, data);
}
function findItem(queryClient, id) {
  for (const [, data] of queryClient.getQueriesData({
    queryKey: inboxKeys.items
  })) {
    for (const page of (data == null ? void 0 : data.pages) ?? []) {
      const item = page.data.find((candidate) => candidate.id === id);
      if (item)
        return item;
    }
  }
  return void 0;
}
function patchPages(queryClient, patch) {
  queryClient.setQueriesData({ queryKey: inboxKeys.items }, (data) => data && {
    ...data,
    pages: data.pages.map((page) => ({ ...page, data: patch(page.data) }))
  });
}
function withReadAt(item, readAt) {
  const { readAt: _previous, ...rest } = item;
  return readAt ? { ...rest, readAt } : rest;
}
function useInboxActions() {
  const client = useApiClient();
  const queryClient = useQueryClient();
  const settle = () => queryClient.invalidateQueries({ queryKey: inboxKeys.all });
  const mark = useMutation({
    mutationFn: ({ id, action }) => mutateInboxItem(client, id, action),
    onMutate: async ({ id, action }) => {
      const saved = await snapshot(queryClient);
      const current = findItem(queryClient, id);
      const now = (/* @__PURE__ */ new Date()).toISOString();
      patchPages(queryClient, (items) => action === "delete" ? items.filter((item) => item.id !== id) : items.map((item) => item.id === id ? withReadAt(item, action === "read" ? item.readAt ?? now : void 0) : item));
      if (current) {
        const wasUnread = !current.readAt;
        const delta = wasUnread && action !== "unread" ? -1 : !wasUnread && action === "unread" ? 1 : 0;
        if (delta !== 0)
          queryClient.setQueryData(inboxKeys.unread, (count) => count === void 0 ? count : Math.max(0, count + delta));
      }
      return saved;
    },
    onError: (_error, _variables, saved) => restore(queryClient, saved),
    onSettled: settle
  });
  const readAll = useMutation({
    mutationFn: () => markInboxRead(client),
    onMutate: async () => {
      const saved = await snapshot(queryClient);
      const now = (/* @__PURE__ */ new Date()).toISOString();
      patchPages(queryClient, (items) => items.map((item) => item.readAt ? item : withReadAt(item, now)));
      queryClient.setQueryData(inboxKeys.unread, (count) => count === void 0 ? count : 0);
      return saved;
    },
    onError: (_error, _variables, saved) => restore(queryClient, saved),
    onSettled: settle
  });
  const markAsync = mark.mutateAsync;
  const readAllAsync = readAll.mutateAsync;
  const pending = mark.isPending || readAll.isPending;
  return (0, import_react.useMemo)(() => ({
    mark: (id, action) => markAsync({ id, action }),
    readAll: () => readAllAsync(),
    pending
  }), [markAsync, readAllAsync, pending]);
}
function useInboxReadiness(extraTopics = []) {
  return useRealtimeReadiness([
    IN_APP_NOTIFICATION_REALTIME_TOPIC,
    ...extraTopics
  ]);
}
var refreshOwners = /* @__PURE__ */ new WeakMap();
function useInboxRefresh(extraTopics = []) {
  const realtime = useService(realtimeClientToken);
  const queryClient = useQueryClient();
  const topics = [
    .../* @__PURE__ */ new Set([IN_APP_NOTIFICATION_REALTIME_TOPIC, ...extraTopics])
  ].sort().join("\n");
  (0, import_react.useEffect)(() => {
    let owners = refreshOwners.get(queryClient);
    if (!owners) {
      owners = /* @__PURE__ */ new Map();
      refreshOwners.set(queryClient, owners);
    }
    let shared = owners.get(topics);
    if (!shared) {
      const scheduled = createRealtimeRefresh((signal) => refreshRealtimeQueries(queryClient, { queryKey: inboxKeys.all }, signal));
      const barrier = watchReadiness(realtime, topics.split("\n"), {
        onRecovery: scheduled.retry,
        onEvent: (topic, event) => {
          var _a;
          if (topic !== IN_APP_NOTIFICATION_REALTIME_TOPIC || ((_a = event.payload) == null ? void 0 : _a.kind) === "inbox.changed")
            scheduled.request();
        }
      });
      window.addEventListener("focus", scheduled.request);
      shared = {
        count: 0,
        close: () => {
          barrier.close();
          window.removeEventListener("focus", scheduled.request);
          scheduled.close();
        }
      };
      owners.set(topics, shared);
    }
    shared.count++;
    return () => {
      if (--shared.count === 0) {
        shared.close();
        owners.delete(topics);
      }
    };
  }, [realtime, queryClient, topics]);
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/model.js
var INBOX_INFO_KIND = "info";
function kindOf(entry) {
  var _a;
  return ((_a = entry.notice) == null ? void 0 : _a.kind) ?? INBOX_INFO_KIND;
}
function isSettled(entry) {
  var _a;
  return ((_a = entry.notice) == null ? void 0 : _a.resolvedAt) != null;
}
var INBOX_VIEWS = ["all", "unread", "todo"];
function entryCategories(categories) {
  return categories.filter((category) => category.type === "entries");
}
function collectionCategories(categories) {
  return categories.filter((category) => category.type === "collection");
}
function categoriesOf(view, categories) {
  return categories.filter((category) => category.type === "entries" ? view !== "todo" || category.waits === true : (category.views ?? INBOX_VIEWS).includes(view));
}
function kindsOf(view, categories) {
  return ["all", ...categoriesOf(view, categories).map(({ id }) => id)];
}
function readInboxFilter(params, categories) {
  var _a;
  const requested = params.get("view");
  const view = requested === "todo" || requested === "unread" ? requested : "all";
  const kind = kindsOf(view, categories).find((value) => value === params.get("kind")) ?? "all";
  const category = ((_a = params.get("category")) == null ? void 0 : _a.trim()) || null;
  return { view, kind, category };
}
function inboxFilterParams(params, filter, categories) {
  const next = new URLSearchParams(params);
  if (filter.view === "all")
    next.delete("view");
  else
    next.set("view", filter.view);
  if (filter.kind === "all")
    next.delete("kind");
  else
    next.set("kind", filter.kind);
  if (filter.category)
    next.set("category", filter.category);
  else
    next.delete("category");
  for (const collection of collectionCategories(categories))
    for (const name of [...collection.params ?? [], collection.param])
      next.delete(name);
  return next;
}
function activeCollection(filter, params, categories) {
  return collectionCategories(categories).find((category) => filter.kind === category.id || params.get(category.param) !== null) ?? null;
}
function groupEntries(entries, categories) {
  const sorted = entryCategories(categories);
  const last = sorted.at(-1);
  const members = /* @__PURE__ */ new Map();
  for (const entry of entries) {
    const category = sorted.find((candidate) => candidate.match(entry)) ?? last;
    if (category)
      members.set(category.id, [...members.get(category.id) ?? [], entry]);
  }
  return Object.fromEntries(sorted.map((category) => {
    const list = members.get(category.id) ?? [];
    return [
      category.id,
      category.waits ? [
        ...list.filter((entry) => !isSettled(entry)),
        ...list.filter((entry) => isSettled(entry))
      ] : list
    ];
  }));
}
function shownGroups(filter, groups, categories) {
  const offered = entryCategories(categoriesOf(filter.view, categories));
  const shown = filter.kind === "all" ? offered : offered.filter((category) => category.id === filter.kind);
  return shown.map((category) => {
    const entries = (groups[category.id] ?? []).filter((entry) => (!filter.category || entry.item.category === filter.category) && (filter.view !== "unread" || !entry.item.readAt));
    return {
      category,
      entries: filter.view === "todo" ? entries.filter((entry) => !isSettled(entry)) : entries
    };
  });
}
function shownEntries(filter, groups, categories) {
  return shownGroups(filter, groups, categories).flatMap(({ entries }) => entries);
}
function unreadByCategory(groups) {
  return Object.fromEntries(Object.entries(groups).map(([id, entries]) => [
    id,
    entries.filter((entry) => !entry.item.readAt).length
  ]));
}
function waitingByCategory(groups, categories, pending) {
  return Object.fromEntries(entryCategories(categories).filter((category) => category.waits).map((category) => [
    category.id,
    (pending == null ? void 0 : pending[category.id]) ?? (groups[category.id] ?? []).filter((entry) => !isSettled(entry)).length
  ]));
}
function entriesOf(items, notices) {
  const byNotification = new Map(notices.map((notice) => [notice.notificationId, notice]));
  return items.map((item) => ({
    item,
    notice: byNotification.get(item.notificationId) ?? null
  }));
}
function mergeWaiting(waiting, paged) {
  const shown = new Set(waiting.map((entry) => entry.item.id));
  return [...waiting, ...paged.filter((entry) => !shown.has(entry.item.id))];
}
function stepSelection(ids, currentId, step) {
  if (ids.length === 0)
    return null;
  const index = currentId ? ids.indexOf(currentId) : -1;
  if (index === -1)
    return ids[0] ?? null;
  return ids[Math.min(ids.length - 1, Math.max(0, index + step))] ?? null;
}
function freshIds(entries, initial) {
  if (!initial)
    return /* @__PURE__ */ new Set();
  return new Set(entries.map((entry) => entry.item.id).filter((id) => !initial.has(id)));
}
function entryLink(entry) {
  const { target } = entry.item;
  return (target == null ? void 0 : target.type) === "route" ? target.path : null;
}
function entryUrl(entry) {
  const { target } = entry.item;
  return (target == null ? void 0 : target.type) === "url" && /^https?:\/\//iu.test(target.url) ? target.url : null;
}
var UNITS = [
  ["year", 365 * 24 * 3600],
  ["month", 30 * 24 * 3600],
  ["day", 24 * 3600],
  ["hour", 3600],
  ["minute", 60]
];
function relativeTime(at, locale, now = Date.now()) {
  const seconds = Math.round((new Date(at).getTime() - now) / 1e3);
  const format = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  for (const [unit, size] of UNITS)
    if (Math.abs(seconds) >= size)
      return format.format(Math.round(seconds / size), unit);
  return format.format(0, "second");
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/extensions.js
var import_react2 = __toESM(require_react(), 1);
function createInboxExtensionList(initial = []) {
  let values = [...initial];
  const listeners = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const listener of listeners)
      listener();
  };
  return {
    register(value) {
      values = [...values, value];
      changed();
      return () => {
        values = values.filter((candidate) => candidate !== value);
        changed();
      };
    },
    list: () => values,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };
}
var inboxRenderersToken = createServiceToken("@nocobase/app-plugin-notification-in-app/inbox-renderers");
var inboxSourcesToken = createServiceToken("@nocobase/app-plugin-notification-in-app/inbox-sources");
var EMPTY = createInboxExtensionList();
function useList(token) {
  const { services } = useClientApplication();
  const list = services.has(token) ? services.resolve(token) : EMPTY;
  return (0, import_react2.useSyncExternalStore)(list.subscribe, list.list, list.list);
}
function useInboxRenderers() {
  return useList(inboxRenderersToken);
}
function useInboxSource() {
  const sources = useList(inboxSourcesToken);
  return (0, import_react2.useMemo)(() => combineInboxSources(sources), [sources]);
}
function combineInboxSources(sources) {
  if (sources.length === 1)
    return sources[0];
  const settled = async (call) => {
    const results = await Promise.allSettled(sources.map(async (source) => call(source)));
    const values = results.flatMap((result) => result.status === "fulfilled" && result.value !== void 0 ? [result.value] : []);
    const failure = results.find((result) => result.status === "rejected");
    if (!values.length && failure)
      throw failure.reason;
    return values;
  };
  return {
    id: sources.length ? sources.map((source) => source.id).join("+") : "notifications",
    async notices(ids, request) {
      const seen = /* @__PURE__ */ new Set();
      const all = [];
      for (const list of await settled((source) => {
        var _a;
        return (_a = source.notices) == null ? void 0 : _a.call(source, ids, request);
      }))
        for (const notice of list)
          if (!seen.has(notice.notificationId)) {
            seen.add(notice.notificationId);
            all.push(notice);
          }
      return all;
    },
    async waiting(subject, request) {
      const lists = await settled((source) => {
        var _a;
        return (_a = source.waiting) == null ? void 0 : _a.call(source, subject, request);
      });
      return lists.flat().sort((a, b) => b.item.createdAt.localeCompare(a.item.createdAt));
    },
    async pending(request) {
      const totals = {};
      for (const counts of await settled((source) => {
        var _a;
        return (_a = source.pending) == null ? void 0 : _a.call(source, request);
      }))
        for (const [category, count] of Object.entries(counts))
          totals[category] = (totals[category] ?? 0) + count;
      return totals;
    },
    refreshTopics: [
      ...new Set(sources.flatMap((source) => source.refreshTopics ?? []))
    ]
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/source.js
var defaultInboxSource = { id: "notifications" };
function inboxSourceKeys(source) {
  const all = [...inboxKeys.all, "source", source.id];
  return {
    all,
    notices: (ids) => [...all, "notices", ids.join(",")],
    waiting: (subject) => [...all, "waiting", subject ?? null],
    pending: [...all, "pending"]
  };
}
function useInboxNotices(source, notificationIds) {
  const api = useApiClient();
  return useQuery({
    queryKey: inboxSourceKeys(source).notices(notificationIds),
    queryFn: ({ signal }) => {
      var _a;
      return ((_a = source.notices) == null ? void 0 : _a.call(source, notificationIds, { api, signal })) ?? Promise.resolve([]);
    },
    enabled: notificationIds.length > 0,
    placeholderData: keepPreviousData
  });
}
function useInboxWaiting(source, subject) {
  const api = useApiClient();
  return useQuery({
    queryKey: inboxSourceKeys(source).waiting(subject),
    queryFn: ({ signal }) => {
      var _a;
      return ((_a = source.waiting) == null ? void 0 : _a.call(source, subject, { api, signal })) ?? Promise.resolve([]);
    },
    // The whole inbox keeps its list while refetching; one subject's list never shows another's.
    ...subject === void 0 ? { placeholderData: keepPreviousData } : { retry: false }
  });
}
function useInboxPending(source) {
  const api = useApiClient();
  return useQuery({
    queryKey: inboxSourceKeys(source).pending,
    queryFn: ({ signal }) => {
      var _a;
      return ((_a = source.pending) == null ? void 0 : _a.call(source, { api, signal })) ?? Promise.resolve({});
    },
    retry: false,
    staleTime: 3e4
  });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/categories.js
var import_react3 = __toESM(require_react(), 1);
function useInboxCategories() {
  const client = useApiClient();
  const ready = useInboxReadiness();
  const { t } = useTranslation();
  const kinds = useQuery({
    enabled: ready,
    queryKey: [...inboxKeys.all, "categories"],
    queryFn: ({ signal }) => client.request({
      path: "notifications/preferences",
      signal
    }),
    retry: false,
    staleTime: 5 * 6e4
  });
  const unread = useInboxUnreadByCategory();
  return (0, import_react3.useMemo)(() => {
    var _a;
    const translate = t;
    const text = (value) => typeof value === "string" ? value : translate(value.key, {
      ns: value.ns,
      defaultValue: value.defaultValue
    });
    const counts = new Map((unread.data ?? []).map((entry) => [entry.category ?? "", entry.count]));
    const seen = /* @__PURE__ */ new Map();
    for (const kind of ((_a = kinds.data) == null ? void 0 : _a.data.kinds) ?? [])
      if (!seen.has(kind.categoryKey))
        seen.set(kind.categoryKey, {
          key: kind.categoryKey,
          label: text(kind.category),
          unread: counts.get(kind.categoryKey) ?? 0
        });
    for (const [key, count] of counts)
      if (key && !seen.has(key))
        seen.set(key, { key, label: key, unread: count });
    return [...seen.values()];
  }, [kinds.data, unread.data, t]);
}
function useInboxCategoryLabel() {
  const categories = useInboxCategories();
  return (0, import_react3.useMemo)(() => {
    const labels = new Map(categories.map((category) => [category.key, category.label]));
    return (key) => key ? labels.get(key) : void 0;
  }, [categories]);
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/registry.js
var import_react4 = __toESM(require_react(), 1);
function defineInboxRenderer(renderer) {
  return renderer;
}
function defineInboxFeed(feed) {
  return feed;
}
var decisionCategory = {
  type: "entries",
  id: "decision",
  label: (t) => t("inbox.kinds.decision", { defaultValue: "Decisions" }),
  title: (t) => t("inbox.tabs.decision", { defaultValue: "Pending" }),
  empty: (t) => t("inbox.empty.decision", {
    defaultValue: "No decisions waiting for you"
  }),
  match: (entry) => {
    var _a;
    return ((_a = entry.notice) == null ? void 0 : _a.kind) === "decision";
  },
  waits: true
};
function isToday(at, now = /* @__PURE__ */ new Date()) {
  const date = new Date(at);
  return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth() && date.getDate() === now.getDate();
}
var todayCategory = {
  type: "entries",
  id: "today",
  label: (t) => t("inbox.kinds.today", { defaultValue: "Today" }),
  title: (t) => t("inbox.tabs.today", { defaultValue: "Today" }),
  empty: (t) => t("inbox.empty.info", { defaultValue: "No notifications" }),
  match: (entry) => {
    var _a;
    return ((_a = entry.notice) == null ? void 0 : _a.kind) !== "decision" && isToday(entry.item.createdAt);
  }
};
var infoCategory = {
  type: "entries",
  id: "info",
  label: (t) => t("inbox.kinds.info", { defaultValue: "Earlier" }),
  title: (t) => t("inbox.tabs.info", { defaultValue: "Earlier" }),
  empty: (t) => t("inbox.empty.info", { defaultValue: "No notifications" }),
  match: (entry) => {
    var _a;
    return ((_a = entry.notice) == null ? void 0 : _a.kind) !== "decision";
  }
};
var defaultInboxCategories = [
  decisionCategory,
  todayCategory,
  infoCategory
];
var defaultInboxRegistry = {
  renderers: [],
  feeds: [],
  categories: defaultInboxCategories
};
var InboxRegistryContext = (0, import_react4.createContext)(null);
function useProvidedInboxRegistry() {
  return (0, import_react4.useContext)(InboxRegistryContext);
}
function useInboxRegistry() {
  return useProvidedInboxRegistry() ?? defaultInboxRegistry;
}
function categoriesOfRegistry(registry) {
  return registry.categories ?? defaultInboxCategories;
}
function categoryOf(categories, entry) {
  const sorted = entryCategories(categories);
  return sorted.find((category) => category.match(entry)) ?? sorted.at(-1);
}
var fallbackRenderer = {
  source: "*",
  icon: () => Bell,
  useWording() {
    const { t } = useTranslation();
    const categoryLabel = useInboxCategoryLabel();
    return {
      // The notification category it was sent in, such as Approvals; a plain notification without one.
      label: (entry) => categoryLabel(entry.item.category) ?? t("inbox.notification", { defaultValue: "Notification" }),
      text: ({ item }) => ({
        title: item.title,
        sentence: item.body && item.body !== item.title ? item.body : null
      })
    };
  }
};
function rendererFor(registry, entry) {
  const { kind } = entry.item;
  const notice = entry.notice;
  const found = (kind ? registry.renderers.find((renderer) => {
    var _a;
    return (_a = renderer.kinds) == null ? void 0 : _a.includes(kind);
  }) : void 0) ?? (notice ? registry.renderers.find((renderer) => renderer.source !== void 0 && renderer.source === notice.source && (!renderer.types || renderer.types.includes(notice.type))) : void 0);
  return found ?? fallbackRenderer;
}
function rendererKey(renderer) {
  var _a, _b;
  return `${((_a = renderer.kinds) == null ? void 0 : _a.join(",")) ?? ""}/${renderer.source ?? ""}/${((_b = renderer.types) == null ? void 0 : _b.join(",")) ?? "*"}`;
}
function useRendererOf() {
  const registry = useInboxRegistry();
  return (entry) => rendererFor(registry, entry);
}
function useFeedItems(registry) {
  const { feeds } = registry;
  const api = useApiClient();
  const combine = (0, import_react4.useCallback)((results) => feeds.map((feed, index) => {
    var _a;
    return {
      feed,
      items: ((_a = results[index]) == null ? void 0 : _a.data) ?? []
    };
  }), [feeds]);
  return useQueries({
    queries: feeds.map((feed) => {
      const query = feed.query(api);
      return {
        queryKey: query.queryKey,
        queryFn: query.queryFn,
        select: query.select,
        retry: false,
        staleTime: query.staleTime ?? 3e4
      };
    }),
    combine
  });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/registry-scope.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function InboxRegistryProvider({ registry, children }) {
  return (0, import_jsx_runtime.jsx)(InboxRegistryContext.Provider, { value: registry, children });
}
function ContributorScope({ namespace, resources, children }) {
  const runtime = useOptionalI18nRuntime();
  if (runtime && namespace && resources) {
    for (const [locale, resource] of Object.entries(resources))
      if (!runtime.i18n.hasResourceBundle(locale, namespace))
        runtime.i18n.addResourceBundle(locale, namespace, resource, true);
  }
  if (!namespace)
    return (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
  return (0, import_jsx_runtime.jsx)(NamespaceScope, { ns: namespace, children });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/inbox-item.js
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
var import_react5 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/ui/button.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var buttonVariantsBase = cva("group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:bg-primary/80",
      outline: "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
      secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
      ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
      destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
      link: "text-primary underline-offset-4 hover:underline"
    },
    size: {
      default: "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
      sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-sm in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
      lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      icon: "size-8",
      "icon-xs": "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
      "icon-sm": "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
      "icon-lg": "size-9"
    }
  },
  defaultVariants: {
    variant: "default",
    size: "default"
  }
});
function buttonVariants(props) {
  return buttonVariantsBase(props);
}
function Button2({ className, variant = "default", size = "default", ...props }) {
  return (0, import_jsx_runtime2.jsx)(Button, { "data-slot": "button", className: cn(buttonVariants({ variant, size, className })), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/ui/context-menu.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
function ContextMenu({ ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports4.Root, { "data-slot": "context-menu", ...props });
}
function ContextMenuTrigger({ className, ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports4.Trigger, { "data-slot": "context-menu-trigger", className: cn("select-none", className), ...props });
}
function ContextMenuContent({ className, align = "start", alignOffset = 4, side = "right", sideOffset = 0, ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports4.Portal, { children: (0, import_jsx_runtime3.jsx)(index_parts_exports4.Positioner, { className: "isolate z-50 outline-none", align, alignOffset, side, sideOffset, children: (0, import_jsx_runtime3.jsx)(index_parts_exports4.Popup, { "data-slot": "context-menu-content", className: cn("z-50 max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props }) }) });
}
function ContextMenuGroup({ ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports4.Group, { "data-slot": "context-menu-group", ...props });
}
function ContextMenuItem({ className, inset, variant = "default", ...props }) {
  return (0, import_jsx_runtime3.jsx)(index_parts_exports4.Item, { "data-slot": "context-menu-item", "data-inset": inset, "data-variant": variant, className: cn("group/context-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 focus:*:[svg]:text-accent-foreground data-[variant=destructive]:*:[svg]:text-destructive", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/ui/dropdown-menu.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
function DropdownMenu({ ...props }) {
  return (0, import_jsx_runtime4.jsx)(index_parts_exports3.Root, { "data-slot": "dropdown-menu", ...props });
}
function DropdownMenuTrigger({ ...props }) {
  return (0, import_jsx_runtime4.jsx)(index_parts_exports3.Trigger, { "data-slot": "dropdown-menu-trigger", ...props });
}
function DropdownMenuContent({ align = "start", alignOffset = 0, side = "bottom", sideOffset = 4, className, ...props }) {
  return (0, import_jsx_runtime4.jsx)(index_parts_exports3.Portal, { children: (0, import_jsx_runtime4.jsx)(index_parts_exports3.Positioner, { className: "isolate z-50 outline-none", align, alignOffset, side, sideOffset, children: (0, import_jsx_runtime4.jsx)(index_parts_exports3.Popup, { "data-slot": "dropdown-menu-content", className: cn("z-50 max-h-(--available-height) w-(--anchor-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:overflow-hidden data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props }) }) });
}
function DropdownMenuGroup({ ...props }) {
  return (0, import_jsx_runtime4.jsx)(index_parts_exports3.Group, { "data-slot": "dropdown-menu-group", ...props });
}
function DropdownMenuItem({ className, inset, variant = "default", ...props }) {
  return (0, import_jsx_runtime4.jsx)(index_parts_exports3.Item, { "data-slot": "dropdown-menu-item", "data-inset": inset, "data-variant": variant, className: cn("group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/frame.js
function useInboxFrameText() {
  const { t, i18n } = useTranslation();
  return { t, language: i18n.language };
}
function actionLabel(t, action) {
  switch (action) {
    case "read":
      return t("inbox.actions.read", { defaultValue: "Mark as read" });
    case "unread":
      return t("inbox.actions.unread", { defaultValue: "Mark as unread" });
    case "delete":
      return t("inbox.actions.delete", { defaultValue: "Delete" });
  }
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/inbox-actions.js
var INBOX_ACTION_ICON = {
  read: MailOpen,
  unread: Mail,
  delete: Trash2
};
function inboxActionsFor(entry) {
  return [entry.item.readAt ? "unread" : "read", "delete"];
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/inbox-item.js
function InboxTypeIcon({ entry, renderer }) {
  if (isSettled(entry))
    return (0, import_jsx_runtime5.jsx)(CircleCheck, { className: "size-4 shrink-0 text-emerald-600 dark:text-emerald-400", "aria-hidden": "true" });
  return (0, import_react5.createElement)(renderer.icon(entry), {
    "aria-hidden": true,
    className: cn("size-4 shrink-0", kindOf(entry) === "decision" ? "text-amber-600 dark:text-amber-400" : "text-muted-foreground")
  });
}
function InboxItemCard(props) {
  const renderer = useRendererOf()(props.entry);
  const frame = useInboxFrameText();
  return (0, import_jsx_runtime5.jsx)(ContributorScope, { namespace: renderer.namespace, resources: renderer.resources, children: (0, import_jsx_runtime5.jsx)(ItemCard, { ...props, renderer, frame }) }, rendererKey(renderer));
}
function ItemCard({ entry, renderer, frame, selected, busy, fresh, onSelect, onOpen, onAction }) {
  var _a;
  const { t, language } = frame;
  const wording = renderer.useWording();
  const { item, notice } = entry;
  const { title, sentence } = wording.text(entry);
  const unread = !item.readAt;
  const settled = isSettled(entry);
  const waiting = kindOf(entry) === "decision" && !settled;
  const actions = inboxActionsFor(entry);
  function onKeyDown(event) {
    if (event.key === "Enter" && !event.metaKey && !event.ctrlKey) {
      event.preventDefault();
      onOpen(entry);
    }
  }
  const menuItems = (Item) => actions.map((action) => {
    const Icon = INBOX_ACTION_ICON[action];
    return (0, import_jsx_runtime5.jsxs)(Item, { disabled: busy, onClick: () => onAction(entry, action), children: [(0, import_jsx_runtime5.jsx)(Icon, {}), actionLabel(t, action)] }, action);
  });
  return (0, import_jsx_runtime5.jsxs)(ContextMenu, { children: [(0, import_jsx_runtime5.jsxs)(ContextMenuTrigger, { "data-inbox-item": item.id, "data-selected": selected ? "true" : void 0, className: cn(
    // Pulled out by its padding and border, so its words start where the tabs' labels do and its bar sits in the
    // list's gutter.
    "group relative -mx-[calc(--spacing(3)+1px)] flex items-start gap-3 rounded-lg border border-transparent p-3 transition-[background-color,border-color,opacity] duration-200",
    selected ? "bg-hover" : "hover:bg-hover",
    settled && "opacity-55",
    fresh && "animate-in duration-200 fade-in slide-in-from-top-1 motion-reduce:animate-none"
  ), children: [(0, import_jsx_runtime5.jsx)("span", { "aria-hidden": "true", className: cn("absolute top-3 bottom-3 -left-px w-0.5 rounded-full", selected ? "bg-primary" : waiting ? "bg-amber-500" : unread ? "bg-primary/70" : "bg-transparent") }), (0, import_jsx_runtime5.jsxs)(Button2, {
    variant: "ghost",
    type: "button",
    "aria-current": selected ? "true" : void 0,
    // Stretched over the whole card, so a click anywhere on it selects the item.
    className: "grid h-auto min-w-0 flex-1 cursor-pointer grid-cols-[minmax(0,1fr)] gap-1 rounded-none border-0 bg-transparent p-0 text-left font-normal whitespace-normal hover:bg-transparent active:translate-y-0 after:absolute after:inset-0 after:rounded-lg after:content-[''] focus-visible:outline-none",
    onClick: () => onSelect(entry),
    onKeyDown,
    children: [(0, import_jsx_runtime5.jsxs)("span", { className: "flex min-w-0 items-baseline gap-1.5", children: [(0, import_jsx_runtime5.jsxs)("span", { className: cn("min-w-0 truncate text-sm group-has-focus-visible:underline", unread ? "font-semibold" : "font-medium"), children: [title, unread ? (0, import_jsx_runtime5.jsx)("span", { className: "sr-only", children: t("inbox.unread", { defaultValue: "Unread" }) }) : null] }), notice && notice.count > 1 ? (0, import_jsx_runtime5.jsx)("span", { className: "shrink-0 text-xs text-muted-foreground tabular-nums", children: t("inbox.count", {
      count: notice.count,
      defaultValue: "×{{count}}"
    }) }) : null, (0, import_jsx_runtime5.jsx)("time", { className: "ml-auto shrink-0 text-xs text-muted-foreground tabular-nums group-has-focus-visible:invisible group-hover:invisible group-has-data-popup-open:invisible", dateTime: item.createdAt, title: new Date(item.createdAt).toLocaleString(language), children: relativeTime(item.createdAt, language) })] }), (0, import_jsx_runtime5.jsxs)("span", { className: "line-clamp-1 text-xs text-muted-foreground wrap-anywhere", children: [settled ? `${t("inbox.resolved", { defaultValue: "Handled" })} · ` : null, wording.label(entry), ((_a = notice == null ? void 0 : notice.subject) == null ? void 0 : _a.label) ? (0, import_jsx_runtime5.jsxs)("span", { className: "font-mono", children: [" ", notice.subject.label] }) : null, sentence ? ` · ${sentence}` : null] })]
  }), (0, import_jsx_runtime5.jsxs)(DropdownMenu, { children: [(0, import_jsx_runtime5.jsx)(DropdownMenuTrigger, { render: (0, import_jsx_runtime5.jsx)(Button2, { variant: "ghost", size: "icon-xs", disabled: busy, className: "absolute top-2 right-2 opacity-0 group-hover:opacity-100 group-has-focus-visible:opacity-100 focus-visible:opacity-100 data-popup-open:opacity-100", "aria-label": t("inbox.actionsFor", {
    title,
    defaultValue: "Actions for {{title}}"
  }) }), children: (0, import_jsx_runtime5.jsx)(Ellipsis, {}) }), (0, import_jsx_runtime5.jsx)(DropdownMenuContent, { align: "end", className: "w-auto min-w-40", children: (0, import_jsx_runtime5.jsx)(DropdownMenuGroup, { children: menuItems(DropdownMenuItem) }) })] })] }), (0, import_jsx_runtime5.jsx)(ContextMenuContent, { children: (0, import_jsx_runtime5.jsx)(ContextMenuGroup, { children: menuItems(ContextMenuItem) }) })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/inbox-detail.js
var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/ui/empty.js
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
function Empty({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)("div", { "data-slot": "empty", className: cn("flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-xl border-dashed p-6 text-center text-balance", className), ...props });
}
function EmptyHeader({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)("div", { "data-slot": "empty-header", className: cn("flex max-w-sm flex-col items-center gap-2", className), ...props });
}
var emptyMediaVariantsBase = cva("mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function emptyMediaVariants(props) {
  return emptyMediaVariantsBase(props);
}
function EmptyMedia({ className, variant = "default", ...props }) {
  return (0, import_jsx_runtime6.jsx)("div", { "data-slot": "empty-icon", "data-variant": variant, className: cn(emptyMediaVariants({ variant, className })), ...props });
}
function EmptyTitle({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)("div", { "data-slot": "empty-title", className: cn("font-heading text-sm font-medium tracking-tight", className), ...props });
}
function EmptyDescription({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)("div", { "data-slot": "empty-description", className: cn("text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", className), ...props });
}
function EmptyContent({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)("div", { "data-slot": "empty-content", className: cn("flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/ui/skeleton.js
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
function Skeleton({ className, ...props }) {
  return (0, import_jsx_runtime7.jsx)("div", { "data-slot": "skeleton", className: cn("animate-pulse rounded-md bg-muted", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/ui/tooltip.js
var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
function Tooltip({ ...props }) {
  return (0, import_jsx_runtime8.jsx)(index_parts_exports.Root, { "data-slot": "tooltip", ...props });
}
function TooltipTrigger({ ...props }) {
  return (0, import_jsx_runtime8.jsx)(index_parts_exports.Trigger, { "data-slot": "tooltip-trigger", ...props });
}
function TooltipContent({ className, side = "top", sideOffset = 4, align = "center", alignOffset = 0, children, ...props }) {
  return (0, import_jsx_runtime8.jsx)(index_parts_exports.Portal, { children: (0, import_jsx_runtime8.jsx)(index_parts_exports.Positioner, { align, alignOffset, side, sideOffset, className: "isolate z-50", children: (0, import_jsx_runtime8.jsxs)(index_parts_exports.Popup, { "data-slot": "tooltip-content", className: cn("z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background has-data-[slot=kbd]:pr-1.5 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props, children: [children, (0, import_jsx_runtime8.jsx)(index_parts_exports.Arrow, { className: "z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground data-[side=bottom]:top-1 data-[side=inline-end]:top-1/2! data-[side=inline-end]:-left-1 data-[side=inline-end]:-translate-y-1/2 data-[side=inline-start]:top-1/2! data-[side=inline-start]:-right-1 data-[side=inline-start]:-translate-y-1/2 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5" })] }) }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/inbox-detail.js
function InboxDetail({ entry, idPrefix = "nocobase-inbox", ...props }) {
  const frame = useInboxFrameText();
  const rendererOf = useRendererOf();
  if (!entry)
    return (0, import_jsx_runtime9.jsx)("div", { className: "flex h-full items-center justify-center p-6", children: (0, import_jsx_runtime9.jsx)(Empty, { className: "min-h-48", children: (0, import_jsx_runtime9.jsxs)(EmptyHeader, { children: [(0, import_jsx_runtime9.jsx)(EmptyMedia, { variant: "icon", children: (0, import_jsx_runtime9.jsx)(Inbox, {}) }), (0, import_jsx_runtime9.jsx)(EmptyTitle, { children: frame.t("inbox.nothingSelected", {
      defaultValue: "Select an item to view it"
    }) })] }) }) });
  const renderer = rendererOf(entry);
  return (0, import_jsx_runtime9.jsx)(ContributorScope, { namespace: renderer.namespace, resources: renderer.resources, children: (0, import_jsx_runtime9.jsx)(EntryDetail, { ...props, entry, renderer, frame, idPrefix }) }, `${entry.item.id}:${rendererKey(renderer)}`);
}
var noModel = () => null;
var noAction = () => ({ state: "none" });
function EntryDetail({ entry, renderer, frame, busy, onBack, onAction, onOpen, toolbar, idPrefix }) {
  var _a, _b;
  const { t } = frame;
  const { item, notice } = entry;
  const wording = renderer.useWording();
  const useModel = renderer.useModel ?? noModel;
  const model = useModel(entry);
  const useCanAct = renderer.useCanAct ?? noAction;
  const canAct = useCanAct(entry, model);
  const settled = isSettled(entry);
  const { title, sentence } = wording.text(entry, model);
  const link = entryLink(entry) ?? entryUrl(entry);
  const context = ((_a = renderer.context) == null ? void 0 : _a.call(renderer, entry, model)) ?? {};
  const { Actions, Body } = renderer;
  const parts = {
    entry,
    model,
    title,
    onOpen: link ? () => onOpen(entry) : void 0,
    onDecided: () => {
      if (!item.readAt)
        onAction(entry, "read");
    }
  };
  const titleId = `${idPrefix}-detail-title`;
  const outcome = (notice == null ? void 0 : notice.outcome) ? ((_b = wording.outcome) == null ? void 0 : _b.call(wording, notice.outcome)) ?? t(`inbox.outcomes.${notice.outcome}`, { defaultValue: notice.outcome }) : null;
  return (0, import_jsx_runtime9.jsxs)("article", { className: "flex min-h-full flex-col", "aria-labelledby": titleId, "data-testid": `${idPrefix}-detail`, children: [(0, import_jsx_runtime9.jsx)(InboxDetailHeader, { titleId, icon: (0, import_jsx_runtime9.jsx)(InboxTypeIcon, { entry, renderer }), kind: wording.label(entry, "detail"), status: settled ? [t("inbox.resolved", { defaultValue: "Handled" }), outcome].filter(Boolean).join(" · ") : void 0, tools: (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [toolbar == null ? void 0 : toolbar({ entry, title, context }), inboxActionsFor(entry).map((action) => {
    const Icon = INBOX_ACTION_ICON[action];
    return (0, import_jsx_runtime9.jsx)(IconAction, { label: actionLabel(t, action), disabled: busy, onClick: () => onAction(entry, action), children: (0, import_jsx_runtime9.jsx)(Icon, {}) }, action);
  })] }), title, href: link, openLabel: wording.open ?? t("inbox.open", { defaultValue: "Open" }), onOpen: () => onOpen(entry), sentence, actions: canAct.state === "loading" ? (0, import_jsx_runtime9.jsxs)("div", { role: "status", "aria-label": t("inbox.loading", { defaultValue: "Loading" }), className: "flex gap-2", children: [(0, import_jsx_runtime9.jsx)(Skeleton, { className: "h-8 w-20" }), (0, import_jsx_runtime9.jsx)(Skeleton, { className: "h-8 w-20" })] }) : canAct.state === "no" ? (0, import_jsx_runtime9.jsx)("p", { className: "text-sm text-muted-foreground", children: canAct.reason }) : canAct.state === "yes" && Actions ? (0, import_jsx_runtime9.jsx)(Actions, { ...parts }) : null, onBack, backLabel: t("inbox.back", { defaultValue: "Back to the list" }) }), (0, import_jsx_runtime9.jsx)("div", { className: "flex flex-1 flex-col gap-6 p-5 md:px-6", children: Body ? (0, import_jsx_runtime9.jsx)(Body, { ...parts }) : null })] });
}
function InboxDetailHeader({ titleId, icon, kind, status, tools, title, href, openLabel, onOpen, sentence, meta, actions, onBack, backLabel }) {
  return (0, import_jsx_runtime9.jsxs)("header", { className: "sticky top-0 z-10 flex flex-col gap-3 border-b bg-background/95 p-5 backdrop-blur-md md:px-6", children: [(0, import_jsx_runtime9.jsxs)("div", { className: "flex min-h-7 items-center gap-2", children: [(0, import_jsx_runtime9.jsx)(Button2, { variant: "ghost", size: "icon-sm", className: "-ml-1.5 lg:hidden", "aria-label": backLabel, onClick: onBack, children: (0, import_jsx_runtime9.jsx)(ArrowLeft, {}) }), icon, (0, import_jsx_runtime9.jsx)("span", { className: "min-w-0 truncate text-sm text-muted-foreground", children: kind }), status ? (0, import_jsx_runtime9.jsx)("span", { className: "shrink-0 text-xs text-muted-foreground", children: status }) : null, tools ? (0, import_jsx_runtime9.jsx)("div", { className: "ml-auto flex items-center gap-0.5", children: tools }) : null] }), (0, import_jsx_runtime9.jsxs)("div", { className: "flex flex-col gap-1", children: [(0, import_jsx_runtime9.jsx)("h2", { id: titleId, className: "font-heading text-lg font-semibold tracking-tight wrap-anywhere", children: href ? (0, import_jsx_runtime9.jsxs)(Link, { to: href, title: openLabel, "data-slot": "inbox-detail-link", className: "rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50", onClick: (event) => {
    if (!onOpen || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    onOpen();
  }, children: [title, (0, import_jsx_runtime9.jsx)(ArrowUpRight, { "aria-hidden": "true", className: "ml-1 inline size-4 align-baseline text-muted-foreground" })] }) : title }), sentence ? (0, import_jsx_runtime9.jsx)("p", { className: "text-sm text-muted-foreground wrap-anywhere", children: sentence }) : null, meta ? (0, import_jsx_runtime9.jsx)("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground", children: meta }) : null] }), actions ? (0, import_jsx_runtime9.jsx)("div", { className: "flex flex-wrap items-center gap-2", children: actions }) : null] });
}
function IconAction({ label, disabled, onClick, children }) {
  return (0, import_jsx_runtime9.jsxs)(Tooltip, { children: [(0, import_jsx_runtime9.jsx)(TooltipTrigger, { render: (0, import_jsx_runtime9.jsx)(Button2, { variant: "ghost", size: "icon-sm", "aria-label": label, disabled, onClick }), children }), (0, import_jsx_runtime9.jsx)(TooltipContent, { side: "bottom", children: label })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/inbox-list.js
var import_jsx_runtime14 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/ui/alert.js
var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1);
var alertVariantsBase = cva("group/alert relative grid w-full gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4", {
  variants: {
    variant: {
      default: "bg-card text-card-foreground",
      destructive: "bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 *:[svg]:text-current"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function alertVariants(props) {
  return alertVariantsBase(props);
}
function Alert({ className, variant, ...props }) {
  return (0, import_jsx_runtime10.jsx)("div", { "data-slot": "alert", role: "alert", className: cn(alertVariants({ variant }), className), ...props });
}
function AlertTitle({ className, ...props }) {
  return (0, import_jsx_runtime10.jsx)("div", { "data-slot": "alert-title", className: cn("font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground", className), ...props });
}
function AlertDescription({ className, ...props }) {
  return (0, import_jsx_runtime10.jsx)("div", { "data-slot": "alert-description", className: cn("text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4", className), ...props });
}
function AlertAction({ className, ...props }) {
  return (0, import_jsx_runtime10.jsx)("div", { "data-slot": "alert-action", className: cn("absolute top-2 right-2", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/ui/kbd.js
var import_jsx_runtime11 = __toESM(require_jsx_runtime(), 1);
function Kbd({ className, ...props }) {
  return (0, import_jsx_runtime11.jsx)("kbd", { "data-slot": "kbd", className: cn("pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted px-1 font-sans text-xs font-medium text-muted-foreground select-none in-data-[slot=tooltip-content]:bg-background/20 in-data-[slot=tooltip-content]:text-background dark:in-data-[slot=tooltip-content]:bg-background/10 [&_svg:not([class*='size-'])]:size-3", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/ui/select.js
var import_jsx_runtime12 = __toESM(require_jsx_runtime(), 1);
var Select = index_parts_exports2.Root;
function SelectValue({ className, ...props }) {
  return (0, import_jsx_runtime12.jsx)(index_parts_exports2.Value, { "data-slot": "select-value", className: cn("flex flex-1 text-left", className), ...props });
}
function SelectTrigger({ className, size = "default", children, ...props }) {
  return (0, import_jsx_runtime12.jsxs)(index_parts_exports2.Trigger, { "data-slot": "select-trigger", "data-size": size, className: cn("flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: [children, (0, import_jsx_runtime12.jsx)(index_parts_exports2.Icon, { render: (0, import_jsx_runtime12.jsx)(ChevronDown, { className: "pointer-events-none size-4 text-muted-foreground" }) })] });
}
function SelectContent({ className, children, side = "bottom", sideOffset = 4, align = "center", alignOffset = 0, alignItemWithTrigger = true, ...props }) {
  return (0, import_jsx_runtime12.jsx)(index_parts_exports2.Portal, { children: (0, import_jsx_runtime12.jsx)(index_parts_exports2.Positioner, { side, sideOffset, align, alignOffset, alignItemWithTrigger, className: "isolate z-50", children: (0, import_jsx_runtime12.jsxs)(index_parts_exports2.Popup, { "data-slot": "select-content", "data-align-trigger": alignItemWithTrigger, className: cn("relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props, children: [(0, import_jsx_runtime12.jsx)(SelectScrollUpButton, {}), (0, import_jsx_runtime12.jsx)(index_parts_exports2.List, { children }), (0, import_jsx_runtime12.jsx)(SelectScrollDownButton, {})] }) }) });
}
function SelectItem({ className, children, ...props }) {
  return (0, import_jsx_runtime12.jsxs)(index_parts_exports2.Item, { "data-slot": "select-item", className: cn("relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", className), ...props, children: [(0, import_jsx_runtime12.jsx)(index_parts_exports2.ItemText, { className: "flex flex-1 shrink-0 gap-2 whitespace-nowrap", children }), (0, import_jsx_runtime12.jsx)(index_parts_exports2.ItemIndicator, { render: (0, import_jsx_runtime12.jsx)("span", { className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center" }), children: (0, import_jsx_runtime12.jsx)(Check, { className: "pointer-events-none" }) })] });
}
function SelectScrollUpButton({ className, ...props }) {
  return (0, import_jsx_runtime12.jsx)(index_parts_exports2.ScrollUpArrow, { "data-slot": "select-scroll-up-button", className: cn("top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: (0, import_jsx_runtime12.jsx)(ChevronUp, {}) });
}
function SelectScrollDownButton({ className, ...props }) {
  return (0, import_jsx_runtime12.jsx)(index_parts_exports2.ScrollDownArrow, { "data-slot": "select-scroll-down-button", className: cn("bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: (0, import_jsx_runtime12.jsx)(ChevronDown, {}) });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/ui/spinner.js
var import_jsx_runtime13 = __toESM(require_jsx_runtime(), 1);
function Spinner(inputProps) {
  const { t } = useTranslation(IN_APP_NOTIFICATION_CLIENT_NAMESPACE);
  const { className, ...props } = inputProps;
  return (0, import_jsx_runtime13.jsx)(LoaderCircle, { "data-slot": "spinner", role: "status", "aria-label": t("common.loading", { defaultValue: "Loading" }), className: cn("size-4 animate-spin", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/inbox-list.js
function InboxList({ filter, waiting, groups, loaded, query, selectedId, fresh, busy, onFilter, onSelect, onOpen, onAction, feeds, feedCount = 0, collections = {}, footer, idPrefix = "nocobase-inbox" }) {
  var _a, _b, _c;
  const { t } = useInboxFrameText();
  const categories = categoriesOfRegistry(useInboxRegistry());
  const { view, kind } = filter;
  const shown = shownGroups(filter, groups, categories);
  const selectedCollection = categories.find((category) => category.type === "collection" && category.id === kind);
  const shownCollections = kind === "all" ? categoriesOf(view, categories).filter((category) => {
    var _a2;
    return category.type === "collection" && (((_a2 = collections[category.id]) == null ? void 0 : _a2.count) ?? 0) > 0;
  }) : [];
  const firstEntries = (_a = shown[0]) == null ? void 0 : _a.category.id;
  const showFeeds = (kind === "all" || kind === firstEntries) && feedCount > 0;
  const empty = loaded && !showFeeds && shownCollections.length === 0 && shown.every(({ entries }) => entries.length === 0);
  const showKindFilter = categories.some((category) => category.type === "collection");
  const kinds = kindsOf(view, categories).map((value) => {
    var _a2;
    return {
      value,
      label: value === "all" ? t("inbox.kinds.all", { defaultValue: "All types" }) : ((_a2 = categories.find((category) => category.id === value)) == null ? void 0 : _a2.label(t)) ?? value
    };
  });
  const shownIds = new Set(shown.map(({ category }) => category.id));
  const after = (id) => shownCollections.filter((category) => {
    const target = category.type === "collection" ? category.after : void 0;
    return id === null ? target === void 0 || !shownIds.has(target) : target === id;
  }).map((category) => {
    var _a2;
    return (0, import_jsx_runtime14.jsx)(CollectionSlot, { children: (_a2 = collections[category.id]) == null ? void 0 : _a2.group }, category.id);
  });
  let content;
  if (selectedCollection)
    content = (_b = collections[selectedCollection.id]) == null ? void 0 : _b.list;
  else if (query.isError && !loaded)
    content = (0, import_jsx_runtime14.jsx)("div", { className: "px-1", children: (0, import_jsx_runtime14.jsxs)(Alert, { variant: "destructive", children: [(0, import_jsx_runtime14.jsx)(CircleAlert, {}), (0, import_jsx_runtime14.jsx)(AlertTitle, { children: t("inbox.loadFailed", {
      defaultValue: "Unable to load the inbox"
    }) }), (0, import_jsx_runtime14.jsx)(AlertDescription, { children: t("inbox.loadFailedDescription", {
      defaultValue: "Check your connection and try again."
    }) }), (0, import_jsx_runtime14.jsx)(AlertAction, { children: (0, import_jsx_runtime14.jsx)(Button2, { variant: "outline", size: "sm", onClick: () => void query.refetch(), children: t("inbox.retry", { defaultValue: "Retry" }) }) })] }) });
  else if (!loaded)
    content = (0, import_jsx_runtime14.jsx)("div", { role: "status", "aria-label": t("inbox.loading", { defaultValue: "Loading" }), className: "space-y-2 px-1", children: Array.from({ length: 5 }, (_, index) => (0, import_jsx_runtime14.jsx)(Skeleton, { className: "h-16 w-full rounded-lg" }, index)) });
  else if (empty)
    content = kind === "all" ? (0, import_jsx_runtime14.jsx)(ListEmpty, { title: view === "todo" ? t("inbox.empty.todo", {
      defaultValue: "Nothing waiting for you"
    }) : view === "unread" ? t("inbox.empty.unread", { defaultValue: "All caught up" }) : t("inbox.emptyAll", { defaultValue: "Nothing here" }), description: t("inbox.emptyDescription", {
      defaultValue: "Notifications and requests sent to you show up here."
    }) }) : (0, import_jsx_runtime14.jsx)(ListEmpty, { title: ((_c = shown[0]) == null ? void 0 : _c.category.empty(t)) ?? "", description: t("inbox.noMatchDescription", {
      defaultValue: "Clear the filter to see every type."
    }), action: (0, import_jsx_runtime14.jsx)(Button2, { variant: "outline", size: "sm", onClick: () => onFilter({ view, kind: "all" }), children: t("inbox.clearFilter", { defaultValue: "Clear filter" }) }) });
  else
    content = (0, import_jsx_runtime14.jsxs)("div", { className: "space-y-5", children: [showFeeds ? feeds : null, shown.map(({ category, entries }) => {
      const heading = `${idPrefix}-group-${category.id}`;
      const count = category.waits ? (waiting == null ? void 0 : waiting[category.id]) ?? entries.filter((entry) => {
        var _a2;
        return ((_a2 = entry.notice) == null ? void 0 : _a2.resolvedAt) == null;
      }).length : entries.length;
      return (0, import_jsx_runtime14.jsxs)(CollectionSlot, { children: [entries.length === 0 && kind === "all" ? null : (0, import_jsx_runtime14.jsxs)("section", { "aria-labelledby": heading, className: "space-y-1", children: [(0, import_jsx_runtime14.jsxs)("h2", { id: heading, className: "flex items-center gap-2 text-xs font-medium tracking-wider text-muted-foreground uppercase", children: [category.title(t), count > 0 ? (0, import_jsx_runtime14.jsx)("span", { className: "tabular-nums", children: count }) : null] }), (0, import_jsx_runtime14.jsx)("ul", { "aria-label": category.title(t), className: "space-y-0.5", children: entries.map((entry) => (0, import_jsx_runtime14.jsx)("li", { children: (0, import_jsx_runtime14.jsx)(InboxItemCard, { entry, selected: entry.item.id === selectedId, busy, fresh: fresh == null ? void 0 : fresh.has(entry.item.id), onSelect, onOpen, onAction }) }, entry.item.id)) })] }), after(category.id)] }, category.id);
    }), after(null), query.hasNextPage ? (0, import_jsx_runtime14.jsx)("div", { className: "flex justify-center pt-1", children: (0, import_jsx_runtime14.jsxs)(Button2, { variant: "ghost", size: "sm", disabled: query.isFetchingNextPage, onClick: () => void query.fetchNextPage(), children: [query.isFetchingNextPage ? (0, import_jsx_runtime14.jsx)(Spinner, { "data-icon": "inline-start" }) : null, t("inbox.loadMore", { defaultValue: "Load more" })] }) }) : null] });
  return (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [showKindFilter || footer ? (0, import_jsx_runtime14.jsxs)("div", { className: "flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5", children: [showKindFilter ? (0, import_jsx_runtime14.jsxs)(Select, { items: kinds, value: kind, onValueChange: (next) => {
    if (next)
      onFilter({ view, kind: next });
  }, children: [(0, import_jsx_runtime14.jsx)(SelectTrigger, { size: "sm", className: "w-40", "aria-label": t("inbox.kinds.label", { defaultValue: "Type" }), children: (0, import_jsx_runtime14.jsx)(SelectValue, {}) }), (0, import_jsx_runtime14.jsx)(SelectContent, { className: "w-auto max-w-[min(var(--container-sm),var(--available-width))] min-w-(--anchor-width) [&_[data-slot=select-item]>:first-child]:whitespace-normal", children: kinds.map((item) => (0, import_jsx_runtime14.jsx)(SelectItem, { value: item.value, children: item.label }, item.value)) })] }) : null, footer] }) : null, (0, import_jsx_runtime14.jsx)("div", { className: "min-h-0 flex-1 overflow-y-auto px-3 py-3", children: content }), (0, import_jsx_runtime14.jsxs)("p", { className: "hidden shrink-0 items-center gap-3 border-t px-4 py-2 text-xs text-muted-foreground lg:flex", children: [(0, import_jsx_runtime14.jsxs)("span", { className: "inline-flex items-center gap-1", children: [(0, import_jsx_runtime14.jsx)(Kbd, { children: "J" }), (0, import_jsx_runtime14.jsx)(Kbd, { children: "K" }), t("inbox.keyMove", { defaultValue: "Move" })] }), (0, import_jsx_runtime14.jsxs)("span", { className: "inline-flex items-center gap-1", children: [(0, import_jsx_runtime14.jsx)(Kbd, { children: "Enter" }), t("inbox.keyOpen", { defaultValue: "Open" })] })] })] });
}
function ListEmpty({ title, description, action }) {
  return (0, import_jsx_runtime14.jsxs)(Empty, { className: "min-h-48", children: [(0, import_jsx_runtime14.jsxs)(EmptyHeader, { children: [(0, import_jsx_runtime14.jsx)(EmptyMedia, { variant: "icon", children: (0, import_jsx_runtime14.jsx)(Inbox, {}) }), (0, import_jsx_runtime14.jsx)(EmptyTitle, { children: title }), (0, import_jsx_runtime14.jsx)(EmptyDescription, { children: description })] }), action ? (0, import_jsx_runtime14.jsx)(EmptyContent, { children: action }) : null] });
}
function CollectionSlot({ children }) {
  return (0, import_jsx_runtime14.jsx)(import_jsx_runtime14.Fragment, { children });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/inbox-rail.js
var import_jsx_runtime15 = __toESM(require_jsx_runtime(), 1);
function InboxRail({ filter, unread, pending, categories, onFilter, idPrefix = "nocobase-inbox" }) {
  const { t } = useInboxFrameText();
  const views = [
    {
      view: "all",
      label: t("inbox.views.all", { defaultValue: "All" }),
      icon: (0, import_jsx_runtime15.jsx)(Inbox, { "aria-hidden": "true" }),
      count: 0
    },
    {
      view: "unread",
      label: t("inbox.views.unread", { defaultValue: "Unread" }),
      icon: (0, import_jsx_runtime15.jsx)(Mail, { "aria-hidden": "true" }),
      count: unread,
      countLabel: t("inbox.unreadCount", {
        count: unread,
        defaultValue: "{{count}} unread"
      })
    },
    {
      view: "todo",
      label: t("inbox.views.todo", { defaultValue: "Pending" }),
      icon: (0, import_jsx_runtime15.jsx)(ListTodo, { "aria-hidden": "true" }),
      count: pending,
      countLabel: t("inbox.pendingDecisions", {
        count: pending,
        defaultValue: "{{count}} waiting"
      }),
      attention: true
    }
  ];
  const heading = `${idPrefix}-categories`;
  return (0, import_jsx_runtime15.jsxs)("nav", { "aria-label": t("inbox.filters", { defaultValue: "Inbox filters" }), className: "flex shrink-0 gap-1 overflow-x-auto border-b px-3 py-2 lg:h-full lg:w-52 lg:flex-col lg:gap-0.5 lg:overflow-x-visible lg:overflow-y-auto lg:border-r lg:border-b-0 lg:px-2 lg:py-3", "data-testid": `${idPrefix}-rail`, children: [views.map((item) => (0, import_jsx_runtime15.jsx)(RailButton, { active: filter.view === item.view && !filter.category, onClick: () => onFilter({ view: item.view, kind: filter.kind, category: null }), icon: item.icon, label: item.label, count: item.count, countLabel: item.countLabel, attention: item.attention }, item.view)), categories.length ? (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [(0, import_jsx_runtime15.jsx)("h2", { id: heading, className: "hidden px-2 pt-4 pb-1 text-xs font-medium text-muted-foreground lg:block", children: t("inbox.categories", { defaultValue: "Categories" }) }), (0, import_jsx_runtime15.jsx)("span", { "aria-hidden": "true", className: "mx-1 w-px shrink-0 self-stretch bg-border lg:hidden" }), categories.map((category) => (0, import_jsx_runtime15.jsx)(RailButton, { active: filter.category === category.key, onClick: () => onFilter({
    view: "all",
    kind: filter.kind,
    category: category.key
  }), icon: (0, import_jsx_runtime15.jsx)(Tag, { "aria-hidden": "true", className: "lg:hidden" }), label: category.label, count: category.unread, countLabel: t("inbox.unreadCount", {
    count: category.unread,
    defaultValue: "{{count}} unread"
  }) }, category.key))] }) : null] });
}
function RailButton({ active, onClick, icon, label, count, countLabel, attention }) {
  return (0, import_jsx_runtime15.jsxs)("button", { type: "button", "aria-current": active ? "true" : void 0, onClick, className: cn("inline-flex h-8 shrink-0 items-center gap-2 rounded-md px-2.5 text-sm whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:w-full [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground", active ? "bg-accent font-medium text-accent-foreground" : "text-foreground hover:bg-muted"), children: [icon, (0, import_jsx_runtime15.jsx)("span", { className: "min-w-0 truncate", children: label }), count > 0 ? (0, import_jsx_runtime15.jsx)("span", { "aria-label": countLabel, className: cn("ml-auto rounded-full px-1.5 text-xs tabular-nums", attention ? "bg-amber-500/15 font-medium text-amber-700 dark:text-amber-300" : "text-muted-foreground"), children: count }) : null] });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/inbox-page.js
var import_jsx_runtime17 = __toESM(require_jsx_runtime(), 1);
var import_react6 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/components/page-header.js
var import_jsx_runtime16 = __toESM(require_jsx_runtime(), 1);
function PageHeader({ actions, description, eyebrow, title }) {
  return (0, import_jsx_runtime16.jsxs)("header", { className: "flex flex-wrap items-start justify-between gap-3 sm:flex-nowrap sm:items-end sm:gap-4", children: [(0, import_jsx_runtime16.jsxs)("div", { className: "min-w-48 flex-1 sm:min-w-0 sm:flex-initial", children: [eyebrow ? (0, import_jsx_runtime16.jsx)("div", { className: "mb-1 hidden items-center gap-2 text-xs font-medium text-muted-foreground sm:flex", children: eyebrow }) : null, (0, import_jsx_runtime16.jsx)("h1", { className: "font-heading text-2xl font-semibold tracking-[-0.035em] break-words", children: title }), description ? (0, import_jsx_runtime16.jsx)("p", { className: "mt-1 line-clamp-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:mt-2 sm:line-clamp-none", children: description }) : null] }), actions ? (0, import_jsx_runtime16.jsx)("div", { className: "flex max-w-full flex-wrap items-center gap-2 sm:shrink-0 sm:flex-nowrap", children: actions }) : null] });
}

// node_modules/.pnpm/@nocobase+app-plugin-notification-in-app@2.0.0-beta.11_38837f7365a0194ade8de303da6b6d77/node_modules/@nocobase/app-plugin-notification-in-app/dist/client/inbox-page/inbox-page.js
function isEditableTarget(target) {
  return target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
}
function useDefaultNotify() {
  const toaster = useToaster();
  const { t } = useTranslation();
  return (0, import_react6.useMemo)(() => ({
    success: (title) => void toaster.show({ type: "success", title }),
    error: (error) => void toaster.show({
      type: "error",
      title: error instanceof ApiClientError && error.status === 403 ? t("inbox.forbidden", {
        defaultValue: "You are not allowed to do this."
      }) : t("inbox.requestFailed", {
        defaultValue: "The request failed. Try again."
      })
    })
  }), [toaster, t]);
}
function InboxPage({ registry, source, ...props }) {
  const provided = useProvidedInboxRegistry();
  const renderers = useInboxRenderers();
  const registered = useInboxSource();
  const effective = (0, import_react6.useMemo)(() => registry ?? provided ?? { ...defaultInboxRegistry, renderers: [...renderers] }, [registry, provided, renderers]);
  return (0, import_jsx_runtime17.jsx)(NamespaceScope, { ns: IN_APP_NOTIFICATION_CLIENT_NAMESPACE, children: (0, import_jsx_runtime17.jsx)(InboxRegistryProvider, { registry: effective, children: (0, import_jsx_runtime17.jsx)(InboxPageContent, { ...props, source: source ?? registered }) }) });
}
function InboxPageContent({ source, title, description, detailToolbar, listFooter, onPendingChange, notify: givenNotify, pageSize, idPrefix = "nocobase-inbox" }) {
  const { t } = useTranslation();
  const defaultNotify = useDefaultNotify();
  const notify = givenNotify ?? defaultNotify;
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const registry = useInboxRegistry();
  const categories = categoriesOfRegistry(registry);
  const collections = collectionCategories(categories);
  const [params, setParams] = useSearchParams();
  const filter = readInboxFilter(params, categories);
  const { view, kind } = filter;
  const collection = activeCollection(filter, params, categories);
  const collectionId = collection ? params.get(collection.param) : null;
  const selectedParam = collection ? null : params.get("item");
  const feeds = useFeedItems(registry);
  const shownFeed = collection ? void 0 : feeds.find(({ feed }) => params.get(feed.param));
  const feedSelection = shownFeed ? { feed: shownFeed.feed, id: params.get(shownFeed.feed.param) ?? "" } : null;
  const feedCount = feeds.reduce((sum, { items: items2 }) => sum + items2.length, 0);
  useInboxRefresh(source.refreshTopics);
  const pages = useInboxItems(pageSize, {
    ...filter.category ? { category: filter.category } : {},
    unreadOnly: view === "unread"
  });
  const inboxCategories = useInboxCategories();
  const items = (0, import_react6.useMemo)(() => {
    var _a;
    return ((_a = pages.data) == null ? void 0 : _a.pages.flatMap((page) => page.data)) ?? [];
  }, [pages.data]);
  const ids = (0, import_react6.useMemo)(() => [...new Set(items.map((item) => item.notificationId))], [items]);
  const notices = useInboxNotices(source, ids);
  const waiting = useInboxWaiting(source);
  const unreadTotal = useInboxUnreadCount();
  const pending = useInboxPending(source);
  const actions = useInboxActions();
  const entries = (0, import_react6.useMemo)(() => mergeWaiting(waiting.data ?? [], entriesOf(items, notices.data ?? [])), [waiting.data, items, notices.data]);
  const groups = groupEntries(entries, categories);
  const unread = unreadTotal.data ?? Object.values(unreadByCategory(groups)).reduce((sum, count) => sum + count, 0);
  const waitingCounts = waitingByCategory(groups, categories, pending.data);
  const pendingTotal = Object.values(waitingCounts).reduce((sum, count) => sum + count, 0) + feedCount;
  const visible = shownEntries(filter, groups, categories);
  function replaceParams(next) {
    setParams(next, { replace: true });
  }
  function setParam(name, value) {
    const next = new URLSearchParams(params);
    if (value)
      next.set(name, value);
    else
      next.delete(name);
    replaceParams(next);
  }
  function withoutSelection() {
    const next = new URLSearchParams(params);
    next.delete("item");
    for (const { feed } of feeds)
      next.delete(feed.param);
    for (const category of collections)
      next.delete(category.param);
    return next;
  }
  const collectionStates = {};
  for (const category of collections)
    collectionStates[category.id] = category.useCollection({
      filter,
      entries,
      selectedId: params.get(category.param),
      onSelect: (id) => {
        const next = withoutSelection();
        next.set(category.param, id);
        replaceParams(next);
      },
      params,
      onParams: replaceParams
    });
  const listCollections = {};
  for (const [id, state] of Object.entries(collectionStates))
    listCollections[id] = {
      group: state.group,
      count: state.count,
      list: state.list
    };
  const failedDetails = [notices, waiting, pending].filter((query) => query.isError);
  const loaded = pages.data !== void 0 && (waiting.data !== void 0 || waiting.isError) && (ids.length === 0 || notices.data !== void 0 || notices.isError) && (kind !== "all" || Object.values(collectionStates).every((state) => state.loaded));
  const [kept, setKept] = (0, import_react6.useState)(null);
  const selected = visible.find((entry) => entry.item.id === selectedParam) ?? (selectedParam && (kept == null ? void 0 : kept.item.id) === selectedParam ? kept : null) ?? visible[0] ?? null;
  if (((selected == null ? void 0 : selected.item.id) ?? null) !== ((kept == null ? void 0 : kept.item.id) ?? null))
    setKept(selected);
  const onPendingChangeRef = (0, import_react6.useRef)(onPendingChange);
  (0, import_react6.useEffect)(() => {
    onPendingChangeRef.current = onPendingChange;
  });
  (0, import_react6.useEffect)(() => {
    var _a;
    if (loaded)
      (_a = onPendingChangeRef.current) == null ? void 0 : _a.call(onPendingChangeRef, pendingTotal);
  }, [loaded, pendingTotal]);
  const [initialIds, setInitialIds] = (0, import_react6.useState)(null);
  if (initialIds === null && loaded)
    setInitialIds(new Set(entries.map((entry) => entry.item.id)));
  const fresh = (0, import_react6.useMemo)(() => freshIds(entries, initialIds), [entries, initialIds]);
  const waitingKey = inboxSourceKeys(source).waiting();
  function act(entry, action) {
    queryClient.setQueryData(waitingKey, (data) => action === "delete" ? data == null ? void 0 : data.filter((candidate) => candidate.item.id !== entry.item.id) : data == null ? void 0 : data.map((candidate) => candidate.item.id === entry.item.id ? {
      ...candidate,
      item: {
        ...candidate.item,
        readAt: action === "read" ? (/* @__PURE__ */ new Date()).toISOString() : void 0
      }
    } : candidate));
    actions.mark(entry.item.id, action).then(() => {
      if (action === "delete")
        notify.success(t("inbox.deleted", { defaultValue: "Deleted." }));
    }, (error) => notify.error(error));
  }
  const everything = view !== "todo" && kind === "all" && !filter.category;
  const unreadShown = everything ? unreadTotal.data ?? 0 : visible.filter((entry) => !entry.item.readAt).length;
  const readAll = useMutation({
    mutationFn: async () => {
      if (everything) {
        await actions.readAll();
        return;
      }
      const targets = visible.filter((entry) => !entry.item.readAt);
      await Promise.all(targets.map((entry) => actions.mark(entry.item.id, "read")));
    },
    onSuccess: () => notify.success(t("inbox.allRead", { defaultValue: "All marked as read." })),
    onError: (error) => notify.error(error)
  });
  function select(entry) {
    const next = withoutSelection();
    next.set("item", entry.item.id);
    replaceParams(next);
    if (!entry.item.readAt)
      act(entry, "read");
  }
  function open(entry) {
    if (!entry.item.readAt)
      act(entry, "read");
    const link = entryLink(entry);
    if (link)
      void navigate(link);
    else {
      const url = entryUrl(entry);
      if (url)
        window.open(url, "_blank", "noopener,noreferrer");
    }
  }
  function run(entry, action) {
    if (action === "delete") {
      const next = stepSelection(visible.map((candidate) => candidate.item.id), entry.item.id, 1);
      setParam("item", next && next !== entry.item.id ? next : null);
    }
    act(entry, action);
  }
  const keysRef = (0, import_react6.useRef)(null);
  (0, import_react6.useEffect)(() => {
    keysRef.current = { visible, selected, select, open };
  });
  (0, import_react6.useEffect)(() => {
    function onKeyDown(event) {
      var _a, _b, _c;
      if (event.metaKey || event.ctrlKey || event.altKey)
        return;
      if (isEditableTarget(event.target))
        return;
      if (document.querySelector('[role="dialog"], [role="alertdialog"]'))
        return;
      const current = keysRef.current;
      if (!current)
        return;
      const key = event.key.toLowerCase();
      if (key === "j" || key === "k") {
        const id = stepSelection(current.visible.map((entry2) => entry2.item.id), ((_a = current.selected) == null ? void 0 : _a.item.id) ?? null, key === "j" ? 1 : -1);
        const entry = current.visible.find((candidate) => candidate.item.id === id);
        if (!entry)
          return;
        event.preventDefault();
        current.select(entry);
        (_c = (_b = document.querySelector(`[data-inbox-item="${CSS.escape(entry.item.id)}"] button`)) == null ? void 0 : _b.scrollIntoView) == null ? void 0 : _c.call(_b, { block: "nearest" });
      } else if (event.key === "Enter" && current.selected && (event.target === document.body || event.target === document.documentElement)) {
        event.preventDefault();
        current.open(current.selected);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const showsDetail = Boolean(selectedParam || collectionId || feedSelection);
  return (0, import_jsx_runtime17.jsxs)("div", { className: "flex h-full min-h-0 flex-col", children: [(0, import_jsx_runtime17.jsxs)("div", { className: "shrink-0 border-b px-6 py-5 md:px-8", children: [(0, import_jsx_runtime17.jsx)(PageHeader, { title: title ?? t("inbox.title", { defaultValue: "Inbox" }), description: description ?? t("inbox.description", {
    defaultValue: "Notifications and requests sent to you."
  }), actions: (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [(pages.isFetching || notices.isFetching || waiting.isFetching) && pages.data ? (0, import_jsx_runtime17.jsx)(Spinner, { className: "size-4 text-muted-foreground", "aria-label": t("inbox.loading", { defaultValue: "Loading" }) }) : null, (0, import_jsx_runtime17.jsxs)(Button2, { variant: "outline", disabled: readAll.isPending || unreadShown === 0, onClick: () => readAll.mutate(), children: [readAll.isPending ? (0, import_jsx_runtime17.jsx)(Spinner, { "data-icon": "inline-start" }) : (0, import_jsx_runtime17.jsx)(CheckCheck, { "data-icon": "inline-start" }), t("inbox.readAll", { defaultValue: "Mark all as read" })] })] }) }), failedDetails.length > 0 && (0, import_jsx_runtime17.jsxs)("div", { role: "status", className: "mt-2 flex items-center gap-2 text-sm text-muted-foreground", children: [t("inbox.detailsUnavailable", {
    defaultValue: "Some inbox details could not be loaded."
  }), (0, import_jsx_runtime17.jsx)(Button2, { variant: "outline", size: "sm", disabled: failedDetails.some((query) => query.isFetching), onClick: () => {
    for (const query of failedDetails)
      void query.refetch();
  }, children: t("inbox.retry", { defaultValue: "Retry" }) })] })] }), (0, import_jsx_runtime17.jsxs)("div", { className: "flex min-h-0 flex-1 max-lg:flex-col", children: [(0, import_jsx_runtime17.jsx)("div", { className: cn("lg:shrink-0", showsDetail ? "max-lg:hidden" : void 0), children: (0, import_jsx_runtime17.jsx)(InboxRail, { filter, unread, pending: pendingTotal, categories: inboxCategories, onFilter: (value) => replaceParams(inboxFilterParams(withoutSelection(), value, categories)), idPrefix }) }), (0, import_jsx_runtime17.jsx)("div", { className: cn("flex min-h-0 w-full flex-1 flex-col border-r bg-sidebar/60 lg:w-[24rem] lg:flex-none lg:shrink-0", showsDetail ? "max-lg:hidden" : void 0), children: (0, import_jsx_runtime17.jsx)(InboxList, { filter, waiting: waitingCounts, feedCount, feeds: feeds.map(({ feed, items: feedItems }) => feedItems.length === 0 ? null : (0, import_jsx_runtime17.jsx)(ContributorScope, { namespace: feed.namespace, resources: feed.resources, children: (0, import_jsx_runtime17.jsx)(feed.List, { items: feedItems, selectedId: (feedSelection == null ? void 0 : feedSelection.feed) === feed ? feedSelection.id : null, onSelect: (id) => {
    const next = withoutSelection();
    next.set(feed.param, id);
    replaceParams(next);
  } }) }, feed.id)), groups, loaded: loaded || items.length > 0, query: {
    isError: pages.isError,
    error: pages.error,
    isFetchingNextPage: pages.isFetchingNextPage,
    refetch: pages.refetch,
    fetchNextPage: pages.fetchNextPage,
    hasNextPage: pages.hasNextPage
  }, selectedId: feedSelection || collectionId ? null : (selected == null ? void 0 : selected.item.id) ?? null, fresh, busy: actions.pending, onFilter: (value) => replaceParams(inboxFilterParams(params, value, categories)), collections: listCollections, footer: listFooter, idPrefix, onSelect: select, onOpen: open, onAction: run }) }), (0, import_jsx_runtime17.jsx)("div", { className: cn("min-h-0 min-w-0 flex-1 overflow-y-auto", showsDetail ? void 0 : "max-lg:hidden"), children: collection ? (0, import_jsx_runtime17.jsx)(collection.Detail, { id: collectionId, onBack: () => setParam(collection.param, null) }) : feedSelection ? (0, import_jsx_runtime17.jsx)(ContributorScope, { namespace: feedSelection.feed.namespace, resources: feedSelection.feed.resources, children: (0, import_jsx_runtime17.jsx)(feedSelection.feed.Detail, { id: feedSelection.id, onBack: () => setParam(feedSelection.feed.param, null) }, feedSelection.id) }) : (0, import_jsx_runtime17.jsx)(InboxDetail, { entry: selected, busy: actions.pending, onBack: () => setParam("item", null), onAction: run, onOpen: open, toolbar: detailToolbar, idPrefix }) })] })] });
}

export {
  fetchInbox,
  fetchUnreadCount,
  fetchUnreadByCategory,
  mutateInboxItem,
  markInboxRead,
  IN_APP_NOTIFICATION_CLIENT_NAMESPACE,
  inboxKeys,
  INBOX_PAGE_SIZE,
  IN_APP_NOTIFICATION_REALTIME_TOPIC,
  useInboxItems,
  useInboxUnreadCount,
  useInboxUnreadByCategory,
  useInboxActions,
  useInboxReadiness,
  useInboxRefresh,
  INBOX_INFO_KIND,
  kindOf,
  isSettled,
  INBOX_VIEWS,
  entryCategories,
  collectionCategories,
  categoriesOf,
  kindsOf,
  readInboxFilter,
  inboxFilterParams,
  activeCollection,
  groupEntries,
  shownGroups,
  shownEntries,
  unreadByCategory,
  waitingByCategory,
  entriesOf,
  mergeWaiting,
  stepSelection,
  freshIds,
  entryLink,
  entryUrl,
  relativeTime,
  createInboxExtensionList,
  inboxRenderersToken,
  inboxSourcesToken,
  useInboxRenderers,
  useInboxSource,
  combineInboxSources,
  defaultInboxSource,
  inboxSourceKeys,
  useInboxNotices,
  useInboxWaiting,
  useInboxPending,
  Button2 as Button,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  useInboxCategories,
  useInboxCategoryLabel,
  Kbd,
  Spinner,
  defineInboxRenderer,
  defineInboxFeed,
  decisionCategory,
  isToday,
  todayCategory,
  infoCategory,
  defaultInboxCategories,
  defaultInboxRegistry,
  InboxRegistryContext,
  useProvidedInboxRegistry,
  useInboxRegistry,
  categoriesOfRegistry,
  categoryOf,
  fallbackRenderer,
  rendererFor,
  rendererKey,
  useRendererOf,
  useFeedItems,
  InboxRegistryProvider,
  ContributorScope,
  InboxTypeIcon,
  InboxItemCard,
  InboxDetail,
  InboxDetailHeader,
  InboxList,
  InboxRail,
  InboxPage
};
//# sourceMappingURL=chunk-QGFV45U7.js.map
