import {
  Label
} from "./chunk-ODTIDQTJ.js";
import {
  Button,
  Input,
  UsersClient
} from "./chunk-EOQGOHKV.js";
import "./chunk-2BD7M7UY.js";
import "./chunk-GOXAOSQH.js";
import "./chunk-L26RKDKD.js";
import "./chunk-2Y4YY6PP.js";
import "./chunk-NODYUJX3.js";
import "./chunk-LKK4IDOI.js";
import "./chunk-3FPHE4II.js";
import "./chunk-EEA3677S.js";
import "./chunk-CVDRQ7NQ.js";
import "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import "./chunk-TIW5G2LZ.js";
import "./chunk-YNMB35EM.js";
import "./chunk-4UHXERBE.js";
import "./chunk-3F5WKFPA.js";
import "./chunk-W6Y7MVLX.js";
import "./chunk-2QL3ZOJ5.js";
import "./chunk-QSZXY45J.js";
import "./chunk-A24SJTFL.js";
import "./chunk-TTCQWARG.js";
import "./chunk-5KZEB4BS.js";
import {
  usePasswordLogin
} from "./chunk-MVBGH4SV.js";
import {
  useAuthentication
} from "./chunk-BHHZZKQF.js";
import "./chunk-2P42ZE4E.js";
import "./chunk-NO52MULA.js";
import "./chunk-F6L64VRL.js";
import "./chunk-XUQURBZE.js";
import "./chunk-KBOLBU3X.js";
import {
  LoaderCircle
} from "./chunk-LTCDQ2QN.js";
import {
  ApiClientError,
  AppLocalePreferenceContext,
  errorToastOptions,
  useApiClient,
  useToaster
} from "./chunk-6C2YBHAY.js";
import "./chunk-3EKKUFLM.js";
import {
  Link,
  useNavigate,
  useParams
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import "./chunk-2TJ5XQQR.js";
import "./chunk-5PPJBEGS.js";
import "./chunk-YXE6DXVM.js";
import {
  useLocale,
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import "./chunk-Y2MOJ5G5.js";
import "./chunk-PGNBNOZM.js";
import "./chunk-RTXMUGAR.js";
import "./chunk-2PVH5CB2.js";
import "./chunk-MN5O5DO6.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/pages/accept-invitation-page.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/ui/spinner.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Spinner(inputProps) {
  const { t } = useTranslation("@nocobase/app-plugin-users");
  const { className, ...props } = inputProps;
  return (0, import_jsx_runtime.jsx)(LoaderCircle, { "data-slot": "spinner", role: "status", "aria-label": t("page.loading", { defaultValue: "Loading" }), className: cn("size-4 animate-spin", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/pages/accept-invitation-page.js
var import_react = __toESM(require_react(), 1);
var NS = "@nocobase/app-plugin-users";
var MIN_PASSWORD = 8;
function errorKey(error) {
  var _a, _b;
  if (error instanceof ApiClientError) {
    if (error.reason === "INVITATION_NOT_FOUND")
      return "notFound";
    if (error.reason === "INVITATION_EXPIRED")
      return "expired";
    if (error.reason === "INVITATION_ACCEPTED")
      return "accepted";
    if (error.reason === "INVITATION_REVOKED")
      return "revoked";
    if ((_a = error.reason) == null ? void 0 : _a.startsWith("PASSWORD_"))
      return "password";
    if ((_b = error.reason) == null ? void 0 : _b.endsWith("_CONFLICT"))
      return "accountConflict";
  }
  return "failed";
}
var JOINED_KEY = "nocobase:invitation-joined";
function joinedToken() {
  try {
    return window.sessionStorage.getItem(JOINED_KEY);
  } catch {
    return null;
  }
}
function rememberJoined(token) {
  try {
    if (token)
      window.sessionStorage.setItem(JOINED_KEY, token);
    else
      window.sessionStorage.removeItem(JOINED_KEY);
  } catch {
  }
}
function usePageLocale() {
  const { locale, locales, setLocale } = useLocale();
  const preference = (0, import_react.useContext)(AppLocalePreferenceContext);
  const change = (0, import_react.useCallback)(async (next) => {
    if (preference)
      await preference.set(next);
    else
      await setLocale(next);
  }, [preference, setLocale]);
  return { locale, locales, change };
}
function LanguageSelect() {
  const { t } = useTranslation(NS);
  const toaster = useToaster();
  const { locale, locales, change } = usePageLocale();
  if (locales.length < 2)
    return null;
  return (0, import_jsx_runtime2.jsx)("select", { "aria-label": t("accept.language"), className: "h-8 shrink-0 rounded-md border border-input bg-transparent px-2 text-sm text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring", value: locale, onChange: (event) => {
    change(event.target.value).catch((error) => {
      toaster.show({
        ...errorToastOptions(error),
        type: "error",
        title: t("accept.errors.failed")
      });
    });
  }, children: locales.map((definition) => (0, import_jsx_runtime2.jsx)("option", { value: definition.locale, children: definition.label }, definition.locale)) });
}
function AcceptInvitationPage() {
  const { t } = useTranslation(NS);
  const api = useApiClient();
  const users = (0, import_react.useMemo)(() => new UsersClient(api), [api]);
  const { token = "" } = useParams();
  const navigate = useNavigate();
  const { session } = useAuthentication();
  const [lookup, setLookup] = (0, import_react.useState)({ state: "loading" });
  const [joined, setJoined] = (0, import_react.useState)(() => joinedToken() === token);
  const { locales, change } = usePageLocale();
  const switchedRef = (0, import_react.useRef)(void 0);
  const invitationLocale = lookup.state === "open" ? lookup.invitation.locale : null;
  (0, import_react.useEffect)(() => {
    if (!invitationLocale || session || switchedRef.current === token || !locales.some((definition) => definition.locale === invitationLocale))
      return;
    switchedRef.current = token;
    change(invitationLocale).catch(() => void 0);
  }, [invitationLocale, session, token, locales, change]);
  const lookUp = (0, import_react.useEffectEvent)((value) => users.lookupInvitation(value));
  (0, import_react.useEffect)(() => {
    if (joined)
      return;
    let active = true;
    lookUp(token).then((invitation) => active && setLookup({ state: "open", invitation }), (error) => active && setLookup({ state: "failed", error: errorKey(error) }));
    return () => {
      active = false;
    };
  }, [token, joined]);
  (0, import_react.useEffect)(() => {
    if (!joined || !session)
      return;
    rememberJoined(null);
    void navigate("/", { replace: true });
  }, [joined, session, navigate]);
  let body;
  if (joined)
    body = (0, import_jsx_runtime2.jsxs)("p", { role: "status", className: "flex items-center gap-2 text-sm text-muted-foreground", children: [(0, import_jsx_runtime2.jsx)(Spinner, { "aria-hidden": "true" }), t("accept.submitting")] });
  else if (lookup.state === "loading")
    body = (0, import_jsx_runtime2.jsxs)("p", { role: "status", className: "flex items-center gap-2 text-sm text-muted-foreground", children: [(0, import_jsx_runtime2.jsx)(Spinner, { "aria-hidden": "true" }), t("accept.loading")] });
  else if (lookup.state === "failed")
    body = (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-5", children: [(0, import_jsx_runtime2.jsx)(Problem, { children: t(`accept.errors.${lookup.error}`) }), lookup.error === "accepted" ? (0, import_jsx_runtime2.jsx)(LoginLink, {}) : null] });
  else
    body = (0, import_jsx_runtime2.jsx)(AcceptForm, { token, users, invitation: lookup.invitation, onJoined: () => {
      rememberJoined(token);
      setJoined(true);
    } });
  return (0, import_jsx_runtime2.jsx)("main", { className: "flex min-h-svh items-center justify-center p-4", children: (0, import_jsx_runtime2.jsxs)("div", { className: "w-full max-w-sm space-y-6 rounded-xl border bg-card p-6 text-card-foreground shadow-sm", children: [(0, import_jsx_runtime2.jsxs)("header", { className: "space-y-2", children: [(0, import_jsx_runtime2.jsxs)("div", { className: "flex items-start justify-between gap-3", children: [(0, import_jsx_runtime2.jsx)("h1", { className: "text-xl font-semibold", children: t("accept.title") }), (0, import_jsx_runtime2.jsx)(LanguageSelect, {})] }), lookup.state === "open" ? (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsx)("p", { className: "text-sm text-muted-foreground", children: t("accept.description", {
    inviter: lookup.invitation.inviterName
  }) }), lookup.invitation.summary.length ? (0, import_jsx_runtime2.jsx)("p", { className: "text-sm text-muted-foreground", children: t("accept.summary", {
    items: lookup.invitation.summary.join(", ")
  }) }) : null] }) : null] }), body] }) });
}
function Problem({ children }) {
  return (0, import_jsx_runtime2.jsx)("p", { role: "alert", className: "rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive", children });
}
function LoginLink({ redirect, variant = "default" }) {
  const { t } = useTranslation(NS);
  return (0, import_jsx_runtime2.jsx)(Button, { className: "w-full", variant, nativeButton: false, render: (0, import_jsx_runtime2.jsx)(Link, { to: redirect ? `/login?redirect=${encodeURIComponent(redirect)}` : "/login" }), children: t(variant === "link" ? "accept.alreadyHaveAccount" : "accept.goToLogin") });
}
function AcceptForm({ token, users, invitation, onJoined }) {
  const { t, i18n } = useTranslation(NS);
  const toaster = useToaster();
  const { session, client, refresh } = useAuthentication();
  const login = usePasswordLogin();
  const [name, setName] = (0, import_react.useState)("");
  const [username, setUsername] = (0, import_react.useState)("");
  const [usernameProblem, setUsernameProblem] = (0, import_react.useState)();
  const [password, setPassword] = (0, import_react.useState)("");
  const [problem, setProblem] = (0, import_react.useState)();
  const [saving, setSaving] = (0, import_react.useState)(false);
  const [done, setDone] = (0, import_react.useState)();
  const invitedSession = (session == null ? void 0 : session.user.email.toLowerCase()) === invitation.email.toLowerCase();
  if (session && !invitedSession && !done) {
    const signOut = async () => {
      const result = await client.signOut().catch((error) => ({ error }));
      if (result.error) {
        toaster.show({
          ...errorToastOptions(result.error),
          type: "error",
          title: t("accept.signOutFailed")
        });
        return;
      }
      await refresh();
    };
    return (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-5", children: [(0, import_jsx_runtime2.jsx)("p", { className: "text-sm", children: t("accept.signedIn", {
      name: session.user.name || session.user.email
    }) }), (0, import_jsx_runtime2.jsx)(Button, { className: "w-full", variant: "outline", onClick: () => {
      signOut().catch((error) => {
        toaster.show({
          ...errorToastOptions(error),
          type: "error",
          title: t("accept.signOutFailed")
        });
      });
    }, children: t("accept.signOut") })] });
  }
  if (done === "existing")
    return (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-5", children: [(0, import_jsx_runtime2.jsx)("p", { className: "text-sm", children: t("accept.existingAccount") }), (0, import_jsx_runtime2.jsx)(LoginLink, { redirect: `/invite/${encodeURIComponent(token)}` })] });
  const submit = async (event) => {
    event.preventDefault();
    if (!invitedSession && !name.trim())
      return setProblem(t("accept.nameRequired"));
    if (!invitedSession && password.length < MIN_PASSWORD)
      return setProblem(t("accept.passwordTooShort", { min: MIN_PASSWORD }));
    setProblem(void 0);
    setUsernameProblem(void 0);
    setSaving(true);
    try {
      const accepted = await users.acceptInvitation({
        token,
        name: invitedSession ? (session == null ? void 0 : session.user.name) || invitation.email : name.trim(),
        password: invitedSession ? "" : password,
        ...!invitedSession && username.trim() ? { username: username.trim() } : {},
        // The language on screen becomes the new account's.
        ...!invitedSession && i18n.language ? { locale: i18n.language } : {}
      });
      setDone("signedUp");
      onJoined();
      if (!accepted.existingAccount)
        await login.submit({ identifier: accepted.email, password });
    } finally {
      setSaving(false);
    }
  };
  return (0, import_jsx_runtime2.jsxs)("form", { className: "space-y-5", onSubmit: (event) => {
    submit(event).catch((error) => {
      if (error instanceof ApiClientError && error.reason === "INVITATION_SIGN_IN_REQUIRED")
        setDone("existing");
      else if (!invitedSession && username.trim() && error instanceof ApiClientError && error.reason === "USER_IDENTITY_CONFLICT")
        setUsernameProblem(t("accept.errors.usernameConflict"));
      else
        setProblem(t(`accept.errors.${errorKey(error)}`));
    });
  }, children: [(0, import_jsx_runtime2.jsxs)("div", { className: "space-y-2", children: [(0, import_jsx_runtime2.jsx)(Label, { htmlFor: "invite-email", children: t("accept.email") }), (0, import_jsx_runtime2.jsx)(Input, { id: "invite-email", readOnly: true, value: invitation.email })] }), !invitedSession ? (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsxs)("div", { className: "space-y-2", children: [(0, import_jsx_runtime2.jsx)(Label, { htmlFor: "invite-name", children: t("accept.name") }), (0, import_jsx_runtime2.jsx)(Input, { id: "invite-name", autoComplete: "name", autoFocus: true, maxLength: 100, value: name, onChange: (event) => setName(event.target.value) })] }), (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-2", children: [(0, import_jsx_runtime2.jsx)(Label, { htmlFor: "invite-username", children: t("accept.username") }), (0, import_jsx_runtime2.jsx)(Input, { id: "invite-username", autoComplete: "username", value: username, "aria-invalid": !!usernameProblem, "aria-describedby": usernameProblem ? "invite-username-hint invite-username-error" : "invite-username-hint", onChange: (event) => {
    setUsername(event.target.value);
    setUsernameProblem(void 0);
  } }), (0, import_jsx_runtime2.jsx)("p", { id: "invite-username-hint", className: "text-sm text-muted-foreground", children: t("accept.usernameHint") }), usernameProblem ? (0, import_jsx_runtime2.jsx)("p", { id: "invite-username-error", role: "alert", className: "text-sm text-destructive", children: usernameProblem }) : null] }), (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-2", children: [(0, import_jsx_runtime2.jsx)(Label, { htmlFor: "invite-password", children: t("accept.password") }), (0, import_jsx_runtime2.jsx)(Input, { id: "invite-password", type: "password", autoComplete: "new-password", maxLength: 128, value: password, onChange: (event) => setPassword(event.target.value) })] })] }) : null, problem ? (0, import_jsx_runtime2.jsx)(Problem, { children: problem }) : null, done === "signedUp" && login.error ? (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsx)(Problem, { children: login.error.message }), (0, import_jsx_runtime2.jsx)(LoginLink, {})] }) : null, (0, import_jsx_runtime2.jsxs)(Button, { className: "w-full", type: "submit", disabled: saving || login.isPending || done === "signedUp", children: [saving || login.isPending ? (0, import_jsx_runtime2.jsx)(Spinner, { "data-icon": "inline-start", "aria-label": t("page.loading") }) : null, saving || login.isPending ? t("accept.submitting") : t(invitedSession ? "accept.join" : "accept.submit")] }), !session ? (0, import_jsx_runtime2.jsx)(LoginLink, { variant: "link", redirect: `/invite/${encodeURIComponent(token)}` }) : null] });
}
export {
  AcceptInvitationPage as default
};
//# sourceMappingURL=accept-invitation-page-M5ZLCNJT.js.map
