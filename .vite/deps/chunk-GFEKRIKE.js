import {
  ACTIVE_COMPOSITE_ITEM,
  CompositeRoot
} from "./chunk-BOCVUING.js";
import {
  CompositeItem
} from "./chunk-TZHG5GQ5.js";
import {
  isEligibleInput,
  useFieldsetRootContext
} from "./chunk-2BD7M7UY.js";
import {
  useFieldItemContext
} from "./chunk-GOXAOSQH.js";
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
  serializeValue
} from "./chunk-OF6TMT5X.js";
import {
  SHIFT
} from "./chunk-ZEFR6O4P.js";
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
  contains
} from "./chunk-TIW5G2LZ.js";
import {
  TransitionStatusDataAttributes_exports,
  transitionStatusMapping,
  useOpenChangeComplete,
  useTransitionStatus
} from "./chunk-4UHXERBE.js";
import {
  createChangeEventDetails,
  reason_parts_exports
} from "./chunk-3F5WKFPA.js";
import {
  dispatchClickWithModifiers,
  useButton
} from "./chunk-W6Y7MVLX.js";
import {
  useIsoLayoutEffect,
  useStableCallback
} from "./chunk-QSZXY45J.js";
import {
  EMPTY_OBJECT,
  NOOP,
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

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/radio/index.parts.mjs
var index_parts_exports = {};
__export(index_parts_exports, {
  Indicator: () => RadioIndicator,
  Root: () => RadioRoot
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/radio/root/RadioRoot.mjs
var React3 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/radio/root/RadioRootDataAttributes.mjs
var RadioRootDataAttributes_exports = {};
__export(RadioRootDataAttributes_exports, {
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

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/radio/utils/stateAttributesMapping.mjs
var stateAttributesMapping = {
  checked(value) {
    if (value) {
      return {
        [checked]: ""
      };
    }
    return {
      [unchecked]: ""
    };
  },
  ...transitionStatusMapping,
  ...fieldValidityMapping
};

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/radio-group/RadioGroupContext.mjs
var React = __toESM(require_react(), 1);
var RadioGroupContext = React.createContext(void 0);
if (true) RadioGroupContext.displayName = "RadioGroupContext";
function useRadioGroupContext() {
  return React.useContext(RadioGroupContext);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/radio/root/RadioRootContext.mjs
var React2 = __toESM(require_react(), 1);
var RadioRootContext = React2.createContext(void 0);
if (true) RadioRootContext.displayName = "RadioRootContext";
function useRadioRootContext() {
  const value = React2.useContext(RadioRootContext);
  if (value === void 0) {
    throw new Error(true ? "Base UI: RadioRootContext is missing. Radio parts must be placed within <Radio.Root>." : formatErrorMessage_default(52));
  }
  return value;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/radio/root/RadioRoot.mjs
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var RadioRoot = React3.forwardRef(function RadioRoot2(componentProps, forwardedRef) {
  const {
    render,
    className,
    disabled: disabledProp = false,
    readOnly: readOnlyProp = false,
    required: requiredProp = false,
    "aria-labelledby": ariaLabelledByProp,
    value,
    inputRef: inputRefProp,
    nativeButton = false,
    id: idProp,
    style,
    ...elementProps
  } = componentProps;
  const groupContext = useRadioGroupContext();
  const {
    disabled: disabledGroup,
    readOnly: readOnlyGroup,
    required: requiredGroup,
    form: formGroup,
    checkedValue,
    touched: touched3 = false,
    validation,
    name,
    setCheckedValue = NOOP,
    setTouched = NOOP,
    registerInputRef = NOOP
  } = groupContext ?? {};
  const {
    setTouched: setFieldTouched,
    setFilled,
    state: fieldState,
    disabled: fieldDisabled
  } = useFieldRootContext();
  const fieldItemContext = useFieldItemContext();
  const {
    labelId,
    getDescriptionProps
  } = useLabelableContext();
  const disabled4 = fieldDisabled || fieldItemContext.disabled || disabledGroup || disabledProp;
  const readOnly = readOnlyGroup || readOnlyProp;
  const required3 = requiredGroup || requiredProp;
  const form = formGroup;
  const checked3 = groupContext ? checkedValue === value : value === "";
  const radioRef = React3.useRef(null);
  const setFieldFocused = useSetFieldFocused(disabled4, radioRef);
  const inputRef = React3.useRef(null);
  const registerFieldInput = validation == null ? void 0 : validation.registerInput;
  const registerInput = React3.useCallback((element2) => registerFieldInput == null ? void 0 : registerFieldInput(element2, {
    controlRef: radioRef,
    value: void 0
  }), [registerFieldInput]);
  const mergedInputRef = useMergedRefs(inputRefProp, inputRef, registerInputRef, registerInput);
  useIsoLayoutEffect(() => {
    var _a;
    if ((_a = inputRef.current) == null ? void 0 : _a.checked) {
      setFilled(true);
    }
  }, [setFilled]);
  useIsoLayoutEffect(() => {
    if (!inputRef.current) {
      return;
    }
    if (disabled4 && checked3) {
      registerInputRef(null);
      return;
    }
    registerInputRef(inputRef.current);
  }, [checked3, disabled4, registerInputRef]);
  const id = useBaseUiId();
  const inputId = useLabelableId({
    id: idProp
  });
  const hiddenInputId = nativeButton ? void 0 : inputId;
  const ariaLabelledBy = useAriaLabelledBy(ariaLabelledByProp, labelId, inputRef, !nativeButton, hiddenInputId, elementProps["aria-label"]);
  const rootProps = {
    role: "radio",
    "aria-checked": checked3,
    "aria-labelledby": ariaLabelledBy,
    [ACTIVE_COMPOSITE_ITEM]: checked3 ? "" : void 0,
    id: nativeButton ? inputId : id,
    onKeyDown(event) {
      if (event.key === "Enter") {
        event.preventDefault();
      }
    },
    onClick(event) {
      if (event.defaultPrevented || disabled4 || readOnly) {
        return;
      }
      event.preventDefault();
      const input = inputRef.current;
      if (!input) {
        return;
      }
      dispatchClickWithModifiers(input, event);
    },
    onFocus(event) {
      var _a;
      setFieldFocused(true);
      if (event.defaultPrevented || disabled4 || readOnly || !touched3) {
        return;
      }
      (_a = inputRef.current) == null ? void 0 : _a.click();
      setTouched(false);
    },
    onBlur() {
      if (!groupContext) {
        setFieldFocused(false);
      }
    }
  };
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    disabled: disabled4,
    native: nativeButton,
    composite: false
  });
  const inputProps = {
    type: "radio",
    ref: mergedInputRef,
    form,
    id: hiddenInputId,
    name,
    tabIndex: -1,
    style: name ? visuallyHiddenInput : visuallyHidden,
    "aria-hidden": true,
    ...value !== void 0 ? {
      value: serializeValue(value)
    } : EMPTY_OBJECT,
    disabled: disabled4,
    checked: checked3,
    required: required3,
    readOnly,
    onChange(event) {
      if (event.nativeEvent.defaultPrevented) {
        return;
      }
      if (disabled4 || readOnly || value === void 0) {
        return;
      }
      const details = createChangeEventDetails(reason_parts_exports.none, event.nativeEvent);
      setCheckedValue(value, details);
      if (details.isCanceled) {
        return;
      }
      setFieldTouched(true);
    },
    onClick(event) {
      event.stopPropagation();
    },
    onFocus() {
      var _a;
      (_a = radioRef.current) == null ? void 0 : _a.focus();
    }
  };
  const state = React3.useMemo(() => ({
    ...fieldState,
    required: required3,
    disabled: disabled4,
    readOnly,
    checked: checked3
  }), [fieldState, disabled4, readOnly, checked3, required3]);
  const contextValue = state;
  const isRadioGroup = groupContext !== void 0;
  const refs = [forwardedRef, radioRef, buttonRef];
  const props = [rootProps, elementProps, getButtonProps, getDescriptionProps, validation ? (validationProps) => validation.getValidationProps(disabled4, validationProps) : EMPTY_OBJECT];
  const element = useRenderElement("span", componentProps, {
    enabled: !isRadioGroup,
    state,
    ref: refs,
    props,
    stateAttributesMapping
  });
  return (0, import_jsx_runtime.jsxs)(RadioRootContext.Provider, {
    value: contextValue,
    children: [isRadioGroup ? (0, import_jsx_runtime.jsx)(CompositeItem, {
      tag: "span",
      render,
      className,
      style,
      state,
      refs,
      props,
      stateAttributesMapping
    }) : element, (0, import_jsx_runtime.jsx)("input", {
      ...inputProps,
      suppressHydrationWarning: true
    })]
  });
});
if (true) RadioRoot.displayName = "RadioRoot";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/radio/indicator/RadioIndicator.mjs
var React4 = __toESM(require_react(), 1);
var RadioIndicator = React4.forwardRef(function RadioIndicator2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    keepMounted = false,
    ...elementProps
  } = componentProps;
  const rootState = useRadioRootContext();
  const rendered = rootState.checked;
  const {
    mounted,
    transitionStatus,
    setMounted
  } = useTransitionStatus(rendered);
  const state = {
    ...rootState,
    transitionStatus
  };
  const indicatorRef = React4.useRef(null);
  const shouldRender = keepMounted || mounted;
  const element = useRenderElement("span", componentProps, {
    ref: [forwardedRef, indicatorRef],
    state,
    props: elementProps,
    stateAttributesMapping
  });
  useOpenChangeComplete({
    batch: true,
    enabled: !rendered,
    open: rendered,
    ref: indicatorRef,
    onComplete() {
      if (!rendered) {
        setMounted(false);
      }
    }
  });
  if (!shouldRender) {
    return null;
  }
  return element;
});
if (true) RadioIndicator.displayName = "RadioIndicator";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/radio/indicator/RadioIndicatorDataAttributes.mjs
var RadioIndicatorDataAttributes_exports = {};
__export(RadioIndicatorDataAttributes_exports, {
  checked: () => checked2,
  dirty: () => dirty2,
  disabled: () => disabled2,
  endingStyle: () => endingStyle,
  filled: () => filled2,
  focused: () => focused2,
  invalid: () => invalid2,
  readonly: () => readonly2,
  required: () => required2,
  startingStyle: () => startingStyle,
  touched: () => touched2,
  unchecked: () => unchecked2,
  valid: () => valid2
});
var checked2 = "data-checked";
var unchecked2 = "data-unchecked";
var disabled2 = "data-disabled";
var readonly2 = "data-readonly";
var required2 = "data-required";
var startingStyle = TransitionStatusDataAttributes_exports.startingStyle;
var endingStyle = TransitionStatusDataAttributes_exports.endingStyle;
var valid2 = "data-valid";
var invalid2 = "data-invalid";
var touched2 = "data-touched";
var dirty2 = "data-dirty";
var filled2 = "data-filled";
var focused2 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/radio-group/RadioGroup.mjs
var React5 = __toESM(require_react(), 1);
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var MODIFIER_KEYS = [SHIFT];
var RadioGroup = React5.forwardRef(function RadioGroup2(componentProps, forwardedRef) {
  const {
    render,
    className,
    disabled: disabledProp,
    readOnly,
    required: required3,
    onValueChange: onValueChangeProp,
    value: externalValue,
    defaultValue,
    form,
    name: nameProp,
    inputRef: inputRefProp,
    id: idProp,
    style,
    ...elementProps
  } = componentProps;
  const {
    setTouched: setFieldTouched,
    setFocused,
    validationMode,
    name: fieldName,
    disabled: fieldDisabled,
    state: fieldState,
    validation,
    setDirty,
    setFilled,
    validityData
  } = useFieldRootContext();
  const {
    labelId
  } = useLabelableContext();
  const {
    clearErrors,
    elementRef
  } = useFormContext();
  const fieldsetContext = useFieldsetRootContext(true);
  const disabled4 = fieldDisabled || disabledProp;
  const name = fieldName ?? nameProp;
  const id = useBaseUiId(idProp);
  const [checkedValue, setCheckedValueUnwrapped] = useControlled({
    controlled: externalValue,
    default: defaultValue,
    name: "RadioGroup",
    state: "value"
  });
  const [touched3, setTouched] = React5.useState(false);
  const setCheckedValue = useStableCallback((value, eventDetails) => {
    onValueChangeProp == null ? void 0 : onValueChangeProp(value, eventDetails);
    if (eventDetails.isCanceled) {
      return;
    }
    setCheckedValueUnwrapped(value);
  });
  const getInputControl = validation.getInputControl;
  const controlRef = React5.useMemo(() => ({
    get current() {
      return getInputControl();
    }
  }), [getInputControl]);
  const groupInputRef = React5.useRef(null);
  const firstEnabledInputRef = React5.useRef(null);
  const mergedInputRef = useMergedRefs(groupInputRef, inputRefProp);
  const lastAppliedInputRef = React5.useRef(mergedInputRef);
  const setInputRef = useStableCallback((hiddenInput) => {
    if (groupInputRef.current === hiddenInput && lastAppliedInputRef.current === mergedInputRef) {
      return;
    }
    lastAppliedInputRef.current = mergedInputRef;
    void (mergedInputRef == null ? void 0 : mergedInputRef(hiddenInput));
  });
  useIsoLayoutEffect(() => {
    setInputRef(groupInputRef.current);
  }, [mergedInputRef, setInputRef]);
  const registerInputRef = useStableCallback((input) => {
    if (!input) {
      return void 0;
    }
    if (!input.disabled) {
      if (!firstEnabledInputRef.current) {
        firstEnabledInputRef.current = input;
      }
      const currentInput = groupInputRef.current;
      if (input.checked || currentInput == null || currentInput.disabled) {
        setInputRef(input);
      }
    }
    return () => {
      if (firstEnabledInputRef.current === input) {
        firstEnabledInputRef.current = null;
      }
      if (groupInputRef.current === input) {
        setInputRef(null);
      }
    };
  });
  const getFormValue = useStableCallback(() => {
    const formElement = elementRef.current;
    if (!formElement) {
      return checkedValue ?? null;
    }
    for (const input of validation.registeredInputs.keys()) {
      if (input.checked && isEligibleInput(input, formElement)) {
        return checkedValue ?? null;
      }
    }
    return null;
  });
  useRegisterFieldControl(controlRef, id, checkedValue ?? null, getFormValue, !disabled4, nameProp);
  useValueChanged(checkedValue, () => {
    clearErrors(name);
    setDirty(checkedValue !== validityData.initialValue);
    setFilled(checkedValue != null);
    validation.change(checkedValue);
    const fallbackInput = firstEnabledInputRef.current;
    if (checkedValue == null && fallbackInput && !fallbackInput.disabled) {
      setInputRef(fallbackInput);
    }
  });
  const ariaLabelledby = labelId ?? (fieldsetContext == null ? void 0 : fieldsetContext.legendId);
  const state = {
    ...fieldState,
    disabled: disabled4 ?? false,
    required: required3 ?? false,
    readOnly: readOnly ?? false
  };
  const contextValue = React5.useMemo(() => ({
    checkedValue,
    disabled: disabled4,
    form,
    validation,
    name,
    readOnly,
    registerInputRef,
    required: required3,
    setCheckedValue,
    setTouched,
    touched: touched3
  }), [checkedValue, disabled4, form, validation, name, readOnly, registerInputRef, required3, setCheckedValue, setTouched, touched3]);
  const defaultProps = {
    id: idProp,
    role: "radiogroup",
    "aria-required": required3 || void 0,
    "aria-disabled": disabled4 || void 0,
    "aria-readonly": readOnly || void 0,
    "aria-labelledby": ariaLabelledby,
    onBlur(event) {
      if (!contains(event.currentTarget, event.relatedTarget)) {
        setTouched(false);
        setFieldTouched(true);
        setFocused(false);
        if (validationMode === "onBlur") {
          validation.commit(checkedValue);
        }
      }
    },
    onKeyDownCapture(event) {
      if (event.key.startsWith("Arrow")) {
        setTouched(true);
      }
    }
  };
  return (0, import_jsx_runtime2.jsx)(RadioGroupContext.Provider, {
    value: contextValue,
    children: (0, import_jsx_runtime2.jsx)(CompositeRoot, {
      render,
      className,
      style,
      state,
      props: [defaultProps, elementProps, (props) => validation.getValidationProps(disabled4 ?? false, props)],
      refs: [forwardedRef],
      stateAttributesMapping: fieldValidityMapping,
      enableHomeAndEndKeys: false,
      modifierKeys: MODIFIER_KEYS
    })
  });
});
if (true) RadioGroup.displayName = "RadioGroup";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/radio-group/RadioGroupDataAttributes.mjs
var RadioGroupDataAttributes_exports = {};
__export(RadioGroupDataAttributes_exports, {
  disabled: () => disabled3
});
var disabled3 = "data-disabled";

export {
  index_parts_exports,
  RadioGroup
};
//# sourceMappingURL=chunk-GFEKRIKE.js.map
