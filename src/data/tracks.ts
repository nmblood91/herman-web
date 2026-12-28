// The guide's tracks. A track is a list of stages, and a stage is a list of
// step slugs from src/content/steps/. A step can be in more than one track:
// building the shelf is the same job whichever kit you bought, so it is
// written once.
//
// A stage with `anyOrder` is a set of modules the builder can do in any
// order. Each module names the add-on pack that does it for them, if any.

export interface Module {
  title: string;
  // The add-on that arrives with this module done (its handle in fixtures/products.json).
  addOn?: string;
  steps: string[];
}

export interface Stage {
  title: string;
  description: string;
  // The steps can be done in any order; shown as "any order" in the guide.
  anyOrder?: boolean;
  // Show each module as its own card, not one list.
  grid?: boolean;
  modules: Module[];
}

export interface Tool {
  name: string;
  // What it's for, or when you can do without it.
  note?: string;
  // Where to buy it.
  url?: string;
}

export interface Track {
  id: string;
  title: string;
  short: string;
  description: string;
  who: string;
  // The number the first step gets: 0 when it is the Prepare step.
  numberFrom?: number;
  // Everything the build needs, gathered from the steps, for Prepare.
  tools?: Tool[];
  stages: Stage[];
  // Every step in reading order, for the step-by-step pages and progress.
  steps: string[];
}

const track = (t: Omit<Track, 'steps'>): Track => ({
  ...t,
  steps: t.stages.flatMap((s) => s.modules.flatMap((m) => m.steps)),
});

// A stage that is one run of steps in order.
const inOrder = (title: string, description: string, steps: string[]): Stage => ({
  title,
  description,
  modules: [{ title: '', steps }],
});

// Stage 3 is the same for both kits: every module is built by then, whether
// the builder made it, bought it as a pack, or got it in the Ready Kit.
const finalInstall = [
  'build-the-carriage',
  'fit-the-rail',
  'build-the-gantry',
  'mount-the-modules',
  'route-the-cables',
  'connect-the-modules',
  'set-up-the-reservoir',
  'tension-the-belt',
  'first-home',
  'give-herman-eyes',
];

