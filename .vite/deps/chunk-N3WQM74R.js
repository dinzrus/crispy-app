import {
  Label
} from "./chunk-ODTIDQTJ.js";
import {
  ConfirmAction,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  PendingButton,
  SettingsError,
  SettingsLoading,
  USERS_NAMESPACE,
  useListData,
  usePageLeave,
  useUserPermission
} from "./chunk-EYLOWZST.js";
import {
  Button,
  Input,
  UsersClient
} from "./chunk-EOQGOHKV.js";
import {
  index_parts_exports as index_parts_exports2
} from "./chunk-7Y2XAHST.js";
import {
  index_parts_exports
} from "./chunk-2X2NIWCL.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  useAuthentication
} from "./chunk-BHHZZKQF.js";
import {
  Check,
  ChevronDown,
  X
} from "./chunk-LTCDQ2QN.js";
import {
  ApiClientError,
  FormFeedback,
  formFeedbackErrors,
  useApiClient,
  useSubmission,
  useToaster
} from "./chunk-6C2YBHAY.js";
import {
  RouteOverlayContext,
  RouteOverlayHostContext
} from "./chunk-3EKKUFLM.js";
import {
  useLocation,
  useNavigate,
  useOutletContext,
  useParams,
  useResolvedPath
} from "./chunk-62XVRVAV.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  require_react_dom
} from "./chunk-YXE6DXVM.js";
import {
  useTranslation
} from "./chunk-JDB2SGBJ.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/pages/users/user-form.js
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/feedback-form.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var import_react_dom = __toESM(require_react_dom(), 1);
var UnsavedValuesContext = (0, import_react.createContext)(null);
function sameFormValues(left, right) {
  const empty = (value) => value === void 0 || value === null || value === "";
  if (empty(left) || empty(right))
    return empty(left) && empty(right);
  if (Object.is(left, right))
    return true;
  if (left instanceof Date || right instanceof Date)
    return left instanceof Date && right instanceof Date && left.getTime() === right.getTime();
  if (typeof left !== "object" || typeof right !== "object" || left === null || right === null)
    return false;
  if (Array.isArray(left) || Array.isArray(right))
    return Array.isArray(left) && Array.isArray(right) && left.length === right.length && left.every((item, index) => sameFormValues(item, right[index]));
  const plain = (value) => {
    const prototype = Object.getPrototypeOf(value);
    return prototype === Object.prototype || prototype === null;
  };
  if (!plain(left) || !plain(right))
    return false;
  const a = left;
  const b = right;
  return [.../* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)])].every((key) => sameFormValues(a[key], b[key]));
}
function FeedbackForm({ children, onSubmit, error, errorContent, feedback: supplied, fieldMessage, validationErrors, noValidate, submitting = false, values, savedValues, ref, ...props }) {
  const { t } = useTranslation(USERS_NAMESPACE);
  const unsavedValues = (0, import_react.useContext)(UnsavedValuesContext);
  const valuesRef = (0, import_react.useRef)(values);
  const savedValuesRef = (0, import_react.useRef)(savedValues);
  (0, import_react.useLayoutEffect)(() => {
    valuesRef.current = values;
    savedValuesRef.current = savedValues;
  });
  const tracksValues = values !== void 0;
  const submittingRef = (0, import_react.useRef)(submitting);
  const saveEndRef = (0, import_react.useRef)(null);
  (0, import_react.useLayoutEffect)(() => {
    const was = submittingRef.current;
    submittingRef.current = submitting;
    if (!was || submitting || !saveEndRef.current)
      return;
    const end = saveEndRef.current;
    saveEndRef.current = null;
    const timer = setTimeout(end, 0);
    return () => {
      clearTimeout(timer);
      end();
    };
  }, [submitting]);
  (0, import_react.useLayoutEffect)(() => {
    if (!unsavedValues || !tracksValues)
      return;
    return unsavedValues.register(() => {
      const read = valuesRef.current;
      return read ? !sameFormValues(read(), savedValuesRef.current) : false;
    });
  }, [unsavedValues, tracksValues]);
  const options = (0, import_react.useMemo)(() => ({
    messages: {
      field: t("formFeedback.field", {
        defaultValue: "This value was rejected. Check it and try again."
      }),
      invalid: t("formFeedback.invalid", {
        defaultValue: "Check the highlighted fields and try again."
      }),
      failed: t("formFeedback.failed", {
        defaultValue: "Unable to save. Your input has been kept. Try again."
      }),
      network: t("formFeedback.network", {
        defaultValue: "Unable to connect. Check your connection and try again. Your input has been kept."
      }),
      denied: t("formFeedback.denied", {
        defaultValue: "You cannot submit this form with your current access. Your input has been kept."
      })
    },
    ...fieldMessage ? { fieldMessage } : {}
  }), [t, fieldMessage]);
  const [owned] = (0, import_react.useState)(() => new FormFeedback(options));
  const feedback = supplied ?? owned;
  (0, import_react.useLayoutEffect)(() => {
    feedback.configure(options);
  }, [feedback, options]);
  const state = (0, import_react.useSyncExternalStore)(feedback.subscribe, feedback.getSnapshot, feedback.getSnapshot);
  const [unfocusableState, setUnfocusableState] = (0, import_react.useState)();
  const formRef = (0, import_react.useRef)(null);
  const messageRef = (0, import_react.useRef)(null);
  const attemptRef = (0, import_react.useRef)(void 0);
  const prefixId = (0, import_react.useId)();
  const localValidationRef = (0, import_react.useRef)(false);
  const focusPendingRef = (0, import_react.useRef)(false);
  const controlsRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
  const generatedRef = (0, import_react.useRef)(0);
  const [, redraw] = (0, import_react.useReducer)((value) => value + 1, 0);
  (0, import_react.useEffect)(() => {
    const element = formRef.current;
    if (!element)
      return;
    const registered = controlsRef.current;
    const collect = () => {
      for (const [control, entry] of registered)
        if (!element.contains(control)) {
          entry.unregister();
          registered.delete(control);
        }
      for (const control of element.querySelectorAll("input[name], textarea[name], select[name], [data-field-path]")) {
        if (registered.has(control))
          continue;
        const path = () => control.dataset.fieldPath ?? control.getAttribute("name") ?? "";
        if (feedback.hasPath(path()))
          continue;
        const id = `${prefixId}-field-${++generatedRef.current}`;
        const field = {
          id,
          path,
          label: () => fieldLabel(control),
          anchor: () => control,
          control: () => control,
          value: () => {
            if (control instanceof HTMLInputElement) {
              if (control.type === "file")
                return Array.from(control.files ?? []);
              if (control.type === "checkbox" || control.type === "radio")
                return control.checked;
            }
            return "value" in control ? control.value : control.textContent;
          },
          accessible: () => element.contains(control) && !control.closest('[data-feedback-hidden], [hidden], [inert], [aria-hidden="true"]') && ancestors(control).every((element2) => {
            const style = getComputedStyle(element2);
            return style.display !== "none" && style.visibility !== "hidden";
          }) && !(control instanceof HTMLInputElement && control.type === "hidden"),
          editable: () => !control.matches(':disabled, [aria-disabled="true"], [readonly]'),
          reveal: () => {
            for (const details of ancestors(control))
              if (details instanceof HTMLDetailsElement)
                details.open = true;
          }
        };
        registered.set(control, {
          field,
          unregister: feedback.register(field)
        });
      }
    };
    collect();
    const observer = new MutationObserver(() => {
      collect();
      redraw();
    });
    observer.observe(element, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "hidden",
        "inert",
        "aria-hidden",
        "disabled",
        "data-feedback-hidden"
      ]
    });
    const change = (event) => {
      const control = event.target;
      if (control instanceof HTMLElement) {
        const entry = registered.get(control);
        if (entry)
          feedback.clear(entry.field.id);
        else
          feedback.clearControl(control);
      }
    };
    element.addEventListener("input", change);
    element.addEventListener("change", change);
    return () => {
      observer.disconnect();
      element.removeEventListener("input", change);
      element.removeEventListener("change", change);
      for (const entry of registered.values())
        entry.unregister();
      registered.clear();
    };
  }, [feedback, prefixId]);
  (0, import_react.useEffect)(() => {
    if (!error || !attemptRef.current)
      return;
    if (feedback.getAttemptSequence() !== attemptRef.current.sequence)
      return;
    focusPendingRef.current = true;
    feedback.failure(error, attemptRef.current);
  }, [error, feedback]);
  (0, import_react.useEffect)(() => {
    if ((state.message || state.fields.length) && focusPendingRef.current && !submitting) {
      focusPendingRef.current = false;
      void feedback.focus(messageRef.current, void 0, () => {
        if (!state.message && feedback.getSnapshot() === state)
          setUnfocusableState(state);
      });
    }
  }, [state, feedback, submitting]);
  (0, import_react.useEffect)(() => {
    if (validationErrors !== void 0 || !localValidationRef.current || !attemptRef.current)
      return;
    if (state.fields.length) {
      localValidationRef.current = false;
      return;
    }
    const invalid = [...controlsRef.current.keys()].filter((control) => control.getAttribute("aria-invalid") === "true");
    if (!invalid.length)
      return;
    localValidationRef.current = false;
    focusPendingRef.current = true;
    feedback.invalid(invalid.map((control) => {
      var _a;
      return {
        field: control.dataset.fieldPath ?? control.getAttribute("name") ?? "",
        message: (((_a = existingFieldError(control)) == null ? void 0 : _a.textContent) || options.messages.field) ?? options.messages.invalid
      };
    }), attemptRef.current);
  });
  const validationKey = JSON.stringify(formFeedbackErrors(validationErrors));
  const attemptSequence = feedback.getAttemptSequence();
  (0, import_react.useEffect)(() => {
    if (!localValidationRef.current || submitting || !attemptSequence || !attemptRef.current)
      return;
    localValidationRef.current = false;
    if (validationKey === "[]")
      return;
    const errors2 = formFeedbackErrors(validationErrors);
    if (errors2.length) {
      focusPendingRef.current = true;
      feedback.invalid(errors2, attemptRef.current);
    }
  }, [validationErrors, validationKey, feedback, attemptSequence, submitting]);
  const errors = feedback.errors();
  const inaccessible = state.fields.length > 0 && errors.length === 0;
  const formMessage = state.message || (inaccessible || unfocusableState === state ? options.messages.failed : void 0);
  (0, import_react.useLayoutEffect)(() => {
    var _a;
    if (inaccessible || unfocusableState === state)
      (_a = messageRef.current) == null ? void 0 : _a.focus();
  }, [state, inaccessible, unfocusableState]);
  (0, import_react.useLayoutEffect)(() => {
    var _a;
    const restore = [];
    for (const entry of errors) {
      const control = (_a = feedback.field(entry.id)) == null ? void 0 : _a.control();
      if (!control)
        continue;
      const describedBy = control.getAttribute("aria-describedby");
      const invalid = control.getAttribute("aria-invalid");
      const ownsInvalid = invalid !== "true";
      const existing = existingFieldError(control);
      const previousId = existing == null ? void 0 : existing.getAttribute("id");
      const id = (existing == null ? void 0 : existing.id) || `${entry.id}-error`;
      const ownsDescription = !((describedBy == null ? void 0 : describedBy.split(/\s+/)) ?? []).includes(id);
      if (existing && !existing.id)
        existing.id = id;
      control.setAttribute("aria-invalid", "true");
      control.setAttribute("aria-describedby", [.../* @__PURE__ */ new Set([...(describedBy == null ? void 0 : describedBy.split(/\s+/)) ?? [], id])].filter(Boolean).join(" "));
      restore.push(() => {
        if (existing && previousId === null && existing.id === id)
          existing.removeAttribute("id");
        if (ownsDescription) {
          const remaining = (control.getAttribute("aria-describedby") ?? "").split(/\s+/).filter((value) => value && value !== id);
          if (remaining.length)
            control.setAttribute("aria-describedby", remaining.join(" "));
          else
            control.removeAttribute("aria-describedby");
        }
        if (ownsInvalid && control.getAttribute("aria-invalid") === "true") {
          if (invalid === null)
            control.removeAttribute("aria-invalid");
          else
            control.setAttribute("aria-invalid", invalid);
        }
      });
    }
    return () => {
      for (const reset of restore)
        reset();
    };
  });
  return (0, import_jsx_runtime.jsxs)("form", { ...props, "data-slot": "feedback-form", "data-tracks-values": tracksValues ? "" : void 0, noValidate: true, ref: (element) => {
    formRef.current = element;
    if (typeof ref === "function")
      return ref(element);
    if (ref)
      ref.current = element;
  }, onSubmit: (event) => {
    event.preventDefault();
    const current = feedback.begin();
    attemptRef.current = current;
    localValidationRef.current = true;
    const invalid = [...event.currentTarget.elements].filter((control) => (control instanceof HTMLInputElement || control instanceof HTMLSelectElement || control instanceof HTMLTextAreaElement) && !noValidate && control.willValidate && !control.validity.valid);
    if (invalid.length) {
      event.preventDefault();
      focusPendingRef.current = true;
      feedback.invalid(invalid.map((control) => ({
        field: control.dataset.fieldPath ?? control.name,
        message: control.validationMessage
      })), current);
      return;
    }
    const form = event.currentTarget;
    const announce = (phase) => {
      if (!form.isConnected)
        return;
      form.dispatchEvent(new CustomEvent("nocobase:form-submit", {
        bubbles: true,
        detail: { phase }
      }));
    };
    announce("start");
    let ended = false;
    const end = () => {
      if (ended)
        return;
      ended = true;
      if (saveEndRef.current === end)
        saveEndRef.current = null;
      announce("end");
    };
    const settle = () => {
      setTimeout(end, 0);
    };
    try {
      const result = onSubmit == null ? void 0 : onSubmit(event);
      if (result)
        void result.then(settle, settle);
      else {
        saveEndRef.current = end;
        setTimeout(() => {
          if (!submittingRef.current && saveEndRef.current === end)
            end();
        }, 0);
      }
      if (result)
        void result.catch((next) => {
          if (feedback.getAttemptSequence() !== current.sequence)
            return;
          focusPendingRef.current = true;
          feedback.failure(next, current);
        });
    } catch (next) {
      settle();
      if (feedback.getAttemptSequence() !== current.sequence)
        return;
      focusPendingRef.current = true;
      feedback.failure(next, current);
    }
  }, children: [(formMessage || !attemptSequence && Boolean(error) && errorContent != null) && (0, import_jsx_runtime.jsx)("div", { ref: messageRef, role: "alert", tabIndex: -1, className: "space-y-2 text-sm text-destructive", children: error && errors.length === 0 && errorContent != null ? errorContent : (0, import_jsx_runtime.jsx)("p", { children: formMessage }) }), children, errors.map((entry) => {
    var _a;
    const control = (_a = feedback.field(entry.id)) == null ? void 0 : _a.control();
    return (control == null ? void 0 : control.parentElement) && !existingFieldError(control) ? (0, import_react_dom.createPortal)((0, import_jsx_runtime.jsx)("p", { id: `${entry.id}-error`, "data-form-feedback-error": true, className: "text-sm text-destructive", children: entry.message }), control.parentElement, entry.id) : null;
  })] });
}
function ancestors(control) {
  const result = [];
  for (let parent = control.parentElement; parent; parent = parent.parentElement)
    result.unshift(parent);
  return result;
}
function existingFieldError(control) {
  var _a;
  const errorIds = (control.getAttribute("aria-errormessage") ?? "").split(/\s+/);
  const described = (control.getAttribute("aria-describedby") ?? "").split(/\s+/).map((id) => control.ownerDocument.getElementById(id)).filter((node) => node == null ? void 0 : node.matches('[data-slot="field-error"], [data-feedback-field-error]'));
  const slot = (_a = control.closest('[data-slot="field"]')) == null ? void 0 : _a.querySelector('[data-slot="field-error"]');
  return [
    ...errorIds.map((id) => control.ownerDocument.getElementById(id)),
    ...described,
    slot
  ].find((node) => Boolean(node && !node.hasAttribute("data-form-feedback-error")));
}
function fieldLabel(control) {
  var _a, _b;
  const labelledBy = (control.getAttribute("aria-labelledby") ?? "").split(/\s+/).map((id) => {
    var _a2, _b2;
    return (_b2 = (_a2 = control.ownerDocument.getElementById(id)) == null ? void 0 : _a2.textContent) == null ? void 0 : _b2.trim();
  }).filter(Boolean).join(" ");
  if (labelledBy)
    return labelledBy;
  const ariaLabel = (_a = control.getAttribute("aria-label")) == null ? void 0 : _a.trim();
  if (ariaLabel)
    return ariaLabel;
  if ("labels" in control) {
    const labels = Array.from(control.labels ?? [], (label) => {
      var _a2;
      return (_a2 = label.textContent) == null ? void 0 : _a2.trim();
    }).filter(Boolean).join(" ");
    if (labels)
      return labels;
  }
  return control.matches('button, [role="button"]') ? ((_b = control.textContent) == null ? void 0 : _b.trim()) ?? "" : "";
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/pages/users/user-form.js
var import_react4 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/route-dialog.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/route-overlay.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/ui/dialog.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function Dialog({ ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports.Root, { "data-slot": "dialog", ...props });
}
function DialogPortal({ ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports.Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogClose({ ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports.Close, { "data-slot": "dialog-close", ...props });
}
function DialogOverlay({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports.Backdrop, { "data-slot": "dialog-overlay", className: cn("fixed inset-0 isolate z-50 bg-foreground/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0", className), ...props });
}
function DialogHeader({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)("div", { "data-slot": "dialog-header", className: cn("flex flex-col gap-2", className), ...props });
}
function DialogFooter({ className, showCloseButton = false, children, ...props }) {
  const { t } = useTranslation(USERS_NAMESPACE);
  return (0, import_jsx_runtime2.jsxs)("div", { "data-slot": "dialog-footer", className: cn("-mx-6 -mb-6 flex flex-col-reverse gap-3 rounded-b-xl border-t bg-muted/30 px-6 py-4 sm:flex-row sm:justify-end", className), ...props, children: [children, showCloseButton && (0, import_jsx_runtime2.jsx)(index_parts_exports.Close, { render: (0, import_jsx_runtime2.jsx)(Button, { variant: "outline" }), children: t("actions.close") })] });
}
function DialogTitle({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports.Title, { "data-slot": "dialog-title", className: cn("font-heading text-base leading-none font-medium", className), ...props });
}
function DialogDescription({ className, ...props }) {
  return (0, import_jsx_runtime2.jsx)(index_parts_exports.Description, { "data-slot": "dialog-description", className: cn("text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", className), ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/route-overlay.js
var ParentPopupContext = (0, import_react2.createContext)(null);
function RouteOverlay(props) {
  const host = (0, import_react2.useContext)(RouteOverlayHostContext);
  return host ? (0, import_jsx_runtime3.jsx)(HostedRouteOverlay, { host, ...props }) : (0, import_jsx_runtime3.jsx)(RouteOverlayFrame, { ...props });
}
function HostedRouteOverlay({ host, children, drawer: _drawer, ...config }) {
  (0, import_react2.useLayoutEffect)(() => {
    host.configure(config);
  });
  return (0, import_jsx_runtime3.jsx)(RouteOverlayHostContext.Provider, { value: null, children });
}
function RouteOverlayFrame({ title, description, children, footer, closeTo, beforeClose, className, drawer = false, closeBlocked = false }) {
  const { t } = useTranslation(USERS_NAMESPACE);
  const parentPopup = (0, import_react2.useContext)(ParentPopupContext);
  const popupRef = (0, import_react2.useRef)(null);
  const [portal, setPortal] = (0, import_react2.useState)(null);
  (0, import_react2.useLayoutEffect)(() => {
    if (!portal)
      return;
    portal.style.removeProperty("display");
    return () => {
      portal.style.display = "none";
    };
  }, [portal]);
  const previousFocusRef = (0, import_react2.useRef)(null);
  (0, import_react2.useLayoutEffect)(() => {
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }, []);
  const navigate = useNavigate();
  const location = useLocation();
  const closeScope = (0, import_react2.useMemo)(() => ({ location, closeBlocked }), [location, closeBlocked]);
  const [closingScope, setClosingScope] = (0, import_react2.useState)(null);
  const isClosing = closingScope === closeScope;
  const pendingRef = (0, import_react2.useRef)(null);
  const generationRef = (0, import_react2.useRef)(0);
  (0, import_react2.useLayoutEffect)(() => {
    generationRef.current += 1;
    pendingRef.current = null;
    return () => {
      generationRef.current += 1;
      setClosingScope(null);
    };
  }, [location, closeBlocked]);
  const close = (0, import_react2.useCallback)(() => {
    if (closeBlocked)
      return Promise.resolve();
    if (pendingRef.current)
      return pendingRef.current;
    const requestGeneration = generationRef.current;
    setClosingScope(closeScope);
    const request = Promise.resolve().then(async () => {
      if (generationRef.current !== requestGeneration)
        return;
      const allowed = beforeClose ? await beforeClose() : true;
      if (allowed && generationRef.current === requestGeneration) {
        await navigate(closeTo ?? { pathname: "..", search: location.search, hash: "" }, { relative: "route", replace: true });
      }
    }).finally(() => {
      if (generationRef.current === requestGeneration) {
        pendingRef.current = null;
        setClosingScope(null);
      }
    });
    pendingRef.current = request;
    return request;
  }, [beforeClose, closeBlocked, closeScope, closeTo, location, navigate]);
  const value = (0, import_react2.useMemo)(() => ({ close, isClosing }), [close, isClosing]);
  return (0, import_jsx_runtime3.jsx)(RouteOverlayContext.Provider, { value, children: (0, import_jsx_runtime3.jsx)(ParentPopupContext.Provider, { value: popupRef, children: (0, import_jsx_runtime3.jsx)(Dialog, { open: true, onOpenChange: (open) => {
    if (!open)
      void close().catch((error) => {
        console.error("Failed to close route overlay", error);
      });
  }, children: (0, import_jsx_runtime3.jsxs)(DialogPortal, { ref: setPortal, children: [(0, import_jsx_runtime3.jsx)(DialogOverlay, { forceRender: true }), (0, import_jsx_runtime3.jsxs)(index_parts_exports.Popup, { ref: popupRef, "data-slot": "route-overlay-content", "data-presentation": drawer ? "drawer" : "dialog", finalFocus: () => {
    const previous = previousFocusRef.current;
    if (parentPopup == null ? void 0 : parentPopup.current) {
      return (previous == null ? void 0 : previous.isConnected) && parentPopup.current.contains(previous) ? previous : parentPopup.current;
    }
    return true;
  }, className: cn(
    // The frame of `DialogContent` (position, surface, ring, motion), laid out as a column so the header and
    // footer stay fixed while only the body scrolls within the viewport cap.
    "fixed top-1/2 left-1/2 z-50 w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-popover text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95",
    // Route dialogs hold the 5-8 field forms of guideline I1, hence wider than the plain dialog's default.
    "flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-2xl",
    // The viewport constraints are deliberate; all ordinary styling uses theme tokens.
    drawer && "top-0 right-0 left-auto h-dvh max-h-dvh w-full max-w-full translate-x-0 translate-y-0 rounded-none sm:max-w-xl data-open:slide-in-from-right data-open:zoom-in-100",
    className
  ), children: [(0, import_jsx_runtime3.jsx)("header", { "data-slot": "route-overlay-header", className: "shrink-0 px-6 pt-6", children: (0, import_jsx_runtime3.jsxs)(DialogHeader, { children: [(0, import_jsx_runtime3.jsx)(DialogTitle, { children: title }), description != null && (0, import_jsx_runtime3.jsx)(DialogDescription, { children: description })] }) }), (0, import_jsx_runtime3.jsx)("div", { "data-slot": "route-overlay-body", className: cn("min-h-0 flex-1 overflow-y-auto px-6 pt-5", footer != null ? "pb-5" : "pb-6"), children }), footer != null && (0, import_jsx_runtime3.jsx)("footer", { "data-slot": "route-overlay-footer", className: "shrink-0", children: (0, import_jsx_runtime3.jsx)(DialogFooter, { className: "mx-0 mb-0 rounded-none", children: footer }) }), (0, import_jsx_runtime3.jsxs)(DialogClose, { render: (0, import_jsx_runtime3.jsx)(Button, { variant: "ghost", size: "icon-sm", className: "absolute top-2 right-2" }), children: [(0, import_jsx_runtime3.jsx)(X, {}), (0, import_jsx_runtime3.jsx)("span", { className: "sr-only", children: t("routeOverlay.close", { defaultValue: "Close" }) })] })] })] }) }) }) });
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/route-dialog.js
function RouteDialog(props) {
  return (0, import_jsx_runtime4.jsx)(RouteOverlay, { ...props });
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/route-drawer.js
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
function RouteDrawer(props) {
  return (0, import_jsx_runtime5.jsx)(RouteOverlay, { ...props, drawer: true });
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/components/ui/combobox.js
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
var React = __toESM(require_react(), 1);
var Combobox = index_parts_exports2.Root;
function ComboboxValue({ ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports2.Value, { "data-slot": "combobox-value", ...props });
}
function ComboboxTrigger({ className, children, ...props }) {
  return (0, import_jsx_runtime6.jsxs)(index_parts_exports2.Trigger, { "data-slot": "combobox-trigger", className: cn("[&_svg:not([class*='size-'])]:size-4", className), ...props, children: [children, (0, import_jsx_runtime6.jsx)(ChevronDown, { className: "pointer-events-none size-4 text-muted-foreground" })] });
}
function ComboboxClear({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports2.Clear, { "data-slot": "combobox-clear", render: (0, import_jsx_runtime6.jsx)(InputGroupButton, { variant: "ghost", size: "icon-xs" }), className: cn(className), ...props, children: (0, import_jsx_runtime6.jsx)(X, { className: "pointer-events-none" }) });
}
function ComboboxInput({ className, children, disabled = false, showTrigger = true, showClear = false, ...props }) {
  return (0, import_jsx_runtime6.jsxs)(InputGroup, { className: cn("w-auto", className), children: [(0, import_jsx_runtime6.jsx)(index_parts_exports2.Input, { render: (0, import_jsx_runtime6.jsx)(InputGroupInput, { disabled }), ...props }), (0, import_jsx_runtime6.jsxs)(InputGroupAddon, { align: "inline-end", children: [showTrigger && (0, import_jsx_runtime6.jsx)(InputGroupButton, { size: "icon-xs", variant: "ghost", render: (0, import_jsx_runtime6.jsx)(ComboboxTrigger, {}), "data-slot": "input-group-button", className: "group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent", disabled }), showClear && (0, import_jsx_runtime6.jsx)(ComboboxClear, { disabled })] }), children] });
}
function ComboboxContent({ className, side = "bottom", sideOffset = 6, align = "start", alignOffset = 0, anchor, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports2.Portal, { children: (0, import_jsx_runtime6.jsx)(index_parts_exports2.Positioner, { side, sideOffset, align, alignOffset, anchor, className: "isolate z-50", children: (0, import_jsx_runtime6.jsx)(index_parts_exports2.Popup, { "data-slot": "combobox-content", "data-chips": !!anchor, className: cn("group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[chips=true]:min-w-(--anchor-width) data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-8 *:data-[slot=input-group]:border-input/30 *:data-[slot=input-group]:bg-input/30 *:data-[slot=input-group]:shadow-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className), ...props }) }) });
}
function ComboboxList({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports2.List, { "data-slot": "combobox-list", className: cn("no-scrollbar max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--available-height)---spacing(9)))] scroll-py-1 overflow-y-auto overscroll-contain p-1 data-empty:p-0", className), ...props });
}
function ComboboxItem({ className, children, ...props }) {
  return (0, import_jsx_runtime6.jsxs)(index_parts_exports2.Item, { "data-slot": "combobox-item", className: cn("relative flex w-full cursor-default items-center gap-2 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground not-data-[variant=destructive]:data-highlighted:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: [children, (0, import_jsx_runtime6.jsx)(index_parts_exports2.ItemIndicator, { render: (0, import_jsx_runtime6.jsx)("span", { className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center" }), children: (0, import_jsx_runtime6.jsx)(Check, { className: "pointer-events-none" }) })] });
}
function ComboboxEmpty({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports2.Empty, { "data-slot": "combobox-empty", className: cn("hidden w-full justify-center py-2 text-center text-sm text-muted-foreground group-data-empty/combobox-content:flex", className), ...props });
}
function ComboboxChips({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports2.Chips, { "data-slot": "combobox-chips", className: cn("flex min-h-8 flex-wrap items-center gap-1 rounded-lg border border-input bg-transparent bg-clip-padding px-2.5 py-1 text-sm transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 has-data-[slot=combobox-chip]:px-1 dark:bg-input/30 dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40", className), ...props });
}
function ComboboxChip({ className, children, showRemove = true, ...props }) {
  return (0, import_jsx_runtime6.jsxs)(index_parts_exports2.Chip, { "data-slot": "combobox-chip", className: cn("flex h-[calc(--spacing(5.25))] w-fit items-center justify-center gap-1 rounded-sm bg-muted px-1.5 text-xs font-medium whitespace-nowrap text-foreground has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 has-data-[slot=combobox-chip-remove]:pr-0", className), ...props, children: [children, showRemove && (0, import_jsx_runtime6.jsx)(index_parts_exports2.ChipRemove, { render: (0, import_jsx_runtime6.jsx)(Button, { variant: "ghost", size: "icon-xs" }), className: "-ml-1 opacity-50 hover:opacity-100", "data-slot": "combobox-chip-remove", children: (0, import_jsx_runtime6.jsx)(X, { className: "pointer-events-none" }) })] });
}
function ComboboxChipsInput({ className, ...props }) {
  return (0, import_jsx_runtime6.jsx)(index_parts_exports2.Input, { "data-slot": "combobox-chip-input", className: cn("min-w-16 flex-1 outline-none", className), ...props });
}
function useComboboxAnchor() {
  return React.useRef(null);
}

// node_modules/.pnpm/@nocobase+app-plugin-users@2.0.0-beta.26_4d732dfdb897aa589d8956dc9f56d980/node_modules/@nocobase/app-plugin-users/dist/client/pages/users/user-form.js
function RoleSelection({ scope, value, onChange, disabled = false, id, error }) {
  const { t } = useTranslation(USERS_NAMESPACE);
  const generatedId = (0, import_react4.useId)();
  const triggerId = id ?? generatedId;
  const label = scope.labelI18nKey ? t(scope.labelI18nKey, {
    ns: scope.labelI18nNs,
    defaultValue: scope.label
  }) : scope.label;
  const text = (option) => option.labelI18nKey ? t(option.labelI18nKey, {
    ns: option.labelI18nNs,
    defaultValue: option.label
  }) : option.label;
  const selected = typeof value === "string" ? value ? [value] : [] : [...value];
  const items = [
    ...scope.options.map((option) => option.value),
    ...selected.filter((key) => !scope.options.some((option) => option.value === key))
  ];
  const itemLabel = (key) => {
    const option = scope.options.find((item) => item.value === key);
    return option ? text(option) : key;
  };
  const locked = disabled || scope.selection === "single" && scope.options.some((option) => selected.includes(option.value) && option.removable === false);
  const summary = selected.length ? selected.map(itemLabel).join(", ") : t("management.selectRoles");
  return (0, import_jsx_runtime7.jsxs)("div", { className: "flex flex-col gap-2", children: [(0, import_jsx_runtime7.jsxs)(Label, { htmlFor: triggerId, children: [label, scope.requiredOnCreate ? " *" : ""] }), (0, import_jsx_runtime7.jsxs)(Combobox, { items, itemToStringLabel: itemLabel, multiple: scope.selection === "multiple", value: scope.selection === "single" ? selected[0] ?? null : selected, disabled: locked, onValueChange: (next) => {
    const proposed = next === null ? [] : typeof next === "string" ? [next] : next;
    if (scope.options.some((option) => selected.includes(option.value) && !proposed.includes(option.value) && option.removable === false || !selected.includes(option.value) && proposed.includes(option.value) && option.assignable === false))
      return;
    onChange(scope.selection === "single" ? proposed[0] ?? "" : proposed);
  }, children: [(0, import_jsx_runtime7.jsx)(ComboboxTrigger, { id: triggerId, "aria-label": label, "aria-invalid": Boolean(error), "aria-describedby": error ? `${triggerId}-error` : void 0, disabled: locked, render: (0, import_jsx_runtime7.jsx)(Button, { variant: "outline", className: "w-full justify-between font-normal" }), children: (0, import_jsx_runtime7.jsx)("span", { className: "min-w-0 truncate", title: summary, children: summary }) }), (0, import_jsx_runtime7.jsxs)(ComboboxContent, { children: [(0, import_jsx_runtime7.jsx)(ComboboxInput, { "aria-label": t("management.searchRoles"), placeholder: t("management.searchRoles"), showTrigger: false }), (0, import_jsx_runtime7.jsx)(ComboboxEmpty, { children: t("management.noRolesFound") }), (0, import_jsx_runtime7.jsx)(ComboboxList, { children: (key) => {
    const option = scope.options.find((item) => item.value === key);
    return (0, import_jsx_runtime7.jsx)(ComboboxItem, { value: key, disabled: selected.includes(key) ? (option == null ? void 0 : option.removable) === false : (option == null ? void 0 : option.assignable) === false, children: (0, import_jsx_runtime7.jsx)("span", { className: "min-w-0 whitespace-normal break-words", children: itemLabel(key) }) }, key);
  } })] })] }), scope.key === "app" && selected.length === 0 && (0, import_jsx_runtime7.jsx)("p", { className: "text-sm text-muted-foreground", children: t("management.noRoleAccess") })] });
}
function UserEditor() {
  var _a, _b, _c, _d;
  const { userId } = useParams();
  const creating = !userId;
  const { t } = useTranslation(USERS_NAMESPACE);
  const api = useApiClient();
  const toaster = useToaster();
  const client = (0, import_react4.useMemo)(() => new UsersClient(api), [api]);
  const navigate = useNavigate();
  const location = useLocation();
  const outlet = useOutletContext();
  const reloadParent = outlet && typeof outlet === "object" && typeof outlet.reload === "function" ? outlet.reload : void 0;
  const data = useListData(userId ? `users/${encodeURIComponent(userId)}` : "users/options");
  const missingRef = (0, import_react4.useRef)(void 0);
  (0, import_react4.useEffect)(() => {
    if (data.error instanceof ApiClientError && data.error.status === 404 && missingRef.current !== data.error) {
      missingRef.current = data.error;
      reloadParent == null ? void 0 : reloadParent();
    }
  }, [data.error, reloadParent]);
  const options = useListData("users/options");
  const canCreate = useUserPermission("create");
  const canAssign = useUserPermission("assign-role", userId ?? "*");
  const canUpdate = useUserPermission("update", userId ?? "*");
  const [draftFields, setDraftFields] = (0, import_react4.useState)();
  const initial = !creating ? (_a = data.data) == null ? void 0 : _a.data : void 0;
  const fields = draftFields ?? {
    name: (initial == null ? void 0 : initial.name) ?? "",
    username: (initial == null ? void 0 : initial.username) ?? "",
    email: (initial == null ? void 0 : initial.email) ?? "",
    password: ""
  };
  const [roleDraft, setRoleDraft] = (0, import_react4.useState)({});
  const defaults = creating ? Object.fromEntries((((_b = options.data) == null ? void 0 : _b.data.roleScopes) ?? []).filter((scope) => scope.defaultValue !== void 0).map((scope) => [scope.key, scope.defaultValue])) : {};
  const roles = { ...defaults, ...(initial == null ? void 0 : initial.roleScopes) ?? {}, ...roleDraft };
  const changedRoles = Object.fromEntries(Object.entries(roleDraft).filter(([key, value]) => JSON.stringify(value) !== JSON.stringify((initial == null ? void 0 : initial.roleScopes[key]) ?? (typeof value === "string" ? "" : []))));
  const removedRoles = (((_c = options.data) == null ? void 0 : _c.data.roleScopes) ?? []).flatMap((scope) => {
    const before = (initial == null ? void 0 : initial.roleScopes[scope.key]) ?? [];
    const after = roles[scope.key] ?? [];
    return (typeof before === "string" ? [before] : before).filter((key) => !(typeof after === "string" ? [after] : after).includes(key)).map((key) => {
      const option = scope.options.find((item) => item.value === key);
      return (option == null ? void 0 : option.labelI18nKey) ? t(option.labelI18nKey, {
        ns: option.labelI18nNs,
        defaultValue: option.label
      }) : (option == null ? void 0 : option.label) ?? key;
    });
  });
  const [confirmRoles, setConfirmRoles] = (0, import_react4.useState)(false);
  const formRef = (0, import_react4.useRef)(null);
  const [dirty, setDirty] = (0, import_react4.useState)(false);
  const { session } = useAuthentication();
  const submission = useSubmission({
    scope: `${session == null ? void 0 : session.user.id}:settings:user:${userId}`
  });
  const [requestBusy, setRequestBusy] = (0, import_react4.useState)(false);
  const busy = requestBusy || submission.submitting;
  const leave = usePageLeave(dirty, busy);
  const [error, setError] = (0, import_react4.useState)();
  const [serverErrors, setServerErrors] = (0, import_react4.useState)({});
  const [submitted, setSubmitted] = (0, import_react4.useState)(false);
  const listPath = useResolvedPath("..").pathname;
  const closeTo = { pathname: listPath, search: location.search };
  const fieldError = (name) => {
    if (!submitted)
      return;
    if (serverErrors[name])
      return serverErrors[name];
    if ((name === "name" || name === "password" && creating) && !fields[name].trim())
      return t("management.required");
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
      return t("management.invalidEmail");
    return;
  };
  const save = async (form, confirmed = false) => {
    var _a2, _b2, _c2, _d2;
    if (busy || !(creating ? canCreate && canAssign : canUpdate || canAssign))
      return;
    setSubmitted(true);
    if (!fields.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) || creating && !fields.password.trim()) {
      (_a2 = form.querySelector("input:invalid")) == null ? void 0 : _a2.focus();
      return;
    }
    if (data.error || data.loading || canAssign && (options.loading || options.error || !options.data))
      return;
    if (creating) {
      const missing = (((_b2 = options.data) == null ? void 0 : _b2.data.roleScopes) ?? []).filter((scope) => {
        var _a3;
        return scope.requiredOnCreate && !((_a3 = roles[scope.key]) == null ? void 0 : _a3.length);
      });
      if (missing.length) {
        setServerErrors(Object.fromEntries(missing.map((scope) => [scope.key, t("management.required")])));
        (_c2 = document.getElementById(`${formId}-roles-${encodeURIComponent(missing[0].key)}`)) == null ? void 0 : _c2.focus();
        return;
      }
    }
    if (!creating && !canUpdate && Object.keys(changedRoles).length === 0)
      return;
    if (!creating && removedRoles.length > 0 && !confirmed) {
      setConfirmRoles(true);
      return;
    }
    setRequestBusy(true);
    setError(void 0);
    setServerErrors({});
    try {
      const input = creating ? {
        ...fields,
        name: fields.name.trim(),
        email: fields.email.trim(),
        ...fields.username.trim() ? { username: fields.username.trim() } : { username: void 0 },
        roleScopes: roles
      } : {
        ...canUpdate ? {
          name: fields.name.trim(),
          email: fields.email.trim(),
          username: fields.username.trim() || null
        } : {},
        ...canAssign && Object.keys(changedRoles).length ? { roleScopes: changedRoles } : {}
      };
      const updated = await submission.run({ userId, creating, input }, (idempotencyKey) => creating ? client.create(input, idempotencyKey) : client.update(userId, input, idempotencyKey));
      if (!updated)
        return;
      setDirty(false);
      reloadParent == null ? void 0 : reloadParent(updated);
      toaster.show({
        type: "success",
        title: t(creating ? "management.created" : "management.saved", {
          name: fields.name
        })
      });
      setConfirmRoles(false);
      leave.allow();
      void navigate(closeTo, { replace: true });
    } catch (next) {
      setConfirmRoles(false);
      if (next instanceof ApiClientError && [
        "PASSWORD_TOO_SHORT",
        "PASSWORD_TOO_LONG",
        "USER_IDENTITY_CONFLICT"
      ].includes(next.reason ?? "")) {
        const field = next.reason === "USER_IDENTITY_CONFLICT" ? "email" : "password";
        setServerErrors({
          [field]: t(field === "password" ? "management.passwordPolicy" : "management.identityConflict")
        });
        (_d2 = form.querySelector(`[name="${field}"]`)) == null ? void 0 : _d2.focus();
      } else {
        setError(next);
      }
    } finally {
      setRequestBusy(false);
    }
  };
  const allowed = creating ? canCreate && canAssign : canUpdate || canAssign;
  const formId = creating ? "new-user" : "edit-user";
  const focusedRef = (0, import_react4.useRef)(false);
  (0, import_react4.useEffect)(() => {
    if (creating || data.loading || data.error || focusedRef.current)
      return;
    focusedRef.current = true;
    const frame = requestAnimationFrame(() => {
      var _a2;
      return (_a2 = document.getElementById(`${formId}-name`)) == null ? void 0 : _a2.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [creating, data.error, data.loading, formId]);
  const actions = (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [(0, import_jsx_runtime7.jsx)(Button, { variant: "outline", disabled: busy, onClick: () => void navigate(closeTo, { replace: true }), children: t("management.cancel") }), allowed && (0, import_jsx_runtime7.jsx)(PendingButton, { busy, pendingLabel: t("management.saving"), form: formId, type: "submit", disabled: busy || !creating && (!dirty || !canUpdate && Object.keys(changedRoles).length === 0) || Boolean(data.error) || !creating && (data.loading || canAssign && (options.loading || Boolean(options.error) || !options.data)) || creating && (options.loading || Boolean(options.error) || !options.data), children: t(creating ? "management.create" : "management.save") })] });
  const body = (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [(0, import_jsx_runtime7.jsx)(SettingsError, { error: data.error, retry: data.reload }), (0, import_jsx_runtime7.jsx)(SettingsError, { error: options.error, retry: options.reload }), !creating && data.loading ? (0, import_jsx_runtime7.jsx)(SettingsLoading, {}) : !data.error && (0, import_jsx_runtime7.jsxs)(FeedbackForm, { "aria-busy": busy, submitting: busy, error, errorContent: (0, import_jsx_runtime7.jsx)(SettingsError, { error, inline: true }), id: formId, ref: formRef, onSubmit: (event) => {
    event.preventDefault();
    void save(event.currentTarget);
  }, noValidate: true, className: "flex flex-col gap-4", children: [[
    "name",
    "username",
    "email",
    ...creating ? ["password"] : []
  ].map((name) => (0, import_jsx_runtime7.jsxs)("div", { className: "flex flex-col gap-2", children: [(0, import_jsx_runtime7.jsxs)(Label, { htmlFor: `${formId}-${name}`, children: [t(`management.${name}`), name !== "username" ? " *" : ""] }), (0, import_jsx_runtime7.jsx)(Input, { id: `${formId}-${name}`, name, required: name !== "username", type: name === "password" ? "password" : name === "email" ? "email" : "text", autoComplete: name === "password" ? "new-password" : "off", disabled: !(creating ? allowed : canUpdate) || busy, value: fields[name], "aria-invalid": Boolean(fieldError(name)), "aria-describedby": fieldError(name) ? `${formId}-${name}-error` : void 0, onChange: (event) => {
    setDraftFields(() => ({
      ...fields,
      [name]: event.target.value
    }));
    setServerErrors((old) => ({ ...old, [name]: "" }));
    setDirty(true);
  } }), fieldError(name) && (0, import_jsx_runtime7.jsx)("p", { "data-feedback-field-error": true, id: `${formId}-${name}-error`, className: "text-xs text-destructive", children: fieldError(name) })] }, name)), (_d = options.data) == null ? void 0 : _d.data.roleScopes.map((scope) => (0, import_jsx_runtime7.jsxs)("div", { children: [(0, import_jsx_runtime7.jsx)(RoleSelection, { scope, id: `${formId}-roles-${encodeURIComponent(scope.key)}`, error: serverErrors[scope.key], disabled: !canAssign || busy, value: roles[scope.key] ?? (scope.selection === "single" ? "" : []), onChange: (value) => {
    setRoleDraft((old) => ({ ...old, [scope.key]: value }));
    setServerErrors((old) => ({ ...old, [scope.key]: "" }));
    setDirty(true);
  } }), serverErrors[scope.key] && (0, import_jsx_runtime7.jsx)("p", { "data-feedback-field-error": true, id: `${formId}-roles-${encodeURIComponent(scope.key)}-error`, className: "text-xs text-destructive", children: serverErrors[scope.key] })] }, scope.key))] }), leave.dialog] });
  if (!creating)
    return (0, import_jsx_runtime7.jsxs)(RouteDrawer, { title: t("management.editUser"), description: initial == null ? void 0 : initial.name, closeTo, beforeClose: leave.guard, footer: actions, children: [body, (0, import_jsx_runtime7.jsx)(ConfirmAction, { open: confirmRoles, title: t("management.revokeRoleTitle", { name: fields.name }), description: `${t("management.revokeRoleHint")} ${removedRoles.join(", ")}`, confirmLabel: t("management.save"), busy, onCancel: () => setConfirmRoles(false), onConfirm: () => {
      if (formRef.current)
        void save(formRef.current, true);
    } })] });
  return (0, import_jsx_runtime7.jsx)(RouteDialog, { title: t("management.newUser"), closeTo, beforeClose: leave.guard, footer: actions, children: body });
}
function UserForm() {
  const { userId } = useParams();
  return (0, import_jsx_runtime7.jsx)(UserEditor, {}, userId ?? "$new");
}
var user_form_default = UserForm;

export {
  Combobox,
  ComboboxValue,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  useComboboxAnchor,
  RoleSelection,
  UserForm,
  user_form_default
};
//# sourceMappingURL=chunk-N3WQM74R.js.map
