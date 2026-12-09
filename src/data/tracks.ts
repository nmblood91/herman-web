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

export interface Track {
  id: string;
  title: string;
  short: string;
  description: string;
  who: string;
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

export const tracks: Track[] = [
  track({
    id: 'prewired',
    title: 'Pre-Wired Kit build',
    short: 'Pre-wired',
    description:
      'You build the shelf and mount the parts that arrive ready-made: gantry, electronics box, pump and lights. No soldering, no flashing.',
    who: 'For the Pre-Wired Kit.',
    stages: [
      inOrder('Get ready', 'Check the kit and build the shelf.', ['before-you-start', 'unpack-the-kit', 'assemble-the-shelf']),
      inOrder('Final install', 'Mount the ready-made parts on the shelf, connect them and home the robot.', [
        'fit-the-rail',
        'mount-the-gantry',
        'mount-the-electronics',
        'fit-sensors-and-lights',
        'set-up-the-reservoir',
        'route-the-cables',
        'power-on-and-connect',
        'first-home',
      ]),
    ],
  }),
  track({
    id: 'diy',
    title: 'Maker build',
    short: 'Maker',
    description:
      'Three stages: get the parts and shelf ready, build each module, then install them on the shelf and connect them. Every module you bought as an add-on is already done.',
    who: 'For the Maker Kit.',
    stages: [
      {
        ...inOrder(
          'Prework',
          'Read Before you start first. The rest can happen in any order, or at the same time: build the shelf while the parts print, or while you wait for orders to arrive. With Printed Parts, skip the printing.',
          ['before-you-start', 'buy-the-parts', 'assemble-the-shelf', 'print-the-parts'],
        ),
        anyOrder: true,
      },
      {
        title: 'Build the modules',
        description:
          'Each module is built on the bench, on its own. Start with the electronics box; the rest can follow in any order, or a few at a time. A module that came as an add-on pack is already done: skip it.',
        anyOrder: true,
        grid: true,
        modules: [
          {
            title: 'Electronics box',
            addOn: 'brain-box',
            steps: ['flash-the-pico', 'wire-the-power', 'connect-pi-and-pico', 'install-the-software'],
          },
          { title: 'Motion', addOn: 'motion-pack', steps: ['build-the-gantry', 'wire-the-limit-switch'] },
          { title: 'Sensors', addOn: 'sensor-pack', steps: ['wire-the-sensors'] },
          { title: 'Pump', addOn: 'pump-pack', steps: ['wire-the-pump'] },
          { title: 'Lights', addOn: 'light-pack', steps: ['wire-the-led-strip'] },
        ],
      },
      inOrder('Final install', 'Put the modules on the shelf, connect them to the electronics box, and home the robot.', [
        'fit-the-rail',
        'mount-the-modules',
        'route-the-cables',
        'connect-the-modules',
        'set-up-the-reservoir',
        'first-home',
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
