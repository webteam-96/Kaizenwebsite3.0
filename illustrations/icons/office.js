/* Icon element "office" — 96×96 frame, see _shapes.js and illus.js. */
const { icon } = require("./_shapes");
module.exports = icon("office", [
  { color: "navy", prims: [["poly", [[20, 84], [20, 14], [56, 14], [56, 84]]], ["line", 10, 84, 86, 84]] },
  { color: "blue", prims: [["poly", [[56, 40], [76, 40], [76, 84]]]] },
  { color: "light", prims: [["line", 33, 30, 43, 30], ["line", 33, 46, 43, 46], ["line", 33, 62, 43, 62]] },
  { color: "red", prims: [["dot", 66, 60]] },
]);
