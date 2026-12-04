import {
  DialogBackdrop,
  DialogBackdropDataAttributes_exports,
  DialogClose,
  DialogCloseDataAttributes_exports,
  DialogDescription,
  DialogHandle,
  DialogPopup,
  DialogPopupCssVars_exports,
  DialogPopupDataAttributes_exports,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
  DialogViewportDataAttributes_exports,
  useRenderDialogRoot
} from "./chunk-JPU6OTG4.js";
import {
  CommonTriggerDataAttributes_exports
} from "./chunk-TIW5G2LZ.js";
import {
  __export
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/alert-dialog/index.parts.mjs
var index_parts_exports = {};
__export(index_parts_exports, {
  Backdrop: () => DialogBackdrop,
  Close: () => DialogClose,
  Description: () => DialogDescription,
  Handle: () => AlertDialogHandle,
  Popup: () => DialogPopup,
  Portal: () => DialogPortal,
  Root: () => AlertDialogRoot,
  Title: () => DialogTitle,
  Trigger: () => AlertDialogTrigger,
  Viewport: () => DialogViewport,
  createHandle: () => createAlertDialogHandle
});

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/alert-dialog/root/AlertDialogRoot.mjs
function AlertDialogRoot(props) {
  return useRenderDialogRoot("alert-dialog", props);
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/alert-dialog/trigger/AlertDialogTrigger.mjs
var AlertDialogTrigger = DialogTrigger;

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/alert-dialog/handle.mjs
var AlertDialogHandle = class extends DialogHandle {
};
function createAlertDialogHandle() {
  return new AlertDialogHandle();
}

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/alert-dialog/trigger/AlertDialogTriggerDataAttributes.mjs
var AlertDialogTriggerDataAttributes_exports = {};
__export(AlertDialogTriggerDataAttributes_exports, {
  disabled: () => disabled,
  popupOpen: () => popupOpen
});
var disabled = "data-disabled";
var popupOpen = CommonTriggerDataAttributes_exports.popupOpen;

export {
  index_parts_exports,
  AlertDialogTriggerDataAttributes_exports
};
//# sourceMappingURL=chunk-Y447CCHF.js.map
