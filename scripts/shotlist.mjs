// Lists every photo, video, render, 3D model and to-do still to make, grouped
// by page, in guide order, then the skills, Explore and marketing videos. Videos come
// from each page's `walkthrough:` (until it has a `video:`) and from
// src/data/explore.ts and src/data/marketing.ts; the rest from the <Shot> and <Todo> placeholders in
// its text. For what each video should cover, see `npm run outline`.
//
//   npm run shotlist            everything
//   npm run shotlist -- video   only videos (or photo, still, render,
//                               screenshot, model, todo)

import { tracks, loadSteps, loadSkills, placeholders } from './content.mjs';
import { marketingVideos } from '../src/data/marketing.ts';
import { exploreVideos } from '../src/data/explore.ts';

const only = process.argv[2];
const steps = loadSteps();
const skills = loadSkills();

const ordered = [...new Set(tracks.flatMap((t) => t.steps))];
const pages = [
  ...ordered.map((slug) => steps.get(slug)),
  ...[...steps.values()].filter((s) => !ordered.includes(s.id)),
  ...[...skills.values()].sort((a, b) => a.data.order - b.data.order).map((s) => ({ ...s, skill: true })),
];

const counts = {};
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
if (!only || only === 'video') {
  console.log('\n## Explore');
  for (const v of exploreVideos.filter((v) => !v.video)) {
    counts.video = (counts.video ?? 0) + 1;
    console.log(`  [VIDEO] ${v.title}: ${v.format}${v.length ? `, about ${v.length}` : ''}`);
  }
  console.log('\n## Marketing');
  for (const v of marketingVideos) {
    counts.video = (counts.video ?? 0) + 1;
    console.log(`  [VIDEO] ${v.title}: ${v.format}, about ${v.length}`);
  }
}
console.log(`\n${Object.entries(counts).map(([k, n]) => `${n} ${k}`).join(', ')}`);
