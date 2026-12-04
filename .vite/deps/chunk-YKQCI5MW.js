import {
  isReactVersionAtLeast
} from "./chunk-A24SJTFL.js";

// node_modules/.pnpm/@base-ui+utils@0.5.0_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/inertValue.mjs
function inertValue(value) {
  if (isReactVersionAtLeast(19)) {
    return value;
  }
  return value ? "true" : void 0;
}

export {
  inertValue
};
//# sourceMappingURL=chunk-YKQCI5MW.js.map
