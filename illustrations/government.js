/* Line-art element for government and public sector work — an original design in the same visual
   language as the other card elements (see illustrations/transit.js, illus.js). 720×540 frame.
   A navy PUBLIC BUILDING (pediment, light columns, double plinth) with a red SHIELD and tick in front:
   reliability and audit trails; confetti. */
const tri = []; // pediment dots: both slopes, same spacing as the lattice
for (let i = 0; i <= 14; i++) tri.push(["dot", 120 + i * 15, 165 - i * 7.5], ["dot", 555 - i * 15, 165 - i * 7.5]);
const cols = [165, 255, 345, 435]; // the last column passes behind the shield
const full = cols.slice(0, 3), cut = cols[3];
module.exports = {
  key: "government",
  dot: 11,
  pitch: 15,
  groups: [
    // pediment
    { color: "navy", only: "rest", prims: tri },
    { color: "navy", only: "hover", prims: [["polygon", [[105, 176], [337, 56], [570, 176]]]] },
    { color: "red", only: "rest", prims: [["dot", 337, 105], ["dot", 322, 120], ["dot", 337, 120], ["dot", 352, 120], ["dot", 337, 135]] },
    { color: "red", only: "hover", prims: [["circle", 337, 124, 19]] },
    { color: "blue", only: "rest", prims: [["line", 225, 150, 300.5, 150], ["line", 375, 150, 450.5, 150]] },
    // entablature
    { color: "navy", only: "rest", prims: [["line", 105, 180, 570.5, 180]] },
    { color: "blue", only: "rest", prims: [["line", 120, 195, 555.5, 195]] },
    { color: "blue", only: "hover", prims: [["line", 122, 200, 553, 200]] },
    // columns
    { color: "light", only: "rest", prims: [0, 15, 30].flatMap((d) => [...full.map((x) => ["line", x + d, 225, x + d, 360.5]), ["line", cut + d, 225, cut + d, 240.5]]) },
    { color: "light", only: "hover", prims: [...full.map((x) => ["rect", x - 4, 224, 38, 140, 6]), ["poly", [[cut - 4, 250], [cut - 4, 224], [cut + 34, 224], [cut + 34, 250]]]] },
    { color: "navy", only: "rest", prims: [...cols.map((x) => ["line", x - 15, 210, x + 45.5, 210]), ...full.map((x) => ["line", x - 15, 375, x + 45.5, 375])] },
    // plinth (stops clear of the shield)
    { color: "navy", only: "rest", prims: [["line", 105, 405, 420.5, 405], ["line", 90, 435, 450.5, 435]] },
    { color: "blue", only: "rest", prims: [["line", 105, 420, 435.5, 420]] },
    { color: "navy", only: "hover", prims: [["line", 120, 388, 405, 388], ["poly", [[450, 437], [90, 437], [90, 412], [425, 412]]]] },
    // shield
    { color: "red", only: "rest", prims: [
      ["line", 450, 270, 600.5, 270], ["dot", 510, 259], ["dot", 525, 250], ["dot", 540, 259], ["line", 435, 270, 435, 345.5], ["line", 615, 270, 615, 345.5],
      ["dot", 438, 360], ["dot", 445, 375], ["dot", 454, 389], ["dot", 466, 403], ["dot", 479, 417], ["dot", 494, 430], ["dot", 509, 441], ["dot", 525, 450],
      ["dot", 612, 360], ["dot", 605, 375], ["dot", 596, 389], ["dot", 584, 403], ["dot", 571, 417], ["dot", 556, 430], ["dot", 541, 441],
    ] },
    { color: "darkred", only: "rest", prims: [["line", 450, 285, 600.5, 285], ["line", 450, 300, 450, 345.5], ["line", 600, 300, 600, 345.5], ["dot", 455, 360], ["dot", 464, 375], ["dot", 476, 390], ["dot", 490, 404], ["dot", 507, 418], ["dot", 525, 429], ["dot", 595, 360], ["dot", 586, 375], ["dot", 574, 390], ["dot", 560, 404], ["dot", 543, 418]] },
    { color: "red", only: "hover", prims: [["bez", [435, 278], [470, 278], [500, 268], [525, 250]], ["bez", [525, 250], [550, 268], [580, 278], [615, 278]], ["line", 435, 278, 435, 340], ["line", 615, 278, 615, 340], ["bez", [435, 340], [438, 395], [480, 432], [525, 455]], ["bez", [615, 340], [612, 395], [570, 432], [525, 455]]] },
    { color: "navy", only: "rest", prims: [["dot", 480, 345], ["dot", 495, 360], ["dot", 510, 375], ["dot", 525, 360], ["dot", 540, 345], ["dot", 555, 330], ["dot", 570, 315]] },
    { color: "navy", only: "hover", prims: [["poly", [[480, 342], [510, 374], [570, 312]]]] },
    // confetti
    { color: "light", prims: [["dot", 135, 75], ["dot", 600, 90], ["dot", 645, 405]] },
    { color: "red", prims: [["dot", 75, 300], ["dot", 540, 60]] },
    { color: "navy", prims: [["dot", 195, 45], ["dot", 660, 210]] },
  ],
};
