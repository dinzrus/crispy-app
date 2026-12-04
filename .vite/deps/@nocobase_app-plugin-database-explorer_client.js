import {
  defineClientPlugin
} from "./chunk-MN5O5DO6.js";
import "./chunk-CQFHAAHY.js";
import {
  __publicField
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-database-explorer@1.0.0-beta.22_6dbc7a90ff11aaaac6d7dd5378284e14/node_modules/@nocobase/app-plugin-database-explorer/dist/client/plugin.js
var databaseExplorer = defineClientPlugin({
  packageName: "@nocobase/app-plugin-database-explorer"
});
var plugin_default = databaseExplorer;

// node_modules/.pnpm/@nocobase+app-plugin-database-explorer@1.0.0-beta.22_6dbc7a90ff11aaaac6d7dd5378284e14/node_modules/@nocobase/app-plugin-database-explorer/dist/client/access.js
var DATABASE_EXPLORER_ACCESS = {
  resource: { type: "page", id: "database-explorer" },
  action: "access"
};

// node_modules/.pnpm/@nocobase+app-plugin-database-explorer@1.0.0-beta.22_6dbc7a90ff11aaaac6d7dd5378284e14/node_modules/@nocobase/app-plugin-database-explorer/dist/client/database-explorer-client.js
var NAMESPACE = "databaseExplorer";
var MAX_PAGE_SIZE = 100;
var DatabaseExplorerClient = class {
  constructor(api) {
    __publicField(this, "api");
    this.api = api;
  }
  /** Every configured connection, with the default one named. */
  async connections() {
    var _a;
    const { data } = await this.api.request({ path: `${NAMESPACE}/connections`, query: {} });
    return {
      default: ((_a = data.find((item) => item.isDefault)) == null ? void 0 : _a.name) ?? null,
      items: data
    };
  }
  async collections(connection, query = {}) {
    const { data, meta } = await this.api.request({
      path: `${this.connectionPath(connection)}/collections`,
      query: {
        ...query.pageSize === void 0 ? {} : { pageSize: query.pageSize },
        // Passed back exactly as issued: the token encodes the filter it was
        // created under and the server rejects a rewritten one.
        ...query.pageToken === void 0 ? {} : { pageToken: query.pageToken }
      }
    });
    return {
      items: data,
      ...(meta == null ? void 0 : meta.nextPageToken) === void 0 ? {} : { nextPageToken: meta.nextPageToken }
    };
  }
  /**
   * Reads every collection on a connection, following the cursor to the end.
   *
   * The page filters by name in the browser, which is only honest if it is
   * filtering the whole set: stopping at the first page would hide collections
   * a connection genuinely has and let a search come back empty for one of
   * them. `maxPages` bounds the walk so a connection that keeps issuing
   * tokens cannot hold the request open forever; the default reads up to
   * 10,000 collections.
   */
  async allCollections(connection, maxPages = 100) {
    const items = [];
    let pageToken;
    for (let page = 0; page < maxPages; page += 1) {
      const result = await this.collections(connection, {
        pageSize: MAX_PAGE_SIZE,
        ...pageToken === void 0 ? {} : { pageToken }
      });
      items.push(...result.items);
      pageToken = result.nextPageToken;
      if (pageToken === void 0)
        return { items, truncated: false };
    }
    return { items, truncated: true };
  }
  collection(connection, collection) {
    return this.get(this.collectionPath(connection, collection));
  }
  physicalCollection(connection, collection) {
    return this.get(`${this.collectionPath(connection, collection)}/physicalSchema`);
  }
  connectionPath(connection) {
    return `${NAMESPACE}/connections/${encodeURIComponent(connection)}`;
  }
  collectionPath(connection, collection) {
    return `${this.connectionPath(connection)}/collections/${encodeURIComponent(collection)}`;
  }
  get(path) {
    return this.api.request({ path, query: {} }).then(({ data }) => data);
  }
};
export {
  DATABASE_EXPLORER_ACCESS,
  DatabaseExplorerClient,
  plugin_default as default
};
//# sourceMappingURL=@nocobase_app-plugin-database-explorer_client.js.map
