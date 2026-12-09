// Writes the SolidCraft batch that adds what the CAD assembly leaves out, to a
// render copy of it (see docs/renders.md): the LED strip, the cable chain, the
// silicone tubes, a water reservoir on the floor, and the soil sensors with
// their cords. Every shot uses these.
//
//   node scripts/render-props.cjs <out.json> [--no-strip]
//
// --no-strip leaves out the LED strip, for a copy that already has it.

const fs = require("fs");
const out = process.argv[2];
if (!out) throw new Error("Give the file to write the batch to");

const steps = [];
const add = (command, params) => steps.push({ command, params });
const colour = (bodies, color, opacity) =>
  add("appearance.assign", { bodies, color, ...(opacity ? { opacity } : {}) });

const strip = !process.argv.includes("--no-strip");
// LED strip down the middle of the glass's underside, cable end at the left.
if (strip) {
  add("solid.box", {
    name: "LED strip",
    body_name: "LED strip",
    operation: "new",
    corner: [-470, -5, 909],
    length: 940,
    width: 10,
    height: 2,
  });
  add("solid.box", {
    name: "LED cable",
    body_name: "LED cable",
    operation: "new",
    corner: [-492, -2, 906],
    length: 22,
    width: 4,
    height: 3,
  });
  colour(["LED strip"], "#f4f4f2");
  colour(["LED cable"], "#1a1a1a");
  // The 5050 LEDs on it, 60 a metre, so it reads as an LED strip.
  const chips = [];
  for (let i = 0; i < 56; i++) {
    const name = `LED ${i + 1}`;
    add("solid.box", {
      name,
      body_name: name,
      operation: "new",
      corner: [-460.83 + (i * 1000) / 60, -2.5, 908],
      length: 5,
      width: 5,
      height: 1,
    });
    chips.push(name);
  }
  colour(chips, "#f2cf5b");
}

// Cable chain: a tall U on its side, seen from the front as ⊂. The top run is
// screwed under the carriage (its screws are at x 0, z 368); it runs left to
// the bend, which drops to the bottom board, and the bottom run lies on the
// board to its fixed end at x 461, screwed to the board, where the tube goes
// in. The bend's radius follows from the two heights.
const chain = {
  y: 141,
  w: 15,
  h: 13,
  bendX: -230,
  top: 368,
  board: 120,
  carriageEnd: 12,
  endX: 461,
};
chain.R = (chain.top - chain.board - chain.h) / 2; // to the centre line
const cz = chain.top - chain.h / 2 - chain.R; // the bend's centre
const outerR = chain.R + chain.h / 2,
  innerR = chain.R - chain.h / 2;
add("solid.cylinder", {
  name: "Cable chain bend",
  body_name: "Cable chain bend",
  operation: "new",
  radius: outerR,
  height: chain.w,
  axis: [0, 1, 0],
  base: [chain.bendX, chain.y, cz],
});
add("solid.cylinder", {
  name: "Cable chain bend inside",
  operation: "cut",
  targets: ["Cable chain bend"],
  radius: innerR,
  height: chain.w,
  axis: [0, 1, 0],
  base: [chain.bendX, chain.y, cz],
});
add("solid.box", {
  name: "Cable chain bend half",
  operation: "cut",
  targets: ["Cable chain bend"],
  corner: [chain.bendX, chain.y - 1, cz - outerR - 1],
  length: outerR + 1,
  width: chain.w + 2,
  height: 2 * outerR + 2,
});
add("solid.box", {
  name: "Cable chain top run",
  body_name: "Cable chain top run",
  operation: "new",
  corner: [chain.bendX, chain.y, chain.top - chain.h],
  length: chain.carriageEnd - chain.bendX,
  width: chain.w,
  height: chain.h,
});
add("solid.box", {
  name: "Cable chain bottom run",
  body_name: "Cable chain bottom run",
  operation: "new",
  corner: [chain.bendX, chain.y, cz - outerR],
  length: chain.endX - chain.bendX,
  width: chain.w,
  height: chain.h,
});
colour(
  ["Cable chain bend", "Cable chain top run", "Cable chain bottom run"],
  "#1a1a1a",
);

