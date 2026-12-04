import {
  useApiClient
} from "./chunk-6C2YBHAY.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/lib/api.js
var import_react = __toESM(require_react(), 1);
function createApiKeysApi(api) {
  const key = (keyId) => `apiKeys/${encodeURIComponent(keyId)}`;
  return {
    list: () => api.request({ path: "apiKeys" }),
    get: async (keyId) => (await api.request({ path: key(keyId) })).data,
    grantable: async () => (await api.request({
      path: "apiKeys/grantable"
    })).data,
    objects: async (business, search) => (await api.request({
      path: `apiKeys/objects/${encodeURIComponent(business)}`,
      ...search ? { query: { q: search } } : {}
    })).data,
    scopeRecords: async ({ resource, action, scope, search, page }) => {
      const answer = await api.request({
        path: "apiKeys/scopeRecords",
        query: {
          resource,
          action,
          scope,
          ...search ? { q: search } : {},
          ...page ? { page: String(page) } : {}
        }
      });
      return { records: answer.data, hasMore: answer.meta.hasMore };
    },
    create: async (input) => (await api.request({
      path: "apiKeys",
      method: "POST",
      json: input
    })).data,
    rotate: async (keyId) => (await api.request({
      path: `${key(keyId)}/rotate`,
      method: "POST"
    })).data,
    revoke: async (keyId) => {
      await api.request({ path: key(keyId), method: "DELETE" });
    }
  };
}
function useApiKeysApi() {
  const api = useApiClient();
  return (0, import_react.useMemo)(() => createApiKeysApi(api), [api]);
}

export {
  useApiKeysApi
};
//# sourceMappingURL=chunk-HXDMQ5Y6.js.map
