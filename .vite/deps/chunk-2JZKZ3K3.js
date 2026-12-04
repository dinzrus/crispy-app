import {
  getTabbableNearElement,
  isOutsideEvent
} from "./chunk-TIW5G2LZ.js";
import {
  useAnimationsFinished
} from "./chunk-4UHXERBE.js";
import {
  createChangeEventDetails,
  reason_parts_exports
} from "./chunk-3F5WKFPA.js";
import {
  useIsoLayoutEffect
} from "./chunk-QSZXY45J.js";
import {
  require_react_dom
} from "./chunk-YXE6DXVM.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useTriggerSwitchTransition.mjs
var React = __toESM(require_react(), 1);
function useTriggerSwitchTransition(parameters) {
  const {
    store,
    domReference,
    positionerElement,
    open
  } = parameters;
  const previousTriggerRef = React.useRef(null);
  const pendingSwitchRef = React.useRef(null);
  const runOnceAnimationsFinish = useAnimationsFinished(positionerElement);
  useIsoLayoutEffect(() => {
    var _a;
    if (open) {
      return;
    }
    (_a = pendingSwitchRef.current) == null ? void 0 : _a.abort();
    pendingSwitchRef.current = null;
    if (store.state.instantType === "trigger-change") {
      store.set("instantType", void 0);
    }
  }, [open, store]);
  useIsoLayoutEffect(() => {
    const currentTrigger = domReference;
    const previousTrigger = previousTriggerRef.current;
    if (currentTrigger) {
      previousTriggerRef.current = currentTrigger;
    }
    if (!previousTrigger || !currentTrigger || currentTrigger === previousTrigger) {
      return void 0;
    }
    if (!store.select("open")) {
      return void 0;
    }
    store.set("instantType", void 0);
    const abortController = new AbortController();
    pendingSwitchRef.current = abortController;
    runOnceAnimationsFinish(() => {
      if (store.select("open")) {
        store.set("instantType", "trigger-change");
      }
    }, abortController.signal);
    return () => {
      abortController.abort();
    };
  }, [domReference, runOnceAnimationsFinish, store]);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/useTriggerFocusGuards.mjs
var ReactDOM = __toESM(require_react_dom(), 1);
function useTriggerFocusGuards(store, triggerElementRef) {
  function closeAndFocus(event, direction, positionerElement) {
    var _a;
    const guard = event.currentTarget;
    ReactDOM.flushSync(() => {
      store.setOpen(false, createChangeEventDetails(reason_parts_exports.focusOut, event.nativeEvent, guard));
    });
    (_a = getTabbableNearElement(guard.isConnected ? guard : triggerElementRef.current, direction, positionerElement)) == null ? void 0 : _a.focus();
  }
  function handlePreFocusGuardFocus(event) {
    closeAndFocus(event, -1, store.select("positionerElement"));
  }
  function handleFocusTargetFocus(event) {
    var _a;
    const positionerElement = store.select("positionerElement");
    if (positionerElement && isOutsideEvent(event, positionerElement)) {
      (_a = store.context.beforeContentFocusGuardRef.current) == null ? void 0 : _a.focus();
    } else {
      closeAndFocus(event, 1, positionerElement);
    }
  }
  return {
    handlePreFocusGuardFocus,
    handleFocusTargetFocus
  };
}

export {
  useTriggerSwitchTransition,
  useTriggerFocusGuards
};
//# sourceMappingURL=chunk-2JZKZ3K3.js.map
