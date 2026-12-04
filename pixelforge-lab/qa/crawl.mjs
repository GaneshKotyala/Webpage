// Audit crawler: every interactive element, console errors, failed requests and broken images per route.
// usage: node crawl.mjs <baseUrl> <out.json> <routes...>
import { chromium } from 'playwright';
import fs from 'node:fs';
const [base, out, ...routes] = process.argv.slice(2);
const b = await chromium.launch();
const result = [];
for (const vp of [{ name: 'desktop', width: 1440, height: 900 }, { name: 'mobile', width: 390, height: 844, isMobile: true, hasTouch: true }]) {
  const ctx = await b.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: !!vp.isMobile, hasTouch: !!vp.hasTouch });
  for (const r of routes) {
    const p = await ctx.newPage();
    const errs = [], failed = [];
    p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    p.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
    p.on('requestfailed', (q) => failed.push(q.url() + ' ' + (q.failure()?.errorText || '')));
    p.on('response', (s) => s.status() >= 400 && failed.push(s.status() + ' ' + s.url()));
    let status = 0;
    try { const resp = await p.goto(base + r, { waitUntil: 'networkidle', timeout: 30000 }); status = resp?.status() ?? 0; } catch (e) { errs.push('goto: ' + e.message); }
    await p.waitForTimeout(1200);
    const H = await p.evaluate(() => document.body.scrollHeight).catch(() => 0);
    for (let y = 0; y < H; y += 700) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(90); }
    await p.waitForTimeout(600);
    const data = await p.evaluate(() => {
      const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
      const lab = (el) => (el.getAttribute('aria-label') || el.innerText || el.getAttribute('title') || el.getAttribute('placeholder') || el.getAttribute('name') || el.querySelector('img')?.alt || '').replace(/\s+/g, ' ').trim().slice(0, 80);
      const els = [...document.querySelectorAll('a, button, input, select, textarea, summary, [role=button], [role=tab], [role=slider], [tabindex]:not([tabindex="-1"])')];
      const items = els.map((el) => ({
        tag: el.tagName.toLowerCase(), type: el.getAttribute('type') || '', role: el.getAttribute('role') || '',
        label: lab(el), href: el.getAttribute('href') || '', target: el.getAttribute('target') || '',
        expanded: el.getAttribute('aria-expanded'), controls: el.getAttribute('aria-controls') || '',
        visible: vis(el), hasHandler: el.tagName === 'BUTTON' ? true : undefined,
        w: Math.round(el.getBoundingClientRect().width), h: Math.round(el.getBoundingClientRect().height),
      }));
      const brokenImgs = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && (i.currentSrc || i.src)).map((i) => i.currentSrc || i.src);
      const imgs = [...document.images].filter(vis).map((i) => ({ src: (i.currentSrc || i.src).split('/').pop(), natural: i.naturalWidth + 'x' + i.naturalHeight, shown: Math.round(i.getBoundingClientRect().width * devicePixelRatio) + 'x' + Math.round(i.getBoundingClientRect().height * devicePixelRatio), alt: i.alt }));
      const overflowX = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      return { title: document.title, path: location.pathname + location.hash, items, brokenImgs, imgs, overflowX, h1: [...document.querySelectorAll('h1')].map((h) => h.innerText.replace(/\s+/g, ' ').slice(0, 60)) };
    }).catch((e) => ({ error: e.message }));
    result.push({ viewport: vp.name, route: r, status, ...data, consoleErrors: [...new Set(errs)], failedRequests: [...new Set(failed)] });
    await p.close();
  }
  await ctx.close();
}
fs.writeFileSync(out, JSON.stringify(result, null, 1));
for (const r of result) console.log(r.viewport.padEnd(8), String(r.status).padEnd(4), r.route.padEnd(48), 'items', String(r.items?.length).padEnd(4), 'errs', r.consoleErrors.length, 'fail', r.failedRequests.length, 'broken', r.brokenImgs?.length, 'ovx', r.overflowX);
await b.close();
