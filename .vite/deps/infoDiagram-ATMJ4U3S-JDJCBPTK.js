import {
  parse
} from "./chunk-MFQDNYL7.js";
import "./chunk-3QRGSBTK.js";
import {
  selectSvgElement
} from "./chunk-CJH5ZN4I.js";
import "./chunk-EAXIOQ47.js";
import "./chunk-2A6ROK3T.js";
import "./chunk-MZ37JEF5.js";
import "./chunk-4H7TYMS2.js";
import "./chunk-VK6TO6G3.js";
import "./chunk-3V5MFRQD.js";
import "./chunk-OX7LFIEL.js";
import "./chunk-64LIBI3T.js";
import "./chunk-QMQVN6RF.js";
import "./chunk-H6LLINHW.js";
import "./chunk-CPHBJDUT.js";
import "./chunk-TXMX5TSK.js";
import "./chunk-K3YSZHCN.js";
import "./chunk-7QWFP4Q2.js";
import "./chunk-R7TROXCM.js";
import {
  configureSvgSize
} from "./chunk-NCABYZ65.js";
import {
  log
} from "./chunk-RFFHNT4S.js";
import "./chunk-XOX3HLDV.js";
import {
  __name
} from "./chunk-T6ELYHYQ.js";
import "./chunk-SNAQBZPT.js";

// node_modules/.pnpm/mermaid@12.4.1/node_modules/mermaid/dist/chunks/mermaid.core/infoDiagram-ATMJ4U3S.mjs
var parser = {
  parse: __name(async (input) => {
    const ast = await parse("info", input);
    log.debug(ast);
  }, "parse")
};
var DEFAULT_INFO_DB = {
  version: "12.4.1" + (true ? "" : "-tiny")
};
var getVersion = __name(() => DEFAULT_INFO_DB.version, "getVersion");
var db = {
  getVersion
};
var draw = __name((text, id, version) => {
  log.debug("rendering info diagram\n" + text);
  const svg = selectSvgElement(id);
  configureSvgSize(svg, 100, 400, true);
  const group = svg.append("g");
  group.append("text").attr("x", 100).attr("y", 40).attr("class", "version").attr("font-size", 32).style("text-anchor", "middle").text(`v${version}`);
}, "draw");
var renderer = { draw };
var diagram = {
  parser,
  db,
  renderer
};
export {
  diagram
};
//# sourceMappingURL=infoDiagram-ATMJ4U3S-JDJCBPTK.js.map
