/* Icon element "dish" — 96×96 frame, see _shapes.js and illus.js. */
const { icon } = require("./_shapes");
module.exports = icon("dish", [
  { color: "navy", prims: [["arc", 48, 66, 34, 180, 360], ["line", 10, 78, 86, 78]] },
  { color: "red", prims: [["circle", 48, 24, 6]] },
  { color: "light", prims: [["arc", 48, 66, 20, 195, 270]] },
]);
