import {
  findScrollableTouchTarget,
  getDisplacement,
  getElementAtPoint,
  isScrollableY,
  useSwipeDismiss
} from "./chunk-5YY6W2XP.js";
import {
  PrehydrationScript,
  script,
  useIsHydrating
} from "./chunk-4ECSGUJR.js";
import {
  CompositeRoot
} from "./chunk-BOCVUING.js";
import {
  getElementTransform
} from "./chunk-DEUVDA5S.js";
import {
  ItemIndicator,
  ListboxSeparator,
  areArraysEqual,
  compareItemEquality,
  defaultItemEquality,
  findItemIndex,
  findSelectionIndex,
  getDefaultLabelId,
  isSelectedValueDirty,
  normalizeScrollOffset,
  removeItem,
  resolveAriaLabelledBy,
  resolveSelectedIndex,
  selectedValueIncludes,
  styleDisableScrollbar,
  useOnFirstRender
} from "./chunk-QHUJBAPK.js";
import {
  useCSPContext
} from "./chunk-IBOS5OVG.js";
import {
  clamp
} from "./chunk-NLW2K27X.js";
import {
  CheckboxGroupContext
} from "./chunk-EPOBIX4Z.js";
import {
  MenubarContext,
  getFilter,
  getHighlightReason,
  stringifyLocale,
  useInitialLiveRegionTextMutation,
  useMenubarContext
} from "./chunk-EU4FQC6R.js";
import {
  CompositeItem
} from "./chunk-TZHG5GQ5.js";
import {
  Separator
} from "./chunk-OBX4FE2X.js";
import {
  DialogTriggerDataAttributes_exports
} from "./chunk-2X2NIWCL.js";
import {
  FieldsetRootContext,
  isEligibleInput,
  useFieldsetRootContext
} from "./chunk-2BD7M7UY.js";
import {
  useAriaLabelledBy
} from "./chunk-L26RKDKD.js";
import {
  DialogClose,
  DialogCloseDataAttributes_exports,
  DialogDescription,
  DialogHandle,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
  nestedDialogOpen,
  useDialogPortalContext,
  useDialogRootContext,
  useRenderDialogRoot
} from "./chunk-JPU6OTG4.js";
import {
  CollapsibleRootContext,
  collapsibleOpenStateMapping,
  triggerOpenStateMapping as triggerOpenStateMapping2,
  useCollapsiblePanel,
  useCollapsibleRoot,
  useCollapsibleRootContext
} from "./chunk-77MR5EQN.js";
import {
  focusElementWithVisible,
  getControlById,
  useLabel,
  useRegisteredLabelId
} from "./chunk-2Y4YY6PP.js";
import {
  DEFAULT_FIELD_ROOT_CONTEXT,
  DEFAULT_FIELD_STATE_ATTRIBUTES,
  FieldRootContext,
  FormContext,
  fieldValidityMapping,
  useFieldRootContext,
  useFormContext,
  useLabelableContext,
  useLabelableId,
  useRegisterFieldControl,
  useSetFieldFocused
} from "./chunk-NODYUJX3.js";
import {
  flattenLeafItems,
  hasNullItemLabel,
  isGroupedItems,
  isMouseWithinBounds,
  resolveMultipleLabels,
  resolveSelectedLabel,
  stringifyAsLabel,
  stringifyAsValue
} from "./chunk-3QVSVXQE.js";
import {
  CompositeList,
  useCompositeListItem
} from "./chunk-4TROLXU5.js";
import {
  ToolbarRootContext,
  useAnchoredPopupScrollLock,
  useToolbarRootContext
} from "./chunk-6Q4QJ4QW.js";
import {
  SeparatorDataAttributes_exports
} from "./chunk-J5M4I3KQ.js";
import {
  InternalBackdrop,
  useOpenInteractionType
} from "./chunk-AA7ZCIPW.js";
import {
  ARROW_DOWN,
  ARROW_LEFT,
  ARROW_RIGHT,
  ARROW_UP,
  COMPOSITE_KEYS,
  END,
  HOME,
  PAGE_DOWN,
  PAGE_UP
} from "./chunk-ZEFR6O4P.js";
import {
  useValueChanged
} from "./chunk-LKK4IDOI.js";
import {
  useControlled
} from "./chunk-46SCIE4L.js";
import {
  adaptiveOrigin,
  popupViewportStateMapping,
  usePopupViewport
} from "./chunk-PYLN743F.js";
import {
  FloatingPortalLite
} from "./chunk-EK4WHJ3E.js";
import {
  getCssDimensions
} from "./chunk-GAIP74ZH.js";
import {
  NullStore
} from "./chunk-K7EEFBYZ.js";
import {
  useBaseUiId
} from "./chunk-EEA3677S.js";
import {
  getDisabledMountTransitionStyles,
  useAnchorPositioning,
  useAnchorPositioningWithHook,
  useBaseUIFloating,
  usePositioner
} from "./chunk-RKW2L25S.js";
import {
  useDirection
} from "./chunk-NLKZUZEC.js";
import {
  BASE_UI_SWIPE_IGNORE_ATTRIBUTE,
  BASE_UI_SWIPE_IGNORE_SELECTOR,
  BasePopupHandle,
  DROPDOWN_COLLISION_AVOIDANCE,
  FOCUSABLE_POPUP_PROPS,
  FloatingFocusManager,
  FloatingNode,
  FloatingPortal,
  FloatingRootStore,
  FloatingTree,
  FocusGuard,
  PATIENT_CLICK_THRESHOLD,
  POPUP_COLLISION_AVOIDANCE,
  PopupHandleAttachment,
  PopupTriggerMap,
  ReactStore,
  applyPopupOpenChange,
  applySafePolygonPointerEventsMutation,
  attachPreventUnmountOnClose,
  clearSafePolygonPointerEventsMutation,
  createInitialPopupStoreState,
  createInlineMiddleware,
  fastComponent,
  fastComponentRef,
  getInlineRectTriggerProps,
  mergeCleanups,
  ownerVisuallyHidden,
  popupStoreSelectors,
  safePolygon,
  updateInlineRectCoords,
  useClick,
  useDismiss,
  useFloatingNodeId,
  useFloatingParentNodeId,
  useFloatingRootContext,
  useFloatingTree,
  useFocus,
  useHoverFloatingInteraction,
  useHoverInteractionSharedState,
  useHoverReferenceInteraction,
  useImplicitActiveTrigger,
  useListNavigation,
  useOpenStateTransitions,
  usePopupHandleStore,
  usePopupInteractionProps,
  usePopupRootStore,
  useTriggerDataForwarding,
  useTriggerRegistration,
  useTypeahead,
  useUnmountAfterClose
} from "./chunk-OW2RBYZA.js";
import {
  inertValue
} from "./chunk-YKQCI5MW.js";
import {
  visuallyHidden,
  visuallyHiddenInput
} from "./chunk-Y4YCJFYT.js";
import {
  CommonPopupDataAttributes_exports,
  CommonTriggerDataAttributes_exports,
  activeElement,
  closest,
  contains,
  disableFocusInside,
  enableFocusInside,
  getGridNavigatedIndex,
  getNextTabbable,
  getNodeChildren,
  getPreviousTabbable,
  getTabbableNearElement,
  getTarget,
  isIndexOutOfListBounds,
  isInteractiveElement,
  isOutsideEvent,
  isVirtualClick,
  matchesFocusVisible,
  parts_exports,
  popupStateMapping,
  popupTransitionStateMapping,
  pressableTriggerOpenStateMapping,
  stopEvent,
  triggerOpenStateMapping
} from "./chunk-TIW5G2LZ.js";
import {
  addEventListener,
  useValueAsRef
} from "./chunk-3GCBF4TM.js";
import {
  Timeout,
  useTimeout
} from "./chunk-YNMB35EM.js";
import {
  TransitionStatusDataAttributes_exports,
  getFiniteAnimations,
  transitionStatusMapping,
  useAnimationFrame,
  useAnimationsFinished,
  useOnMount,
  useOpenChangeComplete,
  useTransitionStatus
} from "./chunk-4UHXERBE.js";
import {
  createChangeEventDetails,
  createGenericEventDetails,
  reason_parts_exports,
  useForcedRerendering,
  useId
} from "./chunk-3F5WKFPA.js";
import {
  useButton,
  useFocusableWhenDisabled
} from "./chunk-W6Y7MVLX.js";
import {
  error
} from "./chunk-2QL3ZOJ5.js";
import {
  SafeReact,
  getComputedStyle as getComputedStyle2,
  getOverflowAncestors,
  getParentNode,
  getWindow,
  isElement,
  isHTMLElement,
  ownerDocument,
  useIsoLayoutEffect,
  useStableCallback
} from "./chunk-QSZXY45J.js";
import {
  EMPTY_ARRAY,
  EMPTY_OBJECT,
  NOOP,
  resolveStyle,
  useMergedRefs,
  useRefWithInit,
  useRenderElement,
  warn
} from "./chunk-A24SJTFL.js";
import {
  mergeProps
} from "./chunk-TTCQWARG.js";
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

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/index.parts.mjs
var index_parts_exports = {};
__export(index_parts_exports, {
  Arrow: () => ComboboxArrow,
  Backdrop: () => ComboboxBackdrop,
  Chip: () => ComboboxChip,
  ChipRemove: () => ComboboxChipRemove,
  Chips: () => ComboboxChips,
  Clear: () => ComboboxClear,
  Collection: () => ComboboxCollection,
  Empty: () => ComboboxEmpty,
  Group: () => ComboboxGroup,
  GroupLabel: () => ComboboxGroupLabel,
  Icon: () => ComboboxIcon,
  Input: () => ComboboxInput,
  InputGroup: () => ComboboxInputGroup,
  Item: () => ComboboxItem,
  ItemIndicator: () => ComboboxItemIndicator,
  Label: () => ComboboxLabel,
  List: () => ComboboxList,
  Popup: () => ComboboxPopup,
  Portal: () => ComboboxPortal,
  Positioner: () => ComboboxPositioner,
  Root: () => ComboboxRoot,
  Row: () => ComboboxRow,
  Separator: () => ComboboxSeparator,
  Status: () => ComboboxStatus,
  Trigger: () => ComboboxTrigger,
  Value: () => ComboboxValue,
  createItems: () => createComboboxItems,
  useFilter: () => useComboboxFilter,
  useFilteredItems: () => useFilteredItems
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/root/ComboboxRoot.mjs
var React4 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/root/AriaCombobox.mjs
var React3 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/hooks/gridNavigation.mjs
function gridNavigation(event, prevIndex, listRef, orientation19, loopFocus, rtl, disabledIndices, minIndex, maxIndex, cols = 2) {
  const nextIndex = getGridNavigatedIndex(listRef.current, {
    event,
    orientation: orientation19,
    loopFocus,
    rtl,
    cols,
    disabledIndices,
    minIndex,
    maxIndex,
    // An out-of-range previous index falls back to the first enabled item.
    prevIndex: prevIndex > maxIndex ? minIndex : prevIndex,
    stopEvent: true
  });
  return isIndexOutOfListBounds(listRef.current, nextIndex) ? void 0 : nextIndex;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/root/ComboboxRootContext.mjs
var React = __toESM(require_react(), 1);
var ComboboxRootContext = React.createContext(void 0);
if (true) ComboboxRootContext.displayName = "ComboboxRootContext";
var ComboboxFloatingContext = React.createContext(void 0);
if (true) ComboboxFloatingContext.displayName = "ComboboxFloatingContext";
var ComboboxDerivedItemsContext = React.createContext(void 0);
if (true) ComboboxDerivedItemsContext.displayName = "ComboboxDerivedItemsContext";
var ComboboxHasItemsContext = React.createContext(false);
if (true) ComboboxHasItemsContext.displayName = "ComboboxHasItemsContext";
var ComboboxInputValueContext = React.createContext("");
if (true) ComboboxInputValueContext.displayName = "ComboboxInputValueContext";
function useComboboxRootContext() {
  const context = React.useContext(ComboboxRootContext);
  if (!context) {
    throw new Error(true ? "Base UI: ComboboxRootContext is missing. Combobox parts must be placed within <Combobox.Root>." : formatErrorMessage_default(22));
  }
  return context;
}
function useComboboxFloatingContext() {
  const context = React.useContext(ComboboxFloatingContext);
  if (!context) {
    throw new Error(true ? "Base UI: ComboboxFloatingContext is missing. Combobox parts must be placed within <Combobox.Root>." : formatErrorMessage_default(23));
  }
  return context;
}
function useComboboxDerivedItemsContext() {
  const context = React.useContext(ComboboxDerivedItemsContext);
  if (!context) {
    throw new Error(true ? "Base UI: ComboboxItemsContext is missing. Combobox parts must be placed within <Combobox.Root>." : formatErrorMessage_default(24));
  }
  return context;
}
function useComboboxInputValueContext() {
  return React.useContext(ComboboxInputValueContext);
}
function useComboboxHasItemsContext() {
  return React.useContext(ComboboxHasItemsContext);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/store.mjs
var selectors = {
  id: (state) => state.id,
  labelId: (state) => state.labelId,
  items: (state) => state.items,
  selectedValue: (state) => state.selectedValue,
  hasSelectionChips: (state) => {
    const selectedValue = state.selectedValue;
    return Array.isArray(selectedValue) && selectedValue.length > 0;
  },
  hasSelectedValue: (state) => {
    const {
      selectedValue,
      selectionMode
    } = state;
    if (selectedValue == null) {
      return false;
    }
    if (selectionMode === "multiple" && Array.isArray(selectedValue)) {
      return selectedValue.length > 0;
    }
    return true;
  },
  hasNullItemLabel: (state, enabled) => {
    return enabled ? hasNullItemLabel(state.items) : false;
  },
  open: (state) => state.open,
  mounted: (state) => state.mounted,
  forceMounted: (state) => state.forceMounted,
  inline: (state) => state.inline,
  activeIndex: (state) => state.activeIndex,
  selectedIndex: (state) => state.selectedIndex,
  isActive: (state, index6) => state.activeIndex === index6,
  isSelected: (state, itemValue) => {
    const comparer = state.isItemEqualToValue;
    const selectedValue = state.selectedValue;
    if (Array.isArray(selectedValue)) {
      return selectedValue.some((selectedItem) => compareItemEquality(itemValue, selectedItem, comparer));
    }
    return compareItemEquality(itemValue, selectedValue, comparer);
  },
  transitionStatus: (state) => state.transitionStatus,
  popupProps: (state) => state.popupProps,
  listProps: (state) => state.listProps,
  inputProps: (state) => state.inputProps,
  triggerProps: (state) => state.triggerProps,
  itemRoot: (state) => state.itemRoot,
  positionerElement: (state) => state.positionerElement,
  listElement: (state) => state.listElement,
  popupId: (state) => state.popupId,
  triggerElement: (state) => state.triggerElement,
  inputElement: (state) => state.inputElement,
  inputGroupElement: (state) => state.inputGroupElement,
  popupSide: (state) => state.popupSide,
  openMethod: (state) => state.openMethod,
  inputInsidePopup: (state) => state.inputInsidePopup,
  inputOwnsFormValue: (state) => state.inputOwnsFormValue,
  selectionMode: (state) => state.selectionMode,
  name: (state) => state.name,
  form: (state) => state.form,
  disabled: (state) => state.disabled,
  readOnly: (state) => state.readOnly,
  required: (state) => state.required,
  grid: (state) => state.grid,
  virtualized: (state) => state.virtualized,
  itemToStringLabel: (state) => state.itemToStringLabel,
  isItemEqualToValue: (state) => state.isItemEqualToValue,
  modal: (state) => state.modal,
  autoHighlight: (state) => state.autoHighlight
};

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/root/utils/index.mjs
function getComboboxPopupId(rootId) {
  return rootId == null ? void 0 : `${rootId}-popup`;
}
function createCollatorItemFilter(collatorFilter, itemToStringLabel) {
  return (item, query) => {
    if (item == null) {
      return false;
    }
    return collatorFilter.contains(item, query, itemToStringLabel);
  };
}
function createSingleSelectionCollatorFilter(collatorFilter, itemToStringLabel, selectedValue) {
  return (item, query) => {
    if (item == null) {
      return false;
    }
    if (!query) {
      return true;
    }
    const selectedValueToString = (itemToStringLabel == null ? void 0 : itemToStringLabel.selected) ?? itemToStringLabel;
    const selectedString = selectedValue != null ? stringifyAsLabel(selectedValue, selectedValueToString) : "";
    if (selectedString && collatorFilter.contains(selectedString, query) && selectedString.length === query.length) {
      return true;
    }
    return collatorFilter.contains(item, query, itemToStringLabel);
  };
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/root/utils/useFilter.mjs
var React2 = __toESM(require_react(), 1);
var useCoreFilter = getFilter;
function useComboboxFilter(options = {}) {
  const {
    multiple: multiple2 = false,
    value,
    ...collatorOptions
  } = options;
  const coreFilter = getFilter(collatorOptions);
  const contains2 = React2.useCallback((item, query, itemToString) => {
    if (multiple2) {
      return createCollatorItemFilter(coreFilter, itemToString)(item, query);
    }
    return createSingleSelectionCollatorFilter(coreFilter, itemToString, value)(item, query);
  }, [coreFilter, value, multiple2]);
  return React2.useMemo(() => ({
    ...coreFilter,
    contains: contains2
  }), [contains2, coreFilter]);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/root/utils/constants.mjs
var NO_ACTIVE_VALUE = Symbol("none");
var INITIAL_LAST_HIGHLIGHT = {
  value: NO_ACTIVE_VALUE,
  index: -1
};

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/items/itemCollection.mjs
function findCollectionItem(valueToItem, itemValue, isEqual) {
  const exactItem = valueToItem.get(itemValue);
  if (exactItem !== void 0 || isEqual === defaultItemEquality) {
    return exactItem;
  }
  for (const [derivedValue, item] of valueToItem) {
    if (compareItemEquality(derivedValue, itemValue, isEqual)) {
      return item;
    }
  }
  return void 0;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/root/AriaCombobox.mjs
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function AriaCombobox(props) {
  const {
    id: idProp,
    onOpenChangeComplete: onOpenChangeCompleteProp,
    defaultSelectedValue = null,
    selectedValue: selectedValueProp,
    onSelectedValueChange,
    defaultInputValue,
    inputValue: inputValueProp,
    open: openProp,
    defaultOpen = false,
    selectionMode,
    onItemHighlighted: onItemHighlightedProp,
    name: nameProp,
    form,
    disabled: disabledProp = false,
    readOnly = false,
    required: required13 = false,
    inputRef: inputRefProp,
    grid = false,
    items: itemsProp,
    filteredItems: filteredItemsProp,
    filter: filterProp,
    filterQuery: filterQueryProp,
    openOnInputClick = true,
    autoHighlight = false,
    keepHighlight = false,
    highlightItemOnHover = true,
    loopFocus = true,
    itemToStringLabel: itemToStringLabelProp,
    itemToStringValue,
    isItemEqualToValue = defaultItemEquality,
    virtualized = false,
    inline: inlineProp = false,
    fillInputOnItemPress = true,
    modal: modal2 = false,
    limit = -1,
    autoComplete = "list",
    formAutoComplete,
    locale,
    submitOnItemClick = false
  } = props;
  const {
    clearErrors
  } = useFormContext();
  const {
    setDirty,
    validityData,
    setFilled,
    name: fieldName,
    disabled: fieldDisabled,
    setTouched,
    setFocused,
    validationMode,
    validation
  } = useFieldRootContext();
  const direction = useDirection();
  const id = useLabelableId({
    id: idProp
  });
  const collatorFilter = useCoreFilter({
    locale
  });
  const collection = Array.isArray(itemsProp) ? null : itemsProp;
  if (collection && typeof collection.label !== "function") {
    throw new Error(true ? "Base UI: the `items` prop received an object that is not a collection, so its items cannot be read. Pass an array of items, an array of groups with items, or the result of `createItems()`. See https://base-ui.com/react/components/combobox#createitems" : formatErrorMessage_default(100));
  }
  const items = collection ? collection.data : itemsProp;
  const itemToValue = collection == null ? void 0 : collection.value;
  const storeItems = itemToValue ? void 0 : items;
  const externalWindow = React3.useMemo(() => {
    if (!filteredItemsProp || !itemToValue) {
      return void 0;
    }
    const flat = flattenLeafItems(filteredItemsProp);
    const values = flat.map(itemToValue);
    let valueToItem;
    return {
      values,
      findItem(itemValue, isEqual) {
        if (!valueToItem) {
          valueToItem = /* @__PURE__ */ new Map();
          for (let i = 0; i < values.length; i += 1) {
            if (!valueToItem.has(values[i])) {
              valueToItem.set(values[i], flat[i]);
            }
          }
        }
        return findCollectionItem(valueToItem, itemValue, isEqual);
      }
    };
  }, [filteredItemsProp, itemToValue]);
  const itemToStringLabel = React3.useMemo(() => {
    if (!collection) {
      return itemToStringLabelProp;
    }
    return (itemValue) => {
      return collection.label(itemValue, isItemEqualToValue, (unresolvedValue) => {
        const externalItem = externalWindow == null ? void 0 : externalWindow.findItem(unresolvedValue, isItemEqualToValue);
        if (externalItem != null) {
          return collection.itemLabel(externalItem);
        }
        return stringifyAsLabel(unresolvedValue, itemToStringLabelProp);
      });
    };
  }, [collection, itemToStringLabelProp, externalWindow, isItemEqualToValue]);
  const filterItemToString = React3.useMemo(() => {
    if (!collection) {
      return itemToStringLabelProp;
    }
    return Object.assign((item) => collection.itemLabel(item), {
      selected: (value) => stringifyAsLabel(value, itemToStringLabel)
    });
  }, [collection, itemToStringLabel, itemToStringLabelProp]);
  function stringifyValueLabel(item) {
    return stringifyAsLabel(item, itemToStringLabel);
  }
  const [queryChangedAfterOpen, setQueryChangedAfterOpen] = React3.useState(false);
  const [closeQuery, setCloseQuery] = React3.useState(null);
  const previousCloseQueryRef = React3.useRef(closeQuery);
  const listRef = React3.useRef([]);
  const labelsRef = React3.useRef([]);
  const popupRef = React3.useRef(null);
  const inputRef = React3.useRef(null);
  const startDismissRef = React3.useRef(null);
  const endDismissRef = React3.useRef(null);
  const emptyRef = React3.useRef(null);
  const hadInputClearRef = React3.useRef(false);
  const chipsContainerRef = React3.useRef(null);
  const clearRef = React3.useRef(null);
  const selectionEventRef = React3.useRef(null);
  const lastHighlightRef = React3.useRef(INITIAL_LAST_HIGHLIGHT);
  const pendingQueryHighlightRef = React3.useRef(null);
  const valuesRef = React3.useRef([]);
  const pointerDownItemRef = React3.useRef(null);
  const disabled39 = fieldDisabled || disabledProp;
  const name = fieldName ?? nameProp;
  const multiple2 = selectionMode === "multiple";
  const single = selectionMode === "single";
  const hasInputValue = inputValueProp !== void 0 || defaultInputValue !== void 0;
  const hasItems = items !== void 0;
  const hasFilteredItemsProp = filteredItemsProp !== void 0;
  let autoHighlightMode;
  if (autoHighlight === "always") {
    autoHighlightMode = "always";
  } else {
    autoHighlightMode = autoHighlight ? "input-change" : false;
  }
  const [selectedValue, setSelectedValueUnwrapped] = useControlled({
    controlled: selectedValueProp,
    default: multiple2 ? defaultSelectedValue ?? EMPTY_ARRAY : defaultSelectedValue,
    name: "Combobox",
    state: "selectedValue"
  });
  const filter = React3.useMemo(() => {
    if (filterProp === null) {
      return () => true;
    }
    if (filterProp !== void 0) {
      return filterProp;
    }
    return createCollatorItemFilter(collatorFilter, filterItemToString);
  }, [filterProp, collatorFilter, filterItemToString]);
  const initialDefaultInputValue = useRefWithInit(() => {
    if (hasInputValue) {
      return defaultInputValue ?? "";
    }
    if (single) {
      return stringifyValueLabel(selectedValue);
    }
    return "";
  }).current;
  const [inputValue, setInputValueUnwrapped] = useControlled({
    controlled: inputValueProp,
    default: initialDefaultInputValue,
    name: "Combobox",
    state: "inputValue"
  });
  const [open21, setOpenUnwrapped] = useControlled({
    controlled: openProp,
    default: defaultOpen,
    name: "Combobox",
    state: "open"
  });
  const isGrouped = isGroupedItems(items);
  const query = !open21 && closeQuery !== null ? closeQuery : String(inputValue).trim();
  const selectedLabelString = single ? stringifyValueLabel(selectedValue) : "";
  const shouldBypassFiltering = single && !queryChangedAfterOpen && query !== "" && selectedLabelString.length === query.length && collatorFilter.contains(selectedLabelString, query);
  const filterQuery = shouldBypassFiltering ? "" : filterQueryProp ?? query;
  const shouldIgnoreExternalFiltering = hasItems && hasFilteredItemsProp && shouldBypassFiltering && (!collection || collection.hasValue(selectedValue, isItemEqualToValue));
  const flatItems = React3.useMemo(() => items ? flattenLeafItems(items) : EMPTY_ARRAY, [items]);
  const filteredItems = React3.useMemo(() => {
    if (filteredItemsProp && !shouldIgnoreExternalFiltering) {
      return filteredItemsProp;
    }
    if (!items) {
      return EMPTY_ARRAY;
    }
    if (isGrouped) {
      const groupedItems = items;
      const resultingGroups = [];
      let currentCount = 0;
      for (const group of groupedItems) {
        if (limit > -1 && currentCount >= limit) {
          break;
        }
        const remainingLimit = limit > -1 ? limit - currentCount : Infinity;
        const itemsToTake = filterQuery === "" ? group.items.slice(0, remainingLimit) : [];
        if (filterQuery !== "") {
          for (const item of group.items) {
            if (itemsToTake.length >= remainingLimit) {
              break;
            }
            if (filter(item, filterQuery, filterItemToString)) {
              itemsToTake.push(item);
            }
          }
        }
        if (itemsToTake.length > 0) {
          const newGroup = {
            ...group,
            items: itemsToTake
          };
          resultingGroups.push(newGroup);
          currentCount += itemsToTake.length;
        }
      }
      return resultingGroups;
    }
    if (filterQuery === "") {
      return limit > -1 ? flatItems.slice(0, limit) : (
        // The cast here is done as `flatItems` is readonly.
        // valuesRef.current, a mutable ref, can be set to `flatFilteredValues`, which may
        // reference this exact readonly value, creating a mutation risk.
        // However, <Combobox.Item> can never mutate this value as the mutating effect
        // bails early when `items` is provided, and this is only ever returned
        // when `items` is provided due to the early return at the top of this hook.
        flatItems
      );
    }
    const limitedItems = [];
    for (const item of flatItems) {
      if (limit > -1 && limitedItems.length >= limit) {
        break;
      }
      if (filter(item, filterQuery, filterItemToString)) {
        limitedItems.push(item);
      }
    }
    return limitedItems;
  }, [filteredItemsProp, shouldIgnoreExternalFiltering, items, isGrouped, filterQuery, limit, filter, filterItemToString, flatItems]);
  const flatFilteredValues = React3.useMemo(() => {
    if (externalWindow && filteredItems === filteredItemsProp) {
      return externalWindow.values;
    }
    const flat = flattenLeafItems(filteredItems);
    return itemToValue ? flat.map((item) => itemToValue(item)) : flat;
  }, [filteredItems, filteredItemsProp, externalWindow, itemToValue]);
  const store = useRefWithInit(() => {
    let initialSelectedIndex = null;
    if (inlineProp && open21 && hasItems && selectionMode !== "none") {
      initialSelectedIndex = findSelectionIndex(flatFilteredValues, selectedValue, isItemEqualToValue, multiple2);
    }
    return new ReactStore({
      id,
      labelId: void 0,
      selectedValue,
      open: open21,
      items: storeItems,
      selectionMode,
      name,
      form,
      disabled: disabled39,
      readOnly,
      required: required13,
      grid,
      virtualized,
      openOnInputClick,
      itemToStringLabel,
      isItemEqualToValue,
      modal: modal2,
      autoHighlight: autoHighlightMode,
      submitOnItemClick,
      hasInputValue,
      mounted: false,
      forceMounted: false,
      transitionStatus: "idle",
      inline: inlineProp,
      activeIndex: null,
      selectedIndex: initialSelectedIndex,
      popupProps: {},
      listProps: {},
      inputProps: {},
      triggerProps: {},
      itemRoot: {
        props: EMPTY_OBJECT,
        id,
        selectionMode,
        disabled: disabled39,
        readOnly,
        isItemEqualToValue
      },
      positionerElement: null,
      listElement: null,
      popupId: void 0,
      triggerElement: null,
      inputElement: null,
      inputGroupElement: null,
      popupSide: null,
      openMethod: null,
      inputInsidePopup: true,
      // Avoid duplicate names in the server HTML. Popup inputs aren't rendered
      // until after hydration, so the hidden input takes over then if needed.
      inputOwnsFormValue: selectionMode === "none"
    }, {
      // Placeholder callbacks replaced on first render
      onOpenChangeComplete: NOOP,
      setOpen: NOOP,
      setInputValue: NOOP,
      setSelectedValue: NOOP,
      setIndices: NOOP,
      handleSelection: NOOP,
      forceMount: NOOP,
      requestSubmit: NOOP,
      listRef,
      labelsRef,
      popupRef,
      emptyRef,
      inputRef,
      startDismissRef,
      endDismissRef,
      chipsContainerRef,
      clearRef,
      valuesRef,
      pointerDownItemRef,
      selectionEventRef
    }, selectors);
  }).current;
  const fieldRawValue = selectionMode === "none" ? inputValue : selectedValue;
  const fieldStringValue = React3.useMemo(() => {
    if (selectionMode === "none") {
      return fieldRawValue;
    }
    if (Array.isArray(selectedValue)) {
      return selectedValue.map((value) => stringifyAsValue(value, itemToStringValue));
    }
    return stringifyAsValue(selectedValue, itemToStringValue);
  }, [fieldRawValue, itemToStringValue, selectionMode, selectedValue]);
  const onItemHighlighted = useStableCallback(onItemHighlightedProp);
  const onOpenChangeComplete = useStableCallback(onOpenChangeCompleteProp);
  const activeIndex = store.useState("activeIndex");
  const selectedIndex = store.useState("selectedIndex");
  const positionerElement = store.useState("positionerElement");
  const listElement = store.useState("listElement");
  const triggerElement = store.useState("triggerElement");
  const inputElement = store.useState("inputElement");
  const inputGroupElement = store.useState("inputGroupElement");
  const inline = store.useState("inline");
  const inputInsidePopup = store.useState("inputInsidePopup");
  const inputOwnsFormValue = store.useState("inputOwnsFormValue");
  const inputMatchesSelectedValue = single && !inputInsidePopup && inputValue === selectedLabelString;
  const triggerRef = useValueAsRef(triggerElement);
  const {
    openMethod,
    triggerProps
  } = useOpenInteractionType(open21);
  const getStringifiedValueForForm = useStableCallback(() => fieldStringValue);
  useRegisterFieldControl(inputInsidePopup ? triggerRef : inputRef, id, fieldRawValue, getStringifiedValueForForm, !disabled39, nameProp);
  const forceMount = useStableCallback(() => {
    if (items) {
      labelsRef.current = flatFilteredValues.map(stringifyValueLabel);
    } else {
      store.set("forceMounted", true);
    }
  });
  const emitHighlight = useStableCallback((value, index6, type, event) => {
    if (index6 === -1) {
      if (lastHighlightRef.current === INITIAL_LAST_HIGHLIGHT) {
        return;
      }
      lastHighlightRef.current = INITIAL_LAST_HIGHLIGHT;
    } else {
      lastHighlightRef.current = {
        value,
        index: index6
      };
    }
    onItemHighlighted(value, createGenericEventDetails(type, event, {
      index: index6
    }));
  });
  const setIndices = useStableCallback((options) => {
    const update = {};
    if (options.activeIndex !== void 0) {
      update.activeIndex = options.activeIndex;
    }
    if (options.selectedIndex !== void 0) {
      update.selectedIndex = options.selectedIndex;
    }
    store.update(update);
    const activeIndexOption = options.activeIndex;
    if (activeIndexOption === void 0) {
      return;
    }
    const type = options.type || reason_parts_exports.none;
    if (activeIndexOption === null) {
      emitHighlight(void 0, -1, type, options.event);
    } else {
      emitHighlight(valuesRef.current[activeIndexOption], activeIndexOption, type, options.event);
    }
  });
  const setInputValue = useStableCallback((next, eventDetails) => {
    var _a;
    (_a = props.onInputValueChange) == null ? void 0 : _a.call(props, next, eventDetails);
    if (eventDetails.isCanceled) {
      return;
    }
    hadInputClearRef.current = eventDetails.reason === reason_parts_exports.inputClear;
    if (eventDetails.reason === reason_parts_exports.inputChange) {
      if (open21 && closeQuery !== null) {
        setCloseQuery(null);
      }
      const event = eventDetails.event;
      const inputType = event.inputType;
      const isTypedInput = event.type === "compositionend" || inputType != null && inputType !== "" && inputType !== "insertReplacementText";
      if (isTypedInput) {
        const hasQuery = next.trim() !== "";
        if (hasQuery) {
          setQueryChangedAfterOpen(true);
        }
        pendingQueryHighlightRef.current = {
          hasQuery
        };
        const list = store.state.listElement;
        if (!store.state.virtualized && list) {
          const popup = popupRef.current;
          for (const ancestor of getOverflowAncestors(list.firstElementChild ?? list)) {
            if (!isHTMLElement(ancestor) || (popup ? !contains(popup, ancestor) : ancestor.getAttribute("role") === "dialog")) {
              break;
            }
            if (isScrollableY(ancestor)) {
              ancestor.scrollTop = 0;
              break;
            }
          }
        }
        if (hasQuery && autoHighlightMode && store.state.activeIndex == null && (open21 || inline)) {
          store.set("activeIndex", 0);
        }
      }
    } else if (eventDetails.reason === reason_parts_exports.inputClear && next === "" && store.state.inputInsidePopup) {
      pendingQueryHighlightRef.current = {
        hasQuery: false,
        selection: true
      };
    }
    setInputValueUnwrapped(next);
  });
  const handleInterruptedReopen = useStableCallback((isInputChange) => {
    const clearsPendingInput = !isInputChange && inputInsidePopup && !inline && inputValue !== "" && (String(inputValue).trim() === closeQuery || inputValue === selectedLabelString);
    if (!isInputChange && (clearsPendingInput || inputValue === "" || inputMatchesSelectedValue)) {
      setQueryChangedAfterOpen(false);
    }
    setCloseQuery(null);
    if (clearsPendingInput) {
      setInputValue("", createChangeEventDetails(reason_parts_exports.inputClear));
    }
  });
  const [preventUnmountOnClose, setPreventUnmountOnClose] = React3.useState(false);
  const setOpen = useStableCallback((nextOpen, eventDetails) => {
    var _a, _b;
    if (open21 === nextOpen) {
      return;
    }
    if (eventDetails.reason === reason_parts_exports.escapeKey && hasItems && flatFilteredValues.length === 0 && !emptyRef.current) {
      eventDetails.allowPropagation();
    }
    const openEventDetails = eventDetails;
    const shouldPreventUnmountOnClose = attachPreventUnmountOnClose(openEventDetails);
    (_a = props.onOpenChange) == null ? void 0 : _a.call(props, nextOpen, openEventDetails);
    if (((_b = pendingQueryHighlightRef.current) == null ? void 0 : _b.hasQuery) && eventDetails.reason === reason_parts_exports.inputChange === eventDetails.isCanceled) {
      pendingQueryHighlightRef.current = null;
    }
    if (eventDetails.isCanceled) {
      return;
    }
    if (nextOpen && closeQuery !== null) {
      handleInterruptedReopen(eventDetails.reason === reason_parts_exports.inputChange);
    }
    if (!nextOpen && queryChangedAfterOpen) {
      if (single) {
        if (!inline) {
          setCloseQuery(query);
        }
        if (query === "") {
          setQueryChangedAfterOpen(false);
        }
      } else if (multiple2) {
        if (!inline) {
          setCloseQuery(query);
        }
        if (inputInsidePopup) {
          setIndices({
            activeIndex: null
          });
        }
        if (!inputInsidePopup || inline) {
          setInputValue("", createChangeEventDetails(reason_parts_exports.inputClear, eventDetails.event, void 0, {
            isItemPress: eventDetails.reason === reason_parts_exports.itemPress
          }));
        }
      }
    }
    if (!nextOpen) {
      setPreventUnmountOnClose(shouldPreventUnmountOnClose());
    }
    setOpenUnwrapped(nextOpen);
    if (!nextOpen && inputInsidePopup && (eventDetails.reason === reason_parts_exports.focusOut || eventDetails.reason === reason_parts_exports.outsidePress)) {
      setTouched(true);
      setFocused(false);
      if (validationMode === "onBlur") {
        const valueToValidate = selectionMode === "none" ? inputValue : selectedValue;
        validation.commit(valueToValidate);
      }
    }
  });
  const setSelectedValue = useStableCallback((nextValue, eventDetails) => {
    onSelectedValueChange == null ? void 0 : onSelectedValueChange(nextValue, eventDetails);
    if (eventDetails.isCanceled) {
      return;
    }
    setSelectedValueUnwrapped(nextValue);
    const shouldFillInput = selectionMode === "none" && popupRef.current && fillInputOnItemPress || single && !store.state.inputInsidePopup;
    if (shouldFillInput) {
      setInputValue(stringifyValueLabel(nextValue), createChangeEventDetails(eventDetails.reason, eventDetails.event));
    }
  });
  const handleSelection = useStableCallback((event, itemValue) => {
    var _a;
    const targetEl = getTarget(event);
    const overrideEvent = selectionEventRef.current ?? event;
    selectionEventRef.current = null;
    const eventDetails = createChangeEventDetails(reason_parts_exports.itemPress, overrideEvent);
    const href = (_a = closest(targetEl, "a")) == null ? void 0 : _a.getAttribute("href");
    if (href) {
      if (href.startsWith("#")) {
        setOpen(false, eventDetails);
      }
      return;
    }
    if (multiple2) {
      const currentSelectedValue = Array.isArray(selectedValue) ? selectedValue : [];
      const isCurrentlySelected = selectedValueIncludes(currentSelectedValue, itemValue, isItemEqualToValue);
      const nextValue = isCurrentlySelected ? removeItem(currentSelectedValue, itemValue, isItemEqualToValue) : [...currentSelectedValue, itemValue];
      setSelectedValue(nextValue, eventDetails);
      if (eventDetails.isCanceled) {
        return;
      }
      const wasFiltering = inputRef.current ? inputRef.current.value.trim() !== "" : false;
      if (!wasFiltering) {
        return;
      }
      if (store.state.inputInsidePopup) {
        setInputValue("", createChangeEventDetails(reason_parts_exports.inputClear, eventDetails.event, void 0, {
          isItemPress: true
        }));
        const pendingHighlight = pendingQueryHighlightRef.current;
        if (pendingHighlight && !isCurrentlySelected) {
          pendingHighlight.toggledValue = itemValue;
        }
      } else {
        setOpen(false, eventDetails);
      }
    } else {
      setSelectedValue(itemValue, eventDetails);
      if (eventDetails.isCanceled) {
        return;
      }
      setOpen(false, eventDetails);
    }
  });
  const requestSubmit = useStableCallback(() => {
    var _a, _b;
    const formElement = ((_a = validation.inputRef.current) == null ? void 0 : _a.form) ?? ((_b = store.state.inputElement) == null ? void 0 : _b.form);
    if (formElement && typeof formElement.requestSubmit === "function") {
      formElement.requestSubmit();
    }
  });
  const handleUnmountCleanup = useStableCallback(() => {
    onOpenChangeComplete == null ? void 0 : onOpenChangeComplete(false);
    setQueryChangedAfterOpen(false);
    setCloseQuery(null);
    if (selectionMode === "none") {
      setIndices({
        activeIndex: null,
        selectedIndex: null
      });
    } else {
      setIndices({
        activeIndex: null
      });
    }
    if (multiple2 && inputRef.current && inputRef.current.value !== "" && !hadInputClearRef.current) {
      setInputValue("", createChangeEventDetails(reason_parts_exports.inputClear));
    }
    if (single) {
      if (store.state.inputInsidePopup) {
        if (inputRef.current && inputRef.current.value !== "") {
          setInputValue("", createChangeEventDetails(reason_parts_exports.inputClear));
        }
      } else {
        const stringVal = stringifyValueLabel(selectedValue);
        if (inputRef.current && inputRef.current.value !== stringVal) {
          const reason = stringVal === "" ? reason_parts_exports.inputClear : reason_parts_exports.none;
          setInputValue(stringVal, createChangeEventDetails(reason));
        }
      }
    }
  });
  const resolvedPopupRef = React3.useMemo(() => {
    if (inline && positionerElement) {
      return {
        current: closest(positionerElement, '[role="dialog"]')
      };
    }
    return popupRef;
  }, [inline, positionerElement]);
  const {
    mounted,
    transitionStatus,
    forceUnmount: handleUnmount
  } = useUnmountAfterClose({
    open: open21,
    ref: resolvedPopupRef,
    preventUnmountOnClose,
    setPreventUnmountOnClose,
    onUnmount: handleUnmountCleanup
  });
  React3.useImperativeHandle(props.actionsRef, () => ({
    unmount: handleUnmount,
    close: () => setOpen(false, createChangeEventDetails(reason_parts_exports.imperativeAction))
  }), [handleUnmount, setOpen]);
  useIsoLayoutEffect(function syncSelectedIndex() {
    const closeQueryReleased = previousCloseQueryRef.current !== null && closeQuery === null;
    previousCloseQueryRef.current = closeQuery;
    if (open21 && (!closeQueryReleased || !hasItems)) {
      return;
    }
    if (!open21) {
      pointerDownItemRef.current = null;
    }
    if (selectionMode === "none") {
      return;
    }
    const registry = hasItems ? flatFilteredValues : valuesRef.current;
    setIndices({
      selectedIndex: findSelectionIndex(registry, selectedValue, isItemEqualToValue, multiple2)
    });
  }, [open21, closeQuery, selectedValue, selectionMode, multiple2, hasItems, flatFilteredValues, isItemEqualToValue, setIndices]);
  useIsoLayoutEffect(() => {
    if (items) {
      valuesRef.current = flatFilteredValues;
      listRef.current.length = flatFilteredValues.length;
    }
  }, [items, flatFilteredValues]);
  useIsoLayoutEffect(() => {
    var _a;
    if (!open21 && ((_a = pendingQueryHighlightRef.current) == null ? void 0 : _a.hasQuery)) {
      pendingQueryHighlightRef.current = null;
    }
  }, [open21]);
  useIsoLayoutEffect(() => {
    var _a;
    if (!open21 && inline && resolvedPopupRef.current) {
      pendingQueryHighlightRef.current = null;
      return;
    }
    const candidateItems = hasItems || hasFilteredItemsProp ? flatFilteredValues : valuesRef.current;
    const pendingHighlight = pendingQueryHighlightRef.current;
    if (pendingHighlight) {
      const listIsNavigable = open21 || inline || ((_a = store.state.positionerElement) == null ? void 0 : _a.hidden) === false;
      if (pendingHighlight.hasQuery) {
        const input = inputRef.current;
        if (!autoHighlightMode || String(inputValue).trim() === "" || inline && autoHighlightMode !== "always" && (!input || activeElement(input.ownerDocument) !== input)) {
          pendingQueryHighlightRef.current = null;
        } else if (listIsNavigable && // Individually rendered items register without re-running this effect, and their
        // registry has holes mid-reindex, so resolve their request immediately.
        (candidateItems[0] !== void 0 || !hasItems && !hasFilteredItemsProp)) {
          store.set("activeIndex", 0);
          pendingQueryHighlightRef.current = null;
        }
      } else if (String(inputValue).trim() === "") {
        pendingQueryHighlightRef.current = null;
        if (listIsNavigable) {
          const clearedBySelection = pendingHighlight.selection;
          if (autoHighlightMode === "always" && !clearedBySelection && store.state.selectionMode === "none") {
            store.set("activeIndex", 0);
          }
          queueMicrotask(() => {
            if (!store.state.open && (!store.state.inline || resolvedPopupRef.current) || inputRef.current && inputRef.current.value.trim() !== "") {
              return;
            }
            const currentSelectedValue = store.state.selectedValue;
            const isMultiple = store.state.selectionMode === "multiple";
            const hasSelection = isMultiple && Array.isArray(currentSelectedValue) ? currentSelectedValue.length > 0 : store.state.selectionMode !== "none" && currentSelectedValue != null;
            if (hasSelection) {
              const registry = hasItems || hasFilteredItemsProp ? flatFilteredValues : valuesRef.current;
              const toggledIndex = findItemIndex(registry, pendingHighlight.toggledValue, store.state.isItemEqualToValue);
              store.set("activeIndex", toggledIndex !== -1 ? toggledIndex : findSelectionIndex(registry, currentSelectedValue, store.state.isItemEqualToValue, isMultiple));
            } else if (clearedBySelection) {
              store.set("activeIndex", null);
            } else if (autoHighlightMode === "always") {
              store.set("activeIndex", 0);
            }
          });
        }
      }
    }
    if (!open21 && !inline) {
      return;
    }
    const storeActiveIndex = store.state.activeIndex;
    if (storeActiveIndex == null) {
      if (autoHighlightMode === "always" && candidateItems.length > 0) {
        store.set("activeIndex", 0);
        return;
      }
      emitHighlight(void 0, -1, reason_parts_exports.none);
      return;
    }
    if (storeActiveIndex >= candidateItems.length) {
      emitHighlight(void 0, -1, reason_parts_exports.none);
      store.set("activeIndex", null);
      return;
    }
    const itemValue = candidateItems[storeActiveIndex];
    const previouslyHighlightedItemValue = lastHighlightRef.current.value;
    const isSameItem = previouslyHighlightedItemValue !== NO_ACTIVE_VALUE && compareItemEquality(itemValue, previouslyHighlightedItemValue, store.state.isItemEqualToValue);
    if (lastHighlightRef.current.index !== storeActiveIndex || !isSameItem) {
      emitHighlight(itemValue, storeActiveIndex, reason_parts_exports.none);
    }
  }, [
    activeIndex,
    autoHighlightMode,
    emitHighlight,
    hasFilteredItemsProp,
    hasItems,
    flatFilteredValues,
    inline,
    open21,
    resolvedPopupRef,
    store,
    // Reruns the effect when the query changes without affecting the deps above, such as
    // clearing the input when no items are filtered out (individually rendered items).
    inputValue
  ]);
  useIsoLayoutEffect(() => {
    if (selectionMode === "none") {
      setFilled(String(inputValue) !== "");
      return;
    }
    setFilled(multiple2 ? Array.isArray(selectedValue) && selectedValue.length > 0 : selectedValue != null);
  }, [setFilled, selectionMode, inputValue, selectedValue, multiple2]);
  React3.useEffect(() => {
    if (hasItems && autoHighlightMode && flatFilteredValues.length === 0) {
      setIndices({
        activeIndex: null
      });
    }
  }, [hasItems, autoHighlightMode, flatFilteredValues.length, setIndices]);
  function handleQueryChanged() {
    if (open21 && query !== "" && query !== String(initialDefaultInputValue) && !inputMatchesSelectedValue) {
      setQueryChangedAfterOpen(true);
    }
  }
  function handleOpenChanged() {
    if (open21 && closeQuery !== null) {
      handleInterruptedReopen(false);
    }
  }
  let syncedSelectedLabel = false;
  function syncInputToSelectedLabel() {
    if (!syncedSelectedLabel && inputValue !== selectedLabelString) {
      syncedSelectedLabel = true;
      setInputValue(selectedLabelString, createChangeEventDetails(reason_parts_exports.none));
    }
  }
  function handleSelectedValueChanged() {
    if (selectionMode === "none") {
      return;
    }
    clearErrors(name);
    setDirty(isSelectedValueDirty(selectedValue, validityData.initialValue, isItemEqualToValue));
    validation.change(selectedValue);
    if (single && !hasInputValue && !inputInsidePopup) {
      syncInputToSelectedLabel();
    }
  }
  function syncInputAfterItemsOrLabelChange() {
    if (single && !hasInputValue && !inputInsidePopup && !queryChangedAfterOpen) {
      syncInputToSelectedLabel();
    }
  }
  function handleInputValueChanged() {
    if (selectionMode !== "none") {
      return;
    }
    clearErrors(name);
    setDirty(inputValue !== validityData.initialValue);
    validation.change(inputValue);
  }
  useValueChanged(query, handleQueryChanged);
  useValueChanged(open21, handleOpenChanged);
  useValueChanged(selectedValue, handleSelectedValueChanged);
  useValueChanged(selectedLabelString, syncInputAfterItemsOrLabelChange);
  useValueChanged(items, syncInputAfterItemsOrLabelChange);
  useValueChanged(inputValue, handleInputValueChanged);
  const floatingRootContext = useFloatingRootContext({
    open: inline ? true : open21,
    onOpenChange: setOpen,
    elements: {
      reference: inputInsidePopup ? triggerElement : inputElement,
      floating: positionerElement
    }
  });
  const ariaHasPopup = grid ? "grid" : "listbox";
  const expanded2 = open21 || inline;
  const ariaExpanded = expanded2 ? "true" : "false";
  const role = React3.useMemo(() => {
    const isPlainInput = (inputElement == null ? void 0 : inputElement.tagName) === "INPUT";
    const shouldTreatAsInput = inputElement == null || isPlainInput;
    const shouldApplyAria = shouldTreatAsInput || expanded2;
    const reference = shouldTreatAsInput ? {
      autoComplete: "off",
      spellCheck: "false",
      autoCorrect: "off",
      autoCapitalize: "none"
    } : {};
    if (shouldApplyAria) {
      reference.role = "combobox";
      reference["aria-expanded"] = ariaExpanded;
      reference["aria-haspopup"] = ariaHasPopup;
      reference["aria-controls"] = expanded2 ? listElement == null ? void 0 : listElement.id : void 0;
      reference["aria-autocomplete"] = readOnly ? "none" : autoComplete;
    }
    return {
      reference,
      floating: {
        role: "presentation"
      }
    };
  }, [inputElement, expanded2, ariaExpanded, ariaHasPopup, listElement == null ? void 0 : listElement.id, autoComplete, readOnly]);
  const click = useClick(floatingRootContext, {
    enabled: !disabled39 && openOnInputClick,
    event: "mousedown-only",
    toggle: false,
    // Apply a small delay for touch to let mobile viewport/keyboard positioning settle.
    // This avoids top-bottom flip flickers if the preferred position is "top" when first tapping.
    touchOpenDelay: inputInsidePopup ? 0 : 100,
    reason: reason_parts_exports.inputPress
  });
  const dismiss = useDismiss(floatingRootContext, {
    enabled: !disabled39 && !inline,
    outsidePressEvent: {
      mouse: "sloppy",
      // The visual viewport (affected by the mobile software keyboard) can be
      // somewhat small. The user may want to scroll the screen to see more of
      // the popup.
      touch: "intentional"
    },
    // Without a popup, let the Escape key bubble the event up to other popups' handlers.
    bubbles: inline ? true : void 0,
    outsidePress(event) {
      const target = getTarget(event);
      return !contains(triggerElement, target) && !contains(clearRef.current, target) && !contains(chipsContainerRef.current, target) && !contains(inputGroupElement, target);
    }
  });
  const listNavigation = useListNavigation(floatingRootContext, {
    enabled: !disabled39,
    id,
    listRef,
    activeIndex,
    selectedIndex,
    virtual: true,
    loopFocus,
    allowEscape: loopFocus && !autoHighlightMode,
    focusItemOnOpen: queryChangedAfterOpen || selectionMode === "none" && !autoHighlightMode ? false : "auto",
    focusItemOnHover: highlightItemOnHover,
    resetOnPointerLeave: !keepHighlight,
    orientation: grid ? "horizontal" : void 0,
    rtl: direction === "rtl",
    disabledIndices: EMPTY_ARRAY,
    grid: grid ? gridNavigation : void 0,
    onNavigate(nextActiveIndex, event) {
      if (!event && !open21 && !(inline && nextActiveIndex === null) || transitionStatus === "ending") {
        return;
      }
      setIndices({
        activeIndex: nextActiveIndex,
        type: getHighlightReason(event),
        event: event == null ? void 0 : event.nativeEvent
      });
    }
  });
  const inputProps = React3.useMemo(() => mergeProps(listNavigation.reference, {
    onKeyDown(event) {
      if (grid && store.state.activeIndex == null && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        event.preventBaseUIHandler();
      }
    }
  }, dismiss.reference, click.reference, role.reference), [listNavigation.reference, dismiss.reference, click.reference, role.reference, grid, store]);
  const popupProps = React3.useMemo(() => mergeProps(FOCUSABLE_POPUP_PROPS, dismiss.floating), [dismiss.floating]);
  const listProps = React3.useMemo(() => mergeProps(listNavigation.floating, role.floating), [listNavigation.floating, role.floating]);
  const itemRoot = React3.useMemo(() => {
    const listNavigationItemProps = listNavigation.item;
    return {
      // Combobox keeps focus on the input; item focus would incorrectly sync
      // list navigation state from DOM focus.
      props: listNavigationItemProps ? {
        ...listNavigationItemProps,
        onFocus: void 0
      } : EMPTY_OBJECT,
      id,
      selectionMode,
      disabled: disabled39,
      readOnly,
      isItemEqualToValue
    };
  }, [listNavigation.item, id, selectionMode, disabled39, readOnly, isItemEqualToValue]);
  store.useContextCallback("setOpen", setOpen);
  store.useContextCallback("setInputValue", setInputValue);
  store.useContextCallback("setSelectedValue", setSelectedValue);
  store.useContextCallback("setIndices", setIndices);
  store.useContextCallback("handleSelection", handleSelection);
  store.useContextCallback("forceMount", forceMount);
  store.useContextCallback("requestSubmit", requestSubmit);
  store.useContextCallback("onOpenChangeComplete", onOpenChangeCompleteProp);
  useOnFirstRender(() => {
    store.update({
      inline: inlineProp,
      popupProps,
      listProps,
      inputProps,
      triggerProps,
      itemRoot
    });
  });
  const syncedValues = {
    id,
    selectedValue,
    open: open21,
    mounted,
    transitionStatus,
    items: storeItems,
    inline: inlineProp,
    popupProps,
    listProps,
    inputProps,
    triggerProps,
    itemRoot,
    openMethod,
    selectionMode,
    name,
    form,
    disabled: disabled39,
    readOnly,
    required: required13,
    grid,
    virtualized,
    openOnInputClick,
    itemToStringLabel,
    modal: modal2,
    autoHighlight: autoHighlightMode,
    isItemEqualToValue,
    submitOnItemClick,
    hasInputValue
  };
  useIsoLayoutEffect(() => {
    store.update({
      ...syncedValues,
      inputOwnsFormValue: selectionMode === "none" && (inlineProp || !store.state.inputInsidePopup)
    });
  }, [store, ...Object.values(syncedValues)]);
  const hiddenInputRef = useMergedRefs(inputRefProp, validation.inputRef);
  const itemsContextValue = React3.useMemo(() => ({
    query,
    hasItems,
    filteredItems,
    flatFilteredValues
  }), [query, hasItems, filteredItems, flatFilteredValues]);
  const serializedValue = React3.useMemo(() => {
    if (Array.isArray(fieldRawValue)) {
      return "";
    }
    return stringifyAsValue(fieldRawValue, itemToStringValue);
  }, [fieldRawValue, itemToStringValue]);
  const hasMultipleSelection = multiple2 && Array.isArray(selectedValue) && selectedValue.length > 0;
  const hiddenInputName = multiple2 || selectionMode === "none" && inputOwnsFormValue ? void 0 : name;
  const hiddenInputs = React3.useMemo(() => {
    if (!multiple2 || !Array.isArray(selectedValue) || !name) {
      return null;
    }
    return selectedValue.map((value) => {
      const currentSerializedValue = stringifyAsValue(value, itemToStringValue);
      return (0, import_jsx_runtime.jsx)("input", {
        type: "hidden",
        form,
        name,
        value: currentSerializedValue,
        disabled: disabled39
      }, currentSerializedValue);
    });
  }, [multiple2, selectedValue, form, name, itemToStringValue, disabled39]);
  const children = (0, import_jsx_runtime.jsxs)(React3.Fragment, {
    children: [props.children, (0, import_jsx_runtime.jsx)("input", {
      ...validation.getValidationProps(disabled39, {
        // Move focus when the hidden input is focused.
        onFocus() {
          var _a;
          if (inputInsidePopup) {
            triggerElement == null ? void 0 : triggerElement.focus();
            return;
          }
          (_a = inputRef.current || triggerElement) == null ? void 0 : _a.focus();
        },
        // Handle browser autofill.
        onChange(event) {
          if (event.nativeEvent.defaultPrevented || disabled39 || readOnly) {
            return;
          }
          const nextValue = event.currentTarget.value;
          const nextValueLower = nextValue.toLowerCase();
          const details = createChangeEventDetails(reason_parts_exports.none, event.nativeEvent);
          const findSerializedMatchIndex = () => valuesRef.current.findIndex((candidate) => stringifyAsValue(candidate, itemToStringValue).toLowerCase() === nextValueLower || stringifyValueLabel(candidate).toLowerCase() === nextValueLower);
          function handleChange() {
            if (multiple2) {
              return;
            }
            if (selectionMode === "none") {
              setInputValue(nextValue, details);
              return;
            }
            let matchingIndex = findSerializedMatchIndex();
            if (matchingIndex === -1) {
              matchingIndex = valuesRef.current.findIndex((_, index6) => {
                const renderedLabel = labelsRef.current[index6];
                return renderedLabel != null && renderedLabel.toLowerCase() === nextValueLower;
              });
            }
            const matchingValue = matchingIndex === -1 ? void 0 : valuesRef.current[matchingIndex];
            if (matchingValue != null) {
              setSelectedValue == null ? void 0 : setSelectedValue(matchingValue, details);
            }
          }
          if (single) {
            forceMount();
            if (items && findSerializedMatchIndex() === -1) {
              store.set("forceMounted", true);
            }
          }
          queueMicrotask(handleChange);
        }
      }),
      id: id && hiddenInputName == null ? `${id}-hidden-input` : void 0,
      form,
      name: hiddenInputName,
      autoComplete: formAutoComplete,
      disabled: disabled39,
      required: required13 && !hasMultipleSelection,
      readOnly,
      value: serializedValue,
      ref: hiddenInputRef,
      style: hiddenInputName ? visuallyHiddenInput : visuallyHidden,
      tabIndex: -1,
      "aria-hidden": true,
      suppressHydrationWarning: true
    }), hiddenInputs]
  });
  return (0, import_jsx_runtime.jsx)(ComboboxRootContext.Provider, {
    value: store,
    children: (0, import_jsx_runtime.jsx)(ComboboxFloatingContext.Provider, {
      value: floatingRootContext,
      children: (0, import_jsx_runtime.jsx)(ComboboxHasItemsContext.Provider, {
        value: hasItems,
        children: (0, import_jsx_runtime.jsx)(ComboboxDerivedItemsContext.Provider, {
          value: itemsContextValue,
          children: (0, import_jsx_runtime.jsx)(ComboboxInputValueContext.Provider, {
            value: inputValue,
            children
          })
        })
      })
    })
  });
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/root/ComboboxRoot.mjs
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
function ComboboxRoot(props) {
  const {
    multiple: multiple2 = false,
    defaultValue,
    value,
    onValueChange,
    autoComplete,
    ...other
  } = props;
  return (0, import_jsx_runtime2.jsx)(AriaCombobox, {
    ...other,
    selectionMode: multiple2 ? "multiple" : "single",
    selectedValue: value,
    defaultSelectedValue: defaultValue,
    onSelectedValueChange: onValueChange,
    formAutoComplete: autoComplete
  });
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/label/ComboboxLabel.mjs
var React5 = __toESM(require_react(), 1);
var ComboboxLabel = React5.forwardRef(function ComboboxLabel2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const elementPropsWithoutId = elementProps;
  delete elementPropsWithoutId.id;
  const fieldRootContext = useFieldRootContext();
  const store = useComboboxRootContext();
  const inputInsidePopup = store.useState("inputInsidePopup");
  const triggerElement = store.useState("triggerElement");
  const inputElement = store.useState("inputElement");
  const rootId = store.useState("id");
  const defaultLabelId = getDefaultLabelId(rootId);
  const localControlId = (triggerElement == null ? void 0 : triggerElement.id) ?? (inputInsidePopup ? rootId : void 0);
  if (true) {
    React5.useEffect(() => {
      var _a, _b;
      if (!inputElement || inputInsidePopup) {
        return;
      }
      const ownerStackMessage = ((_b = (_a = SafeReact).captureOwnerStack) == null ? void 0 : _b.call(_a)) || "";
      const message = "<Combobox.Label> labels <Combobox.Trigger> only. When <Combobox.Input> is the form control, use a native <label> or <Field.Label> instead.";
      error(`${message}${ownerStackMessage}`);
    }, [inputElement, inputInsidePopup]);
  }
  const labelProps = useLabel({
    id: defaultLabelId,
    fallbackControlId: localControlId,
    setLabelId(nextLabelId) {
      const resolvedLabelId = typeof nextLabelId === "function" ? nextLabelId(store.state.labelId) : nextLabelId;
      store.set("labelId", resolvedLabelId);
    }
  });
  return useRenderElement("div", componentProps, {
    ref: forwardedRef,
    state: fieldRootContext.state,
    props: [labelProps, elementProps],
    stateAttributesMapping: fieldValidityMapping
  });
});
if (true) ComboboxLabel.displayName = "ComboboxLabel";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/value/ComboboxValue.mjs
var React6 = __toESM(require_react(), 1);
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
function ComboboxValue(props) {
  const {
    children: childrenProp,
    placeholder: placeholder3
  } = props;
  const store = useComboboxRootContext();
  const itemToStringLabel = store.useState("itemToStringLabel");
  const selectedValue = store.useState("selectedValue");
  const items = store.useState("items");
  const multiple2 = store.useState("selectionMode") === "multiple";
  const hasSelectedValue = store.useState("hasSelectedValue");
  const shouldCheckNullItemLabel = !hasSelectedValue && placeholder3 != null && childrenProp == null;
  const hasNullLabel = store.useState("hasNullItemLabel", shouldCheckNullItemLabel);
  let children = null;
  if (typeof childrenProp === "function") {
    children = childrenProp(selectedValue);
  } else if (childrenProp != null) {
    children = childrenProp;
  } else if (!hasSelectedValue && placeholder3 != null && !hasNullLabel) {
    children = placeholder3;
  } else if (multiple2 && Array.isArray(selectedValue)) {
    children = resolveMultipleLabels(selectedValue, items, itemToStringLabel);
  } else {
    children = resolveSelectedLabel(selectedValue, items, itemToStringLabel);
  }
  return (0, import_jsx_runtime3.jsx)(React6.Fragment, {
    children
  });
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/input/ComboboxInput.mjs
var React10 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/input/ComboboxInputDataAttributes.mjs
var ComboboxInputDataAttributes_exports = {};
__export(ComboboxInputDataAttributes_exports, {
  dirty: () => dirty,
  disabled: () => disabled,
  filled: () => filled,
  focused: () => focused,
  invalid: () => invalid,
  listEmpty: () => listEmpty,
  popupOpen: () => popupOpen,
  popupSide: () => popupSide,
  pressed: () => pressed,
  readonly: () => readonly,
  required: () => required,
  touched: () => touched,
  valid: () => valid
});
var popupOpen = CommonTriggerDataAttributes_exports.popupOpen;
var pressed = CommonTriggerDataAttributes_exports.pressed;
var disabled = "data-disabled";
var readonly = "data-readonly";
var popupSide = "data-popup-side";
var required = "data-required";
var valid = "data-valid";
var invalid = "data-invalid";
var touched = "data-touched";
var dirty = "data-dirty";
var filled = "data-filled";
var focused = "data-focused";
var listEmpty = "data-list-empty";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/utils/stateAttributesMapping.mjs
var triggerStateAttributesMapping = {
  ...pressableTriggerOpenStateMapping,
  ...fieldValidityMapping,
  popupSide: (side10) => side10 ? {
    [popupSide]: side10
  } : null,
  listEmpty: (empty3) => empty3 ? {
    [listEmpty]: ""
  } : null
};

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/chips/ComboboxChipsContext.mjs
var React7 = __toESM(require_react(), 1);
var ComboboxChipsContext = React7.createContext(void 0);
if (true) ComboboxChipsContext.displayName = "ComboboxChipsContext";
function useComboboxChipsContext() {
  return React7.useContext(ComboboxChipsContext);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/positioner/ComboboxPositionerContext.mjs
var React8 = __toESM(require_react(), 1);
var ComboboxPositionerContext = React8.createContext(void 0);
if (true) ComboboxPositionerContext.displayName = "ComboboxPositionerContext";
function useComboboxPositionerContext(optional) {
  const context = React8.useContext(ComboboxPositionerContext);
  if (context === void 0 && !optional) {
    throw new Error(true ? "Base UI: <Combobox.Popup> and <Combobox.Arrow> must be used within the <Combobox.Positioner> component" : formatErrorMessage_default(21));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/utils/ComboboxInternalDismissButton.mjs
var React9 = __toESM(require_react(), 1);
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
var ComboboxInternalDismissButton = React9.forwardRef(function ComboboxInternalDismissButton2(_, forwardedRef) {
  const store = useComboboxRootContext();
  const {
    buttonRef,
    getButtonProps
  } = useButton({
    native: false
  });
  const mergedRef = useMergedRefs(forwardedRef, buttonRef);
  function handleDismiss(event) {
    store.context.setOpen(false, createChangeEventDetails(reason_parts_exports.closePress, event.nativeEvent, event.currentTarget));
  }
  const dismissProps = getButtonProps({
    onClick: handleDismiss
  });
  return (0, import_jsx_runtime4.jsx)("span", {
    ref: mergedRef,
    ...dismissProps,
    "aria-label": "Dismiss",
    tabIndex: void 0,
    style: visuallyHiddenInput
  });
});
if (true) ComboboxInternalDismissButton.displayName = "ComboboxInternalDismissButton";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/utils/parts.mjs
function usePopupSide(store) {
  const mounted = store.useState("mounted");
  const popupSide6 = store.useState("popupSide");
  const positionerElement = store.useState("positionerElement");
  return mounted && positionerElement ? popupSide6 : null;
}
function useListEmpty() {
  return useComboboxDerivedItemsContext().filteredItems.length === 0;
}
function getChipNavigationKeys(direction) {
  return direction === "rtl" ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"];
}
function getIndexAfterChipRemoval(index6, chipCount) {
  const nextIndex = index6 >= chipCount - 1 ? chipCount - 2 : index6;
  return nextIndex >= 0 ? nextIndex : void 0;
}
function clickHighlightedItem(store, activeIndex, nativeEvent) {
  const listItem = store.context.listRef.current[activeIndex];
  if (listItem) {
    store.context.selectionEventRef.current = nativeEvent;
    listItem.click();
    store.context.selectionEventRef.current = null;
  }
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/input/ComboboxInput.mjs
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
var ComboboxInput = React10.forwardRef(function ComboboxInput2(componentProps, forwardedRef) {
  const {
    render,
    className,
    disabled: disabledProp = false,
    id: idProp,
    style,
    ...elementProps
  } = componentProps;
  const {
    state: fieldState,
    disabled: fieldDisabled,
    setTouched,
    validationMode,
    validation
  } = useFieldRootContext();
  const {
    labelId: fieldLabelId
  } = useLabelableContext();
  const comboboxChipsContext = useComboboxChipsContext();
  const positioning = useComboboxPositionerContext(true);
  const hasPositionerParent = Boolean(positioning);
  const store = useComboboxRootContext();
  const inputValue = useComboboxInputValueContext();
  const direction = useDirection();
  const required13 = store.useState("required");
  const comboboxDisabled = store.useState("disabled");
  const readOnly = store.useState("readOnly");
  const name = store.useState("name");
  const form = store.useState("form");
  const selectionMode = store.useState("selectionMode");
  const autoHighlightMode = store.useState("autoHighlight");
  const inputProps = store.useState("inputProps");
  const triggerProps = store.useState("triggerProps");
  const open21 = store.useState("open");
  const mounted = store.useState("mounted");
  const selectedValue = store.useState("selectedValue");
  const rootId = store.useState("id");
  const inline = store.useState("inline");
  const modal2 = store.useState("modal");
  const autoHighlightEnabled = Boolean(autoHighlightMode);
  const popupSide6 = usePopupSide(store);
  const disabled39 = fieldDisabled || comboboxDisabled || disabledProp;
  const listEmpty6 = useListEmpty();
  const setFocused = useSetFieldFocused(disabled39, store.context.inputRef);
  const isInsidePopup = hasPositionerParent || inline;
  const focusManagerModal = !isInsidePopup || modal2;
  const id = useBaseUiId(idProp ?? (!isInsidePopup ? rootId : void 0));
  const fieldStateForInput = hasPositionerParent ? DEFAULT_FIELD_STATE_ATTRIBUTES : fieldState;
  const [composingValue, setComposingValue] = React10.useState(null);
  const isComposingRef = React10.useRef(false);
  const lastActiveIndexRef = React10.useRef(null);
  useIsoLayoutEffect(() => {
    if (!open21) {
      lastActiveIndexRef.current = null;
    }
  }, [open21]);
  const inputOwnsFormValue = selectionMode === "none" && !hasPositionerParent;
  const setInputElement = useStableCallback((element2) => {
    const nextIsInsidePopup = hasPositionerParent || store.state.inline;
    if (nextIsInsidePopup && !store.state.hasInputValue) {
      store.context.setInputValue("", createChangeEventDetails(reason_parts_exports.none));
    }
    store.update({
      inputElement: element2,
      inputInsidePopup: nextIsInsidePopup,
      inputOwnsFormValue
    });
  });
  const validationProps = hasPositionerParent ? elementProps : validation.getValidationProps(disabled39, elementProps);
  function clearHighlight(event) {
    store.context.setIndices({
      activeIndex: null,
      selectedIndex: null,
      type: getHighlightReason(event),
      event
    });
  }
  const state = {
    ...fieldStateForInput,
    open: open21,
    disabled: disabled39,
    readOnly,
    popupSide: popupSide6,
    listEmpty: listEmpty6
  };
  function handleKeyDown(event) {
    if (!comboboxChipsContext) {
      return void 0;
    }
    let nextIndex;
    const renderedChipsCount = comboboxChipsContext.chipsRef.current.length;
    const [previousChipKey] = getChipNavigationKeys(direction);
    if (event.key === previousChipKey && (event.currentTarget.selectionStart ?? 0) === 0 && selectedValue.length > 0) {
      event.preventDefault();
      nextIndex = renderedChipsCount > 0 ? renderedChipsCount - 1 : void 0;
    }
    return nextIndex;
  }
  const element = useRenderElement("input", componentProps, {
    state,
    ref: [forwardedRef, store.context.inputRef, setInputElement],
    props: [inputProps, triggerProps, {
      value: composingValue ?? inputValue,
      "aria-readonly": readOnly || void 0,
      "aria-required": required13 || void 0,
      "aria-labelledby": fieldLabelId,
      disabled: disabled39,
      readOnly,
      required: selectionMode === "none" ? required13 : void 0,
      form,
      ...inputOwnsFormValue && name && {
        name
      },
      id,
      onFocus() {
        setFocused(true);
        if (!inline) {
          return;
        }
        const nextActiveIndex = lastActiveIndexRef.current;
        lastActiveIndexRef.current = null;
        if (nextActiveIndex == null || // `valuesRef` can be sparse, so guard against restoring a removed slot.
        !Object.hasOwn(store.context.valuesRef.current, nextActiveIndex)) {
          return;
        }
        store.context.setIndices({
          activeIndex: nextActiveIndex
        });
      },
      onBlur() {
        setTouched(true);
        setFocused(false);
        const activeIndex = store.state.activeIndex;
        if (inline && activeIndex !== null && autoHighlightMode !== "always") {
          lastActiveIndexRef.current = activeIndex;
          store.context.setIndices({
            activeIndex: null
          });
        }
        if (validationMode === "onBlur") {
          const valueToValidate = selectionMode === "none" ? inputValue : selectedValue;
          validation.commit(valueToValidate);
        }
      },
      onCompositionStart(event) {
        if (parts_exports.os.android) {
          return;
        }
        isComposingRef.current = true;
        setComposingValue(event.currentTarget.value);
      },
      onCompositionEnd(event) {
        isComposingRef.current = false;
        const next = event.currentTarget.value;
        setComposingValue(null);
        store.context.setInputValue(next, createChangeEventDetails(reason_parts_exports.inputChange, event.nativeEvent));
      },
      onChange(event) {
        const nativeEvent = event.nativeEvent;
        const inputType = nativeEvent.inputType;
        const autofillLikeInput = !inputType || inputType === "insertReplacementText";
        const shouldOpenOnInput = isComposingRef.current || !autofillLikeInput;
        function maybeOpenOnInput(trimmed) {
          if (readOnly || disabled39 || !trimmed || !shouldOpenOnInput) {
            return;
          }
          store.context.setOpen(true, createChangeEventDetails(reason_parts_exports.inputChange, nativeEvent));
          if (!autoHighlightEnabled) {
            clearHighlight(nativeEvent);
          }
        }
        if (isComposingRef.current) {
          const nextVal = event.currentTarget.value;
          setComposingValue(nextVal);
          if (nextVal === "" && !store.state.openOnInputClick && !store.state.inputInsidePopup) {
            store.context.setOpen(false, createChangeEventDetails(reason_parts_exports.inputClear, nativeEvent));
          }
          const trimmed = nextVal.trim();
          const shouldMaintainHighlight = autoHighlightEnabled && trimmed !== "";
          maybeOpenOnInput(trimmed);
          if (open21 && store.state.activeIndex !== null && !shouldMaintainHighlight) {
            clearHighlight(nativeEvent);
          }
          return;
        }
        const inputChangeDetails = createChangeEventDetails(reason_parts_exports.inputChange, nativeEvent);
        store.context.setInputValue(event.currentTarget.value, inputChangeDetails);
        if (inputChangeDetails.isCanceled) {
          return;
        }
        const empty3 = event.currentTarget.value === "";
        const clearDetails = createChangeEventDetails(reason_parts_exports.inputClear, nativeEvent);
        if (empty3 && !store.state.inputInsidePopup) {
          if (selectionMode === "single") {
            store.context.setSelectedValue(null, clearDetails);
          }
          if (!store.state.openOnInputClick) {
            store.context.setOpen(false, clearDetails);
          }
        }
        maybeOpenOnInput(event.currentTarget.value.trim());
        if (open21 && store.state.activeIndex !== null && !autoHighlightEnabled) {
          clearHighlight(nativeEvent);
        }
      },
      onKeyDown(event) {
        var _a;
        if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) {
          return;
        }
        if (disabled39 || readOnly) {
          if (readOnly && event.key === "Enter" && open21 && store.state.activeIndex !== null) {
            stopEvent(event);
          }
          return;
        }
        const input = event.currentTarget;
        const scrollAmount = input.scrollWidth - input.clientWidth;
        const isRTL = direction === "rtl";
        if (event.key === "Home") {
          stopEvent(event);
          const cursor = parts_exports.engine.gecko && isRTL ? input.value.length : 0;
          input.setSelectionRange(cursor, cursor);
          input.scrollLeft = 0;
          return;
        }
        if (event.key === "End") {
          stopEvent(event);
          const cursor = parts_exports.engine.gecko && isRTL ? 0 : input.value.length;
          input.setSelectionRange(cursor, cursor);
          input.scrollLeft = isRTL ? -scrollAmount : scrollAmount;
          return;
        }
        if (!mounted && event.key === "Escape") {
          const isClear = selectionMode === "multiple" && Array.isArray(selectedValue) ? selectedValue.length === 0 : selectedValue === null;
          const details = createChangeEventDetails(reason_parts_exports.escapeKey, event.nativeEvent);
          const value = selectionMode === "multiple" ? [] : null;
          store.context.setInputValue("", details);
          store.context.setSelectedValue(value, details);
          if (!isClear && !store.state.inline && !details.isPropagationAllowed) {
            event.stopPropagation();
          }
          return;
        }
        if (comboboxChipsContext && event.key === "Backspace" && input.value === "" && Array.isArray(selectedValue) && selectedValue.length > 0) {
          const renderedChipsCount = comboboxChipsContext.chipsRef.current.length;
          const removalIndex = renderedChipsCount > 0 ? renderedChipsCount - 1 : selectedValue.length - 1;
          const newValue = selectedValue.filter((_, index6) => index6 !== removalIndex);
          clearHighlight(event.nativeEvent);
          store.context.setSelectedValue(newValue, createChangeEventDetails(reason_parts_exports.none, event.nativeEvent));
          return;
        }
        const nextIndex = handleKeyDown(event);
        if (nextIndex !== void 0) {
          (_a = comboboxChipsContext == null ? void 0 : comboboxChipsContext.chipsRef.current[nextIndex]) == null ? void 0 : _a.focus();
        }
        if (event.which === 229) {
          return;
        }
        if (event.key === "Enter" && open21) {
          const activeIndex = store.state.activeIndex;
          const nativeEvent = event.nativeEvent;
          if (activeIndex === null) {
            if (inline) {
              return;
            }
            store.context.setOpen(false, createChangeEventDetails(reason_parts_exports.none, nativeEvent));
            return;
          }
          stopEvent(event);
          clickHighlightedItem(store, activeIndex, nativeEvent);
        }
      }
    }, validationProps],
    stateAttributesMapping: triggerStateAttributesMapping
  });
  const renderedInput = hasPositionerParent ? (0, import_jsx_runtime5.jsx)(FieldRootContext.Provider, {
    value: DEFAULT_FIELD_ROOT_CONTEXT,
    children: element
  }) : element;
  return (0, import_jsx_runtime5.jsxs)(React10.Fragment, {
    children: [open21 && focusManagerModal && (0, import_jsx_runtime5.jsx)(ComboboxInternalDismissButton, {
      ref: store.context.startDismissRef
    }), renderedInput]
  });
});
if (true) ComboboxInput.displayName = "ComboboxInput";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/input-group/ComboboxInputGroup.mjs
var React11 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/utils/handleInputPress.mjs
function handleInputPress(event, store, disabled39, shouldIgnoreTarget) {
  var _a;
  if (event.baseUIHandlerPrevented) {
    return;
  }
  const target = getTarget(event.nativeEvent);
  const targetElement = isElement(target) ? target : null;
  if (targetElement !== event.currentTarget && ((shouldIgnoreTarget == null ? void 0 : shouldIgnoreTarget(targetElement)) || isInteractiveElement(targetElement))) {
    return;
  }
  event.preventDefault();
  if (disabled39) {
    return;
  }
  (_a = store.context.inputRef.current) == null ? void 0 : _a.focus();
  if (store.state.openOnInputClick) {
    store.context.setOpen(true, createChangeEventDetails(reason_parts_exports.inputPress, event.nativeEvent));
  }
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/input-group/ComboboxInputGroup.mjs
var ComboboxInputGroup = React11.forwardRef(function ComboboxInputGroup2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    state: fieldState
  } = useFieldRootContext();
  const store = useComboboxRootContext();
  const open21 = store.useState("open");
  const comboboxDisabled = store.useState("disabled");
  const readOnly = store.useState("readOnly");
  const hasSelectedValue = store.useState("hasSelectedValue");
  const selectionMode = store.useState("selectionMode");
  const popupSide6 = usePopupSide(store);
  const disabled39 = comboboxDisabled;
  const listEmpty6 = useListEmpty();
  const placeholder3 = selectionMode === "none" ? false : !hasSelectedValue;
  const state = {
    ...fieldState,
    open: open21,
    disabled: disabled39,
    readOnly,
    popupSide: popupSide6,
    listEmpty: listEmpty6,
    placeholder: placeholder3
  };
  const setInputGroupElement = useStableCallback((element) => {
    store.set("inputGroupElement", element);
  });
  return useRenderElement("div", componentProps, {
    ref: [forwardedRef, setInputGroupElement],
    props: [{
      role: "group",
      onMouseDown(event) {
        handleInputPress(event, store, disabled39, (target) => {
          return contains(store.context.chipsContainerRef.current, target);
        });
      }
    }, elementProps],
    state,
    stateAttributesMapping: triggerStateAttributesMapping
  });
});
if (true) ComboboxInputGroup.displayName = "ComboboxInputGroup";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/trigger/ComboboxTrigger.mjs
var React12 = __toESM(require_react(), 1);
var ComboboxTrigger = React12.forwardRef(function ComboboxTrigger2(componentProps, forwardedRef) {
  const {
    render,
    className,
    nativeButton = true,
    disabled: disabledProp = false,
    id: idProp,
    style,
    ...elementProps
  } = componentProps;
  const {
    state: fieldState,
    disabled: fieldDisabled,
    setTouched,
    validationMode,
    validation
  } = useFieldRootContext();
  const {
    labelId: fieldLabelId
  } = useLabelableContext();
  const store = useComboboxRootContext();
  const selectionMode = store.useState("selectionMode");
  const comboboxDisabled = store.useState("disabled");
  const readOnly = store.useState("readOnly");
  const required13 = store.useState("required");
  const positionerElement = store.useState("positionerElement");
  const listElement = store.useState("listElement");
  const storedPopupId = store.useState("popupId");
  const triggerProps = store.useState("triggerProps");
  const inputInsidePopup = store.useState("inputInsidePopup");
  const rootId = store.useState("id");
  const comboboxLabelId = store.useState("labelId");
  const open21 = store.useState("open");
  const selectedValue = store.useState("selectedValue");
  const activeIndex = store.useState("activeIndex");
  const selectedIndex = store.useState("selectedIndex");
  const hasSelectedValue = store.useState("hasSelectedValue");
  const floatingRootContext = useComboboxFloatingContext();
  const inputValue = useComboboxInputValueContext();
  const focusTimeout = useTimeout();
  const disabled39 = fieldDisabled || comboboxDisabled || disabledProp;
  const listEmpty6 = useListEmpty();
  const popupSide6 = usePopupSide(store);
  const triggerRef = React12.useRef(null);
  const setFocused = useSetFieldFocused(disabled39, triggerRef);
  useLabelableId({
    id: inputInsidePopup ? idProp : void 0
  });
  const id = inputInsidePopup ? idProp ?? rootId : idProp;
  const ariaLabelledBy = resolveAriaLabelledBy(fieldLabelId, comboboxLabelId);
  let ariaControls;
  if (open21 && inputInsidePopup) {
    ariaControls = storedPopupId ?? getComboboxPopupId(rootId);
  } else if (open21) {
    ariaControls = listElement == null ? void 0 : listElement.id;
  }
  const currentPointerTypeRef = React12.useRef("");
  function trackPointerType(event) {
    currentPointerTypeRef.current = event.pointerType;
  }
  const {
    reference: triggerTypeaheadProps
  } = useTypeahead(floatingRootContext, {
    // Typeahead on a closed trigger commits a value rather than moving a highlight, so it stays
    // gated on `readOnly`.
    enabled: !open21 && !readOnly && !comboboxDisabled && selectionMode === "single",
    listRef: store.context.labelsRef,
    activeIndex,
    selectedIndex,
    onMatch(index6) {
      const nextSelectedValue = store.context.valuesRef.current[index6];
      if (nextSelectedValue !== void 0) {
        store.context.setSelectedValue(nextSelectedValue, createChangeEventDetails(reason_parts_exports.none));
      }
    }
  });
  const {
    reference: triggerClickProps
  } = useClick(floatingRootContext, {
    enabled: !comboboxDisabled,
    event: "mousedown"
  });
  const {
    buttonRef,
    getButtonProps
  } = useButton({
    native: nativeButton,
    disabled: disabled39
  });
  const state = {
    ...fieldState,
    readOnly,
    open: open21,
    disabled: disabled39,
    popupSide: popupSide6,
    listEmpty: listEmpty6,
    placeholder: selectionMode === "none" ? false : !hasSelectedValue
  };
  const setTriggerElement = useStableCallback((element2) => {
    store.set("triggerElement", element2);
  });
  const element = useRenderElement("button", componentProps, {
    ref: [forwardedRef, buttonRef, triggerRef, setTriggerElement],
    state,
    props: [triggerProps, triggerClickProps, triggerTypeaheadProps, {
      id,
      tabIndex: inputInsidePopup ? 0 : -1,
      role: inputInsidePopup ? "combobox" : void 0,
      "aria-expanded": open21,
      "aria-haspopup": inputInsidePopup ? "dialog" : "listbox",
      "aria-controls": ariaControls,
      "aria-required": inputInsidePopup ? required13 || void 0 : void 0,
      // Only valid alongside the `combobox` role; without it the trigger is a plain button, and
      // the `Combobox.Input` outside the popup already carries `aria-readonly`.
      "aria-readonly": inputInsidePopup ? readOnly || void 0 : void 0,
      "aria-labelledby": ariaLabelledBy,
      onPointerDown: trackPointerType,
      onPointerEnter: trackPointerType,
      onFocus() {
        setFocused(true);
        if (disabled39) {
          return;
        }
        focusTimeout.start(0, store.context.forceMount);
      },
      onBlur(event) {
        if (contains(positionerElement, event.relatedTarget)) {
          return;
        }
        setTouched(true);
        setFocused(false);
        if (validationMode === "onBlur") {
          const valueToValidate = selectionMode === "none" ? inputValue : selectedValue;
          validation.commit(valueToValidate);
        }
      },
      onMouseDown(event) {
        var _a;
        if (disabled39) {
          return;
        }
        if (!inputInsidePopup) {
          floatingRootContext.set("domReferenceElement", event.currentTarget);
        }
        store.context.forceMount();
        if (currentPointerTypeRef.current !== "touch") {
          (_a = store.context.inputRef.current) == null ? void 0 : _a.focus();
          if (!inputInsidePopup) {
            event.preventDefault();
          }
        }
        if (open21) {
          return;
        }
        const doc = ownerDocument(event.currentTarget);
        function handleMouseUp(mouseEvent) {
          const currentTriggerElement = store.state.triggerElement;
          if (!currentTriggerElement) {
            return;
          }
          const mouseUpTarget = getTarget(mouseEvent);
          const positioner = store.state.positionerElement;
          const list = store.state.listElement;
          if (contains(currentTriggerElement, mouseUpTarget) || contains(positioner, mouseUpTarget) || contains(list, mouseUpTarget)) {
            return;
          }
          if (isMouseWithinBounds(mouseEvent, currentTriggerElement)) {
            return;
          }
          store.context.setOpen(false, createChangeEventDetails(reason_parts_exports.cancelOpen, mouseEvent));
        }
        if (inputInsidePopup) {
          doc.addEventListener("mouseup", handleMouseUp, {
            once: true
          });
        }
      },
      onKeyDown(event) {
        var _a;
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          stopEvent(event);
          store.context.setOpen(true, createChangeEventDetails(reason_parts_exports.listNavigation, event.nativeEvent));
          (_a = store.context.inputRef.current) == null ? void 0 : _a.focus();
        }
      }
    }, validation.getValidationProps(disabled39, elementProps), getButtonProps],
    stateAttributesMapping: triggerStateAttributesMapping
  });
  return element;
});
if (true) ComboboxTrigger.displayName = "ComboboxTrigger";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/list/ComboboxList.mjs
var React15 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/collection/ComboboxCollection.mjs
var React14 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/collection/GroupCollectionContext.mjs
var React13 = __toESM(require_react(), 1);
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
var GroupCollectionContext = React13.createContext(null);
if (true) GroupCollectionContext.displayName = "GroupCollectionContext";
function useGroupCollectionContext() {
  return React13.useContext(GroupCollectionContext);
}
function GroupCollectionProvider(props) {
  const {
    children,
    items
  } = props;
  const contextValue = React13.useMemo(() => ({
    items
  }), [items]);
  return (0, import_jsx_runtime6.jsx)(GroupCollectionContext.Provider, {
    value: contextValue,
    children
  });
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/collection/ComboboxCollection.mjs
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
function ComboboxCollection(props) {
  const {
    children
  } = props;
  const {
    filteredItems
  } = useComboboxDerivedItemsContext();
  const groupContext = useGroupCollectionContext();
  const itemsToRender = groupContext ? groupContext.items : filteredItems;
  return (0, import_jsx_runtime7.jsx)(React14.Fragment, {
    children: itemsToRender.map(children)
  });
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/list/ComboboxList.mjs
var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
var ComboboxList = React15.forwardRef(function ComboboxList2(componentProps, forwardedRef) {
  var _ComboboxCollection;
  const {
    render,
    className,
    style,
    children,
    ...elementProps
  } = componentProps;
  const store = useComboboxRootContext();
  const floatingRootContext = useComboboxFloatingContext();
  const hasPositionerContext = Boolean(useComboboxPositionerContext(true));
  const {
    filteredItems,
    hasItems
  } = useComboboxDerivedItemsContext();
  const selectionMode = store.useState("selectionMode");
  const grid = store.useState("grid");
  const readOnly = store.useState("readOnly");
  const listProps = store.useState("listProps");
  const virtualized = store.useState("virtualized");
  const forceMounted = store.useState("forceMounted");
  const multiple2 = selectionMode === "multiple";
  const empty3 = filteredItems.length === 0;
  const setPositionerElement = useStableCallback((element2) => {
    store.set("positionerElement", element2);
  });
  const setListElement = useStableCallback((element2) => {
    store.set("listElement", element2);
  });
  const resolvedChildren = React15.useMemo(() => {
    if (typeof children === "function") {
      return _ComboboxCollection || (_ComboboxCollection = (0, import_jsx_runtime8.jsx)(ComboboxCollection, {
        children
      }));
    }
    return children;
  }, [children]);
  const state = {
    empty: empty3
  };
  const floatingId = floatingRootContext.useState("floatingId");
  const element = useRenderElement("div", componentProps, {
    state,
    ref: [forwardedRef, setListElement, hasPositionerContext ? null : setPositionerElement],
    props: [listProps, {
      children: resolvedChildren,
      tabIndex: -1,
      id: floatingId,
      role: grid ? "grid" : "listbox",
      "aria-multiselectable": multiple2 ? "true" : void 0,
      // On a grid the attribute describes cell editability, not selection, so it's left to the
      // combobox element in that mode.
      "aria-readonly": !grid && readOnly ? true : void 0,
      onKeyDown(event) {
        if (store.state.disabled || store.state.readOnly) {
          return;
        }
        if (event.key === "Enter") {
          const activeIndex = store.state.activeIndex;
          if (activeIndex == null) {
            return;
          }
          stopEvent(event);
          clickHighlightedItem(store, activeIndex, event.nativeEvent);
        }
      }
    }, elementProps]
  });
  if (virtualized) {
    return element;
  }
  const labelsRef = hasItems && !forceMounted ? void 0 : store.context.labelsRef;
  return (0, import_jsx_runtime8.jsx)(CompositeList, {
    elementsRef: store.context.listRef,
    labelsRef,
    children: element
  });
});
if (true) ComboboxList.displayName = "ComboboxList";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/status/ComboboxStatus.mjs
var React16 = __toESM(require_react(), 1);
var ComboboxStatus = React16.forwardRef(function ComboboxStatus2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    children: childrenProp,
    ...elementProps
  } = componentProps;
  const statusRef = useInitialLiveRegionTextMutation();
  return useRenderElement("div", componentProps, {
    ref: [forwardedRef, statusRef],
    props: [{
      children: childrenProp,
      role: "status",
      "aria-live": "polite",
      "aria-atomic": true
    }, elementProps]
  });
});
if (true) ComboboxStatus.displayName = "ComboboxStatus";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/portal/ComboboxPortal.mjs
var React18 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/portal/ComboboxPortalContext.mjs
var React17 = __toESM(require_react(), 1);
var ComboboxPortalContext = React17.createContext(void 0);
if (true) ComboboxPortalContext.displayName = "ComboboxPortalContext";
function useComboboxPortalContext() {
  const context = React17.useContext(ComboboxPortalContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: <Combobox.Portal> is missing." : formatErrorMessage_default(20));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/portal/ComboboxPortal.mjs
var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);
var ComboboxPortal = React18.forwardRef(function ComboboxPortal2(props, forwardedRef) {
  const {
    keepMounted = false,
    ...portalProps
  } = props;
  const store = useComboboxRootContext();
  const mounted = store.useState("mounted");
  const forceMounted = store.useState("forceMounted");
  const shouldRender = mounted || keepMounted || forceMounted;
  if (!shouldRender) {
    return null;
  }
  return (0, import_jsx_runtime9.jsx)(ComboboxPortalContext.Provider, {
    value: keepMounted,
    children: (0, import_jsx_runtime9.jsx)(FloatingPortal, {
      ref: forwardedRef,
      ...portalProps
    })
  });
});
if (true) ComboboxPortal.displayName = "ComboboxPortal";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/backdrop/ComboboxBackdrop.mjs
var React19 = __toESM(require_react(), 1);
var stateAttributesMapping = {
  ...popupStateMapping,
  ...transitionStatusMapping
};
var ComboboxBackdrop = React19.forwardRef(function ComboboxBackdrop2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const store = useComboboxRootContext();
  const open21 = store.useState("open");
  const mounted = store.useState("mounted");
  const transitionStatus = store.useState("transitionStatus");
  const state = {
    open: open21,
    transitionStatus
  };
  return useRenderElement("div", componentProps, {
    state,
    ref: forwardedRef,
    stateAttributesMapping,
    props: [{
      role: "presentation",
      hidden: !mounted,
      style: {
        userSelect: "none",
        WebkitUserSelect: "none"
      }
    }, elementProps]
  });
});
if (true) ComboboxBackdrop.displayName = "ComboboxBackdrop";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/positioner/ComboboxPositioner.mjs
var React20 = __toESM(require_react(), 1);
var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1);
var ComboboxPositioner = React20.forwardRef(function ComboboxPositioner2(componentProps, forwardedRef) {
  const {
    render,
    className,
    anchor,
    // `useAnchorPositioning` applies the same defaults to the undefined values; the names
    // remain destructured to exclude the props from `elementProps`.
    positionMethod,
    side: side10,
    align: align10,
    sideOffset,
    alignOffset,
    collisionBoundary = "clipping-ancestors",
    collisionPadding,
    arrowPadding,
    sticky,
    disableAnchorTracking = false,
    collisionAvoidance = DROPDOWN_COLLISION_AVOIDANCE,
    style: styleProp,
    ...elementProps
  } = componentProps;
  const store = useComboboxRootContext();
  const floatingRootContext = useComboboxFloatingContext();
  const keepMounted = useComboboxPortalContext();
  const modal2 = store.useState("modal");
  const open21 = store.useState("open");
  const mounted = store.useState("mounted");
  const openMethod = store.useState("openMethod");
  const positionerElement = store.useState("positionerElement");
  const triggerElement = store.useState("triggerElement");
  const inputElement = store.useState("inputElement");
  const inputGroupElement = store.useState("inputGroupElement");
  const inputInsidePopup = store.useState("inputInsidePopup");
  const transitionStatus = store.useState("transitionStatus");
  const empty3 = useListEmpty();
  const resolvedAnchor = anchor ?? (inputInsidePopup ? triggerElement : inputGroupElement ?? inputElement);
  const positioning = useAnchorPositioning({
    anchor: resolvedAnchor,
    floatingRootContext,
    positionMethod,
    mounted,
    side: side10,
    sideOffset,
    align: align10,
    alignOffset,
    arrowPadding,
    collisionBoundary,
    collisionPadding,
    sticky,
    disableAnchorTracking,
    keepMounted,
    collisionAvoidance,
    lazyFlip: true
  });
  useAnchoredPopupScrollLock(open21 && modal2, openMethod === "touch", positionerElement, triggerElement);
  const state = {
    open: open21,
    side: positioning.side,
    align: positioning.align,
    anchorHidden: positioning.anchorHidden,
    empty: empty3
  };
  useIsoLayoutEffect(() => {
    store.set("popupSide", positioning.side);
  }, [store, positioning.side]);
  const setPositionerElement = useStableCallback((element2) => {
    store.set("positionerElement", element2);
  });
  const element = usePositioner(componentProps, state, {
    styles: positioning.positionerStyles,
    transitionStatus,
    props: elementProps,
    refs: [forwardedRef, setPositionerElement],
    hidden: !mounted,
    inert: !open21
  });
  return (0, import_jsx_runtime10.jsxs)(ComboboxPositionerContext.Provider, {
    value: positioning,
    children: [mounted && modal2 && (0, import_jsx_runtime10.jsx)(InternalBackdrop, {
      inert: inertValue(!open21),
      cutout: inputGroupElement ?? inputElement ?? triggerElement
    }), element]
  });
});
if (true) ComboboxPositioner.displayName = "ComboboxPositioner";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/popup/ComboboxPopup.mjs
var React21 = __toESM(require_react(), 1);
var import_jsx_runtime11 = __toESM(require_jsx_runtime(), 1);
var stateAttributesMapping2 = {
  ...popupStateMapping,
  ...transitionStatusMapping
};
var ComboboxPopup = React21.forwardRef(function ComboboxPopup2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    initialFocus,
    finalFocus,
    ...elementProps
  } = componentProps;
  const store = useComboboxRootContext();
  const positioning = useComboboxPositionerContext();
  const floatingRootContext = useComboboxFloatingContext();
  const mounted = store.useState("mounted");
  const open21 = store.useState("open");
  const openMethod = store.useState("openMethod");
  const popupProps = store.useState("popupProps");
  const transitionStatus = store.useState("transitionStatus");
  const inputInsidePopup = store.useState("inputInsidePopup");
  const inputElement = store.useState("inputElement");
  const modal2 = store.useState("modal");
  const rootId = store.useState("id");
  const empty3 = useListEmpty();
  const popupId = elementProps.id ?? (inputInsidePopup ? getComboboxPopupId(rootId) : void 0);
  useIsoLayoutEffect(() => {
    var _a;
    store.set("popupId", ((_a = store.context.popupRef.current) == null ? void 0 : _a.id) || popupId);
    return () => {
      store.set("popupId", void 0);
    };
  }, [store, popupId]);
  useOpenChangeComplete({
    open: open21,
    ref: store.context.popupRef,
    onComplete() {
      if (open21) {
        store.context.onOpenChangeComplete(true);
      }
    }
  });
  const state = {
    open: open21,
    side: positioning.side,
    align: positioning.align,
    anchorHidden: positioning.anchorHidden,
    transitionStatus,
    empty: empty3
  };
  const element = useRenderElement("div", componentProps, {
    state,
    ref: [forwardedRef, store.context.popupRef],
    props: [popupProps, {
      id: popupId,
      role: inputInsidePopup ? "dialog" : "presentation",
      onFocus(event) {
        var _a;
        const target = getTarget(event.nativeEvent);
        if (openMethod !== "touch" && (contains(store.state.listElement, target) || target === event.currentTarget)) {
          (_a = store.context.inputRef.current) == null ? void 0 : _a.focus();
        }
      }
    }, getDisabledMountTransitionStyles(transitionStatus), elementProps],
    stateAttributesMapping: stateAttributesMapping2
  });
  const computedDefaultInitialFocus = inputInsidePopup ? (interactionType) => interactionType === "touch" ? store.context.popupRef.current : inputElement : false;
  const resolvedInitialFocus = initialFocus === void 0 ? computedDefaultInitialFocus : initialFocus;
  let resolvedFinalFocus;
  if (finalFocus != null) {
    resolvedFinalFocus = finalFocus;
  } else {
    resolvedFinalFocus = inputInsidePopup ? void 0 : false;
  }
  const focusManagerModal = !inputInsidePopup || modal2;
  return (0, import_jsx_runtime11.jsx)(FloatingFocusManager, {
    context: floatingRootContext,
    disabled: !mounted,
    modal: focusManagerModal,
    openInteractionType: openMethod,
    initialFocus: resolvedInitialFocus,
    returnFocus: resolvedFinalFocus,
    getInsideElements: () => [store.context.startDismissRef.current, store.context.endDismissRef.current],
    children: (0, import_jsx_runtime11.jsxs)(React21.Fragment, {
      children: [element, focusManagerModal && (0, import_jsx_runtime11.jsx)(ComboboxInternalDismissButton, {
        ref: store.context.endDismissRef
      })]
    })
  });
});
if (true) ComboboxPopup.displayName = "ComboboxPopup";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/arrow/ComboboxArrow.mjs
var React22 = __toESM(require_react(), 1);
var ComboboxArrow = React22.forwardRef(function ComboboxArrow2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const store = useComboboxRootContext();
  const {
    arrowRef,
    side: side10,
    align: align10,
    arrowUncentered,
    arrowStyles
  } = useComboboxPositionerContext();
  const open21 = store.useState("open");
  const state = {
    open: open21,
    side: side10,
    align: align10,
    uncentered: arrowUncentered
  };
  return useRenderElement("div", componentProps, {
    ref: [arrowRef, forwardedRef],
    stateAttributesMapping: popupStateMapping,
    state,
    props: {
      style: arrowStyles,
      "aria-hidden": true,
      ...elementProps
    }
  });
});
if (true) ComboboxArrow.displayName = "ComboboxArrow";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/icon/ComboboxIcon.mjs
var React23 = __toESM(require_react(), 1);
var ComboboxIcon = React23.forwardRef(function ComboboxIcon2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const element = useRenderElement("span", componentProps, {
    ref: forwardedRef,
    props: [{
      "aria-hidden": true,
      children: "▼"
    }, elementProps]
  });
  return element;
});
if (true) ComboboxIcon.displayName = "ComboboxIcon";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/group/ComboboxGroup.mjs
var React25 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/group/ComboboxGroupContext.mjs
var React24 = __toESM(require_react(), 1);
var ComboboxGroupContext = React24.createContext(void 0);
if (true) ComboboxGroupContext.displayName = "ComboboxGroupContext";
function useComboboxGroupContext() {
  const context = React24.useContext(ComboboxGroupContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: ComboboxGroupContext is missing. ComboboxGroup parts must be placed within <Combobox.Group>." : formatErrorMessage_default(18));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/group/ComboboxGroup.mjs
var import_jsx_runtime12 = __toESM(require_jsx_runtime(), 1);
var ComboboxGroup = React25.forwardRef(function ComboboxGroup2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    items,
    ...elementProps
  } = componentProps;
  const store = useComboboxRootContext();
  const grid = store.useState("grid");
  const [labelId, setLabelId] = React25.useState();
  const contextValue = React25.useMemo(() => ({
    labelId,
    setLabelId,
    items
  }), [labelId, setLabelId, items]);
  const element = useRenderElement("div", componentProps, {
    ref: forwardedRef,
    props: [{
      // `group` is not a valid owned element of `grid`, and `row` must be owned
      // by `grid`, `rowgroup`, or `treegrid`.
      role: grid ? "rowgroup" : "group",
      "aria-labelledby": labelId
    }, elementProps]
  });
  const wrappedElement = (0, import_jsx_runtime12.jsx)(ComboboxGroupContext.Provider, {
    value: contextValue,
    children: element
  });
  if (items) {
    return (0, import_jsx_runtime12.jsx)(GroupCollectionProvider, {
      items,
      children: wrappedElement
    });
  }
  return wrappedElement;
});
if (true) ComboboxGroup.displayName = "ComboboxGroup";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/group-label/ComboboxGroupLabel.mjs
var React26 = __toESM(require_react(), 1);
var ComboboxGroupLabel = React26.forwardRef(function ComboboxGroupLabel2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    id: idProp,
    ...elementProps
  } = componentProps;
  const {
    setLabelId
  } = useComboboxGroupContext();
  const id = useBaseUiId(idProp);
  useIsoLayoutEffect(() => {
    setLabelId(id);
    return () => {
      setLabelId((currentId) => currentId === id ? void 0 : currentId);
    };
  }, [id, setLabelId]);
  const element = useRenderElement("div", componentProps, {
    ref: forwardedRef,
    props: [{
      id,
      "aria-hidden": true
    }, elementProps]
  });
  return element;
});
if (true) ComboboxGroupLabel.displayName = "ComboboxGroupLabel";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/item/ComboboxItem.mjs
var React29 = __toESM(require_react(), 1);
var ReactDOM = __toESM(require_react_dom(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/item/ComboboxItemContext.mjs
var React27 = __toESM(require_react(), 1);
var ComboboxItemContext = React27.createContext(void 0);
if (true) ComboboxItemContext.displayName = "ComboboxItemContext";
function useComboboxItemContext() {
  const context = React27.useContext(ComboboxItemContext);
  if (!context) {
    throw new Error(true ? "Base UI: ComboboxItemContext is missing. ComboboxItem parts must be placed within <Combobox.Item>." : formatErrorMessage_default(19));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/row/ComboboxRowContext.mjs
var React28 = __toESM(require_react(), 1);
var ComboboxRowContext = React28.createContext(false);
if (true) ComboboxRowContext.displayName = "ComboboxRowContext";
function useComboboxRowContext() {
  return React28.useContext(ComboboxRowContext);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/item/ComboboxItem.mjs
var import_jsx_runtime13 = __toESM(require_jsx_runtime(), 1);
function ComboboxItemInner(props) {
  const {
    componentProps,
    forwardedRef,
    virtualized,
    indexFromFilter
  } = props;
  const {
    render,
    className,
    style,
    value: itemValue = null,
    index: indexProp,
    disabled: disabledProp = false,
    nativeButton = false,
    ...elementProps
  } = componentProps;
  const textRef = React29.useRef(null);
  const listItem = useCompositeListItem({
    guess: true,
    index: indexProp,
    textRef
  });
  const store = useComboboxRootContext();
  const isRow = useComboboxRowContext();
  const hasItems = useComboboxHasItemsContext();
  const {
    props: itemProps,
    id: rootId,
    selectionMode,
    disabled: rootDisabled,
    readOnly,
    isItemEqualToValue
  } = store.useState("itemRoot");
  const disabled39 = rootDisabled || disabledProp;
  const selectable = selectionMode !== "none";
  const index6 = indexProp ?? indexFromFilter ?? listItem.index;
  const hasRegistered = index6 !== -1;
  const highlighted3 = store.useState("isActive", index6);
  const matchesSelectedValue = store.useState("isSelected", itemValue);
  const itemRef = React29.useRef(null);
  const id = rootId != null && hasRegistered ? `${rootId}-${index6}` : void 0;
  const selected2 = matchesSelectedValue && selectable;
  useIsoLayoutEffect(() => {
    const shouldRun = hasRegistered && (virtualized || indexProp != null);
    if (!shouldRun) {
      return void 0;
    }
    const list = store.context.listRef.current;
    list[index6] = itemRef.current;
    return () => {
      delete list[index6];
    };
  }, [hasRegistered, virtualized, index6, indexProp, store]);
  useIsoLayoutEffect(() => {
    if (!hasRegistered || hasItems) {
      return void 0;
    }
    const visibleValues = store.context.valuesRef.current;
    visibleValues[index6] = itemValue;
    return () => {
      delete visibleValues[index6];
    };
  }, [hasRegistered, hasItems, index6, itemValue, store]);
  useIsoLayoutEffect(() => {
    if (!hasRegistered || hasItems) {
      return;
    }
    const selectedValue = store.state.selectedValue;
    let nextIndex = store.state.selectedIndex;
    if (store.state.selectionMode === "multiple" && Array.isArray(selectedValue)) {
      nextIndex = resolveSelectedIndex(index6, itemValue, store.context.valuesRef.current, selectedValue, isItemEqualToValue, nextIndex);
    } else if (compareItemEquality(itemValue, selectedValue, isItemEqualToValue)) {
      nextIndex = index6;
    }
    store.set("selectedIndex", nextIndex);
  }, [hasRegistered, hasItems, store, index6, itemValue, isItemEqualToValue]);
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    disabled: disabled39,
    focusableWhenDisabled: true,
    native: nativeButton,
    composite: true
  });
  const state = {
    disabled: disabled39,
    selected: selected2,
    highlighted: highlighted3
  };
  function commitSelection(nativeEvent) {
    function selectItem() {
      store.context.handleSelection(nativeEvent, itemValue);
    }
    if (store.state.submitOnItemClick) {
      ReactDOM.flushSync(selectItem);
      store.context.requestSubmit();
    } else {
      selectItem();
    }
  }
  const defaultProps = {
    id,
    role: isRow ? "gridcell" : "option",
    "aria-selected": selectable ? selected2 : void 0,
    // Focusable items steal focus from the input upon mouseup.
    // Warn if the user renders a natively focusable element like `<button>`,
    // as it should be a `<div>` instead.
    tabIndex: void 0,
    onPointerDownCapture(event) {
      if (event.isPrimary) {
        store.context.pointerDownItemRef.current = event.currentTarget;
      }
      event.preventDefault();
    },
    onMouseDown(event) {
      event.preventDefault();
    },
    onClick(event) {
      if (disabled39 || readOnly) {
        return;
      }
      commitSelection(event.nativeEvent);
    },
    onMouseUp(event) {
      const pointerStartedOnItem = store.context.pointerDownItemRef.current === event.currentTarget;
      store.context.pointerDownItemRef.current = null;
      if (disabled39 || readOnly || event.button !== 0 || pointerStartedOnItem || !highlighted3) {
        return;
      }
      commitSelection(event.nativeEvent);
    }
  };
  const element = useRenderElement("div", componentProps, {
    ref: [buttonRef, forwardedRef, listItem.ref, itemRef],
    state,
    props: [itemProps, defaultProps, elementProps, getButtonProps]
  });
  const contextValue = React29.useMemo(() => ({
    selected: selected2,
    textRef
  }), [selected2, textRef]);
  return (0, import_jsx_runtime13.jsx)(ComboboxItemContext.Provider, {
    value: contextValue,
    children: element
  });
}
function ComboboxItemVirtualizedIndex(props) {
  const {
    componentProps,
    forwardedRef
  } = props;
  const store = useComboboxRootContext();
  const isItemEqualToValue = store.useState("isItemEqualToValue");
  const {
    flatFilteredValues
  } = useComboboxDerivedItemsContext();
  const lookupValue = componentProps.value ?? null;
  const indexFromFilter = findItemIndex(flatFilteredValues, lookupValue, isItemEqualToValue);
  return (0, import_jsx_runtime13.jsx)(ComboboxItemInner, {
    componentProps,
    forwardedRef,
    virtualized: true,
    indexFromFilter
  });
}
var ComboboxItem = React29.memo(React29.forwardRef(function ComboboxItem2(componentProps, forwardedRef) {
  const store = useComboboxRootContext();
  const virtualized = store.useState("virtualized");
  if (virtualized && componentProps.index == null) {
    return (0, import_jsx_runtime13.jsx)(ComboboxItemVirtualizedIndex, {
      componentProps,
      forwardedRef
    });
  }
  return (0, import_jsx_runtime13.jsx)(ComboboxItemInner, {
    componentProps,
    forwardedRef,
    virtualized,
    indexFromFilter: void 0
  });
}));
if (true) ComboboxItem.displayName = "ComboboxItem";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/item-indicator/ComboboxItemIndicator.mjs
var React30 = __toESM(require_react(), 1);
var import_jsx_runtime14 = __toESM(require_jsx_runtime(), 1);
var ComboboxItemIndicator = React30.forwardRef(function ComboboxItemIndicator2(componentProps, forwardedRef) {
  const {
    selected: selected2
  } = useComboboxItemContext();
  const shouldRender = componentProps.keepMounted || selected2;
  if (!shouldRender) {
    return null;
  }
  return (0, import_jsx_runtime14.jsx)(ItemIndicator, {
    ...componentProps,
    selected: selected2,
    ref: forwardedRef
  });
});
if (true) ComboboxItemIndicator.displayName = "ComboboxItemIndicator";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/chips/ComboboxChips.mjs
var React31 = __toESM(require_react(), 1);
var import_jsx_runtime15 = __toESM(require_jsx_runtime(), 1);
var ComboboxChips = React31.forwardRef(function ComboboxChips2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const store = useComboboxRootContext();
  const hasSelectionChips = store.useState("hasSelectionChips");
  const chipsRef = React31.useRef([]);
  const element = useRenderElement("div", componentProps, {
    ref: [forwardedRef, store.context.chipsContainerRef],
    // NVDA enters browse mode instead of staying in focus mode when navigating with
    // arrow keys inside a container unless it has a toolbar role.
    props: [hasSelectionChips ? {
      role: "toolbar"
    } : EMPTY_OBJECT, {
      onMouseDown(event) {
        handleInputPress(event, store, store.state.disabled);
      }
    }, elementProps]
  });
  const contextValue = React31.useMemo(() => ({
    chipsRef
  }), []);
  return (0, import_jsx_runtime15.jsx)(ComboboxChipsContext.Provider, {
    value: contextValue,
    children: (0, import_jsx_runtime15.jsx)(CompositeList, {
      elementsRef: chipsRef,
      children: element
    })
  });
});
if (true) ComboboxChips.displayName = "ComboboxChips";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/chip/ComboboxChip.mjs
var React33 = __toESM(require_react(), 1);
var ReactDOM2 = __toESM(require_react_dom(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/chip/ComboboxChipContext.mjs
var React32 = __toESM(require_react(), 1);
var ComboboxChipContext = React32.createContext(void 0);
if (true) ComboboxChipContext.displayName = "ComboboxChipContext";
function useComboboxChipContext() {
  const context = React32.useContext(ComboboxChipContext);
  if (!context) {
    throw new Error(true ? "Base UI: ComboboxChipContext is missing. ComboboxChip parts must be placed within <Combobox.Chip>." : formatErrorMessage_default(17));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/chip/ComboboxChip.mjs
var import_jsx_runtime16 = __toESM(require_jsx_runtime(), 1);
var ComboboxChip = React33.forwardRef(function ComboboxChip2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const store = useComboboxRootContext();
  const {
    chipsRef
  } = useComboboxChipsContext();
  const direction = useDirection();
  const disabled39 = store.useState("disabled");
  const readOnly = store.useState("readOnly");
  const selectedValue = store.useState("selectedValue");
  const {
    ref,
    index: index6
  } = useCompositeListItem();
  function handleKeyDown(event) {
    let nextIndex = index6;
    const [previousChipKey, nextChipKey] = getChipNavigationKeys(direction);
    if (event.key === previousChipKey) {
      event.preventDefault();
      if (index6 > 0) {
        nextIndex = index6 - 1;
      } else {
        nextIndex = void 0;
      }
    } else if (event.key === nextChipKey) {
      event.preventDefault();
      if (index6 < chipsRef.current.length - 1) {
        nextIndex = index6 + 1;
      } else {
        nextIndex = void 0;
      }
    } else if (event.key === "Backspace" || event.key === "Delete") {
      nextIndex = getIndexAfterChipRemoval(index6, selectedValue.length);
      stopEvent(event);
      ReactDOM2.flushSync(() => {
        store.context.setIndices({
          activeIndex: null,
          selectedIndex: null,
          type: reason_parts_exports.keyboard,
          event: event.nativeEvent
        });
        store.context.setSelectedValue(selectedValue.filter((_, i) => i !== index6), createChangeEventDetails(reason_parts_exports.none, event.nativeEvent));
      });
    } else if (event.key === "Enter" || event.key === " ") {
      stopEvent(event);
      nextIndex = void 0;
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      stopEvent(event);
      ReactDOM2.flushSync(() => {
        store.context.setOpen(true, createChangeEventDetails(reason_parts_exports.listNavigation, event.nativeEvent));
      });
      nextIndex = void 0;
    } else if (
      // Check for printable characters (letters, numbers, symbols)
      event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey
    ) {
      nextIndex = void 0;
    }
    return nextIndex;
  }
  const state = {
    disabled: disabled39
  };
  const element = useRenderElement("div", componentProps, {
    ref: [forwardedRef, ref],
    state,
    props: [{
      tabIndex: -1,
      "aria-disabled": disabled39 || void 0,
      "aria-readonly": readOnly || void 0,
      onKeyDown(event) {
        var _a, _b;
        if (disabled39 || readOnly) {
          return;
        }
        const nextIndex = handleKeyDown(event);
        if (nextIndex === void 0) {
          (_a = store.context.inputRef.current) == null ? void 0 : _a.focus();
        } else {
          (_b = chipsRef.current[nextIndex]) == null ? void 0 : _b.focus();
        }
      }
    }, elementProps]
  });
  const contextValue = React33.useMemo(() => ({
    index: index6
  }), [index6]);
  return (0, import_jsx_runtime16.jsx)(ComboboxChipContext.Provider, {
    value: contextValue,
    children: element
  });
});
if (true) ComboboxChip.displayName = "ComboboxChip";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/chip-remove/ComboboxChipRemove.mjs
var React34 = __toESM(require_react(), 1);
var ComboboxChipRemove = React34.forwardRef(function ComboboxChipRemove2(componentProps, forwardedRef) {
  const {
    render,
    className,
    disabled: disabledProp = false,
    nativeButton = true,
    style,
    ...elementProps
  } = componentProps;
  const store = useComboboxRootContext();
  const {
    index: index6
  } = useComboboxChipContext();
  const comboboxDisabled = store.useState("disabled");
  const readOnly = store.useState("readOnly");
  const selectedValue = store.useState("selectedValue");
  const isItemEqualToValue = store.useState("isItemEqualToValue");
  const disabled39 = comboboxDisabled || disabledProp;
  const {
    buttonRef,
    getButtonProps
  } = useButton({
    native: nativeButton,
    disabled: disabled39 || readOnly,
    focusableWhenDisabled: true
  });
  const state = {
    disabled: disabled39
  };
  function clearActiveIndexForRemovedItem(removedItem, event) {
    const activeIndex = store.state.activeIndex;
    if (activeIndex == null) {
      return;
    }
    const removedIndex = findItemIndex(store.context.valuesRef.current, removedItem, isItemEqualToValue);
    if (removedIndex !== -1 && activeIndex === removedIndex) {
      store.context.setIndices({
        activeIndex: null,
        type: getHighlightReason(event),
        event
      });
    }
  }
  function removeChip(event) {
    var _a;
    const eventDetails = createChangeEventDetails(reason_parts_exports.chipRemovePress, event.nativeEvent);
    const removedItem = selectedValue[index6];
    clearActiveIndexForRemovedItem(removedItem, event.nativeEvent);
    store.context.setSelectedValue(selectedValue.filter((_, i) => i !== index6), eventDetails);
    (_a = store.context.inputRef.current) == null ? void 0 : _a.focus();
    return eventDetails;
  }
  const element = useRenderElement("button", componentProps, {
    ref: [forwardedRef, buttonRef],
    state,
    props: [{
      tabIndex: -1,
      onMouseDown(event) {
        event.preventDefault();
      },
      onClick(event) {
        const eventDetails = removeChip(event);
        if (!eventDetails.isPropagationAllowed) {
          event.stopPropagation();
        }
      },
      onKeyDown(event) {
        if (event.key === "Enter" || event.key === " ") {
          const eventDetails = removeChip(event);
          if (!eventDetails.isPropagationAllowed) {
            stopEvent(event);
          }
        }
      }
    }, elementProps, getButtonProps]
  });
  return element;
});
if (true) ComboboxChipRemove.displayName = "ComboboxChipRemove";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/row/ComboboxRow.mjs
var React35 = __toESM(require_react(), 1);
var import_jsx_runtime17 = __toESM(require_jsx_runtime(), 1);
var ComboboxRow = React35.forwardRef(function ComboboxRow2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const element = useRenderElement("div", componentProps, {
    ref: forwardedRef,
    props: [{
      role: "row"
    }, elementProps]
  });
  return (0, import_jsx_runtime17.jsx)(ComboboxRowContext.Provider, {
    value: true,
    children: element
  });
});
if (true) ComboboxRow.displayName = "ComboboxRow";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/empty/ComboboxEmpty.mjs
var React36 = __toESM(require_react(), 1);
var ComboboxEmpty = React36.forwardRef(function ComboboxEmpty2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    children: childrenProp,
    ...elementProps
  } = componentProps;
  const {
    filteredItems
  } = useComboboxDerivedItemsContext();
  const store = useComboboxRootContext();
  const emptyRef = useInitialLiveRegionTextMutation();
  const children = filteredItems.length === 0 ? childrenProp : null;
  return useRenderElement("div", componentProps, {
    ref: [forwardedRef, store.context.emptyRef, emptyRef],
    props: [{
      children,
      role: "status",
      "aria-live": "polite",
      "aria-atomic": true
    }, elementProps]
  });
});
if (true) ComboboxEmpty.displayName = "ComboboxEmpty";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/clear/ComboboxClear.mjs
var React37 = __toESM(require_react(), 1);
var stateAttributesMapping3 = {
  ...transitionStatusMapping,
  ...triggerOpenStateMapping
};
var ComboboxClear = React37.forwardRef(function ComboboxClear2(componentProps, forwardedRef) {
  const {
    render,
    className,
    disabled: disabledProp = false,
    nativeButton = true,
    keepMounted = false,
    style,
    ...elementProps
  } = componentProps;
  const {
    disabled: fieldDisabled
  } = useFieldRootContext();
  const store = useComboboxRootContext();
  const selectionMode = store.useState("selectionMode");
  const comboboxDisabled = store.useState("disabled");
  const readOnly = store.useState("readOnly");
  const open21 = store.useState("open");
  const selectedValue = store.useState("selectedValue");
  const hasSelectionChips = store.useState("hasSelectionChips");
  const inputValue = useComboboxInputValueContext();
  let visible2 = false;
  if (selectionMode === "none") {
    visible2 = inputValue !== "";
  } else if (selectionMode === "single") {
    visible2 = selectedValue != null;
  } else {
    visible2 = hasSelectionChips;
  }
  const disabled39 = fieldDisabled || comboboxDisabled || disabledProp;
  const {
    buttonRef,
    getButtonProps
  } = useButton({
    native: nativeButton,
    disabled: disabled39
  });
  const {
    mounted,
    transitionStatus,
    setMounted
  } = useTransitionStatus(visible2);
  const state = {
    disabled: disabled39,
    visible: visible2,
    open: open21,
    transitionStatus
  };
  useOpenChangeComplete({
    open: visible2,
    ref: store.context.clearRef,
    onComplete() {
      if (!visible2) {
        setMounted(false);
      }
    }
  });
  const element = useRenderElement("button", componentProps, {
    state,
    ref: [forwardedRef, buttonRef, store.context.clearRef],
    props: [{
      tabIndex: -1,
      children: "x",
      // Avoid stealing focus from the input.
      onMouseDown(event) {
        event.preventDefault();
      },
      onClick(event) {
        var _a;
        if (disabled39 || readOnly) {
          return;
        }
        const type = getHighlightReason(event);
        store.context.setInputValue("", createChangeEventDetails(reason_parts_exports.clearPress, event.nativeEvent));
        if (selectionMode !== "none") {
          store.context.setSelectedValue(Array.isArray(selectedValue) ? [] : null, createChangeEventDetails(reason_parts_exports.clearPress, event.nativeEvent));
          store.context.setIndices({
            activeIndex: null,
            selectedIndex: null,
            type,
            event: event.nativeEvent
          });
        } else {
          store.context.setIndices({
            activeIndex: null,
            type,
            event: event.nativeEvent
          });
        }
        (_a = store.context.inputRef.current) == null ? void 0 : _a.focus();
      }
    }, elementProps, getButtonProps],
    stateAttributesMapping: stateAttributesMapping3
  });
  const shouldRender = keepMounted || mounted;
  if (!shouldRender) {
    return null;
  }
  return element;
});
if (true) ComboboxClear.displayName = "ComboboxClear";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/separator/ComboboxSeparator.mjs
var ComboboxSeparator = ListboxSeparator;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/root/utils/useFilteredItems.mjs
function useFilteredItems() {
  const items = useComboboxDerivedItemsContext();
  return items.filteredItems;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/items/createItems.mjs
function createComboboxItems(data, options) {
  const {
    getValue,
    getLabel
  } = options;
  let valueToItem = null;
  function ensureDerived() {
    if (valueToItem === null) {
      const derived = /* @__PURE__ */ new Map();
      const leafItems = data ? flattenLeafItems(data) : EMPTY_ARRAY;
      for (const item of leafItems) {
        if (item == null) {
          continue;
        }
        const derivedValue = getValue(item);
        if (!derived.has(derivedValue)) {
          derived.set(derivedValue, item);
        } else if (true) {
          error(`Two items passed to createItems() derived the value ${String(derivedValue)}, so selection and label resolution cannot tell them apart: the first item wins the label and every item carrying the value renders as selected. Return a unique value from \`getValue\`.`);
        }
      }
      valueToItem = derived;
    }
    return valueToItem;
  }
  function value(item) {
    if (item == null) {
      return item;
    }
    return getValue(item);
  }
  return {
    // Passed through rather than defaulted: data that has not loaded must stay the absence of
    // items rather than an empty list that filters everything away.
    data,
    value,
    hasValue(itemValue, isEqual) {
      return findCollectionItem(ensureDerived(), itemValue, isEqual) !== void 0;
    },
    itemLabel: getLabel,
    label(itemValue, isEqual, fallback) {
      const item = findCollectionItem(ensureDerived(), itemValue, isEqual);
      if (item !== void 0) {
        return getLabel(item);
      }
      return stringifyAsLabel(itemValue, fallback);
    }
  };
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/input-group/ComboboxInputGroupDataAttributes.mjs
var ComboboxInputGroupDataAttributes_exports = {};
__export(ComboboxInputGroupDataAttributes_exports, {
  dirty: () => dirty2,
  disabled: () => disabled2,
  filled: () => filled2,
  focused: () => focused2,
  invalid: () => invalid2,
  listEmpty: () => listEmpty2,
  placeholder: () => placeholder,
  popupOpen: () => popupOpen2,
  popupSide: () => popupSide2,
  pressed: () => pressed2,
  readonly: () => readonly2,
  touched: () => touched2,
  valid: () => valid2
});
var popupOpen2 = "data-popup-open";
var pressed2 = "data-pressed";
var disabled2 = "data-disabled";
var readonly2 = "data-readonly";
var popupSide2 = "data-popup-side";
var valid2 = "data-valid";
var invalid2 = "data-invalid";
var touched2 = "data-touched";
var dirty2 = "data-dirty";
var filled2 = "data-filled";
var focused2 = "data-focused";
var listEmpty2 = "data-list-empty";
var placeholder = "data-placeholder";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/trigger/ComboboxTriggerDataAttributes.mjs
var ComboboxTriggerDataAttributes_exports = {};
__export(ComboboxTriggerDataAttributes_exports, {
  dirty: () => dirty3,
  disabled: () => disabled3,
  filled: () => filled3,
  focused: () => focused3,
  invalid: () => invalid3,
  listEmpty: () => listEmpty3,
  placeholder: () => placeholder2,
  popupOpen: () => popupOpen3,
  popupSide: () => popupSide3,
  pressed: () => pressed3,
  readonly: () => readonly3,
  required: () => required2,
  touched: () => touched3,
  valid: () => valid3
});
var popupOpen3 = CommonTriggerDataAttributes_exports.popupOpen;
var pressed3 = CommonTriggerDataAttributes_exports.pressed;
var disabled3 = "data-disabled";
var readonly3 = "data-readonly";
var popupSide3 = "data-popup-side";
var required2 = "data-required";
var valid3 = "data-valid";
var invalid3 = "data-invalid";
var touched3 = "data-touched";
var dirty3 = "data-dirty";
var filled3 = "data-filled";
var focused3 = "data-focused";
var listEmpty3 = "data-list-empty";
var placeholder2 = "data-placeholder";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/backdrop/ComboboxBackdropDataAttributes.mjs
var ComboboxBackdropDataAttributes_exports = {};
__export(ComboboxBackdropDataAttributes_exports, {
  closed: () => closed,
  endingStyle: () => endingStyle,
  open: () => open,
  startingStyle: () => startingStyle
});
var open = CommonPopupDataAttributes_exports.open;
var closed = CommonPopupDataAttributes_exports.closed;
var startingStyle = CommonPopupDataAttributes_exports.startingStyle;
var endingStyle = CommonPopupDataAttributes_exports.endingStyle;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/positioner/ComboboxPositionerCssVars.mjs
var ComboboxPositionerCssVars_exports = {};
__export(ComboboxPositionerCssVars_exports, {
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

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/positioner/ComboboxPositionerDataAttributes.mjs
var ComboboxPositionerDataAttributes_exports = {};
__export(ComboboxPositionerDataAttributes_exports, {
  align: () => align,
  anchorHidden: () => anchorHidden,
  closed: () => closed2,
  empty: () => empty,
  open: () => open2,
  side: () => side
});
var open2 = CommonPopupDataAttributes_exports.open;
var closed2 = CommonPopupDataAttributes_exports.closed;
var anchorHidden = CommonPopupDataAttributes_exports.anchorHidden;
var side = CommonPopupDataAttributes_exports.side;
var align = CommonPopupDataAttributes_exports.align;
var empty = "data-empty";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/popup/ComboboxPopupDataAttributes.mjs
var ComboboxPopupDataAttributes_exports = {};
__export(ComboboxPopupDataAttributes_exports, {
  align: () => align2,
  anchorHidden: () => anchorHidden2,
  closed: () => closed3,
  empty: () => empty2,
  endingStyle: () => endingStyle2,
  open: () => open3,
  side: () => side2,
  startingStyle: () => startingStyle2
});
var open3 = CommonPopupDataAttributes_exports.open;
var closed3 = CommonPopupDataAttributes_exports.closed;
var startingStyle2 = CommonPopupDataAttributes_exports.startingStyle;
var endingStyle2 = CommonPopupDataAttributes_exports.endingStyle;
var side2 = CommonPopupDataAttributes_exports.side;
var align2 = CommonPopupDataAttributes_exports.align;
var anchorHidden2 = CommonPopupDataAttributes_exports.anchorHidden;
var empty2 = "data-empty";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/arrow/ComboboxArrowDataAttributes.mjs
var ComboboxArrowDataAttributes_exports = {};
__export(ComboboxArrowDataAttributes_exports, {
  align: () => align3,
  closed: () => closed4,
  open: () => open4,
  side: () => side3,
  uncentered: () => uncentered
});
var open4 = CommonPopupDataAttributes_exports.open;
var closed4 = CommonPopupDataAttributes_exports.closed;
var side3 = CommonPopupDataAttributes_exports.side;
var align3 = CommonPopupDataAttributes_exports.align;
var uncentered = "data-uncentered";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/item/ComboboxItemDataAttributes.mjs
var ComboboxItemDataAttributes_exports = {};
__export(ComboboxItemDataAttributes_exports, {
  disabled: () => disabled4,
  highlighted: () => highlighted,
  selected: () => selected
});
var selected = "data-selected";
var highlighted = "data-highlighted";
var disabled4 = "data-disabled";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/item-indicator/ComboboxItemIndicatorDataAttributes.mjs
var ComboboxItemIndicatorDataAttributes_exports = {};
__export(ComboboxItemIndicatorDataAttributes_exports, {
  endingStyle: () => endingStyle3,
  startingStyle: () => startingStyle3
});
var startingStyle3 = TransitionStatusDataAttributes_exports.startingStyle;
var endingStyle3 = TransitionStatusDataAttributes_exports.endingStyle;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/combobox/clear/ComboboxClearDataAttributes.mjs
var ComboboxClearDataAttributes_exports = {};
__export(ComboboxClearDataAttributes_exports, {
  disabled: () => disabled5,
  endingStyle: () => endingStyle4,
  popupOpen: () => popupOpen4,
  startingStyle: () => startingStyle4,
  visible: () => visible
});
var popupOpen4 = CommonTriggerDataAttributes_exports.popupOpen;
var disabled5 = "data-disabled";
var visible = "data-visible";
var startingStyle4 = CommonPopupDataAttributes_exports.startingStyle;
var endingStyle4 = CommonPopupDataAttributes_exports.endingStyle;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/index.parts.mjs
var index_parts_exports2 = {};
__export(index_parts_exports2, {
  Header: () => AccordionHeader,
  Item: () => AccordionItem,
  Panel: () => AccordionPanel,
  Root: () => AccordionRoot,
  Trigger: () => AccordionTrigger
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/root/AccordionRoot.mjs
var React39 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/root/AccordionRootContext.mjs
var React38 = __toESM(require_react(), 1);
var AccordionRootContext = React38.createContext(void 0);
if (true) AccordionRootContext.displayName = "AccordionRootContext";
function useAccordionRootContext() {
  const context = React38.useContext(AccordionRootContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: AccordionRootContext is missing. Accordion parts must be placed within <Accordion.Root>." : formatErrorMessage_default(10));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/root/AccordionRoot.mjs
var import_jsx_runtime18 = __toESM(require_jsx_runtime(), 1);
var rootStateAttributesMapping = {
  value: () => null
};
var AccordionRoot = React39.forwardRef(function AccordionRoot2(componentProps, forwardedRef) {
  const {
    render,
    className,
    disabled: disabled39 = false,
    hiddenUntilFound: hiddenUntilFoundProp,
    keepMounted: keepMountedProp,
    loopFocus,
    onValueChange,
    multiple: multiple2 = false,
    orientation: orientation19 = "vertical",
    value: valueProp,
    defaultValue: defaultValueProp,
    style,
    ...elementProps
  } = componentProps;
  const defaultValue = defaultValueProp ?? EMPTY_ARRAY;
  if (true) {
    React39.useEffect(() => {
      if (hiddenUntilFoundProp && keepMountedProp === false) {
        warn("The `keepMounted={false}` prop on `Accordion.Root` is ignored when `hiddenUntilFound` is enabled, since panels must remain mounted while closed.");
      }
    }, [hiddenUntilFoundProp, keepMountedProp]);
  }
  const accordionItemRefs = React39.useRef([]);
  const [value, setValue] = useControlled({
    controlled: valueProp,
    default: defaultValue,
    name: "Accordion",
    state: "value"
  });
  const handleValueChange = useStableCallback((newValue, nextOpen, details) => {
    let nextValue;
    if (!multiple2) {
      nextValue = value[0] === newValue ? [] : [newValue];
    } else if (nextOpen) {
      nextValue = [...value, newValue];
    } else {
      nextValue = value.filter((v) => v !== newValue);
    }
    onValueChange == null ? void 0 : onValueChange(nextValue, details);
    if (details.isCanceled) {
      return;
    }
    setValue(nextValue);
  });
  const state = React39.useMemo(() => ({
    value,
    disabled: disabled39,
    orientation: orientation19
  }), [value, disabled39, orientation19]);
  const contextValue = React39.useMemo(() => ({
    disabled: disabled39,
    handleValueChange,
    hiddenUntilFound: hiddenUntilFoundProp ?? false,
    keepMounted: keepMountedProp ?? false,
    state,
    value
  }), [disabled39, handleValueChange, hiddenUntilFoundProp, keepMountedProp, state, value]);
  const element = useRenderElement("div", componentProps, {
    state,
    ref: forwardedRef,
    props: elementProps,
    stateAttributesMapping: rootStateAttributesMapping
  });
  return (0, import_jsx_runtime18.jsx)(AccordionRootContext.Provider, {
    value: contextValue,
    children: (0, import_jsx_runtime18.jsx)(CompositeList, {
      elementsRef: accordionItemRefs,
      children: element
    })
  });
});
if (true) AccordionRoot.displayName = "AccordionRoot";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/item/AccordionItem.mjs
var React41 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/item/AccordionItemContext.mjs
var React40 = __toESM(require_react(), 1);
var AccordionItemContext = React40.createContext(void 0);
if (true) AccordionItemContext.displayName = "AccordionItemContext";
function useAccordionItemContext() {
  const context = React40.useContext(AccordionItemContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: AccordionItemContext is missing. Accordion parts must be placed within <Accordion.Item>." : formatErrorMessage_default(9));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/item/AccordionItemDataAttributes.mjs
var AccordionItemDataAttributes_exports = {};
__export(AccordionItemDataAttributes_exports, {
  disabled: () => disabled6,
  index: () => index,
  open: () => open5
});
var index = "data-index";
var disabled6 = "data-disabled";
var open5 = "data-open";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/item/stateAttributesMapping.mjs
var accordionStateAttributesMapping = {
  ...collapsibleOpenStateMapping,
  index: (value) => ({
    [index]: String(value)
  }),
  ...transitionStatusMapping,
  value: () => null
};

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/item/AccordionItem.mjs
var import_jsx_runtime19 = __toESM(require_jsx_runtime(), 1);
var AccordionItem = React41.forwardRef(function AccordionItem2(componentProps, forwardedRef) {
  const {
    className,
    disabled: disabledProp = false,
    onOpenChange: onOpenChangeProp,
    render,
    value: valueProp,
    style,
    ...elementProps
  } = componentProps;
  const {
    ref: listItemRef,
    index: index6
  } = useCompositeListItem();
  const {
    disabled: contextDisabled,
    handleValueChange,
    state: rootState,
    value: openValues
  } = useAccordionRootContext();
  const fallbackValue = useBaseUiId();
  const value = valueProp ?? fallbackValue;
  const disabled39 = disabledProp || contextDisabled;
  const isOpen = openValues.includes(value);
  const onOpenChange = useStableCallback((nextOpen, eventDetails) => {
    onOpenChangeProp == null ? void 0 : onOpenChangeProp(nextOpen, eventDetails);
    if (eventDetails.isCanceled) {
      return;
    }
    handleValueChange(value, nextOpen, eventDetails);
  });
  const collapsible = useCollapsibleRoot({
    open: isOpen,
    onOpenChange,
    disabled: disabled39
  });
  const collapsibleContext = React41.useMemo(() => ({
    ...collapsible,
    onOpenChange,
    state: {
      open: collapsible.open,
      disabled: collapsible.disabled,
      transitionStatus: collapsible.transitionStatus
    }
  }), [collapsible, onOpenChange]);
  const state = React41.useMemo(() => ({
    ...rootState,
    hidden: !isOpen && !collapsible.mounted,
    index: index6,
    disabled: disabled39,
    open: isOpen
  }), [collapsible.mounted, disabled39, index6, isOpen, rootState]);
  const defaultTriggerId = useBaseUiId();
  const [registeredTriggerId, setTriggerId] = React41.useState();
  const triggerId = registeredTriggerId === null ? void 0 : registeredTriggerId ?? defaultTriggerId;
  const accordionItemContext = React41.useMemo(() => ({
    defaultTriggerId,
    open: isOpen,
    state,
    setTriggerId,
    triggerId
  }), [defaultTriggerId, isOpen, state, setTriggerId, triggerId]);
  const element = useRenderElement("div", componentProps, {
    state,
    ref: [forwardedRef, listItemRef],
    props: elementProps,
    stateAttributesMapping: accordionStateAttributesMapping
  });
  return (0, import_jsx_runtime19.jsx)(CollapsibleRootContext.Provider, {
    value: collapsibleContext,
    children: (0, import_jsx_runtime19.jsx)(AccordionItemContext.Provider, {
      value: accordionItemContext,
      children: element
    })
  });
});
if (true) AccordionItem.displayName = "AccordionItem";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/header/AccordionHeader.mjs
var React42 = __toESM(require_react(), 1);
var AccordionHeader = React42.forwardRef(function AccordionHeader2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    state
  } = useAccordionItemContext();
  const element = useRenderElement("h3", componentProps, {
    state,
    ref: forwardedRef,
    props: elementProps,
    stateAttributesMapping: accordionStateAttributesMapping
  });
  return element;
});
if (true) AccordionHeader.displayName = "AccordionHeader";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/trigger/AccordionTrigger.mjs
var React43 = __toESM(require_react(), 1);
var stateAttributesMapping4 = {
  ...accordionStateAttributesMapping,
  ...triggerOpenStateMapping2
};
var AccordionTrigger = React43.forwardRef(function AccordionTrigger2(componentProps, forwardedRef) {
  const {
    disabled: disabledProp,
    className,
    id: idProp,
    render,
    nativeButton = true,
    style,
    ...elementProps
  } = componentProps;
  const {
    panelId,
    open: open21,
    handleTrigger,
    disabled: contextDisabled
  } = useCollapsibleRootContext();
  const disabled39 = disabledProp || contextDisabled;
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    disabled: disabled39,
    native: nativeButton
  });
  const {
    defaultTriggerId,
    state,
    setTriggerId
  } = useAccordionItemContext();
  const registeredId = idProp || void 0;
  const id = registeredId ?? defaultTriggerId;
  useIsoLayoutEffect(() => {
    setTriggerId((currentId) => registeredId ?? (currentId === null ? void 0 : currentId));
    return () => {
      setTriggerId((currentId) => currentId === registeredId ? null : currentId);
    };
  }, [registeredId, setTriggerId]);
  const props = {
    "aria-controls": open21 ? panelId : void 0,
    "aria-expanded": open21,
    id,
    onClick: handleTrigger
  };
  const element = useRenderElement("button", componentProps, {
    state,
    ref: [forwardedRef, buttonRef],
    props: [props, elementProps, getButtonProps],
    stateAttributesMapping: stateAttributesMapping4
  });
  return element;
});
if (true) AccordionTrigger.displayName = "AccordionTrigger";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/panel/AccordionPanel.mjs
var React44 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/panel/AccordionPanelCssVars.mjs
var AccordionPanelCssVars_exports = {};
__export(AccordionPanelCssVars_exports, {
  accordionPanelHeight: () => accordionPanelHeight,
  accordionPanelWidth: () => accordionPanelWidth
});
var accordionPanelHeight = "--accordion-panel-height";
var accordionPanelWidth = "--accordion-panel-width";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/panel/AccordionPanel.mjs
var AccordionPanel = React44.forwardRef(function AccordionPanel2(componentProps, forwardedRef) {
  const {
    className,
    hiddenUntilFound: hiddenUntilFoundProp,
    keepMounted: keepMountedProp,
    id: idProp,
    render,
    style,
    ...elementProps
  } = componentProps;
  const {
    hiddenUntilFound: contextHiddenUntilFound,
    keepMounted: contextKeepMounted
  } = useAccordionRootContext();
  const {
    defaultPanelId,
    mounted,
    onOpenChange,
    open: open21,
    setMounted,
    setOpen,
    setPanelIdState,
    transitionStatus
  } = useCollapsibleRootContext();
  const hiddenUntilFound = hiddenUntilFoundProp ?? contextHiddenUntilFound;
  const keepMounted = keepMountedProp ?? contextKeepMounted;
  const registeredId = idProp || void 0;
  const id = idProp ?? defaultPanelId;
  if (true) {
    React44.useEffect(() => {
      if (keepMountedProp === false && hiddenUntilFound) {
        warn("The `keepMounted={false}` prop on an `Accordion.Panel` is ignored when `hiddenUntilFound` is enabled on the panel or root, since the panel must remain mounted while closed.");
      }
    }, [hiddenUntilFound, keepMountedProp]);
  }
  useIsoLayoutEffect(() => {
    setPanelIdState((currentId) => registeredId ?? (currentId === null ? void 0 : currentId));
    return () => {
      setPanelIdState((currentId) => currentId === registeredId ? null : currentId);
    };
  }, [registeredId, setPanelIdState]);
  const {
    height: height2,
    props,
    ref,
    shouldPreventOpenAnimation,
    shouldRender,
    transitionStatus: panelTransitionStatus,
    width
  } = useCollapsiblePanel({
    externalRef: forwardedRef,
    hiddenUntilFound,
    id,
    keepMounted,
    mounted,
    onOpenChange,
    open: open21,
    setMounted,
    setOpen,
    transitionStatus
  });
  const {
    state,
    triggerId
  } = useAccordionItemContext();
  const panelState = {
    ...state,
    transitionStatus: panelTransitionStatus
  };
  const resolvedStyle = resolveStyle(style, panelState);
  const element = useRenderElement("div", {
    ...componentProps,
    style: void 0
  }, {
    state: panelState,
    ref,
    props: [
      props,
      {
        "aria-labelledby": triggerId,
        role: "region",
        style: {
          [accordionPanelHeight]: height2 === void 0 ? "auto" : `${height2}px`,
          [accordionPanelWidth]: width === void 0 ? "auto" : `${width}px`
        }
      },
      elementProps,
      resolvedStyle ? {
        style: resolvedStyle
      } : void 0,
      // Resolve the public `style` prop so temporary `animationName: 'none'`
      // can still win after user's inline styles have been merged.
      shouldPreventOpenAnimation ? {
        style: {
          animationName: "none"
        }
      } : void 0
    ],
    stateAttributesMapping: accordionStateAttributesMapping
  });
  if (!shouldRender) {
    return null;
  }
  return element;
});
if (true) AccordionPanel.displayName = "AccordionPanel";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/root/AccordionRootDataAttributes.mjs
var AccordionRootDataAttributes_exports = {};
__export(AccordionRootDataAttributes_exports, {
  disabled: () => disabled7,
  orientation: () => orientation
});
var disabled7 = "data-disabled";
var orientation = "data-orientation";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/header/AccordionHeaderDataAttributes.mjs
var AccordionHeaderDataAttributes_exports = {};
__export(AccordionHeaderDataAttributes_exports, {
  disabled: () => disabled8,
  index: () => index2,
  open: () => open6
});
var index2 = "data-index";
var disabled8 = "data-disabled";
var open6 = "data-open";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/trigger/AccordionTriggerDataAttributes.mjs
var AccordionTriggerDataAttributes_exports = {};
__export(AccordionTriggerDataAttributes_exports, {
  disabled: () => disabled9,
  index: () => index3,
  panelOpen: () => panelOpen
});
var index3 = "data-index";
var panelOpen = "data-panel-open";
var disabled9 = "data-disabled";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/accordion/panel/AccordionPanelDataAttributes.mjs
var AccordionPanelDataAttributes_exports = {};
__export(AccordionPanelDataAttributes_exports, {
  disabled: () => disabled10,
  endingStyle: () => endingStyle5,
  index: () => index4,
  open: () => open7,
  orientation: () => orientation2,
  startingStyle: () => startingStyle5
});
var index4 = "data-index";
var open7 = "data-open";
var orientation2 = "data-orientation";
var disabled10 = "data-disabled";
var startingStyle5 = TransitionStatusDataAttributes_exports.startingStyle;
var endingStyle5 = TransitionStatusDataAttributes_exports.endingStyle;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/autocomplete/index.parts.mjs
var index_parts_exports3 = {};
__export(index_parts_exports3, {
  Arrow: () => ComboboxArrow,
  Backdrop: () => ComboboxBackdrop,
  Clear: () => ComboboxClear,
  Collection: () => ComboboxCollection,
  Empty: () => ComboboxEmpty,
  Group: () => ComboboxGroup,
  GroupLabel: () => ComboboxGroupLabel,
  Icon: () => ComboboxIcon,
  Input: () => ComboboxInput,
  InputGroup: () => AutocompleteInputGroup,
  Item: () => AutocompleteItem,
  List: () => ComboboxList,
  Popup: () => ComboboxPopup,
  Portal: () => ComboboxPortal,
  Positioner: () => ComboboxPositioner,
  Root: () => AutocompleteRoot,
  Row: () => ComboboxRow,
  Separator: () => AutocompleteSeparator,
  Status: () => ComboboxStatus,
  Trigger: () => AutocompleteTrigger,
  Value: () => AutocompleteValue,
  useFilter: () => useCoreFilter,
  useFilteredItems: () => useFilteredItems
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/autocomplete/root/AutocompleteRoot.mjs
var React45 = __toESM(require_react(), 1);
var import_jsx_runtime20 = __toESM(require_jsx_runtime(), 1);
function AutocompleteRoot(props) {
  const {
    openOnInputClick = false,
    value,
    defaultValue,
    onValueChange,
    mode = "list",
    itemToStringValue,
    ...other
  } = props;
  const enableInline = (mode === "inline" || mode === "both") && !props.readOnly;
  const staticItems = mode === "inline" || mode === "none";
  const isControlled = value !== void 0;
  const [internalValue, setInternalValue] = React45.useState(defaultValue ?? "");
  const [inlineInputValue, setInlineInputValue] = React45.useState("");
  React45.useEffect(() => {
    if (isControlled || !enableInline) {
      setInlineInputValue("");
    }
  }, [value, isControlled, enableInline]);
  let resolvedInputValue;
  if (enableInline && inlineInputValue !== "") {
    resolvedInputValue = inlineInputValue;
  } else if (isControlled) {
    resolvedInputValue = value ?? "";
  } else {
    resolvedInputValue = internalValue;
  }
  const collator = useCoreFilter({
    locale: other.locale
  });
  const resolvedQuery = String((isControlled ? value : internalValue) ?? "").trim();
  const resolvedFilter = staticItems || other.filter === null ? null : other.filter ?? collator.contains;
  function handleValueChange(nextValue, eventDetails) {
    setInlineInputValue("");
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onValueChange == null ? void 0 : onValueChange(nextValue, eventDetails);
  }
  function handleItemHighlighted(highlightedValue, eventDetails) {
    var _a;
    (_a = props.onItemHighlighted) == null ? void 0 : _a.call(props, highlightedValue, eventDetails);
    if (eventDetails.reason === reason_parts_exports.pointer) {
      return;
    }
    setInlineInputValue(enableInline && highlightedValue != null ? stringifyAsLabel(highlightedValue, itemToStringValue) : "");
  }
  return (0, import_jsx_runtime20.jsx)(AriaCombobox, {
    ...other,
    itemToStringLabel: itemToStringValue,
    openOnInputClick,
    selectionMode: "none",
    fillInputOnItemPress: true,
    filter: resolvedFilter,
    filterQuery: (
      // Inline completion temporarily changes the displayed input without changing this query.
      mode === "both" ? resolvedQuery : void 0
    ),
    autoComplete: mode,
    inputValue: resolvedInputValue,
    defaultInputValue: defaultValue,
    onInputValueChange: handleValueChange,
    onItemHighlighted: handleItemHighlighted
  });
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/autocomplete/value/AutocompleteValue.mjs
var React46 = __toESM(require_react(), 1);
var import_jsx_runtime21 = __toESM(require_jsx_runtime(), 1);
function AutocompleteValue(props) {
  const {
    children
  } = props;
  const inputValue = useComboboxInputValueContext();
  let returnValue = null;
  if (typeof children === "function") {
    returnValue = children(String(inputValue));
  } else if (children != null) {
    returnValue = children;
  } else {
    returnValue = inputValue;
  }
  return (0, import_jsx_runtime21.jsx)(React46.Fragment, {
    children: returnValue
  });
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/autocomplete/trigger/AutocompleteTrigger.mjs
var AutocompleteTrigger = ComboboxTrigger;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/autocomplete/input-group/AutocompleteInputGroup.mjs
var AutocompleteInputGroup = ComboboxInputGroup;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/autocomplete/item/AutocompleteItem.mjs
var AutocompleteItem = ComboboxItem;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/autocomplete/separator/AutocompleteSeparator.mjs
var AutocompleteSeparator = ListboxSeparator;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/autocomplete/trigger/AutocompleteTriggerDataAttributes.mjs
var AutocompleteTriggerDataAttributes_exports = {};
__export(AutocompleteTriggerDataAttributes_exports, {
  dirty: () => dirty4,
  disabled: () => disabled11,
  filled: () => filled4,
  focused: () => focused4,
  invalid: () => invalid4,
  listEmpty: () => listEmpty4,
  popupOpen: () => popupOpen5,
  popupSide: () => popupSide4,
  pressed: () => pressed4,
  readonly: () => readonly4,
  required: () => required3,
  touched: () => touched4,
  valid: () => valid4
});
var popupOpen5 = CommonTriggerDataAttributes_exports.popupOpen;
var pressed4 = CommonTriggerDataAttributes_exports.pressed;
var disabled11 = "data-disabled";
var readonly4 = "data-readonly";
var popupSide4 = "data-popup-side";
var required3 = "data-required";
var valid4 = "data-valid";
var invalid4 = "data-invalid";
var touched4 = "data-touched";
var dirty4 = "data-dirty";
var filled4 = "data-filled";
var focused4 = "data-focused";
var listEmpty4 = "data-list-empty";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/autocomplete/input-group/AutocompleteInputGroupDataAttributes.mjs
var AutocompleteInputGroupDataAttributes_exports = {};
__export(AutocompleteInputGroupDataAttributes_exports, {
  dirty: () => dirty5,
  disabled: () => disabled12,
  filled: () => filled5,
  focused: () => focused5,
  invalid: () => invalid5,
  listEmpty: () => listEmpty5,
  popupOpen: () => popupOpen6,
  popupSide: () => popupSide5,
  pressed: () => pressed5,
  readonly: () => readonly5,
  touched: () => touched5,
  valid: () => valid5
});
var popupOpen6 = "data-popup-open";
var pressed5 = "data-pressed";
var disabled12 = "data-disabled";
var readonly5 = "data-readonly";
var popupSide5 = "data-popup-side";
var valid5 = "data-valid";
var invalid5 = "data-invalid";
var touched5 = "data-touched";
var dirty5 = "data-dirty";
var filled5 = "data-filled";
var focused5 = "data-focused";
var listEmpty5 = "data-list-empty";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/autocomplete/clear/AutocompleteClearDataAttributes.mjs
var AutocompleteClearDataAttributes_exports = {};
__export(AutocompleteClearDataAttributes_exports, {
  disabled: () => disabled5,
  endingStyle: () => endingStyle4,
  popupOpen: () => popupOpen4,
  startingStyle: () => startingStyle4,
  visible: () => visible
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/autocomplete/item/AutocompleteItemDataAttributes.mjs
var AutocompleteItemDataAttributes_exports = {};
__export(AutocompleteItemDataAttributes_exports, {
  disabled: () => disabled13,
  highlighted: () => highlighted2
});
var highlighted2 = highlighted;
var disabled13 = disabled4;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/avatar/index.parts.mjs
var index_parts_exports4 = {};
__export(index_parts_exports4, {
  Fallback: () => AvatarFallback,
  Image: () => AvatarImage,
  Root: () => AvatarRoot
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/avatar/root/AvatarRoot.mjs
var React48 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/avatar/root/AvatarRootContext.mjs
var React47 = __toESM(require_react(), 1);
var AvatarRootContext = React47.createContext(void 0);
if (true) AvatarRootContext.displayName = "AvatarRootContext";
function useAvatarRootContext() {
  const context = React47.useContext(AvatarRootContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: AvatarRootContext is missing. Avatar parts must be placed within <Avatar.Root>." : formatErrorMessage_default(13));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/avatar/root/stateAttributesMapping.mjs
var avatarStateAttributesMapping = {
  imageLoadingStatus: () => null
};

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/avatar/root/AvatarRoot.mjs
var import_jsx_runtime22 = __toESM(require_jsx_runtime(), 1);
var AvatarRoot = React48.forwardRef(function AvatarRoot2(componentProps, forwardedRef) {
  const {
    className,
    render,
    style,
    ...elementProps
  } = componentProps;
  const [imageLoadingStatus, setImageLoadingStatus] = React48.useState("idle");
  const state = {
    imageLoadingStatus
  };
  const contextValue = React48.useMemo(() => ({
    imageLoadingStatus,
    setImageLoadingStatus
  }), [imageLoadingStatus, setImageLoadingStatus]);
  const element = useRenderElement("span", componentProps, {
    state,
    ref: forwardedRef,
    props: elementProps,
    stateAttributesMapping: avatarStateAttributesMapping
  });
  return (0, import_jsx_runtime22.jsx)(AvatarRootContext.Provider, {
    value: contextValue,
    children: element
  });
});
if (true) AvatarRoot.displayName = "AvatarRoot";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/avatar/image/AvatarImage.mjs
var React50 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/avatar/image/useImageLoadingStatus.mjs
var React49 = __toESM(require_react(), 1);
function useImageLoadingStatus(src, {
  referrerPolicy,
  crossOrigin,
  sizes,
  srcSet
}, enabled) {
  const state = React49.useState("idle");
  const setLoadingStatus = state[1];
  useIsoLayoutEffect(() => {
    if (!enabled) {
      return NOOP;
    }
    if (!src && !srcSet) {
      setLoadingStatus("error");
      return NOOP;
    }
    let isMounted = true;
    const image = new window.Image();
    const updateStatus = (status) => () => {
      if (!isMounted) {
        return;
      }
      setLoadingStatus(status);
    };
    setLoadingStatus("loading");
    image.onload = updateStatus("loaded");
    image.onerror = updateStatus("error");
    if (referrerPolicy) {
      image.referrerPolicy = referrerPolicy;
    }
    image.crossOrigin = crossOrigin ?? null;
    if (sizes) {
      image.sizes = sizes;
    }
    if (srcSet) {
      image.srcset = srcSet;
    }
    if (src) {
      image.src = src;
    }
    if (image.complete) {
      setLoadingStatus(image.naturalWidth > 0 ? "loaded" : "error");
    }
    return () => {
      isMounted = false;
    };
  }, [enabled, src, srcSet, sizes, crossOrigin, referrerPolicy, setLoadingStatus]);
  return state;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/avatar/image/AvatarImage.mjs
var stateAttributesMapping5 = {
  ...avatarStateAttributesMapping,
  ...transitionStatusMapping
};
var AvatarImage = React50.forwardRef(function AvatarImage2(componentProps, forwardedRef) {
  const {
    className,
    render,
    onLoadingStatusChange: onLoadingStatusChangeProp,
    keepMounted = false,
    style,
    // Split out so they can be applied after every other prop. React 17 and 18 set attributes in
    // props order, and Safari and Firefox start fetching as soon as `src` lands, ignoring a
    // `loading` or `srcSet` that arrives after it. React 19 orders these itself.
    sizes,
    srcSet,
    src,
    ...elementProps
  } = componentProps;
  const {
    setImageLoadingStatus: setRootImageLoadingStatus
  } = useAvatarRootContext();
  const [imageLoadingStatus, setImageLoadingStatus] = useImageLoadingStatus(src, componentProps, !keepMounted);
  const isVisible = imageLoadingStatus === "loaded";
  const {
    mounted,
    transitionStatus,
    setMounted
  } = useTransitionStatus(isVisible);
  const imageRef = React50.useRef(null);
  const initialCommitRef = React50.useRef(true);
  useIsoLayoutEffect(() => {
    if (!keepMounted) {
      return;
    }
    const isInitialCommit = initialCommitRef.current;
    initialCommitRef.current = false;
    const image = imageRef.current;
    if (!image) {
      return;
    }
    if (!image.complete) {
      setImageLoadingStatus("loading");
      return;
    }
    const status = image.naturalWidth > 0 ? "loaded" : "error";
    setImageLoadingStatus(status);
    if (status === "loaded" && isInitialCommit) {
      setMounted(true);
    }
  }, [keepMounted, src, srcSet, sizes, elementProps.crossOrigin, elementProps.referrerPolicy, render, setImageLoadingStatus, setMounted]);
  const renderedStatusProps = keepMounted ? {
    // Presence no longer implies the image loaded, so the not-loaded states need their own
    // styling hooks. Scoped to `keepMounted` so the default mode, where the element only
    // exists once loaded, doesn't pick them up while it animates out.
    "data-loading": imageLoadingStatus === "loading" ? "" : void 0,
    "data-error": imageLoadingStatus === "error" ? "" : void 0,
    // Until the image is displayable, the fallback owns the accessible name; without this
    // both would be exposed to assistive technology at once (including in server HTML).
    "aria-hidden": imageLoadingStatus !== "loaded" || void 0,
    onLoad() {
      setImageLoadingStatus("loaded");
    },
    onError() {
      setImageLoadingStatus("error");
    }
  } : void 0;
  const handleLoadingStatusChange = useStableCallback((status) => {
    onLoadingStatusChangeProp == null ? void 0 : onLoadingStatusChangeProp(status);
    setRootImageLoadingStatus(status);
  });
  useIsoLayoutEffect(() => {
    if (imageLoadingStatus !== "idle") {
      handleLoadingStatusChange(imageLoadingStatus);
    }
  }, [imageLoadingStatus, handleLoadingStatusChange]);
  useIsoLayoutEffect(() => {
    return () => setRootImageLoadingStatus("idle");
  }, [setRootImageLoadingStatus]);
  useOpenChangeComplete({
    enabled: !isVisible,
    open: isVisible,
    ref: imageRef,
    onComplete() {
      if (!isVisible) {
        setMounted(false);
      }
    }
  });
  const state = {
    imageLoadingStatus,
    // The element never unmounts with `keepMounted`, so an exit transition would play and then
    // reverse itself once the status is cleared. `data-loading`/`data-error` cover that state.
    transitionStatus: keepMounted && transitionStatus === "ending" ? void 0 : transitionStatus
  };
  const shouldRender = keepMounted || mounted;
  const sourceProps = {};
  if (sizes !== void 0) {
    sourceProps.sizes = sizes;
  }
  if (srcSet !== void 0) {
    sourceProps.srcSet = srcSet;
  }
  if (src !== void 0) {
    sourceProps.src = src;
  }
  const element = useRenderElement("img", componentProps, {
    state,
    ref: [forwardedRef, imageRef],
    props: [renderedStatusProps, elementProps, sourceProps],
    stateAttributesMapping: stateAttributesMapping5,
    enabled: shouldRender
  });
  if (!shouldRender) {
    return null;
  }
  return element;
});
if (true) AvatarImage.displayName = "AvatarImage";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/avatar/fallback/AvatarFallback.mjs
var React51 = __toESM(require_react(), 1);
var AvatarFallback = React51.forwardRef(function AvatarFallback2(componentProps, forwardedRef) {
  const {
    className,
    render,
    delay = 0,
    style,
    ...elementProps
  } = componentProps;
  const {
    imageLoadingStatus
  } = useAvatarRootContext();
  const [delayPassed, setDelayPassed] = React51.useState(delay === 0);
  const timeout = useTimeout();
  React51.useEffect(() => {
    if (delay > 0) {
      timeout.start(delay, () => setDelayPassed(true));
    } else {
      setDelayPassed(true);
    }
    return timeout.clear;
  }, [timeout, delay]);
  const state = {
    imageLoadingStatus
  };
  const element = useRenderElement("span", componentProps, {
    state,
    ref: forwardedRef,
    props: elementProps,
    stateAttributesMapping: avatarStateAttributesMapping,
    enabled: imageLoadingStatus !== "loaded" && (delay === 0 || delayPassed)
  });
  return element;
});
if (true) AvatarFallback.displayName = "AvatarFallback";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/avatar/image/AvatarImageDataAttributes.mjs
var AvatarImageDataAttributes_exports = {};
__export(AvatarImageDataAttributes_exports, {
  endingStyle: () => endingStyle6,
  error: () => error2,
  loading: () => loading,
  startingStyle: () => startingStyle6
});
var loading = "data-loading";
var error2 = "data-error";
var startingStyle6 = TransitionStatusDataAttributes_exports.startingStyle;
var endingStyle6 = TransitionStatusDataAttributes_exports.endingStyle;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/checkbox-group/CheckboxGroup.mjs
var React53 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/checkbox-group/useCheckboxGroupParent.mjs
var React52 = __toESM(require_react(), 1);
function useCheckboxGroupParent(params) {
  const {
    allValues = EMPTY_ARRAY,
    value,
    onValueChange: onValueChangeProp
  } = params;
  const uncontrolledStateRef = React52.useRef(value);
  const disabledStatesRef = React52.useRef(/* @__PURE__ */ new Map());
  const [status, setStatus] = React52.useState("mixed");
  const [childIdsState, setChildIdsState] = React52.useState(() => ({
    registry: /* @__PURE__ */ new Map()
  }));
  const checked = value.length === allValues.length;
  const indeterminate6 = value.length !== allValues.length && value.length > 0;
  const onValueChange = useStableCallback(onValueChangeProp);
  const registerChildId = useStableCallback((childValue, childId) => {
    const childIds = childIdsState.registry;
    childIds.set(childValue, (childIds.get(childValue) ?? EMPTY_ARRAY).concat(childId));
    setChildIdsState({
      registry: childIds
    });
    return () => {
      const nextIds = (childIds.get(childValue) ?? EMPTY_ARRAY).filter((id) => id !== childId);
      if (nextIds.length === 0) {
        childIds.delete(childValue);
      } else {
        childIds.set(childValue, nextIds);
      }
      setChildIdsState({
        registry: childIds
      });
    };
  });
  const getParentProps = React52.useCallback(() => ({
    indeterminate: indeterminate6,
    checked,
    // Children report their own rendered id, so a custom `id` survives and no unmounted
    // element is named.
    "aria-controls": allValues.flatMap((v) => childIdsState.registry.get(v) ?? EMPTY_ARRAY).join(" ") || void 0,
    onCheckedChange(_, eventDetails) {
      const uncontrolledState = uncontrolledStateRef.current;
      const none = allValues.filter((v) => disabledStatesRef.current.get(v) && uncontrolledState.includes(v));
      const all = allValues.filter((v) => !disabledStatesRef.current.get(v) || uncontrolledState.includes(v));
      const allOnOrOff = uncontrolledState.length === all.length || uncontrolledState.length === 0;
      if (allOnOrOff) {
        if (value.length === all.length) {
          onValueChange(none, eventDetails);
        } else {
          onValueChange(all, eventDetails);
        }
        return;
      }
      let nextStatus = "mixed";
      let nextValue = uncontrolledState;
      if (status === "mixed") {
        nextStatus = "on";
        nextValue = all;
      } else if (status === "on") {
        nextStatus = "off";
        nextValue = none;
      }
      onValueChange(nextValue, eventDetails);
      if (!eventDetails.isCanceled) {
        setStatus(nextStatus);
      }
    }
  }), [allValues, checked, childIdsState, indeterminate6, onValueChange, status, value.length]);
  const getChildProps = React52.useCallback((childValue) => ({
    checked: value.includes(childValue),
    onCheckedChange(nextChecked, eventDetails) {
      const newValue = value.slice();
      if (nextChecked) {
        newValue.push(childValue);
      } else {
        newValue.splice(newValue.indexOf(childValue), 1);
      }
      onValueChange(newValue, eventDetails);
      if (!eventDetails.isCanceled) {
        uncontrolledStateRef.current = newValue;
        setStatus("mixed");
      }
    }
  }), [onValueChange, value]);
  return React52.useMemo(() => ({
    getParentProps,
    getChildProps,
    registerChildId,
    disabledStatesRef
  }), [getParentProps, getChildProps, registerChildId]);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/checkbox-group/CheckboxGroup.mjs
var import_jsx_runtime23 = __toESM(require_jsx_runtime(), 1);
var CheckboxGroup = React53.forwardRef(function CheckboxGroup2(componentProps, forwardedRef) {
  const {
    allValues,
    className,
    defaultValue: defaultValueProp,
    disabled: disabledProp = false,
    id: idProp,
    onValueChange,
    render,
    value: externalValue,
    style,
    ...elementProps
  } = componentProps;
  const {
    disabled: fieldDisabled,
    name: fieldName,
    state: fieldState,
    validation,
    setFilled,
    setDirty,
    validityData
  } = useFieldRootContext();
  const {
    labelId,
    registerControlId,
    getDescriptionProps
  } = useLabelableContext();
  const {
    clearErrors,
    elementRef
  } = useFormContext();
  const disabled39 = fieldDisabled || disabledProp;
  const defaultValue = defaultValueProp ?? EMPTY_ARRAY;
  const [value, setValueUnwrapped] = useControlled({
    controlled: externalValue,
    default: defaultValue,
    name: "CheckboxGroup",
    state: "value"
  });
  const setValue = useStableCallback((v, eventDetails) => {
    onValueChange == null ? void 0 : onValueChange(v, eventDetails);
    if (eventDetails.isCanceled) {
      return;
    }
    setValueUnwrapped(v);
  });
  const parent = useCheckboxGroupParent({
    allValues,
    value,
    onValueChange: setValue
  });
  useLabelableId({
    id: null
  });
  const id = useBaseUiId(idProp);
  const getInputControl = validation.getInputControl;
  const controlRef = React53.useMemo(() => ({
    get current() {
      return getInputControl();
    }
  }), [getInputControl]);
  const getFormValue = useStableCallback(() => {
    const formElement = elementRef.current;
    if (!formElement) {
      return value;
    }
    const successfulValues = /* @__PURE__ */ new Set();
    for (const [input, registration] of validation.registeredInputs) {
      if (registration.value !== void 0 && input.checked && isEligibleInput(input, formElement)) {
        successfulValues.add(registration.value);
      }
    }
    return value.filter((inputValue) => successfulValues.has(inputValue));
  });
  useRegisterFieldControl(controlRef, id, value, getFormValue, !!fieldName && !disabled39, fieldName);
  useIsoLayoutEffect(() => {
    setFilled(value.length > 0);
  }, [value, setFilled]);
  useValueChanged(value, () => {
    if (fieldName) {
      clearErrors(fieldName);
    }
    const initialValue = Array.isArray(validityData.initialValue) ? validityData.initialValue : EMPTY_ARRAY;
    setDirty(!areArraysEqual(value, initialValue));
    validation.change(value);
  });
  const state = {
    ...fieldState,
    disabled: disabled39
  };
  const contextValue = React53.useMemo(() => ({
    allValues,
    value,
    setValue,
    parent,
    disabled: disabled39,
    validation,
    registerControlId
  }), [allValues, value, setValue, parent, disabled39, validation, registerControlId]);
  const element = useRenderElement("div", componentProps, {
    state,
    ref: forwardedRef,
    props: [{
      id: idProp,
      role: "group",
      "aria-labelledby": labelId
    }, elementProps, getDescriptionProps],
    stateAttributesMapping: fieldValidityMapping
  });
  return (0, import_jsx_runtime23.jsx)(CheckboxGroupContext.Provider, {
    value: contextValue,
    children: element
  });
});
if (true) CheckboxGroup.displayName = "CheckboxGroup";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/checkbox-group/CheckboxGroupDataAttributes.mjs
var CheckboxGroupDataAttributes_exports = {};
__export(CheckboxGroupDataAttributes_exports, {
  disabled: () => disabled14
});
var disabled14 = "data-disabled";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/csp-provider/CSPProvider.mjs
var React54 = __toESM(require_react(), 1);
var import_jsx_runtime24 = __toESM(require_jsx_runtime(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/index.parts.mjs
var index_parts_exports5 = {};
__export(index_parts_exports5, {
  Backdrop: () => DrawerBackdrop,
  Close: () => DrawerClose,
  Content: () => DrawerContent,
  Description: () => DrawerDescription,
  Handle: () => DrawerHandle,
  Indent: () => DrawerIndent,
  IndentBackground: () => DrawerIndentBackground,
  Popup: () => DrawerPopup,
  Portal: () => DrawerPortal,
  Provider: () => DrawerProvider,
  Root: () => DrawerRoot,
  SwipeArea: () => DrawerSwipeArea,
  Title: () => DrawerTitle,
  Trigger: () => DrawerTrigger,
  Viewport: () => DrawerViewport,
  VirtualKeyboardProvider: () => DrawerVirtualKeyboardProvider,
  createHandle: () => createDrawerHandle
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/backdrop/DrawerBackdrop.mjs
var React55 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/popup/DrawerPopupCssVars.mjs
var DrawerPopupCssVars_exports = {};
__export(DrawerPopupCssVars_exports, {
  frontmostHeight: () => frontmostHeight,
  height: () => height,
  nestedDrawers: () => nestedDrawers,
  snapPointOffset: () => snapPointOffset,
  swipeMovementX: () => swipeMovementX,
  swipeMovementY: () => swipeMovementY,
  swipeStrength: () => swipeStrength
});
var nestedDrawers = "--nested-drawers";
var height = "--drawer-height";
var frontmostHeight = "--drawer-frontmost-height";
var swipeMovementX = "--drawer-swipe-movement-x";
var swipeMovementY = "--drawer-swipe-movement-y";
var snapPointOffset = "--drawer-snap-point-offset";
var swipeStrength = "--drawer-swipe-strength";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/backdrop/DrawerBackdropCssVars.mjs
var DrawerBackdropCssVars_exports = {};
__export(DrawerBackdropCssVars_exports, {
  swipeProgress: () => swipeProgress
});
var swipeProgress = "--drawer-swipe-progress";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/backdrop/DrawerBackdrop.mjs
var DrawerBackdrop = React55.forwardRef(function DrawerBackdrop2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    forceRender = false,
    ...elementProps
  } = componentProps;
  const store = useDialogRootContext();
  const open21 = store.useState("open");
  const nested2 = store.useState("nested");
  const mounted = store.useState("mounted");
  const transitionStatus = store.useState("transitionStatus");
  const state = {
    open: open21,
    transitionStatus
  };
  return useRenderElement("div", componentProps, {
    state,
    ref: [store.context.backdropRef, forwardedRef],
    stateAttributesMapping: popupTransitionStateMapping,
    props: [{
      role: "presentation",
      hidden: !mounted,
      style: {
        pointerEvents: !open21 ? "none" : void 0,
        userSelect: "none",
        WebkitUserSelect: "none",
        [swipeProgress]: "0",
        [swipeStrength]: "1"
      }
    }, elementProps],
    enabled: forceRender || !nested2
  });
});
if (true) DrawerBackdrop.displayName = "DrawerBackdrop";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/close/DrawerClose.mjs
var DrawerClose = DialogClose;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/content/DrawerContent.mjs
var React56 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/content/drawerContentAttribute.mjs
var DRAWER_CONTENT_ATTRIBUTE = "data-drawer-content";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/content/DrawerContent.mjs
var DrawerContent = React56.forwardRef(function DrawerContent2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  useDialogRootContext();
  return useRenderElement("div", componentProps, {
    ref: forwardedRef,
    props: [{
      [DRAWER_CONTENT_ATTRIBUTE]: ""
    }, elementProps]
  });
});
if (true) DrawerContent.displayName = "DrawerContent";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/description/DrawerDescription.mjs
var DrawerDescription = DialogDescription;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/indent/DrawerIndent.mjs
var React58 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/provider/DrawerProviderContext.mjs
var React57 = __toESM(require_react(), 1);
var DrawerProviderContext = React57.createContext(void 0);
if (true) DrawerProviderContext.displayName = "DrawerProviderContext";
function useDrawerProviderContext() {
  return React57.useContext(DrawerProviderContext);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/indent/DrawerIndent.mjs
var stateAttributesMapping6 = {
  active(value) {
    if (value) {
      return {
        "data-active": ""
      };
    }
    return {
      "data-inactive": ""
    };
  }
};
var DrawerIndent = React58.forwardRef(function DrawerIndent2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const providerContext = useDrawerProviderContext();
  const active2 = (providerContext == null ? void 0 : providerContext.active) ?? false;
  const visualStateStore = providerContext == null ? void 0 : providerContext.visualStateStore;
  const indentRef = React58.useRef(null);
  useIsoLayoutEffect(() => {
    const element = indentRef.current;
    if (!element || !visualStateStore) {
      return void 0;
    }
    const syncVisualState = () => {
      const {
        swipeProgress: swipeProgress2,
        frontmostHeight: frontmostHeight2
      } = visualStateStore.getSnapshot();
      if (swipeProgress2 <= 0) {
        element.style.setProperty(swipeProgress, "0");
      } else {
        element.style.setProperty(swipeProgress, `${swipeProgress2}`);
      }
      if (frontmostHeight2 <= 0) {
        element.style.removeProperty(height);
      } else {
        element.style.setProperty(height, `${frontmostHeight2}px`);
      }
    };
    syncVisualState();
    const unsubscribe = visualStateStore.subscribe(syncVisualState);
    return () => {
      unsubscribe();
      element.style.setProperty(swipeProgress, "0");
      element.style.removeProperty(height);
    };
  }, [visualStateStore]);
  const state = {
    active: active2
  };
  return useRenderElement("div", componentProps, {
    ref: [forwardedRef, indentRef],
    state,
    props: [{
      style: {
        [swipeProgress]: "0"
      }
    }, elementProps],
    stateAttributesMapping: stateAttributesMapping6
  });
});
if (true) DrawerIndent.displayName = "DrawerIndent";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/indent-background/DrawerIndentBackground.mjs
var React59 = __toESM(require_react(), 1);
var stateAttributesMapping7 = {
  active(value) {
    if (value) {
      return {
        "data-active": ""
      };
    }
    return {
      "data-inactive": ""
    };
  }
};
var DrawerIndentBackground = React59.forwardRef(function DrawerIndentBackground2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const providerContext = useDrawerProviderContext();
  const active2 = (providerContext == null ? void 0 : providerContext.active) ?? false;
  const state = {
    active: active2
  };
  return useRenderElement("div", componentProps, {
    ref: forwardedRef,
    state,
    props: elementProps,
    stateAttributesMapping: stateAttributesMapping7
  });
});
if (true) DrawerIndentBackground.displayName = "DrawerIndentBackground";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/popup/DrawerPopup.mjs
var React63 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/popup/DrawerPopupDataAttributes.mjs
var DrawerPopupDataAttributes_exports = {};
__export(DrawerPopupDataAttributes_exports, {
  closed: () => closed5,
  endingStyle: () => endingStyle7,
  expanded: () => expanded,
  nestedDrawerOpen: () => nestedDrawerOpen,
  nestedDrawerSwiping: () => nestedDrawerSwiping,
  open: () => open8,
  startingStyle: () => startingStyle7,
  swipeDirection: () => swipeDirection,
  swipeDismiss: () => swipeDismiss,
  swiping: () => swiping
});
var open8 = CommonPopupDataAttributes_exports.open;
var closed5 = CommonPopupDataAttributes_exports.closed;
var startingStyle7 = CommonPopupDataAttributes_exports.startingStyle;
var endingStyle7 = CommonPopupDataAttributes_exports.endingStyle;
var expanded = "data-expanded";
var nestedDrawerOpen = "data-nested-drawer-open";
var nestedDrawerSwiping = "data-nested-drawer-swiping";
var swipeDismiss = "data-swipe-dismiss";
var swipeDirection = "data-swipe-direction";
var swiping = "data-swiping";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/root/DrawerRootContext.mjs
var React60 = __toESM(require_react(), 1);
var DrawerRootContext = React60.createContext(void 0);
if (true) DrawerRootContext.displayName = "DrawerRootContext";
function useDrawerRootContext(optional) {
  const drawerRootContext = React60.useContext(DrawerRootContext);
  if (optional !== true && drawerRootContext === void 0) {
    throw new Error(true ? "Base UI: DrawerRootContext is missing. Drawer parts must be placed within <Drawer.Root>." : formatErrorMessage_default(90));
  }
  return drawerRootContext;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/root/useDrawerSnapPoints.mjs
var React61 = __toESM(require_react(), 1);
function getSnapPointSwipeMovement(baseOffset, movementValue) {
  const nextOffset = baseOffset + movementValue;
  if (nextOffset >= 0) {
    return movementValue;
  }
  return -Math.sqrt(-nextOffset) - baseOffset;
}
function resolveSnapPointValue(snapPoint, viewportHeight, rootFontSize) {
  if (!Number.isFinite(viewportHeight) || viewportHeight <= 0) {
    return null;
  }
  if (typeof snapPoint === "number") {
    if (!Number.isFinite(snapPoint)) {
      return null;
    }
    if (snapPoint <= 1) {
      return clamp(snapPoint, 0, 1) * viewportHeight;
    }
    return snapPoint;
  }
  const trimmed = snapPoint.trim();
  if (trimmed.endsWith("px")) {
    const value = Number.parseFloat(trimmed);
    return Number.isFinite(value) ? value : null;
  }
  if (trimmed.endsWith("rem")) {
    const value = Number.parseFloat(trimmed);
    return Number.isFinite(value) ? value * rootFontSize : null;
  }
  return null;
}
function closestSnapPointIndex(values, target) {
  let closestIndex = -1;
  let closestDistance = Infinity;
  for (let index6 = 0; index6 < values.length; index6 += 1) {
    const distance = Math.abs(values[index6] - target);
    if (distance < closestDistance) {
      closestDistance = distance;
      closestIndex = index6;
    }
  }
  return closestIndex;
}
function useDrawerSnapPoints() {
  const store = useDialogRootContext();
  const {
    snapPoints,
    activeSnapPoint,
    setActiveSnapPoint,
    popupHeight: popupHeight3
  } = useDrawerRootContext();
  const viewportElement = store.useState("viewportElement");
  const [viewportHeight, setViewportHeight] = React61.useState(0);
  const [rootFontSize, setRootFontSize] = React61.useState(16);
  const measureViewportHeight = useStableCallback(() => {
    const doc = ownerDocument(viewportElement);
    const html = doc.documentElement;
    setViewportHeight(viewportElement ? viewportElement.offsetHeight : html.clientHeight);
    const fontSize = parseFloat(getComputedStyle(html).fontSize);
    if (Number.isFinite(fontSize)) {
      setRootFontSize(fontSize);
    }
  });
  useIsoLayoutEffect(() => {
    measureViewportHeight();
    if (!viewportElement || typeof ResizeObserver !== "function") {
      return void 0;
    }
    const resizeObserver = new ResizeObserver(measureViewportHeight);
    resizeObserver.observe(viewportElement);
    return () => {
      resizeObserver.disconnect();
    };
  }, [measureViewportHeight, viewportElement]);
  const resolvedSnapPoints = React61.useMemo(() => {
    if (!snapPoints || snapPoints.length === 0 || viewportHeight <= 0 || popupHeight3 <= 0) {
      return [];
    }
    const maxHeight = Math.min(popupHeight3, viewportHeight);
    const resolved = snapPoints.map((value) => {
      const resolvedHeight = resolveSnapPointValue(value, viewportHeight, rootFontSize);
      if (resolvedHeight === null) {
        return null;
      }
      const clampedHeight = clamp(resolvedHeight, 0, maxHeight);
      return {
        value,
        height: clampedHeight,
        offset: Math.max(0, popupHeight3 - clampedHeight)
      };
    }).filter((point) => Boolean(point));
    if (resolved.length <= 1) {
      return resolved;
    }
    const deduped = [];
    const seenHeights = [];
    for (let index6 = resolved.length - 1; index6 >= 0; index6 -= 1) {
      const point = resolved[index6];
      const isDuplicate = seenHeights.some((height2) => Math.abs(height2 - point.height) <= 1);
      if (isDuplicate) {
        continue;
      }
      seenHeights.push(point.height);
      deduped.push(point);
    }
    deduped.reverse();
    return deduped;
  }, [popupHeight3, rootFontSize, snapPoints, viewportHeight]);
  const resolvedActiveSnapPoint = React61.useMemo(() => {
    if (activeSnapPoint === null) {
      return void 0;
    }
    const exactMatch = resolvedSnapPoints.find((point) => Object.is(point.value, activeSnapPoint));
    if (exactMatch) {
      return exactMatch;
    }
    const maxHeight = Math.min(popupHeight3, viewportHeight);
    const resolvedHeight = resolveSnapPointValue(activeSnapPoint, viewportHeight, rootFontSize);
    if (resolvedHeight === null) {
      return void 0;
    }
    const clampedHeight = clamp(resolvedHeight, 0, maxHeight);
    return resolvedSnapPoints[closestSnapPointIndex(resolvedSnapPoints.map((point) => point.height), clampedHeight)];
  }, [activeSnapPoint, popupHeight3, resolvedSnapPoints, rootFontSize, viewportHeight]);
  return {
    snapPoints,
    activeSnapPoint,
    setActiveSnapPoint,
    popupHeight: popupHeight3,
    viewportHeight,
    resolvedSnapPoints,
    activeSnapPointOffset: (resolvedActiveSnapPoint == null ? void 0 : resolvedActiveSnapPoint.offset) ?? null
  };
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/viewport/DrawerViewportContext.mjs
var React62 = __toESM(require_react(), 1);
var DrawerViewportContext = React62.createContext(null);
if (true) DrawerViewportContext.displayName = "DrawerViewportContext";
function useDrawerViewportContext() {
  return React62.useContext(DrawerViewportContext);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/popup/DrawerPopup.mjs
var import_jsx_runtime25 = __toESM(require_jsx_runtime(), 1);
var drawerSwipeVarsRegistered = false;
function removeCSSVariableInheritance() {
  if (drawerSwipeVarsRegistered) {
    return;
  }
  if (typeof CSS !== "undefined" && "registerProperty" in CSS) {
    [swipeMovementX, swipeMovementY, snapPointOffset].forEach((name) => {
      try {
        CSS.registerProperty({
          name,
          syntax: "<length>",
          inherits: false,
          initialValue: "0px"
        });
      } catch {
      }
    });
    [{
      name: swipeProgress,
      initialValue: "0"
    }, {
      name: swipeStrength,
      initialValue: "1"
    }].forEach(({
      name,
      initialValue
    }) => {
      try {
        CSS.registerProperty({
          name,
          syntax: "<number>",
          inherits: false,
          initialValue
        });
      } catch {
      }
    });
  }
  drawerSwipeVarsRegistered = true;
}
var stateAttributesMapping8 = {
  ...popupTransitionStateMapping,
  expanded(value) {
    return value ? {
      [expanded]: ""
    } : null;
  },
  nestedDrawerOpen(value) {
    return value ? {
      [nestedDrawerOpen]: ""
    } : null;
  },
  nestedDrawerSwiping(value) {
    return value ? {
      [nestedDrawerSwiping]: ""
    } : null;
  },
  swipeDirection(value) {
    return {
      [swipeDirection]: value
    };
  },
  swiping(value) {
    return value ? {
      [swiping]: ""
    } : null;
  }
};
var DrawerPopup = React63.forwardRef(function DrawerPopup2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    finalFocus,
    initialFocus,
    ...elementProps
  } = componentProps;
  const store = useDialogRootContext();
  const popupRef = store.context.popupRef;
  const {
    swipeDirection: swipeDirection3,
    frontmostHeight: frontmostHeight2,
    hasNestedDrawer,
    nestedSwiping,
    nestedSwipeProgressStore,
    onPopupHeightChange,
    notifyParentFrontmostHeight,
    notifyParentHasNestedDrawer
  } = useDrawerRootContext();
  const descriptionElementId = store.useState("descriptionElementId");
  const disablePointerDismissal = store.useState("disablePointerDismissal");
  const floatingRootContext = store.useState("floatingRootContext");
  const rootPopupProps = store.useState("popupProps");
  const modal2 = store.useState("modal");
  const mounted = store.useState("mounted");
  const nested2 = store.useState("nested");
  const nestedOpenDrawerCount = store.useState("nestedOpenDrawerCount");
  const transitionStatus = store.useState("transitionStatus");
  const open21 = store.useState("open");
  const openMethod = store.useState("openMethod");
  const titleElementId = store.useState("titleElementId");
  const role = store.useState("role");
  const floatingId = floatingRootContext.useState("floatingId");
  const popupId = elementProps.id ?? floatingId;
  const swipe = useDrawerViewportContext();
  useDialogPortalContext();
  const {
    snapPoints,
    activeSnapPoint,
    activeSnapPointOffset
  } = useDrawerSnapPoints();
  const nestedDrawerOpen2 = nestedOpenDrawerCount > 0;
  const swiping3 = (swipe == null ? void 0 : swipe.swiping) ?? false;
  const swipeStrength2 = (swipe == null ? void 0 : swipe.swipeStrength) ?? null;
  const [popupHeight3, setPopupHeight] = React63.useState(0);
  const popupHeightRef = React63.useRef(0);
  if (true) {
    React63.useEffect(() => {
      var _a, _b;
      if (swipe) {
        return;
      }
      const ownerStackMessage = ((_b = (_a = SafeReact).captureOwnerStack) == null ? void 0 : _b.call(_a)) || "";
      const message = "<Drawer.Popup> expected to be rendered within <Drawer.Viewport>. Omitting the viewport disables drawer swipe handling and touch scroll locking. Wrap <Drawer.Popup> in <Drawer.Viewport>.";
      error(`${message}${ownerStackMessage}`);
    }, [swipe]);
  }
  const measureHeight = useStableCallback(() => {
    const popupElement = popupRef.current;
    if (!popupElement) {
      return;
    }
    const offsetHeight = popupElement.offsetHeight;
    if (popupHeightRef.current > 0 && frontmostHeight2 > popupHeightRef.current && offsetHeight > popupHeightRef.current) {
      return;
    }
    const keepHeightWhileNested = popupHeightRef.current > 0 && hasNestedDrawer;
    if (keepHeightWhileNested) {
      const oldHeight = popupHeightRef.current;
      setPopupHeight(oldHeight);
      onPopupHeightChange(oldHeight);
      return;
    }
    const nextHeight = offsetHeight;
    if (nextHeight === popupHeightRef.current) {
      return;
    }
    popupHeightRef.current = nextHeight;
    setPopupHeight(nextHeight);
    onPopupHeightChange(nextHeight);
  });
  useIsoLayoutEffect(() => {
    if (!mounted) {
      popupHeightRef.current = 0;
      setPopupHeight(0);
      onPopupHeightChange(0);
      return void 0;
    }
    const popupElement = popupRef.current;
    if (!popupElement) {
      return void 0;
    }
    removeCSSVariableInheritance();
    measureHeight();
    if (typeof ResizeObserver !== "function") {
      return void 0;
    }
    const resizeObserver = new ResizeObserver(measureHeight);
    resizeObserver.observe(popupElement);
    return () => {
      resizeObserver.disconnect();
    };
  }, [measureHeight, mounted, nestedDrawerOpen2, onPopupHeightChange, popupRef]);
  useIsoLayoutEffect(() => {
    const syncNestedSwipeProgress = () => {
      const popupElement2 = popupRef.current;
      if (!popupElement2) {
        return;
      }
      const progress = nestedSwipeProgressStore.getSnapshot();
      if (progress > 0) {
        popupElement2.style.setProperty(swipeProgress, `${progress}`);
      } else {
        popupElement2.style.setProperty(swipeProgress, "0");
      }
    };
    syncNestedSwipeProgress();
    const unsubscribe = nestedSwipeProgressStore.subscribe(syncNestedSwipeProgress);
    const popupElement = popupRef.current;
    return () => {
      unsubscribe();
      if (popupElement) {
        popupElement.style.setProperty(swipeProgress, "0");
      }
    };
  }, [nestedSwipeProgressStore, popupRef]);
  useIsoLayoutEffect(() => {
    if (!open21) {
      return void 0;
    }
    notifyParentFrontmostHeight == null ? void 0 : notifyParentFrontmostHeight(frontmostHeight2);
    return () => {
      notifyParentFrontmostHeight == null ? void 0 : notifyParentFrontmostHeight(0);
    };
  }, [frontmostHeight2, open21, notifyParentFrontmostHeight]);
  useIsoLayoutEffect(() => {
    if (!notifyParentHasNestedDrawer) {
      return void 0;
    }
    const present = open21 || transitionStatus === "ending";
    notifyParentHasNestedDrawer(present);
    return () => {
      notifyParentHasNestedDrawer(false);
    };
  }, [notifyParentHasNestedDrawer, open21, transitionStatus]);
  useOpenChangeComplete({
    open: open21,
    ref: popupRef,
    onComplete() {
      var _a, _b;
      if (open21) {
        (_b = (_a = store.context).onOpenChangeComplete) == null ? void 0 : _b.call(_a, true);
      }
    }
  });
  const resolvedInitialFocus = initialFocus === void 0 ? popupRef : initialFocus;
  const setPopupElement = store.useStateSetter("popupElement");
  const state = {
    open: open21,
    nested: nested2,
    transitionStatus,
    expanded: activeSnapPoint === 1,
    nestedDrawerOpen: nestedDrawerOpen2,
    nestedDrawerSwiping: nestedSwiping,
    swipeDirection: swipeDirection3,
    swiping: swiping3
  };
  let popupHeightCssVarValue;
  const shouldUseAutoHeight = !hasNestedDrawer && transitionStatus !== "ending";
  if (popupHeight3 && !shouldUseAutoHeight) {
    popupHeightCssVarValue = `${popupHeight3}px`;
  }
  const shouldApplySnapPoints = snapPoints && snapPoints.length > 0 && (swipeDirection3 === "down" || swipeDirection3 === "up");
  let snapPointOffsetValue = null;
  if (shouldApplySnapPoints && activeSnapPointOffset !== null) {
    snapPointOffsetValue = swipeDirection3 === "up" ? -activeSnapPointOffset : activeSnapPointOffset;
  }
  let dragStyles = swipe ? swipe.getDragStyles() : EMPTY_OBJECT;
  if (shouldApplySnapPoints && swipeDirection3 === "down") {
    const baseOffset = activeSnapPointOffset ?? 0;
    const movementValue = Number.parseFloat(String(dragStyles[swipeMovementY]));
    if (swiping3 && Number.isFinite(movementValue)) {
      dragStyles = {
        ...dragStyles,
        transform: void 0,
        [swipeMovementY]: `${getSnapPointSwipeMovement(baseOffset, movementValue)}px`
      };
    } else {
      dragStyles = {
        ...dragStyles,
        transform: void 0
      };
    }
  }
  const element = useRenderElement("div", componentProps, {
    state,
    props: [rootPopupProps, {
      id: popupId,
      "aria-labelledby": titleElementId,
      "aria-describedby": descriptionElementId,
      role,
      ...FOCUSABLE_POPUP_PROPS,
      hidden: !mounted,
      onKeyDown(event) {
        if (COMPOSITE_KEYS.has(event.key)) {
          event.stopPropagation();
        }
      },
      style: {
        ...dragStyles,
        [swipeProgress]: "0",
        [nestedDrawers]: nestedOpenDrawerCount,
        [height]: popupHeightCssVarValue,
        [snapPointOffset]: typeof snapPointOffsetValue === "number" ? `${snapPointOffsetValue}px` : "0px",
        [frontmostHeight]: frontmostHeight2 ? `${frontmostHeight2}px` : void 0,
        [swipeStrength]: typeof swipeStrength2 === "number" && Number.isFinite(swipeStrength2) && swipeStrength2 > 0 ? `${swipeStrength2}` : "1"
      }
    }, elementProps],
    ref: [forwardedRef, popupRef, setPopupElement],
    stateAttributesMapping: stateAttributesMapping8
  });
  return (0, import_jsx_runtime25.jsx)(FloatingFocusManager, {
    context: floatingRootContext,
    openInteractionType: openMethod,
    disabled: !mounted,
    closeOnFocusOut: !disablePointerDismissal,
    initialFocus: resolvedInitialFocus,
    returnFocus: finalFocus,
    modal: modal2 !== false,
    restoreFocus: "popup",
    children: element
  });
});
if (true) DrawerPopup.displayName = "DrawerPopup";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/portal/DrawerPortal.mjs
var DrawerPortal = DialogPortal;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/provider/DrawerProvider.mjs
var React64 = __toESM(require_react(), 1);
var import_jsx_runtime26 = __toESM(require_jsx_runtime(), 1);
function DrawerProvider(props) {
  const {
    children
  } = props;
  const openDrawersRef = useRefWithInit(() => /* @__PURE__ */ new Set());
  const [active2, setActive] = React64.useState(false);
  const [visualStateStore] = React64.useState(createVisualStateStore);
  const setDrawerOpen = useStableCallback((drawer, open21) => {
    const openDrawers = openDrawersRef.current;
    if (openDrawers.has(drawer) === open21) {
      return;
    }
    const wasActive = openDrawers.size > 0;
    if (open21) {
      openDrawers.add(drawer);
    } else {
      openDrawers.delete(drawer);
    }
    const isActive = openDrawers.size > 0;
    if (isActive !== wasActive) {
      setActive(isActive);
    }
  });
  const removeDrawer = useStableCallback((drawer) => {
    setDrawerOpen(drawer, false);
  });
  const contextValue = React64.useMemo(() => ({
    setDrawerOpen,
    removeDrawer,
    active: active2,
    visualStateStore
  }), [active2, removeDrawer, setDrawerOpen, visualStateStore]);
  return (0, import_jsx_runtime26.jsx)(DrawerProviderContext.Provider, {
    value: contextValue,
    children
  });
}
function createVisualStateStore() {
  let state = {
    swipeProgress: 0,
    frontmostHeight: 0
  };
  const listeners = /* @__PURE__ */ new Set();
  return {
    getSnapshot: () => state,
    set(nextState) {
      let nextSwipeProgress = state.swipeProgress;
      if (nextState.swipeProgress !== void 0) {
        nextSwipeProgress = Number.isFinite(nextState.swipeProgress) ? nextState.swipeProgress : 0;
      }
      let nextFrontmostHeight = state.frontmostHeight;
      if (nextState.frontmostHeight !== void 0) {
        nextFrontmostHeight = Number.isFinite(nextState.frontmostHeight) ? nextState.frontmostHeight : 0;
      }
      if (nextSwipeProgress === state.swipeProgress && nextFrontmostHeight === state.frontmostHeight) {
        return;
      }
      state = {
        swipeProgress: nextSwipeProgress,
        frontmostHeight: nextFrontmostHeight
      };
      listeners.forEach((listener) => {
        listener();
      });
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    }
  };
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/root/DrawerRoot.mjs
var React65 = __toESM(require_react(), 1);
var import_jsx_runtime27 = __toESM(require_jsx_runtime(), 1);
var _DrawerProviderReport;
var _DrawerProviderReport2;
function DrawerRoot(props) {
  const {
    children,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    onOpenChangeComplete,
    disablePointerDismissal = false,
    modal: modal2 = true,
    actionsRef,
    handle,
    triggerId: triggerIdProp,
    defaultTriggerId: defaultTriggerIdProp = null,
    swipeDirection: swipeDirection3 = "down",
    snapToSequentialPoints = false,
    snapPoints,
    snapPoint: snapPointProp,
    defaultSnapPoint,
    onSnapPointChange
  } = props;
  const parentDrawerRootContext = useDrawerRootContext(true);
  const notifyParentSwipeProgressChange = parentDrawerRootContext == null ? void 0 : parentDrawerRootContext.onNestedSwipeProgressChange;
  const notifyParentFrontmostHeight = parentDrawerRootContext == null ? void 0 : parentDrawerRootContext.onNestedFrontmostHeightChange;
  const notifyParentSwipingChange = parentDrawerRootContext == null ? void 0 : parentDrawerRootContext.onNestedSwipingChange;
  const notifyParentHasNestedDrawer = parentDrawerRootContext == null ? void 0 : parentDrawerRootContext.onNestedDrawerPresenceChange;
  const [popupHeight3, setPopupHeight] = React65.useState(0);
  const [frontmostHeight2, setFrontmostHeight] = React65.useState(0);
  const [hasNestedDrawer, setHasNestedDrawer] = React65.useState(false);
  const [nestedSwiping, setNestedSwiping] = React65.useState(false);
  const [nestedSwipeProgressStore] = React65.useState(createNestedSwipeProgressStore);
  const resolvedDefaultSnapPoint = defaultSnapPoint !== void 0 ? defaultSnapPoint : (snapPoints == null ? void 0 : snapPoints[0]) ?? null;
  const isSnapPointControlled = snapPointProp !== void 0;
  const [activeSnapPoint, setActiveSnapPointUnwrapped] = useControlled({
    controlled: snapPointProp,
    default: resolvedDefaultSnapPoint,
    name: "Drawer",
    state: "snapPoint"
  });
  const isNestedDrawerOpenRef = React65.useRef(false);
  const swipeAreaActiveRef = React65.useRef(false);
  const setActiveSnapPoint = useStableCallback((nextSnapPoint, eventDetails) => {
    const resolvedEventDetails = eventDetails ?? createChangeEventDetails(reason_parts_exports.none);
    onSnapPointChange == null ? void 0 : onSnapPointChange(nextSnapPoint, resolvedEventDetails);
    if (resolvedEventDetails.isCanceled) {
      return;
    }
    setActiveSnapPointUnwrapped(nextSnapPoint);
  });
  const resolvedActiveSnapPoint = React65.useMemo(() => {
    if (isSnapPointControlled) {
      return activeSnapPoint;
    }
    if (!snapPoints || snapPoints.length === 0) {
      return activeSnapPoint;
    }
    if (activeSnapPoint === null || !snapPoints.some((snapPoint) => Object.is(snapPoint, activeSnapPoint))) {
      return resolvedDefaultSnapPoint;
    }
    return activeSnapPoint;
  }, [activeSnapPoint, isSnapPointControlled, resolvedDefaultSnapPoint, snapPoints]);
  const onPopupHeightChange = useStableCallback((height2) => {
    setPopupHeight(height2);
    if (!isNestedDrawerOpenRef.current && height2 > 0) {
      setFrontmostHeight(height2);
    }
  });
  const onNestedFrontmostHeightChange = useStableCallback((height2) => {
    if (height2 > 0) {
      isNestedDrawerOpenRef.current = true;
      setFrontmostHeight(height2);
      return;
    }
    isNestedDrawerOpenRef.current = false;
    if (popupHeight3 > 0) {
      setFrontmostHeight(popupHeight3);
    }
  });
  const onNestedDrawerPresenceChange = useStableCallback((present) => {
    setHasNestedDrawer(present);
  });
  const onNestedSwipeProgressChange = useStableCallback((progress) => {
    nestedSwipeProgressStore.set(progress);
    notifyParentSwipeProgressChange == null ? void 0 : notifyParentSwipeProgressChange(progress);
  });
  const onNestedSwipingChange = useStableCallback((swiping3) => {
    setNestedSwiping(swiping3);
    notifyParentSwipingChange == null ? void 0 : notifyParentSwipingChange(swiping3);
  });
  const handleOpenChange = useStableCallback((nextOpen, eventDetails) => {
    onOpenChange == null ? void 0 : onOpenChange(nextOpen, eventDetails);
    if (eventDetails.isCanceled) {
      return;
    }
    if (!nextOpen && snapPoints && snapPoints.length > 0) {
      setActiveSnapPoint(resolvedDefaultSnapPoint, createChangeEventDetails(eventDetails.reason, eventDetails.event, eventDetails.trigger));
    }
  });
  const contextValue = React65.useMemo(() => ({
    swipeDirection: swipeDirection3,
    swipeAreaActiveRef,
    snapToSequentialPoints,
    snapPoints,
    activeSnapPoint: resolvedActiveSnapPoint,
    setActiveSnapPoint,
    frontmostHeight: frontmostHeight2,
    popupHeight: popupHeight3,
    hasNestedDrawer,
    nestedSwiping,
    nestedSwipeProgressStore,
    onNestedDrawerPresenceChange,
    onPopupHeightChange,
    onNestedFrontmostHeightChange,
    onNestedSwipingChange,
    onNestedSwipeProgressChange,
    notifyParentFrontmostHeight,
    notifyParentSwipingChange,
    notifyParentSwipeProgressChange,
    notifyParentHasNestedDrawer
  }), [resolvedActiveSnapPoint, frontmostHeight2, hasNestedDrawer, nestedSwiping, nestedSwipeProgressStore, notifyParentHasNestedDrawer, notifyParentSwipeProgressChange, notifyParentSwipingChange, notifyParentFrontmostHeight, onNestedDrawerPresenceChange, onNestedFrontmostHeightChange, onNestedSwipeProgressChange, onNestedSwipingChange, onPopupHeightChange, popupHeight3, setActiveSnapPoint, snapPoints, snapToSequentialPoints, swipeAreaActiveRef, swipeDirection3]);
  const resolvedChildren = typeof children === "function" ? (payload) => (0, import_jsx_runtime27.jsxs)(React65.Fragment, {
    children: [_DrawerProviderReport || (_DrawerProviderReport = (0, import_jsx_runtime27.jsx)(DrawerProviderReporter, {})), children(payload)]
  }) : (0, import_jsx_runtime27.jsxs)(React65.Fragment, {
    children: [_DrawerProviderReport2 || (_DrawerProviderReport2 = (0, import_jsx_runtime27.jsx)(DrawerProviderReporter, {})), children]
  });
  const dialog = useRenderDialogRoot("drawer", {
    open: openProp,
    defaultOpen,
    onOpenChange: handleOpenChange,
    onOpenChangeComplete,
    disablePointerDismissal,
    modal: modal2,
    actionsRef,
    handle,
    triggerId: triggerIdProp,
    defaultTriggerId: defaultTriggerIdProp,
    children: resolvedChildren
  });
  return (0, import_jsx_runtime27.jsx)(DrawerRootContext.Provider, {
    value: contextValue,
    children: dialog
  });
}
function createNestedSwipeProgressStore() {
  let progress = 0;
  const listeners = /* @__PURE__ */ new Set();
  return {
    getSnapshot: () => progress,
    set(nextProgress) {
      const resolved = Number.isFinite(nextProgress) ? nextProgress : 0;
      if (resolved === progress) {
        return;
      }
      progress = resolved;
      listeners.forEach((listener) => {
        listener();
      });
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    }
  };
}
function DrawerProviderReporter() {
  const providerContext = useDrawerProviderContext();
  const store = useDialogRootContext(false);
  const setDrawerOpen = providerContext == null ? void 0 : providerContext.setDrawerOpen;
  const removeDrawer = providerContext == null ? void 0 : providerContext.removeDrawer;
  const open21 = store.useState("open");
  const nestedOpenDialogCount = store.useState("nestedOpenDialogCount");
  const popupElement = store.useState("popupElement");
  const isTopmost = nestedOpenDialogCount === 0;
  useIsoLayoutEffect(() => {
    if (!removeDrawer) {
      return void 0;
    }
    return () => {
      removeDrawer(store);
    };
  }, [removeDrawer, store]);
  useIsoLayoutEffect(() => {
    setDrawerOpen == null ? void 0 : setDrawerOpen(store, open21);
  }, [open21, setDrawerOpen, store]);
  React65.useEffect(() => {
    if (!open21 || !isTopmost || !parts_exports.os.android) {
      return void 0;
    }
    const win = getWindow(popupElement);
    const CloseWatcherCtor = win.CloseWatcher;
    if (!CloseWatcherCtor) {
      return void 0;
    }
    function handleCancel(event) {
      if (!store.select("open")) {
        return;
      }
      const eventDetails = createChangeEventDetails(reason_parts_exports.closeWatcher, event);
      if (!event.cancelable) {
        eventDetails.cancel = NOOP;
      }
      store.setOpen(false, eventDetails);
      if (eventDetails.isCanceled) {
        event.preventDefault();
      }
    }
    const closeWatcher = new CloseWatcherCtor();
    const unsubscribe = addEventListener(closeWatcher, "cancel", handleCancel);
    return () => {
      unsubscribe();
      closeWatcher.destroy();
    };
  }, [store, isTopmost, open21, popupElement]);
  return null;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/swipe-area/DrawerSwipeArea.mjs
var React66 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/swipe-area/DrawerSwipeAreaDataAttributes.mjs
var DrawerSwipeAreaDataAttributes_exports = {};
__export(DrawerSwipeAreaDataAttributes_exports, {
  closed: () => closed6,
  disabled: () => disabled15,
  open: () => open9,
  swipeDirection: () => swipeDirection2,
  swiping: () => swiping2
});
var open9 = CommonPopupDataAttributes_exports.open;
var closed6 = CommonPopupDataAttributes_exports.closed;
var disabled15 = "data-disabled";
var swipeDirection2 = "data-swipe-direction";
var swiping2 = "data-swiping";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/swipe-area/DrawerSwipeArea.mjs
var DEFAULT_SWIPE_OPEN_RATIO = 0.5;
var MIN_SWIPE_START_DISTANCE = 1;
var VELOCITY_THRESHOLD = 0.1;
var FALLBACK_SWIPE_OPEN_THRESHOLD = 40;
var SWIPE_AREA_OPEN_HOOK = {
  [open9]: ""
};
var SWIPE_AREA_CLOSED_HOOK = {
  [closed6]: ""
};
var SWIPE_AREA_SWIPING_HOOK = {
  [swiping2]: ""
};
var SWIPE_AREA_DISABLED_HOOK = {
  [disabled15]: ""
};
var stateAttributesMapping9 = {
  open(value) {
    return value ? SWIPE_AREA_OPEN_HOOK : SWIPE_AREA_CLOSED_HOOK;
  },
  swiping(value) {
    return value ? SWIPE_AREA_SWIPING_HOOK : null;
  },
  swipeDirection(value) {
    return {
      [swipeDirection2]: value
    };
  },
  disabled(value) {
    return value ? SWIPE_AREA_DISABLED_HOOK : null;
  }
};
var oppositeSwipeDirection = {
  up: "down",
  down: "up",
  left: "right",
  right: "left"
};
function resolveTouchAction(direction) {
  return direction === "left" || direction === "right" ? "pan-y" : "pan-x";
}
var DrawerSwipeArea = React66.forwardRef(function DrawerSwipeArea2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    disabled: disabled39 = false,
    swipeDirection: swipeDirectionProp,
    ...elementProps
  } = componentProps;
  const store = useDialogRootContext();
  const {
    swipeDirection: swipeDirection3,
    frontmostHeight: frontmostHeight2,
    swipeAreaActiveRef
  } = useDrawerRootContext();
  const providerContext = useDrawerProviderContext();
  const [swipeActive, setSwipeActive] = React66.useState(false);
  const swipeAreaRef = React66.useRef(null);
  const swipeStartEventRef = React66.useRef(null);
  const openedBySwipeRef = React66.useRef(false);
  const dragDeltaRef = React66.useRef({
    x: 0,
    y: 0
  });
  const closedOffsetRef = React66.useRef(null);
  const appliedSwipeStylesRef = React66.useRef(false);
  const swipePopupElementRef = React66.useRef(null);
  const swipeBackdropElementRef = React66.useRef(null);
  const popupTransitionRef = React66.useRef(null);
  const releaseGuardCleanupRef = React66.useRef(NOOP);
  const swipeAreaId = useBaseUiId(componentProps.id);
  const registerTrigger = useTriggerRegistration(swipeAreaId, store);
  useIsoLayoutEffect(() => {
    registerTrigger(swipeAreaRef.current);
    return () => registerTrigger(null);
  }, [registerTrigger, swipeAreaId, store]);
  const open21 = store.useState("open");
  const resetDragDelta = useStableCallback(() => {
    dragDeltaRef.current.x = 0;
    dragDeltaRef.current.y = 0;
  });
  const resolvedSwipeDirection = swipeDirectionProp ?? oppositeSwipeDirection[swipeDirection3];
  const dismissDirection = oppositeSwipeDirection[resolvedSwipeDirection];
  const enabled = !disabled39 && (!open21 || swipeActive);
  function disableDismissForSwipe() {
    releaseGuardCleanupRef.current();
    store.context.outsidePressEnabledRef.current = false;
  }
  const enableDismissAfterRelease = useStableCallback(() => {
    releaseGuardCleanupRef.current();
    const doc = ownerDocument(swipeAreaRef.current);
    function restore(event) {
      if ((event == null ? void 0 : event.type) === "click" && event.detail !== 0 && !isVirtualClick(event)) {
        return;
      }
      releaseGuardCleanupRef.current = NOOP;
      doc.removeEventListener("pointerdown", restore, true);
      doc.removeEventListener("click", restore, true);
      store.context.outsidePressEnabledRef.current = true;
    }
    releaseGuardCleanupRef.current = restore;
    doc.addEventListener("pointerdown", restore, true);
    doc.addEventListener("click", restore, true);
  });
  function getPopupSize(popupElement) {
    const isHorizontal = dismissDirection === "left" || dismissDirection === "right";
    const size = isHorizontal ? popupElement.offsetWidth : popupElement.offsetHeight;
    if (size <= 0) {
      return null;
    }
    return size;
  }
  function resolvePopupSize() {
    const popupElement = store.context.popupRef.current;
    return popupElement ? getPopupSize(popupElement) : null;
  }
  function resolveClosedOffset(popupElement) {
    const offset = getPopupSize(popupElement);
    if (offset == null) {
      return null;
    }
    const isHorizontal = dismissDirection === "left" || dismissDirection === "right";
    const transform = getElementTransform(popupElement);
    const transformOffset = isHorizontal ? transform.x : transform.y;
    if (Number.isFinite(transformOffset) && Math.abs(transformOffset) > 0.5) {
      return Math.min(offset, Math.abs(transformOffset));
    }
    return offset;
  }
  function resolveSwipeOpenThreshold() {
    const popupSize = resolvePopupSize();
    if (popupSize == null) {
      return FALLBACK_SWIPE_OPEN_THRESHOLD;
    }
    return popupSize * DEFAULT_SWIPE_OPEN_RATIO;
  }
  function applySwipeMovement() {
    const popupElement = store.context.popupRef.current;
    if (!popupElement) {
      return;
    }
    if (!store.select("open") || !store.select("mounted")) {
      return;
    }
    if (closedOffsetRef.current == null) {
      closedOffsetRef.current = resolveClosedOffset(popupElement);
    }
    const closedOffset = closedOffsetRef.current;
    if (closedOffset === null) {
      return;
    }
    const {
      x,
      y
    } = dragDeltaRef.current;
    const displacement = getDisplacement(resolvedSwipeDirection, x, y);
    const clampedDisplacement = Math.max(0, displacement);
    const dampedDisplacement = clampedDisplacement > closedOffset ? closedOffset + Math.sqrt(clampedDisplacement - closedOffset) : clampedDisplacement;
    const remaining = closedOffset - dampedDisplacement;
    const directionSign = dismissDirection === "left" || dismissDirection === "up" ? -1 : 1;
    const movement = remaining * directionSign;
    const isHorizontal = dismissDirection === "left" || dismissDirection === "right";
    const movementX = isHorizontal ? movement : 0;
    const movementY = isHorizontal ? 0 : movement;
    const openProgress = Math.max(0, Math.min(1, clampedDisplacement / closedOffset));
    const backdropProgress = Math.max(0, Math.min(1, 1 - openProgress));
    popupElement.style.setProperty(swipeMovementX, `${movementX}px`);
    popupElement.style.setProperty(swipeMovementY, `${movementY}px`);
    popupElement.setAttribute(swiping, "");
    swipePopupElementRef.current = popupElement;
    if (popupTransitionRef.current === null) {
      popupTransitionRef.current = popupElement.style.transition;
    }
    popupElement.style.transition = "none";
    const backdropElement = store.context.backdropRef.current;
    if (backdropElement) {
      backdropElement.setAttribute(swiping, "");
      swipeBackdropElementRef.current = backdropElement;
      backdropElement.style.setProperty(swipeProgress, `${backdropProgress}`);
      if (openProgress > 0 && frontmostHeight2 > 0) {
        backdropElement.style.setProperty(height, `${frontmostHeight2}px`);
      } else {
        backdropElement.style.removeProperty(height);
      }
    }
    providerContext == null ? void 0 : providerContext.visualStateStore.set({
      swipeProgress: openProgress,
      frontmostHeight: openProgress > 0 ? frontmostHeight2 : 0
    });
    appliedSwipeStylesRef.current = true;
    swipeAreaActiveRef.current = true;
  }
  const clearSwipeStyles = useStableCallback(() => {
    const popupElement = swipePopupElementRef.current;
    if (popupElement) {
      popupElement.style.removeProperty(swipeMovementX);
      popupElement.style.removeProperty(swipeMovementY);
      popupElement.removeAttribute(swiping);
    }
    if (popupElement && popupTransitionRef.current !== null) {
      popupElement.style.transition = popupTransitionRef.current;
      popupTransitionRef.current = null;
    }
    const backdropElement = swipeBackdropElementRef.current;
    if (backdropElement) {
      backdropElement.removeAttribute(swiping);
      backdropElement.style.setProperty(swipeProgress, "0");
      backdropElement.style.removeProperty(height);
    }
    providerContext == null ? void 0 : providerContext.visualStateStore.set({
      swipeProgress: 0,
      frontmostHeight: 0
    });
    appliedSwipeStylesRef.current = false;
    swipePopupElementRef.current = null;
    swipeBackdropElementRef.current = null;
    swipeAreaActiveRef.current = false;
  });
  function openDrawer(event) {
    openedBySwipeRef.current = true;
    store.setOpen(true, createChangeEventDetails(reason_parts_exports.swipe, event, swipeAreaRef.current));
  }
  function closeDrawer(event) {
    store.setOpen(false, createChangeEventDetails(reason_parts_exports.swipe, event, swipeAreaRef.current));
  }
  function resetSwipeInteractionState() {
    swipeStartEventRef.current = null;
    openedBySwipeRef.current = false;
    closedOffsetRef.current = null;
    setSwipeActive(false);
  }
  function finishSwipeInteraction() {
    resetSwipeInteractionState();
    enableDismissAfterRelease();
    resetDragDelta();
    clearSwipeStyles();
  }
  const swipe = useSwipeDismiss({
    enabled,
    directions: [resolvedSwipeDirection],
    elementRef: swipeAreaRef,
    trackDrag: false,
    movementCssVars: {
      x: swipeMovementX,
      y: swipeMovementY
    },
    onSwipeStart(event) {
      disableDismissForSwipe();
      swipeStartEventRef.current = event;
      openedBySwipeRef.current = false;
      setSwipeActive(true);
      resetDragDelta();
    },
    onProgress(_progress, details) {
      if (!details) {
        return;
      }
      if (!swipeStartEventRef.current) {
        return;
      }
      dragDeltaRef.current.x = details.deltaX;
      dragDeltaRef.current.y = details.deltaY;
      if (details.direction !== resolvedSwipeDirection) {
        return;
      }
      const displacement = getDisplacement(resolvedSwipeDirection, details.deltaX, details.deltaY);
      if (!openedBySwipeRef.current && displacement < MIN_SWIPE_START_DISTANCE) {
        return;
      }
      if (!openedBySwipeRef.current && !store.select("open")) {
        openDrawer(swipeStartEventRef.current);
      }
      applySwipeMovement();
    },
    onRelease({
      event,
      direction,
      deltaX,
      deltaY,
      releaseVelocityX,
      releaseVelocityY
    }) {
      const displacement = getDisplacement(resolvedSwipeDirection, deltaX, deltaY);
      const releaseVelocity = getDisplacement(resolvedSwipeDirection, releaseVelocityX, releaseVelocityY);
      const threshold = resolveSwipeOpenThreshold();
      const hasEnoughDistance = displacement >= threshold;
      const hasEnoughVelocity = releaseVelocity >= VELOCITY_THRESHOLD;
      const shouldOpen = direction === resolvedSwipeDirection && (hasEnoughDistance || hasEnoughVelocity) && !disabled39;
      if (shouldOpen) {
        if (!store.select("open")) {
          openDrawer(event);
        }
      } else if (openedBySwipeRef.current && store.select("open")) {
        closeDrawer(event);
      }
      finishSwipeInteraction();
      return false;
    },
    onCancel: finishSwipeInteraction
  });
  const swipePointerProps = swipe.getPointerProps();
  const swipeTouchProps = swipe.getTouchProps();
  const resetSwipe = swipe.reset;
  useIsoLayoutEffect(() => {
    if (swipeActive && appliedSwipeStylesRef.current) {
      applySwipeMovement();
    }
  });
  useIsoLayoutEffect(() => {
    if (!enabled) {
      if (swipeActive) {
        enableDismissAfterRelease();
      }
      resetSwipe();
      resetDragDelta();
      clearSwipeStyles();
      resetSwipeInteractionState();
    }
  }, [clearSwipeStyles, enableDismissAfterRelease, enabled, resetDragDelta, resetSwipe, swipeActive]);
  React66.useEffect(() => {
    return () => {
      releaseGuardCleanupRef.current();
      store.context.outsidePressEnabledRef.current = true;
    };
  }, [store]);
  const state = {
    open: open21,
    swiping: swipe.swiping,
    swipeDirection: resolvedSwipeDirection,
    disabled: disabled39
  };
  return useRenderElement("div", componentProps, {
    state,
    ref: [forwardedRef, swipeAreaRef, registerTrigger],
    stateAttributesMapping: stateAttributesMapping9,
    props: [{
      role: "presentation",
      "aria-hidden": true,
      style: {
        pointerEvents: !enabled ? "none" : void 0,
        touchAction: resolveTouchAction(resolvedSwipeDirection)
      },
      onPointerDown(event) {
        var _a;
        if (event.pointerType === "touch") {
          return;
        }
        (_a = swipePointerProps.onPointerDown) == null ? void 0 : _a.call(swipePointerProps, event);
        if (event.cancelable) {
          event.preventDefault();
        }
      },
      onPointerMove(event) {
        var _a;
        if (event.pointerType === "touch") {
          return;
        }
        (_a = swipePointerProps.onPointerMove) == null ? void 0 : _a.call(swipePointerProps, event);
      },
      onPointerUp(event) {
        var _a;
        if (event.pointerType === "touch") {
          return;
        }
        (_a = swipePointerProps.onPointerUp) == null ? void 0 : _a.call(swipePointerProps, event);
      },
      onPointerCancel(event) {
        var _a;
        if (event.pointerType === "touch") {
          return;
        }
        (_a = swipePointerProps.onPointerCancel) == null ? void 0 : _a.call(swipePointerProps, event);
      }
    }, swipeTouchProps, swipeAreaId ? {
      id: swipeAreaId
    } : void 0, elementProps]
  });
});
if (true) DrawerSwipeArea.displayName = "DrawerSwipeArea";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/title/DrawerTitle.mjs
var DrawerTitle = DialogTitle;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/trigger/DrawerTrigger.mjs
var DrawerTrigger = DialogTrigger;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/viewport/DrawerViewport.mjs
var React68 = __toESM(require_react(), 1);
var ReactDOM3 = __toESM(require_react_dom(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/virtual-keyboard-provider/DrawerVirtualKeyboardContext.mjs
var React67 = __toESM(require_react(), 1);
var DrawerVirtualKeyboardContext = React67.createContext(void 0);
if (true) DrawerVirtualKeyboardContext.displayName = "DrawerVirtualKeyboardContext";
function useDrawerVirtualKeyboardContext() {
  return React67.useContext(DrawerVirtualKeyboardContext);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/viewport/DrawerViewport.mjs
var import_jsx_runtime28 = __toESM(require_jsx_runtime(), 1);
var MIN_SWIPE_THRESHOLD = 10;
var FAST_SWIPE_VELOCITY = 0.5;
var SNAP_VELOCITY_THRESHOLD = 0.5;
var SNAP_VELOCITY_MULTIPLIER = 300;
var MAX_SNAP_VELOCITY = 4;
var MIN_SWIPE_RELEASE_VELOCITY = 0.2;
var MAX_SWIPE_RELEASE_VELOCITY = 4;
var MIN_SWIPE_RELEASE_DURATION_MS = 80;
var MAX_SWIPE_RELEASE_DURATION_MS = 360;
var MIN_SWIPE_RELEASE_SCALAR = 0.1;
var MAX_SWIPE_RELEASE_SCALAR = 1;
var AXIS_LOCK_SLOP = 6;
var AXIS_LOCK_BIAS = 2;
var DRAWER_CONTENT_SELECTOR = `[${DRAWER_CONTENT_ATTRIBUTE}]`;
var AXIS_SWIPE_IGNORE_SELECTORS = {
  horizontal: `[${BASE_UI_SWIPE_IGNORE_ATTRIBUTE}="x"]`,
  vertical: `[${BASE_UI_SWIPE_IGNORE_ATTRIBUTE}="y"]`
};
var DrawerViewport = React68.forwardRef(function DrawerViewport2(props, forwardedRef) {
  const {
    render,
    className,
    style,
    children,
    ...elementProps
  } = props;
  const store = useDialogRootContext();
  const popupRef = store.context.popupRef;
  const backdropRef = store.context.backdropRef;
  const {
    swipeDirection: swipeDirection3,
    notifyParentSwipingChange,
    notifyParentSwipeProgressChange,
    frontmostHeight: frontmostHeight2,
    snapToSequentialPoints,
    swipeAreaActiveRef
  } = useDrawerRootContext();
  const providerContext = useDrawerProviderContext();
  const {
    snapPoints,
    resolvedSnapPoints,
    activeSnapPoint,
    activeSnapPointOffset,
    setActiveSnapPoint,
    popupHeight: popupHeight3
  } = useDrawerSnapPoints();
  const open21 = store.useState("open");
  const mounted = store.useState("mounted");
  const nested2 = store.useState("nested");
  const nestedOpenDrawerCount = store.useState("nestedOpenDrawerCount");
  const viewportElement = store.useState("viewportElement");
  const popupElementState = store.useState("popupElement");
  const visualStateStore = providerContext == null ? void 0 : providerContext.visualStateStore;
  const nestedDrawerOpen2 = nestedOpenDrawerCount > 0;
  const scrollAxis = swipeDirection3 === "left" || swipeDirection3 === "right" ? "horizontal" : "vertical";
  const isVerticalScrollAxis = scrollAxis === "vertical";
  const crossScrollAxis = isVerticalScrollAxis ? "horizontal" : "vertical";
  const [swipeRelease, setSwipeRelease] = React68.useState(null);
  const pendingSwipeCloseSnapPointRef = React68.useRef(void 0);
  const resetSwipeRef = React68.useRef(null);
  const controlledDismissFrame = useAnimationFrame();
  const swipingRef = React68.useRef(false);
  const nestedSwipeActiveRef = React68.useRef(false);
  const lastPointerTypeRef = React68.useRef("");
  const ignoreNextTouchStartFromPenRef = React68.useRef(false);
  const ignoreTouchSwipeRef = React68.useRef(false);
  const touchScrollStateRef = React68.useRef(null);
  const virtualKeyboard = useDrawerVirtualKeyboardContext();
  const snapPointRange = React68.useMemo(() => {
    if (!snapPoints || snapPoints.length < 2 || resolvedSnapPoints.length < 2 || swipeDirection3 !== "down" && swipeDirection3 !== "up") {
      return null;
    }
    const offsets = resolvedSnapPoints.map((point) => point.offset).sort((a, b) => a - b);
    const minOffset = offsets[0];
    const nextOffset = offsets[1];
    const range = nextOffset - minOffset;
    return {
      minOffset,
      range
    };
  }, [resolvedSnapPoints, snapPoints, swipeDirection3]);
  const snapPointProgress = React68.useMemo(() => {
    if (!snapPointRange || activeSnapPointOffset === null) {
      return null;
    }
    return clamp((activeSnapPointOffset - snapPointRange.minOffset) / snapPointRange.range, 0, 1);
  }, [activeSnapPointOffset, snapPointRange]);
  const swipeDirections = React68.useMemo(() => {
    if (snapPoints && snapPoints.length > 0 && (swipeDirection3 === "down" || swipeDirection3 === "up")) {
      return swipeDirection3 === "down" ? ["down", "up"] : ["up", "down"];
    }
    return [swipeDirection3];
  }, [snapPoints, swipeDirection3]);
  const setSwipeDismissed = useStableCallback((dismissed) => {
    var _a, _b;
    (_a = popupRef.current) == null ? void 0 : _a.toggleAttribute(swipeDismiss, dismissed);
    (_b = backdropRef.current) == null ? void 0 : _b.toggleAttribute(swipeDismiss, dismissed);
  });
  const clearSwipeRelease = useStableCallback(() => {
    var _a;
    setSwipeDismissed(false);
    (_a = popupRef.current) == null ? void 0 : _a.removeAttribute(TransitionStatusDataAttributes_exports.endingStyle);
    setSwipeRelease(null);
  });
  const finishNestedSwipe = useStableCallback(() => {
    if (!nestedSwipeActiveRef.current) {
      return;
    }
    nestedSwipeActiveRef.current = false;
    notifyParentSwipingChange == null ? void 0 : notifyParentSwipingChange(false);
  });
  const applySwipeProgress = useStableCallback((resolvedProgress, shouldTrackProgress, notifyParent) => {
    const isActive = open21 && !nested2 && shouldTrackProgress;
    const swipeProgress2 = isActive ? resolvedProgress : 0;
    const nestedSwipeProgress = open21 && shouldTrackProgress ? resolvedProgress : 0;
    if (notifyParent && notifyParentSwipeProgressChange) {
      notifyParentSwipeProgressChange(nestedSwipeProgress);
      if (nestedSwipeProgress <= 0) {
        finishNestedSwipe();
      }
    }
    visualStateStore == null ? void 0 : visualStateStore.set({
      swipeProgress: swipeProgress2,
      frontmostHeight: swipeProgress2 > 0 ? frontmostHeight2 : 0
    });
    const backdropElement = backdropRef.current;
    if (!backdropElement) {
      return;
    }
    const showProgress = isActive && swipeProgress2 > 0;
    backdropElement.style.setProperty(swipeProgress, showProgress ? `${swipeProgress2}` : "0");
    if (showProgress && frontmostHeight2 > 0) {
      backdropElement.style.setProperty(height, `${frontmostHeight2}px`);
    } else {
      backdropElement.style.removeProperty(height);
    }
  });
  function resolveSwipeRelease(popupElement, direction, deltaX, deltaY, velocityX, velocityY, releaseVelocityX, releaseVelocityY) {
    const size = getBaseSwipeSize(popupElement, direction);
    if (size <= 0) {
      return null;
    }
    const snapPointBaseOffset = (direction === "down" || direction === "up") && snapPoints && snapPoints.length > 0 ? activeSnapPointOffset ?? 0 : 0;
    const translationAlongDirection = snapPointBaseOffset + getDisplacement(direction, deltaX, deltaY);
    const remainingDistance = Math.max(0, size - translationAlongDirection);
    if (remainingDistance <= 0) {
      return null;
    }
    const releaseVelocity = getDisplacement(direction, releaseVelocityX, releaseVelocityY);
    const directionalVelocity = Math.abs(releaseVelocity) > 0 ? releaseVelocity : getDisplacement(direction, velocityX, velocityY);
    if (directionalVelocity <= MIN_SWIPE_RELEASE_VELOCITY) {
      return null;
    }
    const clampedVelocity = clamp(directionalVelocity, MIN_SWIPE_RELEASE_VELOCITY, MAX_SWIPE_RELEASE_VELOCITY);
    const durationMs = clamp(remainingDistance / clampedVelocity, MIN_SWIPE_RELEASE_DURATION_MS, MAX_SWIPE_RELEASE_DURATION_MS);
    const normalizedDuration = (durationMs - MIN_SWIPE_RELEASE_DURATION_MS) / (MAX_SWIPE_RELEASE_DURATION_MS - MIN_SWIPE_RELEASE_DURATION_MS);
    return MIN_SWIPE_RELEASE_SCALAR + normalizedDuration * (MAX_SWIPE_RELEASE_SCALAR - MIN_SWIPE_RELEASE_SCALAR);
  }
  function updateNestedSwipeActive(details) {
    if (nestedSwipeActiveRef.current || !details) {
      return;
    }
    const direction = details.direction ?? swipeDirection3;
    const delta = getDisplacement(direction, details.deltaX, details.deltaY);
    if (Math.abs(delta) < MIN_SWIPE_THRESHOLD) {
      return;
    }
    nestedSwipeActiveRef.current = true;
    notifyParentSwipingChange == null ? void 0 : notifyParentSwipingChange(true);
  }
  const swipe = useSwipeDismiss({
    enabled: mounted && !nestedDrawerOpen2,
    directions: swipeDirections,
    elementRef: store.context.popupRef,
    ignoreSelectorWhenTouch: false,
    ignoreScrollableAncestors: true,
    movementCssVars: {
      x: swipeMovementX,
      y: swipeMovementY
    },
    onSwipeStart(event) {
      var _a, _b, _c;
      if ("touches" in event || event.pointerType === "touch") {
        return;
      }
      const popupElement = popupRef.current;
      const doc = ownerDocument(popupElement);
      const selection = (_a = doc.getSelection) == null ? void 0 : _a.call(doc);
      if (!selection || selection.isCollapsed) {
        return;
      }
      const anchorElement = isElement(selection.anchorNode) ? selection.anchorNode : (_b = selection.anchorNode) == null ? void 0 : _b.parentElement;
      const focusElement = isElement(selection.focusNode) ? selection.focusNode : (_c = selection.focusNode) == null ? void 0 : _c.parentElement;
      if (!contains(popupElement, anchorElement) && !contains(popupElement, focusElement)) {
        return;
      }
      selection.removeAllRanges();
    },
    onSwipingChange(swiping3) {
      swipingRef.current = swiping3;
      setBackdropSwipingAttribute(store.context.backdropRef.current, swiping3);
      if (!swiping3 && !notifyParentSwipeProgressChange) {
        finishNestedSwipe();
      }
    },
    swipeThreshold({
      element,
      direction
    }) {
      return getBaseSwipeThreshold(element, direction);
    },
    canStart(position, details) {
      const popupElement = store.context.popupRef.current;
      if (!popupElement) {
        return false;
      }
      const nativeEvent = details.nativeEvent;
      const touchLike = "touches" in nativeEvent || nativeEvent.pointerType === "touch";
      const touchState = touchLike ? touchScrollStateRef.current : null;
      const doc = popupElement.ownerDocument;
      const elementAtPoint = getElementAtPoint(popupElement.getRootNode(), position.x, position.y);
      if (!(touchState == null ? void 0 : touchState.startedInPopup) && !contains(popupElement, elementAtPoint)) {
        return false;
      }
      if (touchLike && shouldIgnoreSwipeForTextSelection(doc, popupElement)) {
        return false;
      }
      if ((touchState == null ? void 0 : touchState.hasCrossAxisGestureTarget) && !touchState.drawerAxisAttributed && touchState.allowSwipe !== true) {
        return false;
      }
      return true;
    },
    onProgress(progress, details) {
      const swiping3 = swipingRef.current;
      if (swiping3) {
        updateNestedSwipeActive(details);
      }
      const hasSnapPoints = Boolean(snapPoints && snapPoints.length > 0);
      if (swiping3 && swipeDirection3 === "down" && hasSnapPoints && details) {
        const popupElement = store.context.popupRef.current;
        if (popupElement) {
          popupElement.style.removeProperty("transform");
          popupElement.style.setProperty(swipeMovementY, `${getSnapPointSwipeMovement(activeSnapPointOffset ?? 0, details.deltaY)}px`);
        }
      }
      let resolvedProgress = progress;
      if (snapPointRange && popupHeight3 > 0) {
        const baseOffset = activeSnapPointOffset ?? snapPointRange.minOffset;
        const offsetToProgress = (nextOffset) => clamp((nextOffset - snapPointRange.minOffset) / snapPointRange.range, 0, 1);
        if (swiping3 && details && Number.isFinite(details.deltaY)) {
          resolvedProgress = offsetToProgress(clamp(baseOffset + details.deltaY, 0, popupHeight3));
        } else if (snapPointProgress !== null) {
          resolvedProgress = snapPointProgress;
        }
      }
      if (!swiping3) {
        notifyParentSwipeProgressChange == null ? void 0 : notifyParentSwipeProgressChange(0);
        finishNestedSwipe();
      }
      applySwipeProgress(resolvedProgress, true, swiping3);
    },
    onRelease({
      event,
      deltaX,
      deltaY,
      direction,
      velocityX,
      velocityY,
      releaseVelocityX,
      releaseVelocityY
    }) {
      const popupElement = store.context.popupRef.current;
      if (!popupElement) {
        clearSwipeRelease();
        return void 0;
      }
      const releasePopupElement = popupElement;
      function startSwipeRelease(resolvedDirection) {
        finishNestedSwipe();
        setSwipeDismissed(true);
        releasePopupElement.style.removeProperty("transition");
        releasePopupElement.setAttribute(TransitionStatusDataAttributes_exports.endingStyle, "");
        ReactDOM3.flushSync(() => {
          setSwipeRelease(resolveSwipeRelease(releasePopupElement, resolvedDirection, deltaX, deltaY, velocityX, velocityY, releaseVelocityX, releaseVelocityY));
        });
      }
      if (!snapPoints || snapPoints.length === 0) {
        if (!direction) {
          clearSwipeRelease();
          return void 0;
        }
        const directionalDelta = getDisplacement(direction, deltaX, deltaY);
        if (directionalDelta <= 0) {
          clearSwipeRelease();
          return false;
        }
        if (getDisplacement(direction, velocityX, velocityY) >= FAST_SWIPE_VELOCITY) {
          startSwipeRelease(direction);
          return true;
        }
        const shouldClose = directionalDelta > getBaseSwipeThreshold(releasePopupElement, direction);
        if (shouldClose) {
          startSwipeRelease(direction);
        } else {
          clearSwipeRelease();
        }
        return shouldClose;
      }
      if (swipeDirection3 !== "down" && swipeDirection3 !== "up") {
        clearSwipeRelease();
        return void 0;
      }
      if (!popupHeight3) {
        clearSwipeRelease();
        return false;
      }
      if (resolvedSnapPoints.length === 0) {
        clearSwipeRelease();
        return void 0;
      }
      const dragDelta = swipeDirection3 === "down" ? deltaY : -deltaY;
      const dragDirection = Math.sign(dragDelta);
      const releaseDirectionalVelocity = swipeDirection3 === "down" ? releaseVelocityY : -releaseVelocityY;
      const fallbackDirectionalVelocity = swipeDirection3 === "down" ? velocityY : -velocityY;
      let resolvedDirectionalVelocity = releaseDirectionalVelocity;
      if (dragDirection !== 0 && Math.abs(dragDelta) >= MIN_SWIPE_THRESHOLD) {
        const velocityDirection = Math.sign(resolvedDirectionalVelocity);
        if (velocityDirection !== 0 && velocityDirection !== dragDirection) {
          resolvedDirectionalVelocity = fallbackDirectionalVelocity;
        }
      }
      const currentOffset = activeSnapPointOffset ?? 0;
      const dragTargetOffset = clamp(currentOffset + dragDelta, 0, popupHeight3);
      const velocityOffset = Math.abs(resolvedDirectionalVelocity) >= SNAP_VELOCITY_THRESHOLD ? clamp(resolvedDirectionalVelocity, -MAX_SNAP_VELOCITY, MAX_SNAP_VELOCITY) * SNAP_VELOCITY_MULTIPLIER : 0;
      const targetOffset = snapToSequentialPoints ? dragTargetOffset : clamp(dragTargetOffset + velocityOffset, 0, popupHeight3);
      const snapPointEventDetails = createChangeEventDetails(reason_parts_exports.swipe, event);
      const settleInPlace = () => {
        applySwipeProgress(0, true, true);
        clearSwipeRelease();
        return false;
      };
      const settleOnSnapPoint = (snapPoint) => {
        setActiveSnapPoint(snapPoint.value, snapPointEventDetails);
        return settleInPlace();
      };
      const closeFromSnapPoints = (fallbackSnapPoint) => {
        if (!direction) {
          return settleOnSnapPoint(fallbackSnapPoint);
        }
        setActiveSnapPoint(null, snapPointEventDetails);
        if (snapPointEventDetails.isCanceled) {
          return settleInPlace();
        }
        pendingSwipeCloseSnapPointRef.current = activeSnapPoint;
        startSwipeRelease(swipeDirection3);
        return true;
      };
      if (snapToSequentialPoints) {
        const orderedSnapPoints = [...resolvedSnapPoints].sort((first, second) => first.offset - second.offset);
        const orderedOffsets = orderedSnapPoints.map((point) => point.offset);
        const currentIndex = closestSnapPointIndex(orderedOffsets, currentOffset);
        let targetSnapPoint = orderedSnapPoints[closestSnapPointIndex(orderedOffsets, targetOffset)];
        const velocityDirection = Math.sign(resolvedDirectionalVelocity);
        const shouldAdvance = dragDirection !== 0 && velocityDirection !== 0 && velocityDirection === dragDirection && Math.abs(resolvedDirectionalVelocity) >= SNAP_VELOCITY_THRESHOLD;
        let effectiveTargetOffset = targetOffset;
        if (shouldAdvance) {
          const adjacentIndex = clamp(currentIndex + dragDirection, 0, orderedSnapPoints.length - 1);
          if (adjacentIndex !== currentIndex) {
            const adjacentPoint = orderedSnapPoints[adjacentIndex];
            const shouldForceAdjacent = dragDirection > 0 ? targetOffset < adjacentPoint.offset : targetOffset > adjacentPoint.offset;
            if (shouldForceAdjacent) {
              targetSnapPoint = adjacentPoint;
              effectiveTargetOffset = adjacentPoint.offset;
            }
          } else if (dragDirection > 0) {
            return closeFromSnapPoints(targetSnapPoint);
          }
        }
        const closeDistance2 = Math.abs(effectiveTargetOffset - popupHeight3);
        const snapDistance = Math.abs(effectiveTargetOffset - targetSnapPoint.offset);
        if (closeDistance2 < snapDistance) {
          return closeFromSnapPoints(targetSnapPoint);
        }
        return settleOnSnapPoint(targetSnapPoint);
      }
      const closestSnapPoint = resolvedSnapPoints[closestSnapPointIndex(resolvedSnapPoints.map((point) => point.offset), targetOffset)];
      if (resolvedDirectionalVelocity >= FAST_SWIPE_VELOCITY && dragDelta > 0) {
        return closeFromSnapPoints(closestSnapPoint);
      }
      const closeDistance = Math.abs(targetOffset - popupHeight3);
      if (closeDistance < Math.abs(targetOffset - closestSnapPoint.offset)) {
        return closeFromSnapPoints(closestSnapPoint);
      }
      return settleOnSnapPoint(closestSnapPoint);
    },
    onDismiss(event) {
      var _a;
      visualStateStore == null ? void 0 : visualStateStore.set({
        swipeProgress: 0,
        frontmostHeight: 0
      });
      const backdropElement = store.context.backdropRef.current;
      if (backdropElement) {
        backdropElement.style.setProperty(swipeProgress, "0");
        backdropElement.style.removeProperty(height);
      }
      const dismissEventDetails = createChangeEventDetails(reason_parts_exports.swipe, event);
      store.setOpen(false, dismissEventDetails);
      if (dismissEventDetails.isCanceled) {
        const pendingSnapPoint = pendingSwipeCloseSnapPointRef.current;
        if (pendingSnapPoint !== void 0) {
          setActiveSnapPoint(pendingSnapPoint, createChangeEventDetails(reason_parts_exports.swipe, event));
        }
        pendingSwipeCloseSnapPointRef.current = void 0;
        (_a = resetSwipeRef.current) == null ? void 0 : _a.call(resetSwipeRef);
        clearSwipeRelease();
        return;
      }
      if (store.select("open")) {
        const savedEvent = event;
        controlledDismissFrame.request(() => {
          var _a2;
          if (store.select("open")) {
            const pendingSnapPoint = pendingSwipeCloseSnapPointRef.current;
            if (pendingSnapPoint !== void 0) {
              setActiveSnapPoint(pendingSnapPoint, createChangeEventDetails(reason_parts_exports.swipe, savedEvent));
            }
            pendingSwipeCloseSnapPointRef.current = void 0;
            clearSwipeRelease();
            (_a2 = resetSwipeRef.current) == null ? void 0 : _a2.call(resetSwipeRef);
          } else {
            pendingSwipeCloseSnapPointRef.current = void 0;
          }
        });
        return;
      }
      pendingSwipeCloseSnapPointRef.current = void 0;
      setSwipeDismissed(true);
    }
  });
  const swipePointerProps = swipe.getPointerProps();
  const swipeTouchProps = swipe.getTouchProps();
  const {
    moveNative: moveSwipeNative,
    reset: resetSwipe
  } = swipe;
  resetSwipeRef.current = resetSwipe;
  React68.useEffect(() => {
    const rootElement = viewportElement ?? popupElementState;
    if (!rootElement || !open21 || !mounted) {
      return void 0;
    }
    const resolvedRootElement = rootElement;
    const doc = ownerDocument(resolvedRootElement);
    function processTouchMove(event, touchState, touch) {
      const drawerAxisDelta = isVerticalScrollAxis ? touch.clientY - touchState.lastY : touch.clientX - touchState.lastX;
      if (event.touches.length === 2) {
        return;
      }
      const allowTouchMove = shouldIgnoreSwipeForTextSelection(doc, resolvedRootElement);
      if (allowTouchMove || nestedDrawerOpen2) {
        return;
      }
      if (shouldYieldTouchMove(touchState, event, touch, isVerticalScrollAxis)) {
        return;
      }
      const scrollTarget = touchState.scrollTarget;
      if (!scrollTarget || scrollTarget === doc.documentElement || scrollTarget === doc.body) {
        if (event.cancelable) {
          event.preventDefault();
        }
        event.stopPropagation();
        moveSwipeNative(event, resolvedRootElement);
        return;
      }
      if (!hasScrollableContentOnAxis(scrollTarget, scrollAxis)) {
        if (event.cancelable) {
          event.preventDefault();
        }
        event.stopPropagation();
        return;
      }
      if (drawerAxisDelta !== 0) {
        const canSwipeFromScrollEdge = canSwipeFromScrollEdgeOnMove(scrollTarget, scrollAxis, swipeDirection3, drawerAxisDelta);
        if (!touchState.allowSwipe) {
          if (event.cancelable && canSwipeFromScrollEdge) {
            touchState.allowSwipe = true;
            event.preventDefault();
          } else {
            touchState.allowSwipe = false;
          }
        } else if (event.cancelable) {
          event.preventDefault();
        }
      }
      if (touchState.allowSwipe === true) {
        event.stopPropagation();
        moveSwipeNative(event, resolvedRootElement);
      }
    }
    function handleNativeTouchMove(event) {
      virtualKeyboard == null ? void 0 : virtualKeyboard.onTouchMove(event);
      if (ignoreTouchSwipeRef.current) {
        return;
      }
      const touchState = touchScrollStateRef.current;
      const touch = event.touches[0];
      if (!touch || !touchState) {
        return;
      }
      processTouchMove(event, touchState, touch);
      updateTouchScrollPosition(touchState, touch);
    }
    return addEventListener(doc, "touchmove", handleNativeTouchMove, {
      passive: false,
      capture: true
    });
  }, [mounted, nestedDrawerOpen2, open21, popupElementState, isVerticalScrollAxis, scrollAxis, swipeDirection3, moveSwipeNative, viewportElement, virtualKeyboard]);
  useIsoLayoutEffect(() => {
    if (!snapPointRange || swipe.swiping) {
      return;
    }
    applySwipeProgress(!open21 || nested2 ? 0 : snapPointProgress ?? 0, true, false);
  }, [applySwipeProgress, frontmostHeight2, nested2, notifyParentSwipeProgressChange, open21, snapPointProgress, snapPointRange, swipe.swiping, store, visualStateStore]);
  useIsoLayoutEffect(() => {
    if (!notifyParentSwipeProgressChange) {
      return void 0;
    }
    if (!open21) {
      notifyParentSwipeProgressChange(0);
    }
    return () => {
      notifyParentSwipeProgressChange(0);
    };
  }, [notifyParentSwipeProgressChange, open21]);
  useIsoLayoutEffect(() => {
    if (open21) {
      if (!swipeAreaActiveRef.current) {
        resetSwipe();
      }
      clearSwipeRelease();
    }
  }, [clearSwipeRelease, open21, resetSwipe, swipeAreaActiveRef]);
  useIsoLayoutEffect(() => {
    const backdropElement = backdropRef.current;
    return () => {
      visualStateStore == null ? void 0 : visualStateStore.set({
        swipeProgress: 0,
        frontmostHeight: 0
      });
      setBackdropSwipingAttribute(backdropElement, false);
      const currentBackdrop = backdropRef.current;
      if (currentBackdrop !== backdropElement) {
        setBackdropSwipingAttribute(currentBackdrop, false);
      }
      finishNestedSwipe();
    };
  }, [backdropRef, finishNestedSwipe, visualStateStore]);
  const swipeProviderValue = React68.useMemo(() => ({
    swiping: swipe.swiping,
    getDragStyles: swipe.getDragStyles,
    swipeStrength: swipeRelease ?? null,
    setSwipeDismissed
  }), [setSwipeDismissed, swipe.getDragStyles, swipe.swiping, swipeRelease]);
  function resetTouchSwipeState(ignoreSwipe) {
    ignoreTouchSwipeRef.current = ignoreSwipe;
    touchScrollStateRef.current = null;
  }
  function resetTouchTrackingState() {
    resetTouchSwipeState(false);
    lastPointerTypeRef.current = "";
    ignoreNextTouchStartFromPenRef.current = false;
  }
  function handlePointerEnd(event) {
    lastPointerTypeRef.current = "";
    return event.pointerType !== "touch";
  }
  return (0, import_jsx_runtime28.jsx)(DialogViewport, {
    ref: forwardedRef,
    className,
    style,
    render,
    ...mergeProps(elementProps, {
      onPointerDown(event) {
        var _a;
        lastPointerTypeRef.current = event.pointerType;
        ignoreNextTouchStartFromPenRef.current = event.pointerType === "pen";
        if (!open21 || !mounted || nestedDrawerOpen2) {
          return;
        }
        const elementAtPoint = getElementAtPoint(event.currentTarget.getRootNode(), event.clientX, event.clientY);
        if (isSwipeIgnoredTarget(elementAtPoint) || isDrawerContentTarget(elementAtPoint)) {
          return;
        }
        if (event.pointerType === "touch") {
          return;
        }
        (_a = swipePointerProps.onPointerDown) == null ? void 0 : _a.call(swipePointerProps, event);
      },
      onPointerMove(event) {
        var _a;
        if (event.pointerType === "touch") {
          return;
        }
        (_a = swipePointerProps.onPointerMove) == null ? void 0 : _a.call(swipePointerProps, event);
      },
      onPointerUp(event) {
        var _a;
        if (handlePointerEnd(event)) {
          (_a = swipePointerProps.onPointerUp) == null ? void 0 : _a.call(swipePointerProps, event);
        }
      },
      onPointerCancel(event) {
        var _a;
        if (handlePointerEnd(event)) {
          (_a = swipePointerProps.onPointerCancel) == null ? void 0 : _a.call(swipePointerProps, event);
        }
      },
      onTouchStart(event) {
        var _a;
        const startedFromPenPointerDown = lastPointerTypeRef.current === "pen" && ignoreNextTouchStartFromPenRef.current;
        if (startedFromPenPointerDown) {
          ignoreNextTouchStartFromPenRef.current = false;
          resetTouchSwipeState(false);
          return;
        }
        if (!open21 || !mounted || nestedDrawerOpen2) {
          resetTouchSwipeState(false);
          return;
        }
        const touch = event.touches[0];
        if (!touch) {
          return;
        }
        if (isReactTouchEventOnRangeInput(event)) {
          resetTouchSwipeState(false);
          return;
        }
        const rootElement = event.currentTarget;
        const elementAtPoint = getElementAtPoint(rootElement.getRootNode(), touch.clientX, touch.clientY);
        const eventTarget = getTarget(event.nativeEvent);
        const target = isElement(eventTarget) ? eventTarget : rootElement;
        if (!contains(rootElement, target)) {
          resetTouchSwipeState(true);
          return;
        }
        virtualKeyboard == null ? void 0 : virtualKeyboard.onTouchStart(event);
        if (closest(elementAtPoint, `${BASE_UI_SWIPE_IGNORE_SELECTOR}:not(${AXIS_SWIPE_IGNORE_SELECTORS[crossScrollAxis]})`)) {
          resetTouchSwipeState(true);
          return;
        }
        ignoreTouchSwipeRef.current = false;
        const scrollTarget = findScrollableTouchTarget(target, rootElement, scrollAxis);
        const hasCrossAxisGestureTarget = findScrollableTouchTarget(target, rootElement, crossScrollAxis) != null || closest(elementAtPoint, AXIS_SWIPE_IGNORE_SELECTORS[crossScrollAxis]) != null;
        let allowSwipe = null;
        if (scrollTarget) {
          const canSwipeFromEdge = isAtSwipeStartEdge(scrollTarget, scrollAxis, swipeDirection3);
          allowSwipe = canSwipeFromEdge ? null : false;
        }
        touchScrollStateRef.current = {
          startX: touch.clientX,
          startY: touch.clientY,
          lastX: touch.clientX,
          lastY: touch.clientY,
          startedInPopup: contains(popupRef.current, elementAtPoint),
          scrollTarget,
          hasCrossAxisGestureTarget,
          allowSwipe,
          preserveNativeCrossAxisScroll: false,
          drawerAxisAttributed: false
        };
        (_a = swipeTouchProps.onTouchStart) == null ? void 0 : _a.call(swipeTouchProps, event);
      },
      onTouchEnd(event) {
        var _a;
        virtualKeyboard == null ? void 0 : virtualKeyboard.onTouchEnd(event);
        resetTouchTrackingState();
        (_a = swipeTouchProps.onTouchEnd) == null ? void 0 : _a.call(swipeTouchProps, event);
      },
      onTouchCancel(event) {
        var _a;
        virtualKeyboard == null ? void 0 : virtualKeyboard.onTouchCancel();
        resetTouchTrackingState();
        (_a = swipeTouchProps.onTouchCancel) == null ? void 0 : _a.call(swipeTouchProps, event);
      },
      // Drawer popups use drawer-specific nested state attributes.
      // Suppress DialogViewport's generic nested dialog attribute.
      [nestedDialogOpen]: void 0
    }),
    children: (0, import_jsx_runtime28.jsx)(DrawerViewportContext.Provider, {
      value: swipeProviderValue,
      children
    })
  });
});
if (true) DrawerViewport.displayName = "DrawerViewport";
function setBackdropSwipingAttribute(backdropElement, swiping3) {
  backdropElement == null ? void 0 : backdropElement.toggleAttribute(swiping, swiping3);
}
function isSwipeIgnoredTarget(target) {
  return Boolean(closest(target, BASE_UI_SWIPE_IGNORE_SELECTOR));
}
function isDrawerContentTarget(target) {
  return Boolean(closest(target, DRAWER_CONTENT_SELECTOR));
}
function getBaseSwipeSize(element, direction) {
  return direction === "left" || direction === "right" ? element.offsetWidth : element.offsetHeight;
}
function getBaseSwipeThreshold(element, direction) {
  return Math.max(getBaseSwipeSize(element, direction) * 0.5, MIN_SWIPE_THRESHOLD);
}
function isRangeInput(target, win) {
  return target instanceof win.HTMLInputElement && target.type === "range";
}
function isTextSelectionControl(target) {
  return target.tagName === "INPUT" || target.tagName === "TEXTAREA";
}
function hasExpandedSelectionWithinTarget(selection, target) {
  var _a, _b;
  const anchorElement = isElement(selection.anchorNode) ? selection.anchorNode : (_a = selection.anchorNode) == null ? void 0 : _a.parentElement;
  const focusElement = isElement(selection.focusNode) ? selection.focusNode : (_b = selection.focusNode) == null ? void 0 : _b.parentElement;
  return selection.containsNode(target, true) || contains(target, anchorElement) || contains(target, focusElement);
}
function shouldIgnoreSwipeForTextSelection(doc, rootElement) {
  var _a;
  const activeEl = activeElement(doc);
  if (activeEl && contains(rootElement, activeEl) && isTextSelectionControl(activeEl)) {
    const {
      selectionStart,
      selectionEnd
    } = activeEl;
    if (selectionStart != null && selectionEnd != null && selectionStart < selectionEnd) {
      return true;
    }
  }
  const selection = (_a = doc.getSelection) == null ? void 0 : _a.call(doc);
  if (!selection || selection.isCollapsed) {
    return false;
  }
  return hasExpandedSelectionWithinTarget(selection, rootElement);
}
function isEventOnRangeInput(event, win) {
  return event.composedPath().some((pathTarget) => isRangeInput(pathTarget, win));
}
function isReactTouchEventOnRangeInput(event) {
  return isEventOnRangeInput(event.nativeEvent, getWindow(event.currentTarget));
}
function updateTouchScrollPosition(touchState, touch) {
  touchState.lastX = touch.clientX;
  touchState.lastY = touch.clientY;
}
function shouldYieldTouchMove(touchState, event, touch, isVerticalScrollAxis) {
  if (touchState.preserveNativeCrossAxisScroll) {
    return true;
  }
  if (touchState.drawerAxisAttributed || touchState.allowSwipe === true || !touchState.hasCrossAxisGestureTarget) {
    return false;
  }
  if (!event.cancelable) {
    touchState.preserveNativeCrossAxisScroll = true;
    return true;
  }
  const drawerAxisGestureDelta = isVerticalScrollAxis ? touch.clientY - touchState.startY : touch.clientX - touchState.startX;
  const crossAxisGestureDelta = isVerticalScrollAxis ? touch.clientX - touchState.startX : touch.clientY - touchState.startY;
  const absDrawerAxisGestureDelta = Math.abs(drawerAxisGestureDelta);
  const absCrossAxisGestureDelta = Math.abs(crossAxisGestureDelta);
  if (absCrossAxisGestureDelta >= AXIS_LOCK_SLOP && absCrossAxisGestureDelta > absDrawerAxisGestureDelta + AXIS_LOCK_BIAS) {
    touchState.preserveNativeCrossAxisScroll = true;
    return true;
  }
  if (absDrawerAxisGestureDelta >= AXIS_LOCK_SLOP) {
    touchState.drawerAxisAttributed = true;
    return false;
  }
  return true;
}
function hasScrollableContentOnAxis(scrollTarget, axis) {
  return getScrollMetrics(scrollTarget, axis).max > 0;
}
function getScrollMetrics(scrollTarget, axis) {
  if (axis === "vertical") {
    const max2 = Math.max(0, scrollTarget.scrollHeight - scrollTarget.clientHeight);
    return {
      offset: scrollTarget.scrollTop,
      max: max2
    };
  }
  const max = Math.max(0, scrollTarget.scrollWidth - scrollTarget.clientWidth);
  return {
    offset: scrollTarget.scrollLeft,
    max
  };
}
function isAtSwipeStartEdge(scrollTarget, axis, direction) {
  const dismissFromStartEdge = shouldDismissFromStartEdge(direction, axis);
  const {
    offset,
    max
  } = getScrollMetrics(scrollTarget, axis);
  return dismissFromStartEdge ? offset <= 0 : offset >= max;
}
function canSwipeFromScrollEdgeOnMove(scrollTarget, axis, direction, delta) {
  const dismissFromStartEdge = shouldDismissFromStartEdge(direction, axis);
  const movingTowardDismiss = dismissFromStartEdge ? delta > 0 : delta < 0;
  if (!movingTowardDismiss) {
    return false;
  }
  return isAtSwipeStartEdge(scrollTarget, axis, direction);
}
function shouldDismissFromStartEdge(direction, axis) {
  return axis === "vertical" ? direction === "down" : direction === "right";
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/virtual-keyboard-provider/DrawerVirtualKeyboardProvider.mjs
var React69 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/viewport/DrawerViewportCssVars.mjs
var DrawerViewportCssVars_exports = {};
__export(DrawerViewportCssVars_exports, {
  keyboardInset: () => keyboardInset
});
var keyboardInset = "--drawer-keyboard-inset";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/virtual-keyboard-provider/DrawerVirtualKeyboardProvider.mjs
var import_jsx_runtime29 = __toESM(require_jsx_runtime(), 1);
var KEYBOARD_RESIZE_THRESHOLD = 60;
var KEYBOARD_VISIBILITY_MARGIN = 16;
var KEYBOARD_REALIGN_INTERVAL = 150;
var KEYBOARD_REALIGN_MAX_PASSES = 4;
var KEYBOARD_SETTLE_FRAME_LIMIT = 60;
var INPUT_TAP_MOVE_THRESHOLD = 10;
var INPUT_TAP_HIT_SLOP = 16;
var KEYBOARD_INPUT_TYPES = /* @__PURE__ */ new Set(["email", "number", "password", "search", "tel", "text", "url"]);
var KEYBOARD_TAP_BLOCKED = Symbol("KeyboardTapBlocked");
function DrawerVirtualKeyboardProvider(props) {
  const {
    children
  } = props;
  const store = useDialogRootContext();
  const open21 = store.useState("open");
  const mounted = store.useState("mounted");
  const modal2 = store.useState("modal");
  const nestedOpenDialogCount = store.useState("nestedOpenDialogCount");
  const viewportElement = store.useState("viewportElement");
  const rootElement = viewportElement;
  const nestedDrawerOpen2 = nestedOpenDialogCount > 0;
  const pendingKeyboardFocusMovedRef = React69.useRef(false);
  const keyboardTouchStartRef = React69.useRef(null);
  const focusedKeyboardTargetRef = React69.useRef(null);
  const keyboardScrollAdjustmentRef = React69.useRef(null);
  const programmaticKeyboardFocusRef = React69.useRef(false);
  const getKeyboardViewportRef = React69.useRef(null);
  const keyboardFocusFrame = useAnimationFrame();
  const keyboardRealignTimeout = useTimeout();
  const restoreKeyboardScrollAdjustment = useStableCallback(() => {
    const adjustment = keyboardScrollAdjustmentRef.current;
    if (!adjustment) {
      return;
    }
    adjustment.element.style.overflowAnchor = adjustment.overflowAnchor;
    adjustment.element.style.paddingBottom = adjustment.paddingBottom;
    adjustment.element.style.scrollPaddingBottom = adjustment.scrollPaddingBottom;
    keyboardScrollAdjustmentRef.current = null;
  });
  const setKeyboardScrollSlack = useStableCallback((element, slack) => {
    const roundedSlack = Math.max(0, Math.ceil(slack));
    let adjustment = keyboardScrollAdjustmentRef.current;
    if (adjustment && !adjustment.element.isConnected) {
      restoreKeyboardScrollAdjustment();
      adjustment = null;
    }
    if (roundedSlack === 0) {
      restoreKeyboardScrollAdjustment();
      return;
    }
    if (adjustment && adjustment.element !== element) {
      restoreKeyboardScrollAdjustment();
      adjustment = null;
    }
    if (!adjustment) {
      const styles = getComputedStyle2(element);
      adjustment = {
        element,
        overflowAnchor: element.style.overflowAnchor,
        paddingBottom: element.style.paddingBottom,
        scrollPaddingBottom: element.style.scrollPaddingBottom,
        computedPaddingBottom: Number.parseFloat(styles.paddingBottom) || 0,
        computedScrollPaddingBottom: Number.parseFloat(styles.scrollPaddingBottom) || 0
      };
      keyboardScrollAdjustmentRef.current = adjustment;
    }
    element.style.overflowAnchor = "none";
    element.style.paddingBottom = `${roundedSlack + Math.max(adjustment.computedPaddingBottom, KEYBOARD_VISIBILITY_MARGIN)}px`;
    element.style.scrollPaddingBottom = `${adjustment.computedScrollPaddingBottom + KEYBOARD_VISIBILITY_MARGIN}px`;
  });
  const animateKeyboardScroll = useStableCallback((element, scrollTop) => {
    var _a, _b;
    const win = getWindow(element);
    const behavior = ((_b = (_a = win.matchMedia) == null ? void 0 : _a.call(win, "(prefers-reduced-motion: reduce)")) == null ? void 0 : _b.matches) ? "auto" : "smooth";
    element.scrollTo({
      top: scrollTop,
      behavior
    });
  });
  const resetTouchTrackingState = useStableCallback(() => {
    pendingKeyboardFocusMovedRef.current = false;
    keyboardTouchStartRef.current = null;
  });
  React69.useEffect(() => {
    if (!mounted || !open21) {
      focusedKeyboardTargetRef.current = null;
      restoreKeyboardScrollAdjustment();
      keyboardFocusFrame.cancel();
      return void 0;
    }
    if (!rootElement) {
      restoreKeyboardScrollAdjustment();
      return void 0;
    }
    const doc = ownerDocument(rootElement);
    const win = getWindow(rootElement);
    const visualViewport = win.visualViewport;
    let keyboardScrollElement = null;
    let keyboardScrollDestination = 0;
    let keyboardScrollChecks = 0;
    let keyboardScrollObserved = -1;
    let keyboardVisualHeight = -1;
    let smallViewportProbe = null;
    const getKeyboardViewport = () => {
      if (!visualViewport || visualViewport.scale !== 1) {
        return null;
      }
      const layoutHeight = win.innerHeight;
      const visualHeight = visualViewport.height;
      if (layoutHeight - visualHeight > KEYBOARD_RESIZE_THRESHOLD) {
        keyboardVisualHeight = visualHeight;
      } else if (Math.abs(visualHeight - keyboardVisualHeight) > KEYBOARD_RESIZE_THRESHOLD) {
        keyboardVisualHeight = -1;
        return null;
      }
      if (!smallViewportProbe) {
        smallViewportProbe = doc.createElement("div");
        smallViewportProbe.style.cssText = "position:fixed;top:0;height:100svh;visibility:hidden";
        doc.body.appendChild(smallViewportProbe);
      }
      const layoutFollowsKeyboard = smallViewportProbe.offsetHeight - visualHeight <= KEYBOARD_RESIZE_THRESHOLD;
      const top = Math.max(0, visualViewport.offsetTop);
      return {
        top,
        // Fixed content already sits above the keyboard, so an inset would lift it twice.
        bottom: layoutFollowsKeyboard ? layoutHeight : Math.min(layoutHeight, top + visualHeight),
        resizing: layoutFollowsKeyboard && Math.abs(layoutHeight - visualHeight) >= 1
      };
    };
    getKeyboardViewportRef.current = getKeyboardViewport;
    const setDrawerKeyboardInset = (inset) => {
      rootElement.style.setProperty(keyboardInset, `${Math.max(0, Math.ceil(inset))}px`);
    };
    const baseScrollX = win.scrollX;
    const baseScrollY = win.scrollY;
    const restoreWindowScroll = () => {
      if (modal2 !== true || nestedDrawerOpen2 || !focusedKeyboardTargetRef.current || win.scrollX === baseScrollX && win.scrollY === baseScrollY || getKeyboardViewport() == null) {
        return false;
      }
      win.scrollTo({
        left: baseScrollX,
        top: baseScrollY,
        behavior: "instant"
      });
      return true;
    };
    let restorePreemptedFocus = null;
    const consumePreemptedFocus = () => {
      restorePreemptedFocus == null ? void 0 : restorePreemptedFocus();
      restorePreemptedFocus = null;
    };
    const preemptFocusReveal = (target, keyboardViewport) => {
      consumePreemptedFocus();
      const rect = target.getBoundingClientRect();
      restorePreemptedFocus = overrideGeometryDuringFocus(target, (keyboardViewport.top + keyboardViewport.bottom - rect.top - rect.bottom) / 2);
    };
    const alignFocusedKeyboardTarget = () => {
      consumePreemptedFocus();
      const target = focusedKeyboardTargetRef.current;
      if (nestedDrawerOpen2 || !target || !contains(rootElement, target)) {
        setDrawerKeyboardInset(0);
        restoreKeyboardScrollAdjustment();
        return;
      }
      restoreWindowScroll();
      const keyboardViewport = getKeyboardViewport();
      if (!keyboardViewport) {
        setDrawerKeyboardInset(0);
        restoreKeyboardScrollAdjustment();
        return;
      }
      setDrawerKeyboardInset(Math.max(0, win.innerHeight - keyboardViewport.bottom));
      const scrollTarget = findKeyboardScrollTarget(target, rootElement);
      if (!scrollTarget) {
        restoreKeyboardScrollAdjustment();
        return;
      }
      const scrollTargetRect = scrollTarget.getBoundingClientRect();
      const clippedBottom = Math.min(scrollTargetRect.bottom, keyboardViewport.bottom);
      const overlap = Math.max(0, scrollTargetRect.bottom - keyboardViewport.bottom);
      setKeyboardScrollSlack(scrollTarget, overlap);
      const maxScrollTop = Math.max(0, scrollTarget.scrollHeight - scrollTarget.clientHeight);
      if (maxScrollTop <= 0) {
        return;
      }
      const clippedTop = Math.max(scrollTargetRect.top, keyboardViewport.top);
      const visibleTop = clippedTop + KEYBOARD_VISIBILITY_MARGIN;
      const visibleBottom = clippedBottom - KEYBOARD_VISIBILITY_MARGIN;
      if (visibleBottom <= visibleTop) {
        return;
      }
      const targetRect = target.getBoundingClientRect();
      const nextScrollTop = scrollTarget.scrollTop + (targetRect.top + targetRect.bottom - visibleTop - visibleBottom) / 2;
      const destination = Math.round(clamp(nextScrollTop, 0, maxScrollTop));
      const settled = keyboardScrollElement === scrollTarget && !keyboardViewport.resizing && Math.abs(keyboardScrollDestination - destination) <= 1;
      if (!settled) {
        const checks = keyboardScrollElement === scrollTarget ? keyboardScrollChecks + 1 : 1;
        keyboardScrollElement = scrollTarget;
        keyboardScrollDestination = destination;
        keyboardScrollChecks = checks;
        keyboardScrollObserved = -1;
        if (checks <= KEYBOARD_SETTLE_FRAME_LIMIT) {
          keyboardFocusFrame.request(alignFocusedKeyboardTarget);
          return;
        }
      } else if (keyboardScrollObserved >= 0) {
        const current2 = scrollTarget.scrollTop;
        if (Math.abs(current2 - destination) <= 1) {
          return;
        }
        if (current2 !== keyboardScrollObserved) {
          keyboardScrollObserved = current2;
          return;
        }
      }
      keyboardScrollElement = scrollTarget;
      keyboardScrollDestination = destination;
      keyboardScrollChecks = 0;
      keyboardScrollObserved = scrollTarget.scrollTop;
      animateKeyboardScroll(scrollTarget, destination);
    };
    const scheduleKeyboardFocusAlignment = () => {
      keyboardFocusFrame.request(alignFocusedKeyboardTarget);
    };
    const scheduleDelayedKeyboardRealign = () => {
      let remainingPasses = KEYBOARD_REALIGN_MAX_PASSES;
      const realign = () => {
        alignFocusedKeyboardTarget();
        remainingPasses -= 1;
        if (remainingPasses > 0) {
          keyboardRealignTimeout.start(KEYBOARD_REALIGN_INTERVAL, realign);
        }
      };
      keyboardRealignTimeout.start(KEYBOARD_REALIGN_INTERVAL, realign);
    };
    const releaseFocusedKeyboardTarget = () => {
      focusedKeyboardTargetRef.current = null;
      keyboardVisualHeight = -1;
      keyboardRealignTimeout.clear();
      scheduleKeyboardFocusAlignment();
    };
    const captureFocusedKeyboardTarget = (eventTarget) => {
      if (nestedDrawerOpen2) {
        return false;
      }
      const target = resolveKeyboardInputTarget(eventTarget);
      if (!target || !contains(rootElement, target)) {
        return false;
      }
      if (focusedKeyboardTargetRef.current !== target) {
        keyboardScrollElement = null;
      }
      focusedKeyboardTargetRef.current = target;
      return true;
    };
    const handleFocus = (event) => {
      const target = focusedKeyboardTargetRef.current;
      if (restorePreemptedFocus && target && target === getTarget(event)) {
        target.focus({
          preventScroll: true
        });
      }
    };
    const handleFocusIn = (event) => {
      programmaticKeyboardFocusRef.current = false;
      consumePreemptedFocus();
      if (!captureFocusedKeyboardTarget(getTarget(event))) {
        releaseFocusedKeyboardTarget();
        return;
      }
      if (getKeyboardViewport() != null) {
        scheduleDelayedKeyboardRealign();
      }
      scheduleKeyboardFocusAlignment();
    };
    const handleFocusOut = (event) => {
      if (programmaticKeyboardFocusRef.current) {
        return;
      }
      if (captureFocusedKeyboardTarget(event.relatedTarget)) {
        const target = focusedKeyboardTargetRef.current;
        const keyboardViewport = getKeyboardViewport();
        if (target && keyboardViewport) {
          preemptFocusReveal(target, keyboardViewport);
        }
        scheduleKeyboardFocusAlignment();
        return;
      }
      releaseFocusedKeyboardTarget();
    };
    const handleViewportUpdate = () => {
      if (focusedKeyboardTargetRef.current || captureFocusedKeyboardTarget(activeElement(doc))) {
        scheduleKeyboardFocusAlignment();
      }
    };
    const cleanupListeners = [];
    if (visualViewport) {
      cleanupListeners.push(
        addEventListener(visualViewport, "resize", handleViewportUpdate),
        addEventListener(visualViewport, "scroll", handleViewportUpdate),
        // Chrome can keep resizing the layout viewport after visual viewport events stop.
        addEventListener(win, "resize", handleViewportUpdate)
      );
    }
    const handleWindowScroll = () => {
      if (restoreWindowScroll()) {
        scheduleKeyboardFocusAlignment();
      }
    };
    const cancelKeyboardRealignOnPointerDown = () => {
      if (focusedKeyboardTargetRef.current) {
        keyboardFocusFrame.cancel();
      }
      keyboardRealignTimeout.clear();
      keyboardScrollElement = null;
    };
    cleanupListeners.push(addEventListener(doc, "focus", handleFocus, true), addEventListener(doc, "focusin", handleFocusIn, true), addEventListener(doc, "focusout", handleFocusOut, true), addEventListener(win, "scroll", handleWindowScroll), addEventListener(doc, "pointerdown", cancelKeyboardRealignOnPointerDown, true));
    if (captureFocusedKeyboardTarget(activeElement(doc))) {
      scheduleKeyboardFocusAlignment();
    }
    return () => {
      cleanupListeners.forEach((cleanup) => cleanup());
      consumePreemptedFocus();
      focusedKeyboardTargetRef.current = null;
      restoreKeyboardScrollAdjustment();
      keyboardFocusFrame.cancel();
      keyboardRealignTimeout.clear();
      getKeyboardViewportRef.current = null;
      smallViewportProbe == null ? void 0 : smallViewportProbe.remove();
      rootElement.style.removeProperty(keyboardInset);
    };
  }, [animateKeyboardScroll, keyboardFocusFrame, keyboardRealignTimeout, modal2, mounted, nestedDrawerOpen2, open21, restoreKeyboardScrollAdjustment, rootElement, setKeyboardScrollSlack]);
  const onTouchStart = useStableCallback((event) => {
    const touch = event.touches[0];
    pendingKeyboardFocusMovedRef.current = false;
    keyboardTouchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY
    };
  });
  const onTouchMove = useStableCallback((event) => {
    const touch = event.touches[0];
    const touchStart = keyboardTouchStartRef.current;
    if (!touch || !touchStart || pendingKeyboardFocusMovedRef.current) {
      return;
    }
    if (Math.abs(touch.clientX - touchStart.x) > INPUT_TAP_MOVE_THRESHOLD || Math.abs(touch.clientY - touchStart.y) > INPUT_TAP_MOVE_THRESHOLD) {
      pendingKeyboardFocusMovedRef.current = true;
    }
  });
  const onTouchEnd = useStableCallback((event) => {
    var _a;
    if (!open21 || !mounted || nestedDrawerOpen2 || !rootElement || !keyboardTouchStartRef.current || pendingKeyboardFocusMovedRef.current) {
      resetTouchTrackingState();
      return;
    }
    const touch = event.changedTouches[0] ?? event.touches[0];
    const root = rootElement.getRootNode();
    const nativeEventTarget = getTarget(event.nativeEvent);
    const pointTarget = touch ? resolveKeyboardTouchTargetFromPoint(root, touch.clientX, touch.clientY) : null;
    if (pointTarget === KEYBOARD_TAP_BLOCKED) {
      resetTouchTrackingState();
      return;
    }
    const keyboardTarget = touch && (pointTarget ?? resolveKeyboardTouchTarget(nativeEventTarget));
    if (keyboardTarget && (!contains(rootElement, keyboardTarget.focusTarget) || !contains(rootElement, keyboardTarget.clickTarget))) {
      resetTouchTrackingState();
      return;
    }
    if (keyboardTarget) {
      const {
        clickTarget: keyboardClickTarget,
        focusTarget: keyboardFocusTarget
      } = keyboardTarget;
      const win = getWindow(keyboardFocusTarget);
      if (win.visualViewport && win.visualViewport.scale !== 1) {
        resetTouchTrackingState();
        return;
      }
      if (activeElement(ownerDocument(keyboardFocusTarget)) === keyboardFocusTarget && (!win.visualViewport || ((_a = getKeyboardViewportRef.current) == null ? void 0 : _a.call(getKeyboardViewportRef)) != null)) {
        resetTouchTrackingState();
        return;
      }
      event.preventDefault();
      programmaticKeyboardFocusRef.current = true;
      try {
        focusKeyboardInputWithoutPageScroll(keyboardFocusTarget);
      } finally {
        programmaticKeyboardFocusRef.current = false;
      }
      dispatchKeyboardClick(keyboardClickTarget, touch);
      if (keyboardClickTarget !== keyboardFocusTarget && activeElement(ownerDocument(keyboardFocusTarget)) === keyboardFocusTarget) {
        keyboardFocusTarget.focus({
          preventScroll: true
        });
      }
      resetTouchTrackingState();
      return;
    }
    resetTouchTrackingState();
  });
  const contextValue = React69.useMemo(() => ({
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    onTouchCancel: resetTouchTrackingState
  }), [onTouchEnd, onTouchMove, onTouchStart, resetTouchTrackingState]);
  return (0, import_jsx_runtime29.jsx)(DrawerVirtualKeyboardContext.Provider, {
    value: contextValue,
    children
  });
}
function isKeyboardInputElement(element) {
  if (element.isContentEditable) {
    return true;
  }
  const win = getWindow(element);
  if (element instanceof win.HTMLTextAreaElement || element instanceof win.HTMLInputElement && KEYBOARD_INPUT_TYPES.has(element.type)) {
    return !element.matches(":disabled");
  }
  return false;
}
function resolveKeyboardInputTarget(target) {
  if (!isHTMLElement(target)) {
    return null;
  }
  if (isKeyboardInputElement(target)) {
    return target.isContentEditable ? getContentEditableHost(target) : target;
  }
  const label = closest(target, "label");
  const control = (label == null ? void 0 : label.control) ?? null;
  return isHTMLElement(control) && isKeyboardInputElement(control) ? control : null;
}
function resolveKeyboardTouchTarget(target) {
  if (!isHTMLElement(target)) {
    return null;
  }
  const focusTarget = resolveKeyboardInputTarget(target);
  if (!focusTarget) {
    return null;
  }
  return {
    focusTarget,
    clickTarget: target
  };
}
function getContentEditableHost(element) {
  var _a;
  let host = element;
  while ((_a = host.parentElement) == null ? void 0 : _a.isContentEditable) {
    host = host.parentElement;
  }
  return host;
}
function resolveKeyboardTouchTargetFromPoint(root, clientX, clientY) {
  const exactTarget = getElementAtPoint(root, clientX, clientY);
  if (isHTMLElement(exactTarget)) {
    const exactKeyboardTarget = resolveKeyboardInputTarget(exactTarget);
    if (exactKeyboardTarget) {
      return {
        focusTarget: exactKeyboardTarget,
        clickTarget: exactTarget
      };
    }
  }
  if (isInteractiveElement(exactTarget) || closest(exactTarget, "label") != null) {
    return KEYBOARD_TAP_BLOCKED;
  }
  for (const [offsetX, offsetY] of [[0, INPUT_TAP_HIT_SLOP], [0, -INPUT_TAP_HIT_SLOP], [INPUT_TAP_HIT_SLOP, 0], [-INPUT_TAP_HIT_SLOP, 0]]) {
    const keyboardTarget = resolveKeyboardInputTarget(getElementAtPoint(root, clientX + offsetX, clientY + offsetY));
    if (keyboardTarget) {
      return {
        focusTarget: keyboardTarget,
        clickTarget: keyboardTarget
      };
    }
  }
  return null;
}
function dispatchKeyboardClick(target, touch) {
  const win = getWindow(target);
  const ClickEvent = win.PointerEvent ?? win.MouseEvent;
  target.dispatchEvent(new ClickEvent("click", {
    bubbles: true,
    cancelable: true,
    clientX: touch.clientX,
    clientY: touch.clientY,
    detail: 1,
    view: win
  }));
}
function focusKeyboardInputWithoutPageScroll(target) {
  const wasFocused = activeElement(ownerDocument(target)) === target;
  const restoreStyles = overrideGeometryDuringFocus(target, -2e3);
  try {
    if (wasFocused) {
      target.blur();
    }
    target.focus({
      preventScroll: true
    });
  } finally {
    restoreStyles();
  }
}
function overrideGeometryDuringFocus(target, translateY) {
  const previousOpacity = target.style.opacity;
  const previousTransform = target.style.transform;
  const previousTransition = target.style.transition;
  target.style.transition = "none";
  target.style.opacity = "0";
  target.style.transform = `translateY(${translateY}px)`;
  return () => {
    target.style.opacity = previousOpacity;
    target.style.transform = previousTransform;
    target.style.transition = previousTransition;
  };
}
function findKeyboardScrollTarget(target, root) {
  const scrollStart = getParentNode(target);
  return findScrollableTouchTarget(scrollStart, root, "vertical") ?? findScrollableTouchTarget(scrollStart, root, "vertical", true);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/handle.mjs
var DrawerHandle = class extends DialogHandle {
};
function createDrawerHandle() {
  return new DrawerHandle();
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/backdrop/DrawerBackdropDataAttributes.mjs
var DrawerBackdropDataAttributes_exports = {};
__export(DrawerBackdropDataAttributes_exports, {
  closed: () => closed7,
  endingStyle: () => endingStyle8,
  open: () => open10,
  startingStyle: () => startingStyle8
});
var open10 = CommonPopupDataAttributes_exports.open;
var closed7 = CommonPopupDataAttributes_exports.closed;
var startingStyle8 = CommonPopupDataAttributes_exports.startingStyle;
var endingStyle8 = CommonPopupDataAttributes_exports.endingStyle;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/drawer/viewport/DrawerViewportDataAttributes.mjs
var DrawerViewportDataAttributes_exports = {};
__export(DrawerViewportDataAttributes_exports, {
  closed: () => closed8,
  endingStyle: () => endingStyle9,
  nested: () => nested,
  open: () => open11,
  startingStyle: () => startingStyle9
});
var open11 = CommonPopupDataAttributes_exports.open;
var closed8 = CommonPopupDataAttributes_exports.closed;
var startingStyle9 = CommonPopupDataAttributes_exports.startingStyle;
var endingStyle9 = CommonPopupDataAttributes_exports.endingStyle;
var nested = "data-nested";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/fieldset/index.parts.mjs
var index_parts_exports6 = {};
__export(index_parts_exports6, {
  Legend: () => FieldsetLegend,
  Root: () => FieldsetRoot
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/fieldset/root/FieldsetRoot.mjs
var React70 = __toESM(require_react(), 1);
var import_jsx_runtime30 = __toESM(require_jsx_runtime(), 1);
var FieldsetRoot = React70.forwardRef(function FieldsetRoot2(componentProps, forwardedRef) {
  var _a;
  const {
    render,
    className,
    style,
    disabled: disabledProp = false,
    ...elementProps
  } = componentProps;
  const [legendId, setLegendId] = React70.useState(void 0);
  const parentDisabled = (_a = useFieldsetRootContext(true)) == null ? void 0 : _a.disabled;
  const disabled39 = parentDisabled || disabledProp;
  const state = {
    disabled: disabled39
  };
  const element = useRenderElement("fieldset", componentProps, {
    ref: forwardedRef,
    state,
    props: [{
      "aria-labelledby": legendId,
      disabled: disabled39
    }, elementProps]
  });
  const contextValue = React70.useMemo(() => ({
    legendId,
    setLegendId,
    disabled: disabled39
  }), [legendId, setLegendId, disabled39]);
  return (0, import_jsx_runtime30.jsx)(FieldsetRootContext.Provider, {
    value: contextValue,
    children: element
  });
});
if (true) FieldsetRoot.displayName = "FieldsetRoot";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/fieldset/legend/FieldsetLegend.mjs
var React71 = __toESM(require_react(), 1);
var FieldsetLegend = React71.forwardRef(function FieldsetLegend2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    id: idProp,
    ...elementProps
  } = componentProps;
  const {
    disabled: disabled39,
    setLegendId
  } = useFieldsetRootContext();
  const id = useRegisteredLabelId(idProp, setLegendId);
  const state = {
    disabled: disabled39
  };
  const element = useRenderElement("div", componentProps, {
    state,
    ref: forwardedRef,
    props: [{
      id
    }, elementProps]
  });
  return element;
});
if (true) FieldsetLegend.displayName = "FieldsetLegend";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/fieldset/legend/FieldsetLegendDataAttributes.mjs
var FieldsetLegendDataAttributes_exports = {};
__export(FieldsetLegendDataAttributes_exports, {
  disabled: () => disabled16
});
var disabled16 = "data-disabled";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/form/Form.mjs
var React72 = __toESM(require_react(), 1);
var import_jsx_runtime31 = __toESM(require_jsx_runtime(), 1);
var Form = React72.forwardRef(function Form2(componentProps, forwardedRef) {
  const {
    render,
    className,
    validationMode = "onSubmit",
    errors: externalErrors,
    onSubmit,
    onFormSubmit,
    actionsRef,
    style,
    ...elementProps
  } = componentProps;
  const formRef = React72.useRef({
    fields: /* @__PURE__ */ new Map()
  });
  const elementRef = React72.useRef(null);
  const submittedRef = React72.useRef(false);
  const submitCountRef = React72.useRef(0);
  const focusFirstInvalid = useStableCallback(() => {
    let hasInvalid = false;
    let firstControl = null;
    for (const field of formRef.current.fields.values()) {
      if (field.validityData.state.valid !== false) {
        continue;
      }
      hasInvalid = true;
      const control = field.controlRef.current;
      if (control && (!firstControl || comesBeforeInSameTree(control, firstControl))) {
        firstControl = control;
      }
    }
    if (firstControl) {
      firstControl.focus();
      if (firstControl.tagName === "INPUT") {
        firstControl.select();
      }
      return true;
    }
    return hasInvalid;
  });
  const [errors, setErrors] = React72.useState(externalErrors);
  useValueChanged(externalErrors, () => {
    setErrors(externalErrors);
  });
  React72.useEffect(() => {
    if (!submittedRef.current) {
      return;
    }
    submittedRef.current = false;
    focusFirstInvalid();
  }, [errors, focusFirstInvalid]);
  React72.useImperativeHandle(actionsRef, () => ({
    validate(fieldName) {
      var _a;
      if (fieldName) {
        (_a = Array.from(formRef.current.fields.values()).find((field) => field.name === fieldName)) == null ? void 0 : _a.validate();
      } else {
        formRef.current.fields.forEach((field) => {
          field.validate();
        });
      }
    }
  }), []);
  const element = useRenderElement("form", componentProps, {
    ref: [forwardedRef, elementRef],
    props: [{
      noValidate: true,
      onSubmit(event) {
        submitCountRef.current += 1;
        formRef.current.fields.forEach((field) => {
          field.validate();
        });
        if (focusFirstInvalid()) {
          event.preventDefault();
          return;
        }
        submittedRef.current = true;
        onSubmit == null ? void 0 : onSubmit(event);
        if (onFormSubmit) {
          event.preventDefault();
          const formValues = {};
          formRef.current.fields.forEach((field) => {
            if (field.name) {
              formValues[field.name] = field.getValue();
            }
          });
          onFormSubmit(formValues, createGenericEventDetails(reason_parts_exports.none, event.nativeEvent));
        }
      }
    }, elementProps]
  });
  const clearErrors = useStableCallback((name) => {
    if (!name) {
      return;
    }
    setErrors((previousErrors) => {
      if (!previousErrors || !Object.hasOwn(previousErrors, name)) {
        return previousErrors;
      }
      const nextErrors = {
        ...previousErrors
      };
      delete nextErrors[name];
      return nextErrors;
    });
  });
  const contextValue = React72.useMemo(() => ({
    elementRef,
    formRef,
    validationMode,
    errors: errors ?? EMPTY_OBJECT,
    clearErrors,
    submitCountRef
  }), [formRef, validationMode, errors, clearErrors]);
  return (0, import_jsx_runtime31.jsx)(FormContext.Provider, {
    value: contextValue,
    children: element
  });
});
if (true) Form.displayName = "Form";
function comesBeforeInSameTree(element, reference) {
  const position = element.compareDocumentPosition(reference);
  return (position & Node.DOCUMENT_POSITION_DISCONNECTED) === 0 && (position & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menubar/Menubar.mjs
var React73 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menubar/MenubarDataAttributes.mjs
var MenubarDataAttributes_exports = {};
__export(MenubarDataAttributes_exports, {
  hasSubmenuOpen: () => hasSubmenuOpen,
  modal: () => modal,
  orientation: () => orientation3
});
var modal = "data-modal";
var orientation3 = "data-orientation";
var hasSubmenuOpen = "data-has-submenu-open";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menubar/Menubar.mjs
var import_jsx_runtime32 = __toESM(require_jsx_runtime(), 1);
var menubarStateAttributesMapping = {
  hasSubmenuOpen(value) {
    return value ? {
      [hasSubmenuOpen]: ""
    } : null;
  }
};
var Menubar = React73.forwardRef(function Menubar2(props, forwardedRef) {
  const {
    orientation: orientation19 = "horizontal",
    loopFocus = true,
    render,
    className,
    modal: modal2 = true,
    disabled: disabled39 = false,
    id: idProp,
    style,
    ...elementProps
  } = props;
  const [contentElement, setContentElement] = React73.useState(null);
  const [hasSubmenuOpen2, setHasSubmenuOpen] = React73.useState(false);
  const id = useBaseUiId(idProp);
  const state = {
    orientation: orientation19,
    modal: modal2,
    hasSubmenuOpen: hasSubmenuOpen2
  };
  const allowMouseUpTriggerRef = React73.useRef(false);
  const context = React73.useMemo(() => ({
    contentElement,
    setContentElement,
    setHasSubmenuOpen,
    hasSubmenuOpen: hasSubmenuOpen2,
    modal: modal2,
    disabled: disabled39,
    orientation: orientation19,
    allowMouseUpTriggerRef,
    rootId: id
  }), [contentElement, hasSubmenuOpen2, modal2, disabled39, orientation19, id]);
  return (0, import_jsx_runtime32.jsx)(MenubarContext.Provider, {
    value: context,
    children: (0, import_jsx_runtime32.jsx)(FloatingTree, {
      children: (0, import_jsx_runtime32.jsx)(MenubarContent, {
        children: (0, import_jsx_runtime32.jsx)(CompositeRoot, {
          render,
          className,
          style,
          state,
          stateAttributesMapping: menubarStateAttributesMapping,
          refs: [forwardedRef, setContentElement],
          props: [{
            role: "menubar",
            id,
            "aria-orientation": orientation19
          }, elementProps],
          orientation: orientation19,
          loopFocus,
          enableHomeAndEndKeys: true,
          highlightItemOnHover: hasSubmenuOpen2
        })
      })
    })
  });
});
if (true) Menubar.displayName = "Menubar";
function MenubarContent(props) {
  const nodeId = useFloatingNodeId();
  const {
    events: menuEvents
  } = useFloatingTree();
  const rootContext = useMenubarContext();
  React73.useEffect(() => {
    function onSubmenuOpenChange(details) {
      if (!details.nodeId || details.parentNodeId !== nodeId) {
        return;
      }
      if (details.open) {
        if (!rootContext.hasSubmenuOpen) {
          rootContext.setHasSubmenuOpen(true);
        }
      } else if (details.reason !== reason_parts_exports.siblingOpen && details.reason !== reason_parts_exports.listNavigation) {
        rootContext.setHasSubmenuOpen(false);
      }
    }
    menuEvents.on("menuopenchange", onSubmenuOpenChange);
    return () => {
      menuEvents.off("menuopenchange", onSubmenuOpenChange);
    };
  }, [menuEvents, nodeId, rootContext]);
  return (0, import_jsx_runtime32.jsx)(FloatingNode, {
    id: nodeId,
    children: props.children
  });
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/meter/index.parts.mjs
var index_parts_exports7 = {};
__export(index_parts_exports7, {
  Indicator: () => MeterIndicator,
  Label: () => MeterLabel,
  Root: () => MeterRoot,
  Track: () => MeterTrack,
  Value: () => MeterValue
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/meter/root/MeterRoot.mjs
var React75 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/formatNumber.mjs
var cache = /* @__PURE__ */ new Map();
function getFormatter(locale, options) {
  const optionsString = JSON.stringify({
    locale: stringifyLocale(locale),
    options
  });
  const cachedFormatter = cache.get(optionsString);
  if (cachedFormatter) {
    return cachedFormatter;
  }
  const formatter = new Intl.NumberFormat(locale, options);
  cache.set(optionsString, formatter);
  return formatter;
}
function formatNumber(value, locale, options) {
  if (value == null) {
    return "";
  }
  return getFormatter(locale, options).format(value);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/meter/root/MeterRootContext.mjs
var React74 = __toESM(require_react(), 1);
var MeterRootContext = React74.createContext(void 0);
if (true) MeterRootContext.displayName = "MeterRootContext";
function useMeterRootContext() {
  const context = React74.useContext(MeterRootContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: MeterRootContext is missing. Meter parts must be placed within <Meter.Root>." : formatErrorMessage_default(38));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/valueToPercent.mjs
function valueToPercent(value, min, max) {
  return (value - min) * 100 / (max - min);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/meter/root/MeterRoot.mjs
var import_jsx_runtime33 = __toESM(require_jsx_runtime(), 1);
var MeterRoot = React75.forwardRef(function MeterRoot2(componentProps, forwardedRef) {
  const {
    format,
    getAriaValueText,
    locale,
    max = 100,
    min = 0,
    value: valueProp,
    render,
    className,
    children,
    style,
    ...elementProps
  } = componentProps;
  const [labelId, setLabelId] = React75.useState();
  const rawPercentage = valueToPercent(valueProp, min, max);
  const percentageValue = clamp(Number.isNaN(rawPercentage) ? 0 : rawPercentage, 0, 100);
  const clampedValue = clamp(Number.isNaN(valueProp) ? min : valueProp, min, max);
  const formattedValue = format ? formatNumber(clampedValue, locale, format) : formatNumber(percentageValue / 100, locale, {
    style: "percent"
  });
  let ariaValuetext = formattedValue;
  if (getAriaValueText) {
    ariaValuetext = getAriaValueText(formattedValue, valueProp);
  }
  const defaultProps = {
    "aria-labelledby": labelId,
    "aria-valuemax": max,
    "aria-valuemin": min,
    "aria-valuenow": clampedValue,
    "aria-valuetext": ariaValuetext,
    role: "meter",
    children: (0, import_jsx_runtime33.jsxs)(React75.Fragment, {
      children: [children, (0, import_jsx_runtime33.jsx)("span", {
        role: "presentation",
        style: visuallyHidden,
        children: "x"
      })]
    })
  };
  const contextValue = React75.useMemo(() => ({
    formattedValue,
    percentageValue,
    setLabelId,
    value: valueProp
  }), [formattedValue, percentageValue, setLabelId, valueProp]);
  const element = useRenderElement("div", componentProps, {
    ref: forwardedRef,
    props: [defaultProps, elementProps]
  });
  return (0, import_jsx_runtime33.jsx)(MeterRootContext.Provider, {
    value: contextValue,
    children: element
  });
});
if (true) MeterRoot.displayName = "MeterRoot";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/meter/track/MeterTrack.mjs
var React76 = __toESM(require_react(), 1);
var MeterTrack = React76.forwardRef(function MeterTrack2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  return useRenderElement("div", componentProps, {
    ref: forwardedRef,
    props: elementProps
  });
});
if (true) MeterTrack.displayName = "MeterTrack";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/meter/indicator/MeterIndicator.mjs
var React77 = __toESM(require_react(), 1);
var MeterIndicator = React77.forwardRef(function MeterIndicator2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    percentageValue
  } = useMeterRootContext();
  return useRenderElement("div", componentProps, {
    ref: forwardedRef,
    props: [{
      style: {
        insetInlineStart: 0,
        height: "inherit",
        width: `${percentageValue}%`
      }
    }, elementProps]
  });
});
if (true) MeterIndicator.displayName = "MeterIndicator";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/meter/value/MeterValue.mjs
var React78 = __toESM(require_react(), 1);
var MeterValue = React78.forwardRef(function MeterValue2(componentProps, forwardedRef) {
  const {
    className,
    render,
    children,
    style,
    ...elementProps
  } = componentProps;
  const {
    value,
    formattedValue
  } = useMeterRootContext();
  return useRenderElement("span", componentProps, {
    ref: forwardedRef,
    props: [{
      "aria-hidden": true,
      children: typeof children === "function" ? children(formattedValue, value) : formattedValue
    }, elementProps]
  });
});
if (true) MeterValue.displayName = "MeterValue";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/meter/label/MeterLabel.mjs
var React79 = __toESM(require_react(), 1);
var MeterLabel = React79.forwardRef(function MeterLabel2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    id: idProp,
    ...elementProps
  } = componentProps;
  const {
    setLabelId
  } = useMeterRootContext();
  const id = useRegisteredLabelId(idProp, setLabelId);
  return useRenderElement("span", componentProps, {
    ref: forwardedRef,
    props: [{
      id,
      role: "presentation"
    }, elementProps]
  });
});
if (true) MeterLabel.displayName = "MeterLabel";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/index.parts.mjs
var index_parts_exports8 = {};
__export(index_parts_exports8, {
  Arrow: () => NavigationMenuArrow,
  Backdrop: () => NavigationMenuBackdrop,
  Content: () => NavigationMenuContent,
  Icon: () => NavigationMenuIcon,
  Item: () => NavigationMenuItem,
  Link: () => NavigationMenuLink,
  List: () => NavigationMenuList,
  Popup: () => NavigationMenuPopup,
  Portal: () => NavigationMenuPortal,
  Positioner: () => NavigationMenuPositioner,
  Root: () => NavigationMenuRoot,
  Trigger: () => NavigationMenuTrigger,
  Viewport: () => NavigationMenuViewport
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/root/NavigationMenuRoot.mjs
var React81 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/root/NavigationMenuRootContext.mjs
var React80 = __toESM(require_react(), 1);
var NavigationMenuRootContext = React80.createContext(void 0);
if (true) NavigationMenuRootContext.displayName = "NavigationMenuRootContext";
if (true) {
  NavigationMenuRootContext.displayName = "NavigationMenuRootContext";
}
function useNavigationMenuRootContext(optional) {
  const context = React80.useContext(NavigationMenuRootContext);
  if (context === void 0 && !optional) {
    throw new Error(true ? "Base UI: NavigationMenuRootContext is missing. Navigation Menu parts must be placed within <NavigationMenu.Root>." : formatErrorMessage_default(41));
  }
  return context;
}
var NavigationMenuTreeContext = React80.createContext(void 0);
if (true) NavigationMenuTreeContext.displayName = "NavigationMenuTreeContext";
function useNavigationMenuTreeContext() {
  return React80.useContext(NavigationMenuTreeContext);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/positioner/NavigationMenuPositionerCssVars.mjs
var NavigationMenuPositionerCssVars_exports = {};
__export(NavigationMenuPositionerCssVars_exports, {
  anchorHeight: () => anchorHeight2,
  anchorWidth: () => anchorWidth2,
  availableHeight: () => availableHeight2,
  availableWidth: () => availableWidth2,
  positionerHeight: () => positionerHeight,
  positionerWidth: () => positionerWidth,
  transformOrigin: () => transformOrigin2
});
var availableWidth2 = "--available-width";
var availableHeight2 = "--available-height";
var anchorWidth2 = "--anchor-width";
var anchorHeight2 = "--anchor-height";
var transformOrigin2 = "--transform-origin";
var positionerWidth = "--positioner-width";
var positionerHeight = "--positioner-height";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/popup/NavigationMenuPopupCssVars.mjs
var NavigationMenuPopupCssVars_exports = {};
__export(NavigationMenuPopupCssVars_exports, {
  popupHeight: () => popupHeight,
  popupWidth: () => popupWidth
});
var popupWidth = "--popup-width";
var popupHeight = "--popup-height";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/utils/setSharedFixedSize.mjs
function setSharedFixedSize(popupElement, positionerElement, width, height2) {
  popupElement.style.setProperty(popupWidth, `${width}px`);
  popupElement.style.setProperty(popupHeight, `${height2}px`);
  positionerElement.style.setProperty(positionerWidth, `${width}px`);
  positionerElement.style.setProperty(positionerHeight, `${height2}px`);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/root/NavigationMenuRoot.mjs
var import_jsx_runtime34 = __toESM(require_jsx_runtime(), 1);
var blockedReturnFocusReasons = /* @__PURE__ */ new Set([reason_parts_exports.triggerHover, reason_parts_exports.outsidePress, reason_parts_exports.focusOut]);
function getPositionerFixedSize(positionerElement) {
  const width = parseFloat(positionerElement.style.getPropertyValue(positionerWidth)) || 0;
  const height2 = parseFloat(positionerElement.style.getPropertyValue(positionerHeight)) || 0;
  if (width <= 0 || height2 <= 0) {
    return null;
  }
  return {
    width,
    height: height2
  };
}
var NavigationMenuRoot = React81.forwardRef(function NavigationMenuRoot2(componentProps, forwardedRef) {
  const {
    defaultValue = null,
    value: valueParam,
    onValueChange,
    actionsRef,
    delay = 50,
    closeDelay = 50,
    orientation: orientation19 = "horizontal",
    onOpenChangeComplete
  } = componentProps;
  const nested2 = useFloatingParentNodeId() != null;
  const parentRootContext = useNavigationMenuRootContext(true);
  const [value, setValueUnwrapped] = useControlled({
    controlled: valueParam,
    default: defaultValue,
    name: "NavigationMenu",
    state: "value"
  });
  const open21 = value != null;
  const closeReasonRef = React81.useRef(void 0);
  const rootRef = React81.useRef(null);
  const [positionerElement, setPositionerElement] = React81.useState(null);
  const [popupElement, setPopupElement] = React81.useState(null);
  const [viewportElement, setViewportElement] = React81.useState(null);
  const [viewportTargetElement, setViewportTargetElement] = React81.useState(null);
  const [activationDirection3, setActivationDirection] = React81.useState(null);
  const [floatingRootContext, setFloatingRootContext] = React81.useState(void 0);
  const [viewportInert, setViewportInert] = React81.useState(false);
  const prevTriggerElementRef = React81.useRef(null);
  const currentContentRef = React81.useRef(null);
  const beforeInsideRef = React81.useRef(null);
  const afterInsideRef = React81.useRef(null);
  const beforeOutsideRef = React81.useRef(null);
  const afterOutsideRef = React81.useRef(null);
  const popupAutoSizeResetRef = React81.useRef({
    abortController: null,
    owner: null
  });
  const [preventUnmountOnClose, setPreventUnmountOnClose] = React81.useState(false);
  const {
    mounted,
    transitionStatus,
    preventUnmountingOnClose,
    forceUnmount: handleUnmount
  } = useUnmountAfterClose({
    open: open21,
    ref: {
      current: popupElement
    },
    preventUnmountOnClose,
    setPreventUnmountOnClose,
    onUnmount() {
      const doc = ownerDocument(rootRef.current);
      const activeEl = activeElement(doc);
      const isReturnFocusBlocked = closeReasonRef.current ? blockedReturnFocusReasons.has(closeReasonRef.current) : false;
      if (!isReturnFocusBlocked && isHTMLElement(prevTriggerElementRef.current) && (activeEl === ownerDocument(popupElement).body || contains(popupElement, activeEl)) && popupElement) {
        prevTriggerElementRef.current.focus({
          preventScroll: true
        });
        prevTriggerElementRef.current = void 0;
      }
      onOpenChangeComplete == null ? void 0 : onOpenChangeComplete(false);
      setActivationDirection(null);
      setFloatingRootContext(void 0);
      currentContentRef.current = null;
      closeReasonRef.current = void 0;
    }
  });
  useOpenChangeComplete({
    enabled: mounted && !open21 && !preventUnmountingOnClose,
    open: open21,
    ref: {
      current: viewportTargetElement
    },
    onComplete() {
      if (!open21) {
        handleUnmount();
      }
    }
  });
  useIsoLayoutEffect(() => {
    if (open21) {
      return;
    }
    if (!positionerElement || !popupElement) {
      return;
    }
    const closeTransitionSize = getPositionerFixedSize(positionerElement);
    if (!closeTransitionSize) {
      return;
    }
    setSharedFixedSize(popupElement, positionerElement, closeTransitionSize.width, closeTransitionSize.height);
  }, [open21, popupElement, positionerElement]);
  React81.useEffect(() => {
    setViewportInert(false);
  }, [value]);
  const setValue = useStableCallback((nextValue, eventDetails) => {
    if (nextValue == null) {
      closeReasonRef.current = eventDetails.reason;
    }
    const changeEventDetails = eventDetails;
    const shouldPreventUnmountOnClose = attachPreventUnmountOnClose(changeEventDetails);
    if (nextValue !== value) {
      onValueChange == null ? void 0 : onValueChange(nextValue, changeEventDetails);
    }
    if (eventDetails.isCanceled) {
      return;
    }
    if (nextValue == null) {
      if (value != null) {
        setPreventUnmountOnClose(shouldPreventUnmountOnClose());
      }
      setActivationDirection(null);
      setFloatingRootContext(void 0);
    }
    setValueUnwrapped(nextValue);
    if (nested2 && nextValue == null && eventDetails.reason === reason_parts_exports.linkPress && parentRootContext) {
      parentRootContext.setValue(null, eventDetails);
    }
  });
  React81.useImperativeHandle(actionsRef, () => ({
    unmount: handleUnmount,
    close: () => setValue(null, createChangeEventDetails(reason_parts_exports.imperativeAction))
  }), [handleUnmount, setValue]);
  const contextActivationDirection = open21 ? activationDirection3 : null;
  const contextValue = React81.useMemo(() => ({
    open: open21,
    value,
    setValue,
    mounted,
    transitionStatus,
    positionerElement,
    setPositionerElement,
    popupElement,
    setPopupElement,
    viewportElement,
    setViewportElement,
    viewportTargetElement,
    setViewportTargetElement,
    activationDirection: contextActivationDirection,
    setActivationDirection,
    floatingRootContext,
    setFloatingRootContext,
    currentContentRef,
    nested: nested2,
    rootRef,
    beforeInsideRef,
    afterInsideRef,
    beforeOutsideRef,
    afterOutsideRef,
    prevTriggerElementRef,
    popupAutoSizeResetRef,
    delay,
    closeDelay,
    orientation: orientation19,
    viewportInert,
    setViewportInert
  }), [open21, value, setValue, mounted, transitionStatus, positionerElement, popupElement, viewportElement, viewportTargetElement, contextActivationDirection, floatingRootContext, nested2, delay, closeDelay, orientation19, viewportInert]);
  const jsx = (0, import_jsx_runtime34.jsx)(NavigationMenuRootContext.Provider, {
    value: contextValue,
    children: (0, import_jsx_runtime34.jsx)(TreeContext, {
      componentProps,
      forwardedRef,
      children: componentProps.children
    })
  });
  if (!nested2) {
    return (0, import_jsx_runtime34.jsx)(FloatingTree, {
      children: jsx
    });
  }
  return jsx;
});
if (true) NavigationMenuRoot.displayName = "NavigationMenuRoot";
function TreeContext(props) {
  const {
    className,
    render,
    defaultValue,
    value: valueParam,
    onValueChange,
    actionsRef,
    delay,
    closeDelay,
    orientation: orientation19,
    onOpenChangeComplete,
    style,
    ...elementProps
  } = props.componentProps;
  const nodeId = useFloatingNodeId();
  const {
    rootRef,
    nested: nested2,
    open: open21
  } = useNavigationMenuRootContext();
  const state = {
    open: open21,
    nested: nested2
  };
  const element = useRenderElement(nested2 ? "div" : "nav", props.componentProps, {
    state,
    ref: [props.forwardedRef, rootRef],
    props: elementProps
  });
  return (0, import_jsx_runtime34.jsx)(NavigationMenuTreeContext.Provider, {
    value: nodeId,
    children: (0, import_jsx_runtime34.jsx)(FloatingNode, {
      id: nodeId,
      children: element
    })
  });
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/list/NavigationMenuList.mjs
var React83 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/utils/constants.mjs
var NAVIGATION_MENU_TRIGGER_IDENTIFIER = "data-base-ui-navigation-menu-trigger";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/list/NavigationMenuDismissContext.mjs
var React82 = __toESM(require_react(), 1);
var NavigationMenuDismissContext = React82.createContext(void 0);
if (true) NavigationMenuDismissContext.displayName = "NavigationMenuDismissContext";
function useNavigationMenuDismissContext() {
  return React82.useContext(NavigationMenuDismissContext);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/floating-ui-react/utils/getEmptyRootContext.mjs
function getEmptyRootContext() {
  return new FloatingRootStore({
    open: false,
    transitionStatus: void 0,
    floatingElement: null,
    referenceElement: null,
    triggerElements: new PopupTriggerMap(),
    floatingId: void 0,
    syncOnly: false,
    nested: false,
    onOpenChange: void 0
  });
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/list/NavigationMenuList.mjs
var import_jsx_runtime35 = __toESM(require_jsx_runtime(), 1);
var NavigationMenuList = React83.forwardRef(function NavigationMenuList2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const nodeId = useNavigationMenuTreeContext();
  const {
    orientation: orientation19,
    open: open21,
    floatingRootContext,
    positionerElement,
    value,
    closeDelay,
    viewportElement,
    nested: nested2
  } = useNavigationMenuRootContext();
  const fallbackContext = React83.useMemo(() => getEmptyRootContext(), []);
  const context = floatingRootContext || fallbackContext;
  const interactionsEnabled = positionerElement != null || value == null;
  const hoverInteractionsEnabled = positionerElement != null || viewportElement != null || value == null;
  useHoverFloatingInteraction(context, {
    enabled: Boolean(floatingRootContext) && hoverInteractionsEnabled,
    closeDelay,
    nodeId
  });
  const dismiss = useDismiss(context, {
    enabled: interactionsEnabled,
    outsidePressEvent: "intentional",
    outsidePress(event) {
      const target = getTarget(event);
      const closestNavigationMenuTrigger = closest(target, `[${NAVIGATION_MENU_TRIGGER_IDENTIFIER}]`);
      return closestNavigationMenuTrigger === null;
    }
  });
  const dismissProps = floatingRootContext ? dismiss : void 0;
  const state = {
    open: open21
  };
  const defaultProps = nested2 ? EMPTY_OBJECT : {
    onKeyDown(event) {
      const shouldStop = orientation19 === "horizontal" && (event.key === "ArrowLeft" || event.key === "ArrowRight") || orientation19 === "vertical" && (event.key === "ArrowUp" || event.key === "ArrowDown");
      if (shouldStop) {
        event.stopPropagation();
      }
    }
  };
  const props = [(dismissProps == null ? void 0 : dismissProps.floating) || EMPTY_OBJECT, defaultProps, elementProps];
  const element = useRenderElement("ul", componentProps, {
    state,
    ref: forwardedRef,
    props,
    enabled: nested2
  });
  if (nested2) {
    return (0, import_jsx_runtime35.jsx)(NavigationMenuDismissContext.Provider, {
      value: dismissProps,
      children: element
    });
  }
  return (0, import_jsx_runtime35.jsx)(NavigationMenuDismissContext.Provider, {
    value: dismissProps,
    children: (0, import_jsx_runtime35.jsx)(CompositeRoot, {
      render,
      className,
      style,
      state,
      refs: [forwardedRef],
      props,
      loopFocus: false,
      orientation: orientation19,
      tag: "ul"
    })
  });
});
if (true) NavigationMenuList.displayName = "NavigationMenuList";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/item/NavigationMenuItem.mjs
var React85 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/item/NavigationMenuItemContext.mjs
var React84 = __toESM(require_react(), 1);
var NavigationMenuItemContext = React84.createContext(void 0);
if (true) NavigationMenuItemContext.displayName = "NavigationMenuItemContext";
function useNavigationMenuItemContext() {
  const value = React84.useContext(NavigationMenuItemContext);
  if (!value) {
    throw new Error(true ? "Base UI: NavigationMenuItem parts must be used within a <NavigationMenu.Item>." : formatErrorMessage_default(39));
  }
  return value;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/item/NavigationMenuItem.mjs
var import_jsx_runtime36 = __toESM(require_jsx_runtime(), 1);
var NavigationMenuItem = React85.forwardRef(function NavigationMenuItem2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    value: valueProp,
    ...elementProps
  } = componentProps;
  const fallbackValue = useBaseUiId();
  const value = valueProp ?? fallbackValue;
  const element = useRenderElement("li", componentProps, {
    ref: forwardedRef,
    props: elementProps
  });
  const contextValue = React85.useMemo(() => ({
    value
  }), [value]);
  return (0, import_jsx_runtime36.jsx)(NavigationMenuItemContext.Provider, {
    value: contextValue,
    children: element
  });
});
if (true) NavigationMenuItem.displayName = "NavigationMenuItem";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/content/NavigationMenuContent.mjs
var React86 = __toESM(require_react(), 1);
var ReactDOM4 = __toESM(require_react_dom(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/content/NavigationMenuContentDataAttributes.mjs
var NavigationMenuContentDataAttributes_exports = {};
__export(NavigationMenuContentDataAttributes_exports, {
  activationDirection: () => activationDirection,
  closed: () => closed9,
  endingStyle: () => endingStyle10,
  open: () => open12,
  startingStyle: () => startingStyle10
});
var open12 = CommonPopupDataAttributes_exports.open;
var closed9 = CommonPopupDataAttributes_exports.closed;
var startingStyle10 = CommonPopupDataAttributes_exports.startingStyle;
var endingStyle10 = CommonPopupDataAttributes_exports.endingStyle;
var activationDirection = "data-activation-direction";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/content/NavigationMenuContent.mjs
var import_jsx_runtime37 = __toESM(require_jsx_runtime(), 1);
var stateAttributesMapping10 = {
  ...popupStateMapping,
  ...transitionStatusMapping,
  activationDirection(value) {
    if (!value) {
      return null;
    }
    return {
      [activationDirection]: value
    };
  }
};
var NavigationMenuContent = React86.forwardRef(function NavigationMenuContent2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    keepMounted = false,
    ...elementProps
  } = componentProps;
  const {
    mounted: popupMounted,
    viewportElement,
    value,
    activationDirection: activationDirection3,
    currentContentRef,
    viewportTargetElement
  } = useNavigationMenuRootContext();
  const {
    value: itemValue
  } = useNavigationMenuItemContext();
  const nodeId = useNavigationMenuTreeContext();
  const open21 = popupMounted && value === itemValue;
  const ref = React86.useRef(null);
  const [hasMountedInPortal, setHasMountedInPortal] = React86.useState(false);
  const [focusInside, setFocusInside] = React86.useState(false);
  const {
    mounted,
    setMounted,
    transitionStatus
  } = useTransitionStatus(open21);
  if (mounted && !popupMounted) {
    setMounted(false);
  }
  useOpenChangeComplete({
    ref,
    open: open21,
    onComplete() {
      if (!open21) {
        setMounted(false);
      }
    }
  });
  useIsoLayoutEffect(() => {
    if (open21 && ref.current) {
      currentContentRef.current = ref.current;
    }
  }, [open21, currentContentRef]);
  const state = {
    open: open21,
    transitionStatus,
    activationDirection: activationDirection3
  };
  const handleCurrentContentRef = useStableCallback((node) => {
    if (node && open21) {
      currentContentRef.current = node;
    }
  });
  const commonProps = {
    onFocus(event) {
      const target = getTarget(event.nativeEvent);
      if (target == null ? void 0 : target.hasAttribute("data-base-ui-focus-guard")) {
        return;
      }
      setFocusInside(true);
    },
    onBlur(event) {
      if (!contains(event.currentTarget, event.relatedTarget)) {
        setFocusInside(false);
      }
    }
  };
  const defaultProps = !open21 && mounted ? {
    style: {
      position: "absolute",
      top: 0,
      left: 0
    },
    inert: inertValue(!focusInside),
    ...commonProps
  } : commonProps;
  const portalContainer = viewportTargetElement || viewportElement;
  const hidden = keepMounted && !mounted;
  const shouldRenderInline = keepMounted && !portalContainer && !hasMountedInPortal;
  if (keepMounted && portalContainer && !hasMountedInPortal) {
    setHasMountedInPortal(true);
  }
  if (shouldRenderInline) {
    return (0, import_jsx_runtime37.jsx)(CompositeRoot, {
      render,
      className,
      style,
      state,
      refs: [forwardedRef],
      props: [defaultProps, {
        hidden: true
      }, elementProps],
      stateAttributesMapping: stateAttributesMapping10
    });
  }
  if (!portalContainer || !mounted && !keepMounted) {
    return null;
  }
  return ReactDOM4.createPortal((0, import_jsx_runtime37.jsx)(FloatingNode, {
    id: nodeId,
    children: (0, import_jsx_runtime37.jsx)(CompositeRoot, {
      render,
      className,
      style,
      state,
      refs: [forwardedRef, ref, handleCurrentContentRef],
      props: [defaultProps, hidden ? {
        hidden: true
      } : EMPTY_OBJECT, elementProps],
      stateAttributesMapping: stateAttributesMapping10
    })
  }), portalContainer);
});
if (true) NavigationMenuContent.displayName = "NavigationMenuContent";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/trigger/NavigationMenuTrigger.mjs
var React87 = __toESM(require_react(), 1);
var ReactDOM5 = __toESM(require_react_dom(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/utils/isOutsideMenuEvent.mjs
function isOutsideMenuEvent({
  currentTarget,
  relatedTarget
}, params) {
  const {
    popupElement,
    rootRef,
    tree,
    nodeId
  } = params;
  const nodeChildrenContains = tree ? getNodeChildren(tree.nodesRef.current, nodeId).some((node) => {
    var _a;
    return contains((_a = node.context) == null ? void 0 : _a.elements.floating, relatedTarget);
  }) : false;
  if (!popupElement) {
    return !contains(rootRef.current, relatedTarget) && !nodeChildrenContains;
  }
  return !contains(popupElement, currentTarget) && !contains(popupElement, relatedTarget) && !contains(rootRef.current, relatedTarget) && !nodeChildrenContains;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/trigger/NavigationMenuTrigger.mjs
var import_jsx_runtime38 = __toESM(require_jsx_runtime(), 1);
var DEFAULT_SIZE = {
  width: 0,
  height: 0
};
var NavigationMenuTrigger = React87.forwardRef(function NavigationMenuTrigger2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    nativeButton = true,
    disabled: disabled39 = false,
    ...elementProps
  } = componentProps;
  const {
    value,
    setValue,
    mounted,
    open: open21,
    positionerElement,
    setActivationDirection,
    setFloatingRootContext,
    popupElement,
    viewportElement,
    transitionStatus,
    rootRef,
    beforeOutsideRef,
    afterOutsideRef,
    afterInsideRef,
    beforeInsideRef,
    prevTriggerElementRef,
    popupAutoSizeResetRef,
    currentContentRef,
    delay,
    closeDelay,
    orientation: orientation19,
    setViewportInert,
    nested: nested2
  } = useNavigationMenuRootContext();
  const {
    value: itemValue
  } = useNavigationMenuItemContext();
  const nodeId = useNavigationMenuTreeContext();
  const tree = useFloatingTree();
  const dismissProps = useNavigationMenuDismissContext();
  const direction = useDirection();
  const stickIfOpenTimeout = useTimeout();
  const mutationFrame = useAnimationFrame();
  const resizeFrame = useAnimationFrame();
  const sizeFrame = useAnimationFrame();
  const [triggerElement, setTriggerElement] = React87.useState(null);
  const [stickIfOpen, setStickIfOpen] = React87.useState(true);
  const [pointerType, setPointerType] = React87.useState("");
  const triggerElementRef = React87.useRef(null);
  const prevSizeRef = React87.useRef(DEFAULT_SIZE);
  const skipAutoSizeSyncRef = React87.useRef(false);
  const isActiveItem = open21 && value === itemValue;
  const isActiveItemRef = useValueAsRef(isActiveItem);
  const interactionsEnabled = (positionerElement != null || value == null) && !disabled39;
  const hoverFloatingElement = positionerElement || viewportElement;
  const hoverInteractionsEnabled = (hoverFloatingElement != null || value == null) && !disabled39;
  const runOnceAnimationsFinish = useAnimationsFinished(popupElement);
  const handleTriggerElement = React87.useCallback((element) => {
    triggerElementRef.current = element;
    setTriggerElement(element);
  }, []);
  const cancelAutoSizeReset = useStableCallback((force = false) => {
    var _a;
    if (!force && popupAutoSizeResetRef.current.owner !== itemValue) {
      return;
    }
    (_a = popupAutoSizeResetRef.current.abortController) == null ? void 0 : _a.abort();
    popupAutoSizeResetRef.current.abortController = null;
    popupAutoSizeResetRef.current.owner = null;
  });
  useIsoLayoutEffect(() => {
    if (isActiveItem) {
      return;
    }
    mutationFrame.cancel();
    sizeFrame.cancel();
    cancelAutoSizeReset();
  }, [isActiveItem, mutationFrame, sizeFrame, cancelAutoSizeReset]);
  function setAutoSizes(element) {
    element.style.setProperty(popupWidth, "auto");
    element.style.setProperty(popupHeight, "auto");
  }
  function clearFixedSizes(popup, positioner) {
    popup.style.removeProperty(popupWidth);
    popup.style.removeProperty(popupHeight);
    positioner.style.removeProperty(positionerWidth);
    positioner.style.removeProperty(positionerHeight);
  }
  function scheduleAutoSizeReset(popup) {
    cancelAutoSizeReset(true);
    const abortController = new AbortController();
    popupAutoSizeResetRef.current.abortController = abortController;
    popupAutoSizeResetRef.current.owner = itemValue;
    runOnceAnimationsFinish(() => {
      popupAutoSizeResetRef.current.abortController = null;
      popupAutoSizeResetRef.current.owner = null;
      setAutoSizes(popup);
    }, abortController.signal);
  }
  const handleValueChange = useStableCallback((popup, positioner, currentWidth, currentHeight) => {
    cancelAutoSizeReset(true);
    clearFixedSizes(popup, positioner);
    const {
      width,
      height: height2
    } = getCssDimensions(popup);
    const measuredWidth = width || prevSizeRef.current.width;
    const measuredHeight = height2 || prevSizeRef.current.height;
    if (currentHeight === 0 || currentWidth === 0) {
      currentWidth = measuredWidth;
      currentHeight = measuredHeight;
    }
    popup.style.setProperty(popupWidth, `${currentWidth}px`);
    popup.style.setProperty(popupHeight, `${currentHeight}px`);
    positioner.style.setProperty(positionerWidth, `${measuredWidth}px`);
    positioner.style.setProperty(positionerHeight, `${measuredHeight}px`);
    sizeFrame.request(() => {
      if (!isActiveItemRef.current) {
        return;
      }
      popup.style.setProperty(popupWidth, `${measuredWidth}px`);
      popup.style.setProperty(popupHeight, `${measuredHeight}px`);
      scheduleAutoSizeReset(popup);
    });
  });
  const handleInterruptedMutationResize = useStableCallback((popup, positioner, currentWidth, currentHeight) => {
    sizeFrame.cancel();
    mutationFrame.cancel();
    cancelAutoSizeReset(true);
    if (currentWidth === 0 || currentHeight === 0) {
      return;
    }
    setSharedFixedSize(popup, positioner, currentWidth, currentHeight);
    mutationFrame.request(() => {
      mutationFrame.request(() => {
        clearFixedSizes(popup, positioner);
        const {
          width,
          height: height2
        } = getCssDimensions(popup);
        const measuredWidth = width || currentWidth;
        const measuredHeight = height2 || currentHeight;
        setSharedFixedSize(popup, positioner, currentWidth, currentHeight);
        sizeFrame.request(() => {
          if (!isActiveItemRef.current) {
            return;
          }
          setSharedFixedSize(popup, positioner, measuredWidth, measuredHeight);
          scheduleAutoSizeReset(popup);
        });
      });
    });
  });
  const syncCurrentSize = useStableCallback((popup, positioner) => {
    sizeFrame.cancel();
    cancelAutoSizeReset(true);
    clearFixedSizes(popup, positioner);
    const {
      width,
      height: height2
    } = getCssDimensions(popup);
    if (width === 0 || height2 === 0) {
      return;
    }
    prevSizeRef.current = {
      width,
      height: height2
    };
    setAutoSizes(popup);
    positioner.style.setProperty(positionerWidth, `${width}px`);
    positioner.style.setProperty(positionerHeight, `${height2}px`);
  });
  const getMutationBaseline = useStableCallback((popup) => {
    const popupWidth3 = popup.style.getPropertyValue(popupWidth);
    const popupHeight3 = popup.style.getPropertyValue(popupHeight);
    const isResizing = popupWidth3 !== "" && popupWidth3 !== "auto" && popupHeight3 !== "" && popupHeight3 !== "auto";
    if (!isResizing) {
      return {
        size: prevSizeRef.current,
        syncPositioner: false
      };
    }
    return {
      size: {
        width: popup.offsetWidth || prevSizeRef.current.width,
        height: popup.offsetHeight || prevSizeRef.current.height
      },
      syncPositioner: true
    };
  });
  React87.useEffect(() => {
    if (!open21) {
      stickIfOpenTimeout.clear();
      mutationFrame.cancel();
      resizeFrame.cancel();
      sizeFrame.cancel();
      cancelAutoSizeReset(true);
      skipAutoSizeSyncRef.current = false;
      setPointerType("");
    }
  }, [stickIfOpenTimeout, open21, mutationFrame, resizeFrame, sizeFrame, cancelAutoSizeReset]);
  React87.useEffect(() => {
    if (!mounted) {
      prevSizeRef.current = DEFAULT_SIZE;
    }
  }, [mounted]);
  useIsoLayoutEffect(() => {
    if (!popupElement || typeof ResizeObserver !== "function") {
      return void 0;
    }
    const resizeObserver = new ResizeObserver(() => {
      prevSizeRef.current = {
        width: popupElement.offsetWidth,
        height: popupElement.offsetHeight
      };
    });
    resizeObserver.observe(popupElement);
    return () => {
      resizeObserver.disconnect();
    };
  }, [popupElement]);
  React87.useEffect(() => {
    if (!open21 || !isActiveItem || !popupElement || !positionerElement) {
      return void 0;
    }
    const popup = popupElement;
    const positioner = positionerElement;
    const win = getWindow(positioner);
    function handleResize() {
      resizeFrame.cancel();
      resizeFrame.request(() => syncCurrentSize(popup, positioner));
    }
    const unsubscribe = addEventListener(win, "resize", handleResize);
    return () => {
      resizeFrame.cancel();
      unsubscribe();
    };
  }, [open21, isActiveItem, popupElement, positionerElement, resizeFrame, syncCurrentSize]);
  React87.useEffect(() => {
    const observedElement = currentContentRef.current;
    if (!observedElement || !popupElement || !positionerElement || !isActiveItem || typeof MutationObserver !== "function") {
      return void 0;
    }
    const mutationObserver = new MutationObserver(() => {
      if (transitionStatus === "starting" || popupElement.hasAttribute(TransitionStatusDataAttributes_exports.startingStyle)) {
        syncCurrentSize(popupElement, positionerElement);
        return;
      }
      const {
        size,
        syncPositioner
      } = getMutationBaseline(popupElement);
      if (syncPositioner) {
        handleInterruptedMutationResize(popupElement, positionerElement, size.width, size.height);
        return;
      }
      handleValueChange(popupElement, positionerElement, size.width, size.height);
    });
    mutationObserver.observe(observedElement, {
      childList: true,
      subtree: true,
      characterData: true,
      // `keepMounted` submenu switches update dimensions by toggling hidden
      // content rather than inserting or removing content nodes.
      attributes: true,
      attributeFilter: ["hidden"]
    });
    return () => {
      mutationObserver.disconnect();
    };
  }, [currentContentRef, popupElement, positionerElement, isActiveItem, transitionStatus, getMutationBaseline, handleInterruptedMutationResize, handleValueChange, syncCurrentSize]);
  useIsoLayoutEffect(() => {
    if (isActiveItemRef.current && open21 && popupElement && positionerElement) {
      if (skipAutoSizeSyncRef.current) {
        skipAutoSizeSyncRef.current = false;
        return void 0;
      }
      const {
        width,
        height: height2
      } = getCssDimensions(popupElement);
      handleValueChange(popupElement, positionerElement, width, height2);
    }
    return void 0;
  }, [currentContentRef, handleValueChange, isActiveItemRef, open21, popupElement, positionerElement, transitionStatus]);
  function handleOpenChange(nextOpen, eventDetails) {
    const isHover = eventDetails.reason === reason_parts_exports.triggerHover;
    if (!interactionsEnabled) {
      return;
    }
    if (pointerType === "touch" && isHover) {
      return;
    }
    if (!nextOpen && value !== itemValue) {
      return;
    }
    function changeState() {
      if (isHover) {
        setStickIfOpen(true);
        stickIfOpenTimeout.clear();
        stickIfOpenTimeout.start(PATIENT_CLICK_THRESHOLD, () => {
          setStickIfOpen(false);
        });
      }
      if (nextOpen) {
        setValue(itemValue, eventDetails);
      } else {
        setValue(null, eventDetails);
        setPointerType("");
      }
    }
    if (isHover) {
      ReactDOM5.flushSync(changeState);
    } else {
      changeState();
    }
  }
  const context = useFloatingRootContext({
    open: open21,
    onOpenChange: handleOpenChange,
    elements: {
      reference: triggerElement,
      floating: hoverFloatingElement
    }
  });
  const hoverInteractionState = useHoverInteractionSharedState(context);
  const shouldBlockSafePolygonPointerEvents = pointerType !== "touch";
  React87.useEffect(() => {
    if (!open21) {
      context.context.dataRef.current.openEvent = void 0;
      hoverInteractionState.pointerType = void 0;
      hoverInteractionState.interactedInside = false;
      hoverInteractionState.restTimeoutPending = false;
      hoverInteractionState.openChangeTimeout.clear();
      hoverInteractionState.restTimeout.clear();
    }
    return () => {
      clearSafePolygonPointerEventsMutation(hoverInteractionState);
    };
  }, [context, hoverInteractionState, open21]);
  const getInlineHandleCloseContext = useStableCallback(() => {
    if (!nested2 || positionerElement || !triggerElementRef.current || !hoverFloatingElement) {
      return null;
    }
    return getHandleCloseContext(triggerElementRef.current, hoverFloatingElement, nodeId);
  });
  function getScope() {
    if (nested2 && positionerElement) {
      return null;
    }
    return closest(triggerElementRef.current, "ul");
  }
  const hoverProps = useHoverReferenceInteraction(context, {
    enabled: hoverInteractionsEnabled,
    move: false,
    handleClose: safePolygon({
      blockPointerEvents: shouldBlockSafePolygonPointerEvents,
      getScope
    }),
    restMs: mounted && positionerElement ? 0 : delay,
    delay: {
      close: closeDelay
    },
    triggerElementRef,
    getHandleCloseContext: getInlineHandleCloseContext
  });
  const hover = React87.useMemo(() => hoverProps ? {
    reference: hoverProps
  } : void 0, [hoverProps]);
  const click = useClick(context, {
    enabled: interactionsEnabled,
    stickIfOpen,
    toggle: isActiveItem
  });
  const referenceProps = React87.useMemo(() => mergeProps(click.reference, hover == null ? void 0 : hover.reference), [click.reference, hover]);
  useIsoLayoutEffect(() => {
    if (isActiveItem) {
      setFloatingRootContext(context);
      prevTriggerElementRef.current = triggerElement;
    }
  }, [isActiveItem, context, setFloatingRootContext, prevTriggerElementRef, triggerElement]);
  function handleActivation(event) {
    ReactDOM5.flushSync(() => {
      var _a;
      const currentTarget = event.currentTarget;
      const prevTriggerRect = (_a = prevTriggerElementRef.current) == null ? void 0 : _a.getBoundingClientRect();
      if (mounted && prevTriggerRect && triggerElement) {
        const nextTriggerRect = triggerElement.getBoundingClientRect();
        const isMovingRight = nextTriggerRect.left > prevTriggerRect.left;
        const isMovingDown = nextTriggerRect.top > prevTriggerRect.top;
        if (orientation19 === "horizontal" && nextTriggerRect.left !== prevTriggerRect.left) {
          setActivationDirection(isMovingRight ? "right" : "left");
        } else if (orientation19 === "vertical" && nextTriggerRect.top !== prevTriggerRect.top) {
          setActivationDirection(isMovingDown ? "down" : "up");
        }
      }
      if (event.type !== "click" && value != null) {
        context.context.dataRef.current.openEvent = void 0;
      }
      if (pointerType === "touch" && event.type !== "click") {
        return;
      }
      if (value != null && event.type !== "keydown") {
        setValue(itemValue, createChangeEventDetails(event.type === "mouseenter" ? reason_parts_exports.triggerHover : reason_parts_exports.triggerPress, event.nativeEvent));
      }
      if (event.type === "mouseenter" && shouldBlockSafePolygonPointerEvents && (!nested2 || !positionerElement) && hoverFloatingElement) {
        const applyPointerEventsMutation = () => {
          const scopeElement = getScope() ?? currentTarget.ownerDocument.body;
          applySafePolygonPointerEventsMutation(hoverInteractionState, {
            scopeElement,
            referenceElement: currentTarget,
            floatingElement: hoverFloatingElement
          });
        };
        if (value != null && value !== itemValue) {
          queueMicrotask(applyPointerEventsMutation);
        } else {
          applyPointerEventsMutation();
        }
      }
    });
  }
  const handleOpenEvent = useStableCallback((event) => {
    if (disabled39) {
      return;
    }
    if (!popupElement || !positionerElement) {
      handleActivation(event);
      return;
    }
    const {
      width,
      height: height2
    } = getCssDimensions(popupElement);
    const shouldSkipAutoSizeSync = value != null && value !== itemValue && (event.type === "click" || pointerType !== "touch");
    handleActivation(event);
    if (shouldSkipAutoSizeSync) {
      skipAutoSizeSyncRef.current = true;
    }
    handleValueChange(popupElement, positionerElement, width, height2);
  });
  const state = {
    open: isActiveItem,
    disabled: disabled39
  };
  function handleSetPointerType(event) {
    setPointerType(event.pointerType);
  }
  function handleTriggerPointerDown(event) {
    handleSetPointerType(event);
    clearSafePolygonPointerEventsMutation(hoverInteractionState);
  }
  const defaultProps = {
    tabIndex: 0,
    onMouseEnter: handleOpenEvent,
    onClick: handleOpenEvent,
    onPointerEnter: handleSetPointerType,
    onPointerDown: handleTriggerPointerDown,
    "aria-expanded": isActiveItem,
    "aria-controls": isActiveItem ? popupElement == null ? void 0 : popupElement.id : void 0,
    [NAVIGATION_MENU_TRIGGER_IDENTIFIER]: "",
    onFocus() {
      if (!isActiveItem) {
        return;
      }
      setViewportInert(false);
    },
    onMouseLeave() {
      if (value == null) {
        clearSafePolygonPointerEventsMutation(hoverInteractionState);
      }
    },
    onKeyDown(event) {
      if (nested2) {
        return;
      }
      const verticalOpenKey = direction === "rtl" ? "ArrowLeft" : "ArrowRight";
      const openHorizontal = orientation19 === "horizontal" && event.key === "ArrowDown";
      const openVertical = orientation19 === "vertical" && event.key === verticalOpenKey;
      if (openHorizontal || openVertical) {
        setValue(itemValue, createChangeEventDetails(reason_parts_exports.listNavigation, event.nativeEvent));
        handleOpenEvent(event);
        stopEvent(event);
      }
    },
    onBlur(event) {
      if (positionerElement && popupElement && isOutsideMenuEvent({
        currentTarget: event.currentTarget,
        relatedTarget: event.relatedTarget
      }, {
        popupElement,
        rootRef,
        tree,
        nodeId
      })) {
        setValue(null, createChangeEventDetails(reason_parts_exports.focusOut, event.nativeEvent));
      }
    }
  };
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    disabled: disabled39,
    focusableWhenDisabled: true,
    native: nativeButton
  });
  const referenceElement = hoverFloatingElement;
  return (0, import_jsx_runtime38.jsxs)(React87.Fragment, {
    children: [(0, import_jsx_runtime38.jsx)(CompositeItem, {
      tag: "button",
      render,
      className,
      style,
      state,
      stateAttributesMapping: pressableTriggerOpenStateMapping,
      refs: [forwardedRef, handleTriggerElement, buttonRef],
      props: [referenceProps, (dismissProps == null ? void 0 : dismissProps.reference) || EMPTY_ARRAY, defaultProps, elementProps, getButtonProps]
    }), isActiveItem && (0, import_jsx_runtime38.jsxs)(React87.Fragment, {
      children: [(0, import_jsx_runtime38.jsx)(FocusGuard, {
        ref: beforeOutsideRef,
        onFocus: (event) => {
          var _a;
          if (referenceElement && isOutsideEvent(event, referenceElement)) {
            (_a = beforeInsideRef.current) == null ? void 0 : _a.focus();
          } else {
            const prevTabbable = getPreviousTabbable(triggerElement);
            prevTabbable == null ? void 0 : prevTabbable.focus();
          }
        }
      }), (0, import_jsx_runtime38.jsx)("span", {
        "aria-owns": viewportElement == null ? void 0 : viewportElement.id,
        style: ownerVisuallyHidden
      }), (0, import_jsx_runtime38.jsx)(FocusGuard, {
        ref: afterOutsideRef,
        onFocus: (event) => {
          if (referenceElement && isOutsideEvent(event, referenceElement)) {
            ReactDOM5.flushSync(() => {
              setViewportInert(false);
            });
            const elementToFocus = afterInsideRef.current || triggerElement;
            elementToFocus == null ? void 0 : elementToFocus.focus();
          } else {
            let nextTabbable = getNextTabbable(triggerElement);
            if (nested2 && !positionerElement && referenceElement && nextTabbable && contains(referenceElement, nextTabbable)) {
              nextTabbable = getTabbableNearElement(afterInsideRef.current, 1);
            }
            nextTabbable == null ? void 0 : nextTabbable.focus();
            if ((!nested2 || positionerElement) && !contains(rootRef.current, nextTabbable)) {
              setValue(null, createChangeEventDetails(reason_parts_exports.focusOut, event.nativeEvent));
            }
          }
        }
      })]
    })]
  });
});
if (true) NavigationMenuTrigger.displayName = "NavigationMenuTrigger";
function getPlacementFromElements(domReferenceElement, floatingElement) {
  const referenceRect = domReferenceElement.getBoundingClientRect();
  const floatingRect = floatingElement.getBoundingClientRect();
  const referenceCenterX = referenceRect.left + referenceRect.width / 2;
  const referenceCenterY = referenceRect.top + referenceRect.height / 2;
  const floatingCenterX = floatingRect.left + floatingRect.width / 2;
  const floatingCenterY = floatingRect.top + floatingRect.height / 2;
  const deltaX = floatingCenterX - referenceCenterX;
  const deltaY = floatingCenterY - referenceCenterY;
  if (Math.abs(deltaX) >= Math.abs(deltaY)) {
    return deltaX >= 0 ? "right" : "left";
  }
  return deltaY >= 0 ? "bottom" : "top";
}
function getHandleCloseContext(domReferenceElement, floatingElement, nodeId) {
  return {
    placement: getPlacementFromElements(domReferenceElement, floatingElement),
    elements: {
      domReference: domReferenceElement,
      floating: floatingElement
    },
    nodeId
  };
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/portal/NavigationMenuPortal.mjs
var React89 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/portal/NavigationMenuPortalContext.mjs
var React88 = __toESM(require_react(), 1);
var NavigationMenuPortalContext = React88.createContext(void 0);
if (true) NavigationMenuPortalContext.displayName = "NavigationMenuPortalContext";
function useNavigationMenuPortalContext() {
  const value = React88.useContext(NavigationMenuPortalContext);
  if (value === void 0) {
    throw new Error(true ? "Base UI: <NavigationMenu.Portal> is missing." : formatErrorMessage_default(40));
  }
  return value;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/portal/NavigationMenuPortal.mjs
var import_jsx_runtime39 = __toESM(require_jsx_runtime(), 1);
var NavigationMenuPortal = React89.forwardRef(function NavigationMenuPortal2(props, forwardedRef) {
  const {
    keepMounted = false,
    ...portalProps
  } = props;
  const {
    mounted
  } = useNavigationMenuRootContext();
  const shouldRender = mounted || keepMounted;
  if (!shouldRender) {
    return null;
  }
  return (0, import_jsx_runtime39.jsx)(NavigationMenuPortalContext.Provider, {
    value: keepMounted,
    children: (0, import_jsx_runtime39.jsx)(FloatingPortal, {
      ref: forwardedRef,
      ...portalProps
    })
  });
});
if (true) NavigationMenuPortal.displayName = "NavigationMenuPortal";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/positioner/NavigationMenuPositioner.mjs
var React91 = __toESM(require_react(), 1);
var ReactDOM6 = __toESM(require_react_dom(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/utils/useNavigationMenuAnchorPositioning.mjs
function useFloatingWithFallbackStore(options) {
  const fallbackStore = useFloatingRootContext(options);
  return useBaseUIFloating({
    ...options,
    rootContext: options.rootContext || fallbackStore
  });
}
function useNavigationMenuAnchorPositioning(params) {
  return useAnchorPositioningWithHook(params, useFloatingWithFallbackStore);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/positioner/NavigationMenuPositionerContext.mjs
var React90 = __toESM(require_react(), 1);
var NavigationMenuPositionerContext = React90.createContext(void 0);
if (true) NavigationMenuPositionerContext.displayName = "NavigationMenuPositionerContext";
function useNavigationMenuPositionerContext(optional = false) {
  const context = React90.useContext(NavigationMenuPositionerContext);
  if (!context && !optional) {
    throw new Error(true ? "Base UI: NavigationMenuPositionerContext is missing. NavigationMenuPositioner parts must be placed within <NavigationMenu.Positioner>." : formatErrorMessage_default(42));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/positioner/NavigationMenuPositioner.mjs
var import_jsx_runtime40 = __toESM(require_jsx_runtime(), 1);
var EMPTY_ROOT_CONTEXT = getEmptyRootContext();
var NavigationMenuPositioner = React91.forwardRef(function NavigationMenuPositioner2(componentProps, forwardedRef) {
  const {
    open: open21,
    mounted,
    positionerElement,
    setPositionerElement,
    floatingRootContext,
    nested: nested2,
    transitionStatus
  } = useNavigationMenuRootContext();
  const {
    className,
    render,
    anchor,
    positionMethod = "absolute",
    side: side10 = "bottom",
    align: align10 = "center",
    sideOffset = 0,
    alignOffset = 0,
    collisionBoundary = "clipping-ancestors",
    collisionPadding = 5,
    collisionAvoidance = nested2 ? POPUP_COLLISION_AVOIDANCE : DROPDOWN_COLLISION_AVOIDANCE,
    arrowPadding = 5,
    sticky = false,
    disableAnchorTracking = false,
    style,
    ...elementProps
  } = componentProps;
  const keepMounted = useNavigationMenuPortalContext();
  const nodeId = useNavigationMenuTreeContext();
  const initialInstantTimeout = useTimeout();
  const resizeTimeout = useTimeout();
  const [instant3, setInstant] = React91.useState(open21);
  const needsInitialInstantResetRef = React91.useRef(open21);
  React91.useEffect(() => {
    if (!positionerElement) {
      return void 0;
    }
    function onFocus(event) {
      if (positionerElement && isOutsideEvent(event)) {
        const focusing = event.type === "focusin";
        const manageFocus = focusing ? enableFocusInside : disableFocusInside;
        manageFocus(positionerElement);
      }
    }
    return mergeCleanups(addEventListener(positionerElement, "focusin", onFocus, true), addEventListener(positionerElement, "focusout", onFocus, true));
  }, [positionerElement]);
  const domReference = (floatingRootContext || EMPTY_ROOT_CONTEXT).useState("domReferenceElement");
  const positioning = useNavigationMenuAnchorPositioning({
    anchor: anchor ?? domReference,
    positionMethod,
    mounted,
    side: side10,
    sideOffset,
    align: align10,
    alignOffset,
    arrowPadding,
    collisionBoundary,
    collisionPadding,
    sticky,
    disableAnchorTracking,
    keepMounted,
    floatingRootContext,
    collisionAvoidance,
    shift: {
      rootBoundary: "layoutViewport"
    },
    nodeId,
    // Allows the menu to remain anchored without wobbling while its size
    // and position transition simultaneously when side=top or side=left.
    adaptiveOrigin
  });
  const state = {
    open: open21,
    side: positioning.side,
    align: positioning.align,
    anchorHidden: positioning.anchorHidden,
    instant: instant3
  };
  React91.useEffect(() => {
    if (!open21) {
      return void 0;
    }
    if (needsInitialInstantResetRef.current) {
      initialInstantTimeout.start(0, () => {
        needsInitialInstantResetRef.current = false;
        if (!resizeTimeout.isStarted()) {
          setInstant(false);
        }
      });
    }
    function handleResize() {
      ReactDOM6.flushSync(() => {
        setInstant(true);
      });
      resizeTimeout.start(100, () => {
        setInstant(false);
      });
    }
    const win = getWindow(positionerElement);
    return addEventListener(win, "resize", handleResize);
  }, [open21, initialInstantTimeout, resizeTimeout, positionerElement]);
  const element = usePositioner(componentProps, state, {
    styles: positioning.positionerStyles,
    transitionStatus,
    props: elementProps,
    refs: [forwardedRef, setPositionerElement],
    hidden: !mounted,
    inert: !open21
  });
  return (0, import_jsx_runtime40.jsx)(NavigationMenuPositionerContext.Provider, {
    value: positioning,
    children: element
  });
});
if (true) NavigationMenuPositioner.displayName = "NavigationMenuPositioner";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/viewport/NavigationMenuViewport.mjs
var React92 = __toESM(require_react(), 1);
var import_jsx_runtime41 = __toESM(require_jsx_runtime(), 1);
var EMPTY_ROOT_CONTEXT2 = getEmptyRootContext();
function Guards({
  children
}) {
  const {
    beforeInsideRef,
    beforeOutsideRef,
    afterInsideRef,
    afterOutsideRef,
    positionerElement,
    viewportElement,
    floatingRootContext
  } = useNavigationMenuRootContext();
  const hasPositioner = Boolean(useNavigationMenuPositionerContext(true));
  const referenceElement = positionerElement || viewportElement;
  if (!floatingRootContext && !hasPositioner) {
    return children;
  }
  return (0, import_jsx_runtime41.jsxs)(React92.Fragment, {
    children: [(0, import_jsx_runtime41.jsx)(FocusGuard, {
      ref: beforeInsideRef,
      onFocus: (event) => {
        var _a, _b;
        if (referenceElement && isOutsideEvent(event, referenceElement)) {
          (_a = getNextTabbable(referenceElement)) == null ? void 0 : _a.focus();
        } else {
          (_b = beforeOutsideRef.current) == null ? void 0 : _b.focus();
        }
      }
    }), children, (0, import_jsx_runtime41.jsx)(FocusGuard, {
      ref: afterInsideRef,
      onFocus: (event) => {
        var _a, _b;
        if (referenceElement && isOutsideEvent(event, referenceElement)) {
          (_a = getPreviousTabbable(referenceElement)) == null ? void 0 : _a.focus();
        } else {
          (_b = afterOutsideRef.current) == null ? void 0 : _b.focus();
        }
      }
    })]
  });
}
var NavigationMenuViewport = React92.forwardRef(function NavigationMenuViewport2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    children,
    id: idProp,
    ...elementProps
  } = componentProps;
  const id = useId(idProp);
  const {
    setViewportElement,
    setViewportTargetElement,
    floatingRootContext,
    prevTriggerElementRef,
    viewportInert,
    setViewportInert
  } = useNavigationMenuRootContext();
  const positioning = useNavigationMenuPositionerContext(true);
  const hasPositioner = Boolean(positioning);
  const domReference = (floatingRootContext || EMPTY_ROOT_CONTEXT2).useState("domReferenceElement");
  useIsoLayoutEffect(() => {
    if (domReference) {
      prevTriggerElementRef.current = domReference;
    }
  }, [domReference, prevTriggerElementRef]);
  const element = useRenderElement("div", componentProps, {
    ref: [forwardedRef, setViewportElement],
    props: [{
      id,
      onBlur(event) {
        const relatedTarget = event.relatedTarget;
        const currentTarget = event.currentTarget;
        if (relatedTarget && !contains(currentTarget, relatedTarget) && relatedTarget !== domReference) {
          setViewportInert(true);
        }
      },
      ...!hasPositioner && viewportInert && {
        inert: inertValue(true)
      },
      children: hasPositioner ? children : (0, import_jsx_runtime41.jsx)(Guards, {
        children: (0, import_jsx_runtime41.jsx)("div", {
          ref: setViewportTargetElement,
          children
        })
      })
    }, elementProps]
  });
  return hasPositioner ? (0, import_jsx_runtime41.jsx)(Guards, {
    children: element
  }) : element;
});
if (true) NavigationMenuViewport.displayName = "NavigationMenuViewport";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/backdrop/NavigationMenuBackdrop.mjs
var React93 = __toESM(require_react(), 1);
var NavigationMenuBackdrop = React93.forwardRef(function NavigationMenuBackdrop2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    open: open21,
    mounted,
    transitionStatus
  } = useNavigationMenuRootContext();
  const state = {
    open: open21,
    transitionStatus
  };
  const element = useRenderElement("div", componentProps, {
    state,
    ref: forwardedRef,
    props: [{
      role: "presentation",
      hidden: !mounted,
      style: {
        userSelect: "none",
        WebkitUserSelect: "none"
      }
    }, elementProps],
    stateAttributesMapping: popupTransitionStateMapping
  });
  return element;
});
if (true) NavigationMenuBackdrop.displayName = "NavigationMenuBackdrop";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/popup/NavigationMenuPopup.mjs
var React94 = __toESM(require_react(), 1);
var NavigationMenuPopup = React94.forwardRef(function NavigationMenuPopup2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    id: idProp,
    ...elementProps
  } = componentProps;
  const {
    open: open21,
    transitionStatus,
    setPopupElement
  } = useNavigationMenuRootContext();
  const positioning = useNavigationMenuPositionerContext();
  const direction = useDirection();
  const id = useBaseUiId(idProp);
  const state = {
    open: open21,
    transitionStatus,
    side: positioning.side,
    align: positioning.align,
    anchorHidden: positioning.anchorHidden
  };
  let isPhysicalLeft = positioning.side === "left";
  if (direction === "rtl") {
    isPhysicalLeft = isPhysicalLeft || positioning.side === "inline-end";
  } else {
    isPhysicalLeft = isPhysicalLeft || positioning.side === "inline-start";
  }
  const isOriginSide = positioning.side === "top" || isPhysicalLeft;
  const element = useRenderElement("nav", componentProps, {
    state,
    ref: [forwardedRef, setPopupElement],
    props: [{
      id,
      tabIndex: -1,
      style: isOriginSide ? {
        position: "absolute",
        [positioning.side === "top" ? "bottom" : "top"]: "0",
        [isPhysicalLeft ? "right" : "left"]: "0"
      } : {}
    }, getDisabledMountTransitionStyles(transitionStatus), elementProps],
    stateAttributesMapping: popupTransitionStateMapping
  });
  return element;
});
if (true) NavigationMenuPopup.displayName = "NavigationMenuPopup";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/arrow/NavigationMenuArrow.mjs
var React95 = __toESM(require_react(), 1);
var NavigationMenuArrow = React95.forwardRef(function NavigationMenuArrow2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    open: open21,
    transitionStatus
  } = useNavigationMenuRootContext();
  const {
    arrowRef,
    side: side10,
    align: align10,
    arrowUncentered,
    arrowStyles
  } = useNavigationMenuPositionerContext();
  const state = {
    open: open21,
    side: side10,
    align: align10,
    uncentered: arrowUncentered
  };
  const element = useRenderElement("div", componentProps, {
    state,
    ref: [forwardedRef, arrowRef],
    props: [{
      style: arrowStyles,
      "aria-hidden": true
    }, getDisabledMountTransitionStyles(transitionStatus), elementProps],
    stateAttributesMapping: popupStateMapping
  });
  return element;
});
if (true) NavigationMenuArrow.displayName = "NavigationMenuArrow";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/link/NavigationMenuLink.mjs
var React96 = __toESM(require_react(), 1);
var import_jsx_runtime42 = __toESM(require_jsx_runtime(), 1);
var NavigationMenuLink = React96.forwardRef(function NavigationMenuLink2(componentProps, forwardedRef) {
  const {
    className,
    render,
    active: active2 = false,
    closeOnClick = false,
    style,
    ...elementProps
  } = componentProps;
  const {
    setValue,
    popupElement,
    positionerElement,
    rootRef
  } = useNavigationMenuRootContext();
  const nodeId = useNavigationMenuTreeContext();
  const tree = useFloatingTree();
  const state = {
    active: active2
  };
  const defaultProps = {
    "aria-current": active2 ? "page" : void 0,
    tabIndex: void 0,
    onClick(event) {
      if (closeOnClick) {
        setValue(null, createChangeEventDetails(reason_parts_exports.linkPress, event.nativeEvent));
      }
    },
    onBlur(event) {
      if (positionerElement && popupElement && isOutsideMenuEvent({
        currentTarget: event.currentTarget,
        relatedTarget: event.relatedTarget
      }, {
        popupElement,
        rootRef,
        tree,
        nodeId
      })) {
        setValue(null, createChangeEventDetails(reason_parts_exports.focusOut, event.nativeEvent));
      }
    }
  };
  return (0, import_jsx_runtime42.jsx)(CompositeItem, {
    tag: "a",
    render,
    className,
    style,
    state,
    refs: [forwardedRef],
    props: [defaultProps, elementProps]
  });
});
if (true) NavigationMenuLink.displayName = "NavigationMenuLink";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/icon/NavigationMenuIcon.mjs
var React97 = __toESM(require_react(), 1);
var NavigationMenuIcon = React97.forwardRef(function NavigationMenuIcon2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    value: itemValue
  } = useNavigationMenuItemContext();
  const {
    open: open21,
    value
  } = useNavigationMenuRootContext();
  const isActiveItem = open21 && value === itemValue;
  const state = {
    open: isActiveItem
  };
  const element = useRenderElement("span", componentProps, {
    state,
    ref: forwardedRef,
    props: [{
      "aria-hidden": true,
      children: "▼"
    }, elementProps],
    stateAttributesMapping: triggerOpenStateMapping
  });
  return element;
});
if (true) NavigationMenuIcon.displayName = "NavigationMenuIcon";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/trigger/NavigationMenuTriggerDataAttributes.mjs
var NavigationMenuTriggerDataAttributes_exports = {};
__export(NavigationMenuTriggerDataAttributes_exports, {
  disabled: () => disabled17,
  popupOpen: () => popupOpen7,
  pressed: () => pressed6
});
var popupOpen7 = CommonTriggerDataAttributes_exports.popupOpen;
var pressed6 = CommonTriggerDataAttributes_exports.pressed;
var disabled17 = "data-disabled";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/positioner/NavigationMenuPositionerDataAttributes.mjs
var NavigationMenuPositionerDataAttributes_exports = {};
__export(NavigationMenuPositionerDataAttributes_exports, {
  align: () => align4,
  anchorHidden: () => anchorHidden3,
  closed: () => closed10,
  instant: () => instant,
  open: () => open13,
  side: () => side4
});
var open13 = CommonPopupDataAttributes_exports.open;
var closed10 = CommonPopupDataAttributes_exports.closed;
var anchorHidden3 = CommonPopupDataAttributes_exports.anchorHidden;
var side4 = CommonPopupDataAttributes_exports.side;
var align4 = CommonPopupDataAttributes_exports.align;
var instant = "data-instant";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/backdrop/NavigationMenuBackdropDataAttributes.mjs
var NavigationMenuBackdropDataAttributes_exports = {};
__export(NavigationMenuBackdropDataAttributes_exports, {
  closed: () => closed11,
  endingStyle: () => endingStyle11,
  open: () => open14,
  startingStyle: () => startingStyle11
});
var open14 = CommonPopupDataAttributes_exports.open;
var closed11 = CommonPopupDataAttributes_exports.closed;
var startingStyle11 = CommonPopupDataAttributes_exports.startingStyle;
var endingStyle11 = CommonPopupDataAttributes_exports.endingStyle;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/popup/NavigationMenuPopupDataAttributes.mjs
var NavigationMenuPopupDataAttributes_exports = {};
__export(NavigationMenuPopupDataAttributes_exports, {
  align: () => align5,
  anchorHidden: () => anchorHidden4,
  closed: () => closed12,
  endingStyle: () => endingStyle12,
  open: () => open15,
  side: () => side5,
  startingStyle: () => startingStyle12
});
var open15 = CommonPopupDataAttributes_exports.open;
var closed12 = CommonPopupDataAttributes_exports.closed;
var startingStyle12 = CommonPopupDataAttributes_exports.startingStyle;
var endingStyle12 = CommonPopupDataAttributes_exports.endingStyle;
var anchorHidden4 = CommonPopupDataAttributes_exports.anchorHidden;
var side5 = CommonPopupDataAttributes_exports.side;
var align5 = CommonPopupDataAttributes_exports.align;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/arrow/NavigationMenuArrowDataAttributes.mjs
var NavigationMenuArrowDataAttributes_exports = {};
__export(NavigationMenuArrowDataAttributes_exports, {
  align: () => align6,
  closed: () => closed13,
  open: () => open16,
  side: () => side6,
  uncentered: () => uncentered2
});
var open16 = CommonPopupDataAttributes_exports.open;
var closed13 = CommonPopupDataAttributes_exports.closed;
var side6 = CommonPopupDataAttributes_exports.side;
var align6 = CommonPopupDataAttributes_exports.align;
var uncentered2 = "data-uncentered";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/link/NavigationMenuLinkDataAttributes.mjs
var NavigationMenuLinkDataAttributes_exports = {};
__export(NavigationMenuLinkDataAttributes_exports, {
  active: () => active
});
var active = "data-active";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/navigation-menu/icon/NavigationMenuIconDataAttributes.mjs
var NavigationMenuIconDataAttributes_exports = {};
__export(NavigationMenuIconDataAttributes_exports, {
  popupOpen: () => popupOpen8
});
var popupOpen8 = CommonTriggerDataAttributes_exports.popupOpen;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/index.parts.mjs
var index_parts_exports9 = {};
__export(index_parts_exports9, {
  Decrement: () => NumberFieldDecrement,
  Group: () => NumberFieldGroup,
  Increment: () => NumberFieldIncrement,
  Input: () => NumberFieldInput,
  Root: () => NumberFieldRoot,
  ScrubArea: () => NumberFieldScrubArea,
  ScrubAreaCursor: () => NumberFieldScrubAreaCursor
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/root/NumberFieldRoot.mjs
var React99 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/root/NumberFieldRootContext.mjs
var React98 = __toESM(require_react(), 1);
var NumberFieldRootContext = React98.createContext(void 0);
if (true) NumberFieldRootContext.displayName = "NumberFieldRootContext";
function useNumberFieldRootContext() {
  const context = React98.useContext(NumberFieldRootContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: NumberFieldRootContext is missing. NumberField parts must be placed within <NumberField.Root>." : formatErrorMessage_default(43));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/utils/stateAttributesMapping.mjs
var stateAttributesMapping11 = {
  inputValue: () => null,
  value: () => null,
  ...fieldValidityMapping
};

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/utils/parse.mjs
var HAN_NUMERALS = "零〇一二三四五六七八九";
var NON_ASCII_DIGIT_RE = /[٠-٩۰-۹０-９]/g;
var HAN_RE = /[零〇一二三四五六七八九]/g;
var PERCENTAGES = ["%", "٪", "％", "﹪"];
var PERMILLE = ["‰", "؉"];
var FULLWIDTH_DECIMAL = "．";
var FULLWIDTH_GROUP = "，";
var PERCENT_RE = /[%٪％﹪]/;
var PERMILLE_RE = /[‰؉]/;
var PERCENT_GLOBAL_RE = /[%٪％﹪]/g;
var PERMILLE_GLOBAL_RE = /[‰؉]/g;
var ARABIC_PERSIAN_DETECT_RE = /[٠-٩۰-۹]/;
var HAN_DETECT_RE = /[零〇一二三四五六七八九]/;
var ANY_NUMERAL_DETECT_RE = /[0-9٠-٩۰-۹０-９零〇一二三四五六七八九]/;
function isNumeralChar(char) {
  return ANY_NUMERAL_DETECT_RE.test(char);
}
var BASE_NON_NUMERIC_SYMBOLS = [".", ",", FULLWIDTH_DECIMAL, FULLWIDTH_GROUP, "٫", "٬"];
var SPACE_SEPARATOR_RE = new RegExp("\\p{Zs}", "u");
var FORMAT_CONTROL_DETECT_RE = new RegExp("\\p{Cf}", "u");
var FORMAT_CONTROL_GLOBAL_RE = new RegExp("\\p{Cf}", "gu");
var PLUS_SIGNS_WITH_ASCII = ["+", "＋", "﹢"];
var MINUS_SIGNS_WITH_ASCII = ["-", "−", "－", "‒", "–", "—", "﹣"];
var escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function shiftDecimal(value, exponentDelta) {
  const [coefficient, exponent = "0"] = String(value).split("e");
  return Number(`${coefficient}e${Number(exponent) + exponentDelta}`);
}
var ANY_MINUS_RE = /[-−－‒–—﹣]/gu;
var ANY_PLUS_RE = /[+＋﹢]/gu;
var ANY_MINUS_DETECT_RE = /[-−－‒–—﹣]/;
var ANY_PLUS_DETECT_RE = /[+＋﹢]/;
var SAMPLE_FORMAT_NUMBER = 11111.1;
function getFormatParts(locale, options) {
  return getFormatter(locale, options).formatToParts(SAMPLE_FORMAT_NUMBER);
}
function getNumberLocaleDetails(locale, options) {
  const parts = getFormatParts(locale, options);
  const result = {};
  parts.forEach((part) => {
    result[part.type] = part.value;
  });
  let decimal = ".";
  getFormatter(locale).formatToParts(0.1).forEach((part) => {
    if (part.type === "decimal") {
      decimal = part.value;
    }
  });
  return {
    ...result,
    decimal
  };
}
function parseNumber(formattedNumber, locale, options) {
  let input = formattedNumber.replace(FORMAT_CONTROL_GLOBAL_RE, "").trim();
  input = input.replace(ANY_MINUS_RE, "-").replace(ANY_PLUS_RE, "+");
  let isNegative = false;
  const takeSign = (match, sign) => {
    if (sign === "-") {
      isNegative = true;
    }
    return "";
  };
  input = input.replace(/([+-])\s*$/, takeSign).replace(/^\s*([+-])/, takeSign);
  let computedLocale = locale;
  if (computedLocale === void 0) {
    if (ARABIC_PERSIAN_DETECT_RE.test(input)) {
      computedLocale = "ar";
    } else if (HAN_DETECT_RE.test(input)) {
      computedLocale = "zh";
    }
  }
  const {
    group,
    decimal,
    currency,
    exponentSeparator
  } = getNumberLocaleDetails(computedLocale, options);
  const unitParts = getFormatter(computedLocale, options).formatToParts(1).filter((p) => p.type === "unit").map((p) => escapeRegExp(p.value));
  const unitRegex = unitParts.length ? new RegExp(unitParts.join("|"), "g") : null;
  let groupRegex = null;
  if (group) {
    const isSpaceGroup = new RegExp("\\p{Zs}", "u").test(group);
    const isApostropheGroup = group === "'" || group === "’";
    if (isSpaceGroup) {
      groupRegex = new RegExp("\\p{Zs}", "gu");
    } else if (isApostropheGroup) {
      groupRegex = /['’]/g;
    } else {
      groupRegex = new RegExp(escapeRegExp(group), "g");
    }
  }
  const replacements = [
    [groupRegex, ""],
    [new RegExp(escapeRegExp(decimal), "g"), "."],
    // Fullwidth/Arabic punctuation
    [/[．٫]/g, "."],
    // FULLWIDTH_DECIMAL, ARABIC DECIMAL SEPARATOR (U+066B)
    [/[，٬]/g, ""],
    // FULLWIDTH_GROUP, ARABIC THOUSANDS SEPARATOR (U+066C)
    // Currency & unit labels
    [currency ? new RegExp(escapeRegExp(currency), "g") : null, ""],
    [unitRegex, ""],
    [PERCENT_GLOBAL_RE, ""],
    [PERMILLE_GLOBAL_RE, ""],
    [exponentSeparator ? new RegExp(escapeRegExp(exponentSeparator), "g") : null, "e"],
    // Numeral systems to ASCII digits
    [NON_ASCII_DIGIT_RE, (ch) => String(ch.charCodeAt(0) % 16)],
    [HAN_RE, (ch) => String(Math.max(HAN_NUMERALS.indexOf(ch) - 1, 0))]
  ];
  let unformatted = replacements.reduce((acc, [regex, replacement]) => {
    return regex ? acc.replace(regex, replacement) : acc;
  }, input);
  const lastDot = unformatted.lastIndexOf(".");
  if (lastDot !== -1) {
    unformatted = `${unformatted.slice(0, lastDot).replace(/\./g, "")}.${unformatted.slice(lastDot + 1).replace(/\./g, "")}`;
  }
  if (/^[-+]?Infinity$/i.test(input) || input.includes("∞")) {
    return null;
  }
  const parseTarget = (isNegative ? "-" : "") + unformatted;
  let num = parseFloat(parseTarget);
  const style = options == null ? void 0 : options.style;
  const isUnitPercent = style === "unit" && (options == null ? void 0 : options.unit) === "percent";
  const hasPercentSymbol = PERCENT_RE.test(formattedNumber) || style === "percent";
  const hasPermilleSymbol = PERMILLE_RE.test(formattedNumber);
  if (hasPermilleSymbol) {
    num = shiftDecimal(num, -3);
  } else if (!isUnitPercent && hasPercentSymbol) {
    num = shiftDecimal(num, -2);
  }
  if (!Number.isFinite(num)) {
    return null;
  }
  return num;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/utils/validate.mjs
var STEP_EPSILON_FACTOR = 1e-10;
var MAX_FLOATING_POINT_CLEANUP_DELTA = 1e-10;
function hasNumberFormatRoundingOptions(format) {
  return (format == null ? void 0 : format.maximumFractionDigits) != null || (format == null ? void 0 : format.minimumFractionDigits) != null || (format == null ? void 0 : format.maximumSignificantDigits) != null || (format == null ? void 0 : format.minimumSignificantDigits) != null || (format == null ? void 0 : format.roundingIncrement) != null || (format == null ? void 0 : format.roundingMode) != null || (format == null ? void 0 : format.roundingPriority) != null;
}
function removeFloatingPointErrors(value, format) {
  if (!Number.isFinite(value)) {
    return value;
  }
  if (!hasNumberFormatRoundingOptions(format)) {
    const roundedValue2 = parseFloat(value.toPrecision(15));
    const cleanupDelta = Math.abs(roundedValue2 - value);
    const cleanupTolerance = Math.min(Number.EPSILON * Math.max(1, Math.abs(value)), MAX_FLOATING_POINT_CLEANUP_DELTA);
    return cleanupDelta <= cleanupTolerance ? roundedValue2 : value;
  }
  const formatter = getFormatter("en-US", {
    ...format,
    // These options alter only display decoration, not numeric rounding.
    signDisplay: "auto",
    currencySign: "standard",
    notation: format.notation === "compact" ? "standard" : format.notation,
    useGrouping: false
  });
  const roundedText = formatter.format(value);
  const roundedValue = parseNumber(roundedText, "en-US", format);
  if (roundedValue === null) {
    return value;
  }
  return formatter.format(roundedValue) === roundedText ? roundedValue : value;
}
function snapToStep(value, base, step, nearest) {
  const stepSize = Math.abs(step);
  const direction = Math.sign(step);
  const tolerance = stepSize * STEP_EPSILON_FACTOR * direction;
  const rawSteps = value - base + tolerance;
  if (nearest) {
    return base + Math.round(rawSteps / step) * step;
  }
  const snappedSteps = direction > 0 ? Math.floor(rawSteps / stepSize) : Math.ceil(rawSteps / stepSize);
  return base + snappedSteps * stepSize;
}
function toValidatedNumber(value, step, minWithDefault, maxWithDefault, minWithZeroDefault, format, snapOnStep, small, shouldClamp) {
  if (value === null) {
    return value;
  }
  let nextValue = value;
  if (step != null && snapOnStep && step !== 0) {
    const base = small || minWithDefault === Number.MIN_SAFE_INTEGER ? minWithZeroDefault : minWithDefault;
    nextValue = snapToStep(nextValue, base, step, small);
  }
  if (shouldClamp) {
    nextValue = clamp(nextValue, minWithDefault, maxWithDefault);
  }
  if (step == null && !hasNumberFormatRoundingOptions(format)) {
    return nextValue;
  }
  const roundedValue = removeFloatingPointErrors(nextValue, format);
  return shouldClamp ? clamp(roundedValue, minWithDefault, maxWithDefault) : roundedValue;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/root/NumberFieldRoot.mjs
var import_jsx_runtime43 = __toESM(require_jsx_runtime(), 1);
var NumberFieldRoot = React99.forwardRef(function NumberFieldRoot2(componentProps, forwardedRef) {
  const {
    id: idProp,
    min,
    max,
    smallStep = 0.1,
    step: stepProp = 1,
    largeStep = 10,
    required: required13 = false,
    disabled: disabledProp = false,
    readOnly = false,
    form,
    name: nameProp,
    defaultValue = null,
    value: valueProp,
    onValueChange: onValueChangeProp,
    onValueCommitted: onValueCommittedProp,
    allowWheelScrub = false,
    snapOnStep = false,
    allowOutOfRange = false,
    format,
    locale,
    render,
    className,
    inputRef: inputRefProp,
    style,
    ...elementProps
  } = componentProps;
  const {
    setDirty,
    validityData,
    disabled: fieldDisabled,
    setFilled,
    name: fieldName,
    state: fieldState,
    validation
  } = useFieldRootContext();
  const {
    clearErrors
  } = useFormContext();
  const disabled39 = fieldDisabled || disabledProp;
  const name = fieldName ?? nameProp;
  const step = stepProp === "any" ? 1 : stepProp;
  const [isScrubbing, setIsScrubbing] = React99.useState(false);
  const minWithDefault = min ?? Number.MIN_SAFE_INTEGER;
  const maxWithDefault = max ?? Number.MAX_SAFE_INTEGER;
  const minWithZeroDefault = min ?? 0;
  const formatStyle = format == null ? void 0 : format.style;
  const inputRef = React99.useRef(null);
  const hiddenInputRef = useMergedRefs(inputRefProp, validation.inputRef);
  const id = useLabelableId({
    id: idProp
  });
  const [value, setValueUnwrapped] = useControlled({
    controlled: valueProp,
    default: defaultValue,
    name: "NumberField",
    state: "value"
  });
  const valueRef = useValueAsRef(value);
  useIsoLayoutEffect(() => {
    setFilled(value !== null);
  }, [setFilled, value]);
  const forceRender = useForcedRerendering();
  const formatOptionsRef = useValueAsRef(format);
  const hasPendingCommitRef = React99.useRef(false);
  const onValueCommitted = useStableCallback((nextValue, eventDetails) => {
    hasPendingCommitRef.current = false;
    onValueCommittedProp == null ? void 0 : onValueCommittedProp(nextValue, eventDetails);
  });
  const allowInputSyncRef = React99.useRef(true);
  const lastChangedValueRef = React99.useRef(null);
  const [inputValue, setInputValue] = React99.useState(() => formatNumber(value, locale, format));
  const [inputMode, setInputMode] = React99.useState("numeric");
  const getAllowedNonNumericKeys = useStableCallback(() => {
    var _a;
    const parts = getFormatParts(locale, format);
    const keys = new Set(BASE_NON_NUMERIC_SYMBOLS);
    const addAll = (chars) => chars.forEach((char) => keys.add(char));
    const decimal = ((_a = parts.find((part) => part.type === "decimal")) == null ? void 0 : _a.value) ?? getNumberLocaleDetails(locale, format).decimal;
    keys.add(decimal);
    parts.forEach((part) => {
      if (part.type === "integer" || part.type === "fraction" || part.type === "exponentInteger" || part.type === "compact") {
        return;
      }
      addAll(Array.from(part.value));
      if (SPACE_SEPARATOR_RE.test(part.value)) {
        keys.add(" ");
      }
    });
    const allowPercentSymbols = formatStyle === "percent" || formatStyle === "unit" && (format == null ? void 0 : format.unit) === "percent";
    const allowPermilleSymbols = formatStyle === "percent" || formatStyle === "unit" && (format == null ? void 0 : format.unit) === "permille";
    if (allowPercentSymbols) {
      addAll(PERCENTAGES);
    }
    if (allowPermilleSymbols) {
      addAll(PERMILLE);
    }
    addAll(PLUS_SIGNS_WITH_ASCII);
    if (minWithDefault < 0 || allowOutOfRange) {
      addAll(MINUS_SIGNS_WITH_ASCII);
    }
    return keys;
  });
  const getStepAmount = useStableCallback((event) => {
    if (event == null ? void 0 : event.altKey) {
      return smallStep;
    }
    if (event == null ? void 0 : event.shiftKey) {
      return largeStep;
    }
    return step;
  });
  const setValue = useStableCallback((unvalidatedValue, details) => {
    const eventWithOptionalKeyState = details.event;
    const dir = details.direction;
    const isInputReason = details.reason.startsWith("input-") || details.reason === reason_parts_exports.none;
    const shouldClampValue = !allowOutOfRange || !isInputReason;
    const validatedValue = toValidatedNumber(unvalidatedValue, dir ? getStepAmount(eventWithOptionalKeyState) * dir : void 0, minWithDefault, maxWithDefault, minWithZeroDefault, formatOptionsRef.current, snapOnStep, (eventWithOptionalKeyState == null ? void 0 : eventWithOptionalKeyState.altKey) ?? false, shouldClampValue);
    const shouldFireChange = validatedValue !== value || isInputReason && (unvalidatedValue !== value || allowInputSyncRef.current === false);
    if (shouldFireChange) {
      onValueChangeProp == null ? void 0 : onValueChangeProp(validatedValue, details);
      if (details.isCanceled) {
        return false;
      }
      setValueUnwrapped(validatedValue);
      setDirty(validatedValue !== validityData.initialValue);
      hasPendingCommitRef.current = true;
    }
    lastChangedValueRef.current = validatedValue;
    if (allowInputSyncRef.current) {
      setInputValue(formatNumber(validatedValue, locale, format));
    }
    forceRender();
    return shouldFireChange;
  });
  const incrementValue = useStableCallback((amount, {
    direction,
    currentValue,
    event,
    reason
  }) => {
    const prevValue = currentValue == null ? valueRef.current : currentValue;
    const nativeEvent = event;
    if (typeof prevValue !== "number") {
      return setValue(0, createChangeEventDetails(reason, nativeEvent));
    }
    return setValue(prevValue + amount * direction, createChangeEventDetails(reason, nativeEvent, void 0, {
      direction
    }));
  });
  useIsoLayoutEffect(function syncFormattedInputValueOnValueChange() {
    if (!allowInputSyncRef.current) {
      return;
    }
    const nextInputValue = formatNumber(value, locale, format);
    if (nextInputValue !== inputValue) {
      setInputValue(nextInputValue);
    }
  });
  useIsoLayoutEffect(function setDynamicInputModeForIOS() {
    if (!parts_exports.os.ios) {
      return;
    }
    let computedInputMode = "text";
    if (minWithDefault >= 0) {
      computedInputMode = "decimal";
    }
    setInputMode(computedInputMode);
  }, [minWithDefault]);
  const focusInput = useStableCallback(() => {
    const input = inputRef.current;
    if (!input) {
      return;
    }
    const length = input.value.length;
    input.setSelectionRange(length, length);
    input.focus();
  });
  React99.useEffect(function registerElementWheelListener() {
    const element2 = inputRef.current;
    if (disabled39 || readOnly || !allowWheelScrub || !element2) {
      return void 0;
    }
    function handleWheel(event) {
      if (
        // Allow pinch-zooming.
        event.ctrlKey || activeElement(ownerDocument(inputRef.current)) !== inputRef.current
      ) {
        return;
      }
      const isHorizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      const delta = event.shiftKey && isHorizontal ? event.deltaX : event.deltaY;
      if (delta === 0 || !event.shiftKey && isHorizontal) {
        return;
      }
      event.preventDefault();
      allowInputSyncRef.current = true;
      const amount = getStepAmount(event);
      const changed = incrementValue(amount, {
        direction: delta > 0 ? -1 : 1,
        event,
        reason: reason_parts_exports.wheel
      });
      if (changed) {
        onValueCommitted(lastChangedValueRef.current, createGenericEventDetails(reason_parts_exports.wheel, event));
      }
    }
    return addEventListener(element2, "wheel", handleWheel);
  }, [allowWheelScrub, incrementValue, disabled39, readOnly, getStepAmount, onValueCommitted, lastChangedValueRef, valueRef]);
  const state = React99.useMemo(() => ({
    ...fieldState,
    disabled: disabled39,
    readOnly,
    required: required13,
    value,
    inputValue,
    scrubbing: isScrubbing
  }), [fieldState, disabled39, readOnly, required13, value, inputValue, isScrubbing]);
  const contextValue = React99.useMemo(() => ({
    inputRef,
    focusInput,
    minWithDefault,
    maxWithDefault,
    id,
    setValue,
    incrementValue,
    getStepAmount,
    allowInputSyncRef,
    formatOptionsRef,
    valueRef,
    lastChangedValueRef,
    hasPendingCommitRef,
    name,
    nameProp,
    inputMode,
    getAllowedNonNumericKeys,
    min,
    max,
    setInputValue,
    locale,
    setIsScrubbing,
    state,
    onValueCommitted
  }), [inputRef, focusInput, minWithDefault, maxWithDefault, id, setValue, incrementValue, getStepAmount, formatOptionsRef, valueRef, name, nameProp, inputMode, getAllowedNonNumericKeys, min, max, setInputValue, locale, state, onValueCommitted]);
  const element = useRenderElement("div", componentProps, {
    ref: forwardedRef,
    state,
    props: elementProps,
    stateAttributesMapping: stateAttributesMapping11
  });
  return (0, import_jsx_runtime43.jsxs)(NumberFieldRootContext.Provider, {
    value: contextValue,
    children: [element, (0, import_jsx_runtime43.jsx)("input", {
      ...validation.getValidationProps(disabled39, {
        onFocus() {
          focusInput();
        },
        onChange(event) {
          if (event.nativeEvent.defaultPrevented || disabled39 || readOnly) {
            return;
          }
          const nextValue = event.currentTarget.valueAsNumber;
          const parsedValue = Number.isNaN(nextValue) ? null : nextValue;
          const details = createChangeEventDetails(reason_parts_exports.none, event.nativeEvent);
          setValue(parsedValue, details);
          clearErrors(name);
          validation.change(lastChangedValueRef.current ?? parsedValue);
        }
      }),
      ref: hiddenInputRef,
      type: "number",
      form,
      name,
      value: value ?? "",
      min,
      max,
      step: stepProp,
      disabled: disabled39,
      readOnly,
      required: required13,
      "aria-hidden": true,
      tabIndex: -1,
      style: name ? visuallyHiddenInput : visuallyHidden,
      suppressHydrationWarning: true
    })]
  });
});
if (true) NumberFieldRoot.displayName = "NumberFieldRoot";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/group/NumberFieldGroup.mjs
var React100 = __toESM(require_react(), 1);
var NumberFieldGroup = React100.forwardRef(function NumberFieldGroup2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    state
  } = useNumberFieldRootContext();
  const element = useRenderElement("div", componentProps, {
    ref: forwardedRef,
    state,
    props: [{
      role: "group"
    }, elementProps],
    stateAttributesMapping: stateAttributesMapping11
  });
  return element;
});
if (true) NumberFieldGroup.displayName = "NumberFieldGroup";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/increment/NumberFieldIncrement.mjs
var React102 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/usePressAndHold.mjs
var React101 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useInterval.mjs
var EMPTY = 0;
var Interval = class _Interval extends Timeout {
  constructor() {
    super(...arguments);
    __publicField(this, "clear", () => {
      if (this.currentId !== EMPTY) {
        clearInterval(this.currentId);
        this.currentId = EMPTY;
      }
    });
  }
  static create() {
    return new _Interval();
  }
  /**
   * Executes `fn` at `delay` interval, clearing any previously scheduled call.
   */
  start(delay, fn) {
    this.clear();
    this.currentId = setInterval(() => {
      fn();
    }, delay);
  }
};
function useInterval() {
  const timeout = useRefWithInit(Interval.create).current;
  useOnMount(timeout.disposeEffect);
  return timeout;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/usePressAndHold.mjs
var DEFAULT_TICK_DELAY = 60;
var DEFAULT_START_DELAY = 400;
var DEFAULT_SCROLL_DISTANCE = 8;
var TOUCH_TIMEOUT = 50;
var MAX_POINTER_MOVES_AFTER_TOUCH = 3;
function isTouchLikePointerType(pointerType) {
  return pointerType === "touch" || pointerType === "pen";
}
function usePressAndHold(params) {
  const {
    disabled: disabled39,
    tick,
    onStop,
    tickDelay = DEFAULT_TICK_DELAY,
    startDelay = DEFAULT_START_DELAY,
    scrollDistance = DEFAULT_SCROLL_DISTANCE,
    elementRef
  } = params;
  const startTickTimeout = useTimeout();
  const tickInterval = useInterval();
  const intentionalTouchCheckTimeout = useTimeout();
  const isPressedRef = React101.useRef(false);
  const movesAfterTouchRef = React101.useRef(0);
  const downCoordsRef = React101.useRef({
    x: 0,
    y: 0
  });
  const isTouchingButtonRef = React101.useRef(false);
  const ignoreClickRef = React101.useRef(false);
  const pointerTypeRef = React101.useRef("");
  const unsubscribeFromGlobalContextMenuRef = React101.useRef(NOOP);
  const unsubscribeFromGlobalPointerUpRef = React101.useRef(NOOP);
  const stopAutoChange = useStableCallback(() => {
    intentionalTouchCheckTimeout.clear();
    startTickTimeout.clear();
    tickInterval.clear();
    unsubscribeFromGlobalContextMenuRef.current();
    movesAfterTouchRef.current = 0;
  });
  function startAutoChange(triggerNativeEvent) {
    stopAutoChange();
    const element = elementRef.current;
    if (!element) {
      return;
    }
    const win = getWindow(element);
    function handleContextMenu(event) {
      event.preventDefault();
    }
    unsubscribeFromGlobalContextMenuRef.current = addEventListener(win, "contextmenu", handleContextMenu);
    unsubscribeFromGlobalPointerUpRef.current();
    unsubscribeFromGlobalPointerUpRef.current = addEventListener(win, "pointerup", (event) => {
      isPressedRef.current = false;
      stopAutoChange();
      onStop == null ? void 0 : onStop(event);
    }, {
      once: true
    });
    if (!tick(triggerNativeEvent)) {
      stopAutoChange();
      return;
    }
    startTickTimeout.start(startDelay, () => {
      tickInterval.start(tickDelay, () => {
        if (!tick(triggerNativeEvent)) {
          stopAutoChange();
        }
      });
    });
  }
  React101.useEffect(() => () => {
    stopAutoChange();
    unsubscribeFromGlobalPointerUpRef.current();
  }, [stopAutoChange]);
  React101.useEffect(() => {
    if (disabled39) {
      isPressedRef.current = false;
      isTouchingButtonRef.current = false;
      pointerTypeRef.current = "";
      stopAutoChange();
    }
  }, [disabled39, stopAutoChange]);
  const pointerHandlers = {
    onTouchStart() {
      isTouchingButtonRef.current = true;
    },
    onTouchEnd() {
      isTouchingButtonRef.current = false;
    },
    onPointerDown(event) {
      if (event.defaultPrevented || event.button || disabled39) {
        return;
      }
      pointerTypeRef.current = event.pointerType;
      ignoreClickRef.current = false;
      isPressedRef.current = true;
      downCoordsRef.current = {
        x: event.clientX,
        y: event.clientY
      };
      const isTouchPointer = isTouchLikePointerType(event.pointerType);
      if (!isTouchPointer) {
        event.preventDefault();
        startAutoChange(event.nativeEvent);
      } else {
        intentionalTouchCheckTimeout.start(TOUCH_TIMEOUT, () => {
          const moves = movesAfterTouchRef.current;
          movesAfterTouchRef.current = 0;
          const stillPressed = isPressedRef.current;
          if (stillPressed && moves < MAX_POINTER_MOVES_AFTER_TOUCH) {
            startAutoChange(event.nativeEvent);
            ignoreClickRef.current = true;
          } else {
            ignoreClickRef.current = false;
            stopAutoChange();
          }
        });
      }
    },
    onPointerUp(event) {
      if (isTouchLikePointerType(event.pointerType)) {
        isPressedRef.current = false;
      }
    },
    onPointerMove(event) {
      if (disabled39 || !isTouchLikePointerType(event.pointerType) || !isPressedRef.current) {
        return;
      }
      movesAfterTouchRef.current += 1;
      const {
        x,
        y
      } = downCoordsRef.current;
      const dx = x - event.clientX;
      const dy = y - event.clientY;
      if (dx ** 2 + dy ** 2 > scrollDistance ** 2) {
        stopAutoChange();
      }
    },
    onMouseEnter(event) {
      if (event.defaultPrevented || disabled39 || !isPressedRef.current || isTouchingButtonRef.current || isTouchLikePointerType(pointerTypeRef.current)) {
        return;
      }
      startAutoChange(event.nativeEvent);
    },
    onMouseLeave() {
      if (isTouchingButtonRef.current) {
        return;
      }
      stopAutoChange();
    },
    // Local fallback for the window `pointerup` listener, which an ancestor can stop from
    // reaching the window by calling `stopPropagation`.
    onMouseUp() {
      if (isTouchingButtonRef.current) {
        return;
      }
      stopAutoChange();
    }
  };
  const shouldSkipClick = useStableCallback((event) => {
    if (event.defaultPrevented) {
      return true;
    }
    if (isTouchLikePointerType(pointerTypeRef.current)) {
      return ignoreClickRef.current;
    }
    return event.detail !== 0;
  });
  return {
    pointerHandlers,
    shouldSkipClick
  };
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/root/useNumberFieldStepperButton.mjs
var SELECT_NONE_STYLE = {
  WebkitUserSelect: "none",
  userSelect: "none"
};
function useNumberFieldStepperButton(componentProps, forwardedRef, isIncrement) {
  const {
    render,
    className,
    disabled: disabledProp = false,
    nativeButton = true,
    style,
    ...elementProps
  } = componentProps;
  const {
    allowInputSyncRef,
    formatOptionsRef,
    getStepAmount,
    id,
    incrementValue,
    inputRef,
    focusInput,
    maxWithDefault,
    minWithDefault,
    setValue,
    state,
    valueRef,
    locale,
    lastChangedValueRef,
    onValueCommitted
  } = useNumberFieldRootContext();
  const {
    disabled: contextDisabled,
    readOnly,
    value,
    inputValue
  } = state;
  const isAtBoundary = value != null && (isIncrement ? value >= maxWithDefault : value <= minWithDefault);
  const disabled39 = disabledProp || contextDisabled || isAtBoundary;
  const pressReason = isIncrement ? reason_parts_exports.incrementPress : reason_parts_exports.decrementPress;
  function commitValue(nativeEvent) {
    const shouldCommitInputValue = !allowInputSyncRef.current;
    allowInputSyncRef.current = true;
    if (!shouldCommitInputValue) {
      lastChangedValueRef.current = valueRef.current;
      return;
    }
    const parsedValue = parseNumber(inputValue, locale, formatOptionsRef.current);
    if (parsedValue !== null) {
      const details = createChangeEventDetails(pressReason, nativeEvent);
      setValue(parsedValue, details);
      if (!details.isCanceled) {
        valueRef.current = parsedValue;
      }
    }
  }
  const {
    pointerHandlers,
    shouldSkipClick
  } = usePressAndHold({
    disabled: disabled39 || readOnly,
    elementRef: inputRef,
    tick(triggerEvent) {
      const amount = getStepAmount(triggerEvent);
      return incrementValue(amount, {
        direction: isIncrement ? 1 : -1,
        event: triggerEvent,
        reason: pressReason
      });
    },
    onStop(nativeEvent) {
      const committed = lastChangedValueRef.current ?? valueRef.current;
      onValueCommitted(committed, createGenericEventDetails(pressReason, nativeEvent));
    }
  });
  const props = {
    disabled: disabled39,
    "aria-label": isIncrement ? "Increase" : "Decrease",
    "aria-controls": id,
    // Keyboard users shouldn't have access to the buttons, since they can use the input element
    // to change the value. On the other hand, `aria-hidden` is not applied because touch screen
    // readers should be able to use the buttons.
    tabIndex: -1,
    style: SELECT_NONE_STYLE,
    ...pointerHandlers,
    onClick(event) {
      const isDisabled = disabled39 || readOnly;
      if (event.defaultPrevented || isDisabled || shouldSkipClick(event)) {
        return;
      }
      commitValue(event.nativeEvent);
      const amount = getStepAmount(event);
      const prev = valueRef.current;
      incrementValue(amount, {
        direction: isIncrement ? 1 : -1,
        event: event.nativeEvent,
        reason: pressReason
      });
      const committed = lastChangedValueRef.current ?? valueRef.current;
      if (committed !== prev) {
        onValueCommitted(committed, createGenericEventDetails(pressReason, event.nativeEvent));
      }
    },
    onPointerDown(event) {
      if (event.defaultPrevented || readOnly || event.button || disabled39) {
        return;
      }
      commitValue(event.nativeEvent);
      lastChangedValueRef.current = null;
      if (!isTouchLikePointerType(event.pointerType)) {
        focusInput();
      }
      pointerHandlers.onPointerDown(event);
    }
  };
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    // Read-only steppers are exposed as unavailable through button disabled semantics, while
    // `data-readonly` (from `state`) is preserved for styling. `aria-readonly` isn't valid on the
    // `button` role, so it's intentionally not set.
    disabled: disabled39 || readOnly,
    native: nativeButton,
    focusableWhenDisabled: true
  });
  const buttonState = {
    ...state,
    disabled: disabled39
  };
  return useRenderElement("button", componentProps, {
    ref: [forwardedRef, buttonRef],
    state: buttonState,
    props: [props, elementProps, getButtonProps],
    stateAttributesMapping: stateAttributesMapping11
  });
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/increment/NumberFieldIncrement.mjs
var NumberFieldIncrement = React102.forwardRef(function NumberFieldIncrement2(componentProps, forwardedRef) {
  return useNumberFieldStepperButton(componentProps, forwardedRef, true);
});
if (true) NumberFieldIncrement.displayName = "NumberFieldIncrement";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/decrement/NumberFieldDecrement.mjs
var React103 = __toESM(require_react(), 1);
var NumberFieldDecrement = React103.forwardRef(function NumberFieldDecrement2(componentProps, forwardedRef) {
  return useNumberFieldStepperButton(componentProps, forwardedRef, false);
});
if (true) NumberFieldDecrement.displayName = "NumberFieldDecrement";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/input/NumberFieldInput.mjs
var React104 = __toESM(require_react(), 1);
var NAVIGATE_KEYS = /* @__PURE__ */ new Set(["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Enter", "Escape"]);
var NumberFieldInput = React104.forwardRef(function NumberFieldInput2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    allowInputSyncRef,
    formatOptionsRef,
    getAllowedNonNumericKeys,
    getStepAmount,
    id,
    incrementValue,
    inputMode,
    max,
    min,
    name,
    nameProp,
    setValue,
    state,
    setInputValue,
    locale,
    inputRef,
    onValueCommitted,
    lastChangedValueRef,
    hasPendingCommitRef,
    valueRef
  } = useNumberFieldRootContext();
  const {
    disabled: disabled39,
    readOnly,
    required: required13,
    value,
    inputValue
  } = state;
  const {
    clearErrors
  } = useFormContext();
  const {
    validationMode,
    setTouched,
    invalid: invalid21,
    shouldValidateOnChange,
    validation
  } = useFieldRootContext();
  const {
    labelId
  } = useLabelableContext();
  const setFocused = useSetFieldFocused(disabled39, inputRef);
  const blockRevalidationRef = React104.useRef(false);
  const pendingCaretRef = React104.useRef(null);
  useRegisterFieldControl(inputRef, id, value, void 0, !disabled39, nameProp);
  useIsoLayoutEffect(() => {
    var _a;
    if (pendingCaretRef.current != null) {
      const caret = pendingCaretRef.current;
      pendingCaretRef.current = null;
      (_a = inputRef.current) == null ? void 0 : _a.setSelectionRange(caret, caret);
    }
  });
  useValueChanged(value, () => {
    clearErrors(name);
    if (blockRevalidationRef.current && !shouldValidateOnChange()) {
      blockRevalidationRef.current = false;
      return;
    }
    validation.change(value);
  });
  const inputProps = {
    id,
    required: required13,
    disabled: disabled39,
    readOnly,
    inputMode,
    value: inputValue,
    type: "text",
    autoComplete: "off",
    autoCorrect: "off",
    spellCheck: "false",
    "aria-roledescription": "Number field",
    "aria-invalid": !disabled39 && invalid21 ? true : void 0,
    "aria-labelledby": labelId,
    // If the server's locale does not match the client's locale, the formatting may not match,
    // causing a hydration mismatch.
    suppressHydrationWarning: true,
    onFocus(event) {
      if (event.defaultPrevented || disabled39) {
        return;
      }
      setFocused(true);
    },
    onBlur(event) {
      if (event.defaultPrevented || disabled39) {
        return;
      }
      setTouched(true);
      setFocused(false);
      if (readOnly) {
        return;
      }
      const hadManualInput = !allowInputSyncRef.current;
      const hadPendingProgrammaticChange = hasPendingCommitRef.current;
      allowInputSyncRef.current = true;
      if (inputValue.trim() === "") {
        const clearDetails = createChangeEventDetails(reason_parts_exports.inputClear, event.nativeEvent);
        setValue(null, clearDetails);
        if (clearDetails.isCanceled) {
          return;
        }
        if (validationMode === "onBlur") {
          validation.commit(null);
        }
        if (hadManualInput || hadPendingProgrammaticChange || value !== null) {
          onValueCommitted(null, createGenericEventDetails(reason_parts_exports.inputClear, event.nativeEvent));
        }
        return;
      }
      const formatOptions = formatOptionsRef.current;
      const parsedValue = parseNumber(inputValue, locale, formatOptions);
      if (parsedValue === null) {
        return;
      }
      const hasRoundingOptions = hasNumberFormatRoundingOptions(formatOptions);
      let committed;
      if (!hadManualInput && !hasRoundingOptions) {
        committed = value;
      } else if (hasRoundingOptions) {
        committed = removeFloatingPointErrors(parsedValue, formatOptions);
      } else {
        committed = parsedValue;
      }
      const nextEventDetails = createGenericEventDetails(reason_parts_exports.inputBlur, event.nativeEvent);
      const shouldUpdateValue = value !== committed;
      const shouldCommit = hadManualInput || shouldUpdateValue || hadPendingProgrammaticChange;
      let committedValue = committed;
      if (shouldUpdateValue) {
        const changeDetails = createChangeEventDetails(reason_parts_exports.inputBlur, event.nativeEvent);
        blockRevalidationRef.current = true;
        setValue(committed, changeDetails);
        if (changeDetails.isCanceled) {
          blockRevalidationRef.current = false;
          return;
        }
        committedValue = lastChangedValueRef.current;
        if (committedValue === value) {
          blockRevalidationRef.current = false;
        }
      }
      if (validationMode === "onBlur") {
        validation.commit(committedValue);
      }
      if (shouldCommit) {
        onValueCommitted(committedValue, nextEventDetails);
      }
      const canonicalText = formatNumber(committedValue, locale, formatOptions);
      if (inputValue !== canonicalText) {
        setInputValue(canonicalText);
      }
    },
    onChange(event) {
      if (event.nativeEvent.defaultPrevented) {
        return;
      }
      allowInputSyncRef.current = false;
      const targetValue = event.currentTarget.value;
      if (targetValue.trim() === "") {
        setInputValue(targetValue);
        setValue(null, createChangeEventDetails(reason_parts_exports.inputClear, event.nativeEvent));
        return;
      }
      const allowedNonNumericKeys = getAllowedNonNumericKeys();
      const isValidCharacterString = Array.from(targetValue).every((ch) => isNumeralChar(ch) || ANY_MINUS_DETECT_RE.test(ch) || allowedNonNumericKeys.has(ch) || // Bidi/format controls are stripped by `parseNumber`; don't let them reject the string
      // (RTL locales insert them around exponent/currency signs, e.g. scientific notation).
      FORMAT_CONTROL_DETECT_RE.test(ch));
      if (!isValidCharacterString) {
        return;
      }
      const parsedValue = parseNumber(targetValue, locale, formatOptionsRef.current);
      setInputValue(targetValue);
      if (parsedValue !== null) {
        setValue(parsedValue, createChangeEventDetails(reason_parts_exports.inputChange, event.nativeEvent));
      }
    },
    onKeyDown(event) {
      if (event.defaultPrevented || readOnly || disabled39) {
        return;
      }
      const nativeEvent = event.nativeEvent;
      const hadManualInput = !allowInputSyncRef.current;
      const allowedNonNumericKeys = getAllowedNonNumericKeys();
      let isAllowedNonNumericKey = allowedNonNumericKeys.has(event.key);
      const {
        decimal,
        currency,
        percentSign
      } = getNumberLocaleDetails(locale, formatOptionsRef.current);
      const selectionStart = event.currentTarget.selectionStart;
      const selectionEnd = event.currentTarget.selectionEnd;
      const isAllSelected = selectionStart === 0 && selectionEnd === inputValue.length;
      const selectionContainsIndex = (index6) => selectionStart != null && selectionEnd != null && index6 >= selectionStart && index6 < selectionEnd;
      const signGroups = [[ANY_MINUS_DETECT_RE, ANY_MINUS_RE], [ANY_PLUS_DETECT_RE, ANY_PLUS_RE]];
      signGroups.forEach(([detectRe, globalRe]) => {
        if (detectRe.test(event.key) && Array.from(allowedNonNumericKeys).some((k) => detectRe.test(k))) {
          const existingIndex = inputValue.search(globalRe);
          const isReplacingExisting = existingIndex !== -1 && selectionContainsIndex(existingIndex);
          isAllowedNonNumericKey = !(ANY_MINUS_DETECT_RE.test(inputValue) || ANY_PLUS_DETECT_RE.test(inputValue)) || isAllSelected || isReplacingExisting;
        }
      });
      [decimal, currency, percentSign].forEach((symbol) => {
        if (event.key === symbol) {
          const symbolIndex = inputValue.indexOf(symbol);
          const isSymbolHighlighted = selectionContainsIndex(symbolIndex);
          isAllowedNonNumericKey = symbolIndex === -1 || isAllSelected || isSymbolHighlighted;
        }
      });
      const isNavigateKey = NAVIGATE_KEYS.has(event.key);
      const isStepKey = event.key === "ArrowUp" || event.key === "ArrowDown";
      if (
        // Allow composition events (e.g., pinyin)
        // event.nativeEvent.isComposing does not work in Safari:
        // https://bugs.webkit.org/show_bug.cgi?id=165004
        event.which === 229 || event.altKey && !isStepKey || event.ctrlKey || event.metaKey || isAllowedNonNumericKey || isNumeralChar(event.key) || isNavigateKey
      ) {
        return;
      }
      let boundaryValue = null;
      if (event.key === "Home" && min != null) {
        boundaryValue = min;
      } else if (event.key === "End" && max != null) {
        boundaryValue = max;
      }
      if (event.key.length > 1 && !isStepKey && boundaryValue === null) {
        return;
      }
      const currentValue = hadManualInput ? parseNumber(inputValue, locale, formatOptionsRef.current) : null;
      const amount = getStepAmount(event);
      event.preventDefault();
      event.stopPropagation();
      const commitDetails = createGenericEventDetails(reason_parts_exports.keyboard, nativeEvent);
      let changed = false;
      if (isStepKey || boundaryValue !== null) {
        allowInputSyncRef.current = true;
      }
      if (isStepKey) {
        if (!hadManualInput) {
          lastChangedValueRef.current = valueRef.current;
        }
        changed = incrementValue(amount, {
          direction: event.key === "ArrowUp" ? 1 : -1,
          currentValue,
          event: nativeEvent,
          reason: reason_parts_exports.keyboard
        });
      } else if (boundaryValue !== null) {
        changed = setValue(boundaryValue, createChangeEventDetails(reason_parts_exports.keyboard, nativeEvent));
      }
      if (changed) {
        onValueCommitted(lastChangedValueRef.current, commitDetails);
      }
    },
    onPaste(event) {
      var _a, _b, _c;
      if (event.defaultPrevented || readOnly || disabled39) {
        return;
      }
      let pastedData = "";
      try {
        pastedData = ((_a = event.clipboardData) == null ? void 0 : _a.getData("text/plain")) ?? "";
      } catch {
        if (true) {
          const ownerStackMessage = ((_c = (_b = SafeReact).captureOwnerStack) == null ? void 0 : _c.call(_b)) || "";
          warn("<NumberField.Input> could not read clipboard text during paste handling.", ownerStackMessage);
        }
        return;
      }
      event.preventDefault();
      const input = event.currentTarget;
      const selectionStart = input.selectionStart;
      const selectionEnd = input.selectionEnd;
      const nextText = inputValue.slice(0, selectionStart) + pastedData + inputValue.slice(selectionEnd);
      const parsedValue = parseNumber(nextText, locale, formatOptionsRef.current);
      if (parsedValue !== null) {
        allowInputSyncRef.current = false;
        pendingCaretRef.current = selectionStart + pastedData.length;
        setValue(parsedValue, createChangeEventDetails(reason_parts_exports.inputPaste, event.nativeEvent));
        setInputValue(nextText);
      }
    }
  };
  const element = useRenderElement("input", componentProps, {
    ref: [forwardedRef, inputRef],
    state,
    props: [inputProps, elementProps, (props) => validation.getValidationProps(disabled39, props)],
    stateAttributesMapping: stateAttributesMapping11
  });
  return element;
});
if (true) NumberFieldInput.displayName = "NumberFieldInput";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/scrub-area/NumberFieldScrubArea.mjs
var React106 = __toESM(require_react(), 1);
var ReactDOM7 = __toESM(require_react_dom(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/scrub-area/NumberFieldScrubAreaContext.mjs
var React105 = __toESM(require_react(), 1);
var NumberFieldScrubAreaContext = React105.createContext(void 0);
if (true) NumberFieldScrubAreaContext.displayName = "NumberFieldScrubAreaContext";
function useNumberFieldScrubAreaContext() {
  const context = React105.useContext(NumberFieldScrubAreaContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: NumberFieldScrubAreaContext is missing. NumberFieldScrubArea parts must be placed within <NumberField.ScrubArea>." : formatErrorMessage_default(44));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/utils/getViewportRect.mjs
function getViewportRect(teleportDistance, scrubAreaEl) {
  const win = getWindow(scrubAreaEl);
  if (teleportDistance != null) {
    const rect = scrubAreaEl.getBoundingClientRect();
    return {
      left: rect.left - teleportDistance / 2,
      top: rect.top - teleportDistance / 2,
      right: rect.right + teleportDistance / 2,
      bottom: rect.bottom + teleportDistance / 2
    };
  }
  const vV = win.visualViewport;
  if (vV) {
    return {
      left: vV.offsetLeft,
      top: vV.offsetTop,
      right: vV.offsetLeft + vV.width,
      bottom: vV.offsetTop + vV.height
    };
  }
  return {
    left: 0,
    top: 0,
    right: win.document.documentElement.clientWidth,
    bottom: win.document.documentElement.clientHeight
  };
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/scrub-area/NumberFieldScrubArea.mjs
var import_jsx_runtime44 = __toESM(require_jsx_runtime(), 1);
var SCRUB_AREA_STYLE = {
  touchAction: "none",
  WebkitUserSelect: "none",
  userSelect: "none"
};
var NumberFieldScrubArea = React106.forwardRef(function NumberFieldScrubArea2(componentProps, forwardedRef) {
  const {
    render,
    className,
    direction = "horizontal",
    pixelSensitivity = 2,
    teleportDistance,
    style,
    ...elementProps
  } = componentProps;
  const {
    state,
    setIsScrubbing: setRootScrubbing,
    inputRef,
    focusInput,
    incrementValue,
    allowInputSyncRef,
    getStepAmount,
    onValueCommitted,
    lastChangedValueRef,
    valueRef
  } = useNumberFieldRootContext();
  const {
    disabled: disabled39,
    readOnly
  } = state;
  const scrubAreaRef = React106.useRef(null);
  const isScrubbingRef = React106.useRef(false);
  const didMoveRef = React106.useRef(false);
  const pointerDownTargetRef = React106.useRef(null);
  const nativeClickReceivedRef = React106.useRef(false);
  const scrubAreaCursorRef = React106.useRef(null);
  const virtualCursorCoords = React106.useRef({
    x: 0,
    y: 0
  });
  const exitPointerLockTimeout = useTimeout();
  const syntheticClickTimeout = useTimeout();
  const [isTouchInput, setIsTouchInput] = React106.useState(false);
  const [isPointerLockDenied, setIsPointerLockDenied] = React106.useState(false);
  const [isScrubbing, setIsScrubbing] = React106.useState(false);
  function updateCursorTransform(virtualCursor, x, y) {
    var _a;
    const scale = ((_a = getWindow(virtualCursor).visualViewport) == null ? void 0 : _a.scale) ?? 1;
    virtualCursor.style.transform = `translate3d(${x}px,${y}px,0) scale(${1 / scale})`;
  }
  const onScrub = useStableCallback(({
    movementX,
    movementY
  }) => {
    const virtualCursor = scrubAreaCursorRef.current;
    const scrubAreaEl = scrubAreaRef.current;
    if (!virtualCursor || !scrubAreaEl) {
      return;
    }
    const rect = getViewportRect(teleportDistance, scrubAreaEl);
    const coords = virtualCursorCoords.current;
    const wrap = (coord, halfSize, low, high) => {
      if (coord + halfSize < low) {
        return high - halfSize;
      }
      if (coord + halfSize > high) {
        return low - halfSize;
      }
      return coord;
    };
    const newCoords = {
      x: wrap(Math.round(coords.x + movementX), virtualCursor.offsetWidth / 2, rect.left, rect.right),
      y: wrap(Math.round(coords.y + movementY), virtualCursor.offsetHeight / 2, rect.top, rect.bottom)
    };
    virtualCursorCoords.current = newCoords;
    updateCursorTransform(virtualCursor, newCoords.x, newCoords.y);
  });
  const onScrubbingChange = useStableCallback((scrubbingValue, {
    clientX,
    clientY
  }) => {
    ReactDOM7.flushSync(() => {
      setIsScrubbing(scrubbingValue);
      setRootScrubbing(scrubbingValue);
    });
    const virtualCursor = scrubAreaCursorRef.current;
    if (!virtualCursor || !scrubbingValue) {
      return;
    }
    const initialCoords = {
      x: clientX - virtualCursor.offsetWidth / 2,
      y: clientY - virtualCursor.offsetHeight / 2
    };
    virtualCursorCoords.current = initialCoords;
    updateCursorTransform(virtualCursor, initialCoords.x, initialCoords.y);
  });
  React106.useEffect(function registerGlobalScrubbingEventListeners() {
    if (!inputRef.current || disabled39 || readOnly || !isScrubbing) {
      return void 0;
    }
    let cumulativeDelta = 0;
    function handleScrubPointerUp(event) {
      function handler() {
        try {
          ownerDocument(scrubAreaRef.current).exitPointerLock();
        } catch {
        } finally {
          isScrubbingRef.current = false;
          onScrubbingChange(false, event);
          onValueCommitted(lastChangedValueRef.current ?? valueRef.current, createGenericEventDetails(reason_parts_exports.scrub, event));
          const pointerDownTarget = pointerDownTargetRef.current;
          const input = inputRef.current;
          if (!didMoveRef.current && pointerDownTarget != null && input) {
            const MouseEventConstructor = getWindow(input).MouseEvent;
            syntheticClickTimeout.start(0, () => {
              if (nativeClickReceivedRef.current) {
                return;
              }
              pointerDownTarget.dispatchEvent(new MouseEventConstructor("click", {
                bubbles: true,
                cancelable: true
              }));
            });
          }
          didMoveRef.current = false;
          pointerDownTargetRef.current = null;
        }
      }
      if (parts_exports.engine.gecko) {
        exitPointerLockTimeout.start(20, handler);
      } else {
        handler();
      }
    }
    function handleScrubPointerMove(event) {
      if (!isScrubbingRef.current) {
        return;
      }
      event.preventDefault();
      onScrub(event);
      const {
        movementX,
        movementY
      } = event;
      cumulativeDelta += direction === "vertical" ? movementY : movementX;
      if (Math.abs(cumulativeDelta) >= pixelSensitivity) {
        cumulativeDelta = 0;
        didMoveRef.current = true;
        const dValue = direction === "vertical" ? -movementY : movementX;
        const stepAmount = getStepAmount(event);
        const rawAmount = dValue * stepAmount;
        if (rawAmount !== 0) {
          allowInputSyncRef.current = true;
          incrementValue(Math.abs(rawAmount), {
            direction: rawAmount >= 0 ? 1 : -1,
            event,
            reason: reason_parts_exports.scrub
          });
        }
      }
    }
    const win = getWindow(inputRef.current);
    const unsubscribe = mergeCleanups(addEventListener(win, "pointerup", handleScrubPointerUp, true), addEventListener(win, "pointermove", handleScrubPointerMove, true));
    return () => {
      exitPointerLockTimeout.clear();
      unsubscribe();
    };
  }, [disabled39, readOnly, allowInputSyncRef, incrementValue, isScrubbing, getStepAmount, inputRef, onScrubbingChange, onScrub, direction, pixelSensitivity, lastChangedValueRef, onValueCommitted, valueRef, exitPointerLockTimeout, syntheticClickTimeout]);
  React106.useEffect(() => () => {
    if (isScrubbingRef.current) {
      isScrubbingRef.current = false;
      setRootScrubbing(false);
      try {
        ownerDocument(scrubAreaRef.current).exitPointerLock();
      } catch {
      }
    }
  }, [setRootScrubbing]);
  React106.useEffect(function registerScrubberTouchPreventListener() {
    const element2 = scrubAreaRef.current;
    if (!element2 || disabled39 || readOnly) {
      return void 0;
    }
    function handleTouchStart(event) {
      if (event.touches.length === 1) {
        event.preventDefault();
      }
    }
    return addEventListener(element2, "touchstart", handleTouchStart);
  }, [disabled39, readOnly]);
  const defaultProps = {
    role: "presentation",
    style: SCRUB_AREA_STYLE,
    onClickCapture() {
      nativeClickReceivedRef.current = true;
    },
    async onPointerDown(event) {
      if (event.defaultPrevented || readOnly || event.button || disabled39) {
        return;
      }
      const isTouch = event.pointerType === "touch";
      setIsTouchInput(isTouch);
      if (event.pointerType === "mouse") {
        event.preventDefault();
        focusInput();
      }
      isScrubbingRef.current = true;
      didMoveRef.current = false;
      nativeClickReceivedRef.current = false;
      syntheticClickTimeout.clear();
      pointerDownTargetRef.current = getTarget(event.nativeEvent);
      onScrubbingChange(true, event.nativeEvent);
      if (!isTouch && !parts_exports.engine.webkit) {
        try {
          await ownerDocument(scrubAreaRef.current).body.requestPointerLock();
          setIsPointerLockDenied(false);
        } catch (error3) {
          setIsPointerLockDenied(true);
        } finally {
          if (isScrubbingRef.current) {
            onScrubbingChange(true, event.nativeEvent);
          }
        }
      }
    }
  };
  const element = useRenderElement("span", componentProps, {
    ref: [forwardedRef, scrubAreaRef],
    state,
    props: [defaultProps, elementProps],
    stateAttributesMapping: stateAttributesMapping11
  });
  const contextValue = React106.useMemo(() => ({
    isScrubbing,
    isTouchInput,
    isPointerLockDenied,
    scrubAreaCursorRef
  }), [isScrubbing, isTouchInput, isPointerLockDenied]);
  return (0, import_jsx_runtime44.jsx)(NumberFieldScrubAreaContext.Provider, {
    value: contextValue,
    children: element
  });
});
if (true) NumberFieldScrubArea.displayName = "NumberFieldScrubArea";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/scrub-area-cursor/NumberFieldScrubAreaCursor.mjs
var React107 = __toESM(require_react(), 1);
var ReactDOM8 = __toESM(require_react_dom(), 1);
var CURSOR_STYLE = {
  position: "fixed",
  top: 0,
  left: 0,
  pointerEvents: "none"
};
var NumberFieldScrubAreaCursor = React107.forwardRef(function NumberFieldScrubAreaCursor2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    state
  } = useNumberFieldRootContext();
  const {
    isScrubbing,
    isTouchInput,
    isPointerLockDenied,
    scrubAreaCursorRef
  } = useNumberFieldScrubAreaContext();
  const [domElement, setDomElement] = React107.useState(null);
  const shouldRender = isScrubbing && !parts_exports.engine.webkit && !isTouchInput && !isPointerLockDenied;
  const element = useRenderElement("span", componentProps, {
    enabled: shouldRender,
    ref: [forwardedRef, scrubAreaCursorRef, setDomElement],
    state,
    props: [{
      role: "presentation",
      style: CURSOR_STYLE
    }, elementProps],
    stateAttributesMapping: stateAttributesMapping11
  });
  return element && ReactDOM8.createPortal(element, ownerDocument(domElement).body);
});
if (true) NumberFieldScrubAreaCursor.displayName = "NumberFieldScrubAreaCursor";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/root/NumberFieldRootDataAttributes.mjs
var NumberFieldRootDataAttributes_exports = {};
__export(NumberFieldRootDataAttributes_exports, {
  dirty: () => dirty6,
  disabled: () => disabled18,
  filled: () => filled6,
  focused: () => focused6,
  invalid: () => invalid6,
  readonly: () => readonly6,
  required: () => required4,
  scrubbing: () => scrubbing,
  touched: () => touched6,
  valid: () => valid6
});
var scrubbing = "data-scrubbing";
var disabled18 = "data-disabled";
var readonly6 = "data-readonly";
var required4 = "data-required";
var valid6 = "data-valid";
var invalid6 = "data-invalid";
var touched6 = "data-touched";
var dirty6 = "data-dirty";
var filled6 = "data-filled";
var focused6 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/group/NumberFieldGroupDataAttributes.mjs
var NumberFieldGroupDataAttributes_exports = {};
__export(NumberFieldGroupDataAttributes_exports, {
  dirty: () => dirty7,
  disabled: () => disabled19,
  filled: () => filled7,
  focused: () => focused7,
  invalid: () => invalid7,
  readonly: () => readonly7,
  required: () => required5,
  scrubbing: () => scrubbing2,
  touched: () => touched7,
  valid: () => valid7
});
var scrubbing2 = "data-scrubbing";
var disabled19 = "data-disabled";
var readonly7 = "data-readonly";
var required5 = "data-required";
var valid7 = "data-valid";
var invalid7 = "data-invalid";
var touched7 = "data-touched";
var dirty7 = "data-dirty";
var filled7 = "data-filled";
var focused7 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/increment/NumberFieldIncrementDataAttributes.mjs
var NumberFieldIncrementDataAttributes_exports = {};
__export(NumberFieldIncrementDataAttributes_exports, {
  dirty: () => dirty8,
  disabled: () => disabled20,
  filled: () => filled8,
  focused: () => focused8,
  invalid: () => invalid8,
  readonly: () => readonly8,
  required: () => required6,
  scrubbing: () => scrubbing3,
  touched: () => touched8,
  valid: () => valid8
});
var scrubbing3 = "data-scrubbing";
var disabled20 = "data-disabled";
var readonly8 = "data-readonly";
var required6 = "data-required";
var valid8 = "data-valid";
var invalid8 = "data-invalid";
var touched8 = "data-touched";
var dirty8 = "data-dirty";
var filled8 = "data-filled";
var focused8 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/decrement/NumberFieldDecrementDataAttributes.mjs
var NumberFieldDecrementDataAttributes_exports = {};
__export(NumberFieldDecrementDataAttributes_exports, {
  dirty: () => dirty9,
  disabled: () => disabled21,
  filled: () => filled9,
  focused: () => focused9,
  invalid: () => invalid9,
  readonly: () => readonly9,
  required: () => required7,
  scrubbing: () => scrubbing4,
  touched: () => touched9,
  valid: () => valid9
});
var scrubbing4 = "data-scrubbing";
var disabled21 = "data-disabled";
var readonly9 = "data-readonly";
var required7 = "data-required";
var valid9 = "data-valid";
var invalid9 = "data-invalid";
var touched9 = "data-touched";
var dirty9 = "data-dirty";
var filled9 = "data-filled";
var focused9 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/input/NumberFieldInputDataAttributes.mjs
var NumberFieldInputDataAttributes_exports = {};
__export(NumberFieldInputDataAttributes_exports, {
  dirty: () => dirty10,
  disabled: () => disabled22,
  filled: () => filled10,
  focused: () => focused10,
  invalid: () => invalid10,
  readonly: () => readonly10,
  required: () => required8,
  scrubbing: () => scrubbing5,
  touched: () => touched10,
  valid: () => valid10
});
var scrubbing5 = "data-scrubbing";
var disabled22 = "data-disabled";
var readonly10 = "data-readonly";
var required8 = "data-required";
var valid10 = "data-valid";
var invalid10 = "data-invalid";
var touched10 = "data-touched";
var dirty10 = "data-dirty";
var filled10 = "data-filled";
var focused10 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/scrub-area/NumberFieldScrubAreaDataAttributes.mjs
var NumberFieldScrubAreaDataAttributes_exports = {};
__export(NumberFieldScrubAreaDataAttributes_exports, {
  dirty: () => dirty11,
  disabled: () => disabled23,
  filled: () => filled11,
  focused: () => focused11,
  invalid: () => invalid11,
  readonly: () => readonly11,
  required: () => required9,
  scrubbing: () => scrubbing6,
  touched: () => touched11,
  valid: () => valid11
});
var scrubbing6 = "data-scrubbing";
var disabled23 = "data-disabled";
var readonly11 = "data-readonly";
var required9 = "data-required";
var valid11 = "data-valid";
var invalid11 = "data-invalid";
var touched11 = "data-touched";
var dirty11 = "data-dirty";
var filled11 = "data-filled";
var focused11 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/number-field/scrub-area-cursor/NumberFieldScrubAreaCursorDataAttributes.mjs
var NumberFieldScrubAreaCursorDataAttributes_exports = {};
__export(NumberFieldScrubAreaCursorDataAttributes_exports, {
  dirty: () => dirty12,
  disabled: () => disabled24,
  filled: () => filled12,
  focused: () => focused12,
  invalid: () => invalid12,
  readonly: () => readonly12,
  required: () => required10,
  scrubbing: () => scrubbing7,
  touched: () => touched12,
  valid: () => valid12
});
var scrubbing7 = "data-scrubbing";
var disabled24 = "data-disabled";
var readonly12 = "data-readonly";
var required10 = "data-required";
var valid12 = "data-valid";
var invalid12 = "data-invalid";
var touched12 = "data-touched";
var dirty12 = "data-dirty";
var filled12 = "data-filled";
var focused12 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/otp-field/index.parts.mjs
var index_parts_exports10 = {};
__export(index_parts_exports10, {
  Input: () => OTPFieldInput,
  Root: () => OTPFieldRoot,
  Separator: () => Separator
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/otp-field/root/OTPFieldRoot.mjs
var React109 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/otp-field/root/OTPFieldRootContext.mjs
var React108 = __toESM(require_react(), 1);
var OTPFieldRootContext = React108.createContext(void 0);
if (true) OTPFieldRootContext.displayName = "OTPFieldRootContext";
function useOTPFieldRootContext() {
  const context = React108.useContext(OTPFieldRootContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: OTPFieldRootContext is missing. OTPField parts must be placed within <OTPField.Root>." : formatErrorMessage_default(98));
  }
  return context;
}
function getOTPFieldInputState(state, value, index6) {
  return {
    ...state,
    value,
    index: index6,
    filled: value !== ""
  };
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/otp-field/utils/stateAttributesMapping.mjs
var rootStateAttributesMapping2 = {
  value: () => null,
  length: () => null,
  ...fieldValidityMapping
};
var inputStateAttributesMapping = {
  value: () => null,
  index: () => null,
  ...fieldValidityMapping
};

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/otp-field/utils/otp.mjs
var OTP_VALIDATION_CONFIG = {
  numeric: {
    slotPattern: "\\d{1}",
    getRootPattern: (length) => `\\d{${length}}`,
    regexp: /[^\d]/g,
    inputMode: "numeric"
  },
  alpha: {
    slotPattern: "[a-zA-Z]{1}",
    getRootPattern: (length) => `[a-zA-Z]{${length}}`,
    regexp: /[^a-zA-Z]/g,
    inputMode: "text"
  },
  alphanumeric: {
    slotPattern: "[a-zA-Z0-9]{1}",
    getRootPattern: (length) => `[a-zA-Z0-9]{${length}}`,
    regexp: /[^a-zA-Z0-9]/g,
    inputMode: "text"
  }
};
function getOTPValidationConfig(validationType) {
  if (validationType === "none") {
    return null;
  }
  return OTP_VALIDATION_CONFIG[validationType];
}
function stripOTPWhitespace(value) {
  return (value ?? "").replace(/\s/g, "");
}
function applyOTPValidation(value, validation) {
  return validation ? value.replace(validation.regexp, "") : value;
}
function normalizeOTPValueWithDetails(value, length, validationType, normalizeValue) {
  const strippedValue = stripOTPWhitespace(value);
  const validation = getOTPValidationConfig(validationType);
  let normalizedValue = applyOTPValidation(strippedValue, validation);
  let didRejectCharacters = strippedValue.length > normalizedValue.length;
  if (normalizeValue) {
    const customNormalizedValue = normalizeValue(normalizedValue);
    didRejectCharacters || (didRejectCharacters = normalizedValue.length > customNormalizedValue.length);
    normalizedValue = applyOTPValidation(customNormalizedValue, validation);
    didRejectCharacters || (didRejectCharacters = customNormalizedValue.length > normalizedValue.length);
  }
  const maxLength = length < 0 ? 0 : length;
  const normalizedCharacters = Array.from(normalizedValue);
  return [normalizedCharacters.slice(0, maxLength).join(""), didRejectCharacters || normalizedCharacters.length > maxLength];
}
function normalizeOTPValue(value, length, validationType, normalizeValue) {
  return normalizeOTPValueWithDetails(value, length, validationType, normalizeValue)[0];
}
function replaceOTPValue(currentValue, index6, nextValue, length, validationType, normalizeValue) {
  const normalizedValue = normalizeOTPValue(nextValue, length, validationType, normalizeValue);
  const prefix = currentValue.slice(0, index6);
  const suffix = currentValue.slice(index6 + normalizedValue.length);
  return normalizeOTPValue(`${prefix}${normalizedValue}${suffix}`, length, validationType, normalizeValue);
}
function removeOTPCharacter(currentValue, index6) {
  if (index6 < 0 || index6 >= currentValue.length) {
    return currentValue;
  }
  return `${currentValue.slice(0, index6)}${currentValue.slice(index6 + 1)}`;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/otp-field/root/OTPFieldRoot.mjs
var import_jsx_runtime45 = __toESM(require_jsx_runtime(), 1);
var OTPFieldRoot = React109.forwardRef(function OTPFieldRoot2(componentProps, forwardedRef) {
  const {
    "aria-describedby": ariaDescribedByProp,
    "aria-labelledby": ariaLabelledByProp,
    id: idProp,
    autoComplete = "one-time-code",
    defaultValue = "",
    value: valueProp,
    onValueChange,
    onValueComplete: onValueCompleteProp,
    form,
    length,
    autoSubmit = false,
    mask = false,
    inputMode: inputModeProp,
    validationType = "numeric",
    normalizeValue,
    disabled: disabledProp = false,
    readOnly = false,
    required: required13 = false,
    name: nameProp,
    onValueInvalid,
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    setDirty,
    validityData,
    disabled: fieldDisabled,
    setFilled,
    invalid: invalid21,
    name: fieldName,
    state: fieldState,
    validation,
    validationMode,
    setFocused: setFieldFocused,
    setTouched
  } = useFieldRootContext();
  const {
    clearErrors
  } = useFormContext();
  const {
    getDescriptionProps,
    labelId
  } = useLabelableContext();
  const disabled39 = fieldDisabled || disabledProp;
  const name = fieldName ?? nameProp;
  const [valueUnwrapped, setValueUnwrapped] = useControlled({
    controlled: valueProp,
    default: defaultValue,
    name: "OTPField",
    state: "value"
  });
  const rootRef = React109.useRef(null);
  const inputRefs = React109.useRef([]);
  const pendingFocusRef = React109.useRef(null);
  const pendingCompleteValueRef = React109.useRef(null);
  const firstInputRef = React109.useMemo(() => ({
    get current() {
      return inputRefs.current[0] ?? null;
    }
  }), []);
  const id = useLabelableId({
    id: idProp
  });
  const ariaLabelledBy = useAriaLabelledBy(ariaLabelledByProp, labelId, firstInputRef, true, id);
  const inputAriaLabelledBy = ariaLabelledByProp == null ? ariaLabelledBy : void 0;
  const fieldDescriptionProps = getDescriptionProps({});
  const ariaDescribedBy = mergeAriaIds(ariaDescribedByProp, fieldDescriptionProps["aria-describedby"]);
  const validationConfig = getOTPValidationConfig(validationType);
  const pattern = validationConfig == null ? void 0 : validationConfig.slotPattern;
  const hiddenInputPattern = validationConfig == null ? void 0 : validationConfig.getRootPattern(length);
  const inputMode = inputModeProp ?? (validationConfig == null ? void 0 : validationConfig.inputMode);
  const hasValidLength = Number.isInteger(length) && length > 0;
  const value = normalizeOTPValue(valueUnwrapped, length, validationType, normalizeValue);
  const valueRef = useValueAsRef(value);
  const filled15 = value !== "";
  const [inputCount, setInputCount] = React109.useState(0);
  const [focusedIndex, setFocusedIndex] = React109.useState(() => Math.min(value.length, length - 1));
  const [focused21, setFocusedState] = React109.useState(false);
  const activeIndex = focused21 ? Math.min(focusedIndex, Math.max(length - 1, 0)) : Math.min(value.length, length - 1);
  useIsoLayoutEffect(() => {
    setFilled(filled15);
  }, [filled15, setFilled]);
  if (true) {
    useOTPFieldRootDevWarnings({
      inputCount,
      length
    });
  }
  useRegisterFieldControl(firstInputRef, id, value, void 0, !disabled39, nameProp);
  const focusInput = useStableCallback((index6) => {
    const targetIndex = Math.min(Math.max(index6, 0), Math.max(inputRefs.current.length - 1, 0));
    const target = inputRefs.current[targetIndex];
    target == null ? void 0 : target.focus();
    target == null ? void 0 : target.select();
  });
  const queueFocusInput = useStableCallback((index6, nextValue) => {
    pendingFocusRef.current = {
      index: index6,
      value: nextValue
    };
  });
  function requestSubmit() {
    var _a, _b;
    let formElement = ((_a = validation.inputRef.current) == null ? void 0 : _a.form) ?? ((_b = inputRefs.current[0]) == null ? void 0 : _b.form) ?? null;
    if (form) {
      const associatedElement = ownerDocument(rootRef.current).getElementById(form);
      if ((associatedElement == null ? void 0 : associatedElement.tagName) === "FORM") {
        formElement = associatedElement;
      }
    }
    if (formElement && typeof formElement.requestSubmit === "function") {
      formElement.requestSubmit();
    }
  }
  function completeValue(completedValue, eventDetails) {
    onValueCompleteProp == null ? void 0 : onValueCompleteProp(completedValue, eventDetails);
    if (autoSubmit) {
      requestSubmit();
    }
  }
  useValueChanged(value, () => {
    clearErrors(name);
    setDirty(value !== validityData.initialValue);
    validation.change(value);
    const pendingFocus = pendingFocusRef.current;
    if (pendingFocus != null) {
      pendingFocusRef.current = null;
      if (pendingFocus.value === value) {
        focusInput(pendingFocus.index);
      }
    }
    const pendingCompleteValue = pendingCompleteValueRef.current;
    if (pendingCompleteValue != null) {
      pendingCompleteValueRef.current = null;
      if (pendingCompleteValue.value === value) {
        completeValue(value, pendingCompleteValue.eventDetails);
      }
    }
  });
  const setValue = useStableCallback((nextValue, details) => {
    const normalizedValue = normalizeOTPValue(nextValue, length, validationType, normalizeValue);
    const canComplete = details.reason === reason_parts_exports.inputChange || details.reason === reason_parts_exports.inputPaste;
    const completeEventDetails = canComplete && normalizedValue.length === length && (valueRef.current.length !== length || details.reason === reason_parts_exports.inputPaste) ? createGenericEventDetails(details.reason, details.event) : null;
    if (normalizedValue === valueRef.current) {
      if (completeEventDetails != null) {
        completeValue(normalizedValue, completeEventDetails);
      }
      return null;
    }
    onValueChange == null ? void 0 : onValueChange(normalizedValue, details);
    if (details.isCanceled) {
      return null;
    }
    setValueUnwrapped(normalizedValue);
    if (completeEventDetails != null) {
      pendingCompleteValueRef.current = {
        value: normalizedValue,
        eventDetails: completeEventDetails
      };
    } else if (normalizedValue.length !== length) {
      pendingCompleteValueRef.current = null;
    }
    return normalizedValue;
  });
  const reportValueInvalid = useStableCallback((invalidValue, details) => {
    onValueInvalid == null ? void 0 : onValueInvalid(invalidValue, details);
  });
  const handleInputFocus = useStableCallback((index6, event) => {
    if (index6 > valueRef.current.length) {
      focusInput(Math.min(valueRef.current.length, length - 1));
      return;
    }
    setFocusedIndex(index6);
    event.currentTarget.select();
  });
  const handleInputBlur = useStableCallback((event) => {
    if (contains(rootRef.current, event.relatedTarget)) {
      return;
    }
    setTouched(true);
    setFocusedState(false);
    setFieldFocused(false);
    if (validationMode === "onBlur") {
      validation.commit(valueRef.current);
    }
  });
  const getInputId = React109.useCallback((index6) => {
    if (id == null) {
      return void 0;
    }
    return index6 === 0 ? id : `${id}-${index6 + 1}`;
  }, [id]);
  const state = React109.useMemo(() => ({
    ...fieldState,
    complete: value.length === length,
    disabled: disabled39,
    filled: filled15,
    focused: focused21,
    length,
    readOnly,
    required: required13,
    value
  }), [disabled39, fieldState, filled15, focused21, length, readOnly, required13, value]);
  const contextValue = React109.useMemo(() => ({
    autoComplete,
    activeIndex,
    disabled: disabled39,
    form,
    focusInput,
    queueFocusInput,
    getInputId,
    handleInputBlur,
    handleInputFocus,
    inputMode,
    inputAriaLabelledBy,
    invalid: invalid21,
    length,
    mask,
    pattern,
    reportValueInvalid,
    readOnly,
    required: required13,
    normalizeValue,
    setValue,
    setFocused: setFocusedState,
    state,
    validationType,
    value
  }), [activeIndex, autoComplete, disabled39, focusInput, form, getInputId, handleInputBlur, handleInputFocus, inputMode, inputAriaLabelledBy, invalid21, length, mask, pattern, queueFocusInput, readOnly, reportValueInvalid, required13, normalizeValue, setValue, setFocusedState, state, validationType, value]);
  const element = useRenderElement("div", componentProps, {
    ref: [forwardedRef, rootRef],
    state,
    props: [{
      role: "group",
      "aria-describedby": ariaDescribedBy,
      "aria-labelledby": ariaLabelledBy
    }, elementProps],
    stateAttributesMapping: rootStateAttributesMapping2
  });
  return (0, import_jsx_runtime45.jsx)(CompositeList, {
    elementsRef: inputRefs,
    onMapChange: (newMap) => {
      setInputCount(newMap.size);
    },
    children: (0, import_jsx_runtime45.jsxs)(OTPFieldRootContext.Provider, {
      value: contextValue,
      children: [element, hasValidLength && (0, import_jsx_runtime45.jsx)("input", {
        ...validation.getValidationProps(disabled39, {
          onFocus() {
            focusInput(0);
          },
          onChange(event) {
            if (event.nativeEvent.defaultPrevented || disabled39 || readOnly) {
              return;
            }
            const rawValue = event.currentTarget.value;
            const [normalizedValue, didRejectCharacters] = normalizeOTPValueWithDetails(rawValue, length, validationType, normalizeValue);
            if (didRejectCharacters) {
              reportValueInvalid(rawValue, createGenericEventDetails(reason_parts_exports.inputChange, event.nativeEvent));
            }
            const committedValue = setValue(normalizedValue, createChangeEventDetails(reason_parts_exports.inputChange, event.nativeEvent));
            if (committedValue != null && committedValue !== "") {
              queueFocusInput(committedValue.length - 1, committedValue);
            }
          }
        }),
        ref: validation.inputRef,
        type: "text",
        id: id && name == null ? `${id}-hidden-input` : void 0,
        form,
        name,
        value,
        autoComplete,
        inputMode,
        minLength: length,
        maxLength: length,
        pattern: hiddenInputPattern,
        disabled: disabled39,
        readOnly,
        required: required13,
        "aria-hidden": true,
        tabIndex: -1,
        style: name ? visuallyHiddenInput : visuallyHidden
      })]
    })
  });
});
if (true) OTPFieldRoot.displayName = "OTPFieldRoot";
function mergeAriaIds(...values) {
  const ids = values.flatMap((value) => (value == null ? void 0 : value.split(/\s+/).filter(Boolean)) ?? []);
  return ids.length > 0 ? Array.from(new Set(ids)).join(" ") : void 0;
}
function useOTPFieldRootDevWarnings(parameters) {
  const {
    inputCount,
    length
  } = parameters;
  React109.useEffect(() => {
    var _a, _b;
    if (!Number.isInteger(length) || length <= 0 || inputCount === 0 || inputCount === length) {
      return;
    }
    const ownerStackMessage = ((_b = (_a = SafeReact).captureOwnerStack) == null ? void 0 : _b.call(_a)) || "";
    const message = `<OTPField.Root> \`length\` must match the number of rendered <OTPField.Input /> parts. Received \`length={${length}}\` but rendered ${inputCount} input${inputCount === 1 ? "" : "s"}.`;
    warn(message, ownerStackMessage);
  }, [inputCount, length]);
  React109.useEffect(() => {
    var _a, _b;
    if (Number.isInteger(length) && length > 0) {
      return;
    }
    const ownerStackMessage = ((_b = (_a = SafeReact).captureOwnerStack) == null ? void 0 : _b.call(_a)) || "";
    warn(`<OTPField.Root> \`length\` must be a positive integer. Received \`length={${String(length)}}\`.`, ownerStackMessage);
  }, [length]);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/otp-field/input/OTPFieldInput.mjs
var React110 = __toESM(require_react(), 1);
var OTPFieldInput = React110.forwardRef(function OTPFieldInput2(componentProps, forwardedRef) {
  const {
    "aria-label": externalAriaLabel,
    "aria-labelledby": externalAriaLabelledBy,
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    activeIndex,
    autoComplete,
    disabled: disabled39,
    form,
    focusInput,
    queueFocusInput,
    getInputId,
    handleInputBlur,
    handleInputFocus,
    inputMode,
    inputAriaLabelledBy,
    invalid: invalid21,
    length,
    mask,
    pattern,
    reportValueInvalid,
    readOnly,
    required: required13,
    normalizeValue,
    setFocused: setRootFocused,
    setValue,
    state,
    validationType,
    value
  } = useOTPFieldRootContext();
  const {
    ref: listItemRef,
    index: index6
  } = useCompositeListItem({
    guess: true
  });
  const inputRef = React110.useRef(null);
  const setFocused = useSetFieldFocused(disabled39, inputRef, setRootFocused);
  const direction = useDirection();
  const [composingValue, setComposingValue] = React110.useState(null);
  const slotValue = value[index6] ?? "";
  const inputState = getOTPFieldInputState(state, slotValue, index6);
  const slotAriaLabel = externalAriaLabel;
  const inheritedLabel = externalAriaLabelledBy ?? inputAriaLabelledBy;
  const ariaLabel = index6 === 0 ? void 0 : slotAriaLabel;
  if (true) {
    React110.useEffect(() => {
      var _a, _b, _c, _d;
      if (index6 !== 0 || slotAriaLabel == null || ((_b = (_a = inputRef.current) == null ? void 0 : _a.labels) == null ? void 0 : _b.length)) {
        return;
      }
      const ownerStackMessage = ((_d = (_c = SafeReact).captureOwnerStack) == null ? void 0 : _d.call(_c)) || "";
      warn("<OTPField.Input> ignores `aria-label` on the first input. Use a `<label>` or `<Field.Label>` to label the OTP field.", ownerStackMessage);
    }, [index6, slotAriaLabel]);
  }
  function commitValue(rawValue, reason, event) {
    const [nextDigits, didRejectCharacters] = normalizeOTPValueWithDetails(rawValue, length, validationType, normalizeValue);
    if (didRejectCharacters) {
      reportValueInvalid(rawValue, createGenericEventDetails(reason, event.nativeEvent));
    }
    if (nextDigits === "") {
      if (reason === reason_parts_exports.inputChange) {
        if (rawValue === "") {
          setValue(removeOTPCharacter(value, index6), createChangeEventDetails(reason_parts_exports.inputClear, event.nativeEvent));
        } else if (slotValue !== "") {
          event.currentTarget.value = slotValue;
          event.currentTarget.select();
        }
      }
      return;
    }
    const committedValue = setValue(replaceOTPValue(value, index6, nextDigits, length, validationType, normalizeValue), createChangeEventDetails(reason, event.nativeEvent));
    if (committedValue != null) {
      queueFocusInput(Math.min(index6 + nextDigits.length, length - 1), committedValue);
    }
  }
  const inputProps = {
    id: getInputId(index6),
    value: composingValue ?? slotValue,
    type: mask ? "password" : "text",
    inputMode,
    autoComplete: index6 === 0 ? autoComplete : "off",
    autoCorrect: "off",
    spellCheck: "false",
    enterKeyHint: index6 === length - 1 ? "done" : "next",
    // Only the first slot has a max length to avoid password manager bubbles appearing after later inputs.
    maxLength: index6 === 0 ? length : void 0,
    tabIndex: activeIndex === index6 ? 0 : -1,
    disabled: disabled39,
    form,
    pattern,
    readOnly,
    required: required13,
    "aria-labelledby": ariaLabel == null ? inheritedLabel : void 0,
    "aria-invalid": !disabled39 && invalid21 ? true : void 0,
    "aria-label": ariaLabel,
    onMouseDown(event) {
      if (event.defaultPrevented || disabled39) {
        return;
      }
      event.preventDefault();
      focusInput(index6);
    },
    onFocus(event) {
      if (event.defaultPrevented || disabled39) {
        return;
      }
      setFocused(true);
      handleInputFocus(index6, event);
    },
    onBlur(event) {
      if (event.defaultPrevented) {
        return;
      }
      handleInputBlur(event);
    },
    onCompositionStart() {
      if (!parts_exports.os.android) {
        setComposingValue(slotValue);
      }
    },
    onCompositionEnd(event) {
      if (composingValue == null) {
        return;
      }
      setComposingValue(null);
      if (!disabled39 && !readOnly) {
        commitValue(event.currentTarget.value, reason_parts_exports.inputChange, event);
      }
    },
    onChange(event) {
      if (event.defaultPrevented || disabled39 || readOnly) {
        return;
      }
      if (composingValue != null) {
        setComposingValue(event.currentTarget.value);
        return;
      }
      commitValue(event.currentTarget.value, reason_parts_exports.inputChange, event);
    },
    onKeyDown(event) {
      if (event.defaultPrevented || disabled39 || composingValue != null) {
        return;
      }
      const firstIndex = 0;
      const lastIndex = Math.max(length - 1, firstIndex);
      const endTargetIndex = Math.min(value.length, lastIndex);
      const hasBoundaryModifier = (event.ctrlKey || event.metaKey) && !event.altKey;
      const isRtl = direction === "rtl";
      const previousKey = isRtl ? "ArrowRight" : "ArrowLeft";
      const nextKey = isRtl ? "ArrowLeft" : "ArrowRight";
      if (event.key === previousKey) {
        stopEvent(event);
        focusInput(hasBoundaryModifier ? firstIndex : Math.max(firstIndex, index6 - 1));
        return;
      }
      if (event.key === nextKey) {
        stopEvent(event);
        focusInput(hasBoundaryModifier ? endTargetIndex : Math.min(lastIndex, index6 + 1));
        return;
      }
      if (event.key === "Home" || event.key === "ArrowUp") {
        stopEvent(event);
        focusInput(firstIndex);
        return;
      }
      if (event.key === "End" || event.key === "ArrowDown") {
        stopEvent(event);
        focusInput(endTargetIndex);
        return;
      }
      if (readOnly) {
        return;
      }
      function setKeyboardValue(nextValue, targetIndex) {
        const committedValue = setValue(nextValue, createChangeEventDetails(reason_parts_exports.keyboard, event.nativeEvent));
        if (committedValue != null) {
          queueFocusInput(targetIndex, committedValue);
        }
      }
      if (event.key === "Backspace" && hasBoundaryModifier) {
        stopEvent(event);
        setKeyboardValue("", firstIndex);
        return;
      }
      if (event.key === "Delete") {
        stopEvent(event);
        setKeyboardValue(removeOTPCharacter(value, index6), index6);
        return;
      }
      const inputValue = event.currentTarget.value;
      const fullSelection = event.currentTarget.selectionStart === 0 && event.currentTarget.selectionEnd === inputValue.length;
      if (event.key.length === 1 && fullSelection && slotValue === event.key) {
        stopEvent(event);
        if (index6 < length - 1) {
          focusInput(index6 + 1);
        }
        return;
      }
      if (event.key === "Backspace") {
        stopEvent(event);
        const targetIndex = Math.max(firstIndex, index6 - 1);
        const deleteIndex = slotValue === "" ? targetIndex : index6;
        setKeyboardValue(removeOTPCharacter(value, deleteIndex), targetIndex);
      }
    },
    onPaste(event) {
      var _a, _b, _c;
      if (event.defaultPrevented || disabled39 || readOnly) {
        return;
      }
      let rawValue = "";
      try {
        rawValue = ((_a = event.clipboardData) == null ? void 0 : _a.getData("text/plain")) ?? "";
      } catch {
        if (true) {
          const ownerStackMessage = ((_c = (_b = SafeReact).captureOwnerStack) == null ? void 0 : _c.call(_b)) || "";
          warn("<OTPField.Input> could not read clipboard text during paste handling.", ownerStackMessage);
        }
        return;
      }
      event.preventDefault();
      commitValue(rawValue, reason_parts_exports.inputPaste, event);
    }
  };
  const element = useRenderElement("input", componentProps, {
    ref: [forwardedRef, listItemRef, inputRef],
    state: inputState,
    props: [inputProps, elementProps],
    stateAttributesMapping: inputStateAttributesMapping
  });
  return element;
});
if (true) OTPFieldInput.displayName = "OTPFieldInput";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/otp-field/root/OTPFieldRootDataAttributes.mjs
var OTPFieldRootDataAttributes_exports = {};
__export(OTPFieldRootDataAttributes_exports, {
  complete: () => complete,
  dirty: () => dirty13,
  disabled: () => disabled25,
  filled: () => filled13,
  focused: () => focused13,
  invalid: () => invalid13,
  readonly: () => readonly13,
  required: () => required11,
  touched: () => touched13,
  valid: () => valid13
});
var complete = "data-complete";
var disabled25 = "data-disabled";
var readonly13 = "data-readonly";
var required11 = "data-required";
var valid13 = "data-valid";
var invalid13 = "data-invalid";
var touched13 = "data-touched";
var dirty13 = "data-dirty";
var filled13 = "data-filled";
var focused13 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/otp-field/input/OTPFieldInputDataAttributes.mjs
var OTPFieldInputDataAttributes_exports = {};
__export(OTPFieldInputDataAttributes_exports, {
  complete: () => complete2,
  dirty: () => dirty14,
  disabled: () => disabled26,
  filled: () => filled14,
  focused: () => focused14,
  invalid: () => invalid14,
  readonly: () => readonly14,
  required: () => required12,
  touched: () => touched14,
  valid: () => valid14
});
var complete2 = "data-complete";
var filled14 = "data-filled";
var disabled26 = "data-disabled";
var readonly14 = "data-readonly";
var required12 = "data-required";
var valid14 = "data-valid";
var invalid14 = "data-invalid";
var touched14 = "data-touched";
var dirty14 = "data-dirty";
var focused14 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/index.parts.mjs
var index_parts_exports11 = {};
__export(index_parts_exports11, {
  Arrow: () => PreviewCardArrow,
  Backdrop: () => PreviewCardBackdrop,
  Handle: () => PreviewCardHandle,
  Popup: () => PreviewCardPopup,
  Portal: () => PreviewCardPortal,
  Positioner: () => PreviewCardPositioner,
  Root: () => PreviewCardRoot,
  Trigger: () => PreviewCardTrigger,
  Viewport: () => PreviewCardViewport,
  createHandle: () => createPreviewCardHandle
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/root/PreviewCardRoot.mjs
var React113 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/root/PreviewCardContext.mjs
var React111 = __toESM(require_react(), 1);
var PreviewCardRootContext = React111.createContext(void 0);
if (true) PreviewCardRootContext.displayName = "PreviewCardRootContext";
function usePreviewCardRootContext(optional) {
  const context = React111.useContext(PreviewCardRootContext);
  if (context === void 0 && !optional) {
    throw new Error(true ? "Base UI: PreviewCardRootContext is missing. PreviewCard parts must be placed within <PreviewCard.Root>." : formatErrorMessage_default(50));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/store/PreviewCardStore.mjs
var React112 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/utils/constants.mjs
var OPEN_DELAY = 600;
var CLOSE_DELAY = 300;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/store/PreviewCardStore.mjs
var selectors2 = {
  ...popupStoreSelectors,
  instantType: (state) => state.instantType,
  adaptiveOrigin: (state) => state.adaptiveOrigin,
  closeDelay: (state) => state.closeDelay
};
var PreviewCardStore = class extends ReactStore {
  constructor(initialState, floatingId, nested2) {
    const triggerElements = new PopupTriggerMap();
    super(createInitialState(initialState, triggerElements, floatingId, nested2), createInitialContext(triggerElements), selectors2);
    __publicField(this, "setOpen", (nextOpen, eventDetails) => {
      const {
        inlineRectCoordsRef
      } = this.context;
      applyPopupOpenChange(this, nextOpen, eventDetails, {
        onBeforeDispatch() {
          var _a;
          const event = eventDetails.event;
          if (nextOpen && eventDetails.reason === reason_parts_exports.triggerHover && eventDetails.trigger && "clientX" in event && "clientY" in event && ((_a = inlineRectCoordsRef.current) == null ? void 0 : _a.element) !== eventDetails.trigger) {
            updateInlineRectCoords(inlineRectCoordsRef, eventDetails.trigger, event.clientX, event.clientY);
          }
        }
      });
    });
  }
};
function createNullPreviewCardStore() {
  const triggerElements = new PopupTriggerMap();
  return new NullStore(Object.freeze(createInitialState(void 0, triggerElements)), Object.freeze(createInitialContext(triggerElements)), selectors2);
}
function createInitialState(initialState, triggerElements, floatingId, nested2 = false) {
  const state = {
    ...createInitialPopupStoreState(triggerElements, floatingId, nested2),
    instantType: void 0,
    adaptiveOrigin: void 0,
    closeDelay: CLOSE_DELAY,
    ...initialState
  };
  return state;
}
function createInitialContext(triggerElements) {
  return {
    popupRef: React112.createRef(),
    onOpenChange: void 0,
    onOpenChangeComplete: void 0,
    triggerElements,
    inlineRectCoordsRef: {
      current: void 0
    }
  };
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/root/PreviewCardRoot.mjs
var import_jsx_runtime46 = __toESM(require_jsx_runtime(), 1);
function PreviewCardRootComponent(props) {
  const {
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    onOpenChangeComplete,
    actionsRef,
    handle,
    triggerId: triggerIdProp,
    defaultTriggerId: defaultTriggerIdProp = null,
    children
  } = props;
  const store = usePopupRootStore((floatingId, nested2) => new PreviewCardStore({
    open: defaultOpen,
    openProp,
    activeTriggerId: defaultTriggerIdProp,
    triggerIdProp
  }, floatingId, nested2));
  store.useControlledProp("openProp", openProp);
  store.useControlledProp("triggerIdProp", triggerIdProp);
  store.useContextCallback("onOpenChange", onOpenChange);
  store.useContextCallback("onOpenChangeComplete", onOpenChangeComplete);
  const open21 = store.useState("open");
  const activeTriggerId = store.useState("activeTriggerId");
  const mounted = store.useState("mounted");
  const payload = store.useState("payload");
  useImplicitActiveTrigger(store, {
    closeOnActiveTriggerUnmount: true
  });
  const {
    forceUnmount
  } = useOpenStateTransitions(open21, store, () => {
    store.context.inlineRectCoordsRef.current = void 0;
  });
  useIsoLayoutEffect(() => {
    if (open21) {
      if (activeTriggerId == null) {
        store.set("payload", void 0);
      }
    }
  }, [store, activeTriggerId, open21]);
  React113.useImperativeHandle(actionsRef, () => ({
    unmount: forceUnmount,
    close: () => store.setOpen(false, createChangeEventDetails(reason_parts_exports.imperativeAction))
  }), [forceUnmount, store]);
  const shouldRenderInteractions = open21 || mounted || handle != null;
  return (0, import_jsx_runtime46.jsxs)(PreviewCardRootContext.Provider, {
    value: store,
    children: [handle && (0, import_jsx_runtime46.jsx)(PopupHandleAttachment, {
      handle,
      store
    }), shouldRenderInteractions && (0, import_jsx_runtime46.jsx)(PreviewCardInteractions, {
      store
    }), typeof children === "function" ? children({
      payload
    }) : children]
  });
}
function PreviewCardInteractions({
  store
}) {
  const floatingRootContext = store.useState("floatingRootContext");
  const dismiss = useDismiss(floatingRootContext);
  usePopupInteractionProps(store, {
    activeTriggerProps: dismiss.reference,
    inactiveTriggerProps: dismiss.trigger,
    popupProps: dismiss.floating
  });
  return null;
}
var PreviewCardRoot = fastComponent(function PreviewCardRoot2(props) {
  if (usePreviewCardRootContext(true)) {
    return (0, import_jsx_runtime46.jsx)(PreviewCardRootComponent, {
      ...props
    });
  }
  return (0, import_jsx_runtime46.jsx)(FloatingTree, {
    children: (0, import_jsx_runtime46.jsx)(PreviewCardRootComponent, {
      ...props
    })
  });
});
if (true) PreviewCardRoot.displayName = "PreviewCardRoot";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/portal/PreviewCardPortal.mjs
var React115 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/portal/PreviewCardPortalContext.mjs
var React114 = __toESM(require_react(), 1);
var PreviewCardPortalContext = React114.createContext(void 0);
if (true) PreviewCardPortalContext.displayName = "PreviewCardPortalContext";
function usePreviewCardPortalContext() {
  const value = React114.useContext(PreviewCardPortalContext);
  if (value === void 0) {
    throw new Error(true ? "Base UI: <PreviewCard.Portal> is missing." : formatErrorMessage_default(48));
  }
  return value;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/portal/PreviewCardPortal.mjs
var import_jsx_runtime47 = __toESM(require_jsx_runtime(), 1);
var PreviewCardPortal = React115.forwardRef(function PreviewCardPortal2(props, forwardedRef) {
  const {
    keepMounted = false,
    ...portalProps
  } = props;
  const store = usePreviewCardRootContext();
  const mounted = store.useState("mounted");
  const shouldRender = mounted || keepMounted;
  if (!shouldRender) {
    return null;
  }
  return (0, import_jsx_runtime47.jsx)(PreviewCardPortalContext.Provider, {
    value: keepMounted,
    children: (0, import_jsx_runtime47.jsx)(FloatingPortalLite, {
      ref: forwardedRef,
      ...portalProps
    })
  });
});
if (true) PreviewCardPortal.displayName = "PreviewCardPortal";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/trigger/PreviewCardTrigger.mjs
var React116 = __toESM(require_react(), 1);
var PreviewCardTrigger = fastComponentRef(function PreviewCardTrigger2(componentProps, forwardedRef) {
  const {
    render,
    className,
    delay,
    closeDelay,
    id: idProp,
    payload,
    handle,
    style,
    ...elementProps
  } = componentProps;
  const rootContext = usePreviewCardRootContext(true);
  const handleStore = usePopupHandleStore(handle);
  const store = handleStore ?? rootContext;
  if (!store) {
    throw new Error(true ? "Base UI: <PreviewCard.Trigger> must be either used within a <PreviewCard.Root> component or provided with a handle." : formatErrorMessage_default(89));
  }
  const thisTriggerId = useBaseUiId(idProp);
  const isTriggerActive = store.useState("isTriggerActive", thisTriggerId);
  const isOpenedByThisTrigger = store.useState("isOpenedByTrigger", thisTriggerId);
  const floatingRootContext = store.useState("floatingRootContext");
  const inlineRectCoordsRef = store.context.inlineRectCoordsRef;
  const triggerElementRef = React116.useRef(null);
  const delayWithDefault = delay ?? OPEN_DELAY;
  const closeDelayWithDefault = closeDelay ?? CLOSE_DELAY;
  const {
    registerTrigger,
    isMountedByThisTrigger
  } = useTriggerDataForwarding(thisTriggerId, triggerElementRef, store, {
    payload,
    closeDelay: closeDelayWithDefault
  });
  const hoverProps = useHoverReferenceInteraction(floatingRootContext, {
    mouseOnly: true,
    move: false,
    handleClose: safePolygon(),
    delay: () => ({
      open: delayWithDefault,
      close: closeDelayWithDefault
    }),
    triggerElementRef,
    isActiveTrigger: isTriggerActive,
    isClosing: () => store.select("transitionStatus") === "ending"
  });
  const focusProps = useFocus(floatingRootContext, {
    delay: delayWithDefault
  });
  const state = {
    open: isOpenedByThisTrigger
  };
  const rootTriggerProps = store.useState("triggerProps", isMountedByThisTrigger);
  const inlineRectTriggerProps = getInlineRectTriggerProps(inlineRectCoordsRef, isOpenedByThisTrigger);
  const element = useRenderElement("a", componentProps, {
    state,
    ref: [forwardedRef, registerTrigger, triggerElementRef],
    props: [hoverProps, focusProps.reference, rootTriggerProps, inlineRectTriggerProps, {
      id: thisTriggerId
    }, elementProps],
    stateAttributesMapping: triggerOpenStateMapping
  });
  return element;
});
if (true) PreviewCardTrigger.displayName = "PreviewCardTrigger";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/positioner/PreviewCardPositioner.mjs
var React118 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/positioner/PreviewCardPositionerContext.mjs
var React117 = __toESM(require_react(), 1);
var PreviewCardPositionerContext = React117.createContext(void 0);
if (true) PreviewCardPositionerContext.displayName = "PreviewCardPositionerContext";
function usePreviewCardPositionerContext() {
  const context = React117.useContext(PreviewCardPositionerContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: PreviewCardPositionerContext is missing. PreviewCardPositioner parts must be placed within <PreviewCard.Positioner>." : formatErrorMessage_default(49));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/positioner/PreviewCardPositioner.mjs
var import_jsx_runtime48 = __toESM(require_jsx_runtime(), 1);
var PreviewCardPositioner = React118.forwardRef(function PreviewCardPositioner2(componentProps, forwardedRef) {
  const {
    render,
    className,
    anchor,
    positionMethod = "absolute",
    side: side10 = "bottom",
    align: align10 = "center",
    sideOffset = 0,
    alignOffset = 0,
    collisionBoundary = "clipping-ancestors",
    collisionPadding = 5,
    arrowPadding = 5,
    sticky = false,
    disableAnchorTracking = false,
    collisionAvoidance = POPUP_COLLISION_AVOIDANCE,
    style,
    ...elementProps
  } = componentProps;
  const store = usePreviewCardRootContext();
  const keepMounted = usePreviewCardPortalContext();
  const nodeId = useFloatingNodeId();
  const open21 = store.useState("open");
  const mounted = store.useState("mounted");
  const floatingRootContext = store.useState("floatingRootContext");
  const instantType = store.useState("instantType");
  const transitionStatus = store.useState("transitionStatus");
  const adaptiveOrigin2 = store.useState("adaptiveOrigin");
  const inlineRectCoordsRef = store.context.inlineRectCoordsRef;
  const positioning = useAnchorPositioning({
    anchor,
    floatingRootContext,
    positionMethod,
    mounted,
    side: side10,
    sideOffset,
    align: align10,
    alignOffset,
    arrowPadding,
    collisionBoundary,
    collisionPadding,
    sticky,
    disableAnchorTracking,
    keepMounted,
    nodeId,
    collisionAvoidance,
    adaptiveOrigin: adaptiveOrigin2,
    inline: createInlineMiddleware(inlineRectCoordsRef)
  });
  const updatePosition = positioning.update;
  useIsoLayoutEffect(() => {
    if (open21 && mounted) {
      updatePosition();
    }
  }, [open21, mounted, updatePosition]);
  const state = {
    open: open21,
    side: positioning.side,
    align: positioning.align,
    anchorHidden: positioning.anchorHidden,
    instant: instantType
  };
  const element = usePositioner(componentProps, state, {
    styles: positioning.positionerStyles,
    transitionStatus,
    props: elementProps,
    refs: [forwardedRef, store.useStateSetter("positionerElement")],
    hidden: !mounted,
    inert: !open21
  });
  return (0, import_jsx_runtime48.jsx)(PreviewCardPositionerContext.Provider, {
    value: positioning,
    children: (0, import_jsx_runtime48.jsx)(FloatingNode, {
      id: nodeId,
      children: element
    })
  });
});
if (true) PreviewCardPositioner.displayName = "PreviewCardPositioner";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/popup/PreviewCardPopup.mjs
var React119 = __toESM(require_react(), 1);
var PreviewCardPopup = React119.forwardRef(function PreviewCardPopup2(componentProps, forwardedRef) {
  const {
    className,
    render,
    style,
    ...elementProps
  } = componentProps;
  const store = usePreviewCardRootContext();
  const {
    side: side10,
    align: align10
  } = usePreviewCardPositionerContext();
  const open21 = store.useState("open");
  const instantType = store.useState("instantType");
  const transitionStatus = store.useState("transitionStatus");
  const popupProps = store.useState("popupProps");
  const floatingContext = store.useState("floatingRootContext");
  const closeDelay = store.useState("closeDelay");
  useOpenChangeComplete({
    open: open21,
    ref: store.context.popupRef,
    onComplete() {
      var _a, _b;
      if (open21) {
        (_b = (_a = store.context).onOpenChangeComplete) == null ? void 0 : _b.call(_a, true);
      }
    }
  });
  useHoverFloatingInteraction(floatingContext, {
    closeDelay
  });
  const state = {
    open: open21,
    side: side10,
    align: align10,
    instant: instantType,
    transitionStatus
  };
  const element = useRenderElement("div", componentProps, {
    state,
    ref: [forwardedRef, store.context.popupRef, store.useStateSetter("popupElement")],
    props: [FOCUSABLE_POPUP_PROPS, popupProps, getDisabledMountTransitionStyles(transitionStatus), elementProps],
    stateAttributesMapping: popupTransitionStateMapping
  });
  return element;
});
if (true) PreviewCardPopup.displayName = "PreviewCardPopup";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/arrow/PreviewCardArrow.mjs
var React120 = __toESM(require_react(), 1);
var PreviewCardArrow = React120.forwardRef(function PreviewCardArrow2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const store = usePreviewCardRootContext();
  const {
    arrowRef,
    side: side10,
    align: align10,
    arrowUncentered,
    arrowStyles
  } = usePreviewCardPositionerContext();
  const open21 = store.useState("open");
  const state = {
    open: open21,
    side: side10,
    align: align10,
    uncentered: arrowUncentered
  };
  const element = useRenderElement("div", componentProps, {
    state,
    ref: [arrowRef, forwardedRef],
    props: [{
      style: arrowStyles,
      "aria-hidden": true
    }, elementProps],
    stateAttributesMapping: popupStateMapping
  });
  return element;
});
if (true) PreviewCardArrow.displayName = "PreviewCardArrow";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/backdrop/PreviewCardBackdrop.mjs
var React121 = __toESM(require_react(), 1);
var PreviewCardBackdrop = React121.forwardRef(function PreviewCardBackdrop2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const store = usePreviewCardRootContext();
  const open21 = store.useState("open");
  const mounted = store.useState("mounted");
  const transitionStatus = store.useState("transitionStatus");
  const state = {
    open: open21,
    transitionStatus
  };
  const element = useRenderElement("div", componentProps, {
    state,
    ref: [forwardedRef],
    props: [{
      role: "presentation",
      hidden: !mounted,
      style: {
        pointerEvents: "none",
        userSelect: "none",
        WebkitUserSelect: "none"
      }
    }, elementProps],
    stateAttributesMapping: popupTransitionStateMapping
  });
  return element;
});
if (true) PreviewCardBackdrop.displayName = "PreviewCardBackdrop";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/viewport/PreviewCardViewport.mjs
var React122 = __toESM(require_react(), 1);
var PreviewCardViewport = React122.forwardRef(function PreviewCardViewport2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    children,
    ...elementProps
  } = componentProps;
  const store = usePreviewCardRootContext();
  const positioner = usePreviewCardPositionerContext();
  const instantType = store.useState("instantType");
  const {
    children: childrenToRender,
    state: viewportState
  } = usePopupViewport({
    store,
    side: positioner.side,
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
if (true) PreviewCardViewport.displayName = "PreviewCardViewport";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/store/PreviewCardHandle.mjs
var PreviewCardHandle = class extends BasePopupHandle {
  constructor() {
    super(createNullPreviewCardStore(), "PreviewCard");
  }
  /**
   * Opens the preview card and associates it with the trigger with the given id.
   *
   * This method should only be called in an event handler or an effect (not during rendering).
   *
   * @param triggerId ID of the trigger to associate with the preview card. The trigger must be a
   * matching `PreviewCard.Trigger` with this handle passed as a prop.
   */
  open(triggerId) {
    this.openByTrigger(triggerId);
  }
  /**
   * Closes the preview card.
   *
   * This method should only be called in an event handler or an effect (not during rendering).
   */
  close() {
    this.closePopup();
  }
  /**
   * Whether the preview card is currently open. Returns `false` while no root is attached to the handle.
   */
  get isOpen() {
    var _a;
    return ((_a = this.attachedStore) == null ? void 0 : _a.select("open")) ?? false;
  }
};
function createPreviewCardHandle() {
  return new PreviewCardHandle();
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/trigger/PreviewCardTriggerDataAttributes.mjs
var PreviewCardTriggerDataAttributes_exports = {};
__export(PreviewCardTriggerDataAttributes_exports, {
  popupOpen: () => popupOpen9
});
var popupOpen9 = CommonTriggerDataAttributes_exports.popupOpen;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/positioner/PreviewCardPositionerCssVars.mjs
var PreviewCardPositionerCssVars_exports = {};
__export(PreviewCardPositionerCssVars_exports, {
  anchorHeight: () => anchorHeight3,
  anchorWidth: () => anchorWidth3,
  availableHeight: () => availableHeight3,
  availableWidth: () => availableWidth3,
  positionerHeight: () => positionerHeight2,
  positionerWidth: () => positionerWidth2,
  transformOrigin: () => transformOrigin3
});
var availableWidth3 = "--available-width";
var availableHeight3 = "--available-height";
var anchorWidth3 = "--anchor-width";
var anchorHeight3 = "--anchor-height";
var transformOrigin3 = "--transform-origin";
var positionerWidth2 = "--positioner-width";
var positionerHeight2 = "--positioner-height";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/positioner/PreviewCardPositionerDataAttributes.mjs
var PreviewCardPositionerDataAttributes_exports = {};
__export(PreviewCardPositionerDataAttributes_exports, {
  align: () => align7,
  anchorHidden: () => anchorHidden5,
  closed: () => closed14,
  open: () => open17,
  side: () => side7
});
var open17 = CommonPopupDataAttributes_exports.open;
var closed14 = CommonPopupDataAttributes_exports.closed;
var anchorHidden5 = CommonPopupDataAttributes_exports.anchorHidden;
var side7 = CommonPopupDataAttributes_exports.side;
var align7 = CommonPopupDataAttributes_exports.align;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/popup/PreviewCardPopupDataAttributes.mjs
var PreviewCardPopupDataAttributes_exports = {};
__export(PreviewCardPopupDataAttributes_exports, {
  align: () => align8,
  closed: () => closed15,
  endingStyle: () => endingStyle13,
  open: () => open18,
  side: () => side8,
  startingStyle: () => startingStyle13
});
var open18 = CommonPopupDataAttributes_exports.open;
var closed15 = CommonPopupDataAttributes_exports.closed;
var startingStyle13 = CommonPopupDataAttributes_exports.startingStyle;
var endingStyle13 = CommonPopupDataAttributes_exports.endingStyle;
var side8 = CommonPopupDataAttributes_exports.side;
var align8 = CommonPopupDataAttributes_exports.align;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/arrow/PreviewCardArrowDataAttributes.mjs
var PreviewCardArrowDataAttributes_exports = {};
__export(PreviewCardArrowDataAttributes_exports, {
  align: () => align9,
  closed: () => closed16,
  open: () => open19,
  side: () => side9,
  uncentered: () => uncentered3
});
var open19 = CommonPopupDataAttributes_exports.open;
var closed16 = CommonPopupDataAttributes_exports.closed;
var side9 = CommonPopupDataAttributes_exports.side;
var align9 = CommonPopupDataAttributes_exports.align;
var uncentered3 = "data-uncentered";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/backdrop/PreviewCardBackdropDataAttributes.mjs
var PreviewCardBackdropDataAttributes_exports = {};
__export(PreviewCardBackdropDataAttributes_exports, {
  closed: () => closed17,
  endingStyle: () => endingStyle14,
  open: () => open20,
  startingStyle: () => startingStyle14
});
var open20 = CommonPopupDataAttributes_exports.open;
var closed17 = CommonPopupDataAttributes_exports.closed;
var startingStyle14 = CommonPopupDataAttributes_exports.startingStyle;
var endingStyle14 = CommonPopupDataAttributes_exports.endingStyle;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/viewport/PreviewCardViewportCssVars.mjs
var PreviewCardViewportCssVars_exports = {};
__export(PreviewCardViewportCssVars_exports, {
  popupHeight: () => popupHeight2,
  popupWidth: () => popupWidth2
});
var popupWidth2 = "--popup-width";
var popupHeight2 = "--popup-height";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/preview-card/viewport/PreviewCardViewportDataAttributes.mjs
var PreviewCardViewportDataAttributes_exports = {};
__export(PreviewCardViewportDataAttributes_exports, {
  activationDirection: () => activationDirection2,
  current: () => current,
  instant: () => instant2,
  previous: () => previous,
  transitioning: () => transitioning
});
var current = "data-current";
var previous = "data-previous";
var activationDirection2 = "data-activation-direction";
var transitioning = "data-transitioning";
var instant2 = "data-instant";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/progress/index.parts.mjs
var index_parts_exports12 = {};
__export(index_parts_exports12, {
  Indicator: () => ProgressIndicator,
  Label: () => ProgressLabel,
  Root: () => ProgressRoot,
  Track: () => ProgressTrack,
  Value: () => ProgressValue
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/progress/root/ProgressRoot.mjs
var React124 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/progress/root/ProgressRootContext.mjs
var React123 = __toESM(require_react(), 1);
var ProgressRootContext = React123.createContext(void 0);
if (true) ProgressRootContext.displayName = "ProgressRootContext";
function useProgressRootContext() {
  const context = React123.useContext(ProgressRootContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: ProgressRootContext is missing. Progress parts must be placed within <Progress.Root>." : formatErrorMessage_default(51));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/progress/root/ProgressRootDataAttributes.mjs
var ProgressRootDataAttributes_exports = {};
__export(ProgressRootDataAttributes_exports, {
  complete: () => complete3,
  indeterminate: () => indeterminate,
  progressing: () => progressing
});
var complete3 = "data-complete";
var indeterminate = "data-indeterminate";
var progressing = "data-progressing";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/progress/root/stateAttributesMapping.mjs
var progressStateAttributesMapping = {
  status(value) {
    if (value === "progressing") {
      return {
        [progressing]: ""
      };
    }
    if (value === "complete") {
      return {
        [complete3]: ""
      };
    }
    if (value === "indeterminate") {
      return {
        [indeterminate]: ""
      };
    }
    return null;
  }
};

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/progress/root/ProgressRoot.mjs
var import_jsx_runtime49 = __toESM(require_jsx_runtime(), 1);
var ProgressRoot = React124.forwardRef(function ProgressRoot2(componentProps, forwardedRef) {
  const {
    format,
    getAriaValueText,
    locale,
    max = 100,
    min = 0,
    value,
    render,
    className,
    children,
    style,
    ...elementProps
  } = componentProps;
  const [labelId, setLabelId] = React124.useState();
  let status = "indeterminate";
  let percentageValue = null;
  let clampedValue = null;
  let formattedValue = "";
  let defaultAriaValueText = "indeterminate progress";
  if (value != null && Number.isFinite(value)) {
    const rawPercentage = valueToPercent(value, min, max);
    percentageValue = clamp(Number.isNaN(rawPercentage) ? 0 : rawPercentage, 0, 100);
    clampedValue = clamp(value, min, max);
    status = clampedValue === max ? "complete" : "progressing";
    formattedValue = format ? formatNumber(clampedValue, locale, format) : formatNumber(percentageValue / 100, locale, {
      style: "percent"
    });
    defaultAriaValueText = formattedValue;
  }
  const state = React124.useMemo(() => ({
    status
  }), [status]);
  const defaultProps = {
    "aria-labelledby": labelId,
    "aria-valuemax": max,
    "aria-valuemin": min,
    "aria-valuenow": clampedValue ?? void 0,
    "aria-valuetext": getAriaValueText ? getAriaValueText(formattedValue, value) : defaultAriaValueText,
    role: "progressbar",
    children: (0, import_jsx_runtime49.jsxs)(React124.Fragment, {
      children: [children, (0, import_jsx_runtime49.jsx)("span", {
        role: "presentation",
        style: visuallyHidden,
        children: "x"
      })]
    })
  };
  const contextValue = React124.useMemo(() => ({
    formattedValue,
    percentageValue,
    setLabelId,
    state,
    value
  }), [formattedValue, percentageValue, setLabelId, state, value]);
  const element = useRenderElement("div", componentProps, {
    state,
    ref: forwardedRef,
    props: [defaultProps, elementProps],
    stateAttributesMapping: progressStateAttributesMapping
  });
  return (0, import_jsx_runtime49.jsx)(ProgressRootContext.Provider, {
    value: contextValue,
    children: element
  });
});
if (true) ProgressRoot.displayName = "ProgressRoot";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/progress/track/ProgressTrack.mjs
var React125 = __toESM(require_react(), 1);
var ProgressTrack = React125.forwardRef(function ProgressTrack2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    state
  } = useProgressRootContext();
  const element = useRenderElement("div", componentProps, {
    state,
    ref: forwardedRef,
    props: elementProps,
    stateAttributesMapping: progressStateAttributesMapping
  });
  return element;
});
if (true) ProgressTrack.displayName = "ProgressTrack";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/progress/indicator/ProgressIndicator.mjs
var React126 = __toESM(require_react(), 1);
var ProgressIndicator = React126.forwardRef(function ProgressIndicator2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    percentageValue,
    state
  } = useProgressRootContext();
  const indicatorStyle = percentageValue == null ? {} : {
    insetInlineStart: 0,
    height: "inherit",
    width: `${percentageValue}%`
  };
  const element = useRenderElement("div", componentProps, {
    state,
    ref: forwardedRef,
    props: [{
      style: indicatorStyle
    }, elementProps],
    stateAttributesMapping: progressStateAttributesMapping
  });
  return element;
});
if (true) ProgressIndicator.displayName = "ProgressIndicator";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/progress/value/ProgressValue.mjs
var React127 = __toESM(require_react(), 1);
var ProgressValue = React127.forwardRef(function ProgressValue2(componentProps, forwardedRef) {
  const {
    className,
    render,
    children,
    style,
    ...elementProps
  } = componentProps;
  const {
    value,
    formattedValue,
    state
  } = useProgressRootContext();
  const indeterminate6 = state.status === "indeterminate";
  const formattedValueArg = indeterminate6 ? "indeterminate" : formattedValue;
  const formattedValueDisplay = indeterminate6 ? null : formattedValue;
  const element = useRenderElement("span", componentProps, {
    state,
    ref: forwardedRef,
    props: [{
      "aria-hidden": true,
      children: typeof children === "function" ? children(formattedValueArg, value) : formattedValueDisplay
    }, elementProps],
    stateAttributesMapping: progressStateAttributesMapping
  });
  return element;
});
if (true) ProgressValue.displayName = "ProgressValue";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/progress/label/ProgressLabel.mjs
var React128 = __toESM(require_react(), 1);
var ProgressLabel = React128.forwardRef(function ProgressLabel2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    id: idProp,
    ...elementProps
  } = componentProps;
  const {
    setLabelId,
    state
  } = useProgressRootContext();
  const id = useRegisteredLabelId(idProp, setLabelId);
  const element = useRenderElement("span", componentProps, {
    state,
    ref: forwardedRef,
    props: [{
      id,
      role: "presentation"
    }, elementProps],
    stateAttributesMapping: progressStateAttributesMapping
  });
  return element;
});
if (true) ProgressLabel.displayName = "ProgressLabel";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/progress/track/ProgressTrackDataAttributes.mjs
var ProgressTrackDataAttributes_exports = {};
__export(ProgressTrackDataAttributes_exports, {
  complete: () => complete4,
  indeterminate: () => indeterminate2,
  progressing: () => progressing2
});
var complete4 = "data-complete";
var indeterminate2 = "data-indeterminate";
var progressing2 = "data-progressing";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/progress/indicator/ProgressIndicatorDataAttributes.mjs
var ProgressIndicatorDataAttributes_exports = {};
__export(ProgressIndicatorDataAttributes_exports, {
  complete: () => complete5,
  indeterminate: () => indeterminate3,
  progressing: () => progressing3
});
var complete5 = "data-complete";
var indeterminate3 = "data-indeterminate";
var progressing3 = "data-progressing";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/progress/value/ProgressValueDataAttributes.mjs
var ProgressValueDataAttributes_exports = {};
__export(ProgressValueDataAttributes_exports, {
  complete: () => complete6,
  indeterminate: () => indeterminate4,
  progressing: () => progressing4
});
var complete6 = "data-complete";
var indeterminate4 = "data-indeterminate";
var progressing4 = "data-progressing";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/progress/label/ProgressLabelDataAttributes.mjs
var ProgressLabelDataAttributes_exports = {};
__export(ProgressLabelDataAttributes_exports, {
  complete: () => complete7,
  indeterminate: () => indeterminate5,
  progressing: () => progressing5
});
var complete7 = "data-complete";
var indeterminate5 = "data-indeterminate";
var progressing5 = "data-progressing";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/index.parts.mjs
var index_parts_exports13 = {};
__export(index_parts_exports13, {
  Content: () => ScrollAreaContent,
  Corner: () => ScrollAreaCorner,
  Root: () => ScrollAreaRoot,
  Scrollbar: () => ScrollAreaScrollbar,
  Thumb: () => ScrollAreaThumb,
  Viewport: () => ScrollAreaViewport
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/root/ScrollAreaRoot.mjs
var React130 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/root/ScrollAreaRootContext.mjs
var React129 = __toESM(require_react(), 1);
var ScrollAreaRootContext = React129.createContext(void 0);
if (true) ScrollAreaRootContext.displayName = "ScrollAreaRootContext";
function useScrollAreaRootContext() {
  const context = React129.useContext(ScrollAreaRootContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: ScrollAreaRootContext is missing. ScrollArea parts must be placed within <ScrollArea.Root>." : formatErrorMessage_default(53));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/constants.mjs
var SCROLL_TIMEOUT = 500;
var MIN_THUMB_SIZE = 16;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/utils/getOffset.mjs
function getOffset(element, prop, axis) {
  if (!element) {
    return 0;
  }
  const styles = getComputedStyle(element);
  const key = `${prop}${axis === "x" ? "Inline" : "Block"}`;
  const start = parseFloat(styles[`${key}Start`]);
  if (axis === "x" && prop === "margin") {
    return start * 2;
  }
  return start + parseFloat(styles[`${key}End`]);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/root/ScrollAreaRootDataAttributes.mjs
var ScrollAreaRootDataAttributes_exports = {};
__export(ScrollAreaRootDataAttributes_exports, {
  hasOverflowX: () => hasOverflowX,
  hasOverflowY: () => hasOverflowY,
  overflowXEnd: () => overflowXEnd,
  overflowXStart: () => overflowXStart,
  overflowYEnd: () => overflowYEnd,
  overflowYStart: () => overflowYStart,
  scrolling: () => scrolling
});
var scrolling = "data-scrolling";
var hasOverflowX = "data-has-overflow-x";
var hasOverflowY = "data-has-overflow-y";
var overflowXStart = "data-overflow-x-start";
var overflowXEnd = "data-overflow-x-end";
var overflowYStart = "data-overflow-y-start";
var overflowYEnd = "data-overflow-y-end";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/root/stateAttributes.mjs
var attr = (name) => (value) => value ? {
  [name]: ""
} : null;
var scrollAreaStateAttributesMapping = {
  hasOverflowX: attr(hasOverflowX),
  hasOverflowY: attr(hasOverflowY),
  overflowXStart: attr(overflowXStart),
  overflowXEnd: attr(overflowXEnd),
  overflowYStart: attr(overflowYStart),
  overflowYEnd: attr(overflowYEnd),
  cornerHidden: () => null
};

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/root/ScrollAreaRootCssVars.mjs
var ScrollAreaRootCssVars_exports = {};
__export(ScrollAreaRootCssVars_exports, {
  scrollAreaCornerHeight: () => scrollAreaCornerHeight,
  scrollAreaCornerWidth: () => scrollAreaCornerWidth
});
var scrollAreaCornerHeight = "--scroll-area-corner-height";
var scrollAreaCornerWidth = "--scroll-area-corner-width";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbarDataAttributes.mjs
var ScrollAreaScrollbarDataAttributes_exports = {};
__export(ScrollAreaScrollbarDataAttributes_exports, {
  hasOverflowX: () => hasOverflowX2,
  hasOverflowY: () => hasOverflowY2,
  hovering: () => hovering,
  orientation: () => orientation4,
  overflowXEnd: () => overflowXEnd2,
  overflowXStart: () => overflowXStart2,
  overflowYEnd: () => overflowYEnd2,
  overflowYStart: () => overflowYStart2,
  scrolling: () => scrolling2
});
var orientation4 = "data-orientation";
var hovering = "data-hovering";
var scrolling2 = "data-scrolling";
var hasOverflowX2 = "data-has-overflow-x";
var hasOverflowY2 = "data-has-overflow-y";
var overflowXStart2 = "data-overflow-x-start";
var overflowXEnd2 = "data-overflow-x-end";
var overflowYStart2 = "data-overflow-y-start";
var overflowYEnd2 = "data-overflow-y-end";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/root/ScrollAreaRoot.mjs
var import_jsx_runtime50 = __toESM(require_jsx_runtime(), 1);
var DEFAULT_COORDS = {
  x: 0,
  y: 0
};
var DEFAULT_SIZE2 = {
  width: 0,
  height: 0
};
var DEFAULT_OVERFLOW_EDGES = {
  xStart: false,
  xEnd: false,
  yStart: false,
  yEnd: false
};
var DEFAULT_HIDDEN_STATE = {
  x: true,
  y: true,
  corner: true
};
var ScrollAreaRoot = React130.forwardRef(function ScrollAreaRoot2(componentProps, forwardedRef) {
  const {
    render,
    className,
    overflowEdgeThreshold: overflowEdgeThresholdProp,
    style,
    ...elementProps
  } = componentProps;
  const {
    xStart,
    xEnd,
    yStart,
    yEnd
  } = normalizeOverflowEdgeThreshold(overflowEdgeThresholdProp);
  const rootId = useBaseUiId();
  const scrollYTimeout = useTimeout();
  const scrollXTimeout = useTimeout();
  const {
    nonce,
    disableStyleElements
  } = useCSPContext();
  const [hovering2, setHovering] = React130.useState(false);
  const [scrollingX, setScrollingX] = React130.useState(false);
  const [scrollingY, setScrollingY] = React130.useState(false);
  const [touchModality, setTouchModality] = React130.useState(false);
  const [hasMeasuredScrollbar, setHasMeasuredScrollbar] = React130.useState(false);
  const [cornerSize, setCornerSize] = React130.useState(DEFAULT_SIZE2);
  const [thumbSize, setThumbSize] = React130.useState(DEFAULT_SIZE2);
  const [overflowEdges, setOverflowEdges] = React130.useState(DEFAULT_OVERFLOW_EDGES);
  const [hiddenState, setHiddenState] = React130.useState(DEFAULT_HIDDEN_STATE);
  const rootRef = React130.useRef(null);
  const viewportRef = React130.useRef(null);
  const scrollbarYRef = React130.useRef(null);
  const scrollbarXRef = React130.useRef(null);
  const thumbYRef = React130.useRef(null);
  const thumbXRef = React130.useRef(null);
  const cornerRef = React130.useRef(null);
  const activePointerIdRef = React130.useRef(null);
  const startYRef = React130.useRef(0);
  const startXRef = React130.useRef(0);
  const startScrollTopRef = React130.useRef(0);
  const startScrollLeftRef = React130.useRef(0);
  const currentOrientationRef = React130.useRef("vertical");
  const scrollPositionRef = React130.useRef(DEFAULT_COORDS);
  const savedSnapTypeRef = React130.useRef(null);
  function startScrolling(vertical) {
    const setScrolling = vertical ? setScrollingY : setScrollingX;
    const timeout = vertical ? scrollYTimeout : scrollXTimeout;
    setScrolling(true);
    timeout.start(SCROLL_TIMEOUT, () => {
      setScrolling(false);
    });
  }
  const handleScroll = useStableCallback((scrollPosition) => {
    const offsetX = scrollPosition.x - scrollPositionRef.current.x;
    const offsetY = scrollPosition.y - scrollPositionRef.current.y;
    scrollPositionRef.current = scrollPosition;
    if (offsetY !== 0) {
      startScrolling(true);
    }
    if (offsetX !== 0) {
      startScrolling(false);
    }
  });
  const disableViewportSnap = useStableCallback(() => {
    const viewportEl = viewportRef.current;
    if (viewportEl && savedSnapTypeRef.current === null) {
      savedSnapTypeRef.current = viewportEl.style.scrollSnapType;
      viewportEl.style.scrollSnapType = "none";
    }
  });
  const handlePointerDown = useStableCallback((event) => {
    if (event.button !== 0) {
      return;
    }
    if (activePointerIdRef.current !== null) {
      const activeThumb = currentOrientationRef.current === "vertical" ? thumbYRef.current : thumbXRef.current;
      if (activeThumb == null ? void 0 : activeThumb.hasPointerCapture(activePointerIdRef.current)) {
        return;
      }
    }
    activePointerIdRef.current = event.pointerId;
    startYRef.current = event.clientY;
    startXRef.current = event.clientX;
    currentOrientationRef.current = event.currentTarget.getAttribute(orientation4);
    const viewportEl = viewportRef.current;
    if (viewportEl) {
      startScrollTopRef.current = viewportEl.scrollTop;
      startScrollLeftRef.current = viewportEl.scrollLeft;
      disableViewportSnap();
    }
    const thumb = currentOrientationRef.current === "vertical" ? thumbYRef.current : thumbXRef.current;
    thumb == null ? void 0 : thumb.setPointerCapture(event.pointerId);
  });
  const handlePointerUp = useStableCallback((event) => {
    if (event.pointerId !== activePointerIdRef.current) {
      return;
    }
    activePointerIdRef.current = null;
    (currentOrientationRef.current === "vertical" ? setScrollingY : setScrollingX)(false);
    if (savedSnapTypeRef.current !== null) {
      if (viewportRef.current) {
        viewportRef.current.style.scrollSnapType = savedSnapTypeRef.current;
      }
      savedSnapTypeRef.current = null;
    }
    const thumb = currentOrientationRef.current === "vertical" ? thumbYRef.current : thumbXRef.current;
    if (thumb == null ? void 0 : thumb.hasPointerCapture(event.pointerId)) {
      thumb.releasePointerCapture(event.pointerId);
    }
  });
  const handlePointerMove = useStableCallback((event) => {
    if (event.pointerId !== activePointerIdRef.current) {
      return;
    }
    if (event.buttons % 2 === 0) {
      handlePointerUp(event);
      return;
    }
    const viewportEl = viewportRef.current;
    if (!viewportEl) {
      return;
    }
    const vertical = currentOrientationRef.current === "vertical";
    const thumbEl = vertical ? thumbYRef.current : thumbXRef.current;
    const scrollbarEl = vertical ? scrollbarYRef.current : scrollbarXRef.current;
    if (!thumbEl || !scrollbarEl) {
      return;
    }
    const axis = vertical ? "y" : "x";
    const scrollbarOffset = getOffset(scrollbarEl, "padding", axis);
    const thumbOffset = getOffset(thumbEl, "margin", axis);
    const thumbSizePx = vertical ? thumbEl.offsetHeight : thumbEl.offsetWidth;
    const trackSize = vertical ? scrollbarEl.offsetHeight : scrollbarEl.offsetWidth;
    const maxThumbOffset = trackSize - thumbSizePx - scrollbarOffset - thumbOffset;
    const delta = vertical ? event.clientY - startYRef.current : event.clientX - startXRef.current;
    const scrollRatio = maxThumbOffset <= 0 ? 0 : delta / maxThumbOffset;
    const scrollableSize = vertical ? viewportEl.scrollHeight : viewportEl.scrollWidth;
    const viewportSize = vertical ? viewportEl.clientHeight : viewportEl.clientWidth;
    const startScroll = vertical ? startScrollTopRef.current : startScrollLeftRef.current;
    const nextScroll = startScroll + scrollRatio * (scrollableSize - viewportSize);
    if (vertical) {
      viewportEl.scrollTop = nextScroll;
    } else {
      viewportEl.scrollLeft = nextScroll;
    }
    event.preventDefault();
    startScrolling(vertical);
  });
  function handleTouchModalityChange(event) {
    setTouchModality(event.pointerType === "touch");
  }
  function handlePointerEnterOrMove(event) {
    handleTouchModalityChange(event);
    if (event.pointerType !== "touch") {
      const isTargetRootChild = contains(rootRef.current, event.target);
      setHovering(isTargetRootChild);
    }
  }
  const state = React130.useMemo(() => ({
    scrolling: scrollingX || scrollingY,
    hasOverflowX: !hiddenState.x,
    hasOverflowY: !hiddenState.y,
    overflowXStart: overflowEdges.xStart,
    overflowXEnd: overflowEdges.xEnd,
    overflowYStart: overflowEdges.yStart,
    overflowYEnd: overflowEdges.yEnd,
    cornerHidden: hiddenState.corner
  }), [scrollingX, scrollingY, hiddenState.x, hiddenState.y, hiddenState.corner, overflowEdges]);
  const props = {
    role: "presentation",
    onPointerEnter: handlePointerEnterOrMove,
    onPointerMove: handlePointerEnterOrMove,
    onPointerDown: handleTouchModalityChange,
    onPointerLeave() {
      setHovering(false);
    },
    style: {
      position: "relative",
      [scrollAreaCornerHeight]: `${cornerSize.height}px`,
      [scrollAreaCornerWidth]: `${cornerSize.width}px`
    }
  };
  const element = useRenderElement("div", componentProps, {
    state,
    ref: [forwardedRef, rootRef],
    props: [props, elementProps],
    stateAttributesMapping: scrollAreaStateAttributesMapping
  });
  const contextValue = React130.useMemo(() => ({
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleScroll,
    disableViewportSnap,
    cornerSize,
    setCornerSize,
    thumbSize,
    setThumbSize,
    hasMeasuredScrollbar,
    setHasMeasuredScrollbar,
    touchModality,
    cornerRef,
    scrollingX,
    scrollingY,
    hovering: hovering2,
    setHovering,
    viewportRef,
    scrollbarYRef,
    scrollbarXRef,
    thumbYRef,
    thumbXRef,
    rootId,
    hiddenState,
    setHiddenState,
    overflowEdges,
    setOverflowEdges,
    viewportState: state,
    overflowEdgeThreshold: {
      xStart,
      xEnd,
      yStart,
      yEnd
    }
  }), [handlePointerDown, handlePointerMove, handlePointerUp, handleScroll, disableViewportSnap, cornerSize, thumbSize, hasMeasuredScrollbar, touchModality, scrollingX, scrollingY, hovering2, rootId, hiddenState, overflowEdges, state, xStart, xEnd, yStart, yEnd]);
  return (0, import_jsx_runtime50.jsxs)(ScrollAreaRootContext.Provider, {
    value: contextValue,
    children: [!disableStyleElements && styleDisableScrollbar.getElement(nonce), element]
  });
});
if (true) ScrollAreaRoot.displayName = "ScrollAreaRoot";
function normalizeOverflowEdgeThreshold(threshold) {
  const thresholds = typeof threshold === "number" ? {
    xStart: threshold,
    xEnd: threshold,
    yStart: threshold,
    yEnd: threshold
  } : threshold;
  return {
    xStart: Math.max(0, (thresholds == null ? void 0 : thresholds.xStart) || 0),
    xEnd: Math.max(0, (thresholds == null ? void 0 : thresholds.xEnd) || 0),
    yStart: Math.max(0, (thresholds == null ? void 0 : thresholds.yStart) || 0),
    yEnd: Math.max(0, (thresholds == null ? void 0 : thresholds.yEnd) || 0)
  };
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/viewport/ScrollAreaViewport.mjs
var React132 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/viewport/ScrollAreaViewportContext.mjs
var React131 = __toESM(require_react(), 1);
var ScrollAreaViewportContext = React131.createContext(void 0);
if (true) ScrollAreaViewportContext.displayName = "ScrollAreaViewportContext";
function useScrollAreaViewportContext() {
  const context = React131.useContext(ScrollAreaViewportContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: ScrollAreaViewportContext missing. ScrollAreaViewport parts must be placed within <ScrollArea.Viewport>." : formatErrorMessage_default(55));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/viewport/ScrollAreaViewportCssVars.mjs
var ScrollAreaViewportCssVars_exports = {};
__export(ScrollAreaViewportCssVars_exports, {
  scrollAreaOverflowXEnd: () => scrollAreaOverflowXEnd,
  scrollAreaOverflowXStart: () => scrollAreaOverflowXStart,
  scrollAreaOverflowYEnd: () => scrollAreaOverflowYEnd,
  scrollAreaOverflowYStart: () => scrollAreaOverflowYStart
});
var scrollAreaOverflowXStart = "--scroll-area-overflow-x-start";
var scrollAreaOverflowXEnd = "--scroll-area-overflow-x-end";
var scrollAreaOverflowYStart = "--scroll-area-overflow-y-start";
var scrollAreaOverflowYEnd = "--scroll-area-overflow-y-end";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbarCssVars.mjs
var ScrollAreaScrollbarCssVars_exports = {};
__export(ScrollAreaScrollbarCssVars_exports, {
  scrollAreaThumbHeight: () => scrollAreaThumbHeight,
  scrollAreaThumbWidth: () => scrollAreaThumbWidth
});
var scrollAreaThumbHeight = "--scroll-area-thumb-height";
var scrollAreaThumbWidth = "--scroll-area-thumb-width";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/viewport/ScrollAreaViewport.mjs
var import_jsx_runtime51 = __toESM(require_jsx_runtime(), 1);
var OVERFLOW_EDGE_VARS = [scrollAreaOverflowXStart, scrollAreaOverflowXEnd, scrollAreaOverflowYStart, scrollAreaOverflowYEnd];
var scrollAreaOverflowVarsRegistered = false;
function removeCSSVariableInheritance2() {
  if (scrollAreaOverflowVarsRegistered || // When `inherits: false`, specifying `inherit` on child elements doesn't work
  // in Safari. To let CSS features work correctly, this optimization must be skipped.
  parts_exports.engine.webkit) {
    return;
  }
  if (typeof CSS !== "undefined" && "registerProperty" in CSS) {
    OVERFLOW_EDGE_VARS.forEach((name) => {
      try {
        CSS.registerProperty({
          name,
          syntax: "<length>",
          inherits: false,
          initialValue: "0px"
        });
      } catch {
      }
    });
  }
  scrollAreaOverflowVarsRegistered = true;
}
var ScrollAreaViewport = React132.forwardRef(function ScrollAreaViewport2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    viewportRef,
    scrollbarYRef,
    scrollbarXRef,
    thumbYRef,
    thumbXRef,
    cornerRef,
    cornerSize,
    setCornerSize,
    setThumbSize,
    rootId,
    setHiddenState,
    hiddenState,
    setHasMeasuredScrollbar,
    handleScroll,
    touchModality,
    setHovering,
    setOverflowEdges,
    overflowEdgeThreshold,
    viewportState
  } = useScrollAreaRootContext();
  const direction = useDirection();
  const programmaticScrollRef = React132.useRef(true);
  const lastMeasuredViewportMetricsRef = React132.useRef([NaN, NaN, NaN, NaN]);
  const scrollEndTimeout = useTimeout();
  const waitForAnimationsTimeout = useTimeout();
  const computeThumbPosition = useStableCallback(() => {
    const viewportEl = viewportRef.current;
    const scrollbarYEl = scrollbarYRef.current;
    const scrollbarXEl = scrollbarXRef.current;
    const thumbYEl = thumbYRef.current;
    const thumbXEl = thumbXRef.current;
    const cornerEl = cornerRef.current;
    if (!viewportEl) {
      return;
    }
    const scrollableContentHeight = viewportEl.scrollHeight;
    const scrollableContentWidth = viewportEl.scrollWidth;
    const viewportHeight = viewportEl.clientHeight;
    const viewportWidth = viewportEl.clientWidth;
    const scrollTop = viewportEl.scrollTop;
    const scrollLeft = viewportEl.scrollLeft;
    const lastMeasuredViewportMetrics = lastMeasuredViewportMetricsRef.current;
    const isFirstMeasurement = Number.isNaN(lastMeasuredViewportMetrics[0]);
    lastMeasuredViewportMetrics[0] = viewportHeight;
    lastMeasuredViewportMetrics[1] = scrollableContentHeight;
    lastMeasuredViewportMetrics[2] = viewportWidth;
    lastMeasuredViewportMetrics[3] = scrollableContentWidth;
    if (isFirstMeasurement) {
      setHasMeasuredScrollbar(true);
    }
    if (scrollableContentHeight === 0 || scrollableContentWidth === 0) {
      return;
    }
    const nextHiddenState = getHiddenState(viewportEl);
    const scrollbarYHidden = nextHiddenState.y;
    const scrollbarXHidden = nextHiddenState.x;
    const ratioX = viewportWidth / scrollableContentWidth;
    const ratioY = viewportHeight / scrollableContentHeight;
    const maxScrollLeft = Math.max(0, scrollableContentWidth - viewportWidth);
    const maxScrollTop = Math.max(0, scrollableContentHeight - viewportHeight);
    let scrollLeftFromStart = 0;
    let scrollLeftFromEnd = 0;
    if (!scrollbarXHidden) {
      scrollLeftFromStart = normalizeScrollOffset(direction === "rtl" ? -scrollLeft : scrollLeft, maxScrollLeft);
      scrollLeftFromEnd = maxScrollLeft - scrollLeftFromStart;
    }
    const scrollTopFromStart = scrollbarYHidden ? 0 : normalizeScrollOffset(scrollTop, maxScrollTop);
    const scrollTopFromEnd = scrollbarYHidden ? 0 : maxScrollTop - scrollTopFromStart;
    const nextWidth = scrollbarXHidden ? 0 : viewportWidth;
    const nextHeight = scrollbarYHidden ? 0 : viewportHeight;
    let nextCornerWidth = 0;
    let nextCornerHeight = 0;
    if (!scrollbarXHidden && !scrollbarYHidden) {
      nextCornerWidth = (scrollbarYEl == null ? void 0 : scrollbarYEl.offsetWidth) || 0;
      nextCornerHeight = (scrollbarXEl == null ? void 0 : scrollbarXEl.offsetHeight) || 0;
    }
    const cornerNotYetSized = cornerSize.width === 0 && cornerSize.height === 0;
    const cornerWidthOffset = cornerNotYetSized ? nextCornerWidth : 0;
    const cornerHeightOffset = cornerNotYetSized ? nextCornerHeight : 0;
    const scrollbarXOffset = getOffset(scrollbarXEl, "padding", "x");
    const scrollbarYOffset = getOffset(scrollbarYEl, "padding", "y");
    const thumbXOffset = getOffset(thumbXEl, "margin", "x");
    const thumbYOffset = getOffset(thumbYEl, "margin", "y");
    const idealNextWidth = nextWidth - scrollbarXOffset - thumbXOffset;
    const idealNextHeight = nextHeight - scrollbarYOffset - thumbYOffset;
    const maxNextWidth = scrollbarXEl ? Math.min(scrollbarXEl.offsetWidth - cornerWidthOffset, idealNextWidth) : idealNextWidth;
    const maxNextHeight = scrollbarYEl ? Math.min(scrollbarYEl.offsetHeight - cornerHeightOffset, idealNextHeight) : idealNextHeight;
    const clampedNextWidth = Math.max(MIN_THUMB_SIZE, maxNextWidth * ratioX);
    const clampedNextHeight = Math.max(MIN_THUMB_SIZE, maxNextHeight * ratioY);
    setThumbSize((prevSize) => pickState(prevSize, {
      width: clampedNextWidth,
      height: clampedNextHeight
    }));
    if (scrollbarYEl && thumbYEl) {
      const maxThumbOffsetY = scrollbarYEl.offsetHeight - clampedNextHeight - scrollbarYOffset - thumbYOffset;
      const thumbOffsetY = applyOverscrollThumb(thumbYEl, scrollAreaThumbHeight, scrollTop, maxScrollTop, scrollableContentHeight, clampedNextHeight, maxThumbOffsetY);
      thumbYEl.style.transform = `translate3d(0,${thumbOffsetY}px,0)`;
    }
    if (scrollbarXEl && thumbXEl) {
      const maxThumbOffsetX = scrollbarXEl.offsetWidth - clampedNextWidth - scrollbarXOffset - thumbXOffset;
      const scrollFromStart = direction === "rtl" ? -scrollLeft : scrollLeft;
      const offsetX = applyOverscrollThumb(thumbXEl, scrollAreaThumbWidth, scrollFromStart, maxScrollLeft, scrollableContentWidth, clampedNextWidth, maxThumbOffsetX);
      thumbXEl.style.transform = `translate3d(${direction === "rtl" ? -offsetX : offsetX}px,0,0)`;
    }
    const overflowMetricsPx = [scrollLeftFromStart, scrollLeftFromEnd, scrollTopFromStart, scrollTopFromEnd];
    OVERFLOW_EDGE_VARS.forEach((cssVar, index6) => {
      viewportEl.style.setProperty(cssVar, `${overflowMetricsPx[index6]}px`);
    });
    if (cornerEl) {
      setCornerSize((prevSize) => pickState(prevSize, {
        width: nextCornerWidth,
        height: nextCornerHeight
      }));
    }
    setHiddenState((prevState) => pickState(prevState, nextHiddenState));
    const nextOverflowEdges = {
      xStart: !scrollbarXHidden && scrollLeftFromStart > overflowEdgeThreshold.xStart,
      xEnd: !scrollbarXHidden && scrollLeftFromEnd > overflowEdgeThreshold.xEnd,
      yStart: !scrollbarYHidden && scrollTopFromStart > overflowEdgeThreshold.yStart,
      yEnd: !scrollbarYHidden && scrollTopFromEnd > overflowEdgeThreshold.yEnd
    };
    setOverflowEdges((prev) => pickState(prev, nextOverflowEdges));
  });
  useIsoLayoutEffect(() => {
    removeCSSVariableInheritance2();
  }, []);
  useIsoLayoutEffect(() => {
    queueMicrotask(computeThumbPosition);
  }, [computeThumbPosition, hiddenState, direction, overflowEdgeThreshold.xStart, overflowEdgeThreshold.xEnd, overflowEdgeThreshold.yStart, overflowEdgeThreshold.yEnd]);
  useIsoLayoutEffect(() => {
    var _a;
    if ((_a = viewportRef.current) == null ? void 0 : _a.matches(":hover")) {
      setHovering(true);
    }
  }, [viewportRef, setHovering]);
  useIsoLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (typeof ResizeObserver === "undefined" || !viewport) {
      return void 0;
    }
    let hasInitialized = false;
    const resizeObserver = new ResizeObserver(() => {
      if (!hasInitialized) {
        hasInitialized = true;
        const lastMeasuredViewportMetrics = lastMeasuredViewportMetricsRef.current;
        if (lastMeasuredViewportMetrics[0] === viewport.clientHeight && lastMeasuredViewportMetrics[1] === viewport.scrollHeight && lastMeasuredViewportMetrics[2] === viewport.clientWidth && lastMeasuredViewportMetrics[3] === viewport.scrollWidth) {
          return;
        }
      }
      computeThumbPosition();
    });
    resizeObserver.observe(viewport);
    waitForAnimationsTimeout.start(0, () => {
      const animations = getFiniteAnimations(viewport, {
        subtree: true
      });
      if (animations.length === 0) {
        return;
      }
      Promise.allSettled(animations.map((animation) => animation.finished.then(NOOP))).then(computeThumbPosition).catch(() => {
      });
    });
    return () => {
      resizeObserver.disconnect();
      waitForAnimationsTimeout.clear();
    };
  }, [computeThumbPosition, viewportRef, waitForAnimationsTimeout]);
  function handleUserInteraction() {
    programmaticScrollRef.current = false;
  }
  const props = {
    ...rootId && {
      "data-id": `${rootId}-viewport`
    },
    // https://accessibilityinsights.io/info-examples/web/scrollable-region-focusable/
    // Keep non-scrollable viewports out of tab order.
    tabIndex: hiddenState.x && hiddenState.y ? -1 : 0,
    className: styleDisableScrollbar.className,
    style: {
      overflow: "scroll"
    },
    onScroll() {
      if (!viewportRef.current) {
        return;
      }
      computeThumbPosition();
      if (touchModality || !programmaticScrollRef.current) {
        handleScroll({
          x: viewportRef.current.scrollLeft,
          y: viewportRef.current.scrollTop
        });
      }
      scrollEndTimeout.start(100, () => {
        programmaticScrollRef.current = true;
      });
    },
    onWheel: handleUserInteraction,
    onPointerMove: handleUserInteraction,
    onPointerEnter: handleUserInteraction,
    onKeyDown: handleUserInteraction
  };
  const element = useRenderElement("div", componentProps, {
    ref: [forwardedRef, viewportRef],
    state: viewportState,
    props: [props, elementProps],
    stateAttributesMapping: scrollAreaStateAttributesMapping
  });
  const contextValue = React132.useMemo(() => ({
    computeThumbPosition
  }), [computeThumbPosition]);
  return (0, import_jsx_runtime51.jsx)(ScrollAreaViewportContext.Provider, {
    value: contextValue,
    children: element
  });
});
if (true) ScrollAreaViewport.displayName = "ScrollAreaViewport";
function getHiddenState(viewport) {
  const y = viewport.clientHeight >= viewport.scrollHeight;
  const x = viewport.clientWidth >= viewport.scrollWidth;
  return {
    y,
    x,
    corner: y || x
  };
}
function pickState(prev, next) {
  for (const key in next) {
    if (prev[key] !== next[key]) {
      return next;
    }
  }
  return prev;
}
function applyOverscrollThumb(thumbEl, sizeVar, scrollFromStart, maxScroll, content, size, maxThumbOffset) {
  const clamped = clamp(scrollFromStart, 0, maxScroll);
  const overscroll = scrollFromStart - clamped;
  const nextSize = Math.max(MIN_THUMB_SIZE, size * content / (content + Math.abs(overscroll)));
  thumbEl.style.setProperty(sizeVar, overscroll ? `${nextSize}px` : "");
  const offset = maxScroll ? clamped / maxScroll * maxThumbOffset : 0;
  return offset + (overscroll > 0 ? size - nextSize : 0);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbar.mjs
var React134 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbarContext.mjs
var React133 = __toESM(require_react(), 1);
var ScrollAreaScrollbarContext = React133.createContext(void 0);
if (true) ScrollAreaScrollbarContext.displayName = "ScrollAreaScrollbarContext";
function useScrollAreaScrollbarContext() {
  const context = React133.useContext(ScrollAreaScrollbarContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: ScrollAreaScrollbarContext is missing. ScrollAreaScrollbar parts must be placed within <ScrollArea.Scrollbar>." : formatErrorMessage_default(54));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/scrollbar/ScrollAreaScrollbar.mjs
var import_jsx_runtime52 = __toESM(require_jsx_runtime(), 1);
var ScrollAreaScrollbar = React134.forwardRef(function ScrollAreaScrollbar2(componentProps, forwardedRef) {
  const {
    render,
    className,
    orientation: orientation19 = "vertical",
    keepMounted = false,
    style,
    ...elementProps
  } = componentProps;
  const {
    hovering: hovering2,
    scrollingX,
    scrollingY,
    hiddenState,
    scrollbarYRef,
    scrollbarXRef,
    viewportRef,
    thumbYRef,
    thumbXRef,
    handlePointerDown,
    handlePointerUp,
    handleScroll,
    disableViewportSnap,
    rootId,
    thumbSize,
    hasMeasuredScrollbar,
    viewportState
  } = useScrollAreaRootContext();
  const vertical = orientation19 === "vertical";
  const state = {
    ...viewportState,
    hovering: hovering2,
    scrolling: vertical ? scrollingY : scrollingX,
    orientation: orientation19
  };
  const direction = useDirection();
  const hideTrackUntilMeasured = !hasMeasuredScrollbar && !keepMounted;
  const isHidden = vertical ? hiddenState.y : hiddenState.x;
  const shouldRender = keepMounted || !isHidden;
  React134.useEffect(() => {
    if (!shouldRender) {
      return void 0;
    }
    const viewportEl = viewportRef.current;
    const scrollbarEl = vertical ? scrollbarYRef.current : scrollbarXRef.current;
    if (!scrollbarEl) {
      return void 0;
    }
    function handleWheel(event) {
      if (!viewportEl || event.ctrlKey) {
        return;
      }
      const horizontal = !vertical;
      const scrollProperty = horizontal ? "scrollLeft" : "scrollTop";
      const delta = horizontal ? event.deltaX : event.deltaY;
      if (delta === 0) {
        return;
      }
      const maxScroll = horizontal ? viewportEl.scrollWidth - viewportEl.clientWidth : viewportEl.scrollHeight - viewportEl.clientHeight;
      const minScroll = horizontal && direction === "rtl" ? -maxScroll : 0;
      const maxScrollValue = horizontal && direction === "rtl" ? 0 : maxScroll;
      const scrollValue = viewportEl[scrollProperty];
      if (scrollValue <= minScroll && delta < 0 || scrollValue >= maxScrollValue && delta > 0) {
        return;
      }
      event.preventDefault();
      viewportEl[scrollProperty] = Math.min(maxScrollValue, Math.max(minScroll, scrollValue + delta));
      handleScroll({
        x: viewportEl.scrollLeft,
        y: viewportEl.scrollTop
      });
    }
    return addEventListener(scrollbarEl, "wheel", handleWheel, {
      passive: false
    });
  }, [direction, handleScroll, vertical, scrollbarXRef, scrollbarYRef, shouldRender, viewportRef]);
  const props = {
    ...rootId && {
      "data-id": `${rootId}-scrollbar`
    },
    "aria-hidden": true,
    onPointerDown(event) {
      if (event.button !== 0) {
        return;
      }
      const target = getTarget(event.nativeEvent);
      const thumbEl = vertical ? thumbYRef.current : thumbXRef.current;
      if (thumbEl && contains(thumbEl, target)) {
        return;
      }
      const viewportEl = viewportRef.current;
      if (!viewportEl) {
        return;
      }
      const scrollbarEl = vertical ? scrollbarYRef.current : scrollbarXRef.current;
      if (!thumbEl || !scrollbarEl) {
        return;
      }
      const axis = vertical ? "y" : "x";
      const thumbOffset = getOffset(thumbEl, "margin", axis);
      const scrollbarOffset = getOffset(scrollbarEl, "padding", axis);
      const thumbSizePx = vertical ? thumbEl.offsetHeight : thumbEl.offsetWidth;
      const trackRect = scrollbarEl.getBoundingClientRect();
      const clickPosition = vertical ? event.clientY - trackRect.top - thumbSizePx / 2 - scrollbarOffset + thumbOffset / 2 : event.clientX - trackRect.left - thumbSizePx / 2 - scrollbarOffset + thumbOffset / 2;
      const scrollableSize = vertical ? viewportEl.scrollHeight : viewportEl.scrollWidth;
      const viewportSize = vertical ? viewportEl.clientHeight : viewportEl.clientWidth;
      const trackSize = vertical ? scrollbarEl.offsetHeight : scrollbarEl.offsetWidth;
      const maxThumbOffset = trackSize - thumbSizePx - scrollbarOffset - thumbOffset;
      if (maxThumbOffset <= 0) {
        return;
      }
      const scrollRatio = clickPosition / maxThumbOffset;
      const maxScrollDistance = scrollableSize - viewportSize;
      disableViewportSnap();
      if (vertical) {
        viewportEl.scrollTop = scrollRatio * maxScrollDistance;
      } else if (direction === "rtl") {
        viewportEl.scrollLeft = -(1 - scrollRatio) * maxScrollDistance;
      } else {
        viewportEl.scrollLeft = scrollRatio * maxScrollDistance;
      }
      handleScroll({
        x: viewportEl.scrollLeft,
        y: viewportEl.scrollTop
      });
      handlePointerDown(event);
    },
    // Native scrollbars don't move focus when pressed, whichever button is used.
    // Handled here rather than on the thumb so the bubbled press covers both.
    onMouseDown(event) {
      event.preventDefault();
    },
    onPointerUp: handlePointerUp,
    // Mirror `onPointerUp` so a browser-cancelled gesture on the track (no thumb
    // child captures the pointer) still clears the drag state.
    onPointerCancel: handlePointerUp,
    style: {
      position: "absolute",
      touchAction: "none",
      WebkitUserSelect: "none",
      userSelect: "none",
      visibility: hideTrackUntilMeasured ? "hidden" : void 0,
      ...vertical ? {
        top: 0,
        bottom: `var(${scrollAreaCornerHeight})`,
        insetInlineEnd: 0,
        [scrollAreaThumbHeight]: `${thumbSize.height}px`
      } : {
        insetInlineStart: 0,
        insetInlineEnd: `var(${scrollAreaCornerWidth})`,
        bottom: 0,
        [scrollAreaThumbWidth]: `${thumbSize.width}px`
      }
    }
  };
  const element = useRenderElement("div", componentProps, {
    ref: [forwardedRef, vertical ? scrollbarYRef : scrollbarXRef],
    state,
    props: [props, elementProps],
    stateAttributesMapping: scrollAreaStateAttributesMapping
  });
  if (!shouldRender) {
    return null;
  }
  return (0, import_jsx_runtime52.jsx)(ScrollAreaScrollbarContext.Provider, {
    value: orientation19,
    children: element
  });
});
if (true) ScrollAreaScrollbar.displayName = "ScrollAreaScrollbar";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/content/ScrollAreaContent.mjs
var React135 = __toESM(require_react(), 1);
var ScrollAreaContent = React135.forwardRef(function ScrollAreaContent2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    computeThumbPosition
  } = useScrollAreaViewportContext();
  const {
    hasMeasuredScrollbar,
    viewportState
  } = useScrollAreaRootContext();
  const contentWrapperRef = React135.useRef(null);
  const computeOnInitialResizeRef = React135.useRef(hasMeasuredScrollbar);
  useIsoLayoutEffect(() => {
    if (typeof ResizeObserver === "undefined") {
      return void 0;
    }
    let hasInitialized = false;
    const resizeObserver = new ResizeObserver(() => {
      if (!hasInitialized) {
        hasInitialized = true;
        if (!computeOnInitialResizeRef.current) {
          return;
        }
      }
      computeThumbPosition();
    });
    if (contentWrapperRef.current) {
      resizeObserver.observe(contentWrapperRef.current);
    }
    return () => {
      resizeObserver.disconnect();
    };
  }, [computeThumbPosition]);
  const element = useRenderElement("div", componentProps, {
    ref: [forwardedRef, contentWrapperRef],
    state: viewportState,
    stateAttributesMapping: scrollAreaStateAttributesMapping,
    props: [{
      role: "presentation",
      style: {
        minWidth: "fit-content"
      }
    }, elementProps]
  });
  return element;
});
if (true) ScrollAreaContent.displayName = "ScrollAreaContent";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/thumb/ScrollAreaThumb.mjs
var React136 = __toESM(require_react(), 1);
var ScrollAreaThumb = React136.forwardRef(function ScrollAreaThumb2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    thumbYRef,
    thumbXRef,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    scrollingX,
    scrollingY,
    hasMeasuredScrollbar
  } = useScrollAreaRootContext();
  const orientation19 = useScrollAreaScrollbarContext();
  const vertical = orientation19 === "vertical";
  const state = {
    scrolling: vertical ? scrollingY : scrollingX,
    orientation: orientation19
  };
  const element = useRenderElement("div", componentProps, {
    ref: [forwardedRef, vertical ? thumbYRef : thumbXRef],
    state,
    props: [{
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerUp,
      style: {
        visibility: hasMeasuredScrollbar ? void 0 : "hidden",
        ...vertical ? {
          height: "var(--scroll-area-thumb-height)"
        } : {
          width: "var(--scroll-area-thumb-width)"
        }
      }
    }, elementProps]
  });
  return element;
});
if (true) ScrollAreaThumb.displayName = "ScrollAreaThumb";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/corner/ScrollAreaCorner.mjs
var React137 = __toESM(require_react(), 1);
var ScrollAreaCorner = React137.forwardRef(function ScrollAreaCorner2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    cornerRef,
    cornerSize,
    hiddenState
  } = useScrollAreaRootContext();
  const element = useRenderElement("div", componentProps, {
    ref: [forwardedRef, cornerRef],
    props: [{
      "aria-hidden": true,
      style: {
        position: "absolute",
        bottom: 0,
        insetInlineEnd: 0,
        width: cornerSize.width,
        height: cornerSize.height
      }
    }, elementProps]
  });
  if (hiddenState.corner) {
    return null;
  }
  return element;
});
if (true) ScrollAreaCorner.displayName = "ScrollAreaCorner";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/viewport/ScrollAreaViewportDataAttributes.mjs
var ScrollAreaViewportDataAttributes_exports = {};
__export(ScrollAreaViewportDataAttributes_exports, {
  hasOverflowX: () => hasOverflowX3,
  hasOverflowY: () => hasOverflowY3,
  overflowXEnd: () => overflowXEnd3,
  overflowXStart: () => overflowXStart3,
  overflowYEnd: () => overflowYEnd3,
  overflowYStart: () => overflowYStart3,
  scrolling: () => scrolling3
});
var scrolling3 = "data-scrolling";
var hasOverflowX3 = "data-has-overflow-x";
var hasOverflowY3 = "data-has-overflow-y";
var overflowXStart3 = "data-overflow-x-start";
var overflowXEnd3 = "data-overflow-x-end";
var overflowYStart3 = "data-overflow-y-start";
var overflowYEnd3 = "data-overflow-y-end";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/content/ScrollAreaContentDataAttributes.mjs
var ScrollAreaContentDataAttributes_exports = {};
__export(ScrollAreaContentDataAttributes_exports, {
  hasOverflowX: () => hasOverflowX4,
  hasOverflowY: () => hasOverflowY4,
  overflowXEnd: () => overflowXEnd4,
  overflowXStart: () => overflowXStart4,
  overflowYEnd: () => overflowYEnd4,
  overflowYStart: () => overflowYStart4,
  scrolling: () => scrolling4
});
var scrolling4 = "data-scrolling";
var hasOverflowX4 = "data-has-overflow-x";
var hasOverflowY4 = "data-has-overflow-y";
var overflowXStart4 = "data-overflow-x-start";
var overflowXEnd4 = "data-overflow-x-end";
var overflowYStart4 = "data-overflow-y-start";
var overflowYEnd4 = "data-overflow-y-end";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/scroll-area/thumb/ScrollAreaThumbDataAttributes.mjs
var ScrollAreaThumbDataAttributes_exports = {};
__export(ScrollAreaThumbDataAttributes_exports, {
  orientation: () => orientation5,
  scrolling: () => scrolling5
});
var orientation5 = "data-orientation";
var scrolling5 = "data-scrolling";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/index.parts.mjs
var index_parts_exports14 = {};
__export(index_parts_exports14, {
  Control: () => SliderControl,
  Indicator: () => SliderIndicator,
  Label: () => SliderLabel,
  Root: () => SliderRoot,
  Thumb: () => SliderThumb,
  Track: () => SliderTrack,
  Value: () => SliderValue
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/root/SliderRoot.mjs
var React139 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/utils/asc.mjs
function asc(a, b) {
  return a - b;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/utils/getSliderValue.mjs
function getSliderValue(valueInput, index6, min, max, range, values) {
  const clamped = clamp(valueInput, min, max);
  if (!range) {
    return clamped;
  }
  const output = values.slice();
  output[index6] = clamp(clamped, values[index6 - 1] ?? -Infinity, values[index6 + 1] ?? Infinity);
  return output.sort(asc);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/utils/validateMinimumDistance.mjs
function validateMinimumDistance(values, step, minStepsBetweenValues) {
  if (!Array.isArray(values)) {
    return true;
  }
  const minDistance = step * minStepsBetweenValues;
  for (let i = 0; i < values.length - 1; i += 1) {
    if (!(Math.abs(values[i] - values[i + 1]) >= minDistance)) {
      return false;
    }
  }
  return true;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/root/stateAttributesMapping.mjs
var nullMapping = () => null;
var sliderStateAttributesMapping = {
  activeThumbIndex: nullMapping,
  max: nullMapping,
  min: nullMapping,
  minStepsBetweenValues: nullMapping,
  step: nullMapping,
  values: nullMapping,
  ...fieldValidityMapping
};

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/root/SliderRootContext.mjs
var React138 = __toESM(require_react(), 1);
var SliderRootContext = React138.createContext(void 0);
if (true) SliderRootContext.displayName = "SliderRootContext";
function useSliderRootContext() {
  const context = React138.useContext(SliderRootContext);
  if (context === void 0) {
    throw new Error(true ? "Base UI: SliderRootContext is missing. Slider parts must be placed within <Slider.Root>." : formatErrorMessage_default(62));
  }
  return context;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/root/SliderRoot.mjs
var import_jsx_runtime53 = __toESM(require_jsx_runtime(), 1);
function areValuesEqual(newValue, oldValue) {
  return newValue === oldValue || Array.isArray(newValue) && Array.isArray(oldValue) && areArraysEqual(newValue, oldValue);
}
var SliderRoot = React139.forwardRef(function SliderRoot2(componentProps, forwardedRef) {
  const {
    "aria-labelledby": ariaLabelledByProp,
    className,
    defaultValue,
    disabled: disabledProp = false,
    id: idProp,
    format,
    largeStep = 10,
    locale,
    render,
    max = 100,
    min = 0,
    minStepsBetweenValues = 0,
    form,
    name: nameProp,
    onValueChange: onValueChangeProp,
    onValueCommitted: onValueCommittedProp,
    orientation: orientation19 = "horizontal",
    step = 1,
    thumbCollisionBehavior = "push",
    thumbAlignment = "center",
    value: valueProp,
    style,
    ...elementProps
  } = componentProps;
  const id = useBaseUiId(idProp);
  const defaultLabelId = getDefaultLabelId(id);
  const onValueChange = useStableCallback(onValueChangeProp);
  const onValueCommitted = useStableCallback(onValueCommittedProp);
  const {
    clearErrors
  } = useFormContext();
  const {
    state: fieldState,
    disabled: fieldDisabled,
    name: fieldName,
    setTouched,
    setDirty,
    validityData,
    validation
  } = useFieldRootContext();
  const {
    labelId: fieldLabelId
  } = useLabelableContext();
  const [labelId, setLabelId] = React139.useState();
  const ariaLabelledby = ariaLabelledByProp ?? resolveAriaLabelledBy(fieldLabelId, labelId);
  const disabled39 = fieldDisabled || disabledProp;
  const name = fieldName ?? nameProp;
  const [valueUnwrapped, setValueUnwrapped] = useControlled({
    controlled: valueProp,
    default: defaultValue ?? min,
    name: "Slider"
  });
  const sliderRef = React139.useRef(null);
  const controlRef = React139.useRef(null);
  const thumbRefs = React139.useRef([]);
  const pressedThumbCenterOffsetRef = React139.useRef(null);
  const pressedThumbIndexRef = React139.useRef(-1);
  const pressedValuesRef = React139.useRef(null);
  const lastChangeReasonRef = React139.useRef(reason_parts_exports.none);
  const [active2, setActiveState] = React139.useState(-1);
  const [lastUsedThumbIndex, setLastUsedThumbIndex] = React139.useState(-1);
  const [dragging7, setDragging] = React139.useState(false);
  const [thumbMap, setThumbMap] = React139.useState(() => /* @__PURE__ */ new Map());
  const [indicatorPosition, setIndicatorPosition] = React139.useState([void 0, void 0]);
  const setActive = useStableCallback((value) => {
    setActiveState(value);
    if (value !== -1) {
      setLastUsedThumbIndex(value);
    }
  });
  const registerFieldControlRef = useStableCallback((element2) => {
    if (element2) {
      controlRef.current = element2;
    }
  });
  const range = Array.isArray(valueUnwrapped);
  const values = React139.useMemo(() => {
    if (!range) {
      return [clamp(valueUnwrapped, min, max)];
    }
    return valueUnwrapped.map((value) => clamp(value, min, max)).sort(asc);
  }, [max, min, range, valueUnwrapped]);
  const fieldValue = range ? values : values[0];
  useRegisterFieldControl(validation.inputRef, id, fieldValue, void 0, !disabled39, nameProp);
  useValueChanged(fieldValue, () => {
    clearErrors(name);
    validation.change(fieldValue);
    const initialValue = validityData.initialValue;
    let isDirty;
    if (Array.isArray(fieldValue) && Array.isArray(initialValue)) {
      isDirty = !areArraysEqual(fieldValue, initialValue);
    } else {
      isDirty = fieldValue !== initialValue;
    }
    setDirty(isDirty);
  });
  const setValue = useStableCallback((newValue, details) => {
    if (Number.isNaN(newValue) || areValuesEqual(newValue, valueUnwrapped)) {
      return false;
    }
    const nativeEvent = details.event;
    const EventConstructor = nativeEvent.constructor;
    const clonedEvent = new EventConstructor(nativeEvent.type, nativeEvent);
    Object.defineProperty(clonedEvent, "target", {
      writable: true,
      value: {
        value: newValue,
        name
      }
    });
    details.event = clonedEvent;
    onValueChange(newValue, details);
    if (details.isCanceled) {
      return false;
    }
    lastChangeReasonRef.current = details.reason;
    setValueUnwrapped(newValue);
    return true;
  });
  const handleInputChange = useStableCallback((valueInput, index6, event) => {
    const newValue = getSliderValue(valueInput, index6, min, max, range, values);
    if (validateMinimumDistance(newValue, step, minStepsBetweenValues)) {
      const reason = "key" in event ? reason_parts_exports.keyboard : reason_parts_exports.inputChange;
      const applied = setValue(newValue, createChangeEventDetails(reason, event.nativeEvent, void 0, {
        activeThumbIndex: index6
      }));
      setTouched(true);
      if (applied) {
        onValueCommitted(newValue, createGenericEventDetails(reason, event.nativeEvent));
      }
    }
  });
  if (true) {
    if (min >= max) {
      warn("Slider `max` must be greater than `min`.");
    }
  }
  useIsoLayoutEffect(() => {
    if (!disabled39) {
      return;
    }
    const activeEl = activeElement(ownerDocument(sliderRef.current));
    if (contains(sliderRef.current, activeEl)) {
      activeEl.blur();
    }
    if (active2 !== -1) {
      setActive(-1);
    }
  }, [active2, disabled39, setActive]);
  const state = React139.useMemo(() => ({
    ...fieldState,
    activeThumbIndex: active2,
    disabled: disabled39,
    dragging: dragging7,
    orientation: orientation19,
    max,
    min,
    minStepsBetweenValues,
    step,
    values
  }), [fieldState, active2, disabled39, dragging7, max, min, minStepsBetweenValues, orientation19, step, values]);
  const contextValue = React139.useMemo(() => ({
    active: active2,
    controlRef,
    disabled: disabled39,
    dragging: dragging7,
    validation,
    format,
    handleInputChange,
    indicatorPosition,
    inset: thumbAlignment !== "center",
    isArrayValue: range,
    labelId: ariaLabelledby,
    rootLabelId: defaultLabelId,
    largeStep,
    lastUsedThumbIndex,
    lastChangeReasonRef,
    form,
    locale,
    max,
    min,
    minStepsBetweenValues,
    name,
    onValueCommitted,
    orientation: orientation19,
    pressedThumbCenterOffsetRef,
    pressedThumbIndexRef,
    pressedValuesRef,
    registerFieldControlRef,
    renderBeforeHydration: thumbAlignment === "edge",
    setActive,
    setDragging,
    setIndicatorPosition,
    setLabelId,
    setValue,
    state,
    step,
    thumbCollisionBehavior,
    thumbMap,
    thumbRefs,
    values
  }), [active2, ariaLabelledby, defaultLabelId, disabled39, dragging7, validation, format, handleInputChange, indicatorPosition, largeStep, lastUsedThumbIndex, form, locale, max, min, minStepsBetweenValues, name, onValueCommitted, orientation19, range, registerFieldControlRef, setActive, setValue, state, step, thumbCollisionBehavior, thumbAlignment, thumbMap, values]);
  const element = useRenderElement("div", componentProps, {
    state,
    ref: [forwardedRef, sliderRef],
    props: [{
      "aria-labelledby": ariaLabelledby,
      id,
      role: "group"
    }, elementProps, (props) => validation.getValidationProps(disabled39, props)],
    stateAttributesMapping: sliderStateAttributesMapping
  });
  return (0, import_jsx_runtime53.jsx)(SliderRootContext.Provider, {
    value: contextValue,
    children: (0, import_jsx_runtime53.jsx)(CompositeList, {
      elementsRef: thumbRefs,
      onMapChange: setThumbMap,
      children: element
    })
  });
});
if (true) SliderRoot.displayName = "SliderRoot";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/label/SliderLabel.mjs
var React140 = __toESM(require_react(), 1);
var SliderLabel = React140.forwardRef(function SliderLabel2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const elementPropsWithoutId = elementProps;
  delete elementPropsWithoutId.id;
  const {
    state,
    setLabelId,
    controlRef,
    rootLabelId
  } = useSliderRootContext();
  function focusControl(event, controlId) {
    var _a;
    if (controlId) {
      const controlElement = getControlById(event.currentTarget, controlId);
      if (isHTMLElement(controlElement)) {
        focusElementWithVisible(controlElement);
        return;
      }
    }
    const fallbackInputs = (_a = controlRef.current) == null ? void 0 : _a.querySelectorAll('input[type="range"]');
    const fallbackInput = (fallbackInputs == null ? void 0 : fallbackInputs.length) === 1 ? fallbackInputs[0] : null;
    if (isHTMLElement(fallbackInput)) {
      focusElementWithVisible(fallbackInput);
    }
  }
  const labelProps = useLabel({
    id: rootLabelId,
    setLabelId,
    focusControl
  });
  return useRenderElement("div", componentProps, {
    ref: forwardedRef,
    state,
    props: [labelProps, elementProps],
    stateAttributesMapping: sliderStateAttributesMapping
  });
});
if (true) SliderLabel.displayName = "SliderLabel";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/value/SliderValue.mjs
var React141 = __toESM(require_react(), 1);
var SliderValue = React141.forwardRef(function SliderValue2(componentProps, forwardedRef) {
  const {
    "aria-live": ariaLive = "off",
    render,
    className,
    children,
    style,
    ...elementProps
  } = componentProps;
  const {
    thumbMap,
    state,
    values,
    format,
    locale
  } = useSliderRootContext();
  const outputFor = Array.from(thumbMap.values(), ({
    inputId
  }) => inputId).join(" ").trim() || void 0;
  const formattedValues = React141.useMemo(() => values.map((v) => formatNumber(v, locale, format)), [format, locale, values]);
  const defaultDisplayValue = formattedValues.join(" – ");
  const element = useRenderElement("output", componentProps, {
    state,
    ref: forwardedRef,
    props: [{
      // off by default because it will keep announcing when the slider is being dragged
      // and also when the value is changing (but not yet committed)
      "aria-live": ariaLive,
      children: typeof children === "function" ? children(formattedValues, values) : defaultDisplayValue,
      htmlFor: outputFor
    }, elementProps],
    stateAttributesMapping: sliderStateAttributesMapping
  });
  return element;
});
if (true) SliderValue.displayName = "SliderValue";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/control/SliderControl.mjs
var React142 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/utils/getMidpoint.mjs
function getMidpoint(element, vertical) {
  const rect = element.getBoundingClientRect();
  return vertical ? (rect.top + rect.bottom) / 2 : (rect.left + rect.right) / 2;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/utils/roundValueToStep.mjs
function getDecimalPrecision(num) {
  if (num === 0) {
    return 0;
  }
  if (Math.abs(num) < 1) {
    const parts = num.toExponential().split("e-");
    const matissaDecimalPart = parts[0].split(".")[1];
    return (matissaDecimalPart ? matissaDecimalPart.length : 0) + parseInt(parts[1], 10);
  }
  const decimalPart = num.toString().split(".")[1];
  return decimalPart ? decimalPart.length : 0;
}
function roundValueToStep(value, step, min) {
  const nearest = Math.round((value - min) / step) * step + min;
  return Number(nearest.toFixed(Math.max(getDecimalPrecision(step), getDecimalPrecision(min))));
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/utils/getPushedThumbValues.mjs
function getPushedThumbValues(values, index6, nextValue, min, max, step, minStepsBetweenValues, initialValues) {
  const nextValues = values.slice();
  const minValueDifference = step * minStepsBetweenValues;
  const lastIndex = nextValues.length - 1;
  const baseInitialValues = initialValues ?? values;
  const indexMin = min + index6 * minValueDifference;
  const indexMax = max - (lastIndex - index6) * minValueDifference;
  nextValues[index6] = clamp(nextValue, indexMin, indexMax);
  for (let i = index6 + 1; i <= lastIndex; i += 1) {
    const minAllowed = nextValues[i - 1] + minValueDifference;
    const maxAllowed = max - (lastIndex - i) * minValueDifference;
    const initialValue = baseInitialValues[i];
    let candidate = Math.max(nextValues[i], minAllowed);
    if (initialValue < candidate) {
      candidate = Math.max(initialValue, minAllowed);
    }
    nextValues[i] = clamp(candidate, minAllowed, maxAllowed);
  }
  for (let i = index6 - 1; i >= 0; i -= 1) {
    const maxAllowed = nextValues[i + 1] - minValueDifference;
    const minAllowed = min + i * minValueDifference;
    const initialValue = baseInitialValues[i];
    let candidate = Math.min(nextValues[i], maxAllowed);
    if (initialValue > candidate) {
      candidate = Math.min(initialValue, maxAllowed);
    }
    nextValues[i] = clamp(candidate, minAllowed, maxAllowed);
  }
  for (let i = 0; i <= lastIndex; i += 1) {
    nextValues[i] = Number(nextValues[i].toFixed(12));
  }
  return nextValues;
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/utils/resolveThumbCollision.mjs
function resolveThumbCollision(behavior, values, currentValues, initialValues, pressedIndex, nextValue, min, max, step, minStepsBetweenValues) {
  const activeValues = currentValues ?? values;
  const baselineValues = initialValues ?? values;
  const range = activeValues.length > 1;
  if (!range) {
    return {
      value: nextValue,
      thumbIndex: 0,
      didSwap: false
    };
  }
  const minValueDifference = step * minStepsBetweenValues;
  if (behavior === "push") {
    return {
      value: getPushedThumbValues(activeValues, pressedIndex, nextValue, min, max, step, minStepsBetweenValues),
      thumbIndex: pressedIndex,
      didSwap: false
    };
  }
  const candidateValues = activeValues.slice();
  const previousNeighbor = candidateValues[pressedIndex - 1];
  const nextNeighbor = candidateValues[pressedIndex + 1];
  const lowerBound = previousNeighbor != null ? previousNeighbor + minValueDifference : min;
  const upperBound = nextNeighbor != null ? nextNeighbor - minValueDifference : max;
  const pressedValueAfterClamp = Number(clamp(nextValue, lowerBound, upperBound).toFixed(12));
  candidateValues[pressedIndex] = pressedValueAfterClamp;
  switch (behavior) {
    case "swap": {
      const pressedInitialValue = activeValues[pressedIndex];
      const epsilon = 1e-7;
      const movingForward = nextValue > pressedInitialValue;
      const movingBackward = nextValue < pressedInitialValue;
      const shouldSwapForward = movingForward && nextNeighbor != null && nextValue >= nextNeighbor - epsilon;
      const shouldSwapBackward = movingBackward && previousNeighbor != null && nextValue <= previousNeighbor + epsilon;
      if (!shouldSwapForward && !shouldSwapBackward) {
        return {
          value: candidateValues,
          thumbIndex: pressedIndex,
          didSwap: false
        };
      }
      const targetIndex = shouldSwapForward ? pressedIndex + 1 : pressedIndex - 1;
      const initialValuesForPush = candidateValues.map((_, index6) => {
        if (index6 === pressedIndex) {
          return pressedValueAfterClamp;
        }
        const baseline = baselineValues[index6];
        if (baseline != null) {
          return baseline;
        }
        return activeValues[index6];
      });
      let nextValueForTarget = nextValue;
      if (shouldSwapForward) {
        nextValueForTarget = Math.max(nextValue, candidateValues[targetIndex]);
      } else {
        nextValueForTarget = Math.min(nextValue, candidateValues[targetIndex]);
      }
      const adjustedValues = getPushedThumbValues(candidateValues, targetIndex, nextValueForTarget, min, max, step, minStepsBetweenValues, initialValuesForPush);
      const neighborIndex = shouldSwapForward ? targetIndex - 1 : targetIndex + 1;
      const previousValue = adjustedValues[neighborIndex - 1];
      const nextValueAfter = adjustedValues[neighborIndex + 1];
      let neighborLowerBound = previousValue != null ? previousValue + minValueDifference : min;
      neighborLowerBound = Math.max(neighborLowerBound, min + neighborIndex * minValueDifference);
      let neighborUpperBound = nextValueAfter != null ? nextValueAfter - minValueDifference : max;
      neighborUpperBound = Math.min(neighborUpperBound, max - (adjustedValues.length - 1 - neighborIndex) * minValueDifference);
      const restoredValue = clamp(pressedValueAfterClamp, neighborLowerBound, neighborUpperBound);
      adjustedValues[neighborIndex] = Number(restoredValue.toFixed(12));
      return {
        value: adjustedValues,
        thumbIndex: targetIndex,
        didSwap: true
      };
    }
    case "none":
    default: {
      return {
        value: candidateValues,
        thumbIndex: pressedIndex,
        didSwap: false
      };
    }
  }
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/control/SliderControl.mjs
var INTENTIONAL_DRAG_COUNT_THRESHOLD = 2;
function getControlOffset(styles, vertical) {
  if (!styles) {
    return {
      start: 0,
      end: 0
    };
  }
  function parseSize(value) {
    const parsed = value != null ? parseFloat(value) : 0;
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  const start = !vertical ? "InlineStart" : "Top";
  const end = !vertical ? "InlineEnd" : "Bottom";
  return {
    start: parseSize(styles[`border${start}Width`]) + parseSize(styles[`padding${start}`]),
    end: parseSize(styles[`border${end}Width`]) + parseSize(styles[`padding${end}`])
  };
}
function getFingerCoords(event, touchIdRef) {
  if (touchIdRef.current != null && event.changedTouches) {
    const touchEvent = event;
    for (let i = 0; i < touchEvent.changedTouches.length; i += 1) {
      const touch = touchEvent.changedTouches[i];
      if (touch.identifier === touchIdRef.current) {
        return {
          x: touch.clientX,
          y: touch.clientY
        };
      }
    }
    return null;
  }
  return {
    x: event.clientX,
    y: event.clientY
  };
}
var SliderControl = React142.forwardRef(function SliderControl2(componentProps, forwardedRef) {
  const {
    render: renderProp,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    disabled: disabled39,
    dragging: dragging7,
    inset,
    isArrayValue,
    lastChangeReasonRef,
    max,
    min,
    minStepsBetweenValues,
    onValueCommitted,
    orientation: orientation19,
    pressedThumbCenterOffsetRef,
    pressedThumbIndexRef,
    pressedValuesRef,
    registerFieldControlRef,
    renderBeforeHydration,
    setActive,
    setDragging,
    setValue,
    state,
    step,
    thumbCollisionBehavior,
    thumbRefs,
    values
  } = useSliderRootContext();
  const direction = useDirection();
  const range = values.length > 1;
  const vertical = orientation19 === "vertical";
  const controlRef = React142.useRef(null);
  const stylesRef = React142.useRef(null);
  const setStylesRef = useStableCallback((element2) => {
    if (element2 && stylesRef.current == null) {
      stylesRef.current = getWindow(element2).getComputedStyle(element2);
    }
  });
  const touchIdRef = React142.useRef(null);
  const moveCountRef = React142.useRef(0);
  const insetThumbOffsetRef = React142.useRef(0);
  const currentInteractionValueRef = React142.useRef(null);
  const pointerGestureRef = React142.useRef(false);
  const latestValuesRef = useValueAsRef(values);
  function getThumbInput(el) {
    return el == null ? void 0 : el.querySelector('input[type="range"]');
  }
  function updatePressedThumb(nextIndex) {
    pressedThumbIndexRef.current = nextIndex;
    if (!thumbRefs.current[nextIndex]) {
      pressedThumbCenterOffsetRef.current = null;
    }
  }
  function resetPressedThumb() {
    pressedThumbIndexRef.current = -1;
    pressedThumbCenterOffsetRef.current = null;
  }
  function isTargetDisabledThumb(target) {
    if (!isElement(target)) {
      return false;
    }
    return thumbRefs.current.some((thumbEl) => {
      var _a;
      if (!isElement(thumbEl) || !contains(thumbEl, target)) {
        return false;
      }
      return ((_a = getThumbInput(thumbEl)) == null ? void 0 : _a.disabled) === true;
    });
  }
  function getFingerState(fingerCoords) {
    const control = controlRef.current;
    const thumbIndex = pressedThumbIndexRef.current;
    if (!control || thumbIndex < 0 || thumbIndex >= values.length) {
      if (thumbIndex >= values.length) {
        currentInteractionValueRef.current = null;
      }
      return null;
    }
    const {
      width,
      height: height2,
      bottom,
      left,
      right
    } = control.getBoundingClientRect();
    const controlOffset = getControlOffset(stylesRef.current, vertical);
    const insetThumbOffset = insetThumbOffsetRef.current;
    const controlSize = (vertical ? height2 : width) - controlOffset.start - controlOffset.end - insetThumbOffset * 2;
    const thumbCenterOffset = pressedThumbCenterOffsetRef.current ?? 0;
    const fingerX = fingerCoords.x - thumbCenterOffset;
    const fingerY = fingerCoords.y - thumbCenterOffset;
    const valueSize = vertical ? bottom - fingerY - controlOffset.end : (direction === "rtl" ? right - fingerX : fingerX - left) - controlOffset.start;
    const valueRescaled = clamp((valueSize - insetThumbOffset) / controlSize, 0, 1);
    let newValue = (max - min) * valueRescaled + min;
    newValue = roundValueToStep(newValue, step, min);
    newValue = clamp(newValue, min, max);
    if (!range) {
      return {
        value: isArrayValue ? [newValue] : newValue,
        thumbIndex,
        didSwap: false
      };
    }
    return resolveThumbCollision(thumbCollisionBehavior, values, latestValuesRef.current, pressedValuesRef.current, thumbIndex, newValue, min, max, step, minStepsBetweenValues);
  }
  function startPressing(fingerCoords) {
    var _a;
    pressedValuesRef.current = range ? values.slice() : null;
    currentInteractionValueRef.current = null;
    latestValuesRef.current = values;
    const pressedThumbIndex = pressedThumbIndexRef.current;
    let closestThumbIndex = pressedThumbIndex;
    if (pressedThumbIndex > -1 && pressedThumbIndex < values.length) {
      if (values[pressedThumbIndex] === max) {
        let candidateIndex = pressedThumbIndex;
        while (candidateIndex > 0 && values[candidateIndex - 1] === max) {
          candidateIndex -= 1;
        }
        closestThumbIndex = candidateIndex;
      }
    } else {
      const axis = !vertical ? "x" : "y";
      let minDistance;
      closestThumbIndex = -1;
      for (let i = 0; i < thumbRefs.current.length; i += 1) {
        const thumbEl = thumbRefs.current[i];
        if (isElement(thumbEl) && !((_a = getThumbInput(thumbEl)) == null ? void 0 : _a.disabled)) {
          const midpoint = getMidpoint(thumbEl, vertical);
          const distance = Math.abs(fingerCoords[axis] - midpoint);
          if (minDistance === void 0 || distance <= minDistance) {
            closestThumbIndex = i;
            minDistance = distance;
          }
        }
      }
    }
    if (closestThumbIndex > -1 && closestThumbIndex !== pressedThumbIndex) {
      updatePressedThumb(closestThumbIndex);
    }
    if (inset) {
      const thumbEl = thumbRefs.current[closestThumbIndex];
      if (isElement(thumbEl)) {
        const thumbRect = thumbEl.getBoundingClientRect();
        const side10 = !vertical ? "width" : "height";
        insetThumbOffsetRef.current = thumbRect[side10] / 2;
      }
    }
  }
  function focusThumb(thumbIndex) {
    var _a;
    const input = getThumbInput((_a = thumbRefs.current) == null ? void 0 : _a[thumbIndex]);
    if (!input) {
      return;
    }
    input.focus({
      preventScroll: true,
      // Prevent pointer-driven focus rings in browsers that support this option.
      // Supported in Chrome from 144+.
      focusVisible: false
    });
  }
  function setValueFromPointer(finger, reason, nativeEvent) {
    const applied = setValue(finger.value, createChangeEventDetails(reason, nativeEvent, void 0, {
      activeThumbIndex: finger.thumbIndex
    }));
    if (applied) {
      currentInteractionValueRef.current = finger.value;
      latestValuesRef.current = Array.isArray(finger.value) ? finger.value : [finger.value];
      if (finger.didSwap) {
        updatePressedThumb(finger.thumbIndex);
        focusThumb(finger.thumbIndex);
      }
    }
    return applied;
  }
  const handleTouchMove = useStableCallback((nativeEvent) => {
    const fingerCoords = getFingerCoords(nativeEvent, touchIdRef);
    if (fingerCoords == null) {
      return;
    }
    moveCountRef.current += 1;
    if (nativeEvent.type === "pointermove" && nativeEvent.buttons === 0) {
      handleTouchEnd(nativeEvent);
      return;
    }
    const finger = getFingerState(fingerCoords);
    if (finger == null) {
      return;
    }
    if (validateMinimumDistance(finger.value, step, minStepsBetweenValues)) {
      if (!dragging7 && moveCountRef.current > INTENTIONAL_DRAG_COUNT_THRESHOLD) {
        setDragging(true);
      }
      setValueFromPointer(finger, reason_parts_exports.drag, nativeEvent);
    }
  });
  const handleTouchEnd = useStableCallback((nativeEvent) => {
    var _a, _b;
    if (getFingerCoords(nativeEvent, touchIdRef) == null) {
      return;
    }
    setActive(-1);
    setDragging(false);
    pressedThumbCenterOffsetRef.current = null;
    const interactionValue = currentInteractionValueRef.current;
    if (Array.isArray(interactionValue) && interactionValue.length !== values.length) {
      currentInteractionValueRef.current = null;
    }
    if (currentInteractionValueRef.current != null) {
      const commitReason = lastChangeReasonRef.current;
      onValueCommitted(currentInteractionValueRef.current, createGenericEventDetails(commitReason, nativeEvent));
    }
    if ("pointerType" in nativeEvent && ((_a = controlRef.current) == null ? void 0 : _a.hasPointerCapture(nativeEvent.pointerId))) {
      (_b = controlRef.current) == null ? void 0 : _b.releasePointerCapture(nativeEvent.pointerId);
    }
    pressedThumbIndexRef.current = -1;
    stopListening();
  });
  const handlePointerCancel = useStableCallback((nativeEvent) => {
    if (touchIdRef.current != null) {
      return;
    }
    handleTouchEnd(nativeEvent);
  });
  const handleTouchStart = useStableCallback((nativeEvent) => {
    const startedByPointer = pointerGestureRef.current;
    pointerGestureRef.current = false;
    if (disabled39) {
      return;
    }
    if (isTargetDisabledThumb(getTarget(nativeEvent))) {
      resetPressedThumb();
      return;
    }
    const touch = nativeEvent.changedTouches[0];
    if (touch == null) {
      return;
    }
    touchIdRef.current = touch.identifier;
    if (!startedByPointer) {
      const fingerCoords = {
        x: touch.clientX,
        y: touch.clientY
      };
      startPressing(fingerCoords);
      const finger = getFingerState(fingerCoords);
      if (finger == null) {
        return;
      }
      focusThumb(finger.thumbIndex);
      setValueFromPointer(finger, reason_parts_exports.trackPress, nativeEvent);
      moveCountRef.current = 0;
    }
    const doc = ownerDocument(controlRef.current);
    doc.addEventListener("touchmove", handleTouchMove, {
      passive: true
    });
    doc.addEventListener("touchend", handleTouchEnd, {
      passive: true
    });
    doc.addEventListener("touchcancel", handleTouchEnd, {
      passive: true
    });
  });
  const stopListening = useStableCallback(() => {
    const doc = ownerDocument(controlRef.current);
    doc.removeEventListener("pointermove", handleTouchMove);
    doc.removeEventListener("pointerup", handleTouchEnd);
    doc.removeEventListener("pointercancel", handlePointerCancel);
    doc.removeEventListener("touchmove", handleTouchMove);
    doc.removeEventListener("touchend", handleTouchEnd);
    doc.removeEventListener("touchcancel", handleTouchEnd);
    touchIdRef.current = null;
    pressedValuesRef.current = null;
    currentInteractionValueRef.current = null;
    pointerGestureRef.current = false;
  });
  const focusFrame = useAnimationFrame();
  React142.useEffect(() => {
    const control = controlRef.current;
    if (!control) {
      return () => stopListening();
    }
    const unsubscribeTouchStart = addEventListener(control, "touchstart", handleTouchStart, {
      passive: true
    });
    return () => {
      unsubscribeTouchStart();
      focusFrame.cancel();
      stopListening();
    };
  }, [stopListening, handleTouchStart, controlRef, focusFrame]);
  React142.useEffect(() => {
    if (disabled39) {
      stopListening();
    }
  }, [disabled39, stopListening]);
  const element = useRenderElement("div", componentProps, {
    state,
    ref: [forwardedRef, registerFieldControlRef, controlRef, setStylesRef],
    props: [{
      ["data-base-ui-slider-control"]: renderBeforeHydration ? "" : void 0,
      onPointerDown(event) {
        pointerGestureRef.current = false;
        const control = controlRef.current;
        const target = getTarget(event.nativeEvent);
        if (!control || disabled39 || event.defaultPrevented || !isElement(target) || // Only handle left clicks
        event.button !== 0) {
          return;
        }
        if (isTargetDisabledThumb(target)) {
          resetPressedThumb();
          return;
        }
        const fingerCoords = {
          x: event.clientX,
          y: event.clientY
        };
        startPressing(fingerCoords);
        const finger = getFingerState(fingerCoords);
        if (finger == null) {
          return;
        }
        const pressedOnFocusedThumb = contains(thumbRefs.current[finger.thumbIndex], activeElement(ownerDocument(control)));
        if (pressedOnFocusedThumb) {
          event.preventDefault();
        } else {
          focusFrame.request(() => {
            focusThumb(finger.thumbIndex);
          });
        }
        setDragging(true);
        const pressedOnAnyThumb = pressedThumbCenterOffsetRef.current != null;
        if (!pressedOnAnyThumb) {
          setValueFromPointer(finger, reason_parts_exports.trackPress, event.nativeEvent);
        }
        if (event.nativeEvent.pointerId) {
          control.setPointerCapture(event.nativeEvent.pointerId);
        }
        moveCountRef.current = 0;
        pointerGestureRef.current = isTouchLikePointerType(event.pointerType);
        const doc = ownerDocument(control);
        doc.addEventListener("pointermove", handleTouchMove, {
          passive: true
        });
        doc.addEventListener("pointerup", handleTouchEnd, {
          once: true
        });
        doc.addEventListener("pointercancel", handlePointerCancel, {
          once: true
        });
      }
    }, elementProps],
    stateAttributesMapping: sliderStateAttributesMapping
  });
  return element;
});
if (true) SliderControl.displayName = "SliderControl";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/track/SliderTrack.mjs
var React143 = __toESM(require_react(), 1);
var SliderTrack = React143.forwardRef(function SliderTrack2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const {
    state
  } = useSliderRootContext();
  const element = useRenderElement("div", componentProps, {
    state,
    ref: forwardedRef,
    props: [{
      style: {
        position: "relative"
      }
    }, elementProps],
    stateAttributesMapping: sliderStateAttributesMapping
  });
  return element;
});
if (true) SliderTrack.displayName = "SliderTrack";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/thumb/SliderThumb.mjs
var React144 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/thumb/SliderThumbDataAttributes.mjs
var SliderThumbDataAttributes_exports = {};
__export(SliderThumbDataAttributes_exports, {
  dirty: () => dirty15,
  disabled: () => disabled27,
  dragging: () => dragging,
  focused: () => focused15,
  index: () => index5,
  invalid: () => invalid15,
  orientation: () => orientation6,
  touched: () => touched15,
  valid: () => valid15
});
var index5 = "data-index";
var dragging = "data-dragging";
var orientation6 = "data-orientation";
var disabled27 = "data-disabled";
var valid15 = "data-valid";
var invalid15 = "data-invalid";
var touched15 = "data-touched";
var dirty15 = "data-dirty";
var focused15 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/thumb/SliderThumb.mjs
var import_jsx_runtime54 = __toESM(require_jsx_runtime(), 1);
var _PrehydrationScript;
var ALL_KEYS = /* @__PURE__ */ new Set([...COMPOSITE_KEYS, PAGE_UP, PAGE_DOWN]);
function getDefaultAriaValueText(values, index6, format, locale) {
  if (index6 < 0) {
    return void 0;
  }
  if (values.length === 2) {
    return `${formatNumber(values[index6], locale, format)} ${index6 === 0 ? "start" : "end"} range`;
  }
  return format ? formatNumber(values[index6], locale, format) : void 0;
}
function getNewValue(thumbValue, increment, direction, min, max) {
  const value = thumbValue + increment * direction;
  const roundedValue = Number(value.toFixed(Math.max(getDecimalPrecision(thumbValue), getDecimalPrecision(increment), getDecimalPrecision(min))));
  return clamp(roundedValue, min, max);
}
var SliderThumb = React144.forwardRef(function SliderThumb2(componentProps, forwardedRef) {
  const {
    render,
    children: childrenProp,
    className,
    "aria-describedby": ariaDescribedByProp,
    "aria-label": ariaLabelProp,
    "aria-labelledby": ariaLabelledByProp,
    "aria-valuetext": ariaValueTextProp,
    disabled: disabledProp = false,
    getAriaLabel: getAriaLabelProp,
    getAriaValueText: getAriaValueTextProp,
    id: idProp,
    index: indexProp,
    inputRef: inputRefProp,
    onBlur: onBlurProp,
    onFocus: onFocusProp,
    onKeyDown: onKeyDownProp,
    tabIndex: tabIndexProp,
    style,
    ...elementProps
  } = componentProps;
  const id = useBaseUiId(idProp);
  const {
    active: activeIndex,
    lastUsedThumbIndex,
    controlRef,
    disabled: contextDisabled,
    validation,
    format,
    handleInputChange,
    inset,
    isArrayValue,
    labelId,
    largeStep,
    locale,
    max,
    min,
    minStepsBetweenValues,
    form,
    name,
    orientation: orientation19,
    pressedThumbCenterOffsetRef,
    pressedThumbIndexRef,
    renderBeforeHydration,
    setActive,
    setIndicatorPosition,
    state,
    step,
    thumbRefs,
    values: sliderValues
  } = useSliderRootContext();
  const direction = useDirection();
  const disabled39 = disabledProp || contextDisabled;
  const range = sliderValues.length > 1;
  const vertical = orientation19 === "vertical";
  const rtl = direction === "rtl";
  const {
    setTouched,
    validationMode
  } = useFieldRootContext();
  const thumbRef = React144.useRef(null);
  const inputRef = React144.useRef(null);
  const setFocused = useSetFieldFocused(disabled39, inputRef);
  const restoringFocusVisibleRef = React144.useRef(false);
  const handleFocusProp = useStableCallback((event) => {
    if (restoringFocusVisibleRef.current) {
      return;
    }
    onFocusProp == null ? void 0 : onFocusProp(event);
  });
  const handleBlurProp = useStableCallback((event) => {
    if (restoringFocusVisibleRef.current) {
      return;
    }
    onBlurProp == null ? void 0 : onBlurProp(event);
  });
  const defaultInputId = useBaseUiId();
  const labelableId = useLabelableId();
  const inputId = range ? defaultInputId : labelableId;
  const thumbMetadata = React144.useMemo(() => ({
    inputId
  }), [inputId]);
  const {
    ref: listItemRef,
    index: compositeIndex
  } = useCompositeListItem({
    metadata: thumbMetadata
  });
  const index6 = !range ? 0 : indexProp ?? compositeIndex;
  const last = index6 === sliderValues.length - 1;
  const thumbValue = sliderValues[index6];
  const thumbValuePercent = valueToPercent(thumbValue, min, max);
  const [positionPercent, setPositionPercent] = React144.useState();
  const isHydrating = useIsHydrating();
  const safeLastUsedThumbIndex = lastUsedThumbIndex >= 0 && lastUsedThumbIndex < sliderValues.length ? lastUsedThumbIndex : -1;
  const getInsetPosition = useStableCallback(() => {
    const control = controlRef.current;
    const thumb = thumbRef.current;
    if (!control || !thumb) {
      return;
    }
    const thumbRect = thumb.getBoundingClientRect();
    const controlRect = control.getBoundingClientRect();
    const side10 = vertical ? "height" : "width";
    const controlSize = controlRect[side10] - thumbRect[side10];
    const thumbOffsetFromControlEdge = thumbRect[side10] / 2 + controlSize * thumbValuePercent / 100;
    const nextPositionPercent = thumbOffsetFromControlEdge / controlRect[side10] * 100;
    const nextInsetPosition = Number.isFinite(nextPositionPercent) ? nextPositionPercent : void 0;
    setPositionPercent(nextInsetPosition);
    if (index6 === 0) {
      setIndicatorPosition((prevPosition) => [nextInsetPosition, prevPosition[1]]);
    } else if (last) {
      setIndicatorPosition((prevPosition) => [prevPosition[0], nextInsetPosition]);
    }
  });
  useIsoLayoutEffect(() => {
    if (inset) {
      queueMicrotask(getInsetPosition);
    }
  }, [getInsetPosition, inset]);
  useIsoLayoutEffect(() => {
    if (inset) {
      getInsetPosition();
    }
  }, [getInsetPosition, inset, thumbValuePercent]);
  useIsoLayoutEffect(() => {
    if (!inset) {
      return void 0;
    }
    const control = controlRef.current;
    const thumb = thumbRef.current;
    if (!control || !thumb) {
      return void 0;
    }
    const ResizeObserverCtor = getWindow(control).ResizeObserver;
    if (typeof ResizeObserverCtor !== "function") {
      return void 0;
    }
    const resizeObserver = new ResizeObserverCtor(getInsetPosition);
    resizeObserver.observe(control);
    resizeObserver.observe(thumb);
    return () => {
      resizeObserver.disconnect();
    };
  }, [controlRef, getInsetPosition, inset]);
  const startEdge = vertical ? "bottom" : "insetInlineStart";
  const crossOffsetProperty = vertical ? "left" : "top";
  let zIndex;
  if (range) {
    if (activeIndex === index6) {
      zIndex = 2;
    } else if (safeLastUsedThumbIndex === index6) {
      zIndex = 1;
    }
  } else if (activeIndex === index6) {
    zIndex = 1;
  }
  let thumbStyle;
  if (!inset && !Number.isFinite(thumbValuePercent)) {
    thumbStyle = visuallyHidden;
  } else {
    thumbStyle = {
      position: "absolute",
      [startEdge]: inset ? "var(--position)" : `${thumbValuePercent}%`,
      [crossOffsetProperty]: "50%",
      translate: `${(vertical || !rtl ? -1 : 1) * 50}% ${(vertical ? 1 : -1) * 50}%`,
      zIndex,
      ...inset && {
        ["--position"]: `${positionPercent ?? 0}%`,
        visibility: renderBeforeHydration && isHydrating || positionPercent === void 0 ? "hidden" : void 0
      }
    };
  }
  let cssWritingMode;
  if (vertical) {
    cssWritingMode = rtl ? "vertical-rl" : "vertical-lr";
  }
  const ariaLabel = typeof getAriaLabelProp === "function" ? getAriaLabelProp(index6) : ariaLabelProp;
  const inputProps = mergeProps({
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledByProp ?? (ariaLabel == null ? labelId : void 0),
    "aria-describedby": ariaDescribedByProp,
    "aria-orientation": orientation19,
    "aria-valuenow": thumbValue,
    "aria-valuetext": typeof getAriaValueTextProp === "function" ? getAriaValueTextProp(formatNumber(thumbValue, locale, format), thumbValue, index6) : ariaValueTextProp ?? getDefaultAriaValueText(sliderValues, index6, format, locale),
    disabled: disabled39,
    form,
    id: inputId,
    max,
    min,
    name,
    onChange(event) {
      handleInputChange(event.currentTarget.valueAsNumber, index6, event);
    },
    onFocus(event) {
      const isRestoringFocusVisible = restoringFocusVisibleRef.current;
      restoringFocusVisibleRef.current = false;
      setActive(index6);
      setFocused(true);
      if (isRestoringFocusVisible) {
        event.stopPropagation();
      }
    },
    onBlur(event) {
      if (restoringFocusVisibleRef.current) {
        event.stopPropagation();
        return;
      }
      setActive(-1);
      if (thumbRefs.current.some((thumb) => contains(thumb, event.relatedTarget))) {
        return;
      }
      setTouched(true);
      setFocused(false);
      if (validationMode === "onBlur") {
        validation.commit(getSliderValue(thumbValue, index6, min, max, isArrayValue, sliderValues));
      }
    },
    onKeyDown(event) {
      if (event.defaultPrevented) {
        return;
      }
      if (!ALL_KEYS.has(event.key)) {
        return;
      }
      if (COMPOSITE_KEYS.has(event.key)) {
        event.stopPropagation();
      }
      let newValue = null;
      let direction2 = 0;
      let increment = event.shiftKey ? largeStep : step;
      const roundedValue = roundValueToStep(thumbValue, step, min);
      switch (event.key) {
        case ARROW_UP:
          direction2 = 1;
          break;
        case ARROW_RIGHT:
          direction2 = rtl ? -1 : 1;
          break;
        case ARROW_DOWN:
          direction2 = -1;
          break;
        case ARROW_LEFT:
          direction2 = rtl ? 1 : -1;
          break;
        case PAGE_UP:
          increment = largeStep;
          direction2 = 1;
          break;
        case PAGE_DOWN:
          increment = largeStep;
          direction2 = -1;
          break;
        case END:
          newValue = range && Number.isFinite(sliderValues[index6 + 1]) ? sliderValues[index6 + 1] - step * minStepsBetweenValues : max;
          break;
        case HOME:
          newValue = range && Number.isFinite(sliderValues[index6 - 1]) ? sliderValues[index6 - 1] + step * minStepsBetweenValues : min;
          break;
        default:
          break;
      }
      if (direction2 !== 0) {
        newValue = getNewValue(roundedValue, increment, direction2, min, max);
      }
      if (newValue !== null) {
        const input = event.currentTarget;
        if (!matchesFocusVisible(input)) {
          restoringFocusVisibleRef.current = true;
          input.blur();
          input.focus({
            preventScroll: true,
            // Show `:focus-visible` after keyboard interaction, even if the
            // thumb was previously focused by a pointer.
            focusVisible: true
          });
        }
        handleInputChange(newValue, index6, event);
        event.preventDefault();
      }
    },
    step,
    style: {
      ...visuallyHidden,
      // So that VoiceOver's focus indicator matches the thumb's dimensions
      width: "100%",
      height: "100%",
      writingMode: cssWritingMode
    },
    tabIndex: tabIndexProp,
    type: "range",
    value: thumbValue ?? ""
  }, (props) => validation.getValidationProps(disabled39, props), {
    onFocus: handleFocusProp,
    onBlur: handleBlurProp,
    onKeyDown: onKeyDownProp
  });
  const mergedInputRef = useMergedRefs(inputRef, validation.inputRef, inputRefProp);
  const element = useRenderElement("div", componentProps, {
    state,
    ref: [forwardedRef, listItemRef, thumbRef],
    props: [{
      [index5]: index6,
      children: (0, import_jsx_runtime54.jsxs)(React144.Fragment, {
        children: [childrenProp, (0, import_jsx_runtime54.jsx)("input", {
          ref: mergedInputRef,
          ...inputProps,
          suppressHydrationWarning: true
        }), inset && last && renderBeforeHydration && (_PrehydrationScript || (_PrehydrationScript = (0, import_jsx_runtime54.jsx)(PrehydrationScript, {
          script
        })))]
      }),
      id,
      onPointerDown(event) {
        if (disabled39) {
          return;
        }
        pressedThumbIndexRef.current = index6;
        const midpoint = getMidpoint(event.currentTarget, vertical);
        pressedThumbCenterOffsetRef.current = (vertical ? event.clientY : event.clientX) - midpoint;
      },
      style: thumbStyle,
      suppressHydrationWarning: renderBeforeHydration || void 0
    }, elementProps],
    stateAttributesMapping: sliderStateAttributesMapping
  });
  return element;
});
if (true) SliderThumb.displayName = "SliderThumb";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/indicator/SliderIndicator.mjs
var React145 = __toESM(require_react(), 1);
function getIndicatorStyles(vertical, range, inset, start, end, forceHidden) {
  const styles = {
    visibility: forceHidden || inset && (start === void 0 || range && end === void 0) ? "hidden" : void 0,
    position: vertical ? "absolute" : "relative",
    [vertical ? "width" : "height"]: "inherit"
  };
  let startValue = `${start ?? 0}%`;
  let sizeValue = `${(end ?? 0) - (start ?? 0)}%`;
  if (inset) {
    styles["--start-position"] = startValue;
    startValue = "var(--start-position)";
    if (range) {
      styles["--relative-size"] = sizeValue;
      sizeValue = "var(--relative-size)";
    }
  }
  styles[vertical ? "bottom" : "insetInlineStart"] = range ? startValue : 0;
  styles[vertical ? "height" : "width"] = range ? sizeValue : startValue;
  return styles;
}
var SliderIndicator = React145.forwardRef(function SliderIndicator2(componentProps, forwardedRef) {
  const {
    render,
    className,
    style: styleProp,
    ...elementProps
  } = componentProps;
  const {
    indicatorPosition,
    inset,
    max,
    min,
    orientation: orientation19,
    renderBeforeHydration,
    state,
    values
  } = useSliderRootContext();
  const isHydrating = useIsHydrating();
  const vertical = orientation19 === "vertical";
  const range = values.length > 1;
  const style = getIndicatorStyles(vertical, range, inset, inset ? indicatorPosition[0] : valueToPercent(values[0], min, max), inset ? indicatorPosition[1] : valueToPercent(values[values.length - 1], min, max), inset && renderBeforeHydration && isHydrating);
  const element = useRenderElement("div", componentProps, {
    state,
    ref: forwardedRef,
    props: [{
      ["data-base-ui-slider-indicator"]: renderBeforeHydration ? "" : void 0,
      style,
      suppressHydrationWarning: renderBeforeHydration || void 0
    }, elementProps],
    stateAttributesMapping: sliderStateAttributesMapping
  });
  return element;
});
if (true) SliderIndicator.displayName = "SliderIndicator";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/root/SliderRootDataAttributes.mjs
var SliderRootDataAttributes_exports = {};
__export(SliderRootDataAttributes_exports, {
  dirty: () => dirty16,
  disabled: () => disabled28,
  dragging: () => dragging2,
  focused: () => focused16,
  invalid: () => invalid16,
  orientation: () => orientation7,
  touched: () => touched16,
  valid: () => valid16
});
var dragging2 = "data-dragging";
var orientation7 = "data-orientation";
var disabled28 = "data-disabled";
var valid16 = "data-valid";
var invalid16 = "data-invalid";
var touched16 = "data-touched";
var dirty16 = "data-dirty";
var focused16 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/value/SliderValueDataAttributes.mjs
var SliderValueDataAttributes_exports = {};
__export(SliderValueDataAttributes_exports, {
  dirty: () => dirty17,
  disabled: () => disabled29,
  dragging: () => dragging3,
  focused: () => focused17,
  invalid: () => invalid17,
  orientation: () => orientation8,
  touched: () => touched17,
  valid: () => valid17
});
var dragging3 = "data-dragging";
var orientation8 = "data-orientation";
var disabled29 = "data-disabled";
var valid17 = "data-valid";
var invalid17 = "data-invalid";
var touched17 = "data-touched";
var dirty17 = "data-dirty";
var focused17 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/control/SliderControlDataAttributes.mjs
var SliderControlDataAttributes_exports = {};
__export(SliderControlDataAttributes_exports, {
  dirty: () => dirty18,
  disabled: () => disabled30,
  dragging: () => dragging4,
  focused: () => focused18,
  invalid: () => invalid18,
  orientation: () => orientation9,
  touched: () => touched18,
  valid: () => valid18
});
var dragging4 = "data-dragging";
var orientation9 = "data-orientation";
var disabled30 = "data-disabled";
var valid18 = "data-valid";
var invalid18 = "data-invalid";
var touched18 = "data-touched";
var dirty18 = "data-dirty";
var focused18 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/track/SliderTrackDataAttributes.mjs
var SliderTrackDataAttributes_exports = {};
__export(SliderTrackDataAttributes_exports, {
  dirty: () => dirty19,
  disabled: () => disabled31,
  dragging: () => dragging5,
  focused: () => focused19,
  invalid: () => invalid19,
  orientation: () => orientation10,
  touched: () => touched19,
  valid: () => valid19
});
var dragging5 = "data-dragging";
var orientation10 = "data-orientation";
var disabled31 = "data-disabled";
var valid19 = "data-valid";
var invalid19 = "data-invalid";
var touched19 = "data-touched";
var dirty19 = "data-dirty";
var focused19 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/slider/indicator/SliderIndicatorDataAttributes.mjs
var SliderIndicatorDataAttributes_exports = {};
__export(SliderIndicatorDataAttributes_exports, {
  dirty: () => dirty20,
  disabled: () => disabled32,
  dragging: () => dragging6,
  focused: () => focused20,
  invalid: () => invalid20,
  orientation: () => orientation11,
  touched: () => touched20,
  valid: () => valid20
});
var dragging6 = "data-dragging";
var orientation11 = "data-orientation";
var disabled32 = "data-disabled";
var valid20 = "data-valid";
var invalid20 = "data-invalid";
var touched20 = "data-touched";
var dirty20 = "data-dirty";
var focused20 = "data-focused";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toggle/Toggle.mjs
var React147 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toggle-group/ToggleGroupContext.mjs
var React146 = __toESM(require_react(), 1);
var ToggleGroupContext = React146.createContext(void 0);
if (true) ToggleGroupContext.displayName = "ToggleGroupContext";
function useToggleGroupContext() {
  return React146.useContext(ToggleGroupContext);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toggle/Toggle.mjs
var import_jsx_runtime55 = __toESM(require_jsx_runtime(), 1);
var Toggle = React147.forwardRef(function Toggle2(componentProps, forwardedRef) {
  const {
    className,
    defaultPressed = false,
    disabled: disabledProp = false,
    form,
    // never participates in form validation
    onPressedChange,
    pressed: pressedProp,
    render,
    type,
    // cannot change button type
    value: valueProp,
    nativeButton = true,
    style,
    ...elementProps
  } = componentProps;
  const value = useBaseUiId(valueProp || void 0);
  const groupContext = useToggleGroupContext();
  const groupValue = (groupContext == null ? void 0 : groupContext.value) ?? [];
  const disabled39 = (disabledProp || (groupContext == null ? void 0 : groupContext.disabled)) ?? false;
  if (true) {
    React147.useEffect(() => {
      if (groupContext && valueProp === void 0 && groupContext.isValueInitialized) {
        error("A `<Toggle>` component rendered in a `<ToggleGroup>` has no explicit `value` prop.", "This will cause issues between the Toggle Group and Toggle values.", "Provide the `<Toggle>` with a `value` prop matching the `<ToggleGroup>` values prop type.");
      }
    }, [groupContext, valueProp, groupContext == null ? void 0 : groupContext.isValueInitialized]);
  }
  const [pressed8, setPressedState] = useControlled({
    controlled: groupContext ? value !== void 0 && groupValue.indexOf(value) > -1 : pressedProp,
    default: defaultPressed,
    name: "Toggle",
    state: "pressed"
  });
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    disabled: disabled39,
    native: nativeButton
  });
  const state = {
    disabled: disabled39,
    pressed: pressed8
  };
  const refs = [buttonRef, forwardedRef];
  const props = [{
    "aria-pressed": pressed8,
    onClick(event) {
      var _a;
      const nextPressed = !pressed8;
      const details = createChangeEventDetails(reason_parts_exports.none, event.nativeEvent);
      onPressedChange == null ? void 0 : onPressedChange(nextPressed, details);
      if (details.isCanceled) {
        return;
      }
      if (value) {
        (_a = groupContext == null ? void 0 : groupContext.setGroupValue) == null ? void 0 : _a.call(groupContext, value, nextPressed, details);
      }
      if (details.isCanceled) {
        return;
      }
      setPressedState(nextPressed);
    }
  }, elementProps, getButtonProps];
  const element = useRenderElement("button", componentProps, {
    enabled: !groupContext,
    state,
    ref: refs,
    props
  });
  const itemMetadata = React147.useMemo(() => ({
    disabled: disabled39,
    focusableWhenDisabled: false
  }), [disabled39]);
  if (groupContext) {
    return (0, import_jsx_runtime55.jsx)(CompositeItem, {
      tag: "button",
      render,
      className,
      style,
      metadata: itemMetadata,
      state,
      refs,
      props
    });
  }
  return element;
});
if (true) Toggle.displayName = "Toggle";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toggle/ToggleDataAttributes.mjs
var ToggleDataAttributes_exports = {};
__export(ToggleDataAttributes_exports, {
  disabled: () => disabled33,
  pressed: () => pressed7
});
var pressed7 = "data-pressed";
var disabled33 = "data-disabled";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toggle-group/ToggleGroup.mjs
var React149 = __toESM(require_react(), 1);

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toolbar/group/ToolbarGroupContext.mjs
var React148 = __toESM(require_react(), 1);
var ToolbarGroupContext = React148.createContext(void 0);
if (true) ToolbarGroupContext.displayName = "ToolbarGroupContext";
function useToolbarGroupContext() {
  return React148.useContext(ToolbarGroupContext);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toggle-group/ToggleGroup.mjs
var import_jsx_runtime56 = __toESM(require_jsx_runtime(), 1);
var ToggleGroup = React149.forwardRef(function ToggleGroup2(componentProps, forwardedRef) {
  const {
    defaultValue: defaultValueProp,
    disabled: disabledProp = false,
    loopFocus = true,
    onValueChange,
    orientation: orientation19 = "horizontal",
    multiple: multiple2 = false,
    value: valueProp,
    className,
    render,
    style,
    ...elementProps
  } = componentProps;
  const toolbarContext = useToolbarRootContext(true);
  const toolbarGroupContext = useToolbarGroupContext();
  const defaultValue = defaultValueProp ?? EMPTY_ARRAY;
  const isValueInitialized = valueProp !== void 0 || defaultValueProp !== void 0;
  const disabled39 = ((toolbarContext == null ? void 0 : toolbarContext.disabled) ?? false) || ((toolbarGroupContext == null ? void 0 : toolbarGroupContext.disabled) ?? false) || disabledProp;
  const [groupValue, setValueState] = useControlled({
    controlled: valueProp,
    default: defaultValue,
    name: "ToggleGroup",
    state: "value"
  });
  const setGroupValue = useStableCallback((newValue, nextPressed, eventDetails) => {
    let newGroupValue;
    if (multiple2) {
      newGroupValue = groupValue.slice();
      if (nextPressed) {
        newGroupValue.push(newValue);
      } else {
        newGroupValue.splice(groupValue.indexOf(newValue), 1);
      }
    } else {
      newGroupValue = nextPressed ? [newValue] : [];
    }
    onValueChange == null ? void 0 : onValueChange(newGroupValue, eventDetails);
    if (eventDetails.isCanceled) {
      return;
    }
    setValueState(newGroupValue);
  });
  const state = {
    disabled: disabled39,
    multiple: multiple2,
    orientation: orientation19
  };
  const contextValue = React149.useMemo(() => ({
    disabled: disabled39,
    setGroupValue,
    value: groupValue,
    isValueInitialized
  }), [disabled39, setGroupValue, groupValue, isValueInitialized]);
  const defaultProps = {
    role: "group"
  };
  const element = useRenderElement("div", componentProps, {
    enabled: Boolean(toolbarContext),
    state,
    ref: forwardedRef,
    props: [defaultProps, elementProps]
  });
  return (0, import_jsx_runtime56.jsx)(ToggleGroupContext.Provider, {
    value: contextValue,
    children: toolbarContext ? element : (0, import_jsx_runtime56.jsx)(CompositeRoot, {
      render,
      className,
      style,
      state,
      refs: [forwardedRef],
      props: [defaultProps, elementProps],
      loopFocus,
      enableHomeAndEndKeys: true,
      orientation: orientation19
    })
  });
});
if (true) ToggleGroup.displayName = "ToggleGroup";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toggle-group/ToggleGroupDataAttributes.mjs
var ToggleGroupDataAttributes_exports = {};
__export(ToggleGroupDataAttributes_exports, {
  disabled: () => disabled34,
  multiple: () => multiple,
  orientation: () => orientation12
});
var disabled34 = "data-disabled";
var orientation12 = "data-orientation";
var multiple = "data-multiple";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toolbar/index.parts.mjs
var index_parts_exports15 = {};
__export(index_parts_exports15, {
  Button: () => ToolbarButton,
  Group: () => ToolbarGroup,
  Input: () => ToolbarInput,
  Link: () => ToolbarLink,
  Root: () => ToolbarRoot,
  Separator: () => ToolbarSeparator
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toolbar/separator/ToolbarSeparator.mjs
var React150 = __toESM(require_react(), 1);
var import_jsx_runtime57 = __toESM(require_jsx_runtime(), 1);
var ToolbarSeparator = React150.forwardRef(function ToolbarSeparator2(props, forwardedRef) {
  const context = useToolbarRootContext();
  const orientation19 = context.orientation === "vertical" ? "horizontal" : "vertical";
  return (0, import_jsx_runtime57.jsx)(Separator, {
    orientation: orientation19,
    ...props,
    ref: forwardedRef
  });
});
if (true) ToolbarSeparator.displayName = "ToolbarSeparator";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toolbar/root/ToolbarRoot.mjs
var React151 = __toESM(require_react(), 1);
var import_jsx_runtime58 = __toESM(require_jsx_runtime(), 1);
var ToolbarRoot = React151.forwardRef(function ToolbarRoot2(componentProps, forwardedRef) {
  const {
    disabled: disabled39 = false,
    loopFocus,
    orientation: orientation19 = "horizontal",
    className,
    render,
    style,
    ...elementProps
  } = componentProps;
  const [itemMap, setItemMap] = React151.useState(() => /* @__PURE__ */ new Map());
  const disabledIndices = React151.useMemo(() => {
    const output = [];
    for (const itemMetadata of itemMap.values()) {
      if (itemMetadata.disabled && !itemMetadata.focusableWhenDisabled) {
        output.push(itemMetadata.index);
      }
    }
    return output;
  }, [itemMap]);
  const toolbarRootContext = React151.useMemo(() => ({
    disabled: disabled39,
    orientation: orientation19
  }), [disabled39, orientation19]);
  const state = {
    disabled: disabled39,
    orientation: orientation19
  };
  const defaultProps = {
    "aria-orientation": orientation19,
    role: "toolbar"
  };
  return (0, import_jsx_runtime58.jsx)(ToolbarRootContext.Provider, {
    value: toolbarRootContext,
    children: (0, import_jsx_runtime58.jsx)(CompositeRoot, {
      render,
      className,
      style,
      state,
      refs: [forwardedRef],
      props: [defaultProps, elementProps],
      disabledIndices,
      loopFocus,
      onMapChange: setItemMap,
      orientation: orientation19
    })
  });
});
if (true) ToolbarRoot.displayName = "ToolbarRoot";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toolbar/group/ToolbarGroup.mjs
var React152 = __toESM(require_react(), 1);
var import_jsx_runtime59 = __toESM(require_jsx_runtime(), 1);
var ToolbarGroup = React152.forwardRef(function ToolbarGroup2(componentProps, forwardedRef) {
  const {
    className,
    disabled: disabledProp = false,
    render,
    style,
    ...elementProps
  } = componentProps;
  const {
    orientation: orientation19,
    disabled: toolbarDisabled
  } = useToolbarRootContext();
  const disabled39 = toolbarDisabled || disabledProp;
  const contextValue = React152.useMemo(() => ({
    disabled: disabled39
  }), [disabled39]);
  const state = {
    disabled: disabled39,
    orientation: orientation19
  };
  const element = useRenderElement("div", componentProps, {
    state,
    ref: forwardedRef,
    props: [{
      role: "group"
    }, elementProps]
  });
  return (0, import_jsx_runtime59.jsx)(ToolbarGroupContext.Provider, {
    value: contextValue,
    children: element
  });
});
if (true) ToolbarGroup.displayName = "ToolbarGroup";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toolbar/button/ToolbarButton.mjs
var React153 = __toESM(require_react(), 1);
var import_jsx_runtime60 = __toESM(require_jsx_runtime(), 1);
var ToolbarButton = React153.forwardRef(function ToolbarButton2(componentProps, forwardedRef) {
  const {
    className,
    disabled: disabledProp = false,
    focusableWhenDisabled = true,
    render,
    nativeButton,
    style,
    ...elementProps
  } = componentProps;
  const {
    disabled: toolbarDisabled,
    orientation: orientation19
  } = useToolbarRootContext();
  const groupContext = useToolbarGroupContext();
  const disabled39 = toolbarDisabled || ((groupContext == null ? void 0 : groupContext.disabled) ?? false) || disabledProp;
  const itemMetadata = React153.useMemo(() => ({
    disabled: disabled39,
    focusableWhenDisabled
  }), [disabled39, focusableWhenDisabled]);
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    disabled: disabled39,
    focusableWhenDisabled,
    native: nativeButton
  });
  const state = {
    disabled: disabled39,
    orientation: orientation19,
    focusable: focusableWhenDisabled
  };
  return (0, import_jsx_runtime60.jsx)(CompositeItem, {
    tag: "button",
    render,
    className,
    style,
    metadata: itemMetadata,
    state,
    refs: [forwardedRef, buttonRef],
    props: [
      elementProps,
      // When a render prop is provided (typically another Base UI component
      // like Menu.Trigger), forward `disabled` so the rendered component can
      // derive its own disabled state. For the default toolbar button, avoid
      // forwarding a React `disabled` prop so focusable disabled buttons remain
      // hoverable for interactions like tooltips.
      // TODO: follow up after https://github.com/mui/base-ui/issues/1976#issuecomment-2916905663
      render ? {
        disabled: disabled39
      } : EMPTY_OBJECT,
      getButtonProps
    ]
  });
});
if (true) ToolbarButton.displayName = "ToolbarButton";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toolbar/link/ToolbarLink.mjs
var React154 = __toESM(require_react(), 1);
var import_jsx_runtime61 = __toESM(require_jsx_runtime(), 1);
var TOOLBAR_LINK_METADATA = {
  // Links cannot be disabled, but they still occupy a focusable composite item slot.
  disabled: false,
  focusableWhenDisabled: true
};
var ToolbarLink = React154.forwardRef(function ToolbarLink2(componentProps, forwardedRef) {
  const {
    className,
    render,
    style,
    ...elementProps
  } = componentProps;
  const {
    orientation: orientation19
  } = useToolbarRootContext();
  const state = {
    orientation: orientation19
  };
  return (0, import_jsx_runtime61.jsx)(CompositeItem, {
    tag: "a",
    render,
    className,
    style,
    metadata: TOOLBAR_LINK_METADATA,
    state,
    refs: [forwardedRef],
    props: [elementProps]
  });
});
if (true) ToolbarLink.displayName = "ToolbarLink";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toolbar/input/ToolbarInput.mjs
var React155 = __toESM(require_react(), 1);
var import_jsx_runtime62 = __toESM(require_jsx_runtime(), 1);
var ToolbarInput = React155.forwardRef(function ToolbarInput2(componentProps, forwardedRef) {
  const {
    className,
    focusableWhenDisabled = true,
    render,
    disabled: disabledProp = false,
    style,
    ...elementProps
  } = componentProps;
  const {
    disabled: toolbarDisabled,
    orientation: orientation19
  } = useToolbarRootContext();
  const groupContext = useToolbarGroupContext();
  const disabled39 = toolbarDisabled || ((groupContext == null ? void 0 : groupContext.disabled) ?? false) || disabledProp;
  const itemMetadata = React155.useMemo(() => ({
    disabled: disabled39,
    focusableWhenDisabled
  }), [disabled39, focusableWhenDisabled]);
  const {
    props: focusableWhenDisabledProps
  } = useFocusableWhenDisabled({
    composite: true,
    disabled: disabled39,
    focusableWhenDisabled,
    isNativeButton: false
  });
  const state = {
    disabled: disabled39,
    orientation: orientation19,
    focusable: focusableWhenDisabled
  };
  const preventWhenDisabled = (event) => {
    if (disabled39) {
      event.preventDefault();
    }
  };
  const defaultProps = {
    onClick: preventWhenDisabled,
    onPointerDown: preventWhenDisabled
  };
  return (0, import_jsx_runtime62.jsx)(CompositeItem, {
    tag: "input",
    render,
    className,
    style,
    metadata: itemMetadata,
    state,
    refs: [forwardedRef],
    props: [defaultProps, elementProps, focusableWhenDisabledProps]
  });
});
if (true) ToolbarInput.displayName = "ToolbarInput";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toolbar/separator/ToolbarSeparatorDataAttributes.mjs
var ToolbarSeparatorDataAttributes_exports = {};
__export(ToolbarSeparatorDataAttributes_exports, {
  orientation: () => orientation13
});
var orientation13 = "data-orientation";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toolbar/root/ToolbarRootDataAttributes.mjs
var ToolbarRootDataAttributes_exports = {};
__export(ToolbarRootDataAttributes_exports, {
  disabled: () => disabled35,
  orientation: () => orientation14
});
var disabled35 = "data-disabled";
var orientation14 = "data-orientation";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toolbar/group/ToolbarGroupDataAttributes.mjs
var ToolbarGroupDataAttributes_exports = {};
__export(ToolbarGroupDataAttributes_exports, {
  disabled: () => disabled36,
  orientation: () => orientation15
});
var disabled36 = "data-disabled";
var orientation15 = "data-orientation";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toolbar/button/ToolbarButtonDataAttributes.mjs
var ToolbarButtonDataAttributes_exports = {};
__export(ToolbarButtonDataAttributes_exports, {
  disabled: () => disabled37,
  focusable: () => focusable,
  orientation: () => orientation16
});
var disabled37 = "data-disabled";
var orientation16 = "data-orientation";
var focusable = "data-focusable";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toolbar/link/ToolbarLinkDataAttributes.mjs
var ToolbarLinkDataAttributes_exports = {};
__export(ToolbarLinkDataAttributes_exports, {
  orientation: () => orientation17
});
var orientation17 = "data-orientation";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toolbar/input/ToolbarInputDataAttributes.mjs
var ToolbarInputDataAttributes_exports = {};
__export(ToolbarInputDataAttributes_exports, {
  disabled: () => disabled38,
  focusable: () => focusable2,
  orientation: () => orientation18
});
var disabled38 = "data-disabled";
var orientation18 = "data-orientation";
var focusable2 = "data-focusable";

export {
  index_parts_exports
};
/*! Bundled license information:

@base-ui/react/index.mjs:
  (**
   * @base-ui/react v1.9.0
   *
   * @license MIT
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
//# sourceMappingURL=chunk-7Y2XAHST.js.map
