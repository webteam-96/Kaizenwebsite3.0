/* Icon element "bank" — 96×96 frame, see _shapes.js and illus.js. */
const { icon } = require("./_shapes");
module.exports = icon("bank", [
  { color: "navy", prims: [["polygon", [[12, 36], [48, 14], [84, 36]]]] },
  { color: "light", prims: [["line", 26, 48, 26, 70], ["line", 48, 48, 48, 70], ["line", 70, 48, 70, 70]] },
  { color: "red", prims: [["line", 14, 82, 82, 82]] },
]);
