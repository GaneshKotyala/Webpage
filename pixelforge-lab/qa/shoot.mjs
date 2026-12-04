// node shoot.mjs <url> <outPrefix> <w1,w2,...> [waitMs] [fullPage]
import { chromium } from 'playwright';
const [url, out, widths, wait = '3500', full] = process.argv.slice(2);
const b = await chromium.launch();
for (const w of widths.split(',').map(Number)) {
  const mobile = w < 768;
  const ctx = await b.newContext({ viewport: { width: w, height: mobile ? 844 : w >= 1280 ? 900 : 800 }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.waitForTimeout(Number(wait));
  await p.screenshot({ path: `${out}-${w}.png`, fullPage: !!full });
  await ctx.close();
}
await b.close();
