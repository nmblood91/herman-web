// Lists every <Shot> (photo/video/model still to make) and <Todo> (copy
// still to confirm) in the guide, grouped by step, in the order the tracks
// use them. This is the filming and writing to-do list.
//
//   npm run shotlist            everything
//   npm run shotlist -- video   only videos (or photo, model, todo)

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'src/content/steps';
const only = process.argv[2];

// Step order: as the tracks list them (read loosely from tracks.ts so this
// script needs no build), then anything not in a track.
const tracksSrc = readFileSync('src/data/tracks.ts', 'utf8');
const ordered = [...new Set([...tracksSrc.matchAll(/'([a-z0-9-]+)'/g)].map((m) => m[1]))];
const files = readdirSync(dir).filter((f) => f.endsWith('.mdx')).map((f) => f.replace(/\.mdx$/, ''));
const steps = [...ordered.filter((s) => files.includes(s)), ...files.filter((f) => !ordered.includes(f))];

const counts = { photo: 0, video: 0, model: 0, todo: 0 };
for (const step of steps) {
  const src = readFileSync(join(dir, `${step}.mdx`), 'utf8');
  const title = src.match(/^title:\s*(.+)$/m)?.[1] ?? step;
  const items = [];
  for (const m of src.matchAll(/<Shot\b([^>]*?)\/>/gs)) {
    const kind = m[1].match(/kind="(\w+)"/)?.[1] ?? 'photo';
    const desc = m[1].match(/desc="([^"]*)"/)?.[1] ?? '';
    items.push([kind, desc]);
  }
  for (const m of src.matchAll(/<Todo>([\s\S]*?)<\/Todo>/g)) items.push(['todo', m[1].trim().replace(/\s+/g, ' ')]);
  const shown = items.filter(([k]) => !only || k === only);
  if (!shown.length) continue;
  console.log(`\n## ${title}  (${step})`);
  for (const [kind, desc] of shown) {
    counts[kind] = (counts[kind] ?? 0) + 1;
    console.log(`  [${kind.toUpperCase()}] ${desc}`);
  }
}
console.log(`\n${counts.photo} photos, ${counts.video} videos, ${counts.model} models, ${counts.todo} to-dos`);
