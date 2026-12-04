import {
  ContextMenuRootContext,
  MenuArrow,
  MenuArrowDataAttributes_exports,
  MenuBackdrop,
  MenuBackdropDataAttributes_exports,
  MenuCheckboxItem,
  MenuCheckboxItemDataAttributes_exports,
  MenuCheckboxItemIndicator,
  MenuCheckboxItemIndicatorDataAttributes_exports,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemDataAttributes_exports,
  MenuLinkItem,
  MenuLinkItemDataAttributes_exports,
  MenuPopup,
  MenuPopupDataAttributes_exports,
  MenuPortal,
  MenuPositioner,
  MenuPositionerCssVars_exports,
  MenuPositionerDataAttributes_exports,
  MenuRadioGroup,
  MenuRadioItem,
  MenuRadioItemDataAttributes_exports,
  MenuRadioItemIndicator,
  MenuRadioItemIndicatorDataAttributes_exports,
  MenuRootContext,
  MenuSubmenuRoot,
  MenuSubmenuTrigger,
  MenuSubmenuTriggerDataAttributes_exports,
  findRootOwnerId,
  index_parts_exports,
  useContextMenuRootContext,
  useMenuRootContext
} from "./chunk-EU4FQC6R.js";
import {
  Separator
} from "./chunk-OBX4FE2X.js";
import {
  SeparatorDataAttributes_exports
} from "./chunk-J5M4I3KQ.js";
import {
  CommonTriggerDataAttributes_exports,
  contains,
  getTarget,
  pressableTriggerOpenStateMapping,
  stopEvent
} from "./chunk-TIW5G2LZ.js";
import {
  addEventListener
} from "./chunk-3GCBF4TM.js";
import {
  useTimeout
} from "./chunk-YNMB35EM.js";
import {
  createChangeEventDetails,
  reason_parts_exports,
  useId
} from "./chunk-3F5WKFPA.js";
import {
  ownerDocument
} from "./chunk-QSZXY45J.js";
import {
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

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/context-menu/index.parts.mjs
var index_parts_exports2 = {};
__export(index_parts_exports2, {
  Arrow: () => MenuArrow,
  Backdrop: () => MenuBackdrop,
  CheckboxItem: () => MenuCheckboxItem,
  CheckboxItemIndicator: () => MenuCheckboxItemIndicator,
  Group: () => MenuGroup,
  GroupLabel: () => MenuGroupLabel,
  Item: () => MenuItem,
  LinkItem: () => MenuLinkItem,
  Popup: () => MenuPopup,
  Portal: () => MenuPortal,
  Positioner: () => ContextMenuPositioner,
  RadioGroup: () => MenuRadioGroup,
  RadioItem: () => MenuRadioItem,
  RadioItemIndicator: () => MenuRadioItemIndicator,
  Root: () => ContextMenuRoot,
  Separator: () => Separator,
  SubmenuRoot: () => MenuSubmenuRoot,
  SubmenuTrigger: () => MenuSubmenuTrigger,
  Trigger: () => ContextMenuTrigger
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/context-menu/root/ContextMenuRoot.mjs
var React = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function ContextMenuRoot(props) {
  const [anchor, setAnchor] = React.useState({
    getBoundingClientRect() {
      return DOMRect.fromRect({
        width: 0,
        height: 0,
        x: 0,
        y: 0
      });
    }
  });
  const backdropRef = React.useRef(null);
  const internalBackdropRef = React.useRef(null);
  const actionsRef = React.useRef(null);
  const positionerRef = React.useRef(null);
  const allowMouseUpTriggerRef = React.useRef(true);
  const initialCursorPointRef = React.useRef(null);
  const id = useId();
  const contextValue = React.useMemo(() => ({
    anchor,
    setAnchor,
    actionsRef,
    backdropRef,
    internalBackdropRef,
    positionerRef,
    allowMouseUpTriggerRef,
    initialCursorPointRef,
    rootId: id
  }), [anchor, id]);
  return (0, import_jsx_runtime.jsx)(ContextMenuRootContext.Provider, {
    value: contextValue,
    children: (0, import_jsx_runtime.jsx)(MenuRootContext.Provider, {
      value: void 0,
      children: (0, import_jsx_runtime.jsx)(index_parts_exports.Root, {
        ...props
      })
    })
  });
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/context-menu/trigger/ContextMenuTrigger.mjs
var React2 = __toESM(require_react(), 1);
var LONG_PRESS_DELAY = 500;
var ContextMenuTrigger = React2.forwardRef(function ContextMenuTrigger2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    setAnchor,
    actionsRef,
    internalBackdropRef,
    backdropRef,
    positionerRef,
    allowMouseUpTriggerRef,
    initialCursorPointRef,
    rootId
  } = useContextMenuRootContext(false);
  const {
    store
  } = useMenuRootContext(false);
  const open = store.useState("open");
  const disabled = store.useState("disabled");
  const triggerRef = React2.useRef(null);
  const touchPositionRef = React2.useRef(null);
  const longPressTimeout = useTimeout();
  const allowMouseUpTimeout = useTimeout();
  const allowMouseUpRef = React2.useRef(false);
  const mouseUpAbortControllerRef = React2.useRef(null);
  function handleLongPress(x, y, event) {
    var _a;
    const isTouchEvent = event.type.startsWith("touch");
    initialCursorPointRef.current = {
      x,
      y
    };
    setAnchor({
      getBoundingClientRect() {
        return DOMRect.fromRect({
          width: isTouchEvent ? 10 : 0,
          height: isTouchEvent ? 10 : 0,
          x,
          y
        });
      }
    });
    allowMouseUpRef.current = false;
    (_a = actionsRef.current) == null ? void 0 : _a.setOpen(true, createChangeEventDetails(reason_parts_exports.triggerPress, event));
    allowMouseUpTimeout.start(LONG_PRESS_DELAY, () => {
      allowMouseUpRef.current = true;
    });
  }
  function handleContextMenu(event) {
    var _a;
    if (disabled) {
      return;
    }
    allowMouseUpTriggerRef.current = true;
    stopEvent(event);
    handleLongPress(event.clientX, event.clientY, event.nativeEvent);
    const doc = ownerDocument(triggerRef.current);
    (_a = mouseUpAbortControllerRef.current) == null ? void 0 : _a.abort();
    const mouseUpAbortController = new AbortController();
    mouseUpAbortControllerRef.current = mouseUpAbortController;
    doc.addEventListener("mouseup", (mouseEvent) => {
      var _a2;
      allowMouseUpTriggerRef.current = false;
      if (!allowMouseUpRef.current) {
        return;
      }
      allowMouseUpTimeout.clear();
      allowMouseUpRef.current = false;
      const mouseUpTarget = getTarget(mouseEvent);
      if (contains(positionerRef.current, mouseUpTarget)) {
        return;
      }
      if (rootId && mouseUpTarget && findRootOwnerId(mouseUpTarget) === rootId) {
        return;
      }
      (_a2 = actionsRef.current) == null ? void 0 : _a2.setOpen(false, createChangeEventDetails(reason_parts_exports.cancelOpen, mouseEvent));
    }, {
      once: true,
      signal: mouseUpAbortController.signal
    });
  }
  function cancelLongPress() {
    longPressTimeout.clear();
    touchPositionRef.current = null;
  }
  function handleTouchStart(event) {
    if (disabled) {
      cancelLongPress();
      return;
    }
    allowMouseUpTriggerRef.current = false;
    if (event.touches.length !== 1) {
      cancelLongPress();
      return;
    }
    event.stopPropagation();
    const touch = event.touches[0];
    const touchPosition = {
      x: touch.clientX,
      y: touch.clientY
    };
    touchPositionRef.current = touchPosition;
    longPressTimeout.start(LONG_PRESS_DELAY, () => {
      handleLongPress(touchPosition.x, touchPosition.y, event.nativeEvent);
    });
  }
  function handleTouchMove(event) {
    if (event.touches.length !== 1) {
      cancelLongPress();
      return;
    }
    if (longPressTimeout.isStarted() && touchPositionRef.current) {
      const touch = event.touches[0];
      const moveThreshold = 10;
      const deltaX = Math.abs(touch.clientX - touchPositionRef.current.x);
      const deltaY = Math.abs(touch.clientY - touchPositionRef.current.y);
      if (deltaX > moveThreshold || deltaY > moveThreshold) {
        cancelLongPress();
      }
    }
  }
  React2.useEffect(() => () => {
    var _a;
    (_a = mouseUpAbortControllerRef.current) == null ? void 0 : _a.abort();
  }, []);
  React2.useEffect(() => {
    function handleDocumentContextMenu(event) {
      if (disabled) {
        return;
      }
      const target = getTarget(event);
      const targetElement = target;
      if (contains(triggerRef.current, targetElement) || contains(internalBackdropRef.current, targetElement) || contains(backdropRef.current, targetElement)) {
        event.preventDefault();
      }
    }
    const doc = ownerDocument(triggerRef.current);
    return addEventListener(doc, "contextmenu", handleDocumentContextMenu);
  }, [backdropRef, disabled, internalBackdropRef]);
  const state = {
    open
  };
  const element = useRenderElement("div", componentProps, {
    state,
    ref: [triggerRef, forwardedRef],
    props: [{
      onContextMenu: handleContextMenu,
      onTouchStart: handleTouchStart,
      onTouchMove: handleTouchMove,
      onTouchEnd: cancelLongPress,
      onTouchCancel: cancelLongPress,
      style: {
        WebkitTouchCallout: "none"
      }
    }, elementProps],
    stateAttributesMapping: pressableTriggerOpenStateMapping
  });
  return element;
});
if (true) ContextMenuTrigger.displayName = "ContextMenuTrigger";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/context-menu/positioner/ContextMenuPositioner.mjs
var ContextMenuPositioner = MenuPositioner;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/context-menu/trigger/ContextMenuTriggerDataAttributes.mjs
var ContextMenuTriggerDataAttributes_exports = {};
__export(ContextMenuTriggerDataAttributes_exports, {
  popupOpen: () => popupOpen,
  pressed: () => pressed
});
var popupOpen = CommonTriggerDataAttributes_exports.popupOpen;
var pressed = CommonTriggerDataAttributes_exports.pressed;

export {
  index_parts_exports2 as index_parts_exports
};
//# sourceMappingURL=chunk-TQBUKRSU.js.map
