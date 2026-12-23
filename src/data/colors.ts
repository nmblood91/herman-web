// The colour preview on /customize. The images in public/preview/ are
// rendered from the CAD: per view, a base render with every colourable part
// white, plus one alpha mask per group below. The browser tints each mask
// with the chosen colour and multiplies it over the base, so the shading stays.
// scripts/color-preview.cjs builds them; see the README's "Colour preview".

export interface Swatch {
  name: string;
  hex: string;
}

// The Bambu Lab PLA Basic colours we print in. Hex values from Bambu's colour
// table as resellers reproduce it; screens vary, so treat them as close.
// No greys: black and white are the only neutrals.
// Add or remove a line to change what customers can pick.
export const filaments: Swatch[] = [
  { name: 'Jade White', hex: '#FFFFFF' },
  { name: 'Black', hex: '#000000' },
  { name: 'Yellow', hex: '#F4EE2A' },
  { name: 'Sunflower Yellow', hex: '#FEC600' },
  { name: 'Orange', hex: '#FF6A13' },
  { name: 'Red', hex: '#C12E1F' },
  { name: 'Maroon Red', hex: '#9D2235' },
  { name: 'Bambu Green', hex: '#00AE42' },
  { name: 'Mistletoe Green', hex: '#3F8E43' },
  { name: 'Turquoise', hex: '#00B1B7' },
  { name: 'Cyan', hex: '#0086D6' },
  { name: 'Cobalt Blue', hex: '#0056B8' },
  { name: 'Blue', hex: '#0A2989' },
  { name: 'Purple', hex: '#5E43B7' },
  { name: 'Magenta', hex: '#EC008C' },
  { name: 'Hot Pink', hex: '#F5547C' },
  { name: 'Pink', hex: '#F55A74' },
];

// The frame is painted, so it takes any colour. These are quick picks; the
// schemes below show it off in bolder ones.
export const framePresets: Swatch[] = [
  { name: 'Tan', hex: '#D9C4A0' },
  { name: 'Black-brown', hex: '#2E2520' },
  { name: 'White', hex: '#F2F0EB' },
  { name: 'Sage', hex: '#9CAF88' },
  { name: 'Coral', hex: '#F08A6C' },
  { name: 'Sky blue', hex: '#7FB7E0' },
  { name: 'Mint', hex: '#A8DCC4' },
];

export const shelfOptions: Swatch[] = [
  { name: 'White', hex: '#F4F3EF' },
  { name: 'Dark brown', hex: '#3B2A22' },
];

export type GroupId = 'frame' | 'rears' | 'fronts' | 'text' | 'covers' | 'shelf';

export interface Group {
  id: GroupId;
  label: string;
  hint: string;
  kind: 'filament' | 'paint' | 'shelf';
  // A group that is one of the lid's parts: its mask is that part's, and only
  // the views with `lid` have it.
  lidPart?: LidPart;
}

export const groups: Group[] = [
  { id: 'frame', label: 'Frame', hint: 'Painted, so any colour', kind: 'paint' },
  { id: 'rears', label: 'Rears', hint: 'The mounts, the box, and the lid pattern', kind: 'filament' },
  { id: 'fronts', label: 'Fronts', hint: 'Box cover, gantry fronts and face', kind: 'filament' },
  { id: 'text', label: 'Lid text', hint: 'The "Herman" on the box lid', kind: 'filament', lidPart: 'lettering' },
  { id: 'covers', label: 'Rail covers', hint: 'The two caps on the rail ends', kind: 'filament' },
  { id: 'shelf', label: 'Shelf', hint: 'The bottom board', kind: 'shelf' },
];

// Ready-made looks for the scheme drop-down. The first is what the page starts with.
// Each colour must be one of the swatches above for its group.
export interface Scheme {
  name: string;
  colors: Record<GroupId, string>;
  // The lid pattern's second colour, for the lid styles that use one.
  accent: string;
  // The lid style it starts with (a name from lidStyles); none keeps the current one.
  lidStyle?: string;
}

export const schemes: Scheme[] = [
  {
    name: 'Herman',
    colors: { frame: '#D9C4A0', rears: '#3F8E43', fronts: '#5E43B7', text: '#FEC600', covers: '#00AE42', shelf: '#F4F3EF' },
    accent: '#FFFFFF',
    lidStyle: '4 colour',
  },
  {
    name: 'Ocean',
    colors: { frame: '#F08A6C', rears: '#0056B8', fronts: '#00B1B7', text: '#FFFFFF', covers: '#0086D6', shelf: '#F4F3EF' },
    accent: '#FF6A13',
  },
  {
    name: 'Mesa',
    colors: { frame: '#7FB7E0', rears: '#9D2235', fronts: '#FEC600', text: '#000000', covers: '#FF6A13', shelf: '#3B2A22' },
    accent: '#FF6A13',
  },
  {
    name: 'Blossom',
    colors: { frame: '#A8DCC4', rears: '#F4EE2A', fronts: '#F5547C', text: '#FFFFFF', covers: '#EC008C', shelf: '#F4F3EF' },
    accent: '#00AE42',
  },
];

// The electronics box lid: its plate in the fronts' colour, its "Herman" in
// the lid text colour, and four raised pattern parts. A lid style colours the
// pattern from the rears colour, the text colour and an accent, so a lid
// takes four filaments at most (one AMS). The styles are ideas to start from: the
// print file (scripts/lid-3mf.cjs) keeps every part separate, so any part can
// take any filament. The preview has a mask per part in the views with `lid`.
export type LidPart = 'border' | 'lettering' | 'corners' | 'sides' | 'accents';
export type PatternPart = Exclude<LidPart, 'lettering'>;
export type LidRole = 'rears' | 'text' | 'accent';

export const patternParts: PatternPart[] = ['border', 'corners', 'sides', 'accents'];

export interface LidStyle {
  name: string;
  hint: string;
  parts: Record<PatternPart, LidRole>;
}

export const lidStyles: LidStyle[] = [
  {
    name: 'Classic',
    hint: 'The whole pattern in the rears colour',
    parts: { border: 'rears', corners: 'rears', sides: 'rears', accents: 'rears' },
  },
  {
    name: 'Framed',
    hint: 'The border in the rears colour, the inlays inside it in the accent',
    parts: { border: 'rears', corners: 'accent', sides: 'accent', accents: 'accent' },
  },
  {
    name: '4 colour',
    hint: 'The border matches the text, the V accents take the accent, the corner and side inlays the rears colour',
    parts: { border: 'text', corners: 'rears', sides: 'rears', accents: 'accent' },
  },
];

export interface PreviewView {
  id: string;
  label: string;
  alt: string;
  lid?: boolean;
}

export const previewViews: PreviewView[] = [
  { id: 'face', label: 'Face', alt: 'The carriage with its googly eyes, above the electronics box with "Herman" on its cover', lid: true },
  { id: 'hero', label: 'Whole planter', alt: 'The Herman planter on its IKEA VITTSJÖ shelf, seen from the front left', lid: true },
  { id: 'water', label: 'Water', alt: 'The pump, its tubes and the cable chain running down to the reservoir beside the bottom shelf', lid: true },
  { id: 'motor', label: 'Motor end', alt: 'The right-hand end of the gantry with the motor and the pump', lid: true },
];
