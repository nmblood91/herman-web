// The training outline: every walkthrough and skills video, what each covers,
// and which are filmed. Prints Markdown, so it can be saved and shared.
//
//   npm run outline                   everything
//   npm run outline -- --todo         only what is still to film
//   npm run -s outline > outline.md   to a file (-s keeps npm's header out)
//
// A video counts as filmed once its page has `video:` (a YouTube id) in its
// front matter. The plan itself is each page's `walkthrough:` block.

import { tracks, loadSteps, loadSkills, minutes } from './content.mjs';
import { exploreVideos } from '../src/data/explore.ts';

const todoOnly = process.argv.includes('--todo');
const steps = loadSteps();
const skills = loadSkills();
const out = [];
const line = (s = '') => out.push(s);
const box = (entry) => (entry.data.video ? '[x]' : '[ ]');
const plan = (entry) => {
  const w = entry.data.walkthrough;
  return w ? `${w.format}, ${w.length}` : 'no outline yet';
};
const beats = (entry, indent) => (entry.data.walkthrough?.beats ?? []).forEach((b) => line(`${indent}- ${b}`));

// Every step once, in the order a builder meets them.
const guideOrder = [...new Set(tracks.flatMap((t) => t.steps))].map((slug) => steps.get(slug)).filter(Boolean);

// Totals over unique videos: a step shared by two tracks is filmed once.
const all = [...steps.values(), ...skills.values()];
const filmed = all.filter((e) => e.data.video);
const toFilm = all.filter((e) => !e.data.video);
const mins = (list) => list.reduce((n, e) => n + minutes(e.data.walkthrough?.length), 0);

line('# Herman training outline');
line();
line(`${steps.size} walkthroughs and ${skills.size} skills videos. Filmed: ${filmed.length}. To film: ${toFilm.length}, about ${mins(toFilm)} minutes of finished video.`);
line();
line('Each walkthrough is one guide step. Film steps one per video, or a whole track as one video and give each step its start time.');

line();
line('## Explore');
line();
line('The free videos for people deciding whether to buy, from src/data/explore.ts.');
for (const v of exploreVideos.filter((v) => !todoOnly || !v.video)) {
  line();
  line(`- ${v.video ? '[x]' : '[ ]'} **${v.title}** (${v.format}${v.length ? `, ${v.length}` : ', length to be decided'})`);
  v.beats.forEach((b) => line(`  - ${b}`));
}

line();
line('## Skills videos');
const byCategory = Map.groupBy([...skills.values()].sort((a, b) => a.data.order - b.data.order), (s) => s.data.category);
for (const [category, list] of byCategory) {
  const shown = list.filter((s) => !todoOnly || !s.data.video);
  if (!shown.length) continue;
  line();
  line(`### ${category}`);
  for (const skill of shown) {
    const users = guideOrder.filter((s) => (s.data.skills ?? []).includes(skill.id)).map((s) => s.data.title);
    line();
    line(`- ${box(skill)} **${skill.data.title}** (${plan(skill)})${users.length ? `. Used in: ${users.join(', ')}` : ''}`);
    beats(skill, '  ');
  }
}

line();
line('## Walkthroughs');
const seen = new Map();
for (const track of tracks) {
  line();
  line(`### ${track.title}`);
  track.steps.forEach((slug, i) => {
    const step = steps.get(slug);
    if (!step) throw new Error(`Track ${track.id} lists ${slug}, which has no file`);
    if (todoOnly && step.data.video) return;
    line();
    if (seen.has(slug)) {
      line(`${i + 1}. ${box(step)} **${step.data.title}**: the same video as in ${seen.get(slug)}`);
      return;
    }
    seen.set(slug, track.title);
    const used = step.data.skills ?? [];
    line(`${i + 1}. ${box(step)} **${step.data.title}** (${plan(step)})${used.length ? `. Skills: ${used.map((id) => skills.get(id)?.data.title ?? `${id} (missing)`).join(', ')}` : ''}`);
    beats(step, '   ');
  });
}

console.log(out.join('\n'));
