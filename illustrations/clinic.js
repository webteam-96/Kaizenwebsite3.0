/* Line-art element for the "clinic" card (Clinic Management System) — an original design in the same
   visual language as the other card elements (see illustrations/transit.js, illus.js).
   720×540 frame. A navy CLIPBOARD holds the patient record: light text rows and a red HEARTBEAT line.
   Beside it a red medical CROSS (double ring at rest) and a blue CAPSULE, half filled; confetti.
   Strokes sit on the 15px lattice, so REST dots line up in rows. */
module.exports = {
  key: "clinic",
  dot: 11,
  pitch: 15,
  groups: [
    // clipboard: board outline
    { color: "navy", only: "rest", prims: [
      ["line", 135, 90, 195.5, 90], ["line", 300, 90, 360.5, 90],
      ["line", 375, 105, 375, 420.5], ["line", 135, 435, 360.5, 435], ["line", 120, 105, 120, 420.5],
    ] },
    { color: "navy", only: "hover", prims: [["poly", [[205, 90], [135, 90], [120, 105], [120, 420], [135, 435], [360, 435], [375, 420], [375, 105], [360, 90], [290, 90]]]] },
    // clipboard: inner ring (sheet)
    { color: "blue", only: "rest", prims: [
      ["line", 135, 120, 135, 405.5], ["line", 150, 420, 345.5, 420], ["line", 360, 120, 360, 405.5],
    ] },
    // clip
    { color: "blue", only: "rest", prims: [
      ["line", 225, 60, 270.5, 60], ["line", 210, 75, 210, 105.5], ["line", 285, 75, 285, 105.5], ["line", 225, 105, 270.5, 105],
      ["line", 225, 90, 270.5, 90],
    ] },
    { color: "blue", only: "hover", prims: [["rect", 207, 62, 81, 48, 12], ["line", 231, 86, 264, 86]] },
    // record: avatar + name rows
    { color: "red", only: "rest", prims: [["dot", 180, 150], ["dot", 165, 165], ["dot", 180, 165], ["dot", 195, 165], ["dot", 180, 180]] },
    { color: "red", only: "hover", prims: [["circle", 180, 164, 19]] },
    { color: "navy", prims: [["line", 225, 150, 330.5, 150]] },
    { color: "light", prims: [["line", 225, 180, 300.5, 180]] },
    // heartbeat
    { color: "red", only: "rest", prims: [
      ["line", 150, 270, 195.5, 270], ["dot", 210, 255], ["dot", 220, 240], ["dot", 230, 225], ["dot", 238, 243], ["dot", 245, 262], ["dot", 252, 281], ["dot", 260, 300], ["dot", 273, 286], ["dot", 285, 270],
      ["line", 300, 270, 345.5, 270],
    ] },
    { color: "red", only: "hover", prims: [["poly", [[150, 270], [200, 270], [214, 252], [230, 222], [262, 304], [284, 270], [345, 270]]]] },
    // rows below
    { color: "light", prims: [["line", 165, 345, 330.5, 345], ["line", 165, 375, 285.5, 375]] },
    { color: "darkred", prims: [["line", 315, 375, 330.5, 375]] },
    // medical cross
    { color: "red", only: "rest", prims: [
      ["line", 495, 75, 540.5, 75], ["line", 555, 90, 555, 120.5], ["line", 555, 135, 600.5, 135], ["line", 615, 150, 615, 195.5],
      ["line", 555, 210, 600.5, 210], ["line", 555, 225, 555, 255.5], ["line", 495, 270, 540.5, 270], ["line", 480, 225, 480, 255.5],
      ["line", 435, 210, 480.5, 210], ["line", 420, 150, 420, 195.5], ["line", 435, 135, 480.5, 135], ["line", 480, 90, 480, 120.5],
    ] },
    { color: "darkred", only: "rest", prims: [
      ["line", 495, 90, 540.5, 90], ["line", 495, 105, 495, 135.5], ["line", 540, 105, 540, 135.5], ["line", 435, 150, 495.5, 150], ["line", 540, 150, 600.5, 150],
      ["line", 435, 165, 435, 180.5], ["line", 600, 165, 600, 180.5],
      ["line", 435, 195, 495.5, 195], ["line", 540, 195, 600.5, 195], ["line", 495, 210, 495, 240.5], ["line", 540, 210, 540, 240.5], ["line", 495, 255, 540.5, 255],
    ] },
    { color: "red", only: "hover", prims: [["polygon", [[492, 75], [543, 75], [555, 87], [555, 135], [603, 135], [615, 147], [615, 198], [603, 210], [555, 210], [555, 258], [543, 270], [492, 270], [480, 258], [480, 210], [432, 210], [420, 198], [420, 147], [432, 135], [480, 135], [480, 87]]]] },
    { color: "light", only: "rest", prims: [["line", 510, 165, 525.5, 165], ["line", 510, 180, 525.5, 180]] },
    // capsule
    { color: "blue", only: "rest", prims: [
      ["line", 450, 345, 585.5, 345], ["dot", 600, 350], ["dot", 613, 361], ["dot", 620, 375], ["dot", 620, 390], ["dot", 613, 404],
      ["line", 450, 420, 585.5, 420], ["dot", 600, 415], ["dot", 436, 350], ["dot", 423, 361], ["dot", 416, 375], ["dot", 416, 390], ["dot", 423, 404], ["dot", 436, 415],
    ] },
    { color: "blue", only: "hover", prims: [["rect", 413, 345, 209, 75, 37]] },
    { color: "navy", only: "rest", prims: [["line", 518, 360, 518, 405.5]] },
    { color: "navy", only: "hover", prims: [["line", 517, 345, 517, 420]] },
    { color: "light", only: "rest", prims: [["line", 450, 360, 495.5, 360], ["line", 435, 375, 495.5, 375], ["line", 435, 390, 495.5, 390], ["line", 450, 405, 495.5, 405]] },
    { color: "light", only: "hover", prims: [["line", 450, 367, 490, 367]] },
    // confetti
    { color: "light", prims: [["dot", 405, 60], ["dot", 645, 90], ["dot", 660, 255], ["dot", 90, 180]] },
    { color: "navy", prims: [["dot", 645, 300], ["dot", 405, 300]] },
    { color: "red", prims: [["dot", 90, 345], ["dot", 660, 435]] },
  ],
};
