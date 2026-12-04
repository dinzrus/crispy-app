import {
  require_react
} from "./chunk-CQFHAAHY.js";
import {
  __toESM
} from "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/usePreviousValue.mjs
var React = __toESM(require_react(), 1);
function usePreviousValue(value) {
  const [state, setState] = React.useState({
    current: value,
    previous: null
  });
  if (!Object.is(value, state.current)) {
    setState({
      current: value,
      previous: state.current
    });
  }
  return state.previous;
}

export {
  usePreviousValue
};
//# sourceMappingURL=chunk-65DZRW64.js.map
