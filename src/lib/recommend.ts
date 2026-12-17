// Turns a visitor's skill ratings into a suggested kit and add-ons. Pure: no
// browser or Astro code, so it runs anywhere and can be tested on its own.

export type Rating = 'got' | 'could' | 'not';

export const RATINGS: { id: Rating; label: string }[] = [
  { id: 'got', label: 'I got this' },
  { id: 'could', label: 'I think I could' },
  { id: 'not', label: 'Not for me' },
];

export interface PathSkill {
  id: string;
  title: string;
  // The Ready Kit's build uses it, so no kit takes it off the list.
  ready: boolean;
  // The add-ons that take it off the Maker Kit's list: all of them are needed,
  // since each covers a different module that uses it. Empty when every Maker
  // build uses it; null when the Maker build doesn't use it at all.
  makerAddOns: string[] | null;
}

export interface PathProduct {
  handle: string;
  title: string;
  // In the store's currency. 0 means no price yet.
  price: number;
}

export const READY_KIT = 'pre-wired-kit';
export const MAKER_KIT = 'maker-kit';
// The add-ons that each arrive as a built module. All four together are the
// Ready Kit's modules, so needing all four means the Ready Kit.
export const MODULE_PACKS = ['brain-box', 'sensor-pack', 'light-pack', 'gantry-pack'];

export interface Recommendation {
  kit: typeof READY_KIT | typeof MAKER_KIT;
  why:
    | 'nothing-rated' // no ratings yet
    | 'maker' // the Maker Kit, nothing added
    | 'add-ons' // the Maker Kit with some add-ons
    | 'no-add-on' // a "not for me" skill only the Ready Kit takes off
    | 'every-module' // the add-ons would be all four module packs
    | 'cheaper'; // the Maker Kit and its add-ons would cost as much as the Ready Kit
  // Each add-on to get, with the skills it takes off the list.
  addOns: { handle: string; skills: string[] }[];
  // "Not for me" skills that every kit needs: the video is the answer.
  everyKit: string[];
  // "I think I could" skills still on the list: worth watching first.
  practise: string[];
  // With the add-ons, what the Maker path costs, and the Ready Kit; null
  // until every product involved has a price.
  makerTotal: number | null;
  readyPrice: number | null;
  rated: number;
  total: number;
}

export function recommend(
  skills: PathSkill[],
  ratings: Record<string, Rating>,
  products: PathProduct[],
): Recommendation {
  const price = (h: string) => products.find((p) => p.handle === h)?.price ?? 0;
  const rated = skills.filter((s) => ratings[s.id]).length;
  const addOns = new Map<string, string[]>();
  const everyKit: string[] = [];
  let noAddOn = false;

  for (const s of skills) {
    if (ratings[s.id] !== 'not') continue;
    if (s.ready) everyKit.push(s.title);
    else if (s.makerAddOns === null) continue;
    else if (s.makerAddOns.length === 0) noAddOn = true;
    else for (const a of s.makerAddOns) addOns.set(a, [...(addOns.get(a) ?? []), s.title]);
  }

  const handles = [...addOns.keys()];
  const known = [MAKER_KIT, READY_KIT, ...handles].every((h) => price(h) > 0);
  const makerTotal = known ? price(MAKER_KIT) + handles.reduce((sum, h) => sum + price(h), 0) : null;
  const readyPrice = price(READY_KIT) > 0 ? price(READY_KIT) : null;

  const why: Recommendation['why'] =
    rated === 0
      ? 'nothing-rated'
      : noAddOn
        ? 'no-add-on'
        : MODULE_PACKS.every((h) => addOns.has(h))
          ? 'every-module'
          : makerTotal !== null && readyPrice !== null && makerTotal >= readyPrice
            ? 'cheaper'
            : handles.length
              ? 'add-ons'
              : 'maker';
  const kit = why === 'no-add-on' || why === 'every-module' || why === 'cheaper' ? READY_KIT : MAKER_KIT;

  // On the Ready Kit, only the skills it still uses are worth practising.
  const stillNeeded = (s: PathSkill) =>
    kit === READY_KIT ? s.ready : s.makerAddOns !== null && !s.makerAddOns.some((a) => addOns.has(a));

  return {
    kit,
    why,
    addOns: kit === MAKER_KIT ? [...addOns].map(([handle, skills]) => ({ handle, skills })) : [],
    everyKit,
    practise: skills.filter((s) => ratings[s.id] === 'could' && stillNeeded(s)).map((s) => s.title),
    makerTotal,
    readyPrice,
    rated,
    total: skills.length,
  };
}
