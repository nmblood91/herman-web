// The parts a Maker builder buys themselves, for the Buy parts step's
// shopping list. Keep it in step with BOM.md in the GreenThumb repo: every
// line there that isn't in the hardware kit, supplied by Herman, or TBD.
//
// Item ids are saved in the builder's browser as they tick things off, so
// don't rename one unless the part itself changes.

export interface ShoppingItem {
  id: string;
  name: string;
  // Detail shown after the name.
  note?: string;
  // The store, from BOM.md's Source column.
  source?: string;
  // Where to buy it, once we have a link.
  href?: string;
}

export interface ShoppingSection {
  id: string;
  title: string;
  // The add-on that includes this section, and its short name.
  addOn?: { handle: string; name: string };
  items: ShoppingItem[];
}

export const shoppingList: ShoppingSection[] = [
  {
    id: 'rail',
    title: 'Rail',
    items: [
      { id: 'rail-2020', name: '1000 mm 2020 aluminum rail', note: 'with a gantry plate', source: 'VXB.com, or a local store' },
      { id: 'cable-chain', name: 'S10 cable chain', note: '1 m', source: 'Amazon' },
    ],
  },
  {
    id: 'electronics',
    title: 'Electronics',
    addOn: { handle: 'brain-box', name: 'Boards Pack' },
    items: [
      {
        id: 'skr-pico',
        name: 'BTT SKR Pico motion board',
        note: 'the stepper drivers are built in, and the 5-wire cable to the Pi comes in its box',
        source: 'BIQU or Alibaba',
      },
      { id: 'raspberry-pi', name: 'Raspberry Pi', note: '3 A+; a 4 or 3 B+ works too', source: 'PiShop' },
      { id: 'microsd', name: 'microSD card', note: '32 GB', source: 'Any store' },
      { id: 'psu-12v', name: '12 V power supply', note: 'at least 5 A', source: 'Amazon' },
      {
        id: 'branch-hub',
        name: 'STEMMA QT 5-port hub',
        note: 'Adafruit product 5625: the branch hub in the electronics box',
        source: 'Adafruit',
        href: 'https://www.adafruit.com/product/5625',
      },
    ],
  },
  {
    id: 'sensing',
    title: 'Sensing',
    addOn: { handle: 'sensor-pack', name: 'Sensor Pack' },
    items: [
      {
        id: 'soil-sensors',
        name: '4 × Adafruit STEMMA capacitive soil sensors',
        note: 'Adafruit product 4026',
        source: 'Adafruit',
        href: 'https://www.adafruit.com/product/4026',
      },
      {
        id: 'qt-hubs',
        name: '2 × STEMMA QT 5-port hubs',
        note: 'Adafruit product 5625: the side hubs',
        source: 'Adafruit',
        href: 'https://www.adafruit.com/product/5625',
      },
    ],
  },
  {
    id: 'right-gantry',
    title: 'Right gantry',
    addOn: { handle: 'gantry-pack', name: 'Gantry Pack' },
    items: [
      { id: 'nema17', name: 'NEMA 17 stepper motor', note: '42 × 23 mm', source: 'Amazon' },
      {
        id: 'pump',
        name: '12 V peristaltic pump',
        note: 'Adafruit product 1150',
        source: 'Adafruit',
        href: 'https://www.adafruit.com/product/1150',
      },
    ],
  },
  {
    id: 'light',
    title: 'Light',
    addOn: { handle: 'light-pack', name: 'Light Pack' },
    items: [{ id: 'led-strip', name: 'WS2811 12 V addressable LED strip', note: '60 LEDs per meter, 1 m', source: 'Amazon' }],
  },
];
