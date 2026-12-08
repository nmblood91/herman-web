// Checks every internal link and asset reference in the built site (dist/)
// points at a file that exists, including the locked step pages under
// dist/_members/. Run after `npm run build`.

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';

const root = 'dist';
if (!existsSync(root)) {
  console.error('dist/ not found: run npm run build first');
  process.exit(1);
}

function* walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (p.endsWith('.html')) yield p;
  }
}

function resolves(href, fromFile) {
  const clean = decodeURIComponent(href.split('#')[0].split('?')[0]);
  if (!clean) return true; // pure #anchor
  const target = clean.startsWith('/') ? join(root, clean) : join(dirname(fromFile), clean);
  if (existsSync(target) && statSync(target).isFile()) return true;
  if (existsSync(join(target, 'index.html'))) return true;
  // Locked guide steps live in dist/_members/ and are served by the PHP gate.
  const step = clean.match(/^\/guide\/([a-z0-9-]+)\/([a-z0-9-]+)\/?$/);
  return Boolean(step && existsSync(join(root, '_members', 'guide', step[1], step[2], 'index.html')));
}

const broken = [];
let checked = 0;
for (const file of walk(root)) {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(https?:|mailto:|tel:|data:|javascript:|\/\/)/.test(url)) continue;
    if (url.startsWith('/pagefind/')) continue; // generated after astro build
    checked++;
    if (!resolves(url, file)) broken.push(`${file.slice(root.length)} → ${url}`);
  }
}

if (broken.length) {
  console.error(`${broken.length} broken internal link(s):`);
  for (const b of [...new Set(broken)]) console.error('  ' + b);
  process.exit(1);
}
console.log(`linkcheck: ${checked} internal links OK`);
