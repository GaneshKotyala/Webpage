import { chromium } from 'playwright';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = 'http://localhost:5181';
const j = JSON.parse(fs.readFileSync('results.json', 'utf8'));
const routes = [...new Set(j.results.filter(r => /^R\d/.test(r.id) && r.result !== 'PASS').map(r => r.page))];
const P = { desktop: { viewport: { width: 1440, height: 900 } }, mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } };
const b = await chromium.launch();
const sig = new Map();
for (const prof of ['desktop', 'mobile']) for (const r of routes) {
  const page = await (await b.newContext(P[prof])).newPage();
  await page.goto(BASE + r, { waitUntil: 'networkidle' }); await page.waitForTimeout(900);
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 700) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(60); }
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(800);
  await page.addScriptTag({ content: AXE });
  const v = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })).violations.flatMap((v) => v.nodes.map((n) => { const d = n.any[0]?.data || {}; return `${v.id} | fg ${d.fgColor} bg ${d.bgColor} r ${d.contrastRatio} | ${n.html.replace(/>[^<]*</, '>…<').slice(0, 130)}`; })));
  for (const s of v) { const k = s.replace(/\d{2}<\/span>/, ''); const e = sig.get(k) || { n: 0, routes: new Set() }; e.n++; e.routes.add(prof[0] + ':' + r.replace('/concepts/', '')); sig.set(k, e); }
  await page.context().close();
}
await b.close();
for (const [k, e] of [...sig].sort((a, b) => a[0].localeCompare(b[0]))) console.log(e.n, k, '||', [...e.routes].slice(0, 3).join(' '));
