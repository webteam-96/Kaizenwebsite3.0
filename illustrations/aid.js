/* Line-art element for aid and NGO platforms (Zfunds) — an original design in the same visual language
   as the other card elements (see illustrations/transit.js, illus.js). 720×540 frame.
   A navy APPLICATION FORM (red avatar, name rows, light fields, blue checkbox with a tick, blue submit
   button) sends a dotted path to a red HEART, which sits over a blue and light COIN STACK; confetti. */
const H = { cx: 540, cy: 195, r: 33 };
const L = H.cx - H.r, R = H.cx + H.r, tip = [H.cx, H.cy + 84]; // lobe centres and the point
const pt = (cx, a) => [cx + H.r * Math.cos((a * Math.PI) / 180), H.cy + H.r * Math.sin((a * Math.PI) / 180)];
const coin = (y) => ["rect", 465, y, 150, 27, 13];
module.exports = {
  key: "aid",
  dot: 11,
  pitch: 15,
  groups: [
    // form
    { color: "navy", prims: [["rect", 120, 75, 270, 390, 18]] },
    { color: "red", prims: [["circle", 180, 150, 30]] },
    { color: "darkred", only: "rest", prims: [["dot", 180, 142], ["dot", 172, 160], ["dot", 188, 160]] },
    { color: "navy", prims: [["line", 240, 135, 345.5, 135]] },
    { color: "light", prims: [["line", 240, 165, 315.5, 165], ["line", 150, 225, 360.5, 225], ["line", 150, 255, 330.5, 255], ["line", 150, 300, 360.5, 300], ["line", 150, 330, 300.5, 330]] },
    { color: "blue", prims: [["rect", 150, 360, 30, 30, 5], ["poly", [[157, 375], [164, 383], [176, 366]]], ["line", 195, 375, 300.5, 375], ["rect", 150, 405, 120, 36, 18]] },
    // path to the heart
    { color: "light", only: "rest", prims: [["bez", [390, 255], [425, 255], [445, 232], [468, 228]]] },
    { color: "light", only: "hover", prims: [["bez", [395, 255], [425, 255], [445, 232], [466, 228]]] },
    // heart
    { color: "red", prims: [["arc", L, H.cy, H.r, 140, 360], ["arc", R, H.cy, H.r, 180, 400], ["line", ...pt(L, 140), ...tip], ["line", ...pt(R, 40), ...tip]] },
    // coins
    { color: "blue", prims: [coin(390), coin(330)] },
    { color: "light", prims: [coin(360)] },
    { color: "navy", prims: [["circle", 660, 405, 30]] },
    { color: "red", prims: [["line", 660, 390, 660, 420.5]] },
    // confetti
    { color: "light", prims: [["dot", 450, 90], ["dot", 675, 270]] },
    { color: "navy", prims: [["dot", 630, 75], ["dot", 60, 300]] },
    { color: "red", prims: [["dot", 435, 315], ["dot", 75, 120], ["dot", 690, 165]] },
  ],
};
