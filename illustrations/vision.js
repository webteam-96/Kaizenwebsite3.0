/* Line-art element for "Our Vision" (About) — an original design in the same visual language as the
   card elements (see illustrations/transit.js, illus.js). 720×480 frame, drawn for the dark panel
   (css .vm__panel--vision recolours the strokes).
   A red SUN rises on the horizon, between organisations of every size: a shop, an office tower,
   a clinic and a house. The sun group carries a class so it can rise as the panel arrives. */
const CX = 375, CY = 360;
const ring = (r) => ["arc", CX, CY, r, 180, 360];
const halo = (r) => { const n = Math.round((Math.PI * r) / 15.4), o = []; for (let i = 0; i <= n; i++) { const t = Math.PI * (1 + i / n); o.push(["dot", CX + r * Math.cos(t), CY + r * Math.sin(t)]); } return o; }; // evenly spaced, so both ends sit on the horizon
const ray = (a, r0, r1) => { const t = (a * Math.PI) / 180; return ["line", CX + r0 * Math.cos(t), CY + r0 * Math.sin(t), CX + r1 * Math.cos(t) + 0.2, CY + r1 * Math.sin(t)]; };
const rows = (x0, x1, ys) => ys.map((y) => ["line", x0, y, x1 + 0.5, y]);
module.exports = {
  key: "vision",
  frame: { w: 720, h: 480 },
  dot: 11,
  pitch: 15,
  groups: [
    // sun
    { color: "red", cls: "vm-sun", only: "rest", prims: [...halo(105), ...halo(75)] },
    { color: "darkred", cls: "vm-sun", only: "rest", prims: [...halo(90), ...halo(60), ...halo(45), ...halo(30), ...halo(15), ["dot", CX, CY]] },
    { color: "red", cls: "vm-sun", only: "hover", prims: [ring(105), ring(72)] },
    { color: "darkred", cls: "vm-sun", only: "hover", prims: [ring(40)] },
    // rays
    { color: "light", cls: "vm-rays", prims: [ray(237, 137, 182), ray(253, 137, 212), ray(270, 137, 227), ray(287, 137, 212), ray(303, 137, 182)] },
    // horizon
    { color: "light", prims: [["line", 285, 375, 465.5, 375]] },
    { color: "blue", prims: [["line", 300, 405, 450.5, 405], ["line", 330, 435, 420.5, 435]] },
    // shop
    { color: "red", only: "rest", prims: [["line", 15, 360, 105.5, 360], ["dot", 15, 375], ["dot", 45, 375], ["dot", 75, 375], ["dot", 105, 375]] },
    { color: "red", only: "hover", prims: [["polygon", [[12, 378], [20, 354], [100, 354], [108, 378]]]] },
    { color: "navy", only: "rest", prims: [["line", 15, 390, 15, 450.5], ["line", 105, 390, 105, 450.5]] },
    { color: "navy", only: "hover", prims: [["line", 15, 392, 15, 462], ["line", 105, 392, 105, 462]] },
    { color: "light", only: "rest", prims: [["line", 52, 405, 52, 450.5], ["line", 67, 405, 67, 450.5]] },
    { color: "light", only: "hover", prims: [["poly", [[46, 462], [46, 405], [74, 405], [74, 462]]]] },
    // office tower
    { color: "navy", only: "rest", prims: [["line", 135, 195, 255.5, 195], ["line", 135, 210, 135, 450.5], ["line", 255, 210, 255, 450.5], ["line", 195, 150, 195, 180.5]] },
    { color: "navy", only: "hover", prims: [["poly", [[135, 462], [135, 195], [255, 195], [255, 462]]], ["line", 195, 150, 195, 193]] },
    { color: "red", prims: [["dot", 195, 130]] },
    { color: "light", only: "rest", prims: [...rows(165, 180, [225, 240, 270, 285, 315, 330, 360, 375]), ...rows(210, 225, [225, 240, 270, 285, 315, 330, 360, 375])] },
    { color: "light", only: "hover", prims: [230, 275, 320, 365].flatMap((y) => [["line", 162, y, 182, y], ["line", 208, y, 228, y]]) },
    { color: "blue", only: "rest", prims: [["line", 180, 420, 180, 450.5], ["line", 195, 420, 195, 450.5], ["line", 210, 420, 210, 450.5]] },
    { color: "blue", only: "hover", prims: [["poly", [[176, 462], [176, 416], [214, 416], [214, 462]]]] },
    // clinic
    { color: "navy", only: "rest", prims: [["line", 495, 270, 600.5, 270], ["line", 495, 285, 495, 450.5], ["line", 600, 285, 600, 450.5]] },
    { color: "navy", only: "hover", prims: [["poly", [[495, 462], [495, 270], [600, 270], [600, 462]]]] },
    { color: "red", only: "rest", prims: [["line", 548, 300, 548, 330.5], ["dot", 533, 315], ["dot", 563, 315]] },
    { color: "red", only: "hover", prims: [["line", 548, 298, 548, 332], ["line", 531, 315, 565, 315]] },
    { color: "light", only: "rest", prims: [...rows(518, 533, [360, 375]), ...rows(563, 578, [360, 375])] },
    { color: "light", only: "hover", prims: [["line", 516, 368, 534, 368], ["line", 562, 368, 580, 368]] },
    { color: "blue", only: "rest", prims: [["line", 540, 405, 540, 450.5], ["line", 555, 405, 555, 450.5]] },
    { color: "blue", only: "hover", prims: [["poly", [[532, 462], [532, 408], [564, 408], [564, 462]]]] },
    // house
    { color: "blue", only: "rest", prims: [["dot", 668, 345], ["dot", 656, 357], ["dot", 680, 357], ["dot", 644, 369], ["dot", 692, 369], ["dot", 632, 381], ["dot", 704, 381]] },
    { color: "blue", only: "hover", prims: [["poly", [[628, 385], [668, 345], [708, 385]]]] },
    { color: "navy", only: "rest", prims: [["line", 638, 405, 638, 450.5], ["line", 698, 405, 698, 450.5]] },
    { color: "navy", only: "hover", prims: [["line", 638, 396, 638, 462], ["line", 698, 396, 698, 462]] },
    { color: "light", only: "rest", prims: [["line", 660, 420, 660, 450.5], ["line", 675, 420, 675, 450.5]] },
    { color: "light", only: "hover", prims: [["poly", [[656, 462], [656, 418], [680, 418], [680, 462]]]] },
    // ground
    { color: "blue", prims: [["line", 0, 468, 810, 468]] },
    // confetti
    { color: "light", prims: [["dot", 75, 270], ["dot", 495, 90], ["dot", 660, 240]] },
    { color: "navy", prims: [["dot", 285, 75], ["dot", 600, 165], ["dot", 60, 165]] },
    { color: "red", prims: [["dot", 450, 45], ["dot", 675, 105]] },
  ],
};
