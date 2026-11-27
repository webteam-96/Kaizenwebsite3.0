/* Line-art element for "Our Mission" (About) — an original design in the same visual language as the
   card elements (see illustrations/transit.js, illus.js). 720×480 frame.
   A TARGET (navy, blue and red rings) with a red ARROW in its centre, and rising bars beside it:
   measurable impact. The rings open where the arrow passes; its group carries a class so it can fly in. */
const CX = 285, CY = 250, A = -32; // target centre, arrow angle
const t = (A * Math.PI) / 180, ux = Math.cos(t), uy = Math.sin(t);
const at = (d, s = 0) => [CX + ux * d - uy * s, CY + uy * d + ux * s]; // d along the arrow, s to its side
const ring = (r, gap = 21) => { const g = (Math.asin(Math.min(1, gap / r)) * 180) / Math.PI; return ["arc", CX, CY, r, A + g, A + 360 - g]; };
const beads = (r, gap = 21) => { const [, , , , a0, a1] = ring(r, gap), n = Math.round((((a1 - a0) * Math.PI) / 180) * r / 15.2), o = []; for (let i = 0; i <= n; i++) { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; o.push(["dot", CX + r * Math.cos(a), CY + r * Math.sin(a)]); } return o; }; // ring as evenly spaced dots
const ln = (a, b) => ["line", a[0], a[1], b[0], b[1]];
const dots = (d0, d1, s) => { const o = []; for (let d = d0; d <= d1 + 0.1; d += 15) { const [x, y] = at(d, s); o.push(["dot", x, y]); } return o; };
const bar = (x, top) => [["line", x, top, x, 435.5], ["line", x + 15, top, x + 15, 435.5]];
module.exports = {
  key: "mission",
  frame: { w: 720, h: 480 },
  dot: 11,
  pitch: 15,
  groups: [
    // rings
    { color: "navy", only: "rest", prims: [...beads(195), ...beads(180)] },
    { color: "light", only: "rest", prims: beads(150) },
    { color: "blue", only: "rest", prims: [...beads(120), ...beads(105)] },
    { color: "light", only: "rest", prims: beads(75) },
    { color: "red", only: "rest", prims: [...beads(47), ...beads(31)] },
    { color: "navy", only: "hover", prims: [ring(190)] },
    { color: "light", only: "hover", prims: [ring(150)] },
    { color: "blue", only: "hover", prims: [ring(110)] },
    { color: "light", only: "hover", prims: [ring(75)] },
    { color: "red", only: "hover", prims: [ring(42, 22)] },
    // arrow
    { color: "darkred", cls: "vm-arrow", only: "rest", prims: [...dots(0, 345, 0)] },
    { color: "red", cls: "vm-arrow", only: "rest", prims: [...dots(300, 345, 15), ...dots(300, 345, -15), ...dots(315, 360, 30), ...dots(315, 360, -30)] },
    { color: "darkred", cls: "vm-arrow", only: "hover", prims: [ln(at(0), at(345)), ln(at(0), at(20, 14)), ln(at(0), at(20, -14))] },
    { color: "red", cls: "vm-arrow", only: "hover", prims: [["poly", [at(295), at(318, 27), at(372, 27), at(345)]], ["poly", [at(295), at(318, -27), at(372, -27), at(345)]]] },
    // bars
    { color: "light", only: "rest", prims: bar(510, 375) },
    { color: "blue", only: "rest", prims: bar(570, 315) },
    { color: "navy", only: "rest", prims: bar(630, 240) },
    { color: "light", only: "hover", prims: [["poly", [[504, 447], [504, 370], [532, 370], [532, 447]]]] },
    { color: "blue", only: "hover", prims: [["poly", [[564, 447], [564, 310], [592, 310], [592, 447]]]] },
    { color: "navy", only: "hover", prims: [["poly", [[624, 447], [624, 235], [652, 235], [652, 447]]]] },
    { color: "navy", prims: [["line", 480, 453, 690.5, 453]] },
    // confetti
    { color: "light", prims: [["dot", 60, 90], ["dot", 690, 180]] },
    { color: "navy", prims: [["dot", 405, 30], ["dot", 45, 405]] },
    { color: "red", prims: [["dot", 105, 30], ["dot", 555, 255], ["dot", 30, 240]] },
  ],
};
