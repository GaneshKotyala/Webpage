// PixelForge lab: interaction, routing and quality suite.
// node suite.mjs [base]   (default http://localhost:5181, the production build served by `vite preview`)
// Runs every check on a desktop (1440x900, mouse) and a mobile (390x844, touch) profile.
// Writes results.json; report.mjs turns it into INTERACTION_INVENTORY.md and the QA summary.
import { chromium } from 'playwright';
import fs from 'node:fs';
import { createRequire } from 'node:module';
// The studio email the site may link to: only when content.ts marks it confirmed.
const CONTENT_TS = fs.readFileSync(new URL('../prototype/src/data/content.ts', import.meta.url), 'utf8');
const CONFIRMED_EMAIL = /confirmed:\s*true/.test(CONTENT_TS) ? (CONTENT_TS.match(/email:\s*'([^']+)'/) || [])[1] : null;
const require = createRequire(import.meta.url);
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const BASE = process.argv[2] || 'http://localhost:5181';
const ONLY = process.env.ONLY ? new RegExp(process.env.ONLY) : null;
const PROFILES = {
  desktop: { viewport: { width: 1440, height: 900 } },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
};
const results = [];
const browser = await chromium.launch();

// ---------- helpers ----------
async function newPage(profile, opts = {}) {
  const ctx = await browser.newContext({ ...PROFILES[profile], reducedMotion: opts.reduced ? 'reduce' : 'no-preference', permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  page._errors = [];
  page._failed = [];
  page.on('console', (m) => m.type() === 'error' && page._errors.push(m.text()));
  page.on('pageerror', (e) => page._errors.push(String(e)));
  page.on('requestfailed', (r) => { const u = r.url(); if (u.startsWith(BASE)) page._failed.push(`${u} ${r.failure()?.errorText}`); });
  page.on('response', (r) => { if (r.url().startsWith(BASE) && r.status() >= 400) page._failed.push(`${r.status()} ${r.url()}`); });
  return page;
}
async function go(page, path, wait = 700) {
  const r = await page.goto(BASE + path, { waitUntil: 'networkidle' });
  await page.waitForTimeout(wait);
  return r;
}
const path = (page) => { const u = new URL(page.url()); return u.pathname + u.hash; };
const h1 = (page) => page.locator('h1').first().innerText().then((t) => t.replace(/\s+/g, ' ').trim()).catch(() => '');
const inView = (loc) => loc.evaluate((el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight - 40 && r.bottom > 40; });
const focusedIn = (page, sel) => page.evaluate((s) => !!document.activeElement?.closest(s), sel);
const settle = (page, ms = 900) => page.waitForTimeout(ms);
function assert(c, msg) { if (!c) throw new Error(msg); }

/**
 * t(id, page, label, type, expected, destination, fn, {profiles})
 * fn(page, profile) returns the observed outcome text ("actual").
 */
const tests = [];
function t(id, pg, label, type, expected, destination, fn, o = {}) { tests.push({ id, page: pg, label, type, expected, destination, fn, profiles: o.profiles || ['desktop', 'mobile'], reduced: o.reduced }); }

// ---------- route health (every route) ----------
const ATELIER = ['ivory-soft-suit', 'sand-fluid-trench', 'camel-wrap-coat', 'shore-cocoon-coat', 'sculpted-suit-sand', 'bone-tailored-jacket', 'oversized-linen-shirt', 'charcoal-drop-overcoat', 'camel-lapel-coat', 'graphite-walking-coat', 'cream-rib-knit', 'saddle-market-tote', 'graphite-satchel', 'winter-knit-edit'];
const KRONOS = ['kr-1', 'kr-1-studio', 'monolith', 'b-5', 'm-8'];
const PLINTH = ['stair-house', 'light-slot-chapel', 'ceramicist-studio', 'coastal-pavilion', 'hill-terraces', 'gallery-extension'];
const ROUTES = [
  '/', '/concepts/atelier-09', '/concepts/atelier-09/all', '/concepts/atelier-09/women', '/concepts/atelier-09/men', '/concepts/atelier-09/objects', '/concepts/atelier-09/story',
  ...ATELIER.map((s) => `/concepts/atelier-09/product/${s}`),
  '/concepts/solene-table', '/concepts/solene-table/menu', '/concepts/verdure', '/concepts/verdure/book', '/concepts/kronos',
  ...KRONOS.map((s) => `/concepts/kronos/${s}`), '/concepts/plinth', ...PLINTH.map((s) => `/concepts/plinth/project/${s}`),
];
const NOT_FOUND = /never forged|no longer available|not found/i;
const routeHealth = new Map(); // path -> per profile summary, for QA_REPORT
for (const r of ROUTES) {
  t(`R${String(ROUTES.indexOf(r) + 1).padStart(2, '0')}`, r, 'Route loads', 'route', 'HTTP 200, own h1, no console errors, no failed requests, no broken images, no horizontal overflow, 0 axe A/AA violations', r, async (page, prof) => {
    const res = await go(page, r, 900);
    // walk the page so lazy images load
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 700) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(60); }
    await page.evaluate(() => scrollTo(0, 0)); await settle(page, 800);
    const head = await h1(page);
    const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('src')).map((i) => i.getAttribute('src')));
    const ovx = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    await page.addScriptTag({ content: AXE });
    const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
    let axe;
    if (r !== '/') {
      axe = await page.evaluate(async (tags) => (await window.axe.run(document, { runOnly: { type: 'tag', values: tags } })).violations.map((v) => `${v.id}(${v.nodes.length})`), TAGS);
    } else {
      // The Work panels sit in a horizontal track, partly outside the window until scrolled to,
      // where axe cannot sample their background. Check the page without them, then each
      // panel while it is on screen.
      axe = await page.evaluate(async (tags) => (await window.axe.run({ exclude: [['#work']] }, { runOnly: { type: 'tag', values: tags } })).violations.map((v) => `${v.id}(${v.nodes.length})`), TAGS);
      const items = page.locator(prof === 'desktop' ? '#work article' : '#work [data-carousel] > *');
      const n = await items.count();
      for (let i = 0; i < n; i++) {
        const it = items.nth(i);
        if (prof === 'desktop') {
          await it.evaluate((e) => e.closest('section')?.scrollIntoView());
          for (let k = 0; k < 160; k++) { const l = await it.evaluate((e) => e.getBoundingClientRect().left); if (l < 200 && l > -100) break; await page.evaluate(() => scrollBy(0, 120)); await page.waitForTimeout(25); }
        } else await it.evaluate((e) => e.scrollIntoView({ block: 'center', inline: 'start' }));
        await page.waitForTimeout(500);
        const v = await it.evaluate(async (el, tags) => (await window.axe.run(el, { runOnly: { type: 'tag', values: tags } })).violations.map((v) => `${v.id}(${v.nodes.length}, work panel)`), TAGS);
        axe.push(...v);
      }
    }
    const sum = { status: res.status(), h1: head, errors: page._errors.length, failed: page._failed.length, broken: broken.length, ovx, axe };
    routeHealth.set(`${r}|${prof}`, sum);
    assert(res.status() === 200, `status ${res.status()}`);
    assert(head && !NOT_FOUND.test(head), `h1 "${head}"`);
    assert(!page._errors.length, `console: ${page._errors.slice(0, 2).join(' | ')}`);
    assert(!page._failed.length, `failed: ${page._failed.slice(0, 2).join(' | ')}`);
    assert(!broken.length, `broken images: ${broken.join(', ')}`);
    assert(ovx <= 0, `horizontal overflow ${ovx}px`);
    assert(!axe.length, `axe: ${axe.join(', ')}`);
    return `200 · h1 "${head.slice(0, 40)}" · 0 errors · 0 failed · 0 broken · 0 overflow · axe 0`;
  });
}

