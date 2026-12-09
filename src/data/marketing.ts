// The marketing videos still to make, for the dev shot list (/dev/shots/ and
// `npm run shotlist`). Same shape as a guide page's `walkthrough:`.

export interface MarketingVideo {
  id: string;
  title: string;
  format: string;
  length: string;
  beats: string[];
}

export const marketingVideos: MarketingVideo[] = [
  {
    id: 'hero-loop',
    title: 'Hero loop',
    format: 'real footage, no voice, loops cleanly',
    length: '30 s',
    beats: [
      'Herman at rest over four plants, eyes still',
      'The gantry glides to one plant and stops, the eyes wobble',
      'The pump runs: a short, visible stream into the pot',
      'The gantry moves back home, ending on the opening frame so it loops',
    ],
  },
  {
    id: 'plant-timelapse',
    title: 'Plant timelapse',
    format: 'phone on a tripod, one frame every few minutes over a few weeks',
    length: '1 min',
    beats: [
      'Seedlings or fresh cuttings on day one, the date in a corner',
      'The lights cycling day and night, the gantry darting out now and then',
      'The plants filling the shelf by the end',
    ],
  },
  {
    id: 'colours-turntable',
    title: 'Colours turntable',
    format: 'rendered from the CAD',
    length: '20 s',
    beats: [
      'Herman turning slowly, in the default colours',
      'Cuts to the same turn in three or four other colour schemes, the frame painted to match',
      'Ends on "Pick your colours" and the kit page',
    ],
  },
  {
    id: 'build-timelapse',
    title: 'Build timelapse',
    format: 'sped-up footage from the walkthrough filming',
    length: '1 min',
    beats: [
      'The kit laid out on the bench',
      'The shelf, the rail, the gantry and the box going together, fast',
      'The first watering, at normal speed',
      'Ends on "A weekend build, every step on video"',
    ],
  },
  {
    id: 'app-tour',
    title: 'App tour',
    format: 'screen recording with captions',
    length: '30 s',
    beats: [
      'The four plant cards with their moisture readings',
      'A reading dropping as a pot dries, and the watering it triggers',
      'Watering one plant by hand from the app',
      'Setting the light schedule',
    ],
  },
  {
    id: 'whats-in-the-box',
    title: "What's in the box",
    format: 'top-down, real footage, items placed one by one',
    length: '45 s',
    beats: [
      'An empty table, then each part of the Pre-Wired Kit placed down with its name',
      'The electronics box, already wired, picked up and turned',
      'Ends on the full flat lay',
    ],
  },
];
