// Crops the guide's CAD renders into src/assets/guide/, as scripts/guide-renders.json says.
//
//   node scripts/crop-renders.cjs <folder with the exported PNGs>

const sharp = require('sharp');
const { shots, background } = require('./guide-renders.json');

const from = process.argv[2];
if (!from) throw new Error('Give the folder with the exported renders');
const [r, g, b] = background;

(async () => {
  for (const shot of shots) {
    const file = `${from}/${shot.file}.png`;
    const img =
      shot.crop === 'trim'
        ? sharp(await sharp(file).trim({ threshold: 10 }).toBuffer()).extend({ top: 60, bottom: 60, left: 60, right: 60, background: { r, g, b } })
        : sharp(file).extract(shot.crop);
    const info = await img.png().toFile(`src/assets/guide/${shot.out}.png`);
    console.log(shot.out, `${info.width}x${info.height}`);
  }
})();