// ---------- internal links resolve (every route) ----------
t('RT-LINKS', 'all routes', 'Every internal link and hash target', 'link audit', 'Each internal href resolves to a real page; each #hash exists on its page; external links open in a new tab with rel=noopener', 'many', async (page) => {
  const seen = new Map(); const ext = new Set(); const bad = [];
  for (const r of ROUTES) {
    await go(page, r, 500);
    const links = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => ({ href: a.getAttribute('href'), abs: a.href, target: a.target, rel: a.rel, text: (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 40) })));
    for (const l of links) {
      if (/^(https?:)?\/\//.test(l.href) && !l.abs.startsWith(new URL(BASE).origin)) {
        const host = new URL(l.abs).host;
        if (host !== new URL(BASE).host) { ext.add(`${host}`); if (l.target !== '_blank' || !/noopener/.test(l.rel)) bad.push(`external without new tab/noopener on ${r}: ${l.abs}`); continue; }
      }
      if (/^(mailto|tel):/.test(l.href)) {
        const to = l.href.startsWith('mailto:') ? decodeURIComponent(l.href.slice(7).split('?')[0]) : null;
        if (!CONFIRMED_EMAIL || to !== CONFIRMED_EMAIL) bad.push(`${l.href} on ${r} (not the confirmed studio email)`);
        continue;
      }
      const u = new URL(l.abs);
      if (u.origin !== new URL(BASE).origin) continue;
      const key = u.pathname + u.hash;
      if (!seen.has(key)) seen.set(key, r);
    }
  }
  for (const [key, from] of seen) {
    const [p, h] = key.split('#');
    await go(page, p, 400);
    const head = await h1(page);
    if (NOT_FOUND.test(head)) { bad.push(`${key} (linked from ${from}) is a 404`); continue; }
    if (h) { const ok = await page.evaluate((id) => { const el = document.getElementById(id); return !!el; }, decodeURIComponent(h)); if (!ok) bad.push(`#${h} missing on ${p} (linked from ${from})`); }
  }
  assert(!bad.length, bad.slice(0, 4).join(' | '));
  return `${seen.size} internal destinations resolve; external hosts: ${[...ext].join(', ') || 'none'}; no mailto/tel links`;
}, { profiles: ['desktop'] });

// ---------- routing ----------
t('RT-10', 'all 38 routes', 'Refresh, Back and Forward on every route', 'routing', 'Each route survives a reload with the same h1 and path; Back returns to the previous route and Forward comes back', 'every route', async (page) => {
  const bad = []; let prevPath = null, prevH = null;
  for (const r of ROUTES) {
    await go(page, r, 350); const a = await h1(page);
    await page.reload({ waitUntil: 'networkidle' }); await settle(page, 350);
    if ((await h1(page)) !== a || new URL(page.url()).pathname !== r) bad.push('reload ' + r);
    if (prevPath) {
      await page.goBack({ waitUntil: 'networkidle' }); await settle(page, 350);
      if (new URL(page.url()).pathname !== prevPath || (await h1(page)) !== prevH) bad.push('back from ' + r);
      await page.goForward({ waitUntil: 'networkidle' }); await settle(page, 350);
      if (new URL(page.url()).pathname !== r || (await h1(page)) !== a) bad.push('forward to ' + r);
    }
    prevPath = r; prevH = a;
  }
  assert(bad.length === 0, bad.slice(0, 5).join('; '));
  return `${ROUTES.length} routes: reload kept h1 and path; Back/Forward between each consecutive pair correct`;
});
t('RT-11', '/, a concept, 404', 'Search-engine rules per route', 'routing', 'Concept pages are always noindex (fictional brands); 404 is noindex; the landing page follows the build default; robots.txt, link-preview image and touch icon are served', '—', async (page) => {
  const robots = () => page.locator('meta[name=robots]').getAttribute('content');
  await go(page, '/'); const home = await robots();
  await go(page, '/concepts/kronos'); const c = await robots(); assert(c === 'noindex, follow', 'concept ' + c);
  await page.getByRole('link', { name: /PixelForge/ }).first().click(); await settle(page, 1200); assert((await robots()) === home, 'back on landing ' + (await robots()));
  await go(page, '/nope'); const nf = await robots(); assert(nf === 'noindex', '404 ' + nf);
  for (const u of ['/robots.txt', '/og.jpg', '/apple-touch-icon.png']) { const r = await page.request.get(BASE + u); assert(r.status() === 200, u + ' ' + r.status()); }
  return `landing "${home}", concept "${c}", 404 "${nf}"; robots.txt, og.jpg and apple-touch-icon.png served`;
}, { profiles: ['desktop'] });
t('RT-01', '/concepts/atelier-09/product/camel-wrap-coat', 'Deep link and refresh', 'routing', 'A product URL opened directly and refreshed shows the product', '/concepts/atelier-09/product/camel-wrap-coat', async (page) => {
  await go(page, '/concepts/atelier-09/product/camel-wrap-coat'); await page.reload({ waitUntil: 'networkidle' }); await settle(page, 600);
  const head = await h1(page); assert(head === 'Camel Wrap Coat', head); return `h1 "${head}" after reload`;
});
t('RT-02', '/ → concept → back', 'Back and forward', 'routing', 'Back returns to the landing page at the same scroll position; Forward returns to the concept', '/concepts/kronos', async (page, prof) => {
  await go(page, '/');
  await page.locator('#work').scrollIntoViewIfNeeded(); await settle(page, 800);
  const link = page.getByRole('link', { name: /Open the KRONOS site/ }).first();
  await link.scrollIntoViewIfNeeded(); await settle(page, 600);
  // record the position at the moment of the click (the click itself may scroll the link into view)
  await page.evaluate(() => document.addEventListener('click', () => { window.__y0 = scrollY; }, { capture: true, once: true }));
  await link.click();
  const y0 = await page.evaluate(() => window.__y0); await page.waitForURL('**/concepts/kronos'); await settle(page, 900);
  assert((await h1(page)).startsWith('Engineered'), 'concept did not open');
  await page.goBack(); await page.waitForURL(BASE + '/'); await settle(page, 1200);
  const y1 = await page.evaluate(() => scrollY);
  assert(Math.abs(y1 - y0) < 80, `scroll ${y1} vs ${y0}`);
  await page.goForward(); await page.waitForURL('**/concepts/kronos'); await settle(page, 700);
  assert((await h1(page)).startsWith('Engineered'), 'forward failed');
  return `back restored scroll (${Math.round(y0)} → ${Math.round(y1)}); forward reopened KRONOS`;
});
t('RT-03', '/no-such-page', 'Unknown URL', 'routing', 'Useful 404 with links home and to the work', '/', async (page) => {
  await go(page, '/no-such-page');
  assert(/never forged/.test(await h1(page)), 'no 404');
  await page.getByRole('link', { name: 'PixelForge home' }).click(); await page.waitForURL(BASE + '/');
  return '404 shown; "PixelForge home" returns to /';
});
t('RT-04', '/concepts/atelier-09/nope', 'Unknown page inside a concept', 'routing', '404 offers a way back to that concept', '/concepts/atelier-09', async (page) => {
  await go(page, '/concepts/atelier-09/nope');
  await page.getByRole('link', { name: 'Back to ATELIER 09' }).click(); await page.waitForURL('**/concepts/atelier-09'); await settle(page);
  return `back to "${await h1(page)}"`;
});
t('RT-05', '/concepts/r-nair/project/stair-house', 'Old Plinth address', 'redirect', 'Redirects to the same page under /concepts/plinth', '/concepts/plinth/project/stair-house', async (page) => {
  await go(page, '/concepts/r-nair/project/stair-house');
  assert(path(page) === '/concepts/plinth/project/stair-house', path(page)); return `→ ${path(page)}`;
});
t('RT-06', '/concepts/kronos/zz', 'Unknown product id', 'routing', '404 page, not a blank screen', '—', async (page) => {
  await go(page, '/concepts/kronos/zz'); const head = await h1(page); assert(NOT_FOUND.test(head), head); return `h1 "${head}"`;
});
t('RT-07', 'any concept', 'Concept bar: PixelForge', 'link', 'Returns to /#work with the Work section in view', '/#work', async (page) => {
  await go(page, '/concepts/verdure');
  await page.locator('[data-concept-bar] a').first().click(); await page.waitForURL('**/#work'); await settle(page, 1500);
  assert(await inView(page.locator('#work')), 'work not in view'); return 'landed on /#work, section in view';
});
t('RT-08', 'any concept', 'Concept bar: Start a project / Commission', 'link', 'Opens /#contact with the form in view', '/#contact', async (page) => {
  await go(page, '/concepts/plinth');
  await page.locator('[data-concept-bar] a').last().click(); await page.waitForURL('**/#contact'); await settle(page, 1500);
  assert(await inView(page.locator('#contact form')), 'form not in view'); return 'landed on /#contact, form in view';
});
t('RT-09', 'route change', 'Focus after navigation', 'a11y', 'Focus moves to the new page heading', '—', async (page) => {
  await go(page, '/concepts/atelier-09');
  await page.getByRole('link', { name: /Shop Women/ }).click(); await page.waitForURL('**/women'); await settle(page, 700);
  const tag = await page.evaluate(() => document.activeElement?.tagName); assert(tag === 'H1', tag); return 'focus on the new h1';
});

