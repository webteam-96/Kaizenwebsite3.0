/* Icon element "bus" — 96×96 frame, see _shapes.js and illus.js. */
const { icon } = require("./_shapes");
module.exports = icon("bus", [
  { color: "navy", prims: [["rect", 16, 14, 64, 60, 10]] },
  { color: "light", prims: [["line", 28, 30, 68, 30], ["line", 28, 44, 68, 44]] },
  { color: "red", prims: [["dot", 30, 60], ["dot", 66, 60]] },
  { color: "blue", prims: [["line", 26, 86, 36, 86], ["line", 60, 86, 70, 86]] },
]);
