// Lists every photo, video, 3D model and to-do still to make, grouped by page,
// in guide order, then the skills videos. Videos come from each page's
// `walkthrough:` (until it has a `video:`); photos, models and to-dos from the
// <Shot> and <Todo> placeholders in its text. For what each video should
// cover, see `npm run outline`.
//
//   npm run shotlist            everything
//   npm run shotlist -- video   only videos (or photo, model, todo)

import { tracks, loadSteps, loadSkills, placeholders } from './content.mjs';

const only = process.argv[2];
const steps = loadSteps();
const skills = loadSkills();

const ordered = [...new Set(tracks.flatMap((t) => t.steps))];
const pages = [
  ...ordered.map((slug) => steps.get(slug)),
  ...[...steps.values()].filter((s) => !ordered.includes(s.id)),
  ...[...skills.values()].sort((a, b) => a.data.order - b.data.order).map((s) => ({ ...s, skill: true })),
];

const counts = { photo: 0, video: 0, model: 0, todo: 0 };
for (const page of pages) {
  const items = [];
  const w = page.data.walkthrough;
  if (w && !page.data.video) items.push(['video', `${page.skill ? 'Skills video' : 'Walkthrough'}: ${w.format}, about ${w.length}`]);
  items.push(...placeholders(page.body));
  const shown = items.filter(([k]) => !only || k === only);
  if (!shown.length) continue;
  console.log(`\n## ${page.skill ? 'Skill: ' : ''}${page.data.title}  (${page.id})`);
  for (const [kind, desc] of shown) {
    counts[kind] = (counts[kind] ?? 0) + 1;
    console.log(`  [${kind.toUpperCase()}] ${desc}`);
  }
}
console.log(`\n${counts.photo} photos, ${counts.video} videos, ${counts.model} models, ${counts.todo} to-dos`);
