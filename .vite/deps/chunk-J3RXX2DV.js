import {
  useTriggerFocusGuards,
  useTriggerSwitchTransition
} from "./chunk-2JZKZ3K3.js";
import {
  useAnchoredPopupScrollLock,
  useToolbarRootContext
} from "./chunk-6Q4QJ4QW.js";
import {
  InternalBackdrop,
  useOpenMethodTriggerProps
} from "./chunk-AA7ZCIPW.js";
import {
  COMPOSITE_KEYS
} from "./chunk-ZEFR6O4P.js";
import {
  popupViewportStateMapping,
  usePopupViewport
} from "./chunk-PYLN743F.js";
import {
  NullStore
} from "./chunk-K7EEFBYZ.js";
import {
  useBaseUiId
} from "./chunk-EEA3677S.js";
import {
  getDisabledMountTransitionStyles,
  useAnchorPositioning,
  usePositioner
} from "./chunk-RKW2L25S.js";
import {
  BasePopupHandle,
  CLICK_TRIGGER_IDENTIFIER,
  FOCUSABLE_POPUP_PROPS,
  FloatingFocusManager,
  FloatingNode,
  FloatingPortal,
  FloatingTree,
  FocusGuard,
  PATIENT_CLICK_THRESHOLD,
  POPUP_COLLISION_AVOIDANCE,
  PopupHandleAttachment,
  PopupTriggerMap,
  ReactStore,
  attachPreventUnmountOnClose,
  createDefaultInitialFocus,
  createInitialPopupStoreState,
  createPopupOpenState,
  fastComponent,
  fastComponentRef,
  popupStoreSelectors,
  safePolygon,
  useClick,
  useDismiss,
  useFloatingNodeId,
  useHoverFloatingInteraction,
  useHoverReferenceInteraction,
  useImplicitActiveTrigger,
  useOpenStateTransitions,
  usePopupHandleStore,
  usePopupInteractionProps,
  usePopupRootStore,
  usePopupRootSync,
  useTriggerDataForwarding
} from "./chunk-OW2RBYZA.js";
import {
  inertValue
} from "./chunk-YKQCI5MW.js";
import {
  CommonPopupDataAttributes_exports,
  CommonTriggerDataAttributes_exports,
  popupStateMapping,
  popupTransitionStateMapping,
  pressableTriggerOpenStateMapping,
  triggerOpenStateMapping
} from "./chunk-TIW5G2LZ.js";
import {
  Timeout
} from "./chunk-YNMB35EM.js";
import {
  useOpenChangeComplete
} from "./chunk-4UHXERBE.js";
import {
  createChangeEventDetails,
  reason_parts_exports
} from "./chunk-3F5WKFPA.js";
import {
  useButton
} from "./chunk-W6Y7MVLX.js";
import {
  isHTMLElement,
  useIsoLayoutEffect,
  useStableCallback
} from "./chunk-QSZXY45J.js";
import {
  NOOP,
  useRenderElement
} from "./chunk-A24SJTFL.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  require_react_dom
} from "./chunk-YXE6DXVM.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __export,
  __publicField,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/index.parts.mjs
