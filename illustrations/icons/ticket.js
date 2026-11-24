/* Icon element "ticket" — 96×96 frame, see _shapes.js and illus.js. */
const { icon } = require("./_shapes");
module.exports = icon("ticket", [
  { color: "navy", prims: [["poly", [[12, 36], [12, 24], [84, 24], [84, 36]]], ["poly", [[12, 60], [12, 72], [84, 72], [84, 60]]], ["arc", 12, 48, 10, -80, 80], ["arc", 84, 48, 10, 100, 260]] },
  { color: "red", prims: [["line", 60, 38, 60, 58]] },
  { color: "light", prims: [["line", 34, 42, 46, 42], ["line", 34, 54, 46, 54]] },
]);
