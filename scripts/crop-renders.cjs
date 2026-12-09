// Crops the site's CAD renders into src/assets/, as scripts/guide-renders.json
// says (src/assets/guide/ unless a shot names another `dir`). See docs/renders.md.
//
//   node scripts/crop-renders.cjs <folder with the exported PNGs>

const { mkdirSync } = require('node:fs');
const sharp = require('sharp');
const { shots, background } = require('./guide-renders.json');

const from = process.argv[2];
if (!from) throw new Error('Give the folder with the exported renders');
const [r, g, b] = background;

(async () => {
  for (const shot of shots) {
    const file = `${from}/${shot.file}.png`;
    const pad = shot.transparent ? { r: 0, g: 0, b: 0, alpha: 0 } : { r, g, b };
    const img =
      shot.crop === 'none'
        ? sharp(file)
        : shot.crop === 'trim'
          ? sharp(await sharp(file).trim({ threshold: 10 }).toBuffer()).extend({ top: 60, bottom: 60, left: 60, right: 60, background: pad })
          : sharp(file).extract(shot.crop);
    const dir = `src/assets/${shot.dir ?? 'guide'}`;
    mkdirSync(dir, { recursive: true });
    const info = await img.png().toFile(`${dir}/${shot.out}.png`);
    console.log(`${dir}/${shot.out}`, `${info.width}x${info.height}`);
  }
})();
