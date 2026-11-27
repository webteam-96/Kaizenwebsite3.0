/* Line-art element for port work (MbPT eSeva, Mumbai Port Trust) — an original design in the same
   visual language as the other card elements (see illustrations/transit.js, illus.js). 720×540 frame.
   A navy CONTAINER SHIP (bridge with a red funnel, two tiers of red / blue / light containers, a light
   hull stripe and red waterline) sits on blue waves; a quay CRANE at the left lowers one more red
   container onto the deck; confetti. */
const waves = (y, x0, x1) => { const o = []; for (let x = x0; x < x1; x += 60) o.push(["arc", x + 30, y, 30, 200, 340]); return o; };
const box = (x, y, w = 75, h = 45) => ["rect", x, y, w, h, 4];
module.exports = {
  key: "port",
  dot: 11,
  pitch: 15,
  groups: [
    // crane
    { color: "navy", prims: [["line", 60, 105, 60, 465], ["line", 105, 105, 105, 465], ["line", 45, 90, 390, 90]] },
    { color: "blue", prims: [["line", 60, 180, 105, 135], ["line", 60, 270, 105, 225], ["line", 60, 360, 105, 315], ["line", 105, 105, 225, 90.5]] },
    { color: "light", prims: [["line", 330, 105, 330, 165]] },
    { color: "red", prims: [box(300, 180, 60, 45)] },
    { color: "darkred", only: "rest", prims: [["line", 315, 202, 345.5, 202]] },
    // bridge + funnel
    { color: "navy", prims: [["rect", 165, 255, 75, 120, 6]] },
    { color: "light", prims: [["line", 180, 285, 225.5, 285], ["line", 180, 315, 225.5, 315]] },
    { color: "red", prims: [["rect", 180, 210, 30, 45, 4]] },
    // containers: lower tier, upper tier
    { color: "red", prims: [box(270, 330), box(495, 330)] },
    { color: "blue", prims: [box(345, 330), box(375, 285)] },
    { color: "light", prims: [box(420, 330), box(450, 285)] },
    { color: "navy", prims: [box(300, 285)] },
    { color: "darkred", only: "rest", prims: [["line", 285, 352, 330.5, 352], ["line", 510, 352, 555.5, 352]] },
    // hull
    { color: "navy", prims: [["polygon", [[135, 375], [645, 375], [600, 450], [180, 450]]]] },
    { color: "light", prims: [["line", 165, 405, 615.5, 405]] },
    { color: "red", prims: [["line", 180, 428, 600.5, 428]] },
    // water
    { color: "blue", prims: waves(482, 120, 690) },
    { color: "light", prims: waves(510, 180, 630) },
    // confetti
    { color: "light", prims: [["dot", 480, 60], ["dot", 660, 195]] },
    { color: "navy", prims: [["dot", 600, 120], ["dot", 30, 495]] },
    { color: "red", prims: [["dot", 540, 210], ["dot", 675, 300], ["dot", 435, 150]] },
  ],
};
