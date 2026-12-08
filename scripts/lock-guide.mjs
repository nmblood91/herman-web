// Runs after `astro build`. Moves every guide step page out of the public
// tree into dist/_members/, where Apache refuses to serve it; the PHP gate
// (public/members/gate.php) hands it only to signed-in owners. Track
// overviews (/guide/<track>/) and /guide/locked/ stay public.
//
// It also writes dist/_private/config.php for the gate from environment
// variables (GitHub secrets in the deploy workflow).

import { readdirSync, readFileSync, statSync, mkdirSync, renameSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const dist = process.env.DIST_DIR ?? 'dist';
const guide = join(dist, 'guide');
const members = join(dist, '_members', 'guide');
if (!existsSync(guide)) {
  console.error('lock-guide: dist/guide not found; run astro build first');
  process.exit(1);
}
// Safe to run twice: steps already moved stay put, and only the config is rewritten.
let moved = 0;
for (const track of readdirSync(guide)) {
  const trackDir = join(guide, track);
  if (track === 'locked' || !statSync(trackDir).isDirectory()) continue;
  for (const step of readdirSync(trackDir)) {
    const stepDir = join(trackDir, step);
    if (!statSync(stepDir).isDirectory()) continue;
    mkdirSync(join(members, track), { recursive: true });
    rmSync(join(members, track, step), { recursive: true, force: true });
    renameSync(stepDir, join(members, track, step));
    moved++;
  }
}

mkdirSync(join(dist, '_members'), { recursive: true });
const deny = 'Require all denied\n';
writeFileSync(join(dist, '_members', '.htaccess'), deny);

// ---- gate config ----
const env = process.env;
const list = (v) => (v ?? '').split(',').map((s) => s.trim()).filter(Boolean);
const config = {
  shop_domain: env.PUBLIC_SHOPIFY_DOMAIN ?? '',
  client_id: env.CUSTOMER_ACCOUNT_CLIENT_ID ?? '',
  client_secret: env.CUSTOMER_ACCOUNT_CLIENT_SECRET ?? '',
  site_url: env.SITE_URL ?? '',
  // The Shopify products that make up each kit: product ids
  // (gid://shopify/Product/123) or exact product titles. Owning any kit opens
  // the guide; downloads are per kit.
  kits: {
    prewired: list(env.KIT_PREWIRED_PRODUCTS),
    diy: list(env.KIT_DIY_PRODUCTS),
  },
  // id => { file, kits }, from src/data/downloads.json.
  downloads: Object.fromEntries(
    JSON.parse(readFileSync('src/data/downloads.json', 'utf8')).downloads.map((d) => [d.id, { file: d.file, kits: d.kits }]),
  ),
};
if (env.GUIDE_COOKIE_SECRET) config.cookie_secret = env.GUIDE_COOKIE_SECRET;
if (env.GUIDE_TEST_ENDPOINTS) config.endpoints = JSON.parse(env.GUIDE_TEST_ENDPOINTS); // test harness only

const php = (v) =>
  Array.isArray(v)
    ? `[${v.map(php).join(', ')}]`
    : v && typeof v === 'object'
      ? `[${Object.entries(v).map(([k, x]) => `${php(k)} => ${php(x)}`).join(', ')}]`
      : `'${String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

mkdirSync(join(dist, '_private'), { recursive: true });
writeFileSync(
  join(dist, '_private', 'config.php'),
  `<?php\n// Written by scripts/lock-guide.mjs at build time. Do not commit.\nreturn ${php(config)};\n`,
);
writeFileSync(join(dist, '_private', '.htaccess'), deny);

const ready = config.shop_domain && config.client_id && config.client_secret && config.site_url &&
  Object.values(config.kits).some((k) => k.length);
console.log(`lock-guide: locked ${moved} step pages; sign-in ${ready ? 'configured' : 'NOT configured (steps will show the locked page)'}`);
