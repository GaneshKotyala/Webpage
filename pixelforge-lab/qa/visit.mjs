// Visitor walkthrough: screen-by-screen frames with normal motion, as a person scrolling would see them.
// node visit.mjs <base> <outDir> <width> <path> [frames]
import { chromium } from 'playwright';
const [base, out, w, path = '/', frames = '12'] = process.argv.slice(2);
const W = Number(w), mob = W < 768, H = mob ? 844 : 900;
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: mob, hasTouch: mob, deviceScaleFactor: 1 });
const p = await ctx.newPage();
await p.goto(base + path, { waitUntil: 'networkidle' }); await p.waitForTimeout(3500);
const tag = path.replace(/\W+/g, '_') || 'home';
for (let i = 0; i < Number(frames); i++) {
  await p.screenshot({ path: `${out}/${tag}-${W}-${String(i).padStart(2, '0')}.jpg`, quality: 60, type: 'jpeg' });
  const end = await p.evaluate((h) => { const y = scrollY; scrollBy(0, h * 0.85); return scrollY === y; }, H);
  if (end) break;
  await p.waitForTimeout(1300);
}
await b.close();
