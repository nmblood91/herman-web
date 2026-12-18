// Reads docs/TODO.md, Nick's one to-do sheet, for the dev-only tracker (/dev/tracker/).
// Read on every request, so the dev server shows the sheet as it is on reload.
import fs from 'node:fs';
import path from 'node:path';

export type Stage = 'script' | 'filmed' | 'edited' | 'YouTube';
export const STAGES: { key: Stage; label: string; verb: string }[] = [
  { key: 'script', label: 'Scripted', verb: 'Script' },
  { key: 'filmed', label: 'Filmed', verb: 'Film' },
  { key: 'edited', label: 'Edited', verb: 'Edit' },
  { key: 'YouTube', label: 'On YouTube', verb: 'Post' },
];

export interface TodoItem {
  section: string; // the ## heading
  group: string; // the ### heading, or ''
  num: string;
  name: string;
  note: string;
  done: boolean; // the checkbox; for a video, its script
  video: boolean;
  script?: string; // the dev page of its script (/dev/scripts/...), from the first link into nicks-video-outlines
  marks: Record<Stage, { done: boolean; date: string }>;
}

const plain = (s: string) =>
  s
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/~~([^~]+)~~/g, '$1')
    .trim();

export function readTodo(): TodoItem[] {
  const md = fs.readFileSync(path.join(process.cwd(), 'docs/TODO.md'), 'utf8').replace(/\r\n/g, '\n');
  const items: TodoItem[] = [];
  let section = '';
  let group = '';
  for (const line of md.split('\n')) {
    if (line.startsWith('## ')) { section = plain(line.slice(3)); group = ''; continue; }
    if (line.startsWith('### ')) { group = plain(line.slice(4)); continue; }
    const m = line.match(/^- \[( |x)\] (.*)$/);
    if (!m) continue;
    const done = m[1] === 'x';
    const found = [...m[2].matchAll(/(filmed|edited|YouTube) (☐|☑)(?: (\d{4}-\d{2}-\d{2}))?/g)];
    const marks = { script: { done, date: '' } } as TodoItem['marks'];
    for (const [, k, box, date] of found) marks[k as Stage] = { done: box === '☑', date: date ?? '' };
    const t = plain(m[2].replace(/\s*·\s*(filmed|edited|YouTube) (☐|☑)( \d{4}-\d{2}-\d{2})?/g, ''));
    const num = t.match(/^(\d+)\.\s+/)?.[1] ?? '';
    const rest = t.replace(/^\d+\.\s+/, '');
    const ci = rest.indexOf(': ');
    const split = ci > 0 && ci < 60;
    const link = m[2].match(/\]\(nicks-video-outlines\/([^)#]+)\.md/);
    items.push({
      script: link ? `/dev/scripts/${link[1].toLowerCase()}/` : undefined,
      section,
      group,
      num,
      name: split ? rest.slice(0, ci) : rest,
      note: split ? rest.slice(ci + 2) : '',
      done,
      video: found.length > 0,
      marks,
    });
  }
  return items;
}

/** The first stage a video still needs, or undefined when it's on YouTube. */
export const nextStage = (v: TodoItem) => STAGES.find((s) => !v.marks[s.key]?.done);
