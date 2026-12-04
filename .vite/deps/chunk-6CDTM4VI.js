import {
  HardDrive
} from "./chunk-LTCDQ2QN.js";
import {
  apiClientToken
} from "./chunk-6C2YBHAY.js";
import {
  ServiceProvider,
  createServiceToken
} from "./chunk-2TJ5XQQR.js";
import {
  ClientApplicationContext,
  SYSTEM_SETTINGS_CATEGORIES,
  defineClientPlugin,
  defineSystemSettingsRoutes
} from "./chunk-MN5O5DO6.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __publicField,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-file@1.0.0-beta.37_3603357d6cc8bf6e9ec8562daea5c3ff/node_modules/@nocobase/app-plugin-file/dist/client/locales/index.js
var locales = {
  "en-US": () => import("./en-US-ZU7CU65N.js"),
  "zh-CN": () => import("./zh-CN-7Z5UPQRQ.js"),
  "zh-TW": () => import("./zh-TW-YQTXSGAQ.js"),
  "ja-JP": () => import("./ja-JP-FWRKPYLO.js"),
  "es-ES": () => import("./es-ES-4ID35HPC.js"),
  "pt-BR": () => import("./pt-BR-334P7BVN.js"),
  "fr-FR": () => import("./fr-FR-AV5O4RFW.js"),
  "de-DE": () => import("./de-DE-IIE4KMKR.js"),
  "vi-VN": () => import("./vi-VN-LV2KFELZ.js"),
  "id-ID": () => import("./id-ID-EVDIKJQQ.js"),
  "ru-RU": () => import("./ru-RU-Q5FJGO3P.js"),
  "ko-KR": () => import("./ko-KR-SQ5HIS2S.js")
};
var locales_default = locales;

// node_modules/.pnpm/@nocobase+app-plugin-file@1.0.0-beta.37_3603357d6cc8bf6e9ec8562daea5c3ff/node_modules/@nocobase/app-plugin-file/dist/client/manager.js
var ClientFileRepositoryManager = class {
  constructor(api) {
    __publicField(this, "api");
    this.api = api;
  }
  repository(name) {
    const api = this.api;
    const repository = api.repository(name);
    return Object.assign(repository, {
      async uploadOne({ file }, options) {
        const body = new FormData();
        body.append("file", file);
        const { data } = await api.request({
          path: `/${encodeURIComponent(name)}/uploadOne`,
          method: "POST",
          body,
          signal: options == null ? void 0 : options.signal
        });
        return data;
      },
      async uploadMany({ files }, options) {
        const body = new FormData();
        for (const file of files)
          body.append("file", file);
        const { data } = await api.request({
          path: `/${encodeURIComponent(name)}/uploadMany`,
          method: "POST",
          body,
          signal: options == null ? void 0 : options.signal
        });
        return data;
      }
    });
  }
};

// node_modules/.pnpm/@nocobase+app-plugin-file@1.0.0-beta.37_3603357d6cc8bf6e9ec8562daea5c3ff/node_modules/@nocobase/app-plugin-file/dist/client/token.js
var clientFileRepositoryManagerToken = createServiceToken("clientFileRepositoryManager");
var fileUploadLimitsToken = createServiceToken("file.uploadLimits");

// node_modules/.pnpm/@nocobase+app-plugin-file@1.0.0-beta.37_3603357d6cc8bf6e9ec8562daea5c3ff/node_modules/@nocobase/app-plugin-file/dist/client/providers/index.js
var ClientFileRepositoryServiceProvider = class extends ServiceProvider {
  constructor() {
    super(...arguments);
    __publicField(this, "name", "@nocobase/app-plugin-file");
  }
  register() {
    this.app.container.singleton(clientFileRepositoryManagerToken, (container) => new ClientFileRepositoryManager(container.resolve(apiClientToken)));
  }
  boot() {
    const drive = this.app.config.public.raw().drive;
    if (drive == null ? void 0 : drive.uploadLimits)
      this.app.container.instance(fileUploadLimitsToken, drive.uploadLimits);
    return Promise.resolve();
  }
};
var serviceProviders = [
  ClientFileRepositoryServiceProvider
];
var providers_default = serviceProviders;

