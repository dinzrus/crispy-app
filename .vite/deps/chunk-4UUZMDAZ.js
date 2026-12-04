import {
  useApiClient,
  useClientApplication,
  useQuery
} from "./chunk-6C2YBHAY.js";

// node_modules/.pnpm/@nocobase+app-plugin-foundation@0.1.0-beta.24_2ea1859ab42cca7cd03f08f1d4c80f64/node_modules/@nocobase/app-plugin-foundation/dist/shared/access.js
var FOUNDATION_PACKAGE = "@nocobase/app-plugin-foundation";
var FOUNDATION_NAMESPACE = "foundation";
var PLUGINS_SETTINGS_ID = "foundation.plugins";
var PLUGINS_ACCESS = {
  resource: { type: "settings", id: PLUGINS_SETTINGS_ID },
  action: "read"
};

// node_modules/.pnpm/@nocobase+app-plugin-foundation@0.1.0-beta.24_2ea1859ab42cca7cd03f08f1d4c80f64/node_modules/@nocobase/app-plugin-foundation/dist/shared/plugins.js
function isPluginPackageName(packageName) {
  return /^@[a-z0-9][a-z0-9-]*\/app-(?:plugin|portal)-[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(packageName);
}
var OFFICIAL_PREFIX = "@nocobase/app-plugin-";
function pluginCommandName(packageName) {
  return packageName.startsWith(OFFICIAL_PREFIX) ? packageName.slice(OFFICIAL_PREFIX.length) : packageName;
}

// node_modules/.pnpm/@nocobase+app-plugin-foundation@0.1.0-beta.24_2ea1859ab42cca7cd03f08f1d4c80f64/node_modules/@nocobase/app-plugin-foundation/dist/client/api.js
function usePlugins() {
  const api = useApiClient();
  const { runtime } = useClientApplication();
  const client = (runtime.registeredPlugins ?? []).map(({ packageName }) => packageName).filter(isPluginPackageName);
  return useQuery({
    queryKey: ["foundation", "plugins", client],
    queryFn: () => api.request({
      path: `${FOUNDATION_NAMESPACE}/plugins`,
      query: { client }
    }),
    retry: false,
    refetchOnWindowFocus: false
  });
}

export {
  FOUNDATION_PACKAGE,
  PLUGINS_ACCESS,
  pluginCommandName,
  usePlugins
};
//# sourceMappingURL=chunk-4UUZMDAZ.js.map
