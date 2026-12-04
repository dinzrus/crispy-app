import {
  useApiClient
} from "./chunk-6C2YBHAY.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/lib/admin-api.js
var import_react = __toESM(require_react(), 1);
var SYSTEM_KEYS_PAGE = 20;
function createApiKeysAdminApi(api) {
  const key = (identityId) => `systemApiKeys/${encodeURIComponent(identityId)}`;
  const data = async (promise) => (await promise).data;
  return {
    systemKeys: async ({ search, managed, keyId, page }) => {
      const answer = await api.request({
        path: "systemApiKeys",
        query: {
          ...managed === void 0 ? {} : { managed: String(managed) },
          pageSize: String(SYSTEM_KEYS_PAGE),
          ...page ? { page: String(page) } : {},
          ...search ? { q: search } : {},
          ...keyId ? { keyId } : {}
        }
      });
      return { data: answer.data, total: answer.meta.total };
    },
    systemKey: (identityId) => data(api.request({ path: key(identityId) })),
    createSystemKey: (input) => data(api.request({
      path: "systemApiKeys",
      method: "POST",
      json: input
    })),
    updateSystemKey: (identityId, input) => data(api.request({
      path: key(identityId),
      method: "PATCH",
      json: input
    })),
    setPermissions: (identityId, permissions) => data(api.request({
      path: `${key(identityId)}/permissions`,
      method: "PUT",
      json: { permissions }
    })),
    rotate: (identityId) => data(api.request({
      path: `${key(identityId)}/rotate`,
      method: "POST"
    })),
    setEnabled: (identityId, enabled) => data(api.request({
      path: `${key(identityId)}/${enabled ? "enable" : "disable"}`,
      method: "POST"
    })),
    remove: async (identityId) => {
      await api.request({ path: key(identityId), method: "DELETE" });
    },
    events: (identityId) => data(api.request({
      path: `${key(identityId)}/events`
    })),
    memberKeys: async (filter) => {
      const answer = await api.request({
        path: "apiKeys/members",
        query: {
          ...filter.search ? { q: filter.search } : {},
          ...filter.sameAsMember ? { sameAsMember: "true" } : {},
          ...filter.idleDays ? { idleDays: String(filter.idleDays) } : {},
          ...filter.keyId ? { keyId: filter.keyId } : {},
          ...filter.page ? { page: String(filter.page) } : {}
        }
      });
      return { data: answer.data, total: answer.meta.total };
    },
    revokeMemberKey: async (keyId) => {
      await api.request({
        path: `apiKeys/members/${encodeURIComponent(keyId)}`,
        method: "DELETE"
      });
    },
    rules: () => data(api.request({ path: "apiKeys/rules" })),
    saveRules: (rules) => data(api.request({
      path: "apiKeys/rules",
      method: "PUT",
      json: rules
    }))
  };
}
function useApiKeysAdminApi() {
  const api = useApiClient();
  return (0, import_react.useMemo)(() => createApiKeysAdminApi(api), [api]);
}

export {
  SYSTEM_KEYS_PAGE,
  useApiKeysAdminApi
};
//# sourceMappingURL=chunk-4EI6UKVG.js.map
