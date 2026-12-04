import { chromium } from 'playwright';
const URL = process.argv[2] || 'http://localhost:5180/';
const widths = [1440, 1280, 1024, 834, 390, 360];
const b = await chromium.launch();
const check = (p, tag) => p.evaluate((tag) => {
  const out = [];
  const W = document.documentElement.clientWidth;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    if (!n.textContent.trim()) continue;
    const el = n.parentElement;
    if (el.closest('[data-track], .sr-only, [data-carousel]')) continue;
    let a = el, scroller = false; while (a) { const o = getComputedStyle(a).overflowX; if (o === 'auto' || o === 'scroll') { scroller = true; break; } a = a.parentElement; } if (scroller) continue;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    const r = document.createRange(); r.selectNodeContents(n);
    for (const rc of r.getClientRects()) {
      if (rc.width === 0) continue;
      if (rc.right > W + 1 || rc.left < -1) { out.push(`${tag} OUT-OF-WINDOW "${n.textContent.trim().slice(0, 40)}" ${Math.round(rc.left)}..${Math.round(rc.right)} / ${W}`); break; }
    }
    // overflowing its nearest block container
    let c = el; while (c && getComputedStyle(c).display.startsWith('inline')) c = c.parentElement;
    if (c && c.scrollWidth > c.clientWidth + 2 && getComputedStyle(c).overflowX !== 'auto' && !c.closest('[data-track]')) out.push(`${tag} OVERFLOWS-BOX <${c.tagName.toLowerCase()} ${c.id || ''}> "${n.textContent.trim().slice(0, 40)}" ${c.scrollWidth}>${c.clientWidth}`);
  }
  return [...new Set(out)];
}, tag);
for (const w of widths) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(2500);
  let res = await check(p, `${w} top`);
  // services: open each
  for (const id of ['business', 'commerce', 'landing', 'portfolio', 'redesign']) {
    const btn = p.locator(`#svc-${id} button`).first();
    await btn.scrollIntoViewIfNeeded();
    if ((await btn.getAttribute('aria-expanded')) !== 'true') await btn.click();
    await p.waitForTimeout(900);
    res = res.concat(await check(p, `${w} svc-${id}`));
  }
  // scroll whole page in steps
  const H = await p.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < H; y += 600) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(120); }
  await p.locator('#atelier-title').scrollIntoViewIfNeeded(); await p.evaluate(() => scrollBy(0, document.getElementById('atelier-title').getBoundingClientRect().top - 60)); await p.waitForTimeout(600);
  res = res.concat(await check(p, `${w} atelier`));
  // footer: force all letters widest
  await p.evaluate(() => document.querySelectorAll('footer p[aria-hidden="true"] span').forEach((s) => { s.style.transition = 'none'; s.style.fontVariationSettings = "'wdth' 125"; }));
  await p.waitForTimeout(200);
  res = res.concat(await check(p, `${w} footer`));
  console.log([...new Set(res)].join('\n') || `${w}: clean`);
  await ctx.close();
}
await b.close();