// node_modules/.pnpm/@nocobase+app-plugin-file@1.0.0-beta.37_3603357d6cc8bf6e9ec8562daea5c3ff/node_modules/@nocobase/app-plugin-file/dist/shared/storage-access.js
var FILE_STORAGE_PAGE_ID = "file-storage";
var FILE_STORAGE_SETTINGS_ID = "file-storage";
var FILE_STORAGE_PAGE = Object.freeze({
  resource: Object.freeze({ type: "page", id: FILE_STORAGE_PAGE_ID }),
  action: "access"
});
var FILE_STORAGE_CHECK = Object.freeze({
  resource: Object.freeze({
    type: "settings",
    id: FILE_STORAGE_SETTINGS_ID
  }),
  action: "check"
});

// node_modules/.pnpm/@nocobase+app-plugin-file@1.0.0-beta.37_3603357d6cc8bf6e9ec8562daea5c3ff/node_modules/@nocobase/app-plugin-file/dist/client/routes.js
var routes = defineSystemSettingsRoutes([
  {
    parent: SYSTEM_SETTINGS_CATEGORIES.system,
    name: "fileStorage",
    path: "/file-storage",
    auth: "required",
    authz: FILE_STORAGE_PAGE,
    navigation: {
      title: "storage.title",
      description: "storage.navDescription",
      icon: HardDrive
    },
    breadcrumb: { title: "storage.title" },
    componentLoader: () => import("./file-storage-YQ24NO4I.js")
  }
]);
var routes_default = routes;

// node_modules/.pnpm/@nocobase+app-plugin-file@1.0.0-beta.37_3603357d6cc8bf6e9ec8562daea5c3ff/node_modules/@nocobase/app-plugin-file/dist/client/plugin.js
var plugin = defineClientPlugin({
  packageName: "@nocobase/app-plugin-file",
  serviceProviders: providers_default,
  locales: locales_default,
  routes: [routes_default]
});
var plugin_default = plugin;

// node_modules/.pnpm/@nocobase+app-plugin-file@1.0.0-beta.37_3603357d6cc8bf6e9ec8562daea5c3ff/node_modules/@nocobase/app-plugin-file/dist/client/upload-limits.js
var import_react = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+drive@0.1.0-beta.9_supports-color@8.1.1/node_modules/@nocobase/drive/dist/upload-limits.js
var DEFAULT_FILE_UPLOAD_LIMIT = {
  maxFileSizeMb: 20
};

// node_modules/.pnpm/@nocobase+app-plugin-file@1.0.0-beta.37_3603357d6cc8bf6e9ec8562daea5c3ff/node_modules/@nocobase/app-plugin-file/dist/shared/upload-limits.js
function limitBytes(limit) {
  return limit.maxFileSizeMb * 1024 * 1024;
}

// node_modules/.pnpm/@nocobase+app-plugin-file@1.0.0-beta.37_3603357d6cc8bf6e9ec8562daea5c3ff/node_modules/@nocobase/app-plugin-file/dist/client/upload-limits.js
function useFileUploadLimit(disk) {
  const app = (0, import_react.useContext)(ClientApplicationContext);
  if (!(app == null ? void 0 : app.services.has(fileUploadLimitsToken)))
    return DEFAULT_FILE_UPLOAD_LIMIT;
  const limits = app.services.resolve(fileUploadLimitsToken);
  const selected = disk ?? limits.default;
  const limit = Object.hasOwn(limits.disks, selected) ? limits.disks[selected] : void 0;
  if (!limit)
    throw new Error(`Drive disk "${selected}" is not configured.`);
  return limit;
}

export {
  ClientFileRepositoryManager,
  clientFileRepositoryManagerToken,
  fileUploadLimitsToken,
  FILE_STORAGE_PAGE,
  FILE_STORAGE_CHECK,
  plugin_default,
  DEFAULT_FILE_UPLOAD_LIMIT,
  limitBytes,
  useFileUploadLimit
};
//# sourceMappingURL=chunk-6CDTM4VI.js.map
