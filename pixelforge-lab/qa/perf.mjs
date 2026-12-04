// Performance sample per route: transferred JS/CSS/font/image bytes on load and after scrolling, lazy images,
// CLS (layout-shift entries, excluding those after input), LCP, and long tasks.
// usage: node perf.mjs <base> <out.json> <routes...>   (Chromium only; local preview server, no throttling)
import { chromium } from 'playwright';
import fs from 'node:fs';
const [base, out, ...routes] = process.argv.slice(2);
const b = await chromium.launch();
const rows = [];
for (const prof of [
  { name: 'desktop', viewport: { width: 1440, height: 900 } },
  { name: 'mobile', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
]) {
  for (const r of routes) {
    const ctx = await b.newContext({ viewport: prof.viewport, isMobile: !!prof.isMobile, hasTouch: !!prof.hasTouch, deviceScaleFactor: prof.deviceScaleFactor || 1 });
    await ctx.addInitScript(() => {
      window.__cls = 0; window.__lcp = 0; window.__long = 0;
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
      new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
      try { new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__long += e.duration; }).observe({ type: 'longtask', buffered: true }); } catch {}
    });
    const p = await ctx.newPage();
    const bytes = { js: 0, css: 0, font: 0, img: 0, other: 0 };
    let phase = 'load';
    const after = { img: 0 };
    p.on('response', async (res) => {
      try {
        const len = Number(res.headers()['content-length']) || (await res.body()).length;
        const u = res.url();
        const k = /\.js(\?|$)/.test(u) ? 'js' : /\.css(\?|$)/.test(u) ? 'css' : /\.woff2?(\?|$)/.test(u) ? 'font' : /\.(avif|webp|jpe?g|png|svg)(\?|$)/.test(u) ? 'img' : 'other';
        if (phase === 'load') bytes[k] += len; else if (k === 'img') after.img += len;
      } catch {}
    });
    await p.goto(base + r, { waitUntil: 'networkidle' });
    await p.waitForTimeout(2500);
    const load = await p.evaluate(() => ({ cls: window.__cls, lcp: Math.round(window.__lcp), long: Math.round(window.__long), imgs: document.images.length, lazy: [...document.images].filter((i) => i.loading === 'lazy').length, loaded: [...document.images].filter((i) => i.complete && i.naturalWidth > 0).length }));
    phase = 'scroll';
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 600) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(120); }
    await p.waitForTimeout(800);
    const clsAfter = await p.evaluate(() => window.__cls);
    rows.push({ profile: prof.name, route: r, kb: Object.fromEntries(Object.entries(bytes).map(([k, v]) => [k, Math.round(v / 1024)])), imgKbOnScroll: Math.round(after.img / 1024), ...load, clsAfterScroll: Number(clsAfter.toFixed(4)), cls: Number(load.cls.toFixed(4)) });
    await ctx.close();
  }
}
fs.writeFileSync(out, JSON.stringify(rows, null, 1));
for (const x of rows) console.log(x.profile.padEnd(8), x.route.padEnd(44), 'js', String(x.kb.js).padStart(4), 'css', String(x.kb.css).padStart(3), 'font', String(x.kb.font).padStart(4), 'img', String(x.kb.img).padStart(5), '+scroll', String(x.imgKbOnScroll).padStart(5), 'imgs', `${x.loaded}/${x.imgs} lazy ${x.lazy}`, 'LCP', x.lcp, 'CLS', x.cls, '->', x.clsAfterScroll, 'long', x.long);
await b.close();
