import {
  en_US_default
} from "./chunk-F6L64VRL.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/actions/errors.js
var import_react = __toESM(require_react(), 1);
var AUTHENTICATION_NAMESPACE = "@nocobase/app-plugin-authentication";
var KNOWN_CODES = new Set(Object.keys(en_US_default.errors).filter((key) => /^[A-Z_]+$/u.test(key)));
function record(value) {
  return typeof value === "object" && value !== null ? value : null;
}
function describe(error) {
  const outer = record(error);
  if (!outer)
    return {};
  const body = record(outer.error) ?? outer;
  const code = typeof body.code === "string" ? body.code : void 0;
  const status = typeof outer.status === "number" ? outer.status : typeof body.status === "number" ? body.status : void 0;
  return { code, status };
}
function resolveAuthenticationActionError(error, translate = (_key, defaultValue) => defaultValue, origin = typeof window === "undefined" ? void 0 : window.location.origin) {
  if (!error)
    return void 0;
  const { code, status } = describe(error);
  const message = (key) => translate(key, en_US_default.errors[key]);
  if (code === "INVALID_ORIGIN" && origin && /^https?:\/\//u.test(origin)) {
    const template = translate("invalidOriginWithAddress", en_US_default.errors.invalidOriginWithAddress, { origin });
    return { code, message: template.replaceAll("{{origin}}", () => origin) };
  }
  if (code && KNOWN_CODES.has(code))
    return { code, message: message(code) };
  if (status === 429)
    return { code: code ?? "RATE_LIMITED", message: message("rateLimited") };
  if (status === void 0 && error instanceof TypeError)
    return { code: "NETWORK_ERROR", message: message("network") };
  return { ...code ? { code } : {}, message: message("generic") };
}
function useAuthenticationErrorResolver() {
  const { t } = useTranslation(AUTHENTICATION_NAMESPACE);
  return (0, import_react.useCallback)((error) => resolveAuthenticationActionError(error, (key, defaultValue, values) => t(`errors.${key}`, { defaultValue, ...values })), [t]);
}

export {
  AUTHENTICATION_NAMESPACE,
  useAuthenticationErrorResolver
};
//# sourceMappingURL=chunk-NO52MULA.js.map
