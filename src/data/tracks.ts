// The guide's tracks. A track is an ordered list of step slugs from
// src/content/steps/. A step can be listed in more than one track: building
// the shelf is the same job whichever kit you bought, so it is written once.

export interface Track {
  id: string;
  title: string;
  short: string;
  description: string;
  who: string;
  steps: string[];
}

const shelf = ['assemble-the-shelf', 'fit-the-rail'];

export const tracks: Track[] = [
  {
    id: 'prewired',
    title: 'Pre-Wired Kit build',
    short: 'Pre-wired',
    description:
      'You build the shelf and mount the parts that arrive ready-made: gantry, electronics box, pump and lights. No soldering, no flashing.',
    who: 'For the Pre-Wired Kit.',
    steps: [
      'before-you-start',
      ...shelf,
      'unpack-the-kit',
      'mount-the-gantry',
      'mount-the-electronics',
      'fit-sensors-and-lights',
      'set-up-the-reservoir',
      'route-the-cables',
      'power-on-and-connect',
      'first-home',
    ],
  },
  {
    id: 'diy',
    title: 'Maker build',
    short: 'Maker',
    description:
      'The full build: buy the electronics, print the parts, assemble the gantry, wire everything, flash the motion board and install the software. With the Printed Parts add-on, skip the printing and the inserts.',
    who: 'For the Maker Kit.',
    steps: [
      'before-you-start',
      'buy-the-parts',
      'print-the-parts',
      'heat-set-inserts',
      ...shelf,
      'build-the-gantry',
      'flash-the-pico',
      'wire-the-limit-switch',
      'wire-the-pump',
      'wire-the-sensors',
      'wire-the-led-strip',
      'wire-the-power',
      'connect-pi-and-pico',
      'set-up-the-reservoir',
      'route-the-cables',
      'install-the-software',
      'first-home',
    ],
  },
  {
    id: 'care',
    title: 'Set up and care',
    short: 'Set up & care',
    description:
      'Once Herman homes, this takes you from an empty shelf to plants that water themselves, then covers the routine upkeep.',
    who: 'For everyone, after either build.',
    steps: [
      'open-the-app',
      'mix-soil-and-calibrate',
      'set-up-your-plants',
      'measure-the-pump',
      'set-the-lights',
      'turn-on-auto-watering',
      'routine-care',
    ],
  },
];

export const trackById = (id: string) => tracks.find((t) => t.id === id);
