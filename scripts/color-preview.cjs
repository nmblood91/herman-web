// The colour preview's images (public/preview/), from the home scene's renders.
// See docs/renders.md, "Colour preview".
//
//   node scripts/color-preview.cjs batches <folder>
//     writes five SolidCraft batches into <folder>: base.json (every colour
//     group white, for the base render), mask-a.json (frame red, rears green,
//     fronts blue, everything else black), mask-b.json (rail covers red, shelf
//     green), mask-c.json (lid border red, lettering green, corner inlays blue)
//     and mask-d.json (lid side inlays red, accents green). Take an
//     edit.checkpoint first and restore it after: they repaint the whole model.
//     mask-c and mask-d are rendered for every view: all four show the lid.
//
//   node scripts/color-preview.cjs images <folder>
//     reads <view>-base.png, <view>-a.png and <view>-b.png (and for the lid
//     views <view>-c.png and <view>-d.png) from <folder> for each view, and writes public/preview/<view>.webp and one alpha mask per
//     group, <view>-<group>.png, scaled down to 1600 × 1200.

const fs = require("fs");
const path = require("path");

// The views, in carousel order. Their cameras are the home shots' in
// scripts/guide-renders.json; the base render uses that shot's light grey
// background, the two masks a black one.
const views = ["hero", "face", "water", "motor"];
// The views that show the electronics box lid, whose parts get masks of their
// own (src/data/colors.ts, lidParts).
const lidViews = ["hero", "face", "water", "motor"];

const range = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1));
// SolidCraft names a feature's extra bodies "name (2)", "name (3)"...
const numbered = (name, i) => (i === 1 ? name : `${name} (${i})`);

// Which bodies each colour group is (src/data/colors.ts has the groups).
const groups = {
  frame: ["Frame"],
  rears: [
    "rear",
    "right rear",
    "box",
    "base",
    "base (2)",
    "gantry adapter",
  ],
  // The lid's raised parts, each its own part in the multicolour lid print.
  border: ["Front border"],
  lettering: range(6, (i) => numbered("Herman lettering", i)),
  corners: range(4, (i) => numbered("Front corner inlays", i)),
  sides: range(4, (i) => numbered("Front side inlays", i)),
  accents: [
    ...range(4, (i) => numbered("Front side accents", i)),
    ...range(6, (i) => numbered("Front accent inlays", i)),
    ...range(2, (i) => numbered("Front chevrons", i)),
  ],
  fronts: [
    "front",
    "left front",
    "right front",
    "gantry face",
    "frontcover",
    "frontcover (2)",
    "backcover",
    "backcover (2)",
  ],
  covers: ["left cover", "right gantry cover"],
  shelf: ["Shelf bottom (white board)"],
};
// The shelf's top face carries its own appearance, which beats the body's.
const shelfTop = { body: "Shelf bottom (white board)", point: [-235.47, -91.14, 120] };
// The nozzle tube is part of the gantry face but printed in the rears'
// colour, so its faces carry their own appearance too (world points, with
// the carriage at x 0).
const nozzle = [
  [0, 100, 399.5],
  [0, 100, 390.5],
  [4.5, 100, 395],
  [-4.5, 100, 395],
  [0, 81.12, 398.02],
  [0, 71.21, 391.54],
  [0, 69.79, 388.94],
  [3.55, 71.35, 385.66], // the slanted cut at the tip
].map((point) => ({ body: "gantry face", point }));

// Every other body in the render copy, with the see-through ones' opacity,
// so the masks are hidden behind exactly what hides the base render.
const others = [
  ...range(4, (i) => `Mini V wheel ${i}`),
  "Spacer 1",
  "Spacer 2",
  "Eccentric spacer 3",
  "Eccentric spacer 4",
  "LED strip",
  "LED cable",
  ...range(4, (p) => [
    `Pot ${p}`,
    `Soil ${p}`,
    `Plant ${p} outer`,
    ...range(7, (i) => `Plant ${p} outer ${i}`),
    `Plant ${p} inner`,
    ...range(4, (i) => `Plant ${p} inner ${i}`),
    `Soil sensor ${p}`,
    `Soil sensor ${p} head`,
    ...range(3, (i) => `Sensor cord ${p} ${i}`),
  ]).flat(),
  "Cable chain bend",
  "Cable chain top run",
  "Cable chain bottom run",
  "Reservoir neck",
  "V-slot 2020",
  "Gantry plate",
  "NEMA 17",
  ...range(4, (i) => `M3x10 motor screw ${i}`),
  "GT2 pulley 20T",
  ...["", " L2", " R2"].flatMap((s) => [`Shoulder bolt 5x14 M4${s}`, `Washer front${s}`, `GT2 idler 20T${s}`, `Spacer 4 mm${s}`]),
  "GT2 belt",
  "Googly eye L",
  "Pupil L",
  "Googly eye R",
  "Pupil R",
  "Pump head",
  "Pump motor",
  "M3x10 pump screw 1",
  "M3x10 pump screw 2",
  "Pump tube in",
  "Pump tube out",
  ...range(5, (i) => `M4x12 left gantry ${i}`),
  ...range(5, (i) => `M4x12 right gantry ${i}`),
  "M5x16 frame left",
  "M5x16 frame right",
  "M5x16 left cover top",
  "M5x16 left cover bottom",
  "M5x16 right cover top",
  "M5x16 right cover bottom",
  ...range(4, (i) => `M3x6 gantry face ${i}`),
  // The belt tensioner block is bought aluminium, not printed: it keeps its colour.
  "Belt clamp block",
  "M4x12 clamp bolt",
  "M4x8 cable chain 1",
  "M4x8 cable chain 2",
  ...range(4, (i) => `M4x8 electronics front ${i}`),
  ...range(4, (i) => `M4x12 sub hub left ${i}`),
  ...range(4, (i) => `M4x12 sub hub right ${i}`),
  ...range(4, (i) => `M5x10 flat head ${i}`),
];
const seeThrough = {
  "Shelf top (glass)": 0.35,
  Reservoir: 0.3,
  "Reservoir water": 0.55,
  ...Object.fromEntries([...range(4, (i) => `Suction tube ${i}`), ...range(3, (i) => `Tube to chain ${i}`)].map((n) => [n, 0.85])),
};