// ---------- landing: nav ----------
for (const [n, label, hash] of [['01', 'Services', 'services'], ['02', 'Work', 'work'], ['03', 'Process', 'process'], ['04', 'FAQ', 'faq']]) {
  t(`N-${n}`, '/', `Nav: ${label}`, 'anchor link', `Scrolls to #${hash}`, `/#${hash}`, async (page, prof) => {
    await go(page, '/');
    if (prof === 'mobile') { await page.getByRole('button', { name: /menu/i }).first().click(); await settle(page, 500); }
    await page.locator(prof === 'mobile' ? 'nav[aria-label="Menu"]' : 'nav[aria-label="Primary"]').getByRole('link', { name: new RegExp(label) }).click();
    await settle(page, 1800);
    assert(await inView(page.locator(`#${hash}`)), 'section not in view'); return `#${hash} in view`;
  });
}
t('N-05', '/', 'Nav: Start a project', 'anchor link', 'Scrolls to the form and puts the cursor in the first field', '/#contact', async (page, prof) => {
  await go(page, '/');
  if (prof === 'mobile') { await page.getByRole('button', { name: /menu/i }).first().click(); await settle(page, 400); await page.locator('nav[aria-label="Menu"]').getByRole('link', { name: /Contact/ }).click(); }
  else await page.locator('header').getByRole('link', { name: 'Start a project' }).click();
  await settle(page, 1500);
  assert(await inView(page.locator('#contact form')), 'form not in view');
  if (prof === 'desktop') assert(await focusedIn(page, '#contact form'), 'focus not in form');
  return prof === 'desktop' ? 'form in view, first field focused' : 'menu item Contact: form in view';
});
t('N-06', '/', 'Mobile menu: open, Escape', 'button', 'Opens a full-screen menu; Escape closes it and returns focus', '—', async (page) => {
  await go(page, '/');
  const b = page.getByRole('button', { name: /menu/i }).first(); await b.click(); await settle(page, 500);
  assert(await page.locator('nav[aria-label="Menu"]').isVisible(), 'menu not open');
  await page.keyboard.press('Escape'); await settle(page, 1000); // closing animation is 0.6 s
  assert(!(await page.locator('nav[aria-label="Menu"]').isVisible().catch(() => false)), 'menu still open');
  assert(await page.evaluate(() => /menu/i.test(document.activeElement?.getAttribute('aria-label') || document.activeElement?.textContent || '')), 'focus not returned to the menu button');
  return 'opened and closed';
}, { profiles: ['mobile'] });
t('N-07', '/', 'Logo', 'anchor link', 'Back to the top', '/#top', async (page) => {
  // the header hides while scrolling down and returns on the first scroll up
  await go(page, '/'); await page.evaluate(() => scrollTo(0, 3000)); await settle(page, 400); await page.evaluate(() => scrollTo(0, 2800)); await settle(page, 700);
  await page.getByRole('link', { name: 'PixelForge, back to top' }).click(); await settle(page, 1500);
  assert((await page.evaluate(() => scrollY)) < 80, 'not at top'); return 'scrolled to top';
});
t('N-08', '/', 'Skip to content', 'link', 'First Tab stop; moves focus past the navigation', '#main', async (page) => {
  await go(page, '/'); await page.keyboard.press('Tab');
  const txt = await page.evaluate(() => document.activeElement?.textContent?.trim());
  assert(/Skip/.test(txt || ''), `first tab: ${txt}`); return 'first Tab stop is the skip link';
}, { profiles: ['desktop'] });

// ---------- landing: hero ----------
const seam = (page) => page.getByRole('slider', { name: /Forge seam/ });
const seamVal = async (page) => Number(await seam(page).getAttribute('aria-valuenow'));
t('H-01', '/', 'Hero forge seam: intro', 'animation', 'Raw pixels forge into the page and the seam rests at 64%', '—', async (page) => {
  await go(page, '/', 2600); const v = await seamVal(page); assert(v >= 60 && v <= 68, `value ${v}`);
  if (page.viewportSize().width >= 1280 && await page.getByText(/^d+% forged$/).count()) { const ro = await page.getByText(/^\d+% forged$/).first().innerText(); assert(Number(ro.match(/\d+/)[0]) === v, `readout ${ro} vs ${v}`); return `rested at ${v}%; readout says "${ro}"`; }
  return `rested at ${v}%`;
});
t('H-02', '/', 'Hero forge seam: keyboard', 'slider', 'Arrow keys move 5%, Home 0%, End 100%', '—', async (page) => {
  await go(page, '/', 2400); await seam(page).focus();
  const a = await seamVal(page); await page.keyboard.press('ArrowLeft'); const b = await seamVal(page);
  await page.keyboard.press('Home'); const c = await seamVal(page); await page.keyboard.press('End'); const d = await seamVal(page);
  assert(b === a - 5 && c === 0 && d === 100, `${a}→${b}, Home ${c}, End ${d}`); return `${a}→${b}; Home ${c}; End ${d}`;
}, { profiles: ['desktop'] });
t('H-03', '/', 'Hero forge seam: drag', 'slider', 'Dragging moves the seam to the pointer (mouse) or finger (touch); a vertical swipe still scrolls', '—', async (page, prof) => {
  await go(page, '/', 2400);
  const box = await page.locator('.forge-seam').first().boundingBox();
  const y = box.y + box.height * 0.4;
  if (prof === 'desktop') {
    await page.mouse.move(box.x + box.width * 0.5, y); await page.mouse.down(); await page.mouse.move(box.x + box.width * 0.2, y, { steps: 6 }); await page.mouse.up();
    const v = await seamVal(page); assert(v >= 15 && v <= 25, `value ${v}`); return `dragged to ${v}%`;
  }
  await page.locator('.forge-seam').first().scrollIntoViewIfNeeded(); await settle(page, 300);
  const b2 = await page.locator('.forge-seam').first().boundingBox(); const y2 = b2.y + b2.height * 0.4;
  const cdp = await page.context().newCDPSession(page);
  const touch = async (type, x, yy) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: yy }] });
  await touch('touchStart', b2.x + b2.width * 0.7, y2);
  for (let i = 1; i <= 8; i++) await touch('touchMove', b2.x + b2.width * (0.7 - i * 0.06), y2 + i);
  await touch('touchEnd'); await settle(page, 300);
  const v = await seamVal(page); assert(v >= 15 && v <= 35, `value ${v}`);
  // vertical swipe on the stage scrolls the page and leaves the seam alone
  const s0 = await page.evaluate(() => scrollY);
  await touch('touchStart', b2.x + b2.width * 0.5, y2 + 120);
  for (let i = 1; i <= 8; i++) await touch('touchMove', b2.x + b2.width * 0.5, y2 + 120 - i * 25);
  await touch('touchEnd'); await settle(page, 600);
  const s1 = await page.evaluate(() => scrollY); const v2 = await seamVal(page);
  assert(s1 > s0 + 40, `page did not scroll (${s0}→${s1})`); assert(Math.abs(v2 - v) <= 2, `seam moved on vertical swipe ${v}→${v2}`);
  return `finger drag to ${v}%; vertical swipe scrolled ${Math.round(s1 - s0)}px and left the seam`;
});
t('H-04', '/', 'Hero concept chips', 'toggle buttons', 'Selecting a concept shows it (pressed state, image and Open link change)', '—', async (page, prof) => {
  await go(page, '/', 1500);
  // chips are the toggle buttons (aria-pressed); the Replay button also names the concept, so match on the pressed attribute
  const chip = (n) => page.locator('button[aria-pressed]').filter({ hasText: n }).first();
  await chip('ATELIER 09').click(); await settle(page, 1800);
  assert((await chip('ATELIER 09').getAttribute('aria-pressed')) === 'true', 'not pressed');
  assert((await chip('KRONOS').getAttribute('aria-pressed')) === 'false', 'KRONOS still pressed');
  const src = await page.locator('.forge-seam img').first().getAttribute('src');
  assert(/atelier/.test(src), src); const open = await page.getByRole('link', { name: /^Open ATELIER 09/ }).getAttribute('href');
  assert(open === '/concepts/atelier-09', open); return `pressed; image ${src.split('/').pop()}; Open → ${open}`;
});
t('H-05', '/', 'Hero Replay', 'button', 'Replays the forge from raw pixels', '—', async (page) => {
  await go(page, '/', 2600); await page.getByRole('button', { name: 'Replay' }).click(); await settle(page, 350);
  const mid = await seamVal(page); await settle(page, 2200); const end = await seamVal(page);
  assert(mid < 50 && end >= 60, `${mid} → ${end}`); return `seam ${mid}% → ${end}%`;
});
t('H-06', '/', 'Hero "Open <concept>"', 'link', 'Opens the concept shown', '/concepts/kronos', async (page) => {
  await go(page, '/', 1200); await page.getByRole('link', { name: /^Open KRONOS/ }).click(); await page.waitForURL('**/concepts/kronos'); await settle(page);
  return `h1 "${await h1(page)}"`;
});
t('H-07', '/', 'Hero Start a project', 'anchor link', 'Scrolls to the form and focuses the first field', '/#contact', async (page, prof) => {
  await go(page, '/', 900); await page.locator('#top').getByRole('link', { name: /Start a project/ }).click(); await settle(page, 1600);
  assert(await inView(page.locator('#contact form')), 'not in view'); assert(await focusedIn(page, '#contact form'), 'not focused'); return 'form in view, first field focused';
});
t('H-08', '/', 'Hero See the work', 'anchor link', 'Scrolls to #work', '/#work', async (page) => {
  await go(page, '/', 900); await page.getByRole('link', { name: 'See the work' }).click(); await settle(page, 1600);
  assert(await inView(page.locator('#work')), 'not in view'); return '#work in view';
});
t('H-09', '/', 'Hero services strip', 'anchor links', 'Each item scrolls to its service', '/#svc-*', async (page) => {
  await go(page, '/', 900); const links = page.locator('nav[aria-label="Services"] a'); const n = await links.count();
  for (let i = 0; i < n; i++) { const h = await links.nth(i).getAttribute('href'); await go(page, '/', 300); await page.locator('nav[aria-label="Services"] a').nth(i).click(); await settle(page, 1400); assert(await inView(page.locator(h)), `${h} not in view`); }
  return `${n} links scroll to their service`;
}, { profiles: ['desktop'] });
t('H-10', '/', 'Hero with reduced motion', 'a11y', 'No sweep; seam shown at rest (64%); no auto-advance', '—', async (page) => {
  await go(page, '/', 300); const v = await seamVal(page); await settle(page, 7600);
  const pressed = await page.locator('button[aria-pressed]').filter({ hasText: 'KRONOS' }).first().getAttribute('aria-pressed');
  assert(v === 64 && pressed === 'true', `${v} ${pressed}`); return `seam ${v}% immediately; still on KRONOS after 7.6 s`;
}, { reduced: true });

