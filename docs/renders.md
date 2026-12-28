# CAD renders: shots and angles

Every rendered picture on the site comes from the Herman assembly in SolidCraft. This page lists each shot: where it's used, what it shows and from where. The exact numbers live in [scripts/guide-renders.json](../scripts/guide-renders.json), so a reshoot lines up with the pictures already on the site.

## The two scenes

All shots are rendered from a **copy** of `C:\Users\Higgins\Craft\herman\cad\herman assembly.sc`, never the original, because each scene adds things the real assembly doesn't have.

- **Guide scene:** the assembly plus the props the CAD leaves out. `node scripts/render-props.cjs <out.json>` writes the SolidCraft batch that adds them (it replaces the `setup` steps in the JSON):
  - a stand-in LED strip down the middle of the underside of the glass, with its cable at the left end, and 56 yellow 5 mm LED chips on it (60 a metre) so it reads as a strip
  - the cable chain: from under the carriage it folds down in a ⊂ to the bottom board, and lies on the board to its fixed end at x 461
  - the pump tubes: the left one down to the board and into the chain's fixed end, the right one into the reservoir
  - a 2 L reservoir on the floor beside the right end
  - a soil sensor per pot: a black cord out of the side slot of its sub hub, arching 17 mm out and down to a green probe with a black head. Only 8 mm of green shows above the soil.

  The bottom shelf is dark brown (`#3B2A22`), as in every scene: IKEA no longer sells the VITTSJÖ with a white board. In practice the guide scene is the home scene with the plants, pots, soil and sensors hidden, so the guide pictures show the chain, tubes and reservoir and the lid in the default colours.
- **Home scene:** the guide scene plus four 1.75 gal pots of blocky succulents on the bottom shelf. `node scripts/render-plants.cjs <out.json>` writes the SolidCraft batch that builds the pots and plants. Build the plants before the props, because the sensors go in the pots.
  - The pots are 215 mm across the top and 185 mm tall.
  - They're centred front to back on the board, and their rims stay 30 mm clear of the chain behind them.
  - Each pot's centre is 109 mm from the side wall of its sub hub, so all four sensor cords arch alike: x ±121.25 and ±369.25.
  - The rosettes stay under 58 mm tall, so they clear the gantry face, whose lowest point is at z 382.

## Guide shots

These are 2400 × 1500 on a warm grey background (240, 238, 233), cropped into `src/assets/guide/`.

| Picture | Used on | Angle | What's in it |
|---|---|---|---|
| `render-shelf` | Assemble the shelf | Whole shelf from the front right, slightly above | Only the frame and both shelves |
| `render-carriage` | Build the carriage | Close, from the front left, slightly below the rail. Shot with fov 0.3 from 600 mm, because the raster renderer drops the rail when the camera is closer than about 500 mm | The carriage on the rail, drawn see-through, with the eccentric nuts in orange |
| `render-rail-end` | Fit the rail | The left end from the front right, above | Everything. The rail goes into the holder and its cover |
| `render-eyes` | Give Herman eyes | Straight at the face, slightly right | Everything, cropped tight on the face |
| `render-modules` | Mount the modules | Whole shelf from the front right, about level with the top shelf | Everything: box, sub hubs, pump |
| `render-led-strip` | Stick the LED strip | From below, looking up at the glass | Everything. The strip runs down the middle, with the cable at the left |

## Home page carousel

These are 2000 × 1500 on a light grey background (236, 236, 236). They're used as they are, in `src/assets/home/`, and shown by `src/components/HomeCarousel.astro` in this order: face, hero, water, sensor, strip.

| Picture | Angle | What's in it |
|---|---|---|
| `face` | Close on the carriage, looking down over the front frame bar, with a long lens | The googly-eyed face and nozzle, the "Herman" box and its inlays above, and plants below |
| `hero` | Whole shelf from the front right, slightly above | The full home scene |
| `water` | Low from the front right, at the right half of the shelf | The soil sensors and their cords, both pump tubes, the reservoir, and the chain's fixed end on the board |
| `sensor` | Close on the two left-middle pots, from the front right | Two sensor cords dropping from the left sub hub into their pots |
| `strip` | From below the glass at the left end, looking up | The LED strip with its chips and cable |

The `motor` camera in the JSON isn't on the home page any more: only the colour preview uses it.

## Reshooting

1. Open the home scene, `C:\Users\Higgins\Craft\herman\cad\renders\assembly-renders.sc`. The CAD lives on the desktop and is shared to the laptop at the same path (see the hub item in [TODO.md](TODO.md)). The scene already has the plants, props, LED chips and brown shelf, and its parts are **linked**, by relative path, to the real files one folder up (VITTSJÖ frame, gantry left, gantry right, electronics box, gantry adapter, and sensor branch for both sub hubs). Run `component.update_links` (Update Links in the app) so it picks up your latest saves. Never have the scene open on both machines at once.
2. To build a scene from scratch instead: copy the current assembly, run the plant batch and turn the bottom shelf brown for home shots, then run the props batch from `render-props.cjs` (add `--no-strip` if the copy already has the strip).
3. For each shot, save its camera with `render.settings.set`. Set what it shows, then render it and export it under the shot's `file` name.
4. Run `node scripts/crop-renders.cjs <export folder>`. It writes every picture to its place in `src/assets/`. Add `guide` or `home` to crop only those shots.

Things to know:

- **Keep the camera 500 mm or more from what it's aiming at.** Closer than that, the renderer drops the rail. For a tighter shot, narrow the lens instead (`fov` 0.3 from twice as far frames like 0.6), or render from further out and crop.
- **Colours in the home scene:** fronts `#7562D0`, rears and the nozzle tube `#6FAE5F`, the lid in the default 4 colour style (text and border `#FEC600`, V accents `#F4F4F0`, corner and side inlays with the rears), the rail aluminium (`#D4D8DE`, metallic 0.35, roughness 0.35, so the grooves show).
- **Give `render.export` the render's job number.** Without it, it exports the previous picture. It also answers "not completed" until the render is done. `render.status` with the job says when it has finished.
- **Take a checkpoint before see-through colours** (the carriage shot), and restore it after, so they don't leak into other shots.
- **Reshoot the colour preview with the home shots.** `/customize` shows face, hero, water and motor (not the sensor or strip shots), recoloured from its own renders in `public/preview/`; see the README's "Colour preview" for `scripts/color-preview.cjs`.

To add a shot, add it to the JSON with its camera, what it shows and its crop. Then add a row here.
