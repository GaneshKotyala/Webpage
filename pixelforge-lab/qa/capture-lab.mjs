import { chromium } from 'playwright';
import fs from 'node:fs';
// Captures the concept sites from the LAB app (http://localhost:5180) as source imagery for the landing page.
// The watermark-cropped images are not in the lab at all; zipVisible() is kept as a guard and must report nothing.
const OUT = 'G:/website/pixelforge-lab/prototype/assets-src';
fs.mkdirSync(OUT, { recursive: true });
const BASE = process.env.BASE || 'http://localhost:5180';
// images from the original ZIP whose watermark was cropped in production: never show them in the prototype
const ZIP = ['a9-hero', 'a9-women-trench', 'a9-men-overcoat', 'a9-tote-travertine', 'st-breakfast', 'vd-console', 'kr-set-stone', 'rn-studio-desk',
  // removed in round 4: product photos with visible third-party brand marks
  'kr-monitors', 'kr-bookshelf', 'kr-phones-dark'];
const b = await chromium.launch();
const report = [];
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null; // e.g. ONLY=verdure,plinth
const want = (id) => !ONLY || ONLY.includes(id);
// Verdure's hero photo (vd-console) is one of the watermark-cropped images: show the concept's own licensed
// arched-mirror photograph (Unsplash, vd-arch-mirrors) in its place.
async function swapVerdure() { return; }
async function _unusedSwap(page) {
  await page.evaluate(() => {
    document.querySelectorAll('img, source').forEach((el) => {
      for (const a of ['src', 'srcset']) { const v = el.getAttribute(a); if (v && v.includes('vd-console')) el.setAttribute(a, v.split('vd-console').join('vd-arch-mirrors')); }
    });
  });
  await page.waitForLoadState('networkidle'); await page.waitForTimeout(800);
}

async function hideZip() { return 0; }
async function _unusedHide(page) {
  return page.evaluate((zip) => {
    let n = 0;
    document.querySelectorAll('img').forEach((img) => {
      const src = img.currentSrc || img.src || '';
      if (zip.some((z) => src.includes(`/img/${z}-`))) {
        const card = img.closest('li, article, [data-card]') || img.closest('a');
        (card || img).style.display = 'none'; n++;
      }
    });
    return n;
  }, ZIP);
}
async function zipVisible(page) {
  return page.evaluate((zip) => [...document.images].filter((img) => {
    const r = img.getBoundingClientRect(); const src = img.currentSrc || img.src || '';
    return zip.some((z) => src.includes(`/img/${z}-`)) && r.bottom > 0 && r.top < innerHeight && r.width > 0 && getComputedStyle(img).visibility !== 'hidden';
  }).map((i) => i.currentSrc.split("/").pop()), ZIP);
}
async function open(ctx, path, prep) {
  const page = await ctx.newPage();
  await page.goto(BASE + path, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  if (prep) await prep(page);
  return page;
}
async function shot(page, name) {
  await page.waitForTimeout(2600);
  const z = await zipVisible(page);
  report.push({ name, zipVisible: z });
  await page.screenshot({ path: `${OUT}/${name}.png` });
}
async function long(page, name, frames = 4) {
  // stitched viewport scan (full-page capture distorts svh layouts); stops at the end of the document
  const h = page.viewportSize().height;
  const parts = []; let last = -1;
  for (let i = 0; i < frames; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), i * h);
    await page.waitForTimeout(1300);
    const y = await page.evaluate(() => Math.round(window.scrollY));
    if (y === last) break; last = y;
    if (i === 1) await page.evaluate(() => document.querySelectorAll('*').forEach((el) => { const p = getComputedStyle(el).position; if (p === 'fixed' || p === 'sticky') el.style.visibility = 'hidden'; }));
    await hideZip(page);
    const z = await zipVisible(page); if (z.length) report.push({ name: `${name}#${i}`, zipVisible: z });
    const f = `${OUT}/${name}-${i}.png`; await page.screenshot({ path: f }); parts.push({ f, y });
  }
  fs.writeFileSync(`${OUT}/${name}.parts.json`, JSON.stringify(parts));
}
const pickSize = (page) => page.evaluate(() => {
  const btns = [...document.querySelectorAll('button[aria-label]')].filter((x) => x.getAttribute('aria-label').length <= 4 && !x.disabled);
  (btns[1] || btns[0])?.click();
});

const desk = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const mob = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const deskLong = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });

// ATELIER 09
let p;
if (want('atelier')) {
p = await open(desk, '/concepts/atelier-09/product/camel-wrap-coat', pickSize); await shot(p, 'atelier-product');
await p.getByRole('button', { name: /add to bag/i }).first().click(); await p.waitForTimeout(400);
const bagBtn = p.getByRole('button', { name: /bag/i }).first(); await bagBtn.click().catch(() => {});
await shot(p, 'atelier-bag'); await p.close();
p = await open(desk, '/concepts/atelier-09/all', hideZip); await shot(p, 'atelier-collection'); await p.close();

p = await open(mob, '/concepts/atelier-09/product/camel-wrap-coat'); await shot(p, 'atelier-m'); await p.close();
}

// Solène, Verdure, KRONOS, Plinth Architects
for (const [id, path] of [['solene', '/concepts/solene-table'], ['verdure', '/concepts/verdure'], ['kronos', '/concepts/kronos'], ['plinth', '/concepts/plinth']]) {
  if (!want(id)) continue;
  const prep = async (pg) => { if (id === 'verdure') await swapVerdure(pg); await hideZip(pg); };
  p = await open(desk, path, prep); await shot(p, `${id}-home`); await p.close();
  p = await open(mob, path, prep); await shot(p, `${id}-m`); await p.close();
}
if (want('solene')) { p = await open(desk, '/concepts/solene-table/menu'); await shot(p, 'solene-menu'); await p.close(); }
if (want('verdure')) { p = await open(desk, '/concepts/verdure/book'); await shot(p, 'verdure-book'); await p.close(); }

fs.writeFileSync(`${OUT}/capture-report${ONLY ? '-' + ONLY.join('-') : ''}.json`, JSON.stringify(report, null, 1));
console.log(JSON.stringify(report.filter((r) => r.zipVisible.length)));
await b.close();
