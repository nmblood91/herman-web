// Which skills each kit's build uses, and which add-on packs take each one off
// the list. Worked out from the guide itself: every step lists its skills, and
// every module in tracks.ts names the add-on that arrives with it done. So when
// a step's skills change, the Explore page and the skills tracker follow.
import { getCollection, type CollectionEntry } from 'astro:content';
import { trackById } from '../data/tracks';
import type { PathSkill } from './recommend';

// The Printed Parts Pack isn't a module add-on in tracks.ts (the guide just
// says to skip printing), so it's mapped here.
const impliedAddOn: Record<string, string> = { 'print-the-parts': 'printed-parts' };

export interface KitSkill {
  skill: CollectionEntry<'skills'>;
  // The add-ons whose steps use it. Empty when every builder of the kit does
  // a step that uses it, so no add-on takes it off the list.
  addOns: string[];
}

// The set-up track comes after either build, so it counts for both kits.
export async function skillsFor(trackId: string): Promise<KitSkill[]> {
  const steps = new Map((await getCollection('steps')).map((s) => [s.id, s]));
  const skills = new Map((await getCollection('skills')).map((s) => [s.id, s]));
  const uses = new Map<string, Set<string>>();
  for (const stage of [trackId, 'care'].flatMap((id) => trackById(id)!.stages))
    for (const module of stage.modules)
      for (const slug of module.steps) {
        const addOn = module.addOn ?? impliedAddOn[slug] ?? '';
        for (const ref of steps.get(slug)!.data.skills) {
          if (!uses.has(ref.id)) uses.set(ref.id, new Set());
          uses.get(ref.id)!.add(addOn);
        }
      }
  return [...uses]
    .map(([id, addOns]) => ({ skill: skills.get(id)!, addOns: addOns.has('') ? [] : [...addOns] }))
    .sort((a, b) => a.skill.data.order - b.skill.data.order);
}

// Skills the tracker doesn't ask about: all are cut in Nick's skills overview
// and leave the site in the revamp. The multimeter is optional, so "not for me"
// on it mustn't suggest a pack. Delete this once their pages are gone.
export const UNRATED = new Set(['multimeter-basics', 'tidy-cable-runs', 'finding-herman-on-your-network']);

// Every skill with what the tracker needs to know about it, for the browser.
export async function pathSkills(): Promise<PathSkill[]> {
  const all = (await getCollection('skills'))
    .filter((s) => !UNRATED.has(s.id))
    .sort((a, b) => a.data.order - b.data.order);
  const ready = new Set((await skillsFor('prewired')).map((k) => k.skill.id));
  const maker = new Map((await skillsFor('diy')).map((k) => [k.skill.id, k.addOns]));
  return all.map((s) => ({
    id: s.id,
    title: s.data.title,
    ready: ready.has(s.id),
    makerAddOns: maker.get(s.id) ?? null,
  }));
}