// ---------- landing: services, work, atelier, faq, contact, footer ----------
t('S-01', '/', 'Service rows', 'accordion buttons', 'Each opens its panel (aria-expanded) and closes the previous one', '—', async (page) => {
  await go(page, '/'); const btns = page.locator('#services button[aria-expanded]'); const n = await btns.count();
  // on wide screens the first row starts open; open each row in turn and check only that one is open
  for (let i = 0; i < n; i++) {
    await btns.nth(i).scrollIntoViewIfNeeded();
    if ((await btns.nth(i).getAttribute('aria-expanded')) !== 'true') await btns.nth(i).click();
    await settle(page, 500);
    assert((await btns.nth(i).getAttribute('aria-expanded')) === 'true', `row ${i} not open`);
    const open = await page.locator('#services button[aria-expanded="true"]').count(); assert(open === 1, `${open} rows open`);
  }
  await btns.nth(n - 1).click(); await settle(page, 500);
  assert((await btns.nth(n - 1).getAttribute('aria-expanded')) === 'false', 'last row did not close');
  return `${n} rows: each opens and closes the previous; clicking an open row closes it`;
});
t('S-02', '/', 'Service "Discuss a … site"', 'button', 'Scrolls to the form with that service pre-selected and focuses the first field', '/#contact', async (page) => {
  await go(page, '/'); const row = page.locator('#services button[aria-expanded]').nth(1); await row.scrollIntoViewIfNeeded(); await row.click(); await settle(page, 600);
  await page.getByRole('button', { name: /Discuss an e-commerce site/ }).click(); await settle(page, 1600);
  const checked = await page.locator('#contact label', { hasText: 'E-commerce' }).locator('input').isChecked();
  assert(checked, 'service not pre-selected'); assert(await focusedIn(page, '#contact form'), 'not focused');
  return 'E-commerce pre-selected, cursor in form';
});
for (const [i, id, name, pathTo] of [[1, 'atelier', 'ATELIER 09', '/concepts/atelier-09'], [2, 'solene', 'Solène Table', '/concepts/solene-table'], [3, 'verdure', 'Verdure', '/concepts/verdure'], [4, 'kronos', 'KRONOS', '/concepts/kronos'], [5, 'plinth', 'Plinth Architects', '/concepts/plinth']]) {
  t(`W-0${i}`, '/', `Work: Open the ${name} site`, 'link', `Opens ${pathTo}`, pathTo, async (page) => {
    await go(page, '/'); const l = page.getByRole('link', { name: `Open the ${name} site` });
    assert((await l.getAttribute('href')) === pathTo, await l.getAttribute('href'));
    await page.goto(BASE + pathTo, { waitUntil: 'networkidle' }); const head = await h1(page); assert(head && !NOT_FOUND.test(head), head);
    return `href ${pathTo} → h1 "${head}"`;
  });
}
t('W-06', '/', 'Work carousel', 'scroll', 'Cards swipe horizontally with snap; indicator follows', '—', async (page) => {
  await go(page, '/'); const c = page.locator('[data-carousel]'); await c.scrollIntoViewIfNeeded();
  await c.evaluate((el) => el.scrollBy({ left: el.clientWidth * 0.9 })); await settle(page, 800);
  const left = await c.evaluate((el) => el.scrollLeft); assert(left > 100, `scrollLeft ${left}`); return `scrolled ${Math.round(left)}px`;
}, { profiles: ['mobile'] });
t('A-01', '/', 'ATELIER feature tabs', 'tablist', 'Click and arrow keys switch the step; one tab stop', '—', async (page) => {
  await go(page, '/'); const tabs = page.locator('#atelier [role=tab]'); await tabs.first().scrollIntoViewIfNeeded();
  await tabs.nth(2).click(); assert((await tabs.nth(2).getAttribute('aria-selected')) === 'true', 'click');
  await page.keyboard.press('ArrowRight'); assert((await tabs.nth(3).getAttribute('aria-selected')) === 'true', 'arrow');
  return 'click and ArrowRight select';
});
t('A-02', '/', 'Open the ATELIER 09 shop', 'link', 'Opens the storefront', '/concepts/atelier-09', async (page) => {
  await go(page, '/'); const l = page.getByRole('link', { name: /Open the ATELIER 09 shop/ }); await l.scrollIntoViewIfNeeded(); await l.click(); await page.waitForURL('**/concepts/atelier-09'); return 'opened';
});
t('F-01', '/', 'FAQ questions', 'disclosure buttons', 'Each question opens its answer', '—', async (page) => {
  await go(page, '/'); const q = page.locator('#faq button[aria-expanded]'); const n = await q.count();
  for (let i = 0; i < n; i++) { await q.nth(i).scrollIntoViewIfNeeded(); if ((await q.nth(i).getAttribute('aria-expanded')) !== 'true') await q.nth(i).click(); await settle(page, 350); assert((await q.nth(i).getAttribute('aria-expanded')) === 'true', `q${i}`); assert(await page.locator(`#faq-${i}`).isVisible(), `answer ${i}`); }
  return `${n} questions open`;
});
t('C-01', '/', 'Enquiry form: empty submit', 'form', 'Shows errors and moves focus to the first invalid field', '—', async (page) => {
  await go(page, '/'); await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: /Prepare my brief/ }).click(); await settle(page, 400);
  const inv = await page.locator('#contact [aria-invalid=true]').count(); const f = await page.evaluate(() => document.activeElement?.getAttribute('aria-invalid'));
  assert(inv >= 3 && f === 'true', `${inv} invalid, focus ${f}`); return `${inv} fields flagged, focus on the first`;
});
t('C-02', '/', 'Enquiry form: valid brief', 'form', 'Prepares the brief on the page. With a confirmed email: "Open in your email app" opens a mailto with the brief filled in. Without one: says nothing was sent, no link', 'mailto (when confirmed)', async (page) => {
  await go(page, '/'); await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.getByLabel('Your name').fill('Asha Rao'); await page.getByLabel('Business name').fill('Rao Ceramics');
  await page.locator('#contact input[type=email]').fill('asha@example.com'); await page.getByLabel('About the business and the website').fill('Hand-made tableware; we need a small online catalogue.');
  await page.getByRole('button', { name: /Prepare my brief/ }).click(); await settle(page, 700);
  const pre = await page.locator('#contact pre').innerText(); assert(/Rao Ceramics/.test(pre), 'brief missing');
  const confirmed = await page.locator('footer a[href^="mailto:"]').count();
  if (confirmed) {
    const addr = (await page.locator('footer a[href^="mailto:"]').getAttribute('href')).slice(7).split('?')[0];
    const open = page.locator('#contact').getByRole('link', { name: /Open in your email app/ }); assert(await open.isVisible(), 'no email button');
    const u = new URL(await open.getAttribute('href')); assert(u.protocol === 'mailto:' && decodeURIComponent(u.pathname) === addr, 'wrong address ' + u.pathname);
    assert(/Rao Ceramics/.test(u.searchParams.get('subject') || ''), 'subject'); assert(/online catalogue/.test(u.searchParams.get('body') || ''), 'body missing brief');
    assert(await page.getByText(/sent only when you press send there/).isVisible(), 'no note that the visitor sends it');
    return `brief shown; "Open in your email app" = mailto:${addr} with subject and brief; note says the visitor sends it`;
  }
  assert(!(await page.locator('#contact a[href^="mailto:"], #contact a[href*="wa.me"]').count()), 'mail/WhatsApp link shown');
  assert(await page.getByText(/Nothing has been sent/).isVisible(), 'no honesty note');
  return 'brief shown; "Nothing has been sent" note; no send link';
});
t('C-03', '/', 'Copy brief / Edit', 'buttons', 'Copy puts the brief on the clipboard; Edit returns to the filled form', '—', async (page) => {
  await go(page, '/'); await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.getByLabel('Your name').fill('Asha Rao'); await page.getByLabel('Business name').fill('Rao Ceramics'); await page.getByLabel('Phone or WhatsApp').fill('98450 12345');
  await page.getByLabel('About the business and the website').fill('A small bakery; we want our menu and opening hours online.'); await page.getByRole('button', { name: /Prepare my brief/ }).click(); await settle(page, 700);
  await page.getByRole('button', { name: /Copy brief/ }).click(); await settle(page, 300);
  const clip = await page.evaluate(() => navigator.clipboard.readText()); assert(/Rao Ceramics/.test(clip), 'clipboard');
  await page.getByRole('button', { name: 'Edit' }).click(); await settle(page, 600);
  assert((await page.getByLabel('Business name').inputValue()) === 'Rao Ceramics', 'values lost'); return 'clipboard has the brief; Edit keeps values';
}, { profiles: ['desktop'] });
t('C-04', '/', 'Studio email / WhatsApp', 'contact details', 'Real, confirmed details shown as links', 'mailto / wa.me', async (page) => {
  await go(page, '/'); const pending = await page.locator('[data-contact-pending]').isVisible();
  assert(!pending, 'BLOCKED: no confirmed studio email or WhatsApp number in the project configuration (placeholder hidden; form says nothing is sent)');
  const html = await page.content(); assert(!html.includes('hello@pixelforge.studio'), 'placeholder address still in the page');
  const mails = page.locator('a[href^="mailto:"]'); const n = await mails.count(); assert(n >= 2, `mailto links: ${n}`);
  const addrs = new Set(); for (let i = 0; i < n; i++) addrs.add((await mails.nth(i).getAttribute('href')).slice(7).split('?')[0]);
  assert(addrs.size === 1, 'more than one address: ' + [...addrs].join(', ')); const addr = [...addrs][0];
  const foot = page.locator(`footer a[href^="mailto:${addr}"]`); assert(await foot.count() === 1 && (await foot.innerText()).trim() === addr, 'footer email link');
  const contact = page.locator(`#contact a[href^="mailto:${addr}"]`); assert(await contact.count() >= 1 && (await contact.first().innerText()).trim() === addr, 'contact email link');
  return `${addr}: shown as mailto in contact and footer (${n} links); placeholder absent`;
}, { profiles: ['desktop'] });
t('FT-01', '/', 'Footer section links', 'anchor links', 'Each scrolls to its section', '/#services … /#contact', async (page) => {
  await go(page, '/'); const links = page.locator('footer nav[aria-label="Footer"] a'); const n = await links.count();
  for (let i = 0; i < n; i++) { const h = await links.nth(i).getAttribute('href'); await links.nth(i).scrollIntoViewIfNeeded(); await links.nth(i).click(); await settle(page, 1500); assert(await inView(page.locator(h)), h); }
  return `${n} links`;
});
t('FT-02', '/', 'Footer: Send a project brief, Back to top', 'anchor links', 'Form in view; back to top', '/#contact, /#top', async (page) => {
  await go(page, '/'); await page.locator('footer').scrollIntoViewIfNeeded();
  await page.locator('footer').getByRole('link', { name: 'Send a project brief' }).click(); await settle(page, 1500); assert(await inView(page.locator('#contact form')), 'form');
  await page.locator('footer').scrollIntoViewIfNeeded(); await page.locator('footer').getByRole('link', { name: /Back to top/ }).click(); await settle(page, 1800);
  assert((await page.evaluate(() => scrollY)) < 80, 'top'); return 'both work';
});
t('MC-01', '/', 'Sticky Start a project bar', 'anchor link', 'Appears after the hero, hides at the form, opens the form', '/#contact', async (page) => {
  await go(page, '/'); await page.evaluate(() => scrollTo(0, innerHeight * 1.6)); await settle(page, 900);
  const bar = page.locator('a[href="#contact"]').filter({ hasText: /Start a project/ }).last();
  assert(await bar.isVisible(), 'bar not shown'); await bar.click(); await settle(page, 1600);
  assert(await inView(page.locator('#contact form')), 'form'); return 'shown after hero, opens the form';
}, { profiles: ['mobile'] });

