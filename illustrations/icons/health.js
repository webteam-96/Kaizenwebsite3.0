/* Icon element "health" — 96×96 frame, see _shapes.js and illus.js. */
const { icon } = require("./_shapes");
module.exports = icon("health", [
  { color: "navy", prims: [["rect", 12, 14, 72, 70, 12]] },
  { color: "red", prims: [["line", 48, 30, 48, 68], ["line", 29, 49, 67, 49]] },
]);
