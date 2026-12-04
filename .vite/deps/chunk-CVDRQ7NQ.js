import {
  useButton
} from "./chunk-W6Y7MVLX.js";
import {
  useRenderElement
} from "./chunk-A24SJTFL.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __export,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/button/Button.mjs
var React = __toESM(require_react(), 1);
var Button = React.forwardRef(function Button2(componentProps, forwardedRef) {
  const {
    render,
    className,
    disabled: disabled2 = false,
    focusableWhenDisabled = false,
    nativeButton = true,
    style,
    ...elementProps
  } = componentProps;
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    disabled: disabled2,
    focusableWhenDisabled,
    native: nativeButton
  });
  const state = {
    disabled: disabled2
  };
  return useRenderElement("button", componentProps, {
    state,
    ref: [forwardedRef, buttonRef],
    props: [elementProps, getButtonProps]
  });
});
if (true) Button.displayName = "Button";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/button/ButtonDataAttributes.mjs
var ButtonDataAttributes_exports = {};
__export(ButtonDataAttributes_exports, {
  disabled: () => disabled
});
var disabled = "data-disabled";

export {
  Button,
  ButtonDataAttributes_exports
};
//# sourceMappingURL=chunk-CVDRQ7NQ.js.map
