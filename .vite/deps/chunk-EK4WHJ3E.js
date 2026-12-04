import {
  useFloatingPortalNode
} from "./chunk-OW2RBYZA.js";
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
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@base-ui+react@1.9.0_@date-fns+tz@1.5.0_@types+react@19.3.3_date-fns@4.4.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/FloatingPortalLite.mjs
var React = __toESM(require_react(), 1);
var ReactDOM = __toESM(require_react_dom(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var FloatingPortalLite = React.forwardRef(function FloatingPortalLite2(componentProps, forwardedRef) {
  const {
    children,
    container,
    className,
    render,
    style,
    ...elementProps
  } = componentProps;
  const {
    node: portalNode,
    subtree: portalSubtree
  } = useFloatingPortalNode({
    container,
    ref: forwardedRef,
    componentProps,
    elementProps
  });
  if (!portalSubtree && !portalNode) {
    return null;
  }
  return (0, import_jsx_runtime.jsxs)(React.Fragment, {
    children: [portalSubtree, portalNode && ReactDOM.createPortal(children, portalNode)]
  });
});
if (true) FloatingPortalLite.displayName = "FloatingPortalLite";

export {
  FloatingPortalLite
};
//# sourceMappingURL=chunk-EK4WHJ3E.js.map
