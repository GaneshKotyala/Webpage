import { chromium } from 'playwright';
const routes = process.argv.slice(3), base = process.argv[2];
const b = await chromium.launch(); const p = await b.newPage();
for (const r of routes) { const res = await p.goto(base + r, { waitUntil: 'networkidle' }); await p.waitForTimeout(300); const h1 = (await p.locator('h1').first().innerText().catch(() => '')).replace(/\s+/g, ' '); console.log([r, res.status(), await p.title(), h1, new URL(p.url()).pathname].join(' | ')); }
await b.close();
