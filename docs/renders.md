# CAD renders: shots and angles

Every rendered picture on the site comes from the Herman assembly in SolidCraft. This page lists each shot: where it's used, what it shows and from where. The exact numbers live in [scripts/guide-renders.json](../scripts/guide-renders.json), so a reshoot lines up with the pictures already on the site.

## The two scenes

All shots are rendered from a **copy** of `Documents\herman\cad\herman assembly.sc`, never the original, because each scene adds things the real assembly doesn't have.

- **Guide scene:** the assembly plus the props the CAD leaves out. `node scripts/render-props.cjs <out.json>` writes the SolidCraft batch that adds them (it replaces the `setup` steps in the JSON):
  - a stand-in LED strip down the middle of the underside of the glass, with its cable at the left end
  - the cable chain: from under the carriage it folds down in a ⊂ to the bottom board, and lies on the board to its fixed end at x 461
  - the pump tubes: the left one down to the board and into the chain's fixed end, the right one into the reservoir
  - a 2 L reservoir on the floor beside the right end
  - a soil sensor per pot: a black cord out of the side slot of its sub hub, arching 17 mm out and down to a green probe with a black head. Only 8 mm of green shows above the soil.

  The bottom shelf stays white, as it is in the kit. The six guide pictures were shot before the chain, tubes, reservoir and sensors were added, so they don't show them yet.
- **Home scene:** the guide scene plus four 1.75 gal pots of blocky succulents on the bottom shelf, and the bottom shelf in dark brown (`#3B2A22`). `node scripts/render-plants.cjs <out.json>` writes the SolidCraft batch that builds the pots and plants. Build the plants before the props, because the sensors go in the pots.
  - The pots are 215 mm across the top and 185 mm tall.
  - They're centred front to back on the board, and their rims stay 30 mm clear of the chain behind them.
  - Each pot's centre is 109 mm from the side wall of its sub hub, so all four sensor cords arch alike: x ±121.25 and ±369.25.
  - The rosettes stay under 58 mm tall, so they clear the gantry face, whose lowest point is at z 382.

## Guide shots

These are 2400 × 1500 on a warm grey background (240, 238, 233), cropped into `src/assets/guide/`.

| Picture | Used on | Angle | What's in it |
|---|---|---|---|
| `render-shelf` | Assemble the shelf | Whole shelf from the front right, slightly above | Only the frame and both shelves |
| `render-carriage` | Build the carriage | Close, from the front left, slightly below the rail | The carriage on the rail, drawn see-through, with the eccentric nuts in orange |
| `render-rail-end` | Fit the rail | The left end from the front right, above | Everything. The rail goes into the holder and its cover |
| `render-eyes` | Give Herman eyes | Straight at the face, slightly right | Everything, cropped tight on the face |
| `render-modules` | Mount the modules | Whole shelf from the front right, about level with the top shelf | Everything: box, sub hubs, pump |
| `render-led-strip` | Stick the LED strip | From below, looking up at the glass | Everything. The strip runs down the middle, with the cable at the left |

## Home page carousel

These are 2000 × 1500 on a light grey background (236, 236, 236). They're used as they are, in `src/assets/home/`, and shown by `src/components/HomeCarousel.astro`.

| Picture | Angle | What's in it |
|---|---|---|
| `hero` | Whole shelf from the front right, slightly above | The full home scene |
| `face` | Close on the carriage, from above the front frame bar | The googly-eyed face with the "Herman" box above it, and plants below |
| `motor` | The motor end, from the front right | Stepper, belt, pump, and the end plant |
| `water` | Low from the front right, at the right half of the shelf | The soil sensors and their cords, both pump tubes, the reservoir, and the chain's fixed end on the board |

## Reshooting

1. Copy the current assembly into SolidCraft's working folder and open it.
2. For home shots, run the plant batch and turn the bottom shelf brown. Then, for every shot, run the props batch from `render-props.cjs` (add `--no-strip` if the copy already has the strip).
3. For each shot, save its camera with `render.settings.set`. Set what it shows, then render it and export it under the shot's `file` name.
4. Run `node scripts/crop-renders.cjs <export folder>`. It writes every picture to its place in `src/assets/`.

Things to know:

- **Keep the camera 500 mm or more from what it's aiming at.** Closer than that, the renderer drops the rail. Render from further out and crop instead.
- **Give `render.export` the render's job number.** Without it, it exports the previous picture. It also answers "not completed" until the render is done. `render.status` with the job says when it has finished.
- **Take a checkpoint before see-through colours** (the carriage shot), and restore it after, so they don't leak into other shots.
- **Reshoot the colour preview with the home shots.** `/customize` shows the same four views, recoloured from its own renders in `public/preview/`; see the README's "Colour preview" for `scripts/color-preview.cjs`.

To add a shot, add it to the JSON with its camera, what it shows and its crop. Then add a row here.