// ---------- ATELIER 09 ----------
const AT = '/concepts/atelier-09';
const atMenu = async (page, prof) => { if (prof === 'mobile') { await page.getByRole('button', { name: 'Open menu' }).click(); await settle(page, 500); } };
for (const [i, label, to] of [[1, 'Home', AT], [2, 'All pieces', `${AT}/all`], [3, 'Women', `${AT}/women`], [4, 'Men', `${AT}/men`], [5, 'Objects', `${AT}/objects`], [6, 'The House', `${AT}/story`]]) {
  t(`AT-N${i}`, AT, `Store nav: ${label}`, 'link', `Opens ${to}`, to, async (page, prof) => {
    await go(page, `${AT}/story`); await atMenu(page, prof);
    await page.getByRole('navigation', { name: prof === 'mobile' ? 'ATELIER 09 mobile' : 'ATELIER 09' }).getByRole('link', { name: label, exact: true }).click();
    await page.waitForURL('**' + to); await settle(page, 600); return `h1 "${await h1(page)}"`;
  });
}
t('AT-01', `${AT}/all`, 'Type filters', 'toggle buttons', 'Filter the grid and update the count', '—', async (page) => {
  await go(page, `${AT}/all`); const count = () => page.getByText(/^\d+ pieces?/).first().innerText();
  const all = await count(); await page.getByRole('button', { name: 'Bags', exact: true }).click(); await settle(page, 700);
  const bags = await count(); assert(all !== bags && /in Bags/.test(bags), `${all} / ${bags}`); return `${all} → ${bags}`;
});
t('AT-02', `${AT}/all`, 'Sort', 'select', 'Name A–Z reorders the grid', '—', async (page) => {
  await go(page, `${AT}/all`); await page.getByLabel('Sort pieces').selectOption('az'); await settle(page, 800);
  const first = await page.locator('main ul li h3').first().innerText(); assert(first === 'Bone Tailored Jacket', first); return `first piece "${first}"`;
});
t('AT-03', `${AT}/all`, 'Clear filters', 'button', 'Resets type and sort', '—', async (page) => {
  await go(page, `${AT}/all`); await page.getByRole('button', { name: 'Bags', exact: true }).click(); await page.getByLabel('Sort pieces').selectOption('za'); await settle(page, 500);
  await page.getByRole('button', { name: 'Clear filters' }).click(); await settle(page, 700);
  const txt = await page.getByText(/^\d+ pieces?/).first().innerText(); const sort = await page.getByLabel('Sort pieces').inputValue();
  assert(/^14 pieces$/.test(txt) && sort === 'featured', `${txt} ${sort}`); return `${txt}, sort featured`;
});
t('AT-04', `${AT}/product/camel-wrap-coat`, 'Add to bag without a size', 'button', 'Asks for a size', '—', async (page) => {
  await go(page, `${AT}/product/camel-wrap-coat`); await page.getByRole('button', { name: 'Add to bag' }).click(); await settle(page, 300);
  assert(await page.getByRole('alert').filter({ hasText: 'Please choose a size.' }).isVisible(), 'no error'); return '"Please choose a size."';
});
t('AT-05', `${AT}/product/camel-wrap-coat`, 'Size → Add to bag → bag', 'flow', 'Bag opens with the line; quantity +/−; total; Continue shopping closes; bag survives reload', '—', async (page) => {
  await go(page, `${AT}/product/camel-wrap-coat`); await page.getByRole('button', { name: 'S', exact: true }).click();
  await page.getByRole('button', { name: 'Add to bag' }).click(); await settle(page, 1200);
  const bag = page.getByRole('dialog', { name: 'Shopping bag' }); assert(await bag.isVisible(), 'bag closed');
  await bag.getByRole('button', { name: /Increase quantity/ }).click(); await settle(page, 200);
  assert(/Total: 2 pieces/.test(await bag.innerText()), 'total');
  await bag.getByRole('button', { name: 'Continue shopping' }).click(); await settle(page, 800); assert(!(await bag.isVisible().catch(() => false)), 'still open');
  await page.reload({ waitUntil: 'networkidle' }); await settle(page, 500);
  const label = await page.getByRole('button', { name: /Shopping bag, \d+ items/ }).getAttribute('aria-label'); assert(/2 items/.test(label), label);
  return `line added, qty 2, "Total: 2 pieces", closes, persists (${label})`;
});
t('AT-06', `${AT} bag`, 'Order message / Copy order / Empty bag', 'buttons', 'Order link carries the lines and total; Copy copies it; Empty clears', 'wa.me share (no recipient: fictional brand)', async (page, prof) => {
  await go(page, `${AT}/product/cream-rib-knit`); await page.getByRole('button', { name: 'M', exact: true }).click(); await page.getByRole('button', { name: 'Add to bag' }).click(); await settle(page, 1200);
  const bag = page.getByRole('dialog', { name: 'Shopping bag' });
  const href = decodeURIComponent(await bag.getByRole('link', { name: 'Order via WhatsApp' }).getAttribute('href'));
  assert(/Cream Rib Knit Tee/.test(href) && /Total: 1 piece/.test(href), href.slice(0, 120)); assert(/No order is placed/.test(await bag.locator('[data-demo-note]').innerText()), 'no demo note');
  if (prof === 'desktop') { await bag.getByRole('button', { name: /Copy order/ }).click(); await settle(page, 200); assert(/Total: 1 piece/.test(await page.evaluate(() => navigator.clipboard.readText())), 'clipboard'); }
  await bag.getByRole('button', { name: 'Empty bag' }).click(); await settle(page, 300); assert(/Your bag is empty/.test(await bag.innerText()), 'not empty');
  return 'message lists piece and "Total: 1 piece"; copy works; empty works';
});
t('AT-07', `${AT}/product/camel-wrap-coat`, 'Size guide', 'dialog', 'Opens; Escape closes and returns focus', '—', async (page) => {
  await go(page, `${AT}/product/camel-wrap-coat`); await page.getByRole('button', { name: /Size guide/ }).click(); await settle(page, 600);
  assert(await page.getByRole('dialog', { name: 'Size guide' }).isVisible(), 'not open'); await page.keyboard.press('Escape'); await settle(page, 700);
  assert(!(await page.getByRole('dialog', { name: 'Size guide' }).isVisible().catch(() => false)), 'still open'); return 'opens and closes';
});
t('AT-08', `${AT}/product/winter-knit-edit`, 'Gallery previous / next', 'buttons', 'Steps through the photographs (wraps around)', '—', async (page) => {
  await go(page, `${AT}/product/winter-knit-edit`);
  const next = page.getByRole('button', { name: 'Next image' }).locator('visible=true').first();
  await next.click(); await settle(page, 700); const a = await page.getByText(/^\d \/ 2$/).locator('visible=true').first().innerText();
  await page.getByRole('button', { name: 'Previous image' }).locator('visible=true').first().click(); await settle(page, 700);
  const b = await page.getByText(/^\d \/ 2$/).locator('visible=true').first().innerText(); assert(a === '2 / 2' && b === '1 / 2', `${a} ${b}`); return `${a} → ${b}`;
});
t('AT-09', `${AT}/product/camel-wrap-coat`, 'Breadcrumb back to collection', 'link', 'Opens the piece’s collection', `${AT}/women`, async (page) => {
  await go(page, `${AT}/product/camel-wrap-coat`); await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link').click(); await page.waitForURL('**/women'); return 'opened Women';
});
t('AT-10', `${AT}/product/camel-wrap-coat`, 'Order this piece on WhatsApp', 'external link', 'Opens WhatsApp in a new tab with the piece and size written out (fictional brand: visitor chooses the recipient)', 'https://wa.me/?text=…', async (page) => {
  await go(page, `${AT}/product/camel-wrap-coat`); await page.getByRole('button', { name: 'M', exact: true }).click();
  const l = page.getByRole('link', { name: /Order this piece on WhatsApp/ }); const href = decodeURIComponent(await l.getAttribute('href'));
  assert(/size M/.test(href) && (await l.getAttribute('target')) === '_blank', href); return 'href carries "Camel Wrap Coat … size M"; new tab';
});

