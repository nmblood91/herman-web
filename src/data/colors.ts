// The colour preview on /customize. The images in public/preview/ are
// rendered from the CAD: per view, a base render with every colourable part
// white, plus one alpha mask per group below. The browser tints each mask
// with the chosen colour and multiplies it over the base, so the shading stays.
// scripts/color-preview.cjs builds them; see the README's "Colour preview".

export interface Swatch {
  name: string;
  hex: string;
}

// The Bambu Lab PLA Basic colours we print in. Bambu's published hex values.
// Add or remove a line to change what customers can pick.
export const filaments: Swatch[] = [
  { name: 'Jade White', hex: '#FFFFFF' },
  { name: 'Light Gray', hex: '#D1D3D5' },
  { name: 'Dark Gray', hex: '#545454' },
  { name: 'Black', hex: '#000000' },
  { name: 'Bambu Green', hex: '#00AE42' },
  { name: 'Mistletoe Green', hex: '#3F8E43' },
  { name: 'Purple', hex: '#5E43B7' },
  { name: 'Cobalt Blue', hex: '#0056B8' },
  { name: 'Sunflower Yellow', hex: '#FEC600' },
  { name: 'Orange', hex: '#FF6A13' },
];

// The frame is painted, so it takes any colour. These are quick picks.
export const framePresets: Swatch[] = [
  { name: 'Tan', hex: '#D9C4A0' },
  { name: 'Black-brown', hex: '#2E2520' },
  { name: 'White', hex: '#F2F0EB' },
  { name: 'Sage', hex: '#9CAF88' },
];

export const shelfOptions: Swatch[] = [
  { name: 'White', hex: '#F4F3EF' },
  { name: 'Dark brown', hex: '#3B2A22' },
];

export type GroupId = 'frame' | 'rears' | 'fronts' | 'covers' | 'shelf';

export interface Group {
  id: GroupId;
  label: string;
  hint: string;
  kind: 'filament' | 'paint' | 'shelf';
  default: string;
}

export const groups: Group[] = [
  { id: 'frame', label: 'Frame', hint: 'Painted, so any colour', kind: 'paint', default: '#D9C4A0' },
  { id: 'rears', label: 'Rears', hint: 'The mounts and the "Herman" on the box', kind: 'filament', default: '#3F8E43' },
  { id: 'fronts', label: 'Fronts', hint: 'Box cover, gantry fronts and face', kind: 'filament', default: '#5E43B7' },
  { id: 'covers', label: 'Rail covers', hint: 'The two caps on the rail ends', kind: 'filament', default: '#00AE42' },
  { id: 'shelf', label: 'Shelf', hint: 'The bottom board', kind: 'shelf', default: '#F4F3EF' },
];

export interface PreviewView {
  id: string;
  label: string;
  alt: string;
}

export const previewViews: PreviewView[] = [
  { id: 'hero', label: 'Whole planter', alt: 'The Herman planter on its IKEA VITTSJÖ shelf, seen from the front left' },
  { id: 'face', label: 'Face', alt: 'The carriage with its googly eyes, above the electronics box with "Herman" on its cover' },
  { id: 'water', label: 'Water', alt: 'The pump, its tubes and the cable chain running down to the reservoir beside the bottom shelf' },
  { id: 'motor', label: 'Motor end', alt: 'The right-hand end of the gantry with the motor and the pump' },
];
