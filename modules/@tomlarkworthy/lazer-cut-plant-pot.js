const _e82nxn = function _1(md){return(
md`# Lazer Cut Plant Pot

A plant pot on four feet, with a saucer, cut from one thickness of sheet wood. Set the size and the
thickness of your sheet, and every joint is worked out again to fit.`
)};
const _potdims = function _dimensions(Inputs){return(
Inputs.form({
  thickness: Inputs.range([1, 10], { label: "wood thickness (mm)", value: 3, step: 0.1 }),
  width: Inputs.range([60, 300], { label: "pot width (mm)", value: 90, step: 1 }),
  depth: Inputs.range([60, 300], { label: "pot depth (mm)", value: 90, step: 1 }),
  height: Inputs.range([60, 300], { label: "pot height with feet (mm)", value: 90, step: 1 }),
  fingerRatio: Inputs.range([1, 5], { label: "finger width ÷ thickness", value: 1, step: 0.5 }),
  footHeight: Inputs.range([5, 20], { label: "foot height (mm)", value: 10, step: 1 }),
  footWidth: Inputs.range([5, 20], { label: "foot width (mm)", value: 10, step: 1 }),
  kerf: Inputs.range([0, 0.5], { label: "kerf (mm)", value: 0, step: 0.01 })
})
)};
const _potdimv = (G, _) => G.input(_);
const _potnotes = function _4(md){return(
md`Measure the sheet: plywood sold as 3 mm is often not 3 mm, and the thickness sets the depth of every finger
and the width of every slot. **Kerf** is the width of the line your laser burns away. At 0 the parts are drawn at their
exact size, so the cut joints have a gap of up to one kerf on each side. A larger value makes tabs wider and slots narrower. Cut a small test first:
the joints are checked by calculation, and no pot has been cut from these drawings yet.
Feet are never shorter than the thickness plus 1 mm, or narrower than twice the thickness.`
)};
const _potfronth = function _5(md){return(
md`## Front and back (cut 2)

Keep the drawn face of all four walls outwards, here and on the sides. A wall that is turned over does not fit.`
)};
const _potfront = function _pot_front(drawPart,parts){return(
drawPart(parts.front)
)};
const _1389ora = function _7(md){return(
md`## Sides (cut 2)

The left and the right. They are as wide as the pot is deep.`
)};
const _u2ge3q = function _pot_side(drawPart,parts){return(
drawPart(parts.side)
)};
const _12lymt5 = function _9(md){return(
md`## Top

The fingers of the four sides go into its slots.`
)};
const _1mf1jvh = function _pot_top(drawPart,parts){return(
drawPart(parts.top)
)};
const _9g5ror = function _11(md){return(
md`## Bottom

It slides up over the feet, which go through the corner slots. It has no drain holes.`
)};
const _1lspqoj = function _pot_bottom(drawPart,parts){return(
drawPart(parts.bottom)
)};
const _1so5ece = function _13(md){return(
md`## Cap

Glue it on the top to hide the slots.`
)};
const _wu5u7 = function _pot_cap(drawPart,parts){return(
drawPart(parts.cap)
)};
const _1plj4kf = function _15(md){return(
md`## Saucer

The feet stand in the corner slots of the tray. The ring goes under the tray and closes the slots.`
)};
const _1kbzws8 = function _n(Inputs){return(
Inputs.range([1, 5], {
  label: "number of pots to hold, in a row",
  value: 2,
  step: 1
})
)};
const _1ydeilc = (G, _) => G.input(_);
const _123rney = function _extension(Inputs){return(
Inputs.range([1, 30], {
  label: "extra tray around the pots (mm)",
  value: 5,
  step: 1
})
)};
const _1plqgqn = (G, _) => G.input(_);
const _acn27w = function _saucer_main(drawPart,parts){return(
drawPart(parts.tray)
)};
const _rzflzq = function _saucer_top(drawPart,parts){return(
drawPart(parts.ring)
)};
const _potusage = function _22(md){return(
md`## Use it from another notebook

~~~js
import { plantPot, drawPart } from "@tomlarkworthy/lazer-cut-plant-pot"

drawPart(plantPot({ width: 160, depth: 120, height: 150, thickness: 4 }).front)
~~~

\`plantPot\` returns \`front\`, \`side\`, \`top\`, \`bottom\`, \`cap\`, \`tray\` and \`ring\`. \`drawPart\` draws one of them as an SVG at real size,
with a link to save it.
All sizes are in mm.

| option | default | |
|---|---|---|
| \`width\` | 90 | outside width of the walls; the top and bottom stick out by one thickness |
| \`depth\` | \`width\` | outside depth of the walls |
| \`height\` | 90 | from the table to the top plate's upper face, without the cap |
| \`thickness\` | 3 | of the sheet |
| \`fingerWidth\` | \`thickness\` | wanted width; the real one is the nearest that fills the edge with whole fingers |
| \`footHeight\` | 10 | at least \`thickness\` + 1 |
| \`footWidth\` | 10 | at least 2 × \`thickness\`, at most a third of the shorter of \`width\` and \`depth\` |
| \`kerf\` | 0 | width the laser burns away |
| \`pots\` | 1 | how many pots the saucer holds, side by side along the width |
| \`gap\` | 4 | space between the plates of those pots |
| \`extension\` | 5 | extra tray around the pots |`
)};
const _potparts = function _parts(plantPot,dimensions,n,extension){return(
plantPot({
  ...dimensions,
  fingerWidth: dimensions.fingerRatio * dimensions.thickness,
  pots: n,
  extension
})
)};
const _pothow = function _24(md){return(
md`## How it works

Each part is a list of closed outlines, made before anything is drawn.

- **Corners.** An edge is split into an even number of equal cells, and a wall owns every second one. The edge it meets owns the others. All
  four corners are the same.
- **Tabs and slots.** The space between the corners is split into an odd number of cells, and every second one is a tab. A wall's
  tabs and the plate's slots are made from the same list.
- **Kerf.** The laser follows the line, so outlines move outwards by half a kerf and holes get smaller by half a kerf.`
)};
const _potfn = function _plantPot(tabCells,offsetLoop)
{
  return ({
    width: W = 90,
    depth: D = W,
    height: H = 90,
    thickness: t = 3,
    fingerWidth = t,
    footHeight = 10,
    footWidth = 10,
    kerf = 0,
    pots = 1,
    gap = 4,
    extension = 5
  } = {}) => {
    const short = Math.min(W, D);
    const foot = Math.min(Math.max(footWidth, 2 * t), short / 3);
    const legs = Math.max(footHeight, t + 1); // longer than the tray is thick, so the pot stands on its feet
    const shoulder = Math.min(1.8 * foot, short / 3); // the foot widens to this where it meets the bottom plate
    const floor = H - legs; // underside of the bottom plate, measured down from the top
    if (!(t > 0 && fingerWidth > 0)) throw new Error("thickness and fingerWidth must be more than 0");
    if (foot < 2 * t) throw new Error(`${short} mm is too narrow for ${t} mm wood: use ${6 * t} or more`);
    if (floor - t < 3 * t) throw new Error(`height ${H} is too small for ${t} mm wood and ${legs} mm feet`);

    const tabs = (length) => ({
      top: tabCells(t, length - t, fingerWidth),
      bottom: tabCells(shoulder, length - shoulder, fingerWidth)
    });
    const across = tabs(W); // of the front and back
    const along = tabs(D); // of the sides

    // A wall, clockwise from the top left, y down
    const cells = Math.max(2, 2 * Math.round((H - t) / fingerWidth / 2));
    const cellY = (k) => t + (k * (H - t)) / cells;
    const wall = (length, { top, bottom }) => {
      const left = (k) => (k % 2 ? 0 : t);
      const right = (k) => (k % 2 ? length - t : length);
      const points = [[left(0), t]];
      for (const [a, b] of top) points.push([a, t], [a, 0], [b, 0], [b, t]);
      for (let k = 0; k < cells; k++) points.push([right(k), cellY(k)], [right(k), cellY(k + 1)]);
      points.push([length - foot, H], [length - foot, H - legs / 2], [length - shoulder, floor], [length - shoulder, floor - t]);
      for (const [a, b] of [...bottom].reverse()) points.push([b, floor - t], [b, floor], [a, floor], [a, floor - t]);
      points.push([shoulder, floor - t], [shoulder, floor], [foot, H - legs / 2], [foot, H]);
      for (let k = cells - 1; k >= 0; k--) points.push([left(k), cellY(k + 1)], [left(k), cellY(k)]);
      return points;
    };

    const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    const slots = (edge) => [
      ...across[edge].flatMap(([a, b]) => [rect(a, 0, b, t), rect(a, D - t, b, D)]),
      ...along[edge].flatMap(([a, b]) => [rect(0, a, t, b), rect(W - t, a, W, b)])
    ];
    const footSlot = [[0, 0], [shoulder, 0], [shoulder, t], [t, t], [t, shoulder], [0, shoulder]];
    const footSlots = [
      footSlot,
      footSlot.map(([x, y]) => [W - x, y]),
      footSlot.map(([x, y]) => [W - x, D - y]),
      footSlot.map(([x, y]) => [x, D - y])
    ];

    const pitch = W + 2 * t + gap; // the top and bottom stick out by t
    const row = (loops) =>
      Array.from({ length: pots }, (_, i) => loops.map((l) => l.map(([x, y]) => [x + i * pitch, y]))).flat();
    const length = pitch * (pots - 1) + W;
    const lip = 1; // how far the cap and the ring cover past the slots
    const opening = rect(t + lip, t + lip, W - t - lip, D - t - lip);

    const part = (name, count, outline, { joints = [], openings = [] } = {}) => ({
      name,
      count,
      outline: offsetLoop(outline, kerf / 2),
      joints: joints.map((l) => offsetLoop(l, -kerf / 2)),
      openings: openings.map((l) => offsetLoop(l, -kerf / 2))
    });
    return {
      front: part("front", 2, wall(W, across)),
      side: part("side", 2, wall(D, along)),
      top: part("top", 1, rect(-t, -t, W + t, D + t), {
        joints: slots("top"),
        openings: [rect(2 * t, 2 * t, W - 2 * t, D - 2 * t)]
      }),
      bottom: part("bottom", 1, rect(-t, -t, W + t, D + t), {
        joints: [...footSlots, ...slots("bottom")]
      }),
      cap: part("cap", 1, rect(-lip, -lip, W + lip, D + lip), { openings: [opening] }),
      tray: part("saucer-tray", 1, rect(-lip - extension, -lip - extension, length + lip + extension, D + lip + extension), {
        joints: row(footSlots)
      }),
      ring: part("saucer-ring", 1, rect(-lip, -lip, length + lip, D + lip), { openings: row([opening]) })
    };
  };
};
const _pottabs = function _tabCells(){return(
(from, to, fingerWidth) => {
  // Every second cell of an odd number of equal cells, so both ends are gaps
  const cells = Math.max(3, 2 * Math.round(((to - from) / fingerWidth - 1) / 2) + 1);
  const size = (to - from) / cells;
  return Array.from({ length: (cells - 1) / 2 }, (_, i) => [from + (2 * i + 1) * size, from + (2 * i + 2) * size]);
}
)};
const _potoff = function _offsetLoop(){return(
(points, distance) => {
  // Move every edge outwards by distance (inwards when negative), after dropping repeated and in-line points
  const same = (a, b) => Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9;
  const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
  let loop = points.filter((p, i) => !same(p, points[(i + 1) % points.length]));
  loop = loop.filter((p, i) => Math.abs(cross(loop.at(i - 1), p, loop[(i + 1) % loop.length])) > 1e-9);
  if (!distance) return loop;
  const area = loop.reduce((s, [x, y], i) => {
    const [u, v] = loop[(i + 1) % loop.length];
    return s + x * v - u * y;
  }, 0);
  const k = distance * Math.sign(area);
  const normal = (a, b) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [(b[1] - a[1]) / l, (a[0] - b[0]) / l];
  };
  return loop.map((p, i) => {
    const a = normal(loop.at(i - 1), p);
    const b = normal(p, loop[(i + 1) % loop.length]);
    const s = k / (1 + a[0] * b[0] + a[1] * b[1]);
    return [p[0] + s * (a[0] + b[0]), p[1] + s * (a[1] + b[1])];
  });
}
)};
const _potpath = function _partPath(){return(
(part) => {
  const number = (v) => String(+v.toFixed(3));
  const loop = (points) => "M " + points.map((p) => p.map(number).join(" ")).join(" L ") + " Z";
  return [part.outline, ...part.joints, ...part.openings].map(loop).join(" ");
}
)};
const _potdraw = function _drawPart(htl,partPath)
{
  return (part, { margin = 5 } = {}) => {
    const xs = part.outline.map((p) => p[0]);
    const ys = part.outline.map((p) => p[1]);
    const x = Math.min(...xs) - margin;
    const y = Math.min(...ys) - margin;
    const w = Math.max(...xs) + margin - x;
    const h = Math.max(...ys) + margin - y;
    const svg = htl.svg`<svg
      xmlns="http://www.w3.org/2000/svg"
      class="lzr"
      filename=${part.name}
      width=${w + "mm"}
      height=${h + "mm"}
      viewBox=${[x, y, w, h].join(" ")}
      fill="none"
      stroke="red"
      stroke-width="0.4"
    ><path d=${partPath(part)} /></svg>`;
    const file = "data:image/svg+xml," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
    return htl.html`<div style="overflow: auto">${svg}<div><a download=${part.name + ".svg"} href=${file}>Save ${part.name}.svg</a></div></div>`;
  };
};
const _pottests = function _30(md){return(
md`## Tests

They put the cut parts together in space and look for wood that overlaps and for holes in the joints.`
)};
const _potsweep = function _testPots()
{
  const pots = [{}, { width: 91 }, { width: 93 }, { width: 100, height: 140 }, { width: 120, depth: 75 }, { width: 77, depth: 190, thickness: 4.2 }, { thickness: 4 }, { thickness: 6, fingerWidth: 12 }, { thickness: 2.7 }];
  // the ends of every slider
  for (const width of [60, 300])
    for (const depth of [60, 300])
      for (const height of [60, 300])
        for (const thickness of [1, 10])
          for (const ratio of [1, 5])
            for (const foot of [5, 20])
              pots.push({ width, depth, height, thickness, fingerWidth: ratio * thickness, footHeight: foot, footWidth: foot });
  return pots.map((p) => ({ width: 90, depth: p.width ?? 90, height: 90, thickness: 3, footHeight: 10, pots: 2, gap: 4, ...p }));
};
const _potunder = function _undersideOf(){return(
({ height, thickness, footHeight }) =>
  // of the bottom plate, measured down from the top
  height - Math.max(footHeight, thickness + 1)
)};
const _potsolid = function _isWood(){return(
(part, x, y) => {
  const inside = (points) => {
    let odd = false;
    for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
      const [a, b] = points[i];
      const [c, d] = points[j];
      if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) odd = !odd;
    }
    return odd;
  };
  return (
    inside(part.outline) &&
    !part.joints.some(inside) &&
    !part.openings.some(inside)
  );
}
)};
const _potwalls = function _wallsAt(isWood)
{
  // How many of the four walls have wood at x, y (from above) and z (down from the top)
  return ({ front, side }, { width: W, depth: D, thickness: t }, x, y, z) =>
    (y > D - t && y < D && isWood(front, x, z)) +
    (x > W - t && x < W && isWood(side, D - y, z)) +
    (y > 0 && y < t && isWood(front, W - x, z)) +
    (x > 0 && x < t && isWood(side, y, z));
};
const _potring = function _wallPoints(testPoints)
{
  // Repeatable points in the square ring that the walls stand in, with a third number from 0 to 1
  return ({ width: W, depth: D, thickness: t }, count) =>
    testPoints(count).flatMap(([a, b, c]) => [[a * W, b * t, c], [a * W, D - b * t, c], [b * t, a * D, c], [W - b * t, a * D, c]]);
};
const _potrandom = function _testPoints()
{
  // Repeatable random numbers from 0 to 1, three at a time
  return (count, seed = 1) => {
    const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    return Array.from({ length: count }, () => [next(), next(), next()]);
  };
};
const _pott1 = function _test_walls_meet_at_the_corners(testPots,plantPot,testPoints,wallPoints,wallsAt,undersideOf)
{
  for (const pot of testPots) {
    const parts = plantPot(pot);
    const { width: W, depth: D, height: H, thickness: t } = pot;
    const check = (x, y, z) => {
      const n = wallsAt(parts, pot, x, y, z);
      if (n !== 1) throw new Error(`${n} walls have wood at ${[x, y, z]} in ${JSON.stringify(pot)}`);
    };
    // the four corner posts, from under the top plate to the table
    for (const [a, b, c] of testPoints(60))
      for (const x of [a * t, W - a * t]) for (const y of [b * t, D - b * t]) check(x, y, t + c * (H - t));
    // the walls between the two plates
    for (const [x, y, c] of wallPoints(pot, 40)) check(x, y, t + c * (undersideOf(pot) - 2 * t));
  }
  return `${testPots.length} pots`;
};
const _pott2 = function _test_tabs_fill_the_slots(testPots,plantPot,wallPoints,wallsAt,isWood,undersideOf)
{
  for (const pot of testPots) {
    const parts = plantPot(pot);
    for (const [plate, z0] of [[parts.top, 0], [parts.bottom, undersideOf(pot) - pot.thickness]]) {
      for (const [x, y, c] of wallPoints(pot, 100)) {
        const z = z0 + c * pot.thickness;
        const n = wallsAt(parts, pot, x, y, z) + isWood(plate, x, y);
        if (n !== 1) throw new Error(`${plate.name}: ${n} parts have wood at ${[x, y, z]} in ${JSON.stringify(pot)}`);
      }
    }
  }
  return `${testPots.length} pots`;
};
const _pott3 = function _test_feet_stand_in_the_saucer(testPots,plantPot,wallPoints,wallsAt,isWood,undersideOf)
{
  let feet = 0;
  for (const pot of testPots) {
    const parts = plantPot(pot);
    const { width: W, height: H, thickness: t, pots, gap } = pot;
    const pitch = W + 2 * t + gap;
    if (undersideOf(pot) >= H - t) throw new Error("the bottom plate rests on the tray in " + JSON.stringify(pot));
    for (const [x, y, c] of wallPoints(pot, 100)) {
      const z = H - c * t;
      if (!wallsAt(parts, pot, x, y, z)) continue;
      feet++;
      for (let i = 0; i < pots; i++) {
        const at = JSON.stringify([i, x, y, z]) + " in " + JSON.stringify(pot);
        if (isWood(parts.tray, x + i * pitch, y)) throw new Error("the tray is in the way of a foot at " + at);
        if (!isWood(parts.ring, x + i * pitch, y)) throw new Error("no ring under a foot at " + at);
      }
    }
  }
  if (!feet) throw new Error("no point was in a foot");
  return `${feet} points in feet`;
};
const _pott7 = function _test_pots_stand_side_by_side(testPots,plantPot)
{
  const left = (points) => Math.min(...points.map((p) => p[0]));
  const right = (points) => Math.max(...points.map((p) => p[0]));
  for (const pot of testPots) {
    const { bottom, tray } = plantPot(pot);
    // a pot has four foot slots, so slot 4 is the first one of the second pot
    const pitch = left(tray.joints[4]) - left(tray.joints[0]);
    const space = pitch - (right(bottom.outline) - left(bottom.outline));
    if (Math.abs(space - pot.gap) > 1e-6) throw new Error(`${space} mm between two pots in ${JSON.stringify(pot)}`);
  }
  return `${testPots.length} pots`;
};
const _pott4 = function _test_lines_do_not_cross(testPots,plantPot)
{
  const side = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
  let parts = 0;
  for (const pot of testPots)
    for (const kerf of [0, 0.5])
      for (const part of Object.values(plantPot({ ...pot, kerf }))) {
        const loops = [part.outline, ...part.joints, ...part.openings];
        // from left to right, so that the search for a line can stop early
        const lines = loops
          .flatMap((l) => l.map((p, i) => [p, l[(i + 1) % l.length]].sort((a, b) => a[0] - b[0])))
          .sort((a, b) => a[0][0] - b[0][0]);
        lines.forEach(([a, b], i) => {
          for (let j = i + 1; j < lines.length; j++) {
            const [c, d] = lines[j];
            if (c[0] > b[0]) break;
            if (side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0)
              throw new Error(`${part.name}: ${[a, b]} crosses ${[c, d]} in ${JSON.stringify({ ...pot, kerf })}`);
          }
        });
        parts++;
      }
  return `${parts} parts`;
};
const _pott5 = function _test_kerf_tightens_the_joints(plantPot)
{
  const size = (points, axis) => Math.max(...points.map((p) => p[axis])) - Math.min(...points.map((p) => p[axis]));
  const exact = plantPot();
  const cut = plantPot({ kerf: 0.2 });
  const near = (got, want, what) => {
    if (Math.abs(got - want) > 1e-6) throw new Error(`${what}: ${got}, expected ${want}`);
  };
  near(size(cut.side.outline, 0) - size(exact.side.outline, 0), 0.2, "growth of the side");
  near(size(cut.top.joints[0], 1), 2.8, "width of a slot for 3 mm wood");
  return "outline +0.2, slot -0.2";
};
const _pott6 = function _test_drawing_is_the_part_in_mm(plantPot,drawPart)
{
  const drawing = drawPart(plantPot({ width: 100, depth: 80, thickness: 4 }).bottom);
  const svg = drawing.querySelector("svg");
  // 100 by 80, 4 past the walls and 5 of margin on every side
  if (svg.getAttribute("width") !== "118mm") throw new Error("width is " + svg.getAttribute("width"));
  if (svg.getAttribute("viewBox") !== "-9 -9 118 98") throw new Error("viewBox is " + svg.getAttribute("viewBox"));
  const d = svg.querySelector("path").getAttribute("d");
  if (!/^(M [-\d.]+ [-\d.]+( L [-\d.]+ [-\d.]+)+ Z ?)+$/.test(d)) throw new Error("path is not a list of closed outlines");
  const link = drawing.querySelector("a[download='bottom.svg']");
  const file = decodeURIComponent(link.getAttribute("href"));
  if (!file.startsWith("data:image/svg+xml,<svg") || !file.includes('width="118mm"') || !file.includes(d)) throw new Error("the saved file is not the drawing");
  return "118mm";
};

