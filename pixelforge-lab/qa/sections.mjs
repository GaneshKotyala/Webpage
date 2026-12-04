// node sections.mjs <base> <outDir> <width> — one screenshot per landing section (reduced motion, after a scroll-through)
import { chromium } from 'playwright';
const [base, out, w] = process.argv.slice(2);
const W = Number(w), mob = W < 768;
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: W, height: mob ? 844 : 900 }, isMobile: mob, hasTouch: mob, reducedMotion: 'reduce' });
const p = await ctx.newPage();
await p.goto(base + '/', { waitUntil: 'networkidle' });
const H = await p.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < H; y += 600) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(100); }
const ids = await p.evaluate(() => [...document.querySelectorAll('main > section, main > div > section, footer')].map((s, i) => s.id || s.tagName.toLowerCase() + i));
for (const id of ids) {
  const loc = p.locator(id.startsWith('footer') ? 'footer' : `#${id}`).first();
  if (!(await loc.count())) continue;
  const bb = await loc.boundingBox(); if (!bb) continue;
  await loc.screenshot({ path: `${out}/${String(ids.indexOf(id)).padStart(2, '0')}-${id}-${W}.png` }).catch((e) => console.log(id, e.message.slice(0, 60)));
}
console.log(ids.join(' '));
await b.close();
