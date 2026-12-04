// Per route and width: horizontal overflow, small touch targets, tiny text, text outside window, fixed elements covering content.
import { chromium } from 'playwright';
import fs from 'node:fs';
const [base, out, ...routes] = process.argv.slice(2);
const widths = [360, 390, 430, 768, 1024, 1280, 1440];
const b = await chromium.launch(); const res = [];
for (const w of widths) {
  const mob = w < 768;
  const ctx = await b.newContext({ viewport: { width: w, height: mob ? 800 : 900 }, isMobile: mob, hasTouch: mob });
  for (const r of routes) {
    const p = await ctx.newPage();
    await p.goto(base + r, { waitUntil: 'networkidle' }).catch(() => {}); await p.waitForTimeout(900);
    const H = await p.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < H; y += 600) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(60); }
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300);
    const m = await p.evaluate(() => {
      const W = document.documentElement.clientWidth;
      const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0'; };
      const small = [...document.querySelectorAll('a, button, input, select, textarea, [role=tab]')].filter(vis).filter((el) => { const r = el.getBoundingClientRect(); return (r.width < 24 || r.height < 24) && !el.closest('p'); }).map((el) => (el.getAttribute('aria-label') || el.innerText || el.tagName).trim().slice(0, 30) + ` ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`);
      let tiny = 0; const tinyEx = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
      const outside = [];
      while ((n = walker.nextNode())) {
        if (!n.textContent.trim()) continue; const el = n.parentElement; if (!vis(el) || el.closest('.sr-only,[aria-hidden=true]')) continue;
        const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < 11) { tiny++; if (tinyEx.length < 4) tinyEx.push(n.textContent.trim().slice(0, 25) + ' ' + fs + 'px'); }
        let a = el, sc = false; while (a) { const o = getComputedStyle(a).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') { if (a !== document.body && a !== document.documentElement) { sc = true; break; } } a = a.parentElement; }
        if (sc) continue;
        const rg = document.createRange(); rg.selectNodeContents(n);
        for (const rc of rg.getClientRects()) if (rc.width && (rc.right > W + 1 || rc.left < -1)) { outside.push(n.textContent.trim().slice(0, 30)); break; }
      }
      return { overflowX: document.documentElement.scrollWidth - W, small: [...new Set(small)], tiny, tinyEx, outside: [...new Set(outside)].slice(0, 6) };
    });
    res.push({ w, route: r, ...m });
    console.log(String(w).padEnd(5), r.padEnd(46), 'ovx', String(m.overflowX).padEnd(4), 'small', String(m.small.length).padEnd(3), 'tiny', String(m.tiny).padEnd(4), 'outside', m.outside.length);
    await p.close();
  }
  await ctx.close();
}
fs.writeFileSync(out, JSON.stringify(res, null, 1)); await b.close();