export default function define(runtime, observer) {
  const main = runtime.module();
  const $def = (pid, name, deps, fn) => {
    main.variable(observer(name)).define(name, deps, fn).pid = pid;
  };

  $def("_e82nxn", null, ["md"], _e82nxn);  
  $def("_potdims", "viewof dimensions", ["Inputs"], _potdims);  
  $def("_potdimv", "dimensions", ["Generators","viewof dimensions"], _potdimv);  
  $def("_potnotes", null, ["md"], _potnotes);  
  $def("_potfronth", null, ["md"], _potfronth);  
  $def("_potfront", "pot_front", ["drawPart","parts"], _potfront);  
  $def("_1389ora", null, ["md"], _1389ora);  
  $def("_u2ge3q", "pot_side", ["drawPart","parts"], _u2ge3q);  
  $def("_12lymt5", null, ["md"], _12lymt5);  
  $def("_1mf1jvh", "pot_top", ["drawPart","parts"], _1mf1jvh);  
  $def("_9g5ror", null, ["md"], _9g5ror);  
  $def("_1lspqoj", "pot_bottom", ["drawPart","parts"], _1lspqoj);  
  $def("_1so5ece", null, ["md"], _1so5ece);  
  $def("_wu5u7", "pot_cap", ["drawPart","parts"], _wu5u7);  
  $def("_1plj4kf", null, ["md"], _1plj4kf);  
  $def("_1kbzws8", "viewof n", ["Inputs"], _1kbzws8);  
  $def("_1ydeilc", "n", ["Generators","viewof n"], _1ydeilc);  
  $def("_123rney", "viewof extension", ["Inputs"], _123rney);  
  $def("_1plqgqn", "extension", ["Generators","viewof extension"], _1plqgqn);  
  $def("_acn27w", "saucer_main", ["drawPart","parts"], _acn27w);  
  $def("_rzflzq", "saucer_top", ["drawPart","parts"], _rzflzq);  
  $def("_potusage", null, ["md"], _potusage);  
  $def("_potparts", "parts", ["plantPot","dimensions","n","extension"], _potparts);  
  $def("_pothow", null, ["md"], _pothow);  
  $def("_potfn", "plantPot", ["tabCells","offsetLoop"], _potfn);  
  $def("_pottabs", "tabCells", [], _pottabs);  
  $def("_potoff", "offsetLoop", [], _potoff);  
  $def("_potpath", "partPath", [], _potpath);  
  $def("_potdraw", "drawPart", ["htl","partPath"], _potdraw);  
  $def("_pottests", null, ["md"], _pottests);  
  $def("_potsweep", "testPots", [], _potsweep);  
  $def("_potunder", "undersideOf", [], _potunder);  
  $def("_potsolid", "isWood", [], _potsolid);  
  $def("_potwalls", "wallsAt", ["isWood"], _potwalls);  
  $def("_potring", "wallPoints", ["testPoints"], _potring);  
  $def("_potrandom", "testPoints", [], _potrandom);  
  $def("_pott1", "test_walls_meet_at_the_corners", ["testPots","plantPot","testPoints","wallPoints","wallsAt","undersideOf"], _pott1);  
  $def("_pott2", "test_tabs_fill_the_slots", ["testPots","plantPot","wallPoints","wallsAt","isWood","undersideOf"], _pott2);  
  $def("_pott3", "test_feet_stand_in_the_saucer", ["testPots","plantPot","wallPoints","wallsAt","isWood","undersideOf"], _pott3);  
  $def("_pott7", "test_pots_stand_side_by_side", ["testPots","plantPot"], _pott7);  
  $def("_pott4", "test_lines_do_not_cross", ["testPots","plantPot"], _pott4);  
  $def("_pott5", "test_kerf_tightens_the_joints", ["plantPot"], _pott5);  
  $def("_pott6", "test_drawing_is_the_part_in_mm", ["plantPot","drawPart"], _pott6);  
  return main;
}
