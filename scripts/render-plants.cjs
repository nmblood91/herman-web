// Writes the SolidCraft batch that adds four 1.75 gal pots of succulents to a
// render copy of the assembly, for the home page shots (see docs/renders.md).
//
//   node scripts/render-plants.cjs <out.json>
const fs = require('fs');
const out = process.argv[2];
// x: every pot's centre is 109 mm from the side wall of its sub hub (walls at x ±230.25 and ±260.25), so the four sensor cords (render-props.cjs) arch alike.
const pots = [[-369.25, 1], [-121.25, 0.85], [121.25, 0.95], [369.25, 0.8]];
// Centred on the bottom board (y -161..161); the pot rims (r 111) stay 30 mm clear of the cable chain lying behind them (y 141).
const y = 0, floor = 120;
const steps = [];
const leaf = (p, kind, cx, s, xdir, pts, thick, count) => {
  const name = `Plant ${p} ${kind}`;
  steps.push(
    { command: 'sketch.create', params: { plane: { origin: [cx, y, floor + 187], x_dir: xdir, y_dir: [0, 0, 1] }, name: `${name} leaf` } },
    { command: 'sketch.line', params: { points: pts.map(([a, b]) => [+(a * s).toFixed(1), +(b * s).toFixed(1)]), closed: true } },
    { command: 'sketch.finish', params: {} },
    { command: 'solid.extrude', params: { direction: 'symmetric', distance: thick, operation: 'new', name: `${name} leaf`, body_name: name } },
    { command: 'solid.pattern.circular', params: { bodies: [name], axis: { origin: [cx, y, 0], dir: [0, 0, 1] }, count, body_name_template: `${name} {i}`, name: `${name} ring` } },
  );
  return [name, ...Array.from({ length: count - 1 }, (_, i) => `${name} ${i + 1}`)];
};
const colour = { pot: [], soil: [], outer: [], inner: [] };
pots.forEach(([cx, s], i) => {
  const p = i + 1;
  steps.push(
    { command: 'sketch.create', params: { plane: { origin: [cx, y, floor], x_dir: [1, 0, 0], y_dir: [0, 1, 0] }, name: `Pot ${p} base` } },
    { command: 'sketch.circle.center', params: { center: [0, 0], diameter: 180 } },
    { command: 'sketch.finish', params: {} },
    { command: 'solid.extrude', params: { distance: 185, taper: '5.4 deg', operation: 'new', name: `Pot ${p}`, body_name: `Pot ${p}` } },
    { command: 'solid.cylinder', params: { base: [cx, y, floor + 170], diameter: 222, height: 15, operation: 'join', targets: [`Pot ${p}`], name: `Pot ${p} lip` } },
    { command: 'solid.cylinder', params: { base: [cx, y, floor + 185], diameter: 200, height: 2, operation: 'new', name: `Soil ${p}`, body_name: `Soil ${p}` } },
  );
  colour.pot.push(`Pot ${p}`);
  colour.soil.push(`Soil ${p}`);
  colour.outer.push(...leaf(p, 'outer', cx, s, [1, 0, 0], [[4, 0], [22, 0], [88, 38], [80, 48]], 16, 8));
  colour.inner.push(...leaf(p, 'inner', cx, s, [0.809, 0.588, 0], [[0, 0], [14, 0], [46, 52], [38, 58]], 13, 5));
});
steps.push(
  { command: 'appearance.assign', params: { bodies: colour.pot, color: '#C0643E' } },
  { command: 'appearance.assign', params: { bodies: colour.soil, color: '#4A3426' } },
  { command: 'appearance.assign', params: { bodies: colour.outer, color: '#86B07E' } },
  { command: 'appearance.assign', params: { bodies: colour.inner, color: '#5E9460' } },
  { command: 'measure', params: { summary: true, within: { min: [-500, -120, 110], max: [500, 200, 380] }, mode: 'inside' } },
);
fs.writeFileSync(out, JSON.stringify({ commands: steps }));
console.log(steps.length, 'steps');
