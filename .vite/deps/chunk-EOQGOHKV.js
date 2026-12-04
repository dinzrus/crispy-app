import {
  Input
} from "./chunk-2BD7M7UY.js";
import {
  Button
} from "./chunk-CVDRQ7NQ.js";
import {
  cva
} from "./chunk-TZX5Q67L.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  __publicField,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/ui/button.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var buttonVariantsBase = cva("group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:bg-primary/80",
      outline: "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
      secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
      ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
      destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
      link: "text-primary underline-offset-4 hover:underline"
    },
    size: {
      default: "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
      sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-sm in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
      lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      icon: "size-8",
      "icon-xs": "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
      "icon-sm": "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
      "icon-lg": "size-9"
    }
  },
  defaultVariants: {
    variant: "default",
    size: "default"
  }
});
function buttonVariants(props) {
  return buttonVariantsBase(props);
}
function Button2({ className, variant = "default", size = "default", ...props }) {
  return (0, import_jsx_runtime.jsx)(Button, { "data-slot": "button", className: cn(buttonVariants({ variant, size, className })), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/ui/input.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function Input2({ className, type, ...props }) {
  return (0, import_jsx_runtime2.jsx)(Input, { type, "data-slot": "input", className: cn("h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/user-client.js
var UsersClient = class {
  constructor(api) {
    __publicField(this, "api");
    this.api = api;
  }
  get(userId) {
    return this.getData(`users/${encodeURIComponent(userId)}`);
  }
  options() {
    return this.getData("users/options");
  }
  list(input = {}) {
    return this.api.request({
      path: "users",
      query: Object.fromEntries(Object.entries(input).filter(([, value]) => value !== void 0))
    }).then(({ data, meta }) => ({ items: data, ...meta }));
  }
  create(input, idempotencyKey) {
    return this.send("users", "POST", input, idempotencyKey);
  }
  update(userId, input, idempotencyKey) {
    return this.send(`users/${encodeURIComponent(userId)}`, "PATCH", input, idempotencyKey);
  }
  disable(userId, idempotencyKey) {
    return this.send(`users/${encodeURIComponent(userId)}/disable`, "POST", void 0, idempotencyKey);
  }
  enable(userId, idempotencyKey) {
    return this.send(`users/${encodeURIComponent(userId)}/enable`, "POST", void 0, idempotencyKey);
  }
  replaceRoleScope(userId, scope, value, idempotencyKey) {
    return this.send(`users/${encodeURIComponent(userId)}/roleScopes/${encodeURIComponent(scope)}`, "PUT", { value }, idempotencyKey);
  }
  async resetPassword(userId, password, idempotencyKey) {
    await this.api.request({
      path: `users/${encodeURIComponent(userId)}/resetPassword`,
      method: "POST",
      json: { password },
      ...idempotencyKey ? { headers: { "Idempotency-Key": idempotencyKey } } : {}
    });
  }
  async remove(userId, idempotencyKey) {
    await this.api.request({
      path: `users/${encodeURIComponent(userId)}`,
      method: "DELETE",
      query: { confirm: true },
      ...idempotencyKey ? { headers: { "Idempotency-Key": idempotencyKey } } : {}
    });
  }
  async revokeSessions(userId, idempotencyKey) {
    await this.api.request({
      path: `users/${encodeURIComponent(userId)}/revokeSessions`,
      ...idempotencyKey ? { headers: { "Idempotency-Key": idempotencyKey } } : {},
      method: "POST"
    });
  }
  listInvitations() {
    return this.getData("users/invitations");
  }
  invite(input) {
    return this.send("users/invitations", "POST", input);
  }
  resendInvitation(invitationId, sendEmail = true) {
    return this.send(`users/invitations/${encodeURIComponent(invitationId)}/resend?sendEmail=${sendEmail}`, "POST");
  }
  async revokeInvitation(invitationId) {
    await this.api.request({
      path: `users/invitations/${encodeURIComponent(invitationId)}`,
      method: "DELETE"
    });
  }
  /** Public: what the accept page shows to whoever holds the link. */
  lookupInvitation(token) {
    return this.send("users/invitations/lookup", "POST", {
      token
    });
  }
  /** Creates an unverified account, or accepts from the invited account's authenticated session. */
  acceptInvitation(input) {
    return this.send("users/invitations/accept", "POST", input);
  }
  /**
   * The enabled people a scope names, for `subjectId` (the signed-in user by default) where a condition is relative to
   * a person; an unusable condition is an `ApiClientError` whose field names it.
   */
  resolveScope(conditions, previewSize, subjectId) {
    return this.send("users/scopes/resolve", "POST", {
      conditions,
      ...previewSize === void 0 ? {} : { previewSize },
      ...subjectId ? { subjectId } : {}
    });
  }
  /** Enabled people matching `q` one page at a time, or the enabled ones among `ids` in that order. */
  listScopeCandidates(input = {}) {
    const { ids, ...rest } = input;
    return this.api.request({
      path: "users/scopes/candidates",
      query: Object.fromEntries(Object.entries({
        ...rest,
        ...ids ? { ids: ids.join(",") } : {}
      }).filter(([, value]) => value !== void 0 && value !== ""))
    }).then(({ data, meta }) => ({ items: data, ...meta }));
  }
  getData(path) {
    return this.api.request({ path }).then(({ data }) => data);
  }
  send(path, method, json, idempotencyKey) {
    return this.api.request({
      path,
      method,
      ...idempotencyKey ? { headers: { "Idempotency-Key": idempotencyKey } } : {},
      ...json === void 0 ? {} : { json }
    }).then(({ data }) => data);
  }
};

export {
  Button2 as Button,
  Input2 as Input,
  UsersClient
};
//# sourceMappingURL=chunk-EOQGOHKV.js.map
