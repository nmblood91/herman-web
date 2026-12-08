// End-to-end test of the guide's sign-in gate, in a PHP + Apache container
// like Hostinger's, against a stand-in for Shopify (test/gate/mock/).
//
//   npm run build && npm run test:gate        (needs Docker)
//
// It copies dist/ to a temp folder, writes a test config into the copy, and
// never touches dist/ itself.

import { execFileSync } from 'node:child_process';
import { chmodSync, cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createHash } from 'node:crypto';

const PORT = 8088;
const BASE = `http://localhost:${PORT}`;
const NAME = 'herman-gate-test';
const here = resolve('test/gate');
const site = mkdtempSync(join(tmpdir(), 'herman-gate-'));
const PRINT_FILES = 'PK-not-really-a-zip-' + 'x'.repeat(5000);

const sh = (cmd, args, opts = {}) => execFileSync(cmd, args, { stdio: 'pipe', encoding: 'utf8', ...opts });

let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `  (${detail})`}`);
  if (!ok) failures++;
};

// Minimal cookie-jar browser that doesn't follow redirects by itself.
class Browser {
  jar = new Map();
  async get(path, { follow = false } = {}) {
    let url = path.startsWith('http') ? path : BASE + path;
    for (let hops = 0; ; hops++) {
      const res = await fetch(url, {
        redirect: 'manual',
        headers: { cookie: [...this.jar].map(([k, v]) => `${k}=${v}`).join('; ') },
      });
      for (const c of res.headers.getSetCookie()) {
        const [pair, ...attrs] = c.split(';');
        const [k, v] = [pair.slice(0, pair.indexOf('=')), pair.slice(pair.indexOf('=') + 1)];
        const expired = attrs.some((a) => /expires=.*1970|max-age=0/i.test(a)) || v === '' || v === 'deleted';
        if (expired) this.jar.delete(k.trim());
        else this.jar.set(k.trim(), v);
      }
      const loc = res.headers.get('location');
      if (!follow || !loc || hops > 10) return { status: res.status, location: loc, text: await res.text() };
      url = new URL(loc, url).href;
    }
  }
}

async function main() {
  // 1. Site copy with a test config.
  cpSync('dist', site, { recursive: true });
  cpSync(join(here, 'mock'), join(site, 'mock'), { recursive: true });
  chmodSync(site, 0o755); // mkdtemp makes it 0700, which Apache in the container can't read
  // One paid file present (print files); the firmware is left missing on purpose.
  mkdirSync(join(site, '_files'));
  writeFileSync(join(site, '_files', 'herman-print-files.zip'), PRINT_FILES);
  sh('node', ['scripts/lock-guide.mjs'], {
    env: {
      ...process.env,
      DIST_DIR: site,
      PUBLIC_SHOPIFY_DOMAIN: 'test-shop.myshopify.com',
      CUSTOMER_ACCOUNT_CLIENT_ID: 'test-client',
      CUSTOMER_ACCOUNT_CLIENT_SECRET: 'test-secret',
      SITE_URL: BASE,
      // The mock's product 111 is the DIY kit; the pre-wired kit is matched by title.
      KIT_DIY_PRODUCTS: 'gid://shopify/Product/111',
      KIT_PREWIRED_PRODUCTS: 'Herman Pre-Wired Kit',
      GUIDE_TEST_ENDPOINTS: JSON.stringify({
        authorize: `${BASE}/mock/authorize.php`, // the browser goes here
        token: 'http://localhost/mock/token.php', // the gate calls these from inside the container
        graphql: 'http://localhost/mock/graphql.php',
      }),
    },
  });

  // 2. Container.
  sh('docker', ['build', '-q', '-t', NAME, here]);
  try { sh('docker', ['rm', '-f', NAME]); } catch {}
  sh('docker', ['run', '-d', '--name', NAME, '-p', `${PORT}:80`, '-v', `${site}:/var/www/html:ro`, NAME], {
    env: { ...process.env, MSYS_NO_PATHCONV: '1' },
  });
  for (let i = 0; i < 40; i++) {
    try { await fetch(BASE + '/'); break; } catch { await new Promise((r) => setTimeout(r, 250)); }
  }

  const step = '/guide/diy/wire-the-pump/';
  const guest = new Browser();

  // Public pages stay public.
  for (const p of ['/', '/guide/', '/guide/diy/', '/guide/locked/', '/shop/', '/faq/', '/skills/', '/skills/multimeter-basics/']) {
    check(`public ${p} is 200`, (await guest.get(p)).status === 200);
  }

  // Locked content can't be reached without signing in.
  let r = await guest.get(step);
  check('step redirects a guest to the locked page', r.status === 302 && r.location.startsWith('/guide/locked/?return=%2Fguide%2Fdiy%2Fwire-the-pump%2F'), `${r.status} ${r.location}`);
  check('step without trailing slash is gated too', (await guest.get('/guide/diy/wire-the-pump')).status === 302);
  for (const p of ['/_members/guide/diy/wire-the-pump/index.html', '/_members/', '/_private/config.php', '/members/lib.php']) {
    r = await guest.get(p);
    check(`${p} is forbidden`, r.status === 403, String(r.status));
  }
  check('unknown step is 404', (await guest.get('/guide/diy/no-such-step/')).status === 404);
  check('path traversal is rejected', (await guest.get('/members/gate.php?track=..&step=..')).status === 404);
  r = await guest.get('/members/status.php');
  check('status says guest', r.text.includes('"owner":false') && r.text.includes('"configured":true'), r.text);
  const stepHtml = readFileSync(join(site, '_members/guide/diy/wire-the-pump/index.html'), 'utf8');
  check('step pages are left out of the public search index', !stepHtml.includes('data-pagefind-body'));

  // Owner signs in and gets the page.
  const owner = new Browser();
  owner.jar.set('mock_scenario', 'owner');
  r = await owner.get(`/members/login.php?return=${encodeURIComponent(step)}`);
  check('login redirects to the authorize endpoint with PKCE', r.status === 302 && r.location.includes('/mock/authorize.php') && r.location.includes('code_challenge_method=S256'), r.location);
  r = await owner.get(r.location, { follow: true });
  check('owner lands back on the step and sees it', r.status === 200 && r.text.includes('Wire the pump') && r.text.includes('flyback'), String(r.status));
  check('owner cookie is set', owner.jar.has('herman_owner'));
  check('status says owner', (await owner.get('/members/status.php')).text.includes('"owner":true'));
  r = await owner.get('/guide/care/routine-care/');
  check('owner can open other tracks', r.status === 200 && r.text.includes('Routine care'));

  // A forged or altered cookie doesn't work.
  const forger = new Browser();
  const [body] = owner.jar.get('herman_owner').split('.');
  forger.jar.set('herman_owner', `${body}.${createHash('sha256').update('x').digest('base64url')}`);
  check('forged cookie is refused', (await forger.get(step)).status === 302);

  // Customers without a qualifying order.
  for (const [scenario, reason] of [['none', 'no-order'], ['cancelled', 'no-order'], ['deny', 'cancelled']]) {
    const b = new Browser();
    b.jar.set('mock_scenario', scenario);
    r = await b.get(`/members/login.php?return=${encodeURIComponent(step)}`);
    r = await b.get(r.location); // authorize
    r = await b.get(r.location); // callback
    check(`${scenario}: sent to locked page with reason=${reason}`, r.status === 302 && r.location.includes(`reason=${reason}`), r.location);
    check(`${scenario}: no owner cookie`, !b.jar.has('herman_owner'));
  }

  // Match by product title instead of id.
  const titled = new Browser();
  titled.jar.set('mock_scenario', 'title');
  r = await titled.get(`/members/login.php?return=${encodeURIComponent(step)}`);
  r = await titled.get(r.location, { follow: true });
  check('order matched by product title unlocks', r.status === 200 && r.text.includes('Wire the pump'));

  // State mismatch (a callback not started by this browser).
  const csrf = new Browser();
  r = await csrf.get('/members/callback.php?code=x&state=y');
  check('callback without a login in progress is refused', r.status === 302 && r.location.includes('reason=expired'), r.location);

  // Return path can't be pointed off-site.
  const evil = new Browser();
  evil.jar.set('mock_scenario', 'owner');
  r = await evil.get('/members/login.php?return=//evil.example/');
  r = await evil.get(r.location, { follow: true });
  check('off-site return falls back to /guide/', r.status === 200 && r.text.includes('Build and setup guide'));

  // ---- Downloads ----
  const dl = '/members/download.php?id=print-files';
  r = await guest.get(dl);
  check('guest asking for a download is sent to sign in', r.status === 302 && r.location.startsWith('/guide/locked/?return=%2Fdownloads%2F'), r.location);
  r = await guest.get('/_files/herman-print-files.zip');
  check('/_files/ is forbidden directly', r.status === 403, String(r.status));
  check('downloads page is public (the list shows after sign-in)', (await guest.get('/downloads/')).status === 200);

  r = await owner.get('/members/status.php');
  check('DIY owner status lists the diy kit', r.text.includes('"kits":["diy"]'), r.text);
  r = await owner.get(dl);
  check('DIY owner downloads the print files intact', r.status === 200 && r.text === PRINT_FILES, `${r.status} ${r.text.length} bytes`);
  r = await owner.get('/members/download.php?id=pico-firmware');
  check('listed file missing on the server shows "missing"', r.status === 302 && r.location === '/downloads/?missing=pico-firmware', r.location);
  check('unknown download id is 404', (await owner.get('/members/download.php?id=nope')).status === 404);
  check('download id with a path is 404', (await owner.get('/members/download.php?id=../_private/config.php')).status === 404);

  // The pre-wired owner (matched by title) doesn't get the DIY-only files.
  r = await titled.get('/members/status.php');
  check('pre-wired owner status lists the prewired kit', r.text.includes('"kits":["prewired"]'), r.text);
  r = await titled.get(dl);
  check('pre-wired owner is refused DIY-only print files', r.status === 302 && r.location === '/downloads/?denied=print-files', r.location);

  // Sign out.
  r = await owner.get('/members/logout.php');
  check('logout clears the cookie', r.status === 302 && !owner.jar.has('herman_owner'));
  check('after logout the step is locked again', (await owner.get(step)).status === 302);
}

try {
  await main();
} catch (e) {
  failures++;
  console.error(e);
  try { console.error(sh('docker', ['logs', NAME])); } catch {}
} finally {
  try { sh('docker', ['rm', '-f', NAME]); } catch {}
  rmSync(site, { recursive: true, force: true });
}
console.log(failures ? `\n${failures} check(s) failed` : '\nAll gate checks passed');
process.exit(failures ? 1 : 0);
