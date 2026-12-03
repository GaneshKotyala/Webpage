import { chromium } from 'playwright';
import fs from 'node:fs';
const src = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const b = await chromium.launch();
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto('http://localhost:5181/', { waitUntil: 'networkidle' });
  // scroll through so lazy content mounts, then open one of each disclosure
  const H = await p.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < H; y += 700) { await p.evaluate((v) => window.scrollTo(0, v), y); await p.waitForTimeout(120); }
  await p.waitForTimeout(1500);
  await p.addScriptTag({ content: src });
  const r = await p.evaluate(async () => { const res = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] }); return res.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, help: v.help, eg: v.nodes.slice(0, 3).map((x) => x.target.join(' ') + ' :: ' + (x.failureSummary || '').split('\n')[1]) })); });
  console.log(`== ${w}px: ${r.length} rule(s) with violations`); for (const v of r) console.log(JSON.stringify(v));
  await p.close();
}
await b.close();
