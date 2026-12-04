import {
  RecordPicker
} from "./chunk-CNSTWRU3.js";
import {
  useApiKeysApi
} from "./chunk-HXDMQ5Y6.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-api-keys@1.0.0-beta.32_af3405c58378af817cd02dcfa16d9ccb/node_modules/@nocobase/app-plugin-api-keys/dist/client/components/scope-record-picker.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
function ScopeRecordPicker(props) {
  const api = useApiKeysApi();
  const { resource, action, scope } = props;
  const load = (0, import_react.useCallback)((search, page) => api.scopeRecords({
    resource: resource.id,
    action,
    scope,
    page,
    ...search ? { search } : {}
  }), [api, resource.id, action, scope]);
  return (0, import_jsx_runtime.jsx)(RecordPicker, { business: `${resource.id}.${action}.${scope}`, value: props.value, readOnly: props.readOnly, allowAll: false, load, onChange: (next) => props.onChange(next ?? []) });
}

export {
  ScopeRecordPicker
};
//# sourceMappingURL=chunk-HV3BZAOC.js.map
