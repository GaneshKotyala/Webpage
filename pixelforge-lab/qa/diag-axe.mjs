import { chromium } from 'playwright';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = 'http://localhost:5181';
const prof = process.env.P || 'desktop';
const P = { desktop: { viewport: { width: 1440, height: 900 } }, mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } };
const b = await chromium.launch();
for (const r of process.argv.slice(2)) {
  const page = await (await b.newContext(P[prof])).newPage();
  await page.goto(BASE + r, { waitUntil: 'networkidle' }); await page.waitForTimeout(900);
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 700) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(60); }
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(800);
  await page.addScriptTag({ content: AXE });
  const v = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })).violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => ({ t: n.target.join(' '), d: (n.any[0]?.data) ? JSON.stringify({ fg: n.any[0].data.fgColor, bg: n.any[0].data.bgColor, r: n.any[0].data.contrastRatio, fs: n.any[0].data.fontSize, msg: n.any[0].data.messageKey }) : n.failureSummary?.slice(0, 160), html: n.html.slice(0, 110) })) })));
  console.log('=== ' + r);
  for (const x of v) for (const n of x.nodes) console.log(x.id, '|', n.d, '|', n.html);
  await page.context().close();
}
await b.close();
