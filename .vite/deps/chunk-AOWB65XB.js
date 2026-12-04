import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger
} from "./chunk-VTCUXQML.js";
import {
  Button,
  Input,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "./chunk-J7DYEUUH.js";
import {
  CUSTOM_FILTER,
  configurationLocked,
  filterKey,
  permissionFilterFieldLabel
} from "./chunk-AASDBMAI.js";
import {
  cn
} from "./chunk-EYDVHQZ3.js";
import {
  FormFeedback,
  formFeedbackErrors
} from "./chunk-6C2YBHAY.js";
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

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/feedback-form.js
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
  const { t } = useTranslation();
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
      const read2 = valuesRef.current;
      return read2 ? !sameFormValues(read2(), savedValuesRef.current) : false;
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

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/permission-filters.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/permission-filter.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);
var operators = [
  "$eq",
  "$ne",
  "$includes",
  "$gt",
  "$gte",
  "$lt",
  "$lte",
  "$empty",
  "$notEmpty"
];
function unary(operator) {
  return operator === "$empty" || operator === "$notEmpty";
}
function numeric(operator) {
  return ["$gt", "$gte", "$lt", "$lte"].includes(operator);
}
function read(value) {
  if (!value || typeof value !== "object")
    return void 0;
  const root = value;
  const items = root.kind === "condition" ? [value] : root.kind === "group" && (root.logic === "and" || root.logic === "or") && Array.isArray(root.items) ? root.items : void 0;
  if (!(items == null ? void 0 : items.length) || items.length > 20)
    return void 0;
  const rows = [];
  for (const item of items) {
    if (!item || typeof item !== "object")
      return void 0;
    const node = item;
    if (node.kind !== "condition" || !Array.isArray(node.path) || node.path.length !== 1 || typeof node.path[0] !== "string" || typeof node.operator !== "string" || !operators.includes(node.operator) || !unary(node.operator) && !["string", "number", "boolean"].includes(typeof node.value))
      return void 0;
    rows.push({
      id: rows.length,
      field: node.path[0],
      operator: node.operator,
      type: typeof node.value === "number" ? "number" : typeof node.value === "boolean" ? "boolean" : "text",
      value: typeof node.value === "string" ? node.value : typeof node.value === "number" || typeof node.value === "boolean" ? String(node.value) : ""
    });
  }
  return { logic: root.logic === "or" ? "or" : "and", rows };
}
function Choice({ label, items, value, onChange }) {
  return (0, import_jsx_runtime2.jsxs)(Select, { items, value, onValueChange: (next) => {
    if (next !== null)
      onChange(next);
  }, children: [(0, import_jsx_runtime2.jsx)(SelectTrigger, { size: "sm", className: "w-full", "aria-label": label, children: (0, import_jsx_runtime2.jsx)(SelectValue, {}) }), (0, import_jsx_runtime2.jsx)(SelectContent, { className: "w-auto max-w-[min(var(--container-sm),var(--available-width))] min-w-(--anchor-width) [&_[data-slot=select-item]>:first-child]:whitespace-normal", children: (0, import_jsx_runtime2.jsx)(SelectGroup, { children: items.map((item) => (0, import_jsx_runtime2.jsx)(SelectItem, { value: item.value, children: item.label }, item.value)) }) })] });
}
function FilterDraft({ value, fields, labels: w, onApply, onCancel }) {
  const [initial] = (0, import_react2.useState)(() => read(value));
  const empty = () => {
    var _a;
    return {
      id: 0,
      field: ((_a = fields[0]) == null ? void 0 : _a.value) ?? "",
      operator: "$eq",
      type: "text",
      value: ""
    };
  };
  const [advanced, setAdvanced] = (0, import_react2.useState)(value !== void 0 && !initial);
  const [logic, setLogic] = (0, import_react2.useState)((initial == null ? void 0 : initial.logic) ?? "and");
  const [rows, setRows] = (0, import_react2.useState)(() => (initial == null ? void 0 : initial.rows) ?? [empty()]);
  const [nextId, setNextId] = (0, import_react2.useState)(rows.length);
  const id = (0, import_react2.useId)();
  const addRef = (0, import_react2.useRef)(null);
  const update = (rowId, patch) => setRows((current) => current.map((row) => row.id === rowId ? { ...row, ...patch } : row));
  const valid = !advanced && rows.length > 0 && rows.every((row) => fields.some((field) => field.value === row.field) && (unary(row.operator) || row.value.trim() !== "" && (row.type !== "number" || Number.isFinite(Number(row.value))) && (row.type !== "boolean" || ["true", "false"].includes(row.value))));
  return (0, import_jsx_runtime2.jsxs)("div", { className: "flex min-h-0 flex-col gap-3", onKeyDown: (event) => {
    if (event.key === "Enter" && !event.nativeEvent.isComposing && event.target instanceof HTMLInputElement)
      event.preventDefault();
  }, children: [advanced ? (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col gap-3", children: [(0, import_jsx_runtime2.jsx)("p", { className: "text-sm text-muted-foreground", children: w.advanced }), (0, import_jsx_runtime2.jsx)(Button, { type: "button", variant: "outline", size: "sm", onClick: () => {
    setAdvanced(false);
    setRows([empty()]);
    setNextId(1);
  }, children: w.reconfigure })] }) : (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [(0, import_jsx_runtime2.jsx)(Choice, { label: w.title, value: logic, items: [
    { value: "and", label: w.all },
    { value: "or", label: w.any }
  ], onChange: (value2) => setLogic(value2 === "or" ? "or" : "and") }), (0, import_jsx_runtime2.jsx)("div", { className: "flex min-h-0 flex-col gap-3 overflow-y-auto", children: rows.map((row, index) => (0, import_jsx_runtime2.jsxs)("fieldset", { className: "flex flex-col gap-2 rounded-lg border p-3", children: [(0, import_jsx_runtime2.jsx)("legend", { className: "sr-only", children: `${w.field} ${index + 1}` }), (0, import_jsx_runtime2.jsxs)("div", { className: "grid grid-cols-1 gap-2 sm:grid-cols-2", children: [(0, import_jsx_runtime2.jsx)(Choice, { label: `${w.field} ${index + 1}`, items: fields, value: row.field, onChange: (field) => update(row.id, { field }) }), (0, import_jsx_runtime2.jsx)(Choice, { label: `${w.operator} ${index + 1}`, items: operators.map((value2) => ({
    value: value2,
    label: w.operators[value2] ?? value2
  })), value: row.operator, onChange: (operator) => update(row.id, {
    operator,
    ...numeric(operator) ? { type: "number" } : operator === "$includes" ? { type: "text" } : {}
  }) }), !unary(row.operator) && (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [["$eq", "$ne"].includes(row.operator) && (0, import_jsx_runtime2.jsx)(Choice, { label: `${w.valueType} ${index + 1}`, items: [
    { value: "text", label: w.text },
    { value: "number", label: w.number },
    { value: "boolean", label: w.boolean }
  ], value: row.type, onChange: (type) => update(row.id, { type, value: "" }) }), row.type === "boolean" ? (0, import_jsx_runtime2.jsx)(Choice, { label: `${w.value} ${index + 1}`, items: [
    { value: "true", label: w.true },
    { value: "false", label: w.false }
  ], value: row.value, onChange: (value2) => update(row.id, { value: value2 }) }) : (0, import_jsx_runtime2.jsx)(Input, { "aria-label": `${w.value} ${index + 1}`, "aria-describedby": `${id}-validation`, placeholder: w.value, value: row.value, inputMode: row.type === "number" ? "decimal" : "text", onChange: (event) => update(row.id, { value: event.target.value }) })] })] }), (0, import_jsx_runtime2.jsx)("div", { className: "flex justify-end", children: (0, import_jsx_runtime2.jsx)(Button, { type: "button", variant: "ghost", size: "sm", onClick: () => {
    setRows((current) => current.filter((item) => item.id !== row.id));
    queueMicrotask(() => {
      var _a;
      return (_a = addRef.current) == null ? void 0 : _a.focus();
    });
  }, children: w.remove }) })] }, row.id)) }), (0, import_jsx_runtime2.jsx)(Button, { ref: addRef, type: "button", variant: "outline", size: "sm", disabled: rows.length >= 20, onClick: () => {
    setRows((current) => [...current, { ...empty(), id: nextId }]);
    setNextId((current) => current + 1);
  }, children: w.add }), rows.length >= 20 && (0, import_jsx_runtime2.jsx)("p", { className: "text-xs text-muted-foreground", children: w.limit }), !valid && (0, import_jsx_runtime2.jsx)("p", { id: `${id}-validation`, className: "text-sm text-muted-foreground", children: w.invalid })] }), (0, import_jsx_runtime2.jsxs)("div", { className: "flex shrink-0 justify-end gap-2 border-t pt-3", children: [(0, import_jsx_runtime2.jsx)(Button, { type: "button", variant: "outline", size: "sm", onClick: onCancel, children: w.cancel }), (0, import_jsx_runtime2.jsx)(Button, { type: "button", size: "sm", disabled: !valid, onClick: () => onApply({
    kind: "group",
    logic,
    items: rows.map((row) => ({
      kind: "condition",
      path: [row.field],
      operator: row.operator,
      ...unary(row.operator) ? {} : {
        value: row.type === "number" ? Number(row.value) : row.type === "boolean" ? row.value === "true" : row.value
      }
    }))
  }), children: w.apply })] })] });
}
function permissionFilterSummary(value, fields, labels) {
  if (value === void 0 || value === null)
    return void 0;
  const parsed = read(value);
  if (!parsed)
    return labels.advanced;
  const rows = parsed.rows.map((row) => {
    var _a;
    return [
      ((_a = fields.find((field) => field.value === row.field)) == null ? void 0 : _a.label) ?? row.field,
      labels.operators[row.operator] ?? row.operator,
      ...unary(row.operator) ? [] : [
        row.type === "boolean" ? row.value === "true" ? labels.true : labels.false : row.value
      ]
    ].join(" ");
  });
  return rows.length > 1 ? `${parsed.logic === "or" ? labels.any : labels.all}: ${rows.join("; ")}` : rows[0];
}
function PermissionFilter({ open, onOpenChange, value, fields, labels, disabled = false, onApply }) {
  const summary = permissionFilterSummary(value, fields, labels);
  return (0, import_jsx_runtime2.jsxs)("span", { className: "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1", children: [(0, import_jsx_runtime2.jsxs)(Popover, { open: open && !disabled, onOpenChange, children: [(0, import_jsx_runtime2.jsx)(PopoverTrigger, { render: (0, import_jsx_runtime2.jsx)(Button, { type: "button", variant: "outline", size: "sm", className: "h-6 px-2 text-xs", disabled }), children: labels.configure }), (0, import_jsx_runtime2.jsxs)(PopoverContent, { align: "start", className: "flex max-h-[min(36rem,var(--available-height))] w-xl max-w-(--available-width) flex-col gap-3 p-4", children: [(0, import_jsx_runtime2.jsx)(PopoverTitle, { children: labels.title }), (0, import_jsx_runtime2.jsx)(PopoverDescription, { children: labels.description }), open && !disabled && (0, import_jsx_runtime2.jsx)(FilterDraft, { value, fields, labels, onCancel: () => onOpenChange(false), onApply: (filter) => {
    onApply(filter);
    onOpenChange(false);
  } })] })] }), summary && !(open && !disabled) && (0, import_jsx_runtime2.jsx)("span", { "data-slot": "permission-filter-summary", className: "min-w-0 text-xs break-words text-muted-foreground", children: summary })] });
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/settings/permission-filters.js
function withPermissionFilters(objects, workspace, draft, filters, text, editing, setEditing, onApply, disabled, selection) {
  var _a;
  const labels = permissionFilterLabels(text);
  const customLabel = (_a = objects.flatMap((object) => object.actions).flatMap((action) => action.scopes ?? []).flatMap((slot) => slot.options ?? []).find((option) => option.value === CUSTOM_FILTER)) == null ? void 0 : _a.label;
  return objects.map((object) => ({
    ...object,
    actions: object.actions.map((action) => {
      const binding = workspace.bindings.get(action.id);
      if (!action.scopes || !binding)
        return action;
      return {
        ...action,
        scopes: action.scopes.map((slot) => {
          var _a2, _b, _c;
          if (((_b = (_a2 = draft[action.id]) == null ? void 0 : _a2.scopes) == null ? void 0 : _b[slot.id]) !== CUSTOM_FILTER)
            return slot;
          const key = filterKey(action.id, slot.id);
          const scope = binding.scopes.find((item) => item.key === slot.id);
          return {
            ...slot,
            // A slot holding a custom filter its options do not list, such as a follower whose View is off, reads it
            // by name rather than by its key.
            ...((_c = slot.options) == null ? void 0 : _c.length) && customLabel && !slot.options.some((option) => option.value === CUSTOM_FILTER) ? {
              options: [
                ...slot.options,
                { value: CUSTOM_FILTER, label: customLabel }
              ]
            } : {},
            configuration: (0, import_jsx_runtime3.jsx)(PermissionFilter, {
              open: editing === key,
              onOpenChange: (open) => setEditing(open ? key : void 0),
              value: filters[key],
              fields: ((scope == null ? void 0 : scope.fields) ?? []).map((field) => ({
                value: field,
                label: permissionFilterFieldLabel((scope == null ? void 0 : scope.collection) ?? "", field, text, selection)
              })),
              labels,
              // A follower's stored filter shows its summary; its scope is set by picking from its options.
              disabled: disabled || configurationLocked(object, slot, objects),
              onApply: (filter) => onApply(action.id, slot.id, filter)
            })
          };
        })
      };
    })
  }));
}
function permissionFilterLabels(text) {
  return {
    limit: text("settings.permissionFilter.limit"),
    configure: text("settings.permissionFilter.configure"),
    title: text("settings.permissionFilter.title"),
    description: text("settings.permissionFilter.description"),
    all: text("settings.permissionFilter.all"),
    any: text("settings.permissionFilter.any"),
    field: text("settings.permissionFilter.field"),
    operator: text("settings.permissionFilter.operator"),
    valueType: text("settings.permissionFilter.valueType"),
    value: text("settings.permissionFilter.value"),
    text: text("settings.permissionFilter.text"),
    number: text("settings.permissionFilter.number"),
    boolean: text("settings.permissionFilter.boolean"),
    true: text("settings.permissionFilter.true"),
    false: text("settings.permissionFilter.false"),
    add: text("settings.permissionFilter.add"),
    remove: text("settings.permissionFilter.remove"),
    cancel: text("settings.permissionFilter.cancel"),
    apply: text("settings.permissionFilter.apply"),
    invalid: text("settings.permissionFilter.invalid"),
    advanced: text("settings.permissionFilter.advanced"),
    reconfigure: text("settings.permissionFilter.reconfigure"),
    operators: Object.fromEntries([
      "$eq",
      "$ne",
      "$includes",
      "$gt",
      "$gte",
      "$lt",
      "$lte",
      "$empty",
      "$notEmpty"
    ].map((key) => [key, text(`settings.permissionFilter.operators.${key}`)]))
  };
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/data-table/use-is-phone.js
var import_react3 = __toESM(require_react(), 1);
var PHONE_QUERY = "(max-width: 767px)";
function phoneMedia() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia(PHONE_QUERY) : void 0;
}
function useIsPhone(enabled) {
  const subscribe = (0, import_react3.useCallback)((onChange) => {
    const media = enabled ? phoneMedia() : void 0;
    if (typeof (media == null ? void 0 : media.addEventListener) !== "function")
      return () => {
      };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [enabled]);
  return (0, import_react3.useSyncExternalStore)(subscribe, () => {
    var _a;
    return enabled && ((_a = phoneMedia()) == null ? void 0 : _a.matches) === true;
  }, () => false);
}

// node_modules/.pnpm/@nocobase+app-plugin-authorization@1.0.0-beta.44_d66a30bf91df751ca9ad4a932c50c26f/node_modules/@nocobase/app-plugin-authorization/dist/client/components/ui/table.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
function Table({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("div", { "data-slot": "table-container", className: "relative w-full overflow-x-auto", children: (0, import_jsx_runtime4.jsx)("table", { "data-slot": "table", className: cn("w-full caption-bottom text-sm", className), ...props }) });
}
function TableHeader({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("thead", { "data-slot": "table-header", className: cn("[&_tr]:border-b", className), ...props });
}
function TableBody({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("tbody", { "data-slot": "table-body", className: cn("[&_tr:last-child]:border-0", className), ...props });
}
function TableRow({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("tr", { "data-slot": "table-row", className: cn("border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted", className), ...props });
}
function TableHead({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("th", { "data-slot": "table-head", className: cn("h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0", className), ...props });
}
function TableCell({ className, ...props }) {
  return (0, import_jsx_runtime4.jsx)("td", { "data-slot": "table-cell", className: cn("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0", className), ...props });
}

export {
  FeedbackForm,
  useIsPhone,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  PermissionFilter,
  withPermissionFilters,
  permissionFilterLabels
};
//# sourceMappingURL=chunk-AOWB65XB.js.map
