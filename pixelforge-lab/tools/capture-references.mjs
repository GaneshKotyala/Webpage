import { chromium } from 'playwright';
import fs from 'node:fs';
// usage: node research.mjs sites.json outDir
const [,, listFile, outDir] = process.argv;
const sites = JSON.parse(fs.readFileSync(listFile, 'utf8'));
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const results = [];

async function probe(site) {
  const out = { ...site, ok: false };
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const fontFiles = new Set();
  let bytes = 0, reqs = 0;
  page.on('response', async (r) => {
    reqs++;
    const u = r.url();
    if (/\.(woff2?|otf|ttf)(\?|$)/i.test(u)) fontFiles.add(u.split('/').pop().split('?')[0]);
    const len = +(r.headers()['content-length'] || 0); bytes += len;
  });
  try {
    const t0 = Date.now();
    const resp = await page.goto(site.url, { waitUntil: 'domcontentloaded', timeout: 40000 });
    out.status = resp?.status();
    out.dcl = Date.now() - t0;
    await page.waitForLoadState('load', { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(4500);
    out.finalUrl = page.url();
    out.info = await page.evaluate(() => {
      const cs = (el) => el ? getComputedStyle(el) : null;
      const pick = (sel) => { const el = document.querySelector(sel); const s = cs(el); return el && s ? { text: (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 120), font: s.fontFamily.slice(0, 80), size: s.fontSize, weight: s.fontWeight, lh: s.lineHeight, ls: s.letterSpacing, color: s.color } : null; };
      const fams = new Set(); try { document.fonts.forEach((f) => { if (f.status === 'loaded') fams.add(f.family.replace(/"/g, '')); }); } catch {}
      const canv = [...document.querySelectorAll('canvas')];
      const big = canv.filter((c) => c.getBoundingClientRect().width > 300).length;
      const html = document.documentElement;
      const scripts = [...document.scripts].map((s) => s.src).join(' ');
      return {
        title: document.title.slice(0, 100),
        h1: pick('h1'), h2: pick('h2'), body: pick('p') || pick('body'),
        bodyBg: cs(document.body).backgroundColor, htmlBg: cs(html).backgroundColor,
        fontsLoaded: [...fams].slice(0, 12),
        canvases: canv.length, bigCanvases: big, videos: document.querySelectorAll('video').length,
        imgs: document.images.length,
        signals: {
          gsap: !!(window.gsap || window.TweenMax), scrollTrigger: !!window.ScrollTrigger,
          lenis: !!window.lenis || !!window.Lenis || html.classList.contains('lenis'),
          locomotive: html.classList.contains('has-scroll-smooth') || !!document.querySelector('[data-scroll-container]'),
          three: !!window.__THREE__ || !!window.THREE, framer: !!document.querySelector('[data-framer-name],[data-framer-component-type]'),
          webflow: !!html.getAttribute('data-wf-site'), next: !!window.__NEXT_DATA__ || !!document.querySelector('#__next'),
          nuxt: !!window.__NUXT__, shopify: !!window.Shopify, barba: !!window.barba || !!document.querySelector('[data-barba]'),
          cursorNone: getComputedStyle(document.body).cursor === 'none' || !!document.querySelector('[class*="cursor" i]'),
          swiper: !!document.querySelector('.swiper'),
          splitText: !!document.querySelector('[class*="split" i] .char, .char, .word, [class*="line-mask" i]'),
        },
        scriptsHint: (scripts.match(/gsap|three|lenis|lottie|barba|swiper|pixi|ogl|rive|spline/gi) || []).slice(0, 8),
        docH: document.documentElement.scrollHeight,
        navLinks: [...document.querySelectorAll('header a, nav a')].slice(0, 10).map((a) => a.innerText.trim()).filter(Boolean),
      };
    });
    out.fontFiles = [...fontFiles].slice(0, 12);
    out.reqs = reqs; out.kb = Math.round(bytes / 1024);
    await page.screenshot({ path: `${outDir}/${site.id}-a.jpg`, type: 'jpeg', quality: 72, timeout: 60000 });
    await page.mouse.wheel(0, 1100); await page.waitForTimeout(1800);
    await page.screenshot({ path: `${outDir}/${site.id}-b.jpg`, type: 'jpeg', quality: 72, timeout: 60000 });
    await page.mouse.wheel(0, 1600); await page.waitForTimeout(1800);
    await page.screenshot({ path: `${outDir}/${site.id}-c.jpg`, type: 'jpeg', quality: 72, timeout: 60000 });
    out.ok = true;
  } catch (e) { out.error = e.message.split('\n')[0].slice(0, 160); }
  // mobile
  try {
    const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const mp = await m.newPage();
    await mp.goto(site.url, { waitUntil: 'domcontentloaded', timeout: 40000 });
    await mp.waitForLoadState('load', { timeout: 15000 }).catch(() => {});
    await mp.waitForTimeout(4000);
    await mp.screenshot({ path: `${outDir}/${site.id}-m.jpg`, type: 'jpeg', quality: 72, timeout: 60000 });
    out.mobileOk = true; await m.close();
  } catch (e) { out.mobileError = e.message.split('\n')[0].slice(0, 120); }
  await ctx.close();
  return out;
}

const queue = [...sites];
await Promise.all(Array.from({ length: +(process.env.CONC || 4) }, async () => {
  while (queue.length) { const s = queue.shift(); const r = await probe(s); results.push(r); console.log(r.ok ? 'ok  ' : 'FAIL', s.id, r.status ?? '', r.error ?? ''); fs.writeFileSync(`${outDir}/../${process.env.OUTJSON || 'probe.json'}`, JSON.stringify(results, null, 1)); }
}));
await browser.close();
