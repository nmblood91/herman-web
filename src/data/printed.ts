// Every printed part in one planter, for the Print the parts step's
// checklist. Keep it in step with PRINTED_PARTS.md in the GreenThumb repo.
//
// Part ids are saved in the builder's browser as they tick things off, so
// don't rename one unless the part itself changes.

export interface PrintedPart {
  id: string;
  name: string;
  qty: number;
  // Grams, for one of them. Unset until it's weighed.
  grams?: number;
  // The heat-set inserts it takes, for one of them. Unset if none.
  inserts?: string;
}

export interface PrintedSection {
  id: string;
  title: string;
  parts: PrintedPart[];
}

export const printedParts: PrintedSection[] = [
  {
    id: 'practice',
    title: 'Practice',
    parts: [
      { id: 'insert-test-block', name: 'Insert test block, to practise setting inserts', qty: 1, inserts: '3 × M3 long, 3 × M4 long, 3 × M5 short' },
    ],
  },
  {
    id: 'gantry',
    title: 'Gantry',
    parts: [
      { id: 'left-holder-rear', name: 'Left gantry holder, rear', qty: 1, grams: 71, inserts: '5 × M4 long' },
      { id: 'left-holder-front', name: 'Left gantry holder, front', qty: 1, grams: 45, inserts: '2 × M4 long' },
      { id: 'right-holder-rear', name: 'Right gantry holder, rear', qty: 1, grams: 205, inserts: '5 × M4 long' },
      { id: 'right-holder-front', name: 'Right gantry holder, front', qty: 1, grams: 85, inserts: '1 × M4 long, 2 × M3 long' },
      { id: 'left-cover', name: 'Left gantry cover', qty: 1, grams: 10 },
      { id: 'right-cover', name: 'Right gantry cover', qty: 1, grams: 35 },
      { id: 'vslot-adapter', name: 'Gantry V-slot adapter', qty: 1, grams: 30, inserts: '4 × M5 short, 3 × M4 long, 4 × M3 long' },
      { id: 'gantry-face', name: 'Gantry face (nozzle holder)', qty: 1, grams: 15 },
    ],
  },
  {
    id: 'electronics',
    title: 'Electronics box',
    parts: [
      { id: 'electronics-rear', name: 'Main electronics, rear', qty: 1, grams: 270, inserts: '4 × M4 long' },
      { id: 'electronics-front', name: 'Main electronics, front', qty: 1, grams: 65 },
    ],
  },
  {
    id: 'sensors',
    title: 'Sensor hubs',
    parts: [
      { id: 'sub-hub-rear', name: 'STEMMA QT sub hub, rear', qty: 2, grams: 80, inserts: '4 × M4 long' },
      { id: 'sub-hub-covers', name: 'STEMMA QT sub hub, front and back cover', qty: 2, grams: 15 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    parts: [
      // TODO: size to confirm (about 13 mm?) against the kit's DC jack nut, then model it.
      { id: 'wrench-dc-jack', name: 'DC jack wrench, for its nut', qty: 1 },
      { id: 'wrench-eccentric', name: 'Eccentric nut wrench, for the carriage wheels', qty: 1 },
      { id: 't-nut-pick', name: 'T-nut pick, for lining up the rail\'s T-nuts', qty: 1 },
    ],
  },
];