var index_parts_exports = {};
__export(index_parts_exports, {
  Arrow: () => PopoverArrow,
  Backdrop: () => PopoverBackdrop,
  Close: () => PopoverClose,
  Description: () => PopoverDescription,
  Handle: () => PopoverHandle,
  Popup: () => PopoverPopup,
  Portal: () => PopoverPortal,
  Positioner: () => PopoverPositioner,
  Root: () => PopoverRoot,
  Title: () => PopoverTitle,
  Trigger: () => PopoverTrigger,
  Viewport: () => PopoverViewport,
  createHandle: () => createPopoverHandle
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/root/PopoverRoot.mjs
var React3 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/root/PopoverRootContext.mjs
var React = __toESM(require_react(), 1);
var PopoverRootContext = React.createContext(void 0);
if (true) PopoverRootContext.displayName = "PopoverRootContext";
function usePopoverRootContext(optional) {
  const context = React.useContext(PopoverRootContext);
  if (context === void 0 && !optional) {
    throw new Error(true ? "Base UI: PopoverRootContext is missing. Popover parts must be placed within <Popover.Root>." : formatErrorMessage_default(47));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/store/PopoverStore.mjs
var React2 = __toESM(require_react(), 1);
var ReactDOM = __toESM(require_react_dom(), 1);
var selectors = {
  ...popupStoreSelectors,
  disabled: (state) => state.disabled,
  // `trigger-change` describes a popup moving between triggers, which only has
  // meaning while it is open. Dropping it once closed keeps a late or stale
  // restoration from marking a closing popup instant and skipping its exit
  // transition, including on close paths that never reach `setOpen` — a
  // controlled consumer committing `open={false}` goes straight through the prop.
  instantType: (state) => state.instantType === "trigger-change" && !popupStoreSelectors.open(state) ? void 0 : state.instantType,
  openMethod: (state) => state.openMethod,
  openChangeReason: (state) => state.openChangeReason,
  isPressOpenedByTrigger: (state, triggerId) => state.openChangeReason === reason_parts_exports.triggerPress && popupStoreSelectors.isOpenedByTrigger(state, triggerId),
  // The trigger selectors below resolve to a constant for triggers that don't use them, so state
  // changes don't re-render every inactive trigger.
  isTouchPressOpen: (state, openOnHover) => openOnHover && state.openMethod === "touch" && state.openChangeReason === reason_parts_exports.triggerPress,
  hasTriggerFocusGuards: (state, triggerId) => popupStoreSelectors.isOpenedByTrigger(state, triggerId) && !state.focusManagerModal,
  modal: (state) => state.modal,
  titleElementId: (state) => state.titleElementId,
  descriptionElementId: (state) => state.descriptionElementId,
  openOnHover: (state) => state.openOnHover,
  closeDelay: (state) => state.closeDelay,
  adaptiveOrigin: (state) => state.adaptiveOrigin
};
var PopoverStore = class extends ReactStore {
  constructor(initialState, floatingId, nested) {
    const triggerElements = new PopupTriggerMap();
    super(createInitialState(initialState, triggerElements, floatingId, nested), createInitialContext(triggerElements), selectors);
    __publicField(this, "setOpen", (nextOpen, eventDetails) => {
      var _a, _b;
      const isHover = eventDetails.reason === reason_parts_exports.triggerHover;
      const isKeyboardClick = eventDetails.reason === reason_parts_exports.triggerPress && eventDetails.event.detail === 0;
      const isDismissClose = !nextOpen && (eventDetails.reason === reason_parts_exports.escapeKey || eventDetails.reason == null);
      const shouldPreventUnmountOnClose = attachPreventUnmountOnClose(eventDetails);
      const activeTriggerId = this.select("activeTriggerId");
      if (!nextOpen && eventDetails.reason === reason_parts_exports.closePress && eventDetails.trigger == null && activeTriggerId != null) {
        eventDetails.trigger = this.context.triggerElements.getById(activeTriggerId) ?? this.select("activeTriggerElement") ?? void 0;
      }
      (_b = (_a = this.context).onOpenChange) == null ? void 0 : _b.call(_a, nextOpen, eventDetails);
      if (eventDetails.isCanceled) {
        return;
      }
      this.state.floatingRootContext.dispatchOpenChange(nextOpen, eventDetails);
      const changeState = () => {
        const popupOpenState = createPopupOpenState(this.state, nextOpen, eventDetails.trigger, shouldPreventUnmountOnClose());
        popupOpenState.openChangeReason = eventDetails.reason;
        this.update(popupOpenState);
      };
      if (isHover) {
        this.context.stickIfOpen = true;
        this.context.stickIfOpenTimeout.start(PATIENT_CLICK_THRESHOLD, () => {
          this.context.stickIfOpen = false;
        });
        ReactDOM.flushSync(changeState);
      } else {
        changeState();
      }
      let instantType;
      if (isKeyboardClick) {
        instantType = "click";
      } else if (isDismissClose) {
        instantType = "dismiss";
      } else if (eventDetails.reason === reason_parts_exports.focusOut) {
        instantType = "focus";
      }
      this.set("instantType", instantType);
    });
  }
};
function createNullPopoverStore() {
  const triggerElements = new PopupTriggerMap();
  const store = new NullStore(Object.freeze(createInitialState(void 0, triggerElements)), Object.freeze(createInitialContext(triggerElements)), selectors);
  return Object.assign(store, {
    setOpen: NOOP
  });
}
function createInitialState(initialState, triggerElements, floatingId, nested = false) {
  const state = {
    ...createInitialPopupStoreState(triggerElements, floatingId, nested),
    disabled: false,
    modal: false,
    focusManagerModal: false,
    instantType: void 0,
    openMethod: null,
    openChangeReason: null,
    titleElementId: void 0,
    descriptionElementId: void 0,
    openOnHover: false,
    closeDelay: 0,
    adaptiveOrigin: void 0,
    ...initialState
  };
  if (state.open && (initialState == null ? void 0 : initialState.mounted) === void 0) {
    state.mounted = true;
  }
  return state;
}
function createInitialContext(triggerElements) {
  return {
    popupRef: React2.createRef(),
    onOpenChange: void 0,
    onOpenChangeComplete: void 0,
    triggerFocusTargetRef: React2.createRef(),
    beforeTriggerFocusGuardRef: React2.createRef(),
    beforeContentFocusGuardRef: React2.createRef(),
    stickIfOpenTimeout: new Timeout(),
    stickIfOpen: true,
    triggerElements
  };
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/root/PopoverRoot.mjs
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var PopoverRootComponent = fastComponent(function PopoverRootComponent2({
  props
}) {
  const {
    children,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    onOpenChangeComplete,
    modal = false,
    handle,
    triggerId: triggerIdProp,
    defaultTriggerId: defaultTriggerIdProp = null
  } = props;
  const store = usePopoverRootStore(handle, {
    modal,
    open: defaultOpen,
    openProp,
    activeTriggerId: defaultTriggerIdProp,
    triggerIdProp
  });
  store.useControlledProp("openProp", openProp);
  store.useControlledProp("triggerIdProp", triggerIdProp);
  const open5 = store.useState("open");
  const mounted = store.useState("mounted");
  const payload = store.useState("payload");
  store.useContextCallback("onOpenChange", onOpenChange);
  store.useContextCallback("onOpenChangeComplete", onOpenChangeComplete);
  usePopupRootSync(store, open5);
  useImplicitActiveTrigger(store);
  const {
    forceUnmount
  } = useOpenStateTransitions(open5, store, () => {
    store.context.stickIfOpen = true;
    store.set("openChangeReason", null);
  });
  store.useSyncedValues({
    modal
  });
  React3.useEffect(() => {
    if (!open5) {
      store.context.stickIfOpenTimeout.clear();
    }
  }, [store, open5]);
  React3.useImperativeHandle(props.actionsRef, () => ({
    unmount: forceUnmount,
    close: () => store.setOpen(false, createChangeEventDetails(reason_parts_exports.imperativeAction))
  }), [forceUnmount, store]);
  const shouldRenderInteractions = open5 || mounted || handle != null;
  return (0, import_jsx_runtime.jsxs)(PopoverRootContext.Provider, {
    value: store,
    children: [handle && (0, import_jsx_runtime.jsx)(PopupHandleAttachment, {
      handle,
      store
    }), shouldRenderInteractions && (0, import_jsx_runtime.jsx)(PopoverInteractions, {
      store,
      modal
    }), typeof children === "function" ? children({
      payload
    }) : children]
  });
});
if (true) PopoverRootComponent.displayName = "PopoverRootComponent";
function PopoverRoot(props) {
  if (usePopoverRootContext(true)) {
    return (0, import_jsx_runtime.jsx)(PopoverRootComponent, {
      props
    });
  }
  return (0, import_jsx_runtime.jsx)(FloatingTree, {
    children: (0, import_jsx_runtime.jsx)(PopoverRootComponent, {
      props
    })
  });
}
function usePopoverRootStore(handle, initialState) {
  const store = usePopupRootStore((floatingId, nested) => new PopoverStore(initialState, floatingId, nested));
  React3.useEffect(() => store.context.stickIfOpenTimeout.disposeEffect(), [store]);
  return store;
}
function PopoverInteractions({
  store,
  modal
}) {
  const floatingRootContext = store.useState("floatingRootContext");
  const dismiss = useDismiss(floatingRootContext, {
    outsidePressEvent: {
      // Ensure `aria-hidden` on outside elements is removed immediately
      // on outside press when trapping focus.
      mouse: modal === "trap-focus" ? "sloppy" : "intentional",
      touch: "sloppy"
    }
  });
  const triggerProps = dismiss.reference;
  const popupProps = dismiss.floating;
  usePopupInteractionProps(store, {
    activeTriggerProps: triggerProps,
    inactiveTriggerProps: triggerProps,
    popupProps
  });
  return null;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/trigger/PopoverTrigger.mjs
var React4 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/utils/constants.mjs
var OPEN_DELAY = 300;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/trigger/PopoverTrigger.mjs
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var PopoverTrigger = fastComponentRef(function PopoverTrigger2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    disabled: disabled2 = false,
    nativeButton = true,
    handle,
    payload,
    openOnHover = false,
    delay = OPEN_DELAY,
    closeDelay = 0,
    id: idProp,
    ...elementProps
  } = componentProps;
  const rootStore = usePopoverRootContext(true);
  const handleStore = usePopupHandleStore(handle);
  const store = handleStore ?? rootStore;
  if (!store) {
    throw new Error(true ? "Base UI: <Popover.Trigger> must be either used within a <Popover.Root> component or provided with a handle." : formatErrorMessage_default(74));
  }
  const thisTriggerId = useBaseUiId(idProp);
  const isTriggerActive = store.useState("isTriggerActive", thisTriggerId);
  const floatingContext = store.useState("floatingRootContext");
  const isOpenedByThisTrigger = store.useState("isOpenedByTrigger", thisTriggerId);
  const popupId = store.useState("triggerPopupId", thisTriggerId);
  const triggerElementRef = React4.useRef(null);
  const {
    registerTrigger,
    isMountedByThisTrigger
  } = useTriggerDataForwarding(thisTriggerId, triggerElementRef, store, {
    payload,
    disabled: disabled2,
    openOnHover,
    closeDelay
  });
  const isPressOpenedByThisTrigger = store.useState("isPressOpenedByTrigger", thisTriggerId);
  const isTouchPressOpen = store.useState("isTouchPressOpen", openOnHover);
  const hasFocusGuards = store.useState("hasTriggerFocusGuards", thisTriggerId);
  const hoverProps = useHoverReferenceInteraction(floatingContext, {
    enabled: !disabled2 && openOnHover && !isTouchPressOpen,
    mouseOnly: true,
    move: false,
    handleClose: safePolygon(),
    restMs: delay,
    delay: {
      close: closeDelay
    },
    triggerElementRef,
    isActiveTrigger: isTriggerActive,
    isClosing: () => store.select("transitionStatus") === "ending"
  });
  const getStickIfOpen = useStableCallback(() => store.context.stickIfOpen);
  const click = useClick(floatingContext, {
    stickIfOpen: getStickIfOpen
  });
  const interactionTypeProps = useOpenMethodTriggerProps(() => store.select("open"), (interactionType) => {
    store.set("openMethod", interactionType);
  });
  const rootTriggerProps = store.useState("triggerProps", isMountedByThisTrigger);
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    disabled: disabled2,
    native: nativeButton
  });
  const stateAttributesMapping = {
    open(value) {
      if (isPressOpenedByThisTrigger) {
        return pressableTriggerOpenStateMapping.open(value);
      }
      return triggerOpenStateMapping.open(value);
    }
  };
  const {
    handlePreFocusGuardFocus,
    handleFocusTargetFocus
  } = useTriggerFocusGuards(store, triggerElementRef);
  const state = {
    disabled: disabled2,
    open: isOpenedByThisTrigger
  };
  const element = useRenderElement("button", componentProps, {
    state,
    ref: [buttonRef, forwardedRef, registerTrigger, triggerElementRef],
    props: [click.reference, hoverProps, rootTriggerProps, interactionTypeProps, {
      [CLICK_TRIGGER_IDENTIFIER]: "",
      id: thisTriggerId,
      "aria-haspopup": "dialog",
      "aria-expanded": isOpenedByThisTrigger,
      "aria-controls": popupId
    }, elementProps, getButtonProps],
    stateAttributesMapping
  });
  const keyedElement = (0, import_jsx_runtime2.jsx)(React4.Fragment, {
    children: element
  }, thisTriggerId);
  if (hasFocusGuards) {
    return (0, import_jsx_runtime2.jsxs)(React4.Fragment, {
      children: [(0, import_jsx_runtime2.jsx)(FocusGuard, {
        ref: store.context.beforeTriggerFocusGuardRef,
        onFocus: handlePreFocusGuardFocus
      }), keyedElement, (0, import_jsx_runtime2.jsx)(FocusGuard, {
        ref: store.context.triggerFocusTargetRef,
        onFocus: handleFocusTargetFocus
      })]
    });
  }
  return keyedElement;
});
if (true) PopoverTrigger.displayName = "PopoverTrigger";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/portal/PopoverPortal.mjs
var React6 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/portal/PopoverPortalContext.mjs
var React5 = __toESM(require_react(), 1);
var PopoverPortalContext = React5.createContext(void 0);
if (true) PopoverPortalContext.displayName = "PopoverPortalContext";
function usePopoverPortalContext() {
  const value = React5.useContext(PopoverPortalContext);
  if (value === void 0) {
    throw new Error(true ? "Base UI: <Popover.Portal> is missing." : formatErrorMessage_default(45));
  }
  return value;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/portal/PopoverPortal.mjs
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var PopoverPortal = React6.forwardRef(function PopoverPortal2(props, forwardedRef) {
  const {
    keepMounted = false,
    ...portalProps
  } = props;
  const store = usePopoverRootContext();
  const mounted = store.useState("mounted");
  const shouldRender = mounted || keepMounted;
  if (!shouldRender) {
    return null;
  }
  return (0, import_jsx_runtime3.jsx)(PopoverPortalContext.Provider, {
    value: keepMounted,
    children: (0, import_jsx_runtime3.jsx)(FloatingPortal, {
      ref: forwardedRef,
      ...portalProps
    })
  });
});
if (true) PopoverPortal.displayName = "PopoverPortal";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/positioner/PopoverPositioner.mjs
var React8 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/positioner/PopoverPositionerContext.mjs
var React7 = __toESM(require_react(), 1);
var PopoverPositionerContext = React7.createContext(void 0);
if (true) PopoverPositionerContext.displayName = "PopoverPositionerContext";
function usePopoverPositionerContext() {
  const context = React7.useContext(PopoverPositionerContext);
  if (!context) {
    throw new Error(true ? "Base UI: PopoverPositionerContext is missing. PopoverPositioner parts must be placed within <Popover.Positioner>." : formatErrorMessage_default(46));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/positioner/PopoverPositioner.mjs
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
var PopoverPositioner = React8.forwardRef(function PopoverPositioner2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    anchor,
    // `useAnchorPositioning` applies the same defaults to the undefined values; the names
    // remain destructured to exclude the props from `elementProps`.
    positionMethod,
    side: side4,
    align: align4,
    sideOffset,
    alignOffset,
    collisionBoundary = "clipping-ancestors",
    collisionPadding,
    arrowPadding,
    sticky,
    disableAnchorTracking = false,
    collisionAvoidance = POPUP_COLLISION_AVOIDANCE,
    ...elementProps
  } = componentProps;
  const store = usePopoverRootContext();
  const keepMounted = usePopoverPortalContext();
  const nodeId = useFloatingNodeId();
  const floatingRootContext = store.useState("floatingRootContext");
  const mounted = store.useState("mounted");
  const open5 = store.useState("open");
  const openReason = store.useState("openChangeReason");
  const triggerElement = store.useState("activeTriggerElement");
  const modal = store.useState("modal");
  const openMethod = store.useState("openMethod");
  const positionerElement = store.useState("positionerElement");
  const instantType = store.useState("instantType");
  const transitionStatus = store.useState("transitionStatus");
  const adaptiveOrigin = store.useState("adaptiveOrigin");
  const positioning = useAnchorPositioning({
    anchor,
    floatingRootContext,
    positionMethod,
    mounted,
    side: side4,
    sideOffset,
    align: align4,
    alignOffset,
    arrowPadding,
    collisionBoundary,
    collisionPadding,
    sticky,
    disableAnchorTracking,
    keepMounted,
    nodeId,
    collisionAvoidance,
    adaptiveOrigin
  });
  const domReference = floatingRootContext.useState("domReferenceElement");
  useTriggerSwitchTransition({
    store,
    domReference,
    positionerElement,
    open: open5
  });
  const trueModalNonHover = modal === true && openReason !== reason_parts_exports.triggerHover;
  useAnchoredPopupScrollLock(open5 && trueModalNonHover, openMethod === "touch", positionerElement, triggerElement);
  const setPositionerElement = store.useStateSetter("positionerElement");
  const state = {
    open: open5,
    side: positioning.side,
    align: positioning.align,
    anchorHidden: positioning.anchorHidden,
    instant: instantType
  };
  const element = usePositioner(componentProps, state, {
    styles: positioning.positionerStyles,
    transitionStatus,
    props: elementProps,
    refs: [forwardedRef, setPositionerElement],
    hidden: !mounted,
    inert: !open5
  });
  return (0, import_jsx_runtime4.jsxs)(PopoverPositionerContext.Provider, {
    value: positioning,
    children: [mounted && trueModalNonHover && (0, import_jsx_runtime4.jsx)(InternalBackdrop, {
      inert: inertValue(!open5),
      cutout: triggerElement
    }), (0, import_jsx_runtime4.jsx)(FloatingNode, {
      id: nodeId,
      children: element
    })]
  });
});
if (true) PopoverPositioner.displayName = "PopoverPositioner";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/popup/PopoverPopup.mjs
var React10 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/closePart.mjs
var React9 = __toESM(require_react(), 1);
var ClosePartContext = React9.createContext(void 0);
if (true) ClosePartContext.displayName = "ClosePartContext";
function useClosePartCount() {
  const [closePartCount, setClosePartCount] = React9.useState(0);
  const register = useStableCallback(() => {
    setClosePartCount((count) => count + 1);
    return () => {
      setClosePartCount((count) => Math.max(0, count - 1));
    };
  });
  const context = React9.useMemo(() => ({
    register
  }), [register]);
  return {
    context,
    hasClosePart: closePartCount > 0
  };
}
function useClosePartRegistration() {
  const context = React9.useContext(ClosePartContext);
  useIsoLayoutEffect(() => {
    return context == null ? void 0 : context.register();
  }, [context]);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/popup/PopoverPopup.mjs
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
var PopoverPopup = React10.forwardRef(function PopoverPopup2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    initialFocus,
    finalFocus,
    ...elementProps
  } = componentProps;
  const store = usePopoverRootContext();
  const positioner = usePopoverPositionerContext();
  const insideToolbar = useToolbarRootContext(true) != null;
  const {
    context: closePartContext,
    hasClosePart
  } = useClosePartCount();
  const open5 = store.useState("open");
  const openMethod = store.useState("openMethod");
  const instantType = store.useState("instantType");
  const transitionStatus = store.useState("transitionStatus");
  const popupProps = store.useState("popupProps");
  const titleId = store.useState("titleElementId");
  const descriptionId = store.useState("descriptionElementId");
  const modal = store.useState("modal");
  const mounted = store.useState("mounted");
  const openReason = store.useState("openChangeReason");
  const activeTriggerElement = store.useState("activeTriggerElement");
  const floatingContext = store.useState("floatingRootContext");
  const floatingId = floatingContext.useState("floatingId");
  const disabled2 = store.useState("disabled");
  const openOnHover = store.useState("openOnHover");
  const closeDelay = store.useState("closeDelay");
  useOpenChangeComplete({
    open: open5,
    ref: store.context.popupRef,
    onComplete() {
      var _a, _b;
      if (open5) {
        (_b = (_a = store.context).onOpenChangeComplete) == null ? void 0 : _b.call(_a, true);
      }
    }
  });
  useHoverFloatingInteraction(floatingContext, {
    enabled: openOnHover && !disabled2,
    closeDelay
  });
  const resolvedInitialFocus = initialFocus === void 0 ? createDefaultInitialFocus(store.context.popupRef) : initialFocus;
  const focusManagerModal = modal !== false && hasClosePart;
  store.useSyncedValue("focusManagerModal", focusManagerModal);
  const setPopupElement = store.useStateSetter("popupElement");
  const state = {
    open: open5,
    side: positioner.side,
    align: positioner.align,
    instant: instantType,
    transitionStatus
  };
  const element = useRenderElement("div", componentProps, {
    state,
    ref: [forwardedRef, store.context.popupRef, setPopupElement],
    props: [popupProps, {
      id: floatingId,
      role: "dialog",
      ...FOCUSABLE_POPUP_PROPS,
      "aria-labelledby": titleId,
      "aria-describedby": descriptionId,
      onKeyDown(event) {
        if (insideToolbar && COMPOSITE_KEYS.has(event.key)) {
          event.stopPropagation();
        }
      }
    }, getDisabledMountTransitionStyles(transitionStatus), elementProps],
    stateAttributesMapping: popupTransitionStateMapping
  });
  return (0, import_jsx_runtime5.jsx)(FloatingFocusManager, {
    context: floatingContext,
    openInteractionType: openMethod,
    modal: focusManagerModal,
    disabled: !mounted || openReason === reason_parts_exports.triggerHover,
    initialFocus: resolvedInitialFocus,
    returnFocus: finalFocus,
    restoreFocus: "popup",
    getInsideElements: () => [store.context.beforeTriggerFocusGuardRef.current],
    previousFocusableElement: isHTMLElement(activeTriggerElement) ? activeTriggerElement : void 0,
    nextFocusableElement: store.context.triggerFocusTargetRef,
    beforeContentFocusGuardRef: store.context.beforeContentFocusGuardRef,
    children: (0, import_jsx_runtime5.jsx)(ClosePartContext.Provider, {
      value: closePartContext,
      children: element
    })
  });
});
if (true) PopoverPopup.displayName = "PopoverPopup";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/arrow/PopoverArrow.mjs
var React11 = __toESM(require_react(), 1);
var PopoverArrow = React11.forwardRef(function PopoverArrow2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const store = usePopoverRootContext();
  const open5 = store.useState("open");
  const {
    arrowRef,
    side: side4,
    align: align4,
    arrowUncentered,
    arrowStyles
  } = usePopoverPositionerContext();
  const state = {
    open: open5,
    side: side4,
    align: align4,
    uncentered: arrowUncentered
  };
  const element = useRenderElement("div", componentProps, {
    state,
    ref: [forwardedRef, arrowRef],
    props: [{
      style: arrowStyles,
      "aria-hidden": true
    }, elementProps],
    stateAttributesMapping: popupStateMapping
  });
  return element;
});
if (true) PopoverArrow.displayName = "PopoverArrow";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/backdrop/PopoverBackdrop.mjs
var React12 = __toESM(require_react(), 1);
var PopoverBackdrop = React12.forwardRef(function PopoverBackdrop2(props, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = props;
  const store = usePopoverRootContext();
  const open5 = store.useState("open");
  const mounted = store.useState("mounted");
  const transitionStatus = store.useState("transitionStatus");
  const openReason = store.useState("openChangeReason");
  const state = {
    open: open5,
    transitionStatus
  };
  const element = useRenderElement("div", props, {
    state,
    ref: forwardedRef,
    props: [{
      role: "presentation",
      hidden: !mounted,
      style: {
        pointerEvents: openReason === reason_parts_exports.triggerHover ? "none" : void 0,
        userSelect: "none",
        WebkitUserSelect: "none"
      }
    }, elementProps],
    stateAttributesMapping: popupTransitionStateMapping
  });
  return element;
});
if (true) PopoverBackdrop.displayName = "PopoverBackdrop";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/title/PopoverTitle.mjs
var React13 = __toESM(require_react(), 1);
var PopoverTitle = React13.forwardRef(function PopoverTitle2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const store = usePopoverRootContext();
  const id = useBaseUiId(elementProps.id);
  store.useSyncedValueWithCleanup("titleElementId", id);
  const element = useRenderElement("h2", componentProps, {
    ref: forwardedRef,
    props: [{
      id
    }, elementProps]
  });
  return element;
});
if (true) PopoverTitle.displayName = "PopoverTitle";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/description/PopoverDescription.mjs
var React14 = __toESM(require_react(), 1);
var PopoverDescription = React14.forwardRef(function PopoverDescription2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const store = usePopoverRootContext();
  const id = useBaseUiId(elementProps.id);
  store.useSyncedValueWithCleanup("descriptionElementId", id);
  const element = useRenderElement("p", componentProps, {
    ref: forwardedRef,
    props: [{
      id
    }, elementProps]
  });
  return element;
});
if (true) PopoverDescription.displayName = "PopoverDescription";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/close/PopoverClose.mjs
var React15 = __toESM(require_react(), 1);
var PopoverClose = React15.forwardRef(function PopoverClose2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    disabled: disabled2 = false,
    nativeButton = true,
    ...elementProps
  } = componentProps;
  const {
    buttonRef,
    getButtonProps
  } = useButton({
    disabled: disabled2,
    focusableWhenDisabled: false,
    native: nativeButton
  });
  const store = usePopoverRootContext();
  useClosePartRegistration();
  const element = useRenderElement("button", componentProps, {
    ref: [forwardedRef, buttonRef],
    props: [{
      onClick(event) {
        store.setOpen(false, createChangeEventDetails(reason_parts_exports.closePress, event.nativeEvent));
      }
    }, elementProps, getButtonProps]
  });
  return element;
});
if (true) PopoverClose.displayName = "PopoverClose";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/viewport/PopoverViewport.mjs
var React16 = __toESM(require_react(), 1);
var PopoverViewport = React16.forwardRef(function PopoverViewport2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    children,
    ...elementProps
  } = componentProps;
  const store = usePopoverRootContext();
  const {
    side: side4
  } = usePopoverPositionerContext();
  const instantType = store.useState("instantType");
  const {
    children: childrenToRender,
    state: viewportState
  } = usePopupViewport({
    store,
    side: side4,
    children
  });
  const state = {
    activationDirection: viewportState.activationDirection,
    transitioning: viewportState.transitioning,
    instant: instantType
  };
  return useRenderElement("div", componentProps, {
    state,
    ref: forwardedRef,
    props: [elementProps, {
      children: childrenToRender
    }],
    stateAttributesMapping: popupViewportStateMapping
  });
});
if (true) PopoverViewport.displayName = "PopoverViewport";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/store/PopoverHandle.mjs
var PopoverHandle = class extends BasePopupHandle {
  constructor() {
    super(createNullPopoverStore(), "Popover");
  }
  /**
   * Opens the popover and associates it with the trigger with the given id.
   *
   * This method should only be called in an event handler or an effect (not during rendering).
   *
   * @param triggerId ID of the trigger to associate with the popover. The trigger must be a matching
   * `Popover.Trigger` with this handle passed as a prop.
   */
  open(triggerId) {
    this.openByTrigger(triggerId);
  }
  /**
   * Closes the popover.
   *
   * This method should only be called in an event handler or an effect (not during rendering).
   */
  close() {
    this.closePopup();
  }
  /**
   * Whether the popover is currently open. Returns `false` while no root is attached to the handle.
   */
  get isOpen() {
    var _a;
    return ((_a = this.attachedStore) == null ? void 0 : _a.select("open")) ?? false;
  }
};
function createPopoverHandle() {
  return new PopoverHandle();
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/trigger/PopoverTriggerDataAttributes.mjs
var PopoverTriggerDataAttributes_exports = {};
__export(PopoverTriggerDataAttributes_exports, {
  disabled: () => disabled,
  popupOpen: () => popupOpen,
  pressed: () => pressed
});
var popupOpen = CommonTriggerDataAttributes_exports.popupOpen;
var pressed = CommonTriggerDataAttributes_exports.pressed;
var disabled = "data-disabled";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/positioner/PopoverPositionerCssVars.mjs
var PopoverPositionerCssVars_exports = {};
__export(PopoverPositionerCssVars_exports, {
  anchorHeight: () => anchorHeight,
  anchorWidth: () => anchorWidth,
  availableHeight: () => availableHeight,
  availableWidth: () => availableWidth,
  positionerHeight: () => positionerHeight,
  positionerWidth: () => positionerWidth,
  transformOrigin: () => transformOrigin
});
var availableWidth = "--available-width";
var availableHeight = "--available-height";
var anchorWidth = "--anchor-width";
var anchorHeight = "--anchor-height";
var transformOrigin = "--transform-origin";
var positionerWidth = "--positioner-width";
var positionerHeight = "--positioner-height";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/positioner/PopoverPositionerDataAttributes.mjs
var PopoverPositionerDataAttributes_exports = {};
__export(PopoverPositionerDataAttributes_exports, {
  align: () => align,
  anchorHidden: () => anchorHidden,
  closed: () => closed,
  open: () => open,
  side: () => side
});
var open = CommonPopupDataAttributes_exports.open;
var closed = CommonPopupDataAttributes_exports.closed;
var anchorHidden = CommonPopupDataAttributes_exports.anchorHidden;
var side = CommonPopupDataAttributes_exports.side;
var align = CommonPopupDataAttributes_exports.align;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/popup/PopoverPopupCssVars.mjs
var PopoverPopupCssVars_exports = {};
__export(PopoverPopupCssVars_exports, {
  popupHeight: () => popupHeight,
  popupWidth: () => popupWidth
});
var popupWidth = "--popup-width";
var popupHeight = "--popup-height";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/popup/PopoverPopupDataAttributes.mjs
var PopoverPopupDataAttributes_exports = {};
__export(PopoverPopupDataAttributes_exports, {
  align: () => align2,
  closed: () => closed2,
  endingStyle: () => endingStyle,
  instant: () => instant,
  open: () => open2,
  side: () => side2,
  startingStyle: () => startingStyle
});
var open2 = CommonPopupDataAttributes_exports.open;
var closed2 = CommonPopupDataAttributes_exports.closed;
var startingStyle = CommonPopupDataAttributes_exports.startingStyle;
var endingStyle = CommonPopupDataAttributes_exports.endingStyle;
var side2 = CommonPopupDataAttributes_exports.side;
var align2 = CommonPopupDataAttributes_exports.align;
var instant = "data-instant";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/arrow/PopoverArrowDataAttributes.mjs
var PopoverArrowDataAttributes_exports = {};
__export(PopoverArrowDataAttributes_exports, {
  align: () => align3,
  closed: () => closed3,
  open: () => open3,
  side: () => side3,
  uncentered: () => uncentered
});
var open3 = CommonPopupDataAttributes_exports.open;
var closed3 = CommonPopupDataAttributes_exports.closed;
var side3 = CommonPopupDataAttributes_exports.side;
var align3 = CommonPopupDataAttributes_exports.align;
var uncentered = "data-uncentered";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/backdrop/PopoverBackdropDataAttributes.mjs
var PopoverBackdropDataAttributes_exports = {};
__export(PopoverBackdropDataAttributes_exports, {
  closed: () => closed4,
  endingStyle: () => endingStyle2,
  open: () => open4,
  startingStyle: () => startingStyle2
});
var open4 = CommonPopupDataAttributes_exports.open;
var closed4 = CommonPopupDataAttributes_exports.closed;
var startingStyle2 = CommonPopupDataAttributes_exports.startingStyle;
var endingStyle2 = CommonPopupDataAttributes_exports.endingStyle;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/viewport/PopoverViewportCssVars.mjs
var PopoverViewportCssVars_exports = {};
__export(PopoverViewportCssVars_exports, {
  popupHeight: () => popupHeight2,
  popupWidth: () => popupWidth2
});
var popupWidth2 = "--popup-width";
var popupHeight2 = "--popup-height";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/viewport/PopoverViewportDataAttributes.mjs
var PopoverViewportDataAttributes_exports = {};
__export(PopoverViewportDataAttributes_exports, {
  activationDirection: () => activationDirection,
  current: () => current,
  instant: () => instant2,
  previous: () => previous,
  transitioning: () => transitioning
});
var current = "data-current";
var previous = "data-previous";
var activationDirection = "data-activation-direction";
var transitioning = "data-transitioning";
var instant2 = "data-instant";

export {
  index_parts_exports,
  PopoverTriggerDataAttributes_exports,
  PopoverPositionerCssVars_exports,
  PopoverPositionerDataAttributes_exports,
  PopoverPopupCssVars_exports,
  PopoverPopupDataAttributes_exports,
  PopoverArrowDataAttributes_exports,
  PopoverBackdropDataAttributes_exports,
  PopoverViewportCssVars_exports,
  PopoverViewportDataAttributes_exports
};
//# sourceMappingURL=chunk-J3RXX2DV.js.map
