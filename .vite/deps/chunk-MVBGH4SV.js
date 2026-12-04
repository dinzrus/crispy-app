import {
  useAuthentication
} from "./chunk-BHHZZKQF.js";
import {
  useAuthenticationErrorResolver
} from "./chunk-NO52MULA.js";
import {
  resolveAppUrl
} from "./chunk-5PPJBEGS.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/actions/use-password-login.js
var import_react = __toESM(require_react(), 1);
function usePasswordLogin() {
  const { client, refresh } = useAuthentication();
  const resolveError = useAuthenticationErrorResolver();
  const [state, setState] = (0, import_react.useState)({ pending: false });
  return {
    error: state.error,
    isPending: state.pending,
    submit: async (input) => {
      setState({ pending: true });
      try {
        const id = input.identifier;
        if (id.includes("@"))
          await client.signIn.email({ email: id, password: input.password }, { throw: true });
        else
          await client.signIn.username({ username: id, password: input.password }, { throw: true });
        await refresh();
        setState({ pending: false });
      } catch (error) {
        setState({
          pending: false,
          error: resolveError(error)
        });
      }
    }
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/actions/use-password-registration.js
var import_react2 = __toESM(require_react(), 1);
function usePasswordRegistration() {
  const { client, refresh } = useAuthentication();
  const resolveError = useAuthenticationErrorResolver();
  const [state, setState] = (0, import_react2.useState)({ pending: false, success: false });
  return {
    error: state.error,
    isPending: state.pending,
    isSuccess: state.success,
    submit: async (input) => {
      setState({ pending: true, success: false });
      try {
        await client.signUp.email(input, { throw: true });
        await refresh();
        setState({ pending: false, success: true });
      } catch (error) {
        setState({
          pending: false,
          success: false,
          error: resolveError(error)
        });
      }
    }
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/actions/use-password-reset-request.js
var import_react3 = __toESM(require_react(), 1);
function usePasswordResetRequest() {
  const { client } = useAuthentication();
  const resolveError = useAuthenticationErrorResolver();
  const [state, setState] = (0, import_react3.useState)({ pending: false, success: false });
  return {
    error: state.error,
    isPending: state.pending,
    isSuccess: state.success,
    submit: async (input) => {
      setState({ pending: true, success: false });
      try {
        await client.requestPasswordReset({
          ...input,
          redirectTo: `${window.location.origin}${resolveAppUrl("/reset-password")}`
        }, { throw: true });
        setState({ pending: false, success: true });
      } catch (error) {
        setState({
          pending: false,
          success: false,
          error: resolveError(error)
        });
      }
    }
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-authentication@2.0.0-beta.28_c5af9617861632aa0640e275ff6a2f43/node_modules/@nocobase/app-plugin-authentication/dist/client/actions/use-password-reset.js
var import_react4 = __toESM(require_react(), 1);
function usePasswordReset() {
  const { client, refresh, session } = useAuthentication();
  const resolveError = useAuthenticationErrorResolver();
  const [state, setState] = (0, import_react4.useState)({ pending: false });
  return {
    error: state.error,
    isSuccess: state.success === true,
    isPending: state.pending,
    submit: async (input) => {
      setState({ pending: true });
      try {
        await client.resetPassword({ newPassword: input.password, token: input.token }, { throw: true });
        setState({ pending: false, success: true });
        if (session)
          await refresh().catch(() => void 0);
      } catch (error) {
        setState({
          pending: false,
          error: resolveError(error)
        });
      }
    }
  };
}

export {
  usePasswordLogin,
  usePasswordRegistration,
  usePasswordResetRequest,
  usePasswordReset
};
//# sourceMappingURL=chunk-MVBGH4SV.js.map
