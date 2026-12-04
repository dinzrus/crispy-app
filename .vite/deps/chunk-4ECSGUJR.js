import {
  ACTIVE_COMPOSITE_ITEM,
  CompositeRoot
} from "./chunk-BOCVUING.js";
import {
  getElementTransform
} from "./chunk-DEUVDA5S.js";
import {
  useCSPContext
} from "./chunk-IBOS5OVG.js";
import {
  useCompositeItem
} from "./chunk-ZVW3UY4E.js";
import {
  CompositeList,
  useCompositeListItem
} from "./chunk-4TROLXU5.js";
import {
  useControlled
} from "./chunk-46SCIE4L.js";
import {
  getCssDimensions
} from "./chunk-GAIP74ZH.js";
import {
  useBaseUiId
} from "./chunk-EEA3677S.js";
import {
  inertValue
} from "./chunk-YKQCI5MW.js";
import {
  activeElement,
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
  reason_parts_exports,
  useForcedRerendering
} from "./chunk-3F5WKFPA.js";
import {
  useButton,
  useCompositeRootContext
} from "./chunk-W6Y7MVLX.js";
import {
  getParentNode,
  getWindow,
  isHTMLElement,
  isLastTraversableNode,
  ownerDocument,
  useIsoLayoutEffect,
  useStableCallback
} from "./chunk-QSZXY45J.js";
import {
  EMPTY_ARRAY,
  isReactVersionAtLeast,
  useRenderElement
} from "./chunk-A24SJTFL.js";
import {
  require_jsx_runtime
} from "./chunk-WP7RFII5.js";
import {
  require_shim
} from "./chunk-PGNBNOZM.js";
import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __export,
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/index.parts.mjs
var index_parts_exports = {};
__export(index_parts_exports, {
  Indicator: () => TabsIndicator,
  List: () => TabsList,
  Panel: () => TabsPanel,
  Root: () => TabsRoot,
  Tab: () => TabsTab
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/root/TabsRoot.mjs
var React2 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/root/TabsRootContext.mjs
var React = __toESM(require_react(), 1);
var TabsRootContext = React.createContext(void 0);
if (true) TabsRootContext.displayName = "TabsRootContext";
function useTabsRootContext() {
  const context = React.useContext(TabsRootContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: TabsRootContext is missing. Tabs parts must be placed within <Tabs.Root>." : formatErrorMessage_default(64));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/root/TabsRootDataAttributes.mjs
var TabsRootDataAttributes_exports = {};
__export(TabsRootDataAttributes_exports, {
  activationDirection: () => activationDirection,
  orientation: () => orientation
});
var activationDirection = "data-activation-direction";
var orientation = "data-orientation";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/root/stateAttributesMapping.mjs
var tabsStateAttributesMapping = {
  tabActivationDirection: (dir) => ({
    [activationDirection]: dir
  })
};

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/root/TabsRoot.mjs
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var TabsRoot = React2.forwardRef(function TabsRoot2(componentProps, forwardedRef) {
  const {
    className,
    defaultValue: defaultValueProp = 0,
    onValueChange: onValueChangeProp,
    orientation: orientation6 = "horizontal",
    render,
    value: valueProp,
    style,
    ...elementProps
  } = componentProps;
  const hasExplicitDefaultValueProp = componentProps.defaultValue !== void 0;
  const tabPanelRefs = React2.useRef([]);
  const [mountedTabPanels, setMountedTabPanels] = React2.useState(() => /* @__PURE__ */ new Map());
  const [value, setValue] = useControlled({
    controlled: valueProp,
    default: defaultValueProp,
    name: "Tabs",
    state: "value"
  });
  const isControlled = valueProp !== void 0;
  const [tabMap, setTabMap] = React2.useState(() => /* @__PURE__ */ new Map());
  const lastKnownTabElementRef = React2.useRef(void 0);
  const getTabElementBySelectedValue = React2.useCallback((selectedValue) => findTabElement(tabMap, selectedValue), [tabMap]);
  const [activationDirectionState, setActivationDirectionState] = React2.useState(() => ({
    previousValue: value,
    tabActivationDirection: "none"
  }));
  const {
    previousValue,
    tabActivationDirection: committedTabActivationDirection
  } = activationDirectionState;
  let tabActivationDirection = committedTabActivationDirection;
  let directionComputationIncomplete = false;
  if (previousValue !== value) {
    tabActivationDirection = computeActivationDirection(previousValue, value, orientation6, tabMap);
    directionComputationIncomplete = previousValue != null && value != null && getTabElementBySelectedValue(value) == null;
  }
  const nextPreviousValue = directionComputationIncomplete ? previousValue : value;
  const shouldSyncActivationDirectionState = previousValue !== nextPreviousValue || committedTabActivationDirection !== tabActivationDirection;
  useIsoLayoutEffect(() => {
    if (!shouldSyncActivationDirectionState) {
      return;
    }
    setActivationDirectionState({
      previousValue: nextPreviousValue,
      tabActivationDirection
    });
  }, [nextPreviousValue, shouldSyncActivationDirectionState, tabActivationDirection]);
  const onValueChange = useStableCallback((newValue, eventDetails) => {
    const activationDirection6 = computeActivationDirection(value, newValue, orientation6, tabMap);
    eventDetails.activationDirection = activationDirection6;
    onValueChangeProp == null ? void 0 : onValueChangeProp(newValue, eventDetails);
    if (eventDetails.isCanceled) {
      return;
    }
    setValue(() => newValue);
  });
  const notifyAutomaticValueChange = useStableCallback((nextValue, reason) => {
    onValueChangeProp == null ? void 0 : onValueChangeProp(nextValue, createChangeEventDetails(reason, void 0, void 0, {
      activationDirection: "none"
    }));
  });
  const registerMountedTabPanel = useStableCallback((panelValue, panelId) => {
    setMountedTabPanels((prev) => {
      const next = new Map(prev);
      next.set(panelValue, panelId);
      return next;
    });
    return () => {
      setMountedTabPanels((prev) => {
        if (prev.get(panelValue) !== panelId) {
          return prev;
        }
        const next = new Map(prev);
        next.delete(panelValue);
        return next;
      });
    };
  });
  const getTabPanelIdByValue = React2.useCallback((tabValue) => {
    return mountedTabPanels.get(tabValue);
  }, [mountedTabPanels]);
  const getTabIdByPanelValue = React2.useCallback((tabPanelValue) => {
    for (const tabMetadata of tabMap.values()) {
      if (tabPanelValue === tabMetadata.value) {
        return tabMetadata.id;
      }
    }
    return void 0;
  }, [tabMap]);
  const tabsContextValue = React2.useMemo(() => ({
    getTabElementBySelectedValue,
    getTabIdByPanelValue,
    getTabPanelIdByValue,
    onValueChange,
    orientation: orientation6,
    registerMountedTabPanel,
    setTabMap,
    tabActivationDirection,
    value
  }), [getTabElementBySelectedValue, getTabIdByPanelValue, getTabPanelIdByValue, onValueChange, orientation6, registerMountedTabPanel, setTabMap, tabActivationDirection, value]);
  const selectedTabMetadata = React2.useMemo(() => {
    for (const tabMetadata of tabMap.values()) {
      if (tabMetadata.value === value) {
        return tabMetadata;
      }
    }
    return void 0;
  }, [tabMap, value]);
  const firstEnabledTabValue = React2.useMemo(() => {
    for (const tabMetadata of tabMap.values()) {
      if (!tabMetadata.disabled) {
        return tabMetadata.value;
      }
    }
    return void 0;
  }, [tabMap]);
  const shouldNotifyInitialValueChangeRef = React2.useRef(!hasExplicitDefaultValueProp);
  const initialDefaultValueRef = React2.useRef(defaultValueProp);
  const shouldHonorDisabledDefaultValueRef = React2.useRef(hasExplicitDefaultValueProp);
  const didRegisterTabsRef = React2.useRef(false);
  useIsoLayoutEffect(() => {
    var _a;
    if (isControlled) {
      return;
    }
    function commitAutomaticValueChange(fallbackValue, fallbackReason) {
      setValue(() => fallbackValue);
      setActivationDirectionState({
        previousValue: fallbackValue,
        tabActivationDirection: "none"
      });
      notifyAutomaticValueChange(fallbackValue, fallbackReason);
      shouldNotifyInitialValueChangeRef.current = false;
    }
    if (tabMap.size === 0) {
      if (didRegisterTabsRef.current && value !== null && !((_a = lastKnownTabElementRef.current) == null ? void 0 : _a.isConnected)) {
        commitAutomaticValueChange(null, reason_parts_exports.missing);
      }
      return;
    }
    didRegisterTabsRef.current = true;
    lastKnownTabElementRef.current = tabMap.keys().next().value;
    const selectionIsDisabled = selectedTabMetadata == null ? void 0 : selectedTabMetadata.disabled;
    const selectionIsMissing = selectedTabMetadata == null && value !== null;
    if (!selectionIsDisabled && value === initialDefaultValueRef.current) {
      shouldHonorDisabledDefaultValueRef.current = false;
    }
    if (shouldHonorDisabledDefaultValueRef.current && selectionIsDisabled && value === initialDefaultValueRef.current) {
      return;
    }
    const shouldNotifyInitialValueChange = shouldNotifyInitialValueChangeRef.current;
    if (selectionIsDisabled || selectionIsMissing) {
      const fallbackValue = firstEnabledTabValue ?? null;
      if (value === fallbackValue) {
        shouldNotifyInitialValueChangeRef.current = false;
        return;
      }
      let fallbackReason = reason_parts_exports.missing;
      if (shouldNotifyInitialValueChange) {
        fallbackReason = reason_parts_exports.initial;
      } else if (selectionIsDisabled) {
        fallbackReason = reason_parts_exports.disabled;
      }
      commitAutomaticValueChange(fallbackValue, fallbackReason);
      return;
    }
    if (shouldNotifyInitialValueChange && selectedTabMetadata != null) {
      notifyAutomaticValueChange(value, reason_parts_exports.initial);
      shouldNotifyInitialValueChangeRef.current = false;
    }
  }, [firstEnabledTabValue, isControlled, notifyAutomaticValueChange, selectedTabMetadata, setValue, tabMap, value]);
  const state = {
    orientation: orientation6,
    tabActivationDirection
  };
  const element = useRenderElement("div", componentProps, {
    state,
    ref: forwardedRef,
    props: elementProps,
    stateAttributesMapping: tabsStateAttributesMapping
  });
  return (0, import_jsx_runtime.jsx)(TabsRootContext.Provider, {
    value: tabsContextValue,
    children: (0, import_jsx_runtime.jsx)(CompositeList, {
      elementsRef: tabPanelRefs,
      children: element
    })
  });
});
if (true) TabsRoot.displayName = "TabsRoot";
function findTabElement(tabMap, value) {
  for (const [tabElement, tabMetadata] of tabMap.entries()) {
    if (value === tabMetadata.value) {
      return tabElement;
    }
  }
  return null;
}
function computeActivationDirection(oldValue, newValue, orientation6, tabMap) {
  if (oldValue == null || newValue == null) {
    return "none";
  }
  const [positionProp, backward, forward] = orientation6 === "horizontal" ? ["left", "left", "right"] : ["top", "up", "down"];
  const oldTab = findTabElement(tabMap, oldValue);
  const newTab = findTabElement(tabMap, newValue);
  if (oldTab == null || newTab == null) {
    if (oldTab !== newTab && (typeof oldValue === "number" || typeof oldValue === "string") && typeof oldValue === typeof newValue) {
      return newValue > oldValue ? forward : backward;
    }
    return "none";
  }
  const oldPosition = oldTab.getBoundingClientRect()[positionProp];
  const newPosition = newTab.getBoundingClientRect()[positionProp];
  if (newPosition < oldPosition) {
    return backward;
  }
  if (newPosition > oldPosition) {
    return forward;
  }
  return "none";
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/tab/TabsTab.mjs
var React4 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/list/TabsListContext.mjs
var React3 = __toESM(require_react(), 1);
var TabsListContext = React3.createContext(void 0);
if (true) TabsListContext.displayName = "TabsListContext";
function useTabsListContext() {
  const context = React3.useContext(TabsListContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: TabsListContext is missing. TabsList parts must be placed within <Tabs.List>." : formatErrorMessage_default(65));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/tab/TabsTab.mjs
var TabsTab = React4.forwardRef(function TabsTab2(componentProps, forwardedRef) {
  const {
    className,
    disabled: disabled2 = false,
    render,
    value,
    id: idProp,
    nativeButton = true,
    style,
    ...elementProps
  } = componentProps;
  const {
    value: activeTabValue,
    getTabPanelIdByValue,
    onValueChange,
    orientation: orientation6,
    tabActivationDirection
  } = useTabsRootContext();
  const {
    activateOnFocus,
    registerTabResizeObserverElement,
    tabsListElement
  } = useTabsListContext();
  const {
    highlightedIndex,
    onHighlightedIndexChange
  } = useCompositeRootContext();
  const id = useBaseUiId(idProp);
  const tabMetadata = React4.useMemo(() => ({
    disabled: disabled2,
    id,
    value
  }), [disabled2, id, value]);
  const {
    compositeProps,
    compositeRef,
    index: index2
    // hook is used instead of the CompositeItem component
    // because the index is needed for Tab internals
  } = useCompositeItem({
    metadata: tabMetadata
  });
  const active2 = value === activeTabValue;
  const isNavigatingRef = React4.useRef(false);
  const unobserveTabElementRef = React4.useRef(null);
  const observeTabElement = useStableCallback((element2) => {
    var _a;
    (_a = unobserveTabElementRef.current) == null ? void 0 : _a.call(unobserveTabElementRef);
    unobserveTabElementRef.current = element2 ? registerTabResizeObserverElement(element2) : null;
  });
  useIsoLayoutEffect(() => {
    if (isNavigatingRef.current) {
      isNavigatingRef.current = false;
      return;
    }
    if (!(active2 && index2 > -1 && highlightedIndex !== index2)) {
      return;
    }
    const listElement = tabsListElement;
    if (listElement != null) {
      const activeEl = activeElement(ownerDocument(listElement));
      if (activeEl && contains(listElement, activeEl)) {
        return;
      }
    }
    if (!disabled2) {
      onHighlightedIndexChange(index2);
    }
  }, [active2, index2, highlightedIndex, onHighlightedIndexChange, disabled2, tabsListElement]);
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    disabled: disabled2,
    native: nativeButton,
    focusableWhenDisabled: true
  });
  const tabPanelId = getTabPanelIdByValue(value);
  const isPressingRef = React4.useRef(false);
  const isMainButtonRef = React4.useRef(false);
  function activate(event) {
    onValueChange(value, createChangeEventDetails(reason_parts_exports.none, event.nativeEvent, void 0, {
      activationDirection: "none"
    }));
  }
  function onClick(event) {
    if (active2 || disabled2) {
      return;
    }
    activate(event);
  }
  function onFocus(event) {
    if (active2 || disabled2) {
      return;
    }
    if (activateOnFocus && (!isPressingRef.current || // keyboard or touch focus
    isMainButtonRef.current)) {
      activate(event);
    }
  }
  function onPointerDown(event) {
    if (active2 || disabled2) {
      return;
    }
    isPressingRef.current = true;
    isMainButtonRef.current = event.button === 0;
    const doc = ownerDocument(event.currentTarget);
    function handlePointerEnd() {
      isPressingRef.current = false;
      isMainButtonRef.current = false;
      doc.removeEventListener("pointerup", handlePointerEnd);
      doc.removeEventListener("pointercancel", handlePointerEnd);
    }
    doc.addEventListener("pointerup", handlePointerEnd);
    doc.addEventListener("pointercancel", handlePointerEnd);
  }
  const state = {
    disabled: disabled2,
    active: active2,
    orientation: orientation6,
    tabActivationDirection
  };
  const element = useRenderElement("button", componentProps, {
    state,
    ref: [forwardedRef, buttonRef, compositeRef, observeTabElement],
    props: [compositeProps, {
      role: "tab",
      "aria-controls": tabPanelId,
      "aria-selected": active2,
      id,
      onClick,
      onFocus,
      onPointerDown,
      [ACTIVE_COMPOSITE_ITEM]: active2 ? "" : void 0,
      onKeyDownCapture() {
        isNavigatingRef.current = true;
      }
    }, elementProps, getButtonProps],
    stateAttributesMapping: tabsStateAttributesMapping
  });
  return element;
});
if (true) TabsTab.displayName = "TabsTab";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/indicator/TabsIndicator.mjs
var React7 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/prehydrationScript.stub.mjs
var script = "";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/PrehydrationScript.mjs
var React6 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/hydration.mjs
var React5 = __toESM(require_react(), 1);
var import_shim = __toESM(require_shim(), 1);
var emptySubscribe = () => () => {
};
var getTrue = () => true;
var getFalse = () => false;
function useIsHydratedModern() {
  return (0, import_shim.useSyncExternalStore)(emptySubscribe, getTrue, getFalse);
}
function useIsHydratedLegacy() {
  const [hydrated, setHydrated] = React5.useState(false);
  React5.useEffect(() => {
    setHydrated(true);
  }, []);
  return hydrated;
}
var useIsHydrated = isReactVersionAtLeast(18) ? useIsHydratedModern : useIsHydratedLegacy;
function useIsHydrating() {
  return !useIsHydrated();
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/PrehydrationScript.mjs
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function PrehydrationScript(props) {
  const {
    script: script2
  } = props;
  const {
    nonce
  } = useCSPContext();
  const isHydrating = useIsHydrating();
  if (!isHydrating) {
    return null;
  }
  return (0, import_jsx_runtime2.jsx)("script", {
    nonce,
    dangerouslySetInnerHTML: {
      __html: script2
    },
    suppressHydrationWarning: true
  });
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/indicator/TabsIndicatorCssVars.mjs
var TabsIndicatorCssVars_exports = {};
__export(TabsIndicatorCssVars_exports, {
  activeTabBottom: () => activeTabBottom,
  activeTabHeight: () => activeTabHeight,
  activeTabLeft: () => activeTabLeft,
  activeTabRight: () => activeTabRight,
  activeTabTop: () => activeTabTop,
  activeTabWidth: () => activeTabWidth
});
var activeTabLeft = "--active-tab-left";
var activeTabRight = "--active-tab-right";
var activeTabTop = "--active-tab-top";
var activeTabBottom = "--active-tab-bottom";
var activeTabWidth = "--active-tab-width";
var activeTabHeight = "--active-tab-height";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/indicator/TabsIndicator.mjs
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var _PrehydrationScript;
var stateAttributesMapping = {
  ...tabsStateAttributesMapping,
  activeTabPosition: () => null,
  activeTabSize: () => null
};
var MAX_LAYOUT_ROUNDING_ERROR = 2;
var TabsIndicator = React7.forwardRef(function TabsIndicator2(componentProps, forwardedRef) {
  const {
    className,
    render,
    renderBeforeHydration = false,
    style: styleProp,
    ...elementProps
  } = componentProps;
  const {
    getTabElementBySelectedValue,
    orientation: orientation6,
    tabActivationDirection,
    value
  } = useTabsRootContext();
  const {
    tabsListElement,
    registerIndicatorUpdateListener
  } = useTabsListContext();
  const rerender = useForcedRerendering();
  React7.useEffect(() => {
    return registerIndicatorUpdateListener(rerender);
  }, [registerIndicatorUpdateListener, rerender]);
  let left = 0;
  let right = 0;
  let top = 0;
  let bottom = 0;
  let width = 0;
  let height = 0;
  let isTabSelected = false;
  if (value != null && tabsListElement != null) {
    const activeTab = getTabElementBySelectedValue(value);
    if (activeTab != null) {
      isTabSelected = true;
      const {
        width: computedWidth,
        height: computedHeight
      } = getCssDimensions(activeTab);
      const {
        width: tabListWidth,
        height: tabListHeight
      } = getCssDimensions(tabsListElement);
      const tabRect = activeTab.getBoundingClientRect();
      const tabsListRect = tabsListElement.getBoundingClientRect();
      const scaleX = tabListWidth > 0 ? tabsListRect.width / tabListWidth : 1;
      const scaleY = tabListHeight > 0 ? tabsListRect.height / tabListHeight : 1;
      const layoutOffset = getLayoutOffset(activeTab, tabsListElement);
      left = layoutOffset.left;
      top = layoutOffset.top;
      const rectLeft = (tabRect.left - tabsListRect.left) / scaleX + tabsListElement.scrollLeft - tabsListElement.clientLeft;
      const rectTop = (tabRect.top - tabsListRect.top) / scaleY + tabsListElement.scrollTop - tabsListElement.clientTop;
      const tabTranslation = getActiveTabTranslation(activeTab);
      if (Math.abs(rectLeft - tabTranslation.x - left) <= MAX_LAYOUT_ROUNDING_ERROR && Math.abs(rectTop - tabTranslation.y - top) <= MAX_LAYOUT_ROUNDING_ERROR) {
        left = rectLeft;
        top = rectTop;
      }
      width = computedWidth;
      height = computedHeight;
      right = tabsListElement.scrollWidth - left - width;
      bottom = tabsListElement.scrollHeight - top - height;
    }
  }
  const activeTabPosition = isTabSelected ? {
    left,
    right,
    top,
    bottom
  } : null;
  const activeTabSize = isTabSelected ? {
    width,
    height
  } : null;
  const style = isTabSelected ? {
    [activeTabLeft]: `${left}px`,
    [activeTabRight]: `${right}px`,
    [activeTabTop]: `${top}px`,
    [activeTabBottom]: `${bottom}px`,
    [activeTabWidth]: `${width}px`,
    [activeTabHeight]: `${height}px`
  } : void 0;
  const displayIndicator = isTabSelected && width > 0 && height > 0;
  const state = {
    orientation: orientation6,
    activeTabPosition,
    activeTabSize,
    tabActivationDirection
  };
  const element = useRenderElement("span", componentProps, {
    state,
    ref: forwardedRef,
    props: [{
      role: "presentation",
      style,
      hidden: !displayIndicator
      // do not display the indicator before the layout is settled
    }, elementProps, {
      suppressHydrationWarning: true
    }],
    stateAttributesMapping
  });
  if (value == null) {
    return null;
  }
  return (0, import_jsx_runtime3.jsxs)(React7.Fragment, {
    children: [element, renderBeforeHydration && (_PrehydrationScript || (_PrehydrationScript = (0, import_jsx_runtime3.jsx)(PrehydrationScript, {
      script
    })))]
  });
});
if (true) TabsIndicator.displayName = "TabsIndicator";
function getLayoutOffset(element, ancestor) {
  const elementOffset = getCumulativeOffset(element);
  const ancestorOffset = getCumulativeOffset(ancestor);
  let left = elementOffset.left - ancestorOffset.left - ancestor.clientLeft;
  let top = elementOffset.top - ancestorOffset.top - ancestor.clientTop;
  let node = getParentNode(element);
  while (isHTMLElement(node) && node !== ancestor && !isLastTraversableNode(node)) {
    left -= node.scrollLeft;
    top -= node.scrollTop;
    node = getParentNode(node);
  }
  return {
    left,
    top
  };
}
function getCumulativeOffset(element) {
  let left = 0;
  let top = 0;
  let currentElement = element;
  while (currentElement != null) {
    left += currentElement.offsetLeft;
    top += currentElement.offsetTop;
    const offsetParent = currentElement.offsetParent;
    if (offsetParent != null) {
      left += offsetParent.clientLeft;
      top += offsetParent.clientTop;
    }
    currentElement = offsetParent;
  }
  return {
    left,
    top
  };
}
function getActiveTabTranslation(element) {
  const computedStyle = getWindow(element).getComputedStyle(element);
  const {
    x,
    y
  } = getElementTransform(element, computedStyle);
  let translateX = x;
  let translateY = y;
  const {
    translate
  } = computedStyle;
  if (translate && translate !== "none") {
    const parts = translate.split(" ");
    translateX += resolveTranslateLength(parts[0], element.offsetWidth);
    translateY += resolveTranslateLength(parts[1], element.offsetHeight);
  }
  return {
    x: translateX,
    y: translateY
  };
}
function resolveTranslateLength(value, referenceSize) {
  if (!value) {
    return 0;
  }
  const numeric = parseFloat(value);
  if (!Number.isFinite(numeric)) {
    return 0;
  }
  return value.endsWith("%") ? numeric / 100 * referenceSize : numeric;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/panel/TabsPanel.mjs
var React8 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/panel/TabsPanelDataAttributes.mjs
var TabsPanelDataAttributes_exports = {};
__export(TabsPanelDataAttributes_exports, {
  activationDirection: () => activationDirection2,
  endingStyle: () => endingStyle,
  hidden: () => hidden,
  index: () => index,
  orientation: () => orientation2,
  startingStyle: () => startingStyle
});
var index = "data-index";
var activationDirection2 = "data-activation-direction";
var orientation2 = "data-orientation";
var hidden = "data-hidden";
var startingStyle = TransitionStatusDataAttributes_exports.startingStyle;
var endingStyle = TransitionStatusDataAttributes_exports.endingStyle;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/panel/TabsPanel.mjs
var stateAttributesMapping2 = {
  ...tabsStateAttributesMapping,
  ...transitionStatusMapping
};
var TabsPanel = React8.forwardRef(function TabsPanel2(componentProps, forwardedRef) {
  const {
    className,
    value,
    render,
    keepMounted = false,
    style,
    ...elementProps
  } = componentProps;
  const {
    value: selectedValue,
    getTabIdByPanelValue,
    orientation: orientation6,
    tabActivationDirection,
    registerMountedTabPanel
  } = useTabsRootContext();
  const id = useBaseUiId();
  const {
    ref: listItemRef,
    index: index2
  } = useCompositeListItem();
  const open = value === selectedValue;
  const {
    mounted,
    transitionStatus,
    setMounted
  } = useTransitionStatus(open);
  const hidden2 = !mounted;
  const correspondingTabId = getTabIdByPanelValue(value);
  const state = {
    hidden: hidden2,
    orientation: orientation6,
    tabActivationDirection,
    transitionStatus
  };
  const panelRef = React8.useRef(null);
  const element = useRenderElement("div", componentProps, {
    state,
    ref: [forwardedRef, listItemRef, panelRef],
    props: [{
      "aria-labelledby": correspondingTabId,
      hidden: hidden2,
      id,
      role: "tabpanel",
      tabIndex: open ? 0 : -1,
      inert: inertValue(!open),
      // Computed key: a plain literal key fails the DOM-props excess property check.
      [index]: index2
    }, elementProps],
    stateAttributesMapping: stateAttributesMapping2
  });
  useOpenChangeComplete({
    open,
    ref: panelRef,
    onComplete() {
      if (!open) {
        setMounted(false);
      }
    }
  });
  useIsoLayoutEffect(() => {
    if (id == null || hidden2 && !keepMounted) {
      return void 0;
    }
    return registerMountedTabPanel(value, id);
  }, [hidden2, keepMounted, value, id, registerMountedTabPanel]);
  const shouldRender = keepMounted || mounted;
  if (!shouldRender) {
    return null;
  }
  return element;
});
if (true) TabsPanel.displayName = "TabsPanel";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/list/TabsList.mjs
var React9 = __toESM(require_react(), 1);
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
var TabsList = React9.forwardRef(function TabsList2(componentProps, forwardedRef) {
  const {
    activateOnFocus = false,
    className,
    loopFocus = true,
    render,
    style,
    ...elementProps
  } = componentProps;
  const {
    orientation: orientation6,
    setTabMap,
    tabActivationDirection
  } = useTabsRootContext();
  const [highlightedTabIndex, setHighlightedTabIndex] = React9.useState(0);
  const [tabsListElement, setTabsListElement] = React9.useState(null);
  const indicatorUpdateListenersRef = React9.useRef(/* @__PURE__ */ new Set());
  const tabResizeObserverElementsRef = React9.useRef(/* @__PURE__ */ new Set());
  const resizeObserverRef = React9.useRef(null);
  useIsoLayoutEffect(() => {
    if (typeof ResizeObserver === "undefined") {
      return void 0;
    }
    const resizeObserver = new ResizeObserver(() => {
      indicatorUpdateListenersRef.current.forEach((listener) => {
        listener();
      });
    });
    resizeObserverRef.current = resizeObserver;
    if (tabsListElement) {
      resizeObserver.observe(tabsListElement);
    }
    tabResizeObserverElementsRef.current.forEach((element) => {
      resizeObserver.observe(element);
    });
    return () => {
      resizeObserver.disconnect();
      resizeObserverRef.current = null;
    };
  }, [tabsListElement]);
  const registerIndicatorUpdateListener = useStableCallback((listener) => {
    indicatorUpdateListenersRef.current.add(listener);
    return () => {
      indicatorUpdateListenersRef.current.delete(listener);
    };
  });
  const registerTabResizeObserverElement = useStableCallback((element) => {
    var _a;
    tabResizeObserverElementsRef.current.add(element);
    (_a = resizeObserverRef.current) == null ? void 0 : _a.observe(element);
    return () => {
      var _a2;
      tabResizeObserverElementsRef.current.delete(element);
      (_a2 = resizeObserverRef.current) == null ? void 0 : _a2.unobserve(element);
    };
  });
  const state = {
    orientation: orientation6,
    tabActivationDirection
  };
  const defaultProps = {
    "aria-orientation": orientation6 === "vertical" ? "vertical" : void 0,
    role: "tablist"
  };
  const tabsListContextValue = React9.useMemo(() => ({
    activateOnFocus,
    registerIndicatorUpdateListener,
    registerTabResizeObserverElement,
    tabsListElement
  }), [activateOnFocus, registerIndicatorUpdateListener, registerTabResizeObserverElement, tabsListElement]);
  return (0, import_jsx_runtime4.jsx)(TabsListContext.Provider, {
    value: tabsListContextValue,
    children: (0, import_jsx_runtime4.jsx)(CompositeRoot, {
      render,
      className,
      style,
      state,
      refs: [forwardedRef, setTabsListElement],
      props: [defaultProps, elementProps],
      stateAttributesMapping: tabsStateAttributesMapping,
      highlightedIndex: highlightedTabIndex,
      enableHomeAndEndKeys: true,
      loopFocus,
      orientation: orientation6,
      onHighlightedIndexChange: setHighlightedTabIndex,
      onMapChange: setTabMap,
      disabledIndices: EMPTY_ARRAY
    })
  });
});
if (true) TabsList.displayName = "TabsList";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/tab/TabsTabDataAttributes.mjs
var TabsTabDataAttributes_exports = {};
__export(TabsTabDataAttributes_exports, {
  activationDirection: () => activationDirection3,
  active: () => active,
  disabled: () => disabled,
  orientation: () => orientation3
});
var activationDirection3 = "data-activation-direction";
var orientation3 = "data-orientation";
var disabled = "data-disabled";
var active = "data-active";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/indicator/TabsIndicatorDataAttributes.mjs
var TabsIndicatorDataAttributes_exports = {};
__export(TabsIndicatorDataAttributes_exports, {
  activationDirection: () => activationDirection4,
  orientation: () => orientation4
});
var activationDirection4 = "data-activation-direction";
var orientation4 = "data-orientation";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tabs/list/TabsListDataAttributes.mjs
var TabsListDataAttributes_exports = {};
__export(TabsListDataAttributes_exports, {
  activationDirection: () => activationDirection5,
  orientation: () => orientation5
});
var activationDirection5 = "data-activation-direction";
var orientation5 = "data-orientation";

export {
  script,
  useIsHydrating,
  PrehydrationScript,
  index_parts_exports
};
//# sourceMappingURL=chunk-4ECSGUJR.js.map