export const tracks: Track[] = [
  track({
    id: 'prewired',
    title: 'Ready Kit build',
    short: 'Ready',
    description:
      'Every module arrives built: electronics box, pump, sensors and lights. You build the shelf and the gantry, mount the modules and make the final connections. No soldering, no flashing.',
    who: 'For the Ready Kit.',
    numberFrom: 0,
    tools: [
      { name: 'The tools IKEA lists for the VITTSJÖ' },
      { name: 'Spray paint', note: 'optional, any kind, to paint the frame to your color scheme' },
      { name: 'Hex keys: 2.5, 3 and 4 mm', note: 'for the socket-head screws: M3 takes 2.5 mm, M4 and the M5 flat heads take 3 mm, M5 takes 4 mm' },
      { name: 'A small screwdriver set', note: 'flat and Phillips, for the screw terminals and small screws' },
      { name: 'The printed eccentric nut wrench', note: 'comes with the printed parts, for setting the carriage wheels' },
      { name: 'The printed T-nut pick', note: 'comes with the printed parts, for lining up the rail\'s T-nuts' },
      { name: 'Wire strippers', note: 'the final connections in the electronics box' },
      { name: 'A tape measure', note: 'for cutting wire to length' },
      { name: 'A drill or a hot nail', note: 'one hole in the reservoir lid' },
      { name: 'Isopropyl alcohol and a lint-free cloth', note: 'to clean the glass before the LED strip goes on' },
      { name: 'Superglue', note: "a few drops, to hold the pump's two Wagos in the gantry holder" },
      { name: 'Cable ties', note: 'or the printed clips' },
      { name: 'A phone or computer on your Wi-Fi', note: "to open Herman's app" },
    ],
    stages: [
      {
        ...inOrder('First steps', 'Start with Prepare. Unpacking the kit and building the IKEA shelf can happen in either order.', [
          'before-you-start',
          'unpack-the-kit',
          'assemble-the-shelf',
        ]),
        anyOrder: true,
      },
      inOrder('Final install', 'Every module arrives built. Stick the LED strip on, put the carriage on the rail, fit the rail and build the gantry on it, put the modules on the shelf, connect them to the electronics box, fit the belt last, and home the robot.', [
        'stick-the-led-strip',
        ...finalInstall.slice(0, 6),
        'power-on-and-connect',
        ...finalInstall.slice(6),
      ]),
    ],
  }),
  track({
    id: 'diy',
    title: 'Maker build',
    short: 'Maker',
    description:
      'Four stages: prepare and get the parts and shelf ready, build the electronics box, build the other modules, then install them on the shelf and connect them. Everything you bought as an add-on is already done.',
    who: 'For the Maker Kit.',
    numberFrom: 0,
    tools: [
      { name: 'A desktop or laptop computer', note: 'with a USB-C cable and a microSD card reader, to flash the motion board and set up the Pi. Not needed with the Boards Pack' },
      { name: 'A 3D printer', note: 'about 1 kg of PLA. Not needed with the Printed Parts Pack' },
      { name: 'A soldering iron and solder', note: 'the sensor address pads, the LED strip cable, the DC jack and the pump leads. Not needed with the Boards, Sensor, Light and Gantry Packs' },
      { name: 'A heat-set insert tip', note: 'required: fits your soldering iron, to press in the threaded inserts. Not needed with the Printed Parts Pack', url: 'https://www.amazon.com/dp/B0DPL9N5FW' },
      { name: 'A heat gun', note: 'for heat shrink' },
      { name: 'The tools IKEA lists for the VITTSJÖ' },
      { name: 'Spray paint', note: 'optional, any kind, to paint the frame to your color scheme' },
      { name: 'Hex keys: 2.5, 3 and 4 mm', note: 'for the socket-head screws: M3 takes 2.5 mm, M4 and the M5 flat heads take 3 mm, M5 takes 4 mm' },
      { name: 'The printed DC jack wrench', note: "in the print files, for the DC jack's nut. Comes printed with the Printed Parts Pack, and isn't needed with the Boards Pack" },
      { name: 'The printed eccentric nut wrench', note: 'in the print files, for setting the carriage wheels. Comes printed with the Printed Parts Pack' },
      { name: 'The printed T-nut pick', note: 'in the print files, for lining up the rail\'s T-nuts. Comes printed with the Printed Parts Pack' },
      { name: 'A small screwdriver set', note: 'flat and Phillips, for the screw terminals, small screws and the home switch connector' },
      { name: 'Wire strippers', note: 'every module, and the final connections' },
      { name: 'A tape measure', note: 'for cutting wire to length' },
      { name: 'A drill or a hot nail', note: 'one hole in the reservoir lid' },
      { name: 'Isopropyl alcohol and a lint-free cloth', note: 'to clean the glass before the LED strip goes on' },
      { name: 'Superglue', note: 'a few drops, to hold the Wagos down in the electronics box and the gantry holder' },
      { name: 'Cable ties', note: 'or the printed clips' },
      { name: 'A phone or computer on your Wi-Fi', note: "to open Herman's app" },
      { name: 'A multimeter', note: 'optional: handy for checking wiring, never required' },
    ],
    stages: [
      {
        ...inOrder(
          'First steps',
          'Start with Prepare. The rest can happen in any order, or at the same time: build the shelf while the parts print, or while you wait for orders to arrive. With the Printed Parts Pack, skip the printing.',
          ['before-you-start', 'buy-the-parts', 'assemble-the-shelf', 'print-the-parts'],
        ),
        anyOrder: true,
      },
      {
        title: 'Electronics box',
        description:
          'The heart of Herman, built on the bench before anything else: flash the motion board and the Pi, wire the board\'s screw terminals and the pump\'s lever nuts, wire the power in the empty box, put both boards in and power up, fit the sensor hub and the LED harness, then install the software. With the Boards Pack, the whole box comes wired: you mount it and plug it together.',
        modules: [
          {
            title: '',
            addOn: 'brain-box',
            steps: [
              'flash-the-pico',
              'flash-the-sd-card',
              'wire-the-screw-terminals',
              'wire-the-power',
              'install-the-boards',
              'install-the-branch-hub',
              'wire-the-box-harnesses',
              'install-the-software',
            ],
          },
        ],
      },
      {
        title: 'Build the modules',
        description:
          'Each module is built on the bench, on its own, and each needs some light soldering iron work, so have it ready. Do them in any order, or a few at a time. A module that came as an add-on pack is already done: skip it.',
        anyOrder: true,
        grid: true,
        modules: [
          { title: 'Sensors', addOn: 'sensor-pack', steps: ['bridge-the-sensor-pads', 'seal-the-sensors', 'wire-the-sensors'] },
          { title: 'Lights', addOn: 'light-pack', steps: ['wire-the-led-strip', 'stick-the-led-strip'] },
          {
            title: 'Right gantry',
            addOn: 'gantry-pack',
            steps: [ 'wire-the-limit-switch', 'build-the-harness', 'wire-the-pump'],
          },
        ],
      },
      // Connect to Wi-Fi is for a Boards Pack box, which comes set up and joins
      // through its setup hotspot; a box built here is already on the Wi-Fi
      // typed in when its SD card was flashed, and the step says to skip it.
      inOrder('Final install', 'Put the carriage on the rail, fit the rail and build the gantry on it, put the modules on the shelf, connect them to the electronics box, join the Wi-Fi if your box came as the Boards Pack, fit the belt last, and home the robot.', [
        ...finalInstall.slice(0, 6),
        'power-on-and-connect',
        ...finalInstall.slice(6),
      ]),
    ],
  }),
  track({
    id: 'care',
    title: 'Set up and care',
    short: 'Set up & care',
    description:
      'Once Herman homes, this takes you from an empty shelf to plants that water themselves, then covers the routine upkeep.',
    who: 'For everyone, after either build.',
    stages: [
      inOrder('Set up', 'From an empty shelf to plants that water themselves.', [
        'open-the-app',
        'mix-soil-and-calibrate',
        'set-up-your-plants',
        'measure-the-pump',
        'set-the-lights',
        'turn-on-auto-watering',
      ]),
      inOrder('Care', 'The routine upkeep.', ['routine-care']),
    ],
  }),
];

export const trackById = (id: string) => tracks.find((t) => t.id === id);
