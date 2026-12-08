// Reads the guide's content straight from the files, for the planning scripts
// (outline, shotlist), which run without a build. Node 24 imports tracks.ts
// as it is, so the track order here is the site's own.

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

export { tracks } from '../src/data/tracks.ts';

function load(dir) {
  return new Map(
    readdirSync(dir)
      .filter((f) => f.endsWith('.mdx'))
      .map((f) => {
        const src = readFileSync(join(dir, f), 'utf8');
        const match = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
        if (!match) throw new Error(`${dir}/${f} has no front matter`);
        return [f.replace(/\.mdx$/, ''), { id: f.replace(/\.mdx$/, ''), data: parse(match[1]), body: match[2] }];
      }),
  );
}

export const loadSteps = () => load('src/content/steps');
export const loadSkills = () => load('src/content/skills');

// The <Shot> and <Todo> placeholders in a page's body, as [kind, text].
export function placeholders(body) {
  const items = [];
  for (const m of body.matchAll(/<Shot\b([^>]*?)\/>/gs)) {
    const kind = m[1].match(/kind="(\w+)"/)?.[1] ?? 'photo';
    items.push([kind, m[1].match(/desc="([^"]*)"/)?.[1] ?? '']);
  }
  for (const m of body.matchAll(/<Todo>([\s\S]*?)<\/Todo>/g)) items.push(['todo', m[1].trim().replace(/\s+/g, ' ')]);
  return items;
}

// "4 min" -> 4; anything it can't read counts as 0.
export const minutes = (length) => Number(String(length).match(/\d+/)?.[0] ?? 0);