// Which group each mask render shows in its red, green and blue.
const maskSets = [
  ["a", ["frame", "rears", "fronts"]],
  ["b", ["covers", "shelf"]],
  ["c", ["border", "lettering", "corners"]],
  ["d", ["sides", "accents"]],
];

const paint = (bodies, color, opacity) => ({
  command: "appearance.assign",
  params: { bodies, color, ...(opacity ? { opacity } : {}) },
});
const paintShelfTop = (color) => ({ command: "appearance.assign", params: { faces: [shelfTop], color } });
const paintNozzle = (color) => ({ command: "appearance.assign", params: { faces: nozzle, color } });

function batches(dir) {
  const black = "#000000";
  const everythingBlack = [
    paint(others, black),
    ...Object.entries(seeThrough).map(([n, o]) => paint([n], black, o)),
  ];
  const write = (name, steps) => fs.writeFileSync(path.join(dir, name), JSON.stringify({ commands: steps }));
  const all = Object.values(groups).flat();
  write("base.json", [paint(all, "#FFFFFF"), paintShelfTop("#FFFFFF"), paintNozzle("#FFFFFF")]);
  // One mask render: the named groups red, green and blue, the rest black.
  const mask = (r, g, b) => {
    const lit = [r, g, b];
    const steps = [...everythingBlack, paint(all.filter((n) => !lit.some((k) => k && groups[k].includes(n))), black)];
    lit.forEach((k, c) => k && steps.push(paint(groups[k], ["#FF0000", "#00FF00", "#0000FF"][c])));
    // The nozzle goes with the rears, the shelf's top face with the shelf.
    steps.push(paintNozzle(lit.includes("rears") ? "#00FF00" : black));
    steps.push(paintShelfTop(lit.includes("shelf") ? ["#FF0000", "#00FF00", "#0000FF"][lit.indexOf("shelf")] : black));
    return steps;
  };
  for (const [s, names] of maskSets) write(`mask-${s}.json`, mask(...names));
  console.log(`${others.length + Object.keys(seeThrough).length} other bodies; wrote base.json and ${maskSets.map(([s]) => `mask-${s}.json`).join(", ")}`);
}

// A pixel belongs to a channel when that channel is clearly the strongest:
// shading darkens the flat colours but keeps which channel leads.
function classify(data, channels) {
  const n = data.length / channels;
  const out = [new Uint8Array(n), new Uint8Array(n), new Uint8Array(n)];
  for (let i = 0; i < n; i++) {
    const p = data.subarray(i * channels, i * channels + 3);
    const max = Math.max(p[0], p[1], p[2]);
    if (max < 24) continue;
    const c = p.indexOf(max);
    const rest = Math.max(...[0, 1, 2].filter((k) => k !== c).map((k) => p[k]));
    if (max > rest * 1.8) out[c][i] = 255;
  }
  return out;
}

async function images(dir) {
  const sharp = require("sharp");
  const outDir = path.join(__dirname, "..", "public", "preview");
  const size = { width: 1600, height: 1200 };
  for (const v of views) {
    const file = (s) => path.join(dir, `${v}-${s}.png`);
    await sharp(file("base")).resize(size).webp({ quality: 88 }).toFile(path.join(outDir, `${v}.webp`));
    const masks = {};
    for (const [s, names] of maskSets.filter(([s]) => "ab".includes(s) || lidViews.includes(v))) {
      const { data, info } = await sharp(file(s)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
      classify(data, info.channels).forEach((alpha, c) => {
        if (names[c]) masks[names[c]] = { alpha, info };
      });
    }
    for (const [g, { alpha, info }] of Object.entries(masks)) {
      // White everywhere; the alpha says where the group is. Classify at full
      // size and scale down, so the edges come out soft.
      const rgba = Buffer.alloc(info.width * info.height * 4, 255);
      for (let i = 0; i < alpha.length; i++) rgba[i * 4 + 3] = alpha[i];
      await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
        .resize(size)
        .png({ compressionLevel: 9, palette: false })
        .toFile(path.join(outDir, `${v}-${g}.png`));
    }
    console.log(v, Object.keys(masks).join(" "));
  }
}

const [mode, dir] = process.argv.slice(2);
if (!dir) throw new Error("Usage: node scripts/color-preview.cjs batches|images <folder>");
if (mode === "batches") batches(dir);
else if (mode === "images") images(dir);
else throw new Error(`Unknown mode ${mode}`);
