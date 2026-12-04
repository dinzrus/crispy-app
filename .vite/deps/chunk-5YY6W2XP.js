import {
  getElementTransform
} from "./chunk-DEUVDA5S.js";
import {
  clamp
} from "./chunk-NLW2K27X.js";
import {
  FloatingPortalLite
} from "./chunk-EK4WHJ3E.js";
import {
  useAnchorPositioning,
  usePositioner
} from "./chunk-RKW2L25S.js";
import {
  BASE_UI_SWIPE_IGNORE_SELECTOR,
  FocusGuard,
  LEGACY_SWIPE_IGNORE_SELECTOR,
  POPUP_COLLISION_AVOIDANCE,
  ReactStore,
  mergeCleanups,
  useFloatingRootContext
} from "./chunk-OW2RBYZA.js";
import {
  inertValue
} from "./chunk-YKQCI5MW.js";
import {
  visuallyHidden
} from "./chunk-Y4YCJFYT.js";
import {
  CommonPopupDataAttributes_exports,
  activeElement,
  closest,
  contains,
  getTarget,
  matchesFocusVisible
} from "./chunk-TIW5G2LZ.js";
import {
  addEventListener
} from "./chunk-3GCBF4TM.js";
import {
  Timeout,
  useTimeout
} from "./chunk-YNMB35EM.js";
import {
  TransitionStatusDataAttributes_exports,
  transitionStatusMapping,
  useOnMount,
  useOpenChangeComplete
} from "./chunk-4UHXERBE.js";
import {
  useId
} from "./chunk-3F5WKFPA.js";
import {
  useButton
} from "./chunk-W6Y7MVLX.js";
import {
  getComputedStyle,
  getParentNode,
  getWindow,
  isElement,
  isHTMLElement,
  isLastTraversableNode,
  ownerDocument,
  useIsoLayoutEffect,
  useStableCallback
} from "./chunk-QSZXY45J.js";
import {
  EMPTY_OBJECT,
  NOOP,
  useRefWithInit,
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

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/index.parts.mjs
var index_parts_exports = {};
__export(index_parts_exports, {
  Action: () => ToastAction,
  Arrow: () => ToastArrow,
  Close: () => ToastClose,
  Content: () => ToastContent,
  Description: () => ToastDescription,
  Portal: () => ToastPortal,
  Positioner: () => ToastPositioner,
  Provider: () => ToastProvider,
  Root: () => ToastRoot,
  Title: () => ToastTitle,
  Viewport: () => ToastViewport,
  createToastManager: () => createToastManager,
  useToastManager: () => useToastManager
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/provider/ToastProvider.mjs
var React2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/provider/ToastProviderContext.mjs
var React = __toESM(require_react(), 1);
var ToastContext = React.createContext(void 0);
if (true) ToastContext.displayName = "ToastContext";
function useToastProviderContext() {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error(true ? "Base UI: useToastManager must be used within <Toast.Provider>." : formatErrorMessage_default(73));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/generateId.mjs
var counter = 0;
function generateId(prefix) {
  counter += 1;
  return `${prefix}-${Math.random().toString(36).slice(2, 6)}-${counter}`;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/utils/resolvePromiseOptions.mjs
function resolvePromiseOptions(options, result) {
  if (typeof options === "string") {
    return {
      description: options
    };
  }
  if (typeof options === "function") {
    const resolvedOptions = options(result);
    return typeof resolvedOptions === "string" ? {
      description: resolvedOptions
    } : resolvedOptions;
  }
  return options;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/store.mjs
function createToastMetadata(toasts) {
  const metadata = /* @__PURE__ */ new Map();
  let visibleIndex = 0;
  let offsetY2 = 0;
  toasts.forEach((toast, toastIndex) => {
    const isEnding = toast.transitionStatus === "ending";
    metadata.set(toast.id, {
      value: toast,
      domIndex: toastIndex,
      visibleIndex: isEnding ? -1 : visibleIndex,
      offsetY: offsetY2
    });
    offsetY2 += toast.height || 0;
    if (!isEnding) {
      visibleIndex += 1;
    }
  });
  return metadata;
}
function applyLimited(toasts, limit) {
  let activeIndex = 0;
  return toasts.map((toast) => {
    if (toast.transitionStatus === "ending") {
      return toast;
    }
    const limited2 = activeIndex >= limit;
    activeIndex += 1;
    return toast.limited === limited2 ? toast : {
      ...toast,
      limited: limited2
    };
  });
}
var selectors = {
  toasts: (state) => state.toasts,
  isEmpty: (state) => state.toasts.length === 0,
  toast: (state, id) => {
    var _a;
    return (_a = state.toastMetadata.get(id)) == null ? void 0 : _a.value;
  },
  toastIndex: (state, id) => {
    var _a;
    return ((_a = state.toastMetadata.get(id)) == null ? void 0 : _a.domIndex) ?? -1;
  },
  toastOffsetY: (state, id) => {
    var _a;
    return ((_a = state.toastMetadata.get(id)) == null ? void 0 : _a.offsetY) ?? 0;
  },
  toastVisibleIndex: (state, id) => {
    var _a;
    return ((_a = state.toastMetadata.get(id)) == null ? void 0 : _a.visibleIndex) ?? -1;
  },
  focused: (state) => state.focused,
  expanded: (state) => state.hovering || state.focused,
  expandedOrOutOfFocus: (state) => state.hovering || state.focused || !state.isWindowFocused,
  prevFocusElement: (state) => state.prevFocusElement
};
var ToastStore = class extends ReactStore {
  constructor(initialState) {
    super({
      ...initialState,
      toastMetadata: createToastMetadata(initialState.toasts)
    }, {}, selectors);
    __publicField(this, "timers", /* @__PURE__ */ new Map());
    __publicField(this, "areTimersPaused", false);
    __publicField(this, "setViewport", (viewport) => {
      this.set("viewport", viewport);
    });
    __publicField(this, "disposeEffect", () => {
      return () => {
        this.timers.forEach((timer) => {
          var _a;
          (_a = timer.timeout) == null ? void 0 : _a.clear();
        });
        this.timers.clear();
      };
    });
    __publicField(this, "addToast", (toast) => {
      const {
        timeout,
        limit
      } = this.state;
      const id = toast.id || generateId("toast");
      if (toast.id) {
        const existingToast = selectors.toast(this.state, toast.id);
        if (existingToast) {
          if (existingToast.transitionStatus === "ending") {
            this.removeToast(toast.id, true);
          } else {
            const {
              id: ignoredId,
              transitionStatus: ignoredTransitionStatus,
              ...updates
            } = toast;
            this.updateToastInternal(toast.id, updates, true, true);
            return toast.id;
          }
        }
      }
      const toastToAdd = {
        ...toast,
        id,
        updateKey: 0,
        transitionStatus: "starting"
      };
      const updatedToasts = [toastToAdd, ...this.state.toasts];
      this.setToasts(applyLimited(updatedToasts, limit));
      const duration = toastToAdd.timeout ?? timeout;
      if (toastToAdd.type !== "loading" && duration > 0) {
        this.scheduleTimer(id, duration, () => this.closeToast(id));
      }
      if (selectors.expandedOrOutOfFocus(this.state)) {
        this.pauseTimers();
      }
      return id;
    });
    __publicField(this, "updateToast", (id, updates) => {
      const prevToast = selectors.toast(this.state, id);
      if (!prevToast || prevToast.transitionStatus === "ending") {
        return;
      }
      this.updateToastInternal(id, typeof updates === "function" ? updates(prevToast) : updates, false, true);
    });
    __publicField(this, "updateToastInternal", (id, updates, resetTimer = false, markUpdated = false) => {
      const {
        timeout,
        toasts
      } = this.state;
      const prevToast = selectors.toast(this.state, id);
      if (!prevToast) {
        return;
      }
      if (prevToast.transitionStatus === "ending") {
        return;
      }
      const nextToast = {
        ...prevToast,
        ...updates,
        ...markUpdated && {
          updateKey: prevToast.updateKey + 1
        }
      };
      this.setToasts(toasts.map((toast) => toast.id === id ? nextToast : toast));
      const nextTimeout = nextToast.timeout ?? timeout;
      const prevTimeout = prevToast.timeout ?? timeout;
      const timeoutUpdated = Object.hasOwn(updates, "timeout");
      const shouldHaveTimer = nextToast.transitionStatus !== "ending" && nextToast.type !== "loading" && nextTimeout > 0;
      const hasTimer = this.timers.has(id);
      const timeoutChanged = prevTimeout !== nextTimeout;
      const wasLoading = prevToast.type === "loading";
      if (!shouldHaveTimer && hasTimer) {
        this.clearTimer(id);
        return;
      }
      if (shouldHaveTimer && (!hasTimer || timeoutChanged || timeoutUpdated || wasLoading || resetTimer)) {
        this.clearTimer(id);
        this.scheduleTimer(id, nextTimeout, () => this.closeToast(id));
        if (selectors.expandedOrOutOfFocus(this.state)) {
          this.pauseTimers();
        }
      }
    });
    __publicField(this, "closeToast", (toastId) => {
      const closeAll = toastId === void 0;
      const {
        limit,
        toasts
      } = this.state;
      let toastsToClose;
      if (closeAll) {
        toastsToClose = toasts;
        this.clearTimers();
      } else {
        const toast = selectors.toast(this.state, toastId);
        if (!toast) {
          return;
        }
        toastsToClose = [toast];
        this.clearTimer(toastId);
      }
      const endingToasts = toasts.map((item) => closeAll || item.id === toastId ? {
        ...item,
        transitionStatus: "ending",
        height: 0
      } : item);
      const newToasts = applyLimited(endingToasts, limit);
      this.setToasts(newToasts, !newToasts.some((toast) => toast.transitionStatus !== "ending"));
      toastsToClose.forEach((toast) => {
        var _a;
        if (toast.transitionStatus !== "ending") {
          (_a = toast.onClose) == null ? void 0 : _a.call(toast);
        }
      });
      this.handleFocusManagement(toastId);
    });
    __publicField(this, "promiseToast", (promiseValue, options) => {
      const loadingOptions = resolvePromiseOptions(options.loading);
      const id = this.addToast({
        ...loadingOptions,
        type: "loading"
      });
      const handledPromise = promiseValue.then((result) => {
        const successOptions = resolvePromiseOptions(options.success, result);
        this.updateToast(id, {
          ...successOptions,
          type: "success",
          timeout: successOptions.timeout
        });
        return result;
      }).catch((error) => {
        const errorOptions = resolvePromiseOptions(options.error, error);
        this.updateToast(id, {
          ...errorOptions,
          type: "error",
          timeout: errorOptions.timeout
        });
        return Promise.reject(error);
      });
      if ({}.hasOwnProperty.call(options, "setPromise")) {
        options.setPromise(handledPromise);
      }
      return handledPromise;
    });
    __publicField(this, "handleDocumentPointerDown", (event) => {
      if (event.pointerType !== "touch") {
        return;
      }
      const target = getTarget(event);
      if (contains(this.state.viewport, target)) {
        return;
      }
      this.resumeTimers();
      this.update({
        hovering: false,
        focused: false
      });
    });
  }
  syncProviderProps(timeout, limit) {
    const limitChanged = this.state.limit !== limit;
    if (this.state.timeout === timeout && !limitChanged) {
      return;
    }
    const updates = {
      timeout,
      limit
    };
    if (limitChanged) {
      const newToasts = applyLimited(this.state.toasts, limit);
      updates.toasts = newToasts;
      updates.toastMetadata = createToastMetadata(newToasts);
    }
    this.update(updates);
  }
  removeToast(toastId, skipOnRemove = false) {
    var _a;
    const index2 = selectors.toastIndex(this.state, toastId);
    if (index2 === -1) {
      return;
    }
    const toast = this.state.toasts[index2];
    if (!skipOnRemove) {
      (_a = toast == null ? void 0 : toast.onRemove) == null ? void 0 : _a.call(toast);
    }
    const newToasts = [...this.state.toasts];
    newToasts.splice(index2, 1);
    this.setToasts(newToasts);
  }
  pauseTimers() {
    if (this.areTimersPaused) {
      return;
    }
    this.areTimersPaused = true;
    this.timers.forEach((timer) => {
      if (timer.timeout) {
        timer.timeout.clear();
        timer.remaining = Math.max(timer.remaining - (Date.now() - timer.start), 0);
      }
    });
  }
  resumeTimers() {
    if (!this.areTimersPaused) {
      return;
    }
    this.areTimersPaused = false;
    this.timers.forEach((timer, id) => {
      timer.remaining = timer.remaining > 0 ? timer.remaining : timer.delay;
      timer.timeout ?? (timer.timeout = Timeout.create());
      timer.timeout.start(timer.remaining, () => {
        this.handleTimerFired(id);
        timer.callback();
      });
      timer.start = Date.now();
    });
  }
  restoreFocusToPrevElement() {
    var _a;
    (_a = this.state.prevFocusElement) == null ? void 0 : _a.focus({
      preventScroll: true
    });
  }
  scheduleTimer(id, delay, callback) {
    const start = Date.now();
    const shouldStartActive = !selectors.expandedOrOutOfFocus(this.state);
    const currentTimeout = shouldStartActive ? Timeout.create() : void 0;
    currentTimeout == null ? void 0 : currentTimeout.start(delay, () => {
      this.handleTimerFired(id);
      callback();
    });
    this.timers.set(id, {
      timeout: currentTimeout,
      start,
      delay,
      remaining: delay,
      callback
    });
  }
  clearTimers() {
    this.timers.forEach((timer) => {
      var _a;
      (_a = timer.timeout) == null ? void 0 : _a.clear();
    });
    this.timers.clear();
    this.areTimersPaused = false;
  }
  clearTimer(id) {
    var _a;
    const timer = this.timers.get(id);
    (_a = timer == null ? void 0 : timer.timeout) == null ? void 0 : _a.clear();
    this.timers.delete(id);
    this.resetPausedStateIfNoTimersRemain();
  }
  handleTimerFired(id) {
    this.timers.delete(id);
    this.resetPausedStateIfNoTimersRemain();
  }
  resetPausedStateIfNoTimersRemain() {
    if (this.timers.size === 0) {
      this.areTimersPaused = false;
    }
  }
  setToasts(newToasts, clearInteraction = newToasts.length === 0) {
    const updates = {
      toasts: newToasts,
      toastMetadata: createToastMetadata(newToasts)
    };
    if (clearInteraction) {
      updates.hovering = false;
      updates.focused = false;
    }
    this.update(updates);
  }
  handleFocusManagement(toastId) {
    var _a, _b;
    const activeEl = activeElement(ownerDocument(this.state.viewport));
    if (!this.state.viewport || !contains(this.state.viewport, activeEl) || !matchesFocusVisible(activeEl)) {
      return;
    }
    if (toastId === void 0) {
      this.restoreFocusToPrevElement();
      return;
    }
    const toasts = selectors.toasts(this.state);
    const currentIndex = selectors.toastIndex(this.state, toastId);
    const scan = (from, step) => {
      for (let index2 = from; index2 >= 0 && index2 < toasts.length; index2 += step) {
        if (toasts[index2].transitionStatus !== "ending") {
          return toasts[index2];
        }
      }
      return null;
    };
    const nextToast = scan(currentIndex + 1, 1) ?? scan(currentIndex - 1, -1);
    if (nextToast) {
      (_b = (_a = nextToast.ref) == null ? void 0 : _a.current) == null ? void 0 : _b.focus();
    } else {
      this.restoreFocusToPrevElement();
    }
  }
};

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/provider/ToastProvider.mjs
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var ToastProvider = function ToastProvider2(props) {
  const {
    children,
    timeout = 5e3,
    limit = 3,
    toastManager
  } = props;
  const store = useRefWithInit(() => new ToastStore({
    timeout,
    limit,
    viewport: null,
    toasts: [],
    hovering: false,
    focused: false,
    isWindowFocused: true,
    prevFocusElement: null
  })).current;
  useOnMount(store.disposeEffect);
  React2.useEffect(function subscribeToToastManager() {
    if (!toastManager) {
      return void 0;
    }
    const unsubscribe = toastManager[" subscribe"](({
      action,
      options
    }) => {
      const id = options.id;
      if (action === "promise" && options.promise) {
        store.promiseToast(options.promise, options);
      } else if (action === "update" && id) {
        store.updateToast(id, options.updates);
      } else if (action === "close") {
        store.closeToast(id);
      } else {
        store.addToast(options);
      }
    });
    return unsubscribe;
  }, [store, toastManager]);
  return (0, import_jsx_runtime.jsxs)(ToastContext.Provider, {
    value: store,
    children: [(0, import_jsx_runtime.jsx)(ToastProviderPropsSynchronizer, {
      store,
      timeout,
      limit
    }), children]
  });
};
if (true) ToastProvider.displayName = "ToastProvider";
function ToastProviderPropsSynchronizer(props) {
  const {
    store,
    timeout,
    limit
  } = props;
  useIsoLayoutEffect(() => {
    store.syncProviderProps(timeout, limit);
  }, [store, timeout, limit]);
  return null;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/viewport/ToastViewport.mjs
var React3 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/viewport/ToastViewportCssVars.mjs
var ToastViewportCssVars_exports = {};
__export(ToastViewportCssVars_exports, {
  frontmostHeight: () => frontmostHeight
});
var frontmostHeight = "--toast-frontmost-height";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/viewport/ToastViewport.mjs
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var ToastViewport = React3.forwardRef(function ToastViewport2(componentProps, forwardedRef) {
  var _a;
  const {
    render,
    className,
    style,
    children,
    ...elementProps
  } = componentProps;
  const store = useToastProviderContext();
  const windowFocusTimeout = useTimeout();
  const handlingFocusGuardRef = React3.useRef(false);
  const markedReadyForMouseLeaveRef = React3.useRef(false);
  const touchActiveRef = React3.useRef(false);
  const isEmpty = store.useState("isEmpty");
  const toasts = store.useState("toasts");
  const focused = store.useState("focused");
  const expanded4 = store.useState("expanded");
  const prevFocusElement = store.useState("prevFocusElement");
  const frontmostHeight2 = (_a = toasts[0]) == null ? void 0 : _a.height;
  const hasTransitioningToasts = toasts.some((toast) => toast.transitionStatus === "ending");
  const highPriorityToasts = toasts.filter((toast) => toast.priority === "high");
  React3.useEffect(() => {
    const viewport = store.state.viewport;
    if (!viewport || isEmpty) {
      return void 0;
    }
    const win = getWindow(viewport);
    const doc = ownerDocument(viewport);
    function handleGlobalKeyDown(event) {
      if (event.key === "F6" && getTarget(event) !== viewport) {
        event.preventDefault();
        store.set("prevFocusElement", activeElement(doc));
        viewport == null ? void 0 : viewport.focus({
          preventScroll: true
        });
        store.pauseTimers();
        store.set("focused", true);
      }
    }
    function handleWindowBlur(event) {
      if (getTarget(event) !== win) {
        return;
      }
      store.set("isWindowFocused", false);
      store.pauseTimers();
    }
    function handleWindowFocus(event) {
      if (event.relatedTarget) {
        return;
      }
      const target = getTarget(event);
      const activeEl = activeElement(ownerDocument(viewport));
      if (target === win || !contains(viewport, target) || !matchesFocusVisible(activeEl)) {
        store.resumeTimers();
      }
      windowFocusTimeout.start(0, () => store.set("isWindowFocused", true));
    }
    return mergeCleanups(addEventListener(win, "keydown", handleGlobalKeyDown), addEventListener(win, "blur", handleWindowBlur, true), addEventListener(win, "focus", handleWindowFocus, true), addEventListener(doc, "pointerdown", store.handleDocumentPointerDown, true));
  }, [store, windowFocusTimeout, isEmpty]);
  function handleFocusGuard(event) {
    var _a2, _b;
    handlingFocusGuardRef.current = true;
    const firstFocusableToast = event.relatedTarget === store.state.viewport ? toasts.find((toast) => toast.transitionStatus !== "ending" && !toast.limited) : void 0;
    if (firstFocusableToast) {
      (_b = (_a2 = firstFocusableToast.ref) == null ? void 0 : _a2.current) == null ? void 0 : _b.focus();
    } else {
      store.restoreFocusToPrevElement();
    }
  }
  function handleKeyDown(event) {
    if (event.key === "Tab" && event.shiftKey && getTarget(event.nativeEvent) === store.state.viewport) {
      event.preventDefault();
      store.restoreFocusToPrevElement();
    }
  }
  function flushMouseLeave() {
    const hasEndingToasts = store.state.toasts.some((toast) => toast.transitionStatus === "ending");
    if (hasEndingToasts || touchActiveRef.current || !markedReadyForMouseLeaveRef.current) {
      return;
    }
    store.set("hovering", false);
    if (!store.select("expandedOrOutOfFocus")) {
      store.resumeTimers();
    }
    markedReadyForMouseLeaveRef.current = false;
  }
  React3.useEffect(flushMouseLeave, [hasTransitioningToasts, store]);
  function handleMouseEnter() {
    store.pauseTimers();
    store.set("hovering", true);
    markedReadyForMouseLeaveRef.current = false;
  }
  function handleMouseLeave() {
    markedReadyForMouseLeaveRef.current = true;
    flushMouseLeave();
  }
  function handlePointerDown(event) {
    if (event.pointerType === "touch") {
      touchActiveRef.current = true;
    }
  }
  function handlePointerEnd(event) {
    if (event.pointerType !== "touch") {
      return;
    }
    touchActiveRef.current = false;
    flushMouseLeave();
  }
  function handleFocus() {
    if (handlingFocusGuardRef.current) {
      handlingFocusGuardRef.current = false;
      return;
    }
    if (focused) {
      return;
    }
    if (matchesFocusVisible(activeElement(ownerDocument(store.state.viewport)))) {
      store.set("focused", true);
      store.pauseTimers();
    }
  }
  function handleBlur(event) {
    if (!focused || contains(store.state.viewport, event.relatedTarget)) {
      return;
    }
    store.set("focused", false);
    if (!store.select("expandedOrOutOfFocus")) {
      store.resumeTimers();
    }
  }
  const defaultProps = {
    tabIndex: -1,
    role: "region",
    "aria-live": "polite",
    "aria-atomic": false,
    "aria-relevant": "additions text",
    "aria-label": "Notifications",
    onMouseEnter: handleMouseEnter,
    onMouseMove: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
    onFocus: handleFocus,
    onBlur: handleBlur,
    onKeyDown: handleKeyDown,
    onClick: handleFocus,
    onPointerDown: handlePointerDown,
    onPointerUp: handlePointerEnd,
    onPointerCancel: handlePointerEnd,
    style: {
      [frontmostHeight]: frontmostHeight2 ? `${frontmostHeight2}px` : void 0
    }
  };
  const state = {
    expanded: expanded4
  };
  const focusGuard = !isEmpty && prevFocusElement && (0, import_jsx_runtime2.jsx)(FocusGuard, {
    onFocus: handleFocusGuard
  });
  const element = useRenderElement("div", componentProps, {
    ref: [forwardedRef, store.setViewport],
    state,
    props: [defaultProps, elementProps, {
      children: (0, import_jsx_runtime2.jsxs)(React3.Fragment, {
        children: [focusGuard, children, focusGuard]
      })
    }]
  });
  return (0, import_jsx_runtime2.jsxs)(React3.Fragment, {
    children: [focusGuard, element, !focused && highPriorityToasts.length > 0 && (0, import_jsx_runtime2.jsx)("div", {
      style: visuallyHidden,
      children: highPriorityToasts.map((toast) => (0, import_jsx_runtime2.jsxs)("div", {
        role: "alert",
        "aria-atomic": true,
        children: [(0, import_jsx_runtime2.jsx)("div", {
          children: toast.title
        }), (0, import_jsx_runtime2.jsx)("div", {
          children: toast.description
        })]
      }, toast.id))
    })]
  });
});
if (true) ToastViewport.displayName = "ToastViewport";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/root/ToastRoot.mjs
var React6 = __toESM(require_react(), 1);
var ReactDOM = __toESM(require_react_dom(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/root/ToastRootContext.mjs
var React4 = __toESM(require_react(), 1);
var ToastRootContext = React4.createContext(void 0);
if (true) ToastRootContext.displayName = "ToastRootContext";
function useToastRootContext() {
  const context = React4.useContext(ToastRootContext);
  if (!context) {
    throw new Error(true ? "Base UI: ToastRootContext is missing. Toast parts must be used within <Toast.Root>." : formatErrorMessage_default(66));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/useSwipeDismiss.mjs
var React5 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/scrollable.mjs
function isScrollableY(element, allowOverflowIntent = false) {
  const {
    overflowY
  } = getComputedStyle(element);
  if (overflowY !== "auto" && overflowY !== "scroll") {
    return false;
  }
  return allowOverflowIntent ? element.clientHeight > 0 : element.scrollHeight > element.clientHeight;
}
function isScrollableX(element, allowOverflowIntent = false) {
  const {
    overflowX
  } = getComputedStyle(element);
  if (overflowX !== "auto" && overflowX !== "scroll") {
    return false;
  }
  return allowOverflowIntent ? element.clientWidth > 0 : element.scrollWidth > element.clientWidth;
}
function isScrollable(element, axis, allowOverflowIntent = false) {
  return axis === "vertical" ? isScrollableY(element, allowOverflowIntent) : isScrollableX(element, allowOverflowIntent);
}
function findScrollableAncestor(target, root, axis, allowOverflowIntent = false) {
  let node = target;
  while (isElement(node) && node !== root && !isLastTraversableNode(node)) {
    if (isHTMLElement(node) && isScrollable(node, axis, allowOverflowIntent)) {
      return node;
    }
    node = getParentNode(node);
  }
  return null;
}
function findScrollableTouchTarget(target, root, axis = "vertical", allowOverflowIntent = false) {
  return findScrollableAncestor(target, root, axis, allowOverflowIntent) ?? (isScrollable(root, axis, allowOverflowIntent) ? root : null);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/getElementAtPoint.mjs
function getElementAtPoint(root, x, y) {
  return typeof (root == null ? void 0 : root.elementFromPoint) === "function" ? root.elementFromPoint(x, y) : null;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/useSwipeDismiss.mjs
var DEFAULT_SWIPE_THRESHOLD = 40;
var REVERSE_CANCEL_THRESHOLD = 10;
var MIN_VELOCITY_DURATION_MS = 50;
var MIN_RELEASE_VELOCITY_DURATION_MS = 4;
var MAX_RELEASE_VELOCITY_AGE_MS = 80;
var MIN_VELOCITY_SAMPLE_DISTANCE = 1;
var DEFAULT_IGNORE_SELECTOR = 'button,a,input,select,textarea,label,[role="button"]';
function getDisplacement(direction, deltaX, deltaY) {
  switch (direction) {
    case "up":
      return -deltaY;
    case "down":
      return deltaY;
    case "left":
      return -deltaX;
    case "right":
      return deltaX;
    default:
      return 0;
  }
}
function getValidTimeStamp(timeStamp) {
  return Number.isFinite(timeStamp) && timeStamp > 0 ? timeStamp : null;
}
function getDragTransform(dragOffset, scale) {
  return `translate3d(${dragOffset.x}px,${dragOffset.y}px,0) scale(${scale})`;
}
function hasPrimaryMouseButton(buttons) {
  return buttons % 2 === 1;
}
function safelyChangePointerCapture(element, pointerId, method) {
  const pointerCaptureMethod = element[method];
  if (typeof pointerCaptureMethod !== "function") {
    return;
  }
  try {
    pointerCaptureMethod.call(element, pointerId);
  } catch (error) {
    if (error && typeof error === "object" && "name" in error && error.name === "NotFoundError") {
      return;
    }
    throw error;
  }
}
function useSwipeDismiss(options) {
  const {
    enabled,
    directions,
    elementRef,
    movementCssVars,
    canStart,
    ignoreSelectorWhenTouch = true,
    ignoreScrollableAncestors = false,
    swipeThreshold: swipeThresholdProp,
    onDismiss,
    onProgress,
    onCancel,
    onSwipeStart,
    onRelease,
    onSwipingChange,
    trackDrag = true
  } = options;
  const ignoreSelector = DEFAULT_IGNORE_SELECTOR;
  const primaryDirection = directions.length === 1 ? directions[0] : void 0;
  const swipeThresholdDefault = Math.max(0, typeof swipeThresholdProp === "number" ? swipeThresholdProp : DEFAULT_SWIPE_THRESHOLD);
  const allowLeft = directions.includes("left");
  const allowRight = directions.includes("right");
  const allowUp = directions.includes("up");
  const allowDown = directions.includes("down");
  const hasHorizontal = allowLeft || allowRight;
  const hasVertical = allowUp || allowDown;
  const scrollAxis = hasHorizontal ? "horizontal" : "vertical";
  const [currentSwipeDirection, setCurrentSwipeDirection] = React5.useState(void 0);
  const [isSwiping, setIsSwiping] = React5.useState(false);
  const [dragDismissed, setDragDismissed] = React5.useState(false);
  const dragStartPosRef = React5.useRef({
    x: 0,
    y: 0
  });
  const dragOffsetRef = React5.useRef({
    x: 0,
    y: 0
  });
  const lastMovePosRef = React5.useRef(null);
  const initialTransformRef = React5.useRef({
    x: 0,
    y: 0,
    scale: 1
  });
  const intendedSwipeDirectionRef = React5.useRef(void 0);
  const maxSwipeDisplacementRef = React5.useRef(0);
  const cancelledSwipeRef = React5.useRef(false);
  const swipeCancelBaselineRef = React5.useRef({
    x: 0,
    y: 0
  });
  const isFirstPointerMoveRef = React5.useRef(false);
  const pendingSwipeRef = React5.useRef(false);
  const pendingSwipeStartPosRef = React5.useRef(null);
  const swipeFromScrollableRef = React5.useRef(false);
  const sawPrimaryButtonsOnMoveRef = React5.useRef(false);
  const elementSizeRef = React5.useRef({
    width: 0,
    height: 0
  });
  const swipeProgressRef = React5.useRef(0);
  const swipeThresholdRef = React5.useRef(swipeThresholdDefault);
  const swipeThresholdFunctionRef = React5.useRef(null);
  const swipeStartTimeRef = React5.useRef(null);
  const lastDragSampleRef = React5.useRef(null);
  const hasStationarySampleRef = React5.useRef(false);
  const lastDragVelocityRef = React5.useRef({
    x: 0,
    y: 0
  });
  const lastProgressDetailsRef = React5.useRef(null);
  const isSwipingRef = React5.useRef(false);
  const dragStyleSnapshotRef = React5.useRef(null);
  const setSwiping = useStableCallback((nextSwiping) => {
    if (isSwipingRef.current === nextSwiping) {
      return;
    }
    isSwipingRef.current = nextSwiping;
    setIsSwiping(nextSwiping);
    onSwipingChange == null ? void 0 : onSwipingChange(nextSwiping);
  });
  function resolveSwipeThreshold(direction) {
    if (!direction) {
      return;
    }
    const element = elementRef.current;
    const thresholdFunction = swipeThresholdFunctionRef.current;
    if (!element || !thresholdFunction) {
      return;
    }
    const value = thresholdFunction({
      element,
      direction
    });
    swipeThresholdRef.current = Math.max(0, value);
  }
  const updateSwipeProgress = useStableCallback((progress, details) => {
    const nextProgress = Number.isFinite(progress) ? clamp(progress, 0, 1) : 0;
    const progressChanged = nextProgress !== swipeProgressRef.current;
    let detailsChanged = false;
    if (details) {
      const lastDetails = lastProgressDetailsRef.current;
      detailsChanged = !lastDetails || lastDetails.deltaX !== details.deltaX || lastDetails.deltaY !== details.deltaY || lastDetails.direction !== details.direction;
    }
    if (!progressChanged && !detailsChanged) {
      return;
    }
    swipeProgressRef.current = nextProgress;
    if (details) {
      lastProgressDetailsRef.current = details;
    } else if (progressChanged) {
      lastProgressDetailsRef.current = null;
    }
    onProgress == null ? void 0 : onProgress(nextProgress, details);
  });
  const syncDragStyles = useStableCallback((swiping2) => {
    const element = elementRef.current;
    if (!trackDrag || !element) {
      if (!swiping2) {
        dragStyleSnapshotRef.current = null;
      }
      return;
    }
    const style = element.style;
    const dragStyleSnapshot = dragStyleSnapshotRef.current;
    if (swiping2) {
      if (!dragStyleSnapshot) {
        dragStyleSnapshotRef.current = [style.transition, style.transform];
      }
      style.transition = "none";
    } else if (dragStyleSnapshot) {
      [style.transition, style.transform] = dragStyleSnapshot;
      dragStyleSnapshotRef.current = null;
    }
    const dragOffset = dragOffsetRef.current;
    const initialTransform = initialTransformRef.current;
    const deltaX = dragOffset.x - initialTransform.x;
    const deltaY = dragOffset.y - initialTransform.y;
    if (swiping2) {
      style.transform = getDragTransform(dragOffset, initialTransform.scale);
    }
    style.setProperty(movementCssVars.x, `${deltaX}px`);
    style.setProperty(movementCssVars.y, `${deltaY}px`);
  });
  function recordDragSample(offset, timeStamp) {
    if (timeStamp === null) {
      return;
    }
    const lastSample = lastDragSampleRef.current;
    if (lastSample && timeStamp > lastSample.time) {
      const stationary = Math.abs(offset.x - lastSample.x) < MIN_VELOCITY_SAMPLE_DISTANCE && Math.abs(offset.y - lastSample.y) < MIN_VELOCITY_SAMPLE_DISTANCE;
      const skipSample = stationary && !hasStationarySampleRef.current;
      hasStationarySampleRef.current = stationary;
      if (skipSample) {
        return;
      }
      const durationMs = Math.max(timeStamp - lastSample.time, MIN_RELEASE_VELOCITY_DURATION_MS);
      lastDragVelocityRef.current = {
        x: (offset.x - lastSample.x) / durationMs,
        y: (offset.y - lastSample.y) / durationMs
      };
    }
    lastDragSampleRef.current = {
      x: offset.x,
      y: offset.y,
      time: timeStamp
    };
  }
  const reset = React5.useCallback(() => {
    setCurrentSwipeDirection(void 0);
    setSwiping(false);
    setDragDismissed(false);
    updateSwipeProgress(0);
    swipeThresholdRef.current = swipeThresholdDefault;
    swipeThresholdFunctionRef.current = null;
    dragStartPosRef.current = {
      x: 0,
      y: 0
    };
    dragOffsetRef.current = {
      x: 0,
      y: 0
    };
    initialTransformRef.current = {
      x: 0,
      y: 0,
      scale: 1
    };
    intendedSwipeDirectionRef.current = void 0;
    maxSwipeDisplacementRef.current = 0;
    cancelledSwipeRef.current = false;
    swipeCancelBaselineRef.current = {
      x: 0,
      y: 0
    };
    isFirstPointerMoveRef.current = false;
    lastMovePosRef.current = null;
    pendingSwipeRef.current = false;
    pendingSwipeStartPosRef.current = null;
    swipeFromScrollableRef.current = false;
    sawPrimaryButtonsOnMoveRef.current = false;
    elementSizeRef.current = {
      width: 0,
      height: 0
    };
    swipeStartTimeRef.current = null;
    lastDragSampleRef.current = null;
    hasStationarySampleRef.current = false;
    lastDragVelocityRef.current = {
      x: 0,
      y: 0
    };
    lastProgressDetailsRef.current = null;
    syncDragStyles(false);
  }, [setSwiping, swipeThresholdDefault, syncDragStyles, updateSwipeProgress]);
  function getPrimaryPointerPosition(event) {
    if ("touches" in event) {
      const touch = event.touches[0];
      return touch ? {
        x: touch.clientX,
        y: touch.clientY
      } : null;
    }
    return {
      x: event.clientX,
      y: event.clientY
    };
  }
  function isTouchLikeEvent(event) {
    if ("touches" in event) {
      return true;
    }
    return event.pointerType === "touch";
  }
  function getTargetAtPoint(position, nativeEvent) {
    var _a;
    const root = (_a = elementRef.current) == null ? void 0 : _a.getRootNode();
    const elementAtPoint = getElementAtPoint(root, position.x, position.y);
    const target = elementAtPoint ?? getTarget(nativeEvent);
    return target;
  }
  function findGestureScrollableTouchTarget(target, root) {
    const find = (axis) => {
      const scrollTarget = findScrollableTouchTarget(target, root, axis);
      const doc = ownerDocument(scrollTarget);
      return scrollTarget === doc.body || scrollTarget === doc.documentElement ? null : scrollTarget;
    };
    return find(scrollAxis);
  }
  function startSwipeAtPosition(event, position, startOptions) {
    swipeFromScrollableRef.current = false;
    const touchLike = isTouchLikeEvent(event);
    const target = getTargetAtPoint(position, event.nativeEvent);
    const doc = ownerDocument(elementRef.current);
    const body = doc.body;
    const scrollableTarget = touchLike && body ? findGestureScrollableTouchTarget(target, body) : null;
    const ignoreScrollableTarget = (startOptions == null ? void 0 : startOptions.ignoreScrollableTarget) ?? false;
    if (scrollableTarget && !ignoreScrollableTarget) {
      return false;
    }
    swipeFromScrollableRef.current = Boolean(scrollableTarget && ignoreScrollableTarget);
    const isInteractiveElement = closest(target, ignoreSelector);
    if (isInteractiveElement && (!touchLike || ignoreSelectorWhenTouch)) {
      return false;
    }
    const element = elementRef.current;
    if (ignoreScrollableAncestors && element && target) {
      const ignoreAncestors = (startOptions == null ? void 0 : startOptions.ignoreScrollableAncestors) ?? false;
      if (!ignoreAncestors && findScrollableAncestor(target, element, scrollAxis) != null) {
        return false;
      }
    }
    cancelledSwipeRef.current = false;
    intendedSwipeDirectionRef.current = void 0;
    maxSwipeDisplacementRef.current = 0;
    dragStartPosRef.current = position;
    swipeStartTimeRef.current = getValidTimeStamp(event.timeStamp);
    lastDragSampleRef.current = null;
    hasStationarySampleRef.current = false;
    lastDragVelocityRef.current = {
      x: 0,
      y: 0
    };
    swipeCancelBaselineRef.current = position;
    lastMovePosRef.current = position;
    swipeThresholdRef.current = swipeThresholdDefault;
    swipeThresholdFunctionRef.current = typeof swipeThresholdProp === "function" ? swipeThresholdProp : null;
    if (element) {
      elementSizeRef.current = {
        width: element.offsetWidth,
        height: element.offsetHeight
      };
      resolveSwipeThreshold(primaryDirection);
      const transform = getElementTransform(element);
      initialTransformRef.current = transform;
      dragOffsetRef.current = {
        x: transform.x,
        y: transform.y
      };
      recordDragSample({
        x: transform.x,
        y: transform.y
      }, swipeStartTimeRef.current);
      if (!("touches" in event)) {
        safelyChangePointerCapture(element, event.pointerId, "setPointerCapture");
      }
    }
    onSwipeStart == null ? void 0 : onSwipeStart(event.nativeEvent);
    setSwiping(true);
    isFirstPointerMoveRef.current = true;
    updateSwipeProgress(0);
    syncDragStyles(true);
    return true;
  }
  function resetPendingSwipeState() {
    clearPendingSwipeStartState();
    swipeFromScrollableRef.current = false;
    lastMovePosRef.current = null;
  }
  function clearPendingSwipeStartState() {
    pendingSwipeRef.current = false;
    pendingSwipeStartPosRef.current = null;
  }
  function cancelSwipeInteraction(event) {
    resetPendingSwipeState();
    if (!isSwipingRef.current) {
      return;
    }
    setSwiping(false);
    const resolvedInitialTransform = initialTransformRef.current;
    dragOffsetRef.current = {
      x: resolvedInitialTransform.x,
      y: resolvedInitialTransform.y
    };
    setCurrentSwipeDirection(void 0);
    sawPrimaryButtonsOnMoveRef.current = false;
    syncDragStyles(false);
    const element = elementRef.current;
    if (element) {
      safelyChangePointerCapture(element, event.pointerId, "releasePointerCapture");
    }
    updateSwipeProgress(0, {
      deltaX: 0,
      deltaY: 0,
      direction: void 0
    });
    onCancel == null ? void 0 : onCancel(event.nativeEvent);
  }
  function applyDirectionalDamping(deltaX, deltaY) {
    const exponent = (value) => Math.sign(value) * Math.abs(value) ** 0.5;
    const dampAxis = (delta, allowNegative, allowPositive) => {
      if (!allowNegative && delta < 0 || !allowPositive && delta > 0) {
        return exponent(delta);
      }
      return delta;
    };
    const newDeltaX = hasHorizontal ? dampAxis(deltaX, allowLeft, allowRight) : exponent(deltaX);
    const newDeltaY = hasVertical ? dampAxis(deltaY, allowUp, allowDown) : exponent(deltaY);
    return {
      x: newDeltaX,
      y: newDeltaY
    };
  }
  function canSwipeFromScrollEdgeOnPendingMove(scrollTarget, deltaX, deltaY) {
    const canSwipeOnAxis = (delta, scrollOffset, maxScrollOffset, allowTowardStart, allowTowardEnd) => delta > 0 && scrollOffset <= 0 && allowTowardStart || delta < 0 && scrollOffset >= Math.max(0, maxScrollOffset) && allowTowardEnd;
    if (hasVertical && deltaY !== 0) {
      return canSwipeOnAxis(deltaY, scrollTarget.scrollTop, scrollTarget.scrollHeight - scrollTarget.clientHeight, allowDown, allowUp);
    }
    if (hasHorizontal && deltaX !== 0) {
      return canSwipeOnAxis(deltaX, scrollTarget.scrollLeft, scrollTarget.scrollWidth - scrollTarget.clientWidth, allowRight, allowLeft);
    }
    return null;
  }
  const handleStart = useStableCallback((event) => {
    if (!enabled) {
      return;
    }
    if (event.defaultPrevented || event.nativeEvent.defaultPrevented) {
      return;
    }
    if (!("touches" in event) && event.button !== 0) {
      return;
    }
    const startPos = getPrimaryPointerPosition(event);
    if (!startPos) {
      return;
    }
    pendingSwipeRef.current = true;
    pendingSwipeStartPosRef.current = startPos;
    swipeFromScrollableRef.current = false;
    sawPrimaryButtonsOnMoveRef.current = !("touches" in event);
    const allowedToStart = canStart ? canStart(startPos, {
      nativeEvent: event.nativeEvent,
      direction: primaryDirection
    }) : true;
    if (!allowedToStart) {
      return;
    }
    if (startSwipeAtPosition(event, startPos)) {
      clearPendingSwipeStartState();
    }
  });
  function handleMoveCore(event, position, movement) {
    if (!enabled || !isSwipingRef.current) {
      return;
    }
    const target = getTarget(event.nativeEvent);
    if (isTouchLikeEvent(event) && !swipeFromScrollableRef.current) {
      const boundaryElement = event.currentTarget;
      if (findGestureScrollableTouchTarget(target, boundaryElement)) {
        return;
      }
    }
    if (!("touches" in event)) {
      event.preventDefault();
    }
    if (isFirstPointerMoveRef.current) {
      isFirstPointerMoveRef.current = false;
      if (trackDrag) {
        dragStartPosRef.current = position;
        const moveTime = getValidTimeStamp(event.timeStamp);
        if (moveTime !== null) {
          swipeStartTimeRef.current = moveTime;
        }
        lastDragSampleRef.current = null;
        hasStationarySampleRef.current = false;
      }
    }
    const clientX = position.x;
    const clientY = position.y;
    const movementX = movement.x;
    const movementY = movement.y;
    if (movementY < 0 && clientY > swipeCancelBaselineRef.current.y || movementY > 0 && clientY < swipeCancelBaselineRef.current.y) {
      swipeCancelBaselineRef.current = {
        x: swipeCancelBaselineRef.current.x,
        y: clientY
      };
    }
    if (movementX < 0 && clientX > swipeCancelBaselineRef.current.x || movementX > 0 && clientX < swipeCancelBaselineRef.current.x) {
      swipeCancelBaselineRef.current = {
        x: clientX,
        y: swipeCancelBaselineRef.current.y
      };
    }
    const deltaX = clientX - dragStartPosRef.current.x;
    const deltaY = clientY - dragStartPosRef.current.y;
    const cancelDeltaY = clientY - swipeCancelBaselineRef.current.y;
    const cancelDeltaX = clientX - swipeCancelBaselineRef.current.x;
    let candidate;
    if (!intendedSwipeDirectionRef.current) {
      if (Math.abs(deltaX) >= Math.abs(deltaY)) {
        candidate = deltaX > 0 ? "right" : "left";
      } else {
        candidate = deltaY > 0 ? "down" : "up";
      }
      if (candidate) {
        const isAllowed = candidate === "left" && allowLeft || candidate === "right" && allowRight || candidate === "up" && allowUp || candidate === "down" && allowDown;
        if (isAllowed) {
          intendedSwipeDirectionRef.current = candidate;
          maxSwipeDisplacementRef.current = getDisplacement(candidate, deltaX, deltaY);
          setCurrentSwipeDirection(candidate);
          resolveSwipeThreshold(candidate);
        }
      }
    } else {
      const direction = intendedSwipeDirectionRef.current;
      const currentDisplacement = getDisplacement(direction, cancelDeltaX, cancelDeltaY);
      if (currentDisplacement > swipeThresholdRef.current) {
        cancelledSwipeRef.current = false;
        setCurrentSwipeDirection(direction);
      } else if (!(allowLeft && allowRight) && !(allowUp && allowDown) && maxSwipeDisplacementRef.current - currentDisplacement >= REVERSE_CANCEL_THRESHOLD) {
        cancelledSwipeRef.current = true;
      }
    }
    const dampedDelta = applyDirectionalDamping(deltaX, deltaY);
    let newOffsetX = initialTransformRef.current.x;
    let newOffsetY = initialTransformRef.current.y;
    if (hasHorizontal) {
      newOffsetX += dampedDelta.x;
    }
    if (hasVertical) {
      newOffsetY += dampedDelta.y;
    }
    const previousOffset = dragOffsetRef.current;
    const offsetChanged = newOffsetX !== previousOffset.x || newOffsetY !== previousOffset.y;
    dragOffsetRef.current = {
      x: newOffsetX,
      y: newOffsetY
    };
    if (offsetChanged) {
      syncDragStyles(true);
    }
    recordDragSample({
      x: newOffsetX,
      y: newOffsetY
    }, getValidTimeStamp(event.timeStamp));
    const dragDeltaX = newOffsetX - initialTransformRef.current.x;
    const dragDeltaY = newOffsetY - initialTransformRef.current.y;
    const progressDetails = {
      deltaX: dragDeltaX,
      deltaY: dragDeltaY,
      direction: intendedSwipeDirectionRef.current
    };
    let progress = 0;
    const progressDirection = primaryDirection ?? intendedSwipeDirectionRef.current;
    if (progressDirection) {
      const size = progressDirection === "left" || progressDirection === "right" ? elementSizeRef.current.width : elementSizeRef.current.height;
      const scale = initialTransformRef.current.scale || 1;
      const progressDisplacement = getDisplacement(progressDirection, dragDeltaX, dragDeltaY);
      if (size > 0 && scale > 0 && progressDisplacement > 0) {
        progress = progressDisplacement / (size * scale);
      }
    }
    updateSwipeProgress(progress, progressDetails);
  }
  const handleEnd = useStableCallback((event) => {
    if (!enabled) {
      return;
    }
    const resolvedDragOffset = dragOffsetRef.current;
    const resolvedInitialTransform = initialTransformRef.current;
    const releaseDeltaX = resolvedDragOffset.x - resolvedInitialTransform.x;
    const releaseDeltaY = resolvedDragOffset.y - resolvedInitialTransform.y;
    const progressDetails = {
      deltaX: releaseDeltaX,
      deltaY: releaseDeltaY,
      direction: intendedSwipeDirectionRef.current
    };
    if (!isSwipingRef.current) {
      resetPendingSwipeState();
      updateSwipeProgress(0, progressDetails);
      return;
    }
    setSwiping(false);
    resetPendingSwipeState();
    sawPrimaryButtonsOnMoveRef.current = false;
    const element = elementRef.current;
    if (element) {
      if (!("touches" in event)) {
        safelyChangePointerCapture(element, event.pointerId, "releasePointerCapture");
      }
    }
    const deltaX = releaseDeltaX;
    const deltaY = releaseDeltaY;
    const startTime = swipeStartTimeRef.current;
    const endTime = getValidTimeStamp(event.timeStamp);
    const durationMs = startTime !== null && endTime !== null && endTime > startTime ? endTime - startTime : 0;
    const velocityDurationMs = durationMs > 0 ? Math.max(durationMs, MIN_VELOCITY_DURATION_MS) : 0;
    const velocityX = velocityDurationMs > 0 ? deltaX / velocityDurationMs : 0;
    const velocityY = velocityDurationMs > 0 ? deltaY / velocityDurationMs : 0;
    let releaseVelocityX = lastDragVelocityRef.current.x;
    let releaseVelocityY = lastDragVelocityRef.current.y;
    const lastSample = lastDragSampleRef.current;
    if (lastSample && endTime !== null && endTime >= lastSample.time) {
      const ageMs = endTime - lastSample.time;
      if (ageMs <= MAX_RELEASE_VELOCITY_AGE_MS) {
        const sampleDurationMs = Math.max(ageMs, MIN_RELEASE_VELOCITY_DURATION_MS);
        const deltaFromLastSampleX = resolvedDragOffset.x - lastSample.x;
        const deltaFromLastSampleY = resolvedDragOffset.y - lastSample.y;
        const sampleVelocityX = deltaFromLastSampleX / sampleDurationMs;
        const sampleVelocityY = deltaFromLastSampleY / sampleDurationMs;
        if (Math.abs(deltaFromLastSampleX) >= MIN_VELOCITY_SAMPLE_DISTANCE) {
          releaseVelocityX = sampleVelocityX;
        }
        if (Math.abs(deltaFromLastSampleY) >= MIN_VELOCITY_SAMPLE_DISTANCE) {
          releaseVelocityY = sampleVelocityY;
        }
      } else {
        releaseVelocityX = 0;
        releaseVelocityY = 0;
      }
    }
    const releaseDecision = onRelease == null ? void 0 : onRelease({
      event: event.nativeEvent,
      direction: intendedSwipeDirectionRef.current,
      deltaX,
      deltaY,
      velocityX,
      velocityY,
      releaseVelocityX,
      releaseVelocityY
    });
    const hasReleaseDecision = typeof releaseDecision === "boolean";
    if (cancelledSwipeRef.current && !hasReleaseDecision) {
      dragOffsetRef.current = {
        x: resolvedInitialTransform.x,
        y: resolvedInitialTransform.y
      };
      setCurrentSwipeDirection(void 0);
      syncDragStyles(false);
      updateSwipeProgress(0, progressDetails);
      return;
    }
    let shouldClose = false;
    let dismissDirection;
    if (hasReleaseDecision) {
      shouldClose = releaseDecision;
      dismissDirection = intendedSwipeDirectionRef.current ?? primaryDirection;
    } else {
      for (const direction of directions) {
        if (getDisplacement(direction, deltaX, deltaY) > swipeThresholdRef.current) {
          shouldClose = true;
          dismissDirection = direction;
          break;
        }
      }
    }
    if (shouldClose && dismissDirection) {
      setCurrentSwipeDirection(dismissDirection);
      setDragDismissed(true);
      syncDragStyles(false);
      onDismiss == null ? void 0 : onDismiss(event.nativeEvent, {
        direction: dismissDirection
      });
    } else {
      dragOffsetRef.current = {
        x: resolvedInitialTransform.x,
        y: resolvedInitialTransform.y
      };
      setCurrentSwipeDirection(void 0);
      syncDragStyles(false);
      updateSwipeProgress(0, progressDetails);
    }
  });
  const handleMove = useStableCallback((event) => {
    const currentPos = getPrimaryPointerPosition(event);
    if (!currentPos) {
      return;
    }
    let endAfterMove = false;
    if (!("touches" in event)) {
      const hasPrimaryButton = hasPrimaryMouseButton(event.buttons);
      if (hasPrimaryButton) {
        sawPrimaryButtonsOnMoveRef.current = true;
      }
      if (event.buttons !== 0 && !hasPrimaryButton) {
        cancelSwipeInteraction(event);
        return;
      }
      if (event.buttons === 0 && sawPrimaryButtonsOnMoveRef.current) {
        if (!isSwipingRef.current) {
          handleEnd(event);
          return;
        }
        endAfterMove = true;
      }
    }
    if (!isSwiping && pendingSwipeRef.current) {
      if (!isTouchLikeEvent(event) && (event.defaultPrevented || event.nativeEvent.defaultPrevented)) {
        resetPendingSwipeState();
        return;
      }
      const allowedToStart = canStart ? canStart(currentPos, {
        nativeEvent: event.nativeEvent,
        direction: primaryDirection
      }) : true;
      if (allowedToStart) {
        const pendingStartPos = pendingSwipeStartPosRef.current;
        let ignoreScrollableOnStart = false;
        if (isTouchLikeEvent(event)) {
          const element = elementRef.current;
          if (pendingStartPos && element) {
            const target = getTargetAtPoint(currentPos, event.nativeEvent);
            const doc = ownerDocument(element);
            const body = doc.body;
            const scrollTarget = body ? findGestureScrollableTouchTarget(target, body) : null;
            if (scrollTarget && (contains(element, scrollTarget) || contains(scrollTarget, element))) {
              const deltaX = currentPos.x - pendingStartPos.x;
              const deltaY = currentPos.y - pendingStartPos.y;
              const canSwipeFromEdge = canSwipeFromScrollEdgeOnPendingMove(scrollTarget, deltaX, deltaY);
              if (canSwipeFromEdge === false) {
                return;
              }
              if (canSwipeFromEdge === true) {
                ignoreScrollableOnStart = true;
              }
            }
          }
        }
        const started = startSwipeAtPosition(event, currentPos, {
          ignoreScrollableTarget: ignoreScrollableOnStart,
          ignoreScrollableAncestors: ignoreScrollableOnStart
        });
        if (started) {
          if (pendingStartPos && ignoreScrollableOnStart) {
            clearPendingSwipeStartState();
            dragStartPosRef.current = pendingStartPos;
            swipeCancelBaselineRef.current = pendingStartPos;
            lastMovePosRef.current = pendingStartPos;
            isFirstPointerMoveRef.current = false;
          } else {
            clearPendingSwipeStartState();
            swipeFromScrollableRef.current = false;
          }
        }
      }
    }
    const previousPos = lastMovePosRef.current;
    const movement = previousPos === null ? {
      x: 0,
      y: 0
    } : {
      x: currentPos.x - previousPos.x,
      y: currentPos.y - previousPos.y
    };
    lastMovePosRef.current = currentPos;
    handleMoveCore(event, currentPos, movement);
    if (endAfterMove && !("touches" in event)) {
      handleEnd(event);
    }
  });
  const moveNative = useStableCallback((nativeEvent, currentTarget) => {
    handleMove({
      touches: nativeEvent.touches,
      currentTarget,
      nativeEvent,
      defaultPrevented: nativeEvent.defaultPrevented,
      timeStamp: nativeEvent.timeStamp
    });
  });
  const getDragStyles = React5.useCallback(() => {
    const swiping2 = isSwipingRef.current;
    const dragOffset = dragOffsetRef.current;
    const initialTransform = initialTransformRef.current;
    const deltaX = dragOffset.x - initialTransform.x;
    const deltaY = dragOffset.y - initialTransform.y;
    if (!swiping2 && deltaX === 0 && deltaY === 0 && !dragDismissed) {
      return {
        [movementCssVars.x]: "0px",
        [movementCssVars.y]: "0px"
      };
    }
    return {
      transition: swiping2 ? "none" : void 0,
      // While swiping, freeze the element at its current visual transform so it doesn't snap to the
      // end position.
      transform: swiping2 ? getDragTransform(dragOffset, initialTransform.scale) : void 0,
      [movementCssVars.x]: `${deltaX}px`,
      [movementCssVars.y]: `${deltaY}px`
    };
  }, [dragDismissed, movementCssVars]);
  const getPointerProps = React5.useCallback(() => {
    if (!enabled) {
      return {};
    }
    return {
      onPointerDown: handleStart,
      onPointerMove: handleMove,
      onPointerUp: handleEnd,
      onPointerCancel: handleEnd
    };
  }, [enabled, handleEnd, handleMove, handleStart]);
  const getTouchProps = React5.useCallback(() => {
    if (!enabled) {
      return {};
    }
    return {
      onTouchStart: handleStart,
      onTouchMove: handleMove,
      onTouchEnd: handleEnd,
      onTouchCancel: handleEnd
    };
  }, [enabled, handleEnd, handleMove, handleStart]);
  return {
    swiping: isSwiping,
    swipeDirection: currentSwipeDirection,
    dragDismissed,
    getPointerProps,
    getTouchProps,
    moveNative,
    getDragStyles,
    reset
  };
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/root/ToastRootCssVars.mjs
var ToastRootCssVars_exports = {};
__export(ToastRootCssVars_exports, {
  height: () => height,
  index: () => index,
  offsetY: () => offsetY,
  swipeMovementX: () => swipeMovementX,
  swipeMovementY: () => swipeMovementY
});
var index = "--toast-index";
var offsetY = "--toast-offset-y";
var height = "--toast-height";
var swipeMovementX = "--toast-swipe-movement-x";
var swipeMovementY = "--toast-swipe-movement-y";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/root/ToastRootDataAttributes.mjs
var ToastRootDataAttributes_exports = {};
__export(ToastRootDataAttributes_exports, {
  endingStyle: () => endingStyle,
  expanded: () => expanded,
  limited: () => limited,
  startingStyle: () => startingStyle,
  swipeDirection: () => swipeDirection,
  swiping: () => swiping,
  type: () => type
});
var expanded = "data-expanded";
var limited = "data-limited";
var type = "data-type";
var swiping = "data-swiping";
var swipeDirection = "data-swipe-direction";
var startingStyle = TransitionStatusDataAttributes_exports.startingStyle;
var endingStyle = TransitionStatusDataAttributes_exports.endingStyle;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/root/ToastRoot.mjs
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var toastRootStateAttributesMapping = {
  ...transitionStatusMapping,
  swipeDirection(value) {
    return value ? {
      [swipeDirection]: value
    } : null;
  }
};
var SWIPE_THRESHOLD = 40;
var REVERSE_CANCEL_THRESHOLD2 = 10;
var OPPOSITE_DIRECTION_DAMPING_FACTOR = 0.5;
var MIN_DRAG_THRESHOLD = 1;
var TOAST_SWIPE_IGNORE_SELECTOR = `${BASE_UI_SWIPE_IGNORE_SELECTOR},${LEGACY_SWIPE_IGNORE_SELECTOR}`;
var ToastRoot = React6.forwardRef(function ToastRoot2(componentProps, forwardedRef) {
  var _a;
  const {
    toast,
    render,
    className,
    swipeDirection: swipeDirection2 = ["down", "right"],
    style,
    ...elementProps
  } = componentProps;
  const isAnchored = ((_a = toast.positionerProps) == null ? void 0 : _a.anchor) !== void 0;
  let swipeDirections = [];
  if (!isAnchored) {
    swipeDirections = Array.isArray(swipeDirection2) ? swipeDirection2 : [swipeDirection2];
  }
  const swipeEnabled = swipeDirections.length > 0;
  const store = useToastProviderContext();
  const [currentSwipeDirection, setCurrentSwipeDirection] = React6.useState(void 0);
  const [isSwiping, setIsSwiping] = React6.useState(false);
  const [isRealSwipe, setIsRealSwipe] = React6.useState(false);
  const [dragOffset, setDragOffset] = React6.useState({
    x: 0,
    y: 0
  });
  const [initialTransform, setInitialTransform] = React6.useState({
    x: 0,
    y: 0,
    scale: 1
  });
  const [titleId, setTitleId] = React6.useState();
  const [descriptionId, setDescriptionId] = React6.useState();
  const [lockedDirection, setLockedDirection] = React6.useState(null);
  const rootRef = React6.useRef(null);
  const lastToastIdRef = React6.useRef(void 0);
  const dragStartPosRef = React6.useRef({
    x: 0,
    y: 0
  });
  const initialTransformRef = React6.useRef({
    x: 0,
    y: 0,
    scale: 1
  });
  const intendedSwipeDirectionRef = React6.useRef(void 0);
  const maxSwipeDisplacementRef = React6.useRef(0);
  const cancelledSwipeRef = React6.useRef(false);
  const swipeCancelBaselineRef = React6.useRef({
    x: 0,
    y: 0
  });
  const isFirstPointerMoveRef = React6.useRef(false);
  const dragOffsetRef = React6.useRef({
    x: 0,
    y: 0
  });
  const activePointerIdRef = React6.useRef(null);
  const dragAbortControllerRef = React6.useRef(null);
  const domIndex = store.useState("toastIndex", toast.id);
  const visibleIndex = store.useState("toastVisibleIndex", toast.id);
  const offsetY2 = store.useState("toastOffsetY", toast.id);
  const focused = store.useState("focused");
  const expanded4 = store.useState("expanded");
  useOpenChangeComplete({
    open: toast.transitionStatus !== "ending",
    ref: rootRef,
    onComplete() {
      if (toast.transitionStatus === "ending") {
        store.removeToast(toast.id);
      }
    }
  });
  const recalculateHeight = useStableCallback((flushSync2 = false) => {
    const element2 = rootRef.current;
    if (!element2) {
      return;
    }
    const previousHeight = element2.style.height;
    element2.style.height = "auto";
    const height2 = element2.offsetHeight;
    element2.style.height = previousHeight;
    function update() {
      store.updateToastInternal(toast.id, {
        ref: rootRef,
        height: height2,
        transitionStatus: void 0
      });
    }
    if (flushSync2) {
      ReactDOM.flushSync(update);
    } else {
      update();
    }
  });
  useIsoLayoutEffect(() => {
    const previousToastId = lastToastIdRef.current;
    if (toast.transitionStatus !== "starting" && previousToastId === toast.id) {
      return;
    }
    if (previousToastId !== void 0) {
      setCurrentSwipeDirection(void 0);
      setInitialTransform({
        x: 0,
        y: 0,
        scale: 1
      });
      setResolvedDragOffset({
        x: 0,
        y: 0
      });
    }
    lastToastIdRef.current = toast.id;
    recalculateHeight();
  }, [recalculateHeight, toast.id, toast.transitionStatus]);
  function setResolvedDragOffset(nextDragOffset) {
    dragOffsetRef.current = nextDragOffset;
    setDragOffset(nextDragOffset);
  }
  useIsoLayoutEffect(() => {
    return () => {
      var _a2;
      (_a2 = dragAbortControllerRef.current) == null ? void 0 : _a2.abort();
    };
  }, []);
  function applyDirectionalDamping(deltaX, deltaY) {
    const damp = (delta) => delta > 0 ? delta ** OPPOSITE_DIRECTION_DAMPING_FACTOR : -(Math.abs(delta) ** OPPOSITE_DIRECTION_DAMPING_FACTOR);
    const dampX = deltaX > 0 && !swipeDirections.includes("right") || deltaX < 0 && !swipeDirections.includes("left");
    const dampY = deltaY > 0 && !swipeDirections.includes("down") || deltaY < 0 && !swipeDirections.includes("up");
    return {
      x: dampX ? damp(deltaX) : deltaX,
      y: dampY ? damp(deltaY) : deltaY
    };
  }
  const handleSwipeEnd = useStableCallback((event) => {
    var _a2;
    if (event.pointerId !== activePointerIdRef.current) {
      return;
    }
    activePointerIdRef.current = null;
    (_a2 = dragAbortControllerRef.current) == null ? void 0 : _a2.abort();
    dragAbortControllerRef.current = null;
    setIsSwiping(false);
    setIsRealSwipe(false);
    setLockedDirection(null);
    const resolvedInitialTransform = initialTransformRef.current;
    if (event.type === "pointercancel" || cancelledSwipeRef.current) {
      setResolvedDragOffset({
        x: resolvedInitialTransform.x,
        y: resolvedInitialTransform.y
      });
      setCurrentSwipeDirection(void 0);
      return;
    }
    const resolvedDragOffset = dragOffsetRef.current;
    const deltaX = resolvedDragOffset.x - resolvedInitialTransform.x;
    const deltaY = resolvedDragOffset.y - resolvedInitialTransform.y;
    let dismissDirection;
    for (const direction of swipeDirections) {
      if (getDisplacement(direction, deltaX, deltaY) > SWIPE_THRESHOLD) {
        dismissDirection = direction;
        break;
      }
    }
    if (dismissDirection) {
      setCurrentSwipeDirection(dismissDirection);
      store.closeToast(toast.id);
    } else {
      setResolvedDragOffset({
        x: resolvedInitialTransform.x,
        y: resolvedInitialTransform.y
      });
      setCurrentSwipeDirection(void 0);
    }
  });
  function handlePointerDown(event) {
    var _a2, _b;
    if (event.button !== 0) {
      return;
    }
    if (event.pointerType === "touch") {
      store.pauseTimers();
    }
    const target = getTarget(event.nativeEvent);
    const isInteractiveElement = closest(target, `button,a,input,textarea,[role="button"],${TOAST_SWIPE_IGNORE_SELECTOR}`);
    if (isInteractiveElement) {
      return;
    }
    cancelledSwipeRef.current = false;
    intendedSwipeDirectionRef.current = void 0;
    maxSwipeDisplacementRef.current = 0;
    activePointerIdRef.current = event.pointerId;
    dragStartPosRef.current = {
      x: event.clientX,
      y: event.clientY
    };
    swipeCancelBaselineRef.current = dragStartPosRef.current;
    const element2 = event.currentTarget;
    const transform = getElementTransform(element2);
    initialTransformRef.current = transform;
    setInitialTransform(transform);
    setResolvedDragOffset({
      x: transform.x,
      y: transform.y
    });
    store.set("hovering", true);
    setIsSwiping(true);
    setIsRealSwipe(false);
    setLockedDirection(null);
    isFirstPointerMoveRef.current = true;
    (_a2 = dragAbortControllerRef.current) == null ? void 0 : _a2.abort();
    const dragAbortController = new AbortController();
    dragAbortControllerRef.current = dragAbortController;
    const doc = ownerDocument(element2);
    doc.addEventListener("pointerup", handleSwipeEnd, {
      signal: dragAbortController.signal
    });
    doc.addEventListener("pointercancel", handleSwipeEnd, {
      signal: dragAbortController.signal
    });
    (_b = element2.setPointerCapture) == null ? void 0 : _b.call(element2, event.pointerId);
  }
  function handlePointerMove(event) {
    if (event.pointerId !== activePointerIdRef.current) {
      return;
    }
    event.preventDefault();
    if (isFirstPointerMoveRef.current) {
      dragStartPosRef.current = {
        x: event.clientX,
        y: event.clientY
      };
      isFirstPointerMoveRef.current = false;
    }
    const {
      clientY,
      clientX,
      movementX,
      movementY
    } = event;
    if (movementY < 0 && clientY > swipeCancelBaselineRef.current.y || movementY > 0 && clientY < swipeCancelBaselineRef.current.y) {
      swipeCancelBaselineRef.current = {
        x: swipeCancelBaselineRef.current.x,
        y: clientY
      };
    }
    if (movementX < 0 && clientX > swipeCancelBaselineRef.current.x || movementX > 0 && clientX < swipeCancelBaselineRef.current.x) {
      swipeCancelBaselineRef.current = {
        x: clientX,
        y: swipeCancelBaselineRef.current.y
      };
    }
    const deltaX = clientX - dragStartPosRef.current.x;
    const deltaY = clientY - dragStartPosRef.current.y;
    const cancelDeltaY = clientY - swipeCancelBaselineRef.current.y;
    const cancelDeltaX = clientX - swipeCancelBaselineRef.current.x;
    let resolvedLockedDirection = lockedDirection;
    if (!isRealSwipe) {
      const movementDistance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      if (movementDistance >= MIN_DRAG_THRESHOLD) {
        setIsRealSwipe(true);
        const hasHorizontal = swipeDirections.includes("left") || swipeDirections.includes("right");
        const hasVertical = swipeDirections.includes("up") || swipeDirections.includes("down");
        if (hasHorizontal && hasVertical) {
          const absX = Math.abs(deltaX);
          const absY = Math.abs(deltaY);
          resolvedLockedDirection = absX > absY ? "horizontal" : "vertical";
          setLockedDirection(resolvedLockedDirection);
        }
      }
    }
    let candidate;
    if (!intendedSwipeDirectionRef.current) {
      if (resolvedLockedDirection === "vertical") {
        if (deltaY > 0) {
          candidate = "down";
        } else if (deltaY < 0) {
          candidate = "up";
        }
      } else if (resolvedLockedDirection === "horizontal") {
        if (deltaX > 0) {
          candidate = "right";
        } else if (deltaX < 0) {
          candidate = "left";
        }
      } else if (Math.abs(deltaX) >= Math.abs(deltaY)) {
        candidate = deltaX > 0 ? "right" : "left";
      } else {
        candidate = deltaY > 0 ? "down" : "up";
      }
      if (candidate && swipeDirections.includes(candidate)) {
        intendedSwipeDirectionRef.current = candidate;
        maxSwipeDisplacementRef.current = getDisplacement(candidate, deltaX, deltaY);
        setCurrentSwipeDirection(candidate);
      }
    } else {
      const direction = intendedSwipeDirectionRef.current;
      const currentDisplacement = getDisplacement(direction, cancelDeltaX, cancelDeltaY);
      if (currentDisplacement > SWIPE_THRESHOLD) {
        cancelledSwipeRef.current = false;
        setCurrentSwipeDirection(direction);
      } else if (!(swipeDirections.includes("left") && swipeDirections.includes("right")) && !(swipeDirections.includes("up") && swipeDirections.includes("down")) && maxSwipeDisplacementRef.current - currentDisplacement >= REVERSE_CANCEL_THRESHOLD2) {
        cancelledSwipeRef.current = true;
      }
    }
    const dampedDelta = applyDirectionalDamping(deltaX, deltaY);
    let newOffsetX = initialTransformRef.current.x;
    let newOffsetY = initialTransformRef.current.y;
    const hasHorizontalDir = swipeDirections.includes("left") || swipeDirections.includes("right");
    const hasVerticalDir = swipeDirections.includes("up") || swipeDirections.includes("down");
    if (resolvedLockedDirection !== "vertical" && hasHorizontalDir) {
      newOffsetX += dampedDelta.x;
    }
    if (resolvedLockedDirection !== "horizontal" && hasVerticalDir) {
      newOffsetY += dampedDelta.y;
    }
    setResolvedDragOffset({
      x: newOffsetX,
      y: newOffsetY
    });
  }
  function handleKeyDown(event) {
    if (event.key === "Escape") {
      if (!rootRef.current || !contains(rootRef.current, activeElement(ownerDocument(rootRef.current)))) {
        return;
      }
      store.closeToast(toast.id);
    }
  }
  React6.useEffect(() => {
    const element2 = rootRef.current;
    if (!swipeEnabled || !element2) {
      return void 0;
    }
    function preventDefaultTouchStart(event) {
      if (activePointerIdRef.current === null || !contains(element2, getTarget(event))) {
        return;
      }
      event.preventDefault();
    }
    return addEventListener(element2, "touchmove", preventDefaultTouchStart, {
      passive: false
    });
  }, [swipeEnabled]);
  function getDragStyles() {
    const deltaX = dragOffset.x - initialTransform.x;
    const deltaY = dragOffset.y - initialTransform.y;
    return {
      transition: isSwiping ? "none" : void 0,
      // While swiping, freeze the element at its current visual transform so it doesn't snap to the
      // end position.
      transform: isSwiping ? `translateX(${dragOffset.x}px) translateY(${dragOffset.y}px) scale(${initialTransform.scale})` : void 0,
      [swipeMovementX]: `${deltaX}px`,
      [swipeMovementY]: `${deltaY}px`
    };
  }
  const isHighPriority = toast.priority === "high";
  const defaultProps = {
    role: isHighPriority ? "alertdialog" : "dialog",
    tabIndex: 0,
    "aria-modal": false,
    "aria-labelledby": titleId,
    "aria-describedby": descriptionId,
    "aria-hidden": isHighPriority && !focused ? true : void 0,
    onPointerDown: swipeEnabled ? handlePointerDown : void 0,
    onPointerMove: swipeEnabled ? handlePointerMove : void 0,
    onPointerUp: swipeEnabled ? handleSwipeEnd : void 0,
    onPointerCancel: swipeEnabled ? handleSwipeEnd : void 0,
    onKeyDown: handleKeyDown,
    inert: inertValue(toast.limited),
    style: {
      ...getDragStyles(),
      [index]: toast.transitionStatus === "ending" ? domIndex : visibleIndex,
      [offsetY]: `${offsetY2}px`,
      [height]: toast.height ? `${toast.height}px` : void 0
    }
  };
  const toastRoot = React6.useMemo(() => ({
    toast,
    setTitleId,
    setDescriptionId,
    recalculateHeight,
    visibleIndex,
    expanded: expanded4
  }), [toast, setTitleId, setDescriptionId, recalculateHeight, visibleIndex, expanded4]);
  const state = {
    transitionStatus: toast.transitionStatus,
    expanded: expanded4,
    limited: toast.limited || false,
    type: toast.type,
    swiping: isSwiping,
    swipeDirection: currentSwipeDirection
  };
  const element = useRenderElement("div", componentProps, {
    ref: [forwardedRef, rootRef],
    state,
    stateAttributesMapping: toastRootStateAttributesMapping,
    props: [defaultProps, elementProps]
  });
  return (0, import_jsx_runtime3.jsx)(ToastRootContext.Provider, {
    value: toastRoot,
    children: element
  });
});
if (true) ToastRoot.displayName = "ToastRoot";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/content/ToastContent.mjs
var React7 = __toESM(require_react(), 1);
var ToastContent = React7.forwardRef(function ToastContent2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    visibleIndex,
    expanded: expanded4,
    recalculateHeight
  } = useToastRootContext();
  const contentRef = React7.useRef(null);
  useIsoLayoutEffect(() => {
    recalculateHeight();
    const node = contentRef.current;
    if (!node || typeof ResizeObserver !== "function" || typeof MutationObserver !== "function") {
      return void 0;
    }
    const resizeObserver = new ResizeObserver(() => recalculateHeight(true));
    const mutationObserver = new MutationObserver(() => recalculateHeight(true));
    resizeObserver.observe(node);
    mutationObserver.observe(node, {
      childList: true,
      subtree: true,
      characterData: true
    });
    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [recalculateHeight]);
  const behind2 = visibleIndex > 0;
  const state = {
    expanded: expanded4,
    behind: behind2
  };
  return useRenderElement("div", componentProps, {
    ref: [forwardedRef, contentRef],
    state,
    props: elementProps
  });
});
if (true) ToastContent.displayName = "ToastContent";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/description/ToastDescription.mjs
var React9 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/utils/isRenderableNode.mjs
var React8 = __toESM(require_react(), 1);
function isRenderableNode(node) {
  if (node == null || typeof node === "boolean" || node === "") {
    return false;
  }
  if (Array.isArray(node)) {
    return node.some(isRenderableNode);
  }
  return true;
}
function hasRenderableChildren(element) {
  return React8.isValidElement(element) && isRenderableNode(element.props.children);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/utils/useToastLabelPart.mjs
function useToastLabelPart(idProp, childrenProp, part) {
  const {
    toast,
    setTitleId,
    setDescriptionId
  } = useToastRootContext();
  const setId = part === "title" ? setTitleId : setDescriptionId;
  const children = childrenProp ?? (part === "title" ? toast.title : toast.description);
  const id = useId(idProp);
  return {
    id,
    children,
    type: toast.type,
    setId
  };
}
function useToastLabelElement(element, id, setId) {
  const shouldRender = hasRenderableChildren(element);
  useIsoLayoutEffect(() => {
    if (!shouldRender) {
      return void 0;
    }
    setId(id);
    return () => {
      setId((currentId) => currentId === id ? void 0 : currentId);
    };
  }, [shouldRender, id, setId]);
  return shouldRender ? element : null;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/description/ToastDescription.mjs
var ToastDescription = React9.forwardRef(function ToastDescription2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    id: idProp,
    children: childrenProp,
    ...elementProps
  } = componentProps;
  const {
    id,
    children,
    type: type6,
    setId
  } = useToastLabelPart(idProp, childrenProp, "description");
  const state = {
    type: type6
  };
  const element = useRenderElement("p", componentProps, {
    ref: forwardedRef,
    state,
    props: {
      ...elementProps,
      id,
      children
    }
  });
  return useToastLabelElement(element, id, setId);
});
if (true) ToastDescription.displayName = "ToastDescription";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/title/ToastTitle.mjs
var React10 = __toESM(require_react(), 1);
var ToastTitle = React10.forwardRef(function ToastTitle2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    id: idProp,
    children: childrenProp,
    ...elementProps
  } = componentProps;
  const {
    id,
    children,
    type: type6,
    setId
  } = useToastLabelPart(idProp, childrenProp, "title");
  const state = {
    type: type6
  };
  const element = useRenderElement("h2", componentProps, {
    ref: forwardedRef,
    state,
    props: {
      ...elementProps,
      id,
      children
    }
  });
  return useToastLabelElement(element, id, setId);
});
if (true) ToastTitle.displayName = "ToastTitle";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/close/ToastClose.mjs
var React11 = __toESM(require_react(), 1);
var ToastClose = React11.forwardRef(function ToastClose2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    disabled,
    nativeButton = true,
    ...elementProps
  } = componentProps;
  const store = useToastProviderContext();
  const {
    toast,
    expanded: expanded4
  } = useToastRootContext();
  const [hasFocus, setHasFocus] = React11.useState(false);
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    disabled,
    native: nativeButton
  });
  const state = {
    type: toast.type
  };
  return useRenderElement("button", componentProps, {
    ref: [forwardedRef, buttonRef],
    state,
    props: [{
      "aria-hidden": !expanded4 && !hasFocus,
      onClick() {
        store.closeToast(toast.id);
      },
      onFocus() {
        setHasFocus(true);
      },
      onBlur() {
        setHasFocus(false);
      }
    }, elementProps, getButtonProps]
  });
});
if (true) ToastClose.displayName = "ToastClose";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/action/ToastAction.mjs
var React12 = __toESM(require_react(), 1);
var ToastAction = React12.forwardRef(function ToastAction2(componentProps, forwardedRef) {
  var _a;
  const {
    render,
    className,
    style,
    disabled,
    nativeButton = true,
    ...elementProps
  } = componentProps;
  const {
    toast
  } = useToastRootContext();
  const computedChildren = ((_a = toast.actionProps) == null ? void 0 : _a.children) ?? elementProps.children;
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    disabled,
    native: nativeButton
  });
  const state = {
    type: toast.type
  };
  const element = useRenderElement("button", componentProps, {
    ref: [forwardedRef, buttonRef],
    state,
    props: [elementProps, toast.actionProps, getButtonProps, {
      children: computedChildren
    }]
  });
  return hasRenderableChildren(element) ? element : null;
});
if (true) ToastAction.displayName = "ToastAction";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/portal/ToastPortal.mjs
var React13 = __toESM(require_react(), 1);
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
var ToastPortal = React13.forwardRef(function ToastPortal2(props, forwardedRef) {
  return (0, import_jsx_runtime4.jsx)(FloatingPortalLite, {
    ref: forwardedRef,
    ...props
  });
});
if (true) ToastPortal.displayName = "ToastPortal";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/positioner/ToastPositioner.mjs
var React15 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/positioner/ToastPositionerContext.mjs
var React14 = __toESM(require_react(), 1);
var ToastPositionerContext = React14.createContext(void 0);
if (true) ToastPositionerContext.displayName = "ToastPositionerContext";
function useToastPositionerContext() {
  const context = React14.useContext(ToastPositionerContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: ToastPositionerContext is missing. ToastPositioner parts must be placed within <Toast.Positioner>." : formatErrorMessage_default(84));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/positioner/ToastPositioner.mjs
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
var ToastPositioner = React15.forwardRef(function ToastPositioner2(componentProps, forwardedRef) {
  const {
    toast,
    ...props
  } = componentProps;
  const store = useToastProviderContext();
  const positionerProps = toast.positionerProps ?? EMPTY_OBJECT;
  const {
    render,
    className,
    anchor: anchorProp = positionerProps.anchor,
    positionMethod = positionerProps.positionMethod ?? "absolute",
    side: side3 = positionerProps.side ?? "top",
    align: align3 = positionerProps.align ?? "center",
    sideOffset = positionerProps.sideOffset ?? 0,
    alignOffset = positionerProps.alignOffset ?? 0,
    collisionBoundary = positionerProps.collisionBoundary ?? "clipping-ancestors",
    collisionPadding = positionerProps.collisionPadding ?? 5,
    arrowPadding = positionerProps.arrowPadding ?? 5,
    sticky = positionerProps.sticky ?? false,
    disableAnchorTracking = positionerProps.disableAnchorTracking ?? false,
    collisionAvoidance = positionerProps.collisionAvoidance ?? POPUP_COLLISION_AVOIDANCE,
    style,
    ...elementProps
  } = props;
  const [positionerElement, setPositionerElement] = React15.useState(null);
  const domIndex = store.useState("toastIndex", toast.id);
  const visibleIndex = store.useState("toastVisibleIndex", toast.id);
  const anchor = isElement(anchorProp) ? anchorProp : null;
  const floatingRootContext = useFloatingRootContext({
    open: true,
    onOpenChange: NOOP,
    elements: {
      floating: positionerElement,
      reference: anchor
    }
  });
  const positioning = useAnchorPositioning({
    anchor,
    positionMethod,
    floatingRootContext,
    mounted: true,
    side: side3,
    sideOffset,
    align: align3,
    alignOffset,
    collisionBoundary,
    collisionPadding,
    sticky,
    arrowPadding,
    disableAnchorTracking,
    keepMounted: true,
    collisionAvoidance
  });
  const state = {
    side: positioning.side,
    align: positioning.align,
    anchorHidden: positioning.anchorHidden
  };
  const element = usePositioner(componentProps, state, {
    styles: {
      ...positioning.positionerStyles,
      [index]: toast.transitionStatus === "ending" ? domIndex : visibleIndex
    },
    transitionStatus: toast.transitionStatus,
    props: elementProps,
    refs: [forwardedRef, setPositionerElement]
  });
  return (0, import_jsx_runtime5.jsx)(ToastPositionerContext.Provider, {
    value: positioning,
    children: element
  });
});
if (true) ToastPositioner.displayName = "ToastPositioner";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/arrow/ToastArrow.mjs
var React16 = __toESM(require_react(), 1);
var ToastArrow = React16.forwardRef(function ToastArrow2(componentProps, forwardedRef) {
  const {
    className,
    render,
    style,
    ...elementProps
  } = componentProps;
  const {
    arrowRef,
    side: side3,
    align: align3,
    arrowUncentered,
    arrowStyles
  } = useToastPositionerContext();
  const state = {
    side: side3,
    align: align3,
    uncentered: arrowUncentered
  };
  return useRenderElement("div", componentProps, {
    state,
    ref: [forwardedRef, arrowRef],
    props: [{
      style: arrowStyles,
      "aria-hidden": true
    }, elementProps]
  });
});
if (true) ToastArrow.displayName = "ToastArrow";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/useToastManager.mjs
var React17 = __toESM(require_react(), 1);
function useToastManager() {
  const store = useToastProviderContext();
  const toasts = store.useState("toasts");
  return React17.useMemo(() => ({
    toasts,
    add: store.addToast,
    close: store.closeToast,
    update: store.updateToast,
    promise: store.promiseToast
  }), [toasts, store]);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/createToastManager.mjs
function createToastManager() {
  const listeners = /* @__PURE__ */ new Set();
  function emit(data) {
    listeners.forEach((listener) => listener(data));
  }
  return {
    // This should be private aside from ToastProvider needing to access it.
    // https://x.com/drosenwasser/status/1816947740032872664
    " subscribe": function subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    add(options) {
      const id = options.id || generateId("toast");
      const toastToAdd = {
        ...options,
        id,
        transitionStatus: "starting"
      };
      emit({
        action: "add",
        options: toastToAdd
      });
      return id;
    },
    close(id) {
      emit({
        action: "close",
        options: {
          id
        }
      });
    },
    update(id, updates) {
      emit({
        action: "update",
        options: {
          id,
          updates
        }
      });
    },
    promise(promiseValue, options) {
      let handledPromise = promiseValue;
      emit({
        action: "promise",
        options: {
          ...options,
          promise: promiseValue,
          setPromise(promise) {
            handledPromise = promise;
          }
        }
      });
      return handledPromise;
    }
  };
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/viewport/ToastViewportDataAttributes.mjs
var ToastViewportDataAttributes_exports = {};
__export(ToastViewportDataAttributes_exports, {
  expanded: () => expanded2
});
var expanded2 = "data-expanded";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/content/ToastContentDataAttributes.mjs
var ToastContentDataAttributes_exports = {};
__export(ToastContentDataAttributes_exports, {
  behind: () => behind,
  expanded: () => expanded3
});
var expanded3 = "data-expanded";
var behind = "data-behind";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/description/ToastDescriptionDataAttributes.mjs
var ToastDescriptionDataAttributes_exports = {};
__export(ToastDescriptionDataAttributes_exports, {
  type: () => type2
});
var type2 = "data-type";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/title/ToastTitleDataAttributes.mjs
var ToastTitleDataAttributes_exports = {};
__export(ToastTitleDataAttributes_exports, {
  type: () => type3
});
var type3 = "data-type";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/close/ToastCloseDataAttributes.mjs
var ToastCloseDataAttributes_exports = {};
__export(ToastCloseDataAttributes_exports, {
  type: () => type4
});
var type4 = "data-type";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/action/ToastActionDataAttributes.mjs
var ToastActionDataAttributes_exports = {};
__export(ToastActionDataAttributes_exports, {
  type: () => type5
});
var type5 = "data-type";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/positioner/ToastPositionerCssVars.mjs
var ToastPositionerCssVars_exports = {};
__export(ToastPositionerCssVars_exports, {
  anchorHeight: () => anchorHeight,
  anchorWidth: () => anchorWidth,
  availableHeight: () => availableHeight,
  availableWidth: () => availableWidth,
  transformOrigin: () => transformOrigin
});
var availableWidth = "--available-width";
var availableHeight = "--available-height";
var anchorWidth = "--anchor-width";
var anchorHeight = "--anchor-height";
var transformOrigin = "--transform-origin";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/positioner/ToastPositionerDataAttributes.mjs
var ToastPositionerDataAttributes_exports = {};
__export(ToastPositionerDataAttributes_exports, {
  align: () => align,
  anchorHidden: () => anchorHidden,
  side: () => side
});
var anchorHidden = CommonPopupDataAttributes_exports.anchorHidden;
var side = CommonPopupDataAttributes_exports.side;
var align = CommonPopupDataAttributes_exports.align;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toast/arrow/ToastArrowDataAttributes.mjs
var ToastArrowDataAttributes_exports = {};
__export(ToastArrowDataAttributes_exports, {
  align: () => align2,
  side: () => side2,
  uncentered: () => uncentered
});
var side2 = CommonPopupDataAttributes_exports.side;
var align2 = CommonPopupDataAttributes_exports.align;
var uncentered = "data-uncentered";

export {
  isScrollableY,
  findScrollableTouchTarget,
  getElementAtPoint,
  getDisplacement,
  useSwipeDismiss,
  ToastViewportCssVars_exports,
  ToastRootCssVars_exports,
  ToastRootDataAttributes_exports,
  index_parts_exports,
  ToastViewportDataAttributes_exports,
  ToastContentDataAttributes_exports,
  ToastDescriptionDataAttributes_exports,
  ToastTitleDataAttributes_exports,
  ToastCloseDataAttributes_exports,
  ToastActionDataAttributes_exports,
  ToastPositionerCssVars_exports,
  ToastPositionerDataAttributes_exports,
  ToastArrowDataAttributes_exports
};
//# sourceMappingURL=chunk-5YY6W2XP.js.map
