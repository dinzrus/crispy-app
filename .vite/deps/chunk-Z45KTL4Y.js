import {
  Button,
  useAuthenticationTranslation
} from "./chunk-HG73FZKB.js";
import {
  Bot,
  Copy
} from "./chunk-LTCDQ2QN.js";
import {
  copyText,
  useToaster
} from "./chunk-6C2YBHAY.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/sso-config.js
function ssoCallbackUrl(authBase, id) {
  return `${authBase.replace(/\/+$/u, "")}/callback/${id}`;
}
function variablePrefix(id) {
  return `AUTH_${id.toUpperCase().replace(/[^A-Z0-9]+/gu, "_")}`;
}
function ssoConfig(input) {
  const prefix = variablePrefix(input.id);
  const existingOnly = input.signUp === "existing";
  const accountLinking = [
    "// server/config/auth.ts → defaults: never link a sign-in to an existing user by email",
    "account: {",
    "  accountLinking: { disableImplicitLinking: true },",
    "},"
  ];
  if (input.type === "social")
    return [
      ...accountLinking,
      "",
      "// server/config/auth.ts → defaults",
      "socialProviders: {",
      `  '${input.id}': {`,
      `    clientId: process.env.${prefix}_CLIENT_ID!,`,
      `    clientSecret: process.env.${prefix}_CLIENT_SECRET!,`,
      `    disableSignUp: ${existingOnly},`,
      "  },",
      "},"
    ].join("\n");
  if (input.type === "oauth") {
    const credentials = [
      `  clientId: process.env.${prefix}_CLIENT_ID!,`,
      `  clientSecret: process.env.${prefix}_CLIENT_SECRET!,`,
      `  disableSignUp: ${existingOnly},`
    ];
    return [
      ...accountLinking,
      "",
      "// server/config/auth.ts → plugins (import { genericOAuth } from 'better-auth/plugins'). Use one of the two.",
      "",
      "// A. The provider publishes OIDC discovery: Better Auth takes the account id from the sub claim; set no accountSubject.",
      "genericOAuth({ config: [{",
      `  providerId: '${input.id}',`,
      "  discoveryUrl: 'https://<issuer>/.well-known/openid-configuration',",
      ...credentials,
      "}] })",
      "",
      "// B. Plain OAuth 2.0: Better Auth reads the account id from the user info's id field.",
      "genericOAuth({ config: [{",
      `  providerId: '${input.id}',`,
      "  authorizationUrl: 'https://<provider>/oauth/authorize',",
      "  tokenUrl: 'https://<provider>/oauth/token',",
      "  userInfoUrl: 'https://<provider>/oauth/userinfo',",
      "  // Only when the provider names its stable account id differently, such as user_id:",
      "  accountSubject: ({ profile }) => String(profile.user_id),",
      "  // Profile data only: the account id never comes from here.",
      "  mapProfileToUser: (profile) => ({ email: profile.email, name: profile.name }),",
      ...credentials,
      "}] })",
      "",
      "// The browser needs no client plugin: sign-in and linking go through signIn.social and linkSocial."
    ].join("\n");
  }
  return [
    ...accountLinking,
    "",
    "// server/config/auth.ts → plugins (import { genericOAuth } from 'better-auth/plugins')",
    "genericOAuth({ config: [{",
    `  providerId: '${input.id}',`,
    `  discoveryUrl: '${input.discoveryUrl ?? "https://<issuer>/.well-known/openid-configuration"}',`,
    `  clientId: process.env.${prefix}_CLIENT_ID!,`,
    `  clientSecret: process.env.${prefix}_CLIENT_SECRET!,`,
    `  disableSignUp: ${existingOnly},`,
    "}] })",
    "",
    "// The browser needs no client plugin: sign-in and linking go through signIn.social and linkSocial."
  ].join("\n");
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/agent-prompts.js
function guideContext(input) {
  const appName = typeof input.configuredTitle === "string" && input.configuredTitle.trim() ? input.configuredTitle.trim() : input.documentTitle.trim() || "NocoBase";
  return input.publicOrigin ? { appName, origin: input.publicOrigin, originConfigured: true } : { appName, origin: input.browserOrigin, originConfigured: false };
}
function providerPrompt(t, input) {
  const prefix = variablePrefix(input.id);
  const values = {
    name: input.name,
    id: input.id,
    prefix,
    callback: input.callbackUrl,
    origin: input.origin,
    discovery: input.discoveryUrl ?? t("prompt.discoveryUnknown", { name: input.name })
  };
  return [
    t(`prompt.${input.type}.intro`, values),
    t("prompt.application", { appName: input.appName, origin: input.origin }),
    "",
    t("prompt.followSignIn"),
    `1. ${t(`prompt.${input.type}.add`, values)}`,
    `2. ${t(`prompt.firstSignIn.${input.signUp}`, values)} ${t("prompt.matching")}`,
    `3. ${t("prompt.callback", values)}`,
    `4. ${t("prompt.checkProvider", values)}`,
    `5. ${t("prompt.testsProvider")}`,
    "",
    t("prompt.configIntro"),
    "",
    ssoConfig({
      type: input.type,
      id: input.id,
      discoveryUrl: input.discoveryUrl,
      signUp: input.signUp
    }),
    "",
    t("prompt.doneProvider")
  ].join("\n");
}
function methodPrompt(t, input) {
  const appName = `'${input.appName.replace(/['\\]/gu, "\\$&")}'`;
  const values = { appName, origin: input.origin };
  const steps = ["add", "migration", "account", "signIn", "tests"];
  return [
    t(`prompt.${input.method}.intro`),
    t("prompt.application", { appName: input.appName, origin: input.origin }),
    "",
    t("prompt.followPlugin"),
    ...steps.map((step, index) => `${index + 1}. ${t(`prompt.${input.method}.${step}`, values)}`),
    "",
    t("prompt.doneMethod")
  ].join("\n");
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/pages/prompt-box.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
function PromptBox({ prompt, hint }) {
  const { t } = useAuthenticationTranslation();
  const toaster = useToaster();
  const [draft, setDraft] = (0, import_react.useState)();
  const text = (draft == null ? void 0 : draft.base) === prompt ? draft.text : prompt;
  const copy = () => {
    void copyText(text).then((copied) => {
      if (copied)
        toaster.show({ type: "success", title: t("sso.copied") });
    });
  };
  return (0, import_jsx_runtime.jsxs)("div", { children: [(0, import_jsx_runtime.jsxs)("div", { className: "overflow-hidden rounded-lg border bg-background", children: [(0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 border-b bg-muted/50 px-3 py-2", children: [(0, import_jsx_runtime.jsx)(Bot, { className: "size-4 text-muted-foreground", "aria-hidden": true }), (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-semibold", children: t("prompt.title") }), (0, import_jsx_runtime.jsxs)(Button, { size: "sm", className: "ml-auto", onClick: copy, children: [(0, import_jsx_runtime.jsx)(Copy, { "aria-hidden": true }), t("prompt.copy")] })] }), (0, import_jsx_runtime.jsx)("textarea", { "aria-label": t("prompt.label"), "data-testid": "agent-prompt", className: "block min-h-72 w-full resize-y bg-transparent px-3 py-2 text-sm leading-6 outline-none [field-sizing:content] focus-visible:bg-primary/5", value: text, spellCheck: false, onChange: (event) => setDraft({ base: prompt, text: event.target.value }) })] }), (0, import_jsx_runtime.jsx)("p", { className: "mt-1 text-xs text-muted-foreground", children: hint })] });
}

export {
  ssoCallbackUrl,
  variablePrefix,
  guideContext,
  providerPrompt,
  methodPrompt,
  PromptBox
};
//# sourceMappingURL=chunk-Z45KTL4Y.js.map