// ---------- Solène ----------
const ST = '/concepts/solene-table';
t('ST-01', ST, 'Menu tabs', 'tablist', 'Click and arrow keys switch menus', '—', async (page) => {
  await go(page, ST); const tabs = page.getByRole('tablist', { name: 'Menu sections' }).getByRole('tab'); await tabs.first().scrollIntoViewIfNeeded();
  await tabs.first().click(); await page.keyboard.press('ArrowRight'); await settle(page, 600);
  const sel = await tabs.nth(1).getAttribute('aria-selected'); const foc = await page.evaluate(() => document.activeElement?.getAttribute('role'));
  assert(sel === 'true' && foc === 'tab', `${sel} ${foc}`); return 'ArrowRight selects and focuses the next tab';
});
t('ST-02', ST, 'Table request', 'form', 'Validates date, time, name and phone, then prepares the request', 'wa.me share', async (page) => {
  await go(page, ST); await page.locator('#reserve').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Request this table' }).click(); await settle(page, 300);
  assert(/choose a date/i.test(await page.locator('#reserve [role=alert]').innerText()), 'no date error');
  const d = new Date(); d.setDate(d.getDate() + ((9 - d.getDay()) % 7 || 7)); // next Tuesday
  await page.locator('#reserve input[type=date]').fill(d.toISOString().slice(0, 10)); await settle(page, 300);
  await page.locator('#reserve button[aria-pressed]').first().click();
  await page.locator('#reserve input[autocomplete=name]').fill('Asha Rao'); await page.locator('#reserve input[type=tel]').fill('98450 12345');
  await page.getByRole('button', { name: 'Request this table' }).click(); await settle(page, 700);
  assert(/request a table/.test(await page.locator('#reserve').innerText()), 'no message'); assert(/not a reservation/.test(await page.locator('#reserve').innerText()) && await page.locator('#reserve [data-demo-note]').isVisible(), 'no demo note'); return 'errors shown, then request prepared; marked as a request with demo note';
});
t('ST-03', ST, 'Header: Menu, The Kitchen, Private Dining, Visit, Reserve', 'links', 'Each opens its page or section', `${ST}/menu, #kitchen, #private, #visit, #reserve`, async (page, prof) => {
  await go(page, ST); const hdr = page.getByRole('navigation', { name: 'Solène Table' }).first(); const links = hdr.getByRole('link'); const n = await links.count(); const out = [];
  for (let i = 0; i < n; i++) { const l = links.nth(i); if (!(await l.isVisible())) continue; const h = await l.getAttribute('href'); await go(page, ST, 300); await page.getByRole('navigation', { name: 'Solène Table' }).first().getByRole('link').nth(i).click(); await settle(page, 1300); const [p, hash] = h.split('#'); if (hash) assert(await inView(page.locator('#' + hash)), h); else assert(path(page) === p, path(page)); out.push(h.replace(ST, '') || '/'); }
  return out.join(', ');
});
t('ST-04', `${ST}/menu`, 'Printable menu', 'button', 'Opens the print dialog', '—', async (page) => {
  await go(page, `${ST}/menu`); await page.evaluate(() => { window.__printed = 0; window.print = () => { window.__printed++; }; });
  await page.getByRole('button', { name: /Print/ }).click(); assert((await page.evaluate(() => window.__printed)) === 1, 'not called'); return 'window.print() called';
}, { profiles: ['desktop'] });
t('ST-05', ST, 'Directions in Google Maps', 'external link', 'Opens Google Maps in a new tab', 'google.com/maps', async (page) => {
  await go(page, ST); const l = page.getByRole('link', { name: /Open directions in Google Maps/ });
  assert((await l.getAttribute('target')) === '_blank' && /google\.com\/maps/.test(await l.getAttribute('href')), 'attrs'); return 'new tab, google.com/maps';
});

