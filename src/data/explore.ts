// Explore: the free videos on the Explore page (/explore/), for people
// deciding whether to buy. The plans come from Nick's agreed outlines in
// docs/nicks-video-outlines/. They're listed by the shot list (/dev/shots/,
// `npm run shotlist`) and `npm run outline`, like the guide's own videos.
//
// Add `video` (a YouTube id) once a video is filmed: the page then plays it
// instead of showing the plan.

export interface ExploreVideo {
  id: string;
  title: string;
  summary: string;
  format: 'camera' | 'screen' | 'camera + screen';
  // A rough running time, e.g. "4 min". Leave it out until it's known.
  length?: string;
  beats: string[];
  video?: { id: string; start?: number };
}

export const exploreVideos: ExploreVideo[] = [
  {
    id: 'what-is-herman',
    title: 'What is Herman?',
    summary: 'What Herman does, how it works, and the two ways to build one.',
    format: 'camera',
    beats: [
      'Herman looks after four potted plants on an IKEA VITTSJÖ shelf: it waters them and lights them',
      'A sensor in each pot reads the soil; when one gets too dry, the carriage moves over it and the pump waters it from the reservoir',
      'An LED strip lights each plant on a schedule you set',
      'It runs at home: a small computer on the shelf, controlled from a web page on your own Wi-Fi. No subscription, no cloud account',
      'Two kits: the Pre-Wired Kit (every module built and tested) and the Maker Kit (you make it)',
      'Maker add-ons: Printed Parts, Brain Box, Gantry Pack, Sensor Pack and Light Pack. Spend as little and learn as much as you like',
      'The skills videos are free, so you can try a few and see which kit suits you',
    ],
  },
  {
    id: 'skills-overview',
    title: 'Skills overview',
    summary: 'The skills the build uses, which kit needs which, and how the free skills videos work.',
    format: 'camera',
    beats: [
      'Every skill has a short, free video, with the tools it needs and a checklist',
      'The Pre-Wired Kit needs only a few; the Maker Kit needs them all, and each add-on takes some off',
      'Safety and low-voltage electronics: stripping wire, lever connectors, screw terminals, heat shrink, the multimeter, polarity and pin numbers',
      'Computers and software: flashing the Pi and the Pico, SSH, finding Herman on your network',
      'The soldering iron: solder pads, wires to pads, heat-set inserts',
      '3D printing in PLA (PETG optional), and the mechanical work: mounting the V-slot rail and tensioning the belt',
    ],
  },
];

// Build-guide videos shown free on the Explore page, as a sneak peek of the guide.
// `step` is a file in src/content/steps/, `skill` one in src/content/skills/.
export type SneakPeek = { step: string } | { skill: string };

export const sneakPeeks: SneakPeek[] = [
  { step: 'flash-the-pico' },
  { step: 'fit-the-rail' },
  // Becomes the last sub-step of "Build the gantry" once that step is split
  // (docs/nicks-video-outlines/build-the-gantry.md).
  { skill: 'tensioning-a-belt' },
];
