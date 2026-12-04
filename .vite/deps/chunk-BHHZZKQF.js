import {
  authenticationClientToken
} from "./chunk-2P42ZE4E.js";
import {
  realtimeClientToken,
  useClientApplication,
  useService
} from "./chunk-6C2YBHAY.js";
import {
  Navigate,
  useLocation
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/auth-provider.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var PREPARATION_TIMEOUT_MS = 1e4;
var AuthenticationContext = (0, import_react.createContext)(void 0);
function AuthenticationProvider({ children }) {
  const client = useService(authenticationClientToken);
  const [session, setSession] = (0, import_react.useState)(null);
  const [isPending, setIsPending] = (0, import_react.useState)(true);
  const refreshAttemptRef = (0, import_react.useRef)(0);
  const refresh = async () => {
    const attempt = ++refreshAttemptRef.current;
    setIsPending(true);
    try {
      const result = await client.getSession();
      if (attempt === refreshAttemptRef.current)
        setSession(result.data);
    } finally {
      if (attempt === refreshAttemptRef.current)
        setIsPending(false);
    }
  };
  (0, import_react.useEffect)(() => {
    void refresh();
    return () => {
      refreshAttemptRef.current += 1;
    };
  }, [client]);
  const services = useClientApplication().services;
  const sessionKey = JSON.stringify([
    (session == null ? void 0 : session.user.id) ?? null,
    (session == null ? void 0 : session.session.id) ?? null
  ]);
  const signedIn = session !== null;
  const [retry, setRetry] = (0, import_react.useState)(0);
  const retryPreparation = (0, import_react.useCallback)(() => setRetry((value) => value + 1), []);
  const [prepared, setPrepared] = (0, import_react.useState)();
  const previousSessionRef = (0, import_react.useRef)(void 0);
  (0, import_react.useEffect)(() => {
    if (isPending)
      return;
    const realtime = services.has(realtimeClientToken) ? services.resolveIfCreated(realtimeClientToken) : void 0;
    const changed = previousSessionRef.current !== sessionKey;
    const hadSession = previousSessionRef.current !== void 0;
    previousSessionRef.current = sessionKey;
    if (!signedIn) {
      if (changed && hadSession)
        realtime == null ? void 0 : realtime.reconnect();
      return;
    }
    if (!changed && (prepared == null ? void 0 : prepared.sessionKey) === sessionKey && prepared.retry === retry && prepared.status === "ready")
      return;
    const publish = (status) => {
      setPrepared({ sessionKey, retry, status });
    };
    if (!(realtime == null ? void 0 : realtime.active)) {
      publish("ready");
      return;
    }
    let cancelled = false;
    publish("preparing");
    const unsubscribe = realtime.onOpen(() => {
      queueMicrotask(() => {
        if (cancelled)
          return;
        cancelled = true;
        clearTimeout(timer);
        unsubscribe();
        publish("ready");
      });
    });
    const timer = setTimeout(() => {
      cancelled = true;
      unsubscribe();
      publish("failed");
    }, PREPARATION_TIMEOUT_MS);
    realtime.reconnect();
    return () => {
      cancelled = true;
      clearTimeout(timer);
      unsubscribe();
    };
  }, [isPending, sessionKey, signedIn, services, retry]);
  const preparation = !signedIn ? "ready" : !isPending && (prepared == null ? void 0 : prepared.sessionKey) === sessionKey && prepared.retry === retry ? prepared.status : "preparing";
  return (0, import_jsx_runtime.jsx)(AuthenticationContext.Provider, { value: {
    client,
    session,
    isPending,
    refresh,
    preparation,
    retryPreparation
  }, children });
}
function useAuthentication() {
  const value = (0, import_react.useContext)(AuthenticationContext);
  if (!value)
    throw new Error("AuthenticationProvider is not mounted.");
  return value;
}
function useAuthenticationClient() {
  return useAuthentication().client;
}
function signedInDestination(search) {
  const target = new URLSearchParams(search).get("redirect");
  return (target == null ? void 0 : target.startsWith("/")) && !target.startsWith("//") && !target.startsWith("/\\") ? target : "/";
}
function AuthenticationGuard({ mode, children }) {
  const { session, isPending } = useAuthentication();
  const { pathname, search, hash } = useLocation();
  const [hasResolved, setHasResolved] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    if (!isPending)
      setHasResolved(true);
  }, [isPending]);
  if (isPending && (mode !== "guest" || !hasResolved))
    return null;
  if (mode === "required" && !session) {
    const redirect = pathname === "/" ? "" : `?redirect=${encodeURIComponent(pathname + search + hash)}`;
    return (0, import_jsx_runtime.jsx)(Navigate, { to: `/login${redirect}`, replace: true });
  }
  if (mode === "guest" && session) {
    return (0, import_jsx_runtime.jsx)(Navigate, { to: signedInDestination(search), replace: true });
  }
  return (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function RequiredAuthentication({ children }) {
  return (0, import_jsx_runtime.jsx)(AuthenticationGuard, { mode: "required", children });
}
function GuestAuthentication({ children }) {
  return (0, import_jsx_runtime.jsx)(AuthenticationGuard, { mode: "guest", children });
}

export {
  AuthenticationProvider,
  useAuthentication,
  useAuthenticationClient,
  AuthenticationGuard,
  RequiredAuthentication,
  GuestAuthentication
};
//# sourceMappingURL=chunk-BHHZZKQF.js.map