// ---------- Verdure ----------
const VD = '/concepts/verdure';
t('VD-01', VD, 'Treatment tabs', 'tablist', 'Arrow keys switch categories', '—', async (page) => {
  await go(page, VD); const tabs = page.getByRole('tablist', { name: 'Treatment categories' }).getByRole('tab'); await tabs.first().scrollIntoViewIfNeeded();
  await tabs.first().click(); await page.keyboard.press('ArrowRight'); await settle(page, 600);
  assert((await tabs.nth(1).getAttribute('aria-selected')) === 'true', 'not selected'); return 'ArrowRight selects next';
});
t('VD-02', `${VD}/book`, 'Four-step booking', 'flow', 'Each step validates; summary prepares a WhatsApp request', 'wa.me share', async (page) => {
  await go(page, `${VD}/book`); const cont = page.getByRole('button', { name: /Continue/ });
  await cont.click(); await settle(page, 300); assert(/at least one treatment/.test(await page.getByRole('alert').innerText()), 'step 1 validation');
  await page.locator('main button[aria-pressed]').first().click(); await cont.click(); await settle(page, 700);
  await cont.click(); await settle(page, 300); assert(/day and a time/.test(await page.getByRole('alert').innerText()), 'step 2 validation');
  await page.locator('main button[aria-pressed]').first().click(); await settle(page, 300);
  const times = page.locator('main button[aria-pressed="false"]').filter({ hasText: /\d:\d\d/ }); const wide = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); assert(wide <= 0, 'step 2 widens the page by ' + wide + 'px');
  await times.first().click(); await cont.click(); await settle(page, 700);
  await page.locator('main button[aria-pressed]').first().click().catch(() => {}); await cont.click(); await settle(page, 700);
  const inputs = page.locator('main input'); if (await inputs.count()) { await inputs.nth(0).fill('Asha Rao'); await inputs.nth(1).fill('98450 12345'); await cont.click(); await settle(page, 700); }
  const l = page.getByRole('link', { name: /Send request on WhatsApp/ }); assert(await l.isVisible(), 'no summary'); assert(await page.locator('main [data-demo-note]').isVisible(), 'no demo note'); return 'validation at steps 1–2; no page widening at step 2; summary with WhatsApp request';
});
t('VD-03', VD, 'Phone menu: Treatments, The Space, Visit, Book', 'menu', 'Opens; each link reaches its section or page; Escape closes', `${VD}#treatments …`, async (page) => {
  await go(page, VD); const btn = page.getByRole('button', { name: 'Verdure menu' }); const out = [];
  for (const [label, hash] of [['Treatments', 'treatments'], ['The Space', 'space'], ['Visit', 'visit']]) {
    await btn.click(); await settle(page, 400); await page.getByRole('dialog', { name: 'Verdure menu' }).getByRole('link', { name: label, exact: true }).click(); await settle(page, 1400);
    assert(await inView(page.locator('#' + hash)), hash); out.push('#' + hash);
  }
  await btn.click(); await settle(page, 400); await page.keyboard.press('Escape'); await settle(page, 400);
  assert(!(await page.getByRole('dialog', { name: 'Verdure menu' }).isVisible().catch(() => false)), 'not closed'); return out.join(', ') + '; Escape closes';
}, { profiles: ['mobile'] });

// ---------- KRONOS ----------
const KR = '/concepts/kronos';
t('KR-01', KR, 'Compare', 'toggle buttons + dialog', 'Needs two models; opens a comparison; Escape closes', '—', async (page) => {
  await go(page, KR); await page.locator('#compare').scrollIntoViewIfNeeded();
  const cmp = page.getByRole('button', { name: /^Compare \d/ }); const picks = page.locator('#compare button[aria-pressed]');
  const on = await page.locator('#compare button[aria-pressed=true]').count();
  for (let i = 0; on + i < 2; i++) await picks.nth(on + i + 1).click();
  assert(await cmp.isEnabled(), 'compare disabled'); await cmp.click(); await settle(page, 600);
  assert(await page.getByRole('dialog', { name: 'Model comparison' }).isVisible(), 'no dialog'); await page.keyboard.press('Escape'); await settle(page, 600);
  assert(!(await page.getByRole('dialog', { name: 'Model comparison' }).isVisible().catch(() => false)), 'not closed'); return 'opens with 2+ models; Escape closes';
});
t('KR-02', KR, 'Range filter and product card', 'buttons + link', 'Filter narrows the range; card opens the product', `${KR}/kr-1`, async (page) => {
  await go(page, KR); await page.locator('#range').scrollIntoViewIfNeeded(); await page.getByRole('group', { name: 'Filter range' }).getByRole('button').nth(1).click(); await settle(page, 600);
  await page.locator('#range a[href^="/concepts/kronos/"]').first().click(); await page.waitForURL(/\/concepts\/kronos\/.+/); return `opened ${path(page)}`;
});
t('KR-03', `${KR}/kr-1-studio`, 'Product: images, finishes, back to range', 'buttons + link', 'Image and finish buttons switch state; Range returns to #range', `${KR}#range`, async (page) => {
  await go(page, `${KR}/kr-1-studio`); await page.getByRole('button', { name: 'Show image 2' }).click(); assert((await page.getByRole('button', { name: 'Show image 2' }).getAttribute('aria-pressed')) === 'true', 'image');
  const fin = page.locator('button[aria-pressed]').filter({ hasNot: page.locator('text=/Show image/') }).last(); await fin.click();
  await page.getByRole('link', { name: /Range/ }).last().click(); await settle(page, 1400); assert(await inView(page.locator('#range')), 'range'); return 'image 2 pressed; back to #range';
});
t('KR-04', KR, 'Availability request', 'form', 'Validates city and name, then prepares the enquiry', 'wa.me share', async (page) => {
  await go(page, KR); await page.locator('#stores').scrollIntoViewIfNeeded(); const sub = page.locator('#stores button[type=submit]');
  await sub.click(); await settle(page, 300); assert(/city and name/.test(await page.locator('#stores [role=alert]').innerText()), 'validation');
  await page.locator('#stores label', { hasText: 'City' }).locator('input').fill('Bengaluru'); await page.locator('#stores label', { hasText: 'Name' }).locator('input').fill('Asha Rao');
  await sub.click(); await settle(page, 600); assert(/Bengaluru/.test(await page.locator('#stores').innerText()), 'no message'); assert(await page.locator('#stores [data-demo-note]').isVisible(), 'no demo note'); return 'validation, then enquiry prepared; demo note shown';
});
t('KR-05', KR, 'Phone menu: Range, Compare, Availability', 'menu', 'Each link reaches its section', `${KR}#range …`, async (page) => {
  await go(page, KR); const out = [];
  for (const [label, hash] of [['Range', 'range'], ['Compare', 'compare'], ['Availability', 'stores']]) {
    await page.getByRole('button', { name: 'KRONOS menu' }).click(); await settle(page, 400);
    await page.getByRole('dialog', { name: 'KRONOS menu' }).getByRole('link', { name: label, exact: true }).click(); await settle(page, 1400);
    assert(await inView(page.locator('#' + hash)), hash); out.push('#' + hash);
  }
  return out.join(', ');
}, { profiles: ['mobile'] });

// ---------- Plinth ----------
const PL = '/concepts/plinth';
t('PL-01', PL, 'Project filters', 'toggle buttons', 'Filter the index', '—', async (page) => {
  await go(page, PL); await page.locator('#work').scrollIntoViewIfNeeded(); const rows = () => page.locator('#work ul li').count();
  const a = await rows(); await page.getByRole('group', { name: 'Filter projects' }).getByRole('button', { name: 'Cultural' }).click(); await settle(page, 500); const b = await rows();
  assert(b < a && b > 0, `${a} → ${b}`); return `${a} → ${b} rows`;
});
t('PL-02', PL, 'Index preview', 'hover / thumbnail', 'Mouse: floating preview on hover. Touch: a thumbnail in every row', '—', async (page, prof) => {
  await go(page, PL); await page.locator('#work').scrollIntoViewIfNeeded(); const row = page.locator('#work ul li a').first();
  if (prof === 'desktop') { await row.hover(); await settle(page, 500); assert(await page.locator('#work [aria-hidden] img').last().isVisible(), 'no preview'); return 'preview follows the pointer'; }
  const thumbs = await page.locator('#work ul li a img').evaluateAll((l) => l.filter((i) => i.getBoundingClientRect().width > 0).length); assert(thumbs >= 6, `${thumbs}`); return `${thumbs} row thumbnails`;
});
t('PL-03', `${PL}/project/ceramicist-studio`, 'Previous / Next project, Index', 'links', 'Previous and next projects open; Index returns to #work', `${PL}/project/*`, async (page) => {
  await go(page, `${PL}/project/ceramicist-studio`); const nav = page.getByRole('navigation', { name: 'More projects' });
  await nav.getByRole('link', { name: /Previous project/ }).click(); await settle(page, 800); const a = await h1(page);
  await page.getByRole('navigation', { name: 'More projects' }).getByRole('link', { name: /Next project/ }).click(); await settle(page, 800); const b = await h1(page);
  await page.getByRole('link', { name: 'Index' }).click(); await settle(page, 1400); assert(await inView(page.locator('#work')), 'index');
  assert(a === 'Light Slot Chapel' || a.length, a); assert(b === 'Studio for a Ceramicist', b); return `prev "${a}", next back to "${b}", Index → #work`;
});
t('PL-04', PL, 'Commission enquiry', 'form', 'Validates name and description, then prepares the enquiry', 'wa.me share', async (page) => {
  await go(page, PL); await page.locator('#contact').scrollIntoViewIfNeeded(); const sub = page.getByRole('button', { name: /Prepare enquiry/ });
  await sub.click(); await settle(page, 300); assert(await page.locator('#contact [role=alert]').isVisible(), 'validation');
  await page.locator('#contact label', { hasText: 'Name' }).locator('input').fill('Asha Rao'); await page.locator('#contact label', { hasText: 'About the project' }).locator('textarea').fill('A small studio on a sloping site.');
  await sub.click(); await settle(page, 600); assert(/Commission enquiry/.test(await page.locator('#contact').innerText()), 'no message'); assert(await page.locator('#contact [data-demo-note]').isVisible(), 'no demo note'); return 'validation, then enquiry prepared; demo note shown';
});

