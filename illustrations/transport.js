/* Line-art element for the "transport" card (Passenger Transport Management Platform) — an original
   design in the same visual language as the other card elements (see illustrations/transit.js, illus.js).
   720×540 frame. A navy BUS (double floor, light windows, blue destination band, red door) stands on a
   light road; above it a blue ROUTE runs through two stops to a red MAP PIN; confetti. */
module.exports = {
  key: "transport",
  dot: 11,
  pitch: 15,
  groups: [
    // route
    { color: "blue", only: "rest", prims: [["line", 150, 105, 225.5, 105], ["dot", 240, 103], ["dot", 254, 96], ["dot", 266, 86], ["dot", 279, 78], ["line", 352, 75, 518, 75]] },
    { color: "blue", only: "hover", prims: [["line", 142, 105, 232, 105], ["bez", [232, 105], [262, 105], [262, 75], [300, 75]], ["line", 340, 75, 520, 75]] },
    { color: "navy", only: "rest", prims: [["dot", 120, 90], ["dot", 105, 105], ["dot", 120, 120], ["dot", 135, 105], ["dot", 322, 60], ["dot", 307, 75], ["dot", 322, 90], ["dot", 337, 75]] },
    { color: "navy", only: "hover", prims: [["circle", 122, 105, 19], ["circle", 320, 75, 19]] },
    // map pin
    { color: "red", only: "rest", prims: [["dot", 577, 42], ["dot", 562, 46], ["dot", 592, 46], ["dot", 550, 57], ["dot", 604, 57], ["dot", 545, 72], ["dot", 609, 72], ["dot", 548, 87], ["dot", 606, 87], ["dot", 556, 101], ["dot", 598, 101], ["dot", 566, 114], ["dot", 588, 114], ["dot", 577, 127]] },
    { color: "red", only: "hover", prims: [["arc", 577, 75, 33, 160, 380], ["bez", [546, 86], [552, 104], [566, 116], [577, 132]], ["bez", [608, 86], [602, 104], [588, 116], [577, 132]]] },
    { color: "darkred", only: "rest", prims: [["dot", 570, 75], ["dot", 584, 75]] },
    { color: "darkred", only: "hover", prims: [["circle", 577, 75, 10]] },
    // bus body
    { color: "navy", only: "rest", prims: [
      ["line", 135, 165, 585.5, 165], ["dot", 120, 180], ["dot", 600, 172], ["dot", 610, 185],
      ["line", 105, 195, 105, 375.5], ["line", 615, 200, 615, 375.5],
      ["line", 120, 390, 165.5, 390], ["line", 285, 390, 435.5, 390], ["line", 555, 390, 600.5, 390],
    ] },
    { color: "navy", only: "hover", prims: [["poly", [[168, 390], [117, 390], [105, 378], [105, 190], [130, 165], [588, 165], [606, 182], [615, 220], [615, 378], [603, 390], [553, 390]]], ["line", 283, 390, 437, 390]] },
    // bus: lower band (second row)
    { color: "blue", only: "rest", prims: [["line", 120, 375, 165.5, 375], ["line", 285, 375, 390.5, 375], ["line", 555, 375, 600.5, 375]] },
    // destination band
    { color: "blue", only: "rest", prims: [["line", 135, 180, 585.5, 180], ["line", 120, 195, 600.5, 195]] },
    { color: "blue", only: "hover", prims: [["line", 135, 190, 590, 190]] },
    // windows
    { color: "light", only: "rest", prims: [
      ["line", 135, 225, 195.5, 225], ["line", 135, 240, 195.5, 240], ["line", 135, 255, 195.5, 255], ["line", 135, 270, 195.5, 270],
      ["line", 225, 225, 285.5, 225], ["line", 225, 240, 285.5, 240], ["line", 225, 255, 285.5, 255], ["line", 225, 270, 285.5, 270],
      ["line", 315, 225, 375.5, 225], ["line", 315, 240, 375.5, 240], ["line", 315, 255, 375.5, 255], ["line", 315, 270, 375.5, 270],
      ["line", 540, 225, 600.5, 225], ["line", 540, 240, 600.5, 240], ["line", 540, 255, 600.5, 255], ["line", 540, 270, 600.5, 270],
    ] },
    { color: "light", only: "hover", prims: [["rect", 132, 218, 68, 60, 8], ["rect", 222, 218, 68, 60, 8], ["rect", 312, 218, 68, 60, 8], ["poly", [[613, 218], [545, 218], [537, 226], [537, 270], [545, 278], [613, 278]]]] },
    { color: "navy", only: "rest", prims: [["line", 210, 225, 210, 270.5], ["line", 300, 225, 300, 270.5]] },
    // door (stops clear of the rear wheel)
    { color: "red", only: "rest", prims: [["line", 420, 225, 495.5, 225], ["line", 405, 225, 405, 375.5], ["line", 510, 225, 510, 330.5], ["line", 450, 240, 450, 330.5], ["line", 465, 240, 465, 330.5]] },
    { color: "red", only: "hover", prims: [["poly", [[405, 386], [405, 228], [415, 218], [500, 218], [510, 228], [510, 334]]], ["line", 457, 218, 457, 334]] },
    // side stripe
    { color: "darkred", prims: [["line", 135, 315, 375.5, 315]] },
    { color: "light", prims: [["line", 135, 345, 165.5, 345], ["line", 300, 345, 375.5, 345]] },
    // head lamp
    { color: "light", only: "rest", prims: [["line", 570, 330, 600.5, 330]] },
    { color: "light", only: "hover", prims: [["line", 572, 330, 598, 330]] },
    // wheels
    { color: "navy", prims: [["circle", 225, 390, 43], ["circle", 495, 390, 43]] },
    { color: "blue", only: "rest", prims: [["circle", 225, 390, 26], ["circle", 495, 390, 26]] },
    { color: "blue", only: "hover", prims: [["circle", 225, 390, 22], ["circle", 495, 390, 22]] },
    { color: "red", prims: [["dot", 225, 390], ["dot", 495, 390]] },
    // road
    { color: "light", prims: [["line", 75, 450, 645.5, 450]] },
    // confetti
    { color: "light", prims: [["dot", 435, 120], ["dot", 660, 135]] },
    { color: "navy", prims: [["dot", 195, 60], ["dot", 660, 300]] },
    { color: "red", prims: [["dot", 400, 30], ["dot", 75, 270]] },
  ],
};