// Reservoir: a 2 L bottle on the floor, close beside the right end of the shelf.
const res = { x: 590, y: 60, d: 130, h: 220 };
add("solid.cylinder", {
  name: "Reservoir",
  body_name: "Reservoir",
  operation: "new",
  diameter: res.d,
  height: res.h,
  base: [res.x, res.y, 0],
});
add("solid.cylinder", {
  name: "Reservoir neck",
  body_name: "Reservoir neck",
  operation: "new",
  diameter: 50,
  height: 22,
  base: [res.x, res.y, res.h],
});
add("solid.cylinder", {
  name: "Reservoir water",
  body_name: "Reservoir water",
  operation: "new",
  diameter: res.d - 8,
  height: 150,
  base: [res.x, res.y, 4],
});
colour(["Reservoir"], "#dcebf2", 0.3);
colour(["Reservoir neck"], "#2f6fb0");
colour(["Reservoir water"], "#6bb4e0", 0.55);

// Tubes and cords as straight runs between points (7 mm silicone tube by
// default). Each run is made a radius longer at both ends, so the joints close up.
const tube = (name, points, { d: dia = 7, color = "#e9e4d8", opacity = 0.85 } = {}) => {
  const names = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b] = [points[i], points[i + 1]];
    const d = b.map((v, k) => v - a[k]);
    const len = Math.hypot(...d);
    const u = d.map((v) => v / len);
    const r = dia / 2;
    const n = `${name} ${i + 1}`;
    add("solid.cylinder", {
      name: n,
      body_name: n,
      operation: "new",
      diameter: 2 * r,
      height: +(len + 2 * r).toFixed(2),
      axis: u.map((v) => +v.toFixed(5)),
      base: a.map((v, k) => +(v - u[k] * r).toFixed(2)),
    });
    names.push(n);
  }
  colour(names, color, opacity);
};
// Left pump stub (x 527.5, ends at z 324): drops to the bottom board and feeds
// into the chain's fixed end. Inside the chain it runs up to the carriage and
// round the back of it to the nozzle hole; that part is hidden, so not drawn.
const chainMid = [chain.y + chain.w / 2, chain.board + chain.h / 2];
tube("Tube to chain", [
  [527.5, 139.5, 324],
  [527.5, 139.5, 150],
  [515, 146, chainMid[1] + 1],
  [chain.endX + 2, chainMid[0], chainMid[1]], // its end goes 1.5 mm into the chain
]);
// Right pump stub (x 547.5): down into the reservoir, to near its bottom.
tube("Suction tube", [
  [547.5, 139.5, 324],
  [549, 132, 290],
  [570, 95, 262],
  [res.x, res.y, 252],
  [res.x, res.y, 15],
]);

// Soil sensors: a black cord out of the slot in each side wall of a sub hub
// (outer walls at x ±230.25 and ±260.25; the slot is at y 2..8, at the seam
// with the cover, z 441) down to a green probe in the pot on that side. The
// probe is almost all buried: only 8 mm shows above the soil (top z 307).
// The pots are at x ±121.25 and ±369.25, y 0 (scripts/render-plants.cjs),
// each 109 mm from its hub's wall, so every cord arches out 17 mm alike.
const probes = [
  { pot: -369.25, wall: -260.25, dir: 1 },
  { pot: -121.25, wall: -230.25, dir: -1 },
  { pot: 121.25, wall: 230.25, dir: 1 },
  { pot: 369.25, wall: 260.25, dir: -1 },
];
const probeNames = [],
  headNames = [];
probes.forEach(({ pot, wall, dir }, i) => {
  const n = `Soil sensor ${i + 1}`;
  // In line with the slot (y 5), so the cord drops without going forward or
  // back; 92 mm out from the pot's centre, past the longest leaf tips (88).
  const x = pot + dir * 92,
    y = 5;
  const top = 307 + 8;
  add("solid.box", {
    name: n,
    body_name: n,
    operation: "new",
    corner: [x - 1.5, y - 10, top - 40],
    length: 3,
    width: 20,
    height: 40,
  });
  probeNames.push(n);
  // The sensor's head: a slightly thicker black block on top of the probe.
  const cap = { t: 6, w: 22, h: 10 };
  add("solid.box", {
    name: `${n} head`,
    body_name: `${n} head`,
    operation: "new",
    corner: [x - cap.t / 2, y - cap.w / 2, top],
    length: cap.t,
    width: cap.w,
    height: cap.h,
  });
  headNames.push(`${n} head`);
  tube(
    `Sensor cord ${i + 1}`,
    [
      [wall + dir * 4, y, 443.5], // inside the wall
      [wall - dir * 8, y, 443.5], // out of the slot
      [x, y, 405],
      [x, y, top + 10], // into the head
    ],
    { d: 4, color: "#1a1a1a", opacity: null },
  );
});
colour(probeNames, "#3f8f4a");
colour(headNames, "#1a1a1a");

fs.writeFileSync(out, JSON.stringify({ commands: steps }));
console.log(steps.length, "steps");