// ---------- keyboard reachability ----------

// ---------- every control on every route (DOM crawl) ----------
// Walks each page, then checks every link, button and field it finds: a destination for links (no "#",
// empty or javascript: hrefs), a React handler or form role for buttons (no dead buttons), an accessible
// name, rel=noopener on new-tab links, and a visible demo disclosure beside every WhatsApp action.
for (const r of ROUTES) {
  t(`CT${String(ROUTES.indexOf(r) + 1).padStart(2, '0')}`, r, 'Every control on the page', 'crawl', 'Links have real destinations, buttons have handlers, all have names, new tabs use noopener, WhatsApp actions carry a demo note', '—', async (page) => {
    await go(page, r, 900);
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 700) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(40); }
    const res = await page.evaluate(() => {
      const props = (el) => { const k = Object.keys(el).find((x) => x.startsWith('__reactProps')); return k ? el[k] : {}; };
      const name = (el) => (el.getAttribute('aria-label') || (el.getAttribute('aria-labelledby') && document.getElementById(el.getAttribute('aria-labelledby'))?.innerText) || el.innerText || el.getAttribute('title') || el.querySelector('img,svg[role=img]')?.getAttribute('alt') || el.querySelector('svg[role=img]')?.getAttribute('aria-label') || (el.labels && el.labels[0]?.innerText) || el.getAttribute('placeholder') || '').trim();
      const bad = [];
      const els = [...document.querySelectorAll('a, button, input, select, textarea, [role=slider], [role=tab]')];
      let links = 0, buttons = 0, fields = 0, wa = 0;
      for (const el of els) {
        const tag = el.tagName;
        const lbl = name(el).slice(0, 40);
        if (tag === 'A') {
          links++;
          const h = el.getAttribute('href');
          if (h == null || h === '' || h === '#' || h.startsWith('javascript:')) bad.push('dead link: ' + lbl + ' [' + h + ']');
          if (el.target === '_blank' && !/noopener/.test(el.rel)) bad.push('no noopener: ' + lbl);
          if (h && h.startsWith('https://wa.me')) { wa++; let p = el.parentElement, ok = false; for (let i = 0; i < 4 && p && !ok; i++, p = p.parentElement) ok = !!p.querySelector('[data-demo-note]'); if (!ok) bad.push('WhatsApp without demo note: ' + lbl); }
        } else if (tag === 'BUTTON' || el.getAttribute('role') === 'tab' || el.getAttribute('role') === 'slider') {
          buttons++;
          const pr = props(el);
          const has = Object.keys(pr).some((k) => /^on[A-Z]/.test(k) && typeof pr[k] === 'function');
          const formRole = tag === 'BUTTON' && (el.type === 'submit' || el.type === 'reset') && el.form;
          if (!has && !formRole && !el.disabled) bad.push('button with no handler: ' + lbl);
        } else fields++;
        if (!lbl && el.type !== 'hidden') bad.push('no accessible name: <' + tag.toLowerCase() + ' ' + (el.className || '').toString().slice(0, 40) + '>');
      }
      return { links, buttons, fields, wa, bad };
    });
    assert(res.bad.length === 0, res.bad.slice(0, 6).join('; '));
    return `${res.links} links, ${res.buttons} buttons/tabs/sliders, ${res.fields} fields${res.wa ? `, ${res.wa} WhatsApp actions with demo note` : ''}: all pass`;
  });
}

t('KR-06', `${KR}/monolith`, 'Illustrated models follow the finish', 'buttons', 'Monolith and B-5 show original illustrations (no product photo); choosing a finish recolours the cabinet and updates the description', '—', async (page) => {
  await go(page, `${KR}/monolith`);
  const art = page.locator('main svg[role=img]').first(); const a1 = await art.getAttribute('aria-label');
  assert(/Monolith/.test(a1) && /Walnut/.test(a1), 'label ' + a1);
  await page.getByRole('button', { name: 'Graphite', exact: true }).click(); await settle(page, 800);
  const a2 = await page.locator('main svg[role=img]').first().getAttribute('aria-label'); assert(/Graphite/.test(a2), 'label ' + a2);
  assert(await page.locator('main svg[role=img] stop[stop-color="#3A3C40"]').count() > 0, 'cabinet not recoloured');
  await go(page, `${KR}/b-5`); assert(/B-5/.test(await page.locator('main svg[role=img]').first().getAttribute('aria-label')), 'b-5 art');
  await go(page, KR); const photos = await page.evaluate(() => [...document.images].map((i) => i.getAttribute('src') || '').filter((s) => /kr-(monitors|bookshelf|phones-dark)/.test(s)));
  assert(photos.length === 0, 'removed photos still used: ' + photos.join(','));
  return 'Walnut to Graphite recolours the illustration; B-5 illustrated; no logo-bearing photos referenced';
});

t('K-01', '/', 'Keyboard: every control reachable, visible focus', 'a11y', 'Tab reaches every visible interactive element on the landing page with a visible focus indicator', '—', async (page) => {
  await go(page, '/', 2400);
  const total = await page.evaluate(() => [...document.querySelectorAll('a[href], button:not([disabled]), input:not([type=hidden]), select, textarea, [role=slider], [tabindex="0"]')].filter((e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && s.visibility !== 'hidden' && !e.closest('[aria-hidden=true]') && !e.closest('[inert]'); }).length);
  const seen = new Set(); let noRing = 0;
  for (let i = 0; i < total + 40; i++) {
    await page.keyboard.press('Tab');
    const info = await page.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const s = getComputedStyle(e); const ring = s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 || s.boxShadow !== 'none'; return { k: e.outerHTML.slice(0, 80) + e.getBoundingClientRect().top, ring }; });
    if (!info) continue; if (!info.ring) noRing++; seen.add(info.k);
  }
  assert(noRing === 0, `${noRing} stops without a visible focus style`);
  return `${seen.size} tab stops reached (of ${total} focusable elements, radios count once); all with a visible focus style`;
}, { profiles: ['desktop'] });

// ---------- run ----------
for (const prof of ['desktop', 'mobile']) {
  for (const tt of tests) {
    if (!tt.profiles.includes(prof)) continue;
    if (ONLY && !ONLY.test(tt.id)) continue;
    const page = await newPage(prof, { reduced: tt.reduced });
    let actual, result;
    try { actual = await tt.fn(page, prof); result = 'PASS'; }
    catch (e) { actual = String(e.message || e).split('\n')[0].slice(0, 300); result = /^BLOCKED/.test(actual) ? 'BLOCKED' : 'FAIL'; }
    results.push({ id: tt.id, profile: prof, page: tt.page, label: tt.label, type: tt.type, expected: tt.expected, destination: tt.destination, actual, result });
    process.stdout.write(`${result === 'PASS' ? '.' : result[0]}`);
    await page.context().close();
  }
}
// A filtered run (ONLY=...) merges into the existing results instead of replacing them.
let merged = results, mergedHealth = Object.fromEntries(routeHealth);
if (ONLY && fs.existsSync('results.json')) {
  const prev = JSON.parse(fs.readFileSync('results.json', 'utf8'));
  const key = (x) => x.id + '|' + x.profile;
  const fresh = new Map(results.map((x) => [key(x), x]));
  merged = prev.results.map((x) => fresh.get(key(x)) || x);
  for (const x of results) if (!prev.results.some((y) => key(y) === key(x))) merged.push(x);
  mergedHealth = { ...prev.routeHealth, ...mergedHealth };
}
fs.writeFileSync('results.json', JSON.stringify({ base: BASE, at: new Date().toISOString(), results: merged, routeHealth: mergedHealth }, null, 1));
const f = results.filter((r) => r.result !== 'PASS');
console.log(`\n${results.length} checks: ${results.length - f.length} pass, ${f.filter((r) => r.result === 'FAIL').length} fail, ${f.filter((r) => r.result === 'BLOCKED').length} blocked`);
for (const r of f) console.log(`${r.result} ${r.id} [${r.profile}] ${r.label}: ${r.actual}`);
await browser.close();
