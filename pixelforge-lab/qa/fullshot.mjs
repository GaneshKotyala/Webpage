// node fullshot.mjs <url> <out.jpg> <width> — scrolls through to trigger reveals, then full-page capture scaled down
import { chromium } from 'playwright';
import sharp from '../prototype/node_modules/sharp/lib/index.js';
const [url, out, w] = process.argv.slice(2);
const b = await chromium.launch();
const mob = Number(w) < 768;
const ctx = await b.newContext({ viewport: { width: Number(w), height: mob ? 844 : 900 }, isMobile: mob, hasTouch: mob, reducedMotion: 'reduce' });
const p = await ctx.newPage();
await p.goto(url, { waitUntil: 'networkidle' });
const h = await p.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < h; y += 600) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(120); }
await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(800);
const buf = await p.screenshot({ fullPage: true });
await sharp(buf).resize({ width: mob ? 390 : 720 }).jpeg({ quality: 70 }).toFile(out);
await b.close();
