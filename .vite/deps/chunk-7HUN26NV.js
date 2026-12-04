import {
  useAriaLabelledBy
} from "./chunk-L26RKDKD.js";
import {
  fieldValidityMapping,
  useFieldRootContext,
  useFormContext,
  useLabelableContext,
  useLabelableId,
  useRegisterFieldControl,
  useSetFieldFocused
} from "./chunk-NODYUJX3.js";
import {
  useValueChanged
} from "./chunk-LKK4IDOI.js";
import {
  useControlled
} from "./chunk-46SCIE4L.js";
import {
  useBaseUiId
} from "./chunk-EEA3677S.js";
import {
  visuallyHidden,
  visuallyHiddenInput
} from "./chunk-Y4YCJFYT.js";
import {
  createChangeEventDetails,
  reason_parts_exports
} from "./chunk-3F5WKFPA.js";
import {
  dispatchClickWithModifiers,
  useButton
} from "./chunk-W6Y7MVLX.js";
import {
  useIsoLayoutEffect
} from "./chunk-QSZXY45J.js";
import {
  EMPTY_OBJECT,
  useMergedRefs,
  useRenderElement
} from "./chunk-A24SJTFL.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __export,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/switch/index.parts.mjs
var index_parts_exports = {};
__export(index_parts_exports, {
  Root: () => SwitchRoot,
  Thumb: () => SwitchThumb
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/switch/root/SwitchRoot.mjs
var React2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/switch/root/SwitchRootContext.mjs
var React = __toESM(require_react(), 1);
var SwitchRootContext = React.createContext(void 0);
if (true) SwitchRootContext.displayName = "SwitchRootContext";
function useSwitchRootContext() {
  const context = React.useContext(SwitchRootContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: SwitchRootContext is missing. Switch parts must be placed within <Switch.Root>." : formatErrorMessage_default(63));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/switch/root/SwitchRootDataAttributes.mjs
var SwitchRootDataAttributes_exports = {};
__export(SwitchRootDataAttributes_exports, {
  checked: () => checked,
  dirty: () => dirty,
  disabled: () => disabled,
  filled: () => filled,
  focused: () => focused,
  invalid: () => invalid,
  readonly: () => readonly,
  required: () => required,
  touched: () => touched,
  unchecked: () => unchecked,
  valid: () => valid
});
var checked = "data-checked";
var unchecked = "data-unchecked";
var disabled = "data-disabled";
var readonly = "data-readonly";
var required = "data-required";
var valid = "data-valid";
var invalid = "data-invalid";
var touched = "data-touched";
var dirty = "data-dirty";
var filled = "data-filled";
var focused = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/switch/stateAttributesMapping.mjs
var stateAttributesMapping = {
  ...fieldValidityMapping,
  checked(value) {
    if (value) {
      return {
        [checked]: ""
      };
    }
    return {
      [unchecked]: ""
    };
  }
};

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/switch/root/SwitchRoot.mjs
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var SwitchRoot = React2.forwardRef(function SwitchRoot2(componentProps, forwardedRef) {
  const {
    checked: checkedProp,
    className,
    defaultChecked,
    "aria-labelledby": ariaLabelledByProp,
    form,
    id: idProp,
    inputRef: externalInputRef,
    name: nameProp,
    nativeButton = false,
    onCheckedChange,
    readOnly = false,
    required: required3 = false,
    disabled: disabledProp = false,
    render,
    uncheckedValue,
    value,
    style,
    ...elementProps
  } = componentProps;
  const {
    clearErrors
  } = useFormContext();
  const {
    state: fieldState,
    setTouched,
    setDirty,
    validityData,
    setFilled,
    validationMode,
    disabled: fieldDisabled,
    name: fieldName,
    validation
  } = useFieldRootContext();
  const {
    labelId
  } = useLabelableContext();
  const disabled3 = fieldDisabled || disabledProp;
  const name = fieldName ?? nameProp;
  const inputRef = React2.useRef(null);
  const handleInputRef = useMergedRefs(inputRef, externalInputRef, validation.inputRef);
  const switchRef = React2.useRef(null);
  const setFocused = useSetFieldFocused(disabled3, switchRef);
  const id = useBaseUiId();
  const controlId = useLabelableId({
    id: idProp
  });
  const hiddenInputId = nativeButton ? void 0 : controlId;
  const [checked3, setCheckedState] = useControlled({
    controlled: checkedProp,
    default: Boolean(defaultChecked),
    name: "Switch",
    state: "checked"
  });
  useRegisterFieldControl(switchRef, id, checked3, void 0, !disabled3, nameProp);
  useIsoLayoutEffect(() => {
    setFilled(checked3);
  }, [checked3, setFilled]);
  useValueChanged(checked3, () => {
    clearErrors(name);
    setDirty(checked3 !== validityData.initialValue);
    validation.change(checked3);
  });
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    disabled: disabled3,
    native: nativeButton
  });
  const ariaLabelledBy = useAriaLabelledBy(ariaLabelledByProp, labelId, inputRef, !nativeButton, hiddenInputId, elementProps["aria-label"]);
  const rootProps = {
    id: nativeButton ? controlId : id,
    role: "switch",
    "aria-checked": checked3,
    "aria-readonly": readOnly || void 0,
    "aria-required": required3 || void 0,
    "aria-labelledby": ariaLabelledBy,
    onFocus() {
      setFocused(true);
    },
    onBlur() {
      const element2 = inputRef.current;
      if (!element2 || disabled3) {
        return;
      }
      setTouched(true);
      setFocused(false);
      if (validationMode === "onBlur") {
        validation.commit(element2.checked);
      }
    },
    onClick(event) {
      if (readOnly || disabled3) {
        return;
      }
      event.preventDefault();
      const input = inputRef.current;
      if (!input) {
        return;
      }
      dispatchClickWithModifiers(input, event);
    }
  };
  const inputProps = {
    ...validation.getValidationProps(disabled3),
    checked: checked3,
    disabled: disabled3,
    form,
    id: hiddenInputId,
    name,
    required: required3,
    style: name ? visuallyHiddenInput : visuallyHidden,
    tabIndex: -1,
    type: "checkbox",
    "aria-hidden": true,
    ref: handleInputRef,
    onChange(event) {
      if (event.nativeEvent.defaultPrevented) {
        return;
      }
      if (readOnly) {
        event.preventDefault();
        return;
      }
      const nextChecked = event.currentTarget.checked;
      const eventDetails = createChangeEventDetails(reason_parts_exports.none, event.nativeEvent);
      onCheckedChange == null ? void 0 : onCheckedChange(nextChecked, eventDetails);
      if (eventDetails.isCanceled) {
        return;
      }
      setCheckedState(nextChecked);
    },
    onClick(event) {
      event.stopPropagation();
    },
    onFocus() {
      var _a;
      (_a = switchRef.current) == null ? void 0 : _a.focus();
    },
    // React <19 sets an empty value if `undefined` is passed explicitly
    // To avoid this, we only set the value if it's defined
    ...value !== void 0 ? {
      value
    } : EMPTY_OBJECT
  };
  const state = React2.useMemo(() => ({
    ...fieldState,
    checked: checked3,
    disabled: disabled3,
    readOnly,
    required: required3
  }), [fieldState, checked3, disabled3, readOnly, required3]);
  const element = useRenderElement("span", componentProps, {
    state,
    ref: [forwardedRef, switchRef, buttonRef],
    props: [rootProps, elementProps, getButtonProps, (props) => validation.getValidationProps(disabled3, props)],
    stateAttributesMapping
  });
  return (0, import_jsx_runtime.jsxs)(SwitchRootContext.Provider, {
    value: state,
    children: [element, !checked3 && name && uncheckedValue !== void 0 && (0, import_jsx_runtime.jsx)("input", {
      type: "hidden",
      form,
      name,
      value: uncheckedValue,
      disabled: disabled3
    }), (0, import_jsx_runtime.jsx)("input", {
      ...inputProps,
      suppressHydrationWarning: true
    })]
  });
});
if (true) SwitchRoot.displayName = "SwitchRoot";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/switch/thumb/SwitchThumb.mjs
var React3 = __toESM(require_react(), 1);
var SwitchThumb = React3.forwardRef(function SwitchThumb2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const state = useSwitchRootContext();
  return useRenderElement("span", componentProps, {
    state,
    ref: forwardedRef,
    stateAttributesMapping,
    props: elementProps
  });
});
if (true) SwitchThumb.displayName = "SwitchThumb";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/switch/thumb/SwitchThumbDataAttributes.mjs
var SwitchThumbDataAttributes_exports = {};
__export(SwitchThumbDataAttributes_exports, {
  checked: () => checked2,
  dirty: () => dirty2,
  disabled: () => disabled2,
  filled: () => filled2,
  focused: () => focused2,
  invalid: () => invalid2,
  readonly: () => readonly2,
  required: () => required2,
  touched: () => touched2,
  unchecked: () => unchecked2,
  valid: () => valid2
});
var checked2 = "data-checked";
var unchecked2 = "data-unchecked";
var disabled2 = "data-disabled";
var readonly2 = "data-readonly";
var required2 = "data-required";
var valid2 = "data-valid";
var invalid2 = "data-invalid";
var touched2 = "data-touched";
var dirty2 = "data-dirty";
var filled2 = "data-filled";
var focused2 = "data-focused";

export {
  index_parts_exports
};
//# sourceMappingURL=chunk-7HUN26NV.js.map
