import { chromium } from 'playwright';
import fs from 'node:fs';
const OUT = 'G:/website/pixelforge-lab/review/video';
const URL = 'http://localhost:5181/';
const cursor = () => {
  // demo-only visible cursor (headless video has none)
  addEventListener('DOMContentLoaded', () => {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:0;top:0;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:rgba(19,18,17,.85);box-shadow:0 0 0 3px rgba(255,255,255,.8);z-index:99999;pointer-events:none;transition:transform .12s';
    document.body.appendChild(d);
    addEventListener('mousemove', (e) => { d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px'; }, true);
    addEventListener('mousedown', () => (d.style.transform = 'scale(.7)'), true);
    addEventListener('mouseup', () => (d.style.transform = ''), true);
  });
};
const b = await chromium.launch();

// ---------- desktop ----------
{
  const W = 1280, H = 800;
  const ctx = await b.newContext({ viewport: { width: W, height: H }, recordVideo: { dir: OUT, size: { width: W, height: H } } });
  await ctx.addInitScript(cursor);
  const p = await ctx.newPage();
  const wait = (ms) => p.waitForTimeout(ms);
  let mx = W / 2, my = H / 2;
  const glide = async (x, y, steps = 30) => { for (let i = 1; i <= steps; i++) { await p.mouse.move(mx + ((x - mx) * i) / steps, my + ((y - my) * i) / steps); await wait(16); } mx = x; my = y; };
  const scroll = async (px, step = 70) => { const n = Math.ceil(Math.abs(px) / step); for (let i = 0; i < n; i++) { await p.mouse.wheel(0, Math.sign(px) * step); await wait(22); } };
  const scrollTo = async (sel, off = 0) => { const y = await p.evaluate(([s, o]) => document.querySelector(s).getBoundingClientRect().top + o, [sel, off]); await scroll(y); await wait(500); };
  const clickEl = async (loc) => { const bb = await loc.boundingBox(); await glide(bb.x + bb.width / 2, bb.y + bb.height / 2, 22); await p.mouse.down(); await p.mouse.up(); };

  await p.goto(URL, { waitUntil: 'networkidle' });
  await glide(W - 60, 120, 5);
  await wait(3800); // intro + scan sweep
  // pointer tilts the stage and moves the ember light
  for (let i = 0; i <= 80; i++) { mx = W * (0.15 + 0.7 * i / 80); my = H * (0.5 + Math.sin(i / 10) * 0.3); await p.mouse.move(mx, my); await wait(25); }
  await wait(800);
  await clickEl(p.getByRole('button', { name: /ATELIER 09/ }).first()); await wait(2600);
  await clickEl(p.getByRole('button', { name: /Solène Table/ }).first()); await wait(2600);
  await clickEl(p.getByRole('button', { name: /R. Nair/ }).first()); await wait(2600);
  await glide(W - 60, H - 40, 15); await wait(7000); // auto-advance
  // studio
  await glide(W - 40, H / 2, 10);
  await scrollTo('#studio', -40); await scroll(500, 25); await wait(900);
  // services
  await scrollTo('#services', -40); await wait(600);
  for (const id of ['commerce', 'landing', 'portfolio']) { const bb = await p.locator(`#svc-${id} button`).first().boundingBox(); await glide(bb.x + bb.width * 0.55, bb.y + bb.height / 2, 25); await wait(700); }
  await clickEl(p.locator('#svc-commerce button').first()); await wait(1800);
  await scroll(500); await wait(800);
  // work (pinned horizontal)
  await glide(W - 40, H / 2, 10);
  await scrollTo('#work', 0); await wait(500);
  await scroll(3200, 40); await wait(600);
  { const btns = p.getByRole('button', { name: /Scroll through the concept/ }); const n = await btns.count(); let opened = false;
    for (let i = n - 1; i >= 0 && !opened; i--) { const bb = await btns.nth(i).boundingBox(); if (bb && bb.x > 0 && bb.x + bb.width < W && bb.y > 0 && bb.y < H) { await clickEl(btns.nth(i)); opened = await p.locator('[role=dialog]').isVisible().catch(() => false) || (await p.waitForTimeout(600), await p.locator('[role=dialog]').isVisible()); } }
    console.log('viewer opened', opened, n);
    if (opened) { await wait(1200); await glide(W / 2, H / 2, 10); await scroll(1800, 45); await wait(500); await p.keyboard.press('Escape'); await wait(900); } }
  // atelier
  await scrollTo('#atelier', 60); await scroll(500); await wait(1200);
  for (const i of [1, 2, 3]) { await clickEl(p.locator(`#at-tab-${i}`)); await wait(2300); }
  // process, why, faq
  await glide(W - 40, H / 2, 10);
  await scrollTo('#process', 0); await scroll(1400, 35); await wait(500);
  await scrollTo('#why', 0); await scroll(700, 35); await wait(1200);
  await scrollTo('#faq', -20); await clickEl(p.locator('#faq-q-2')); await wait(1800);
  // contact
  await scrollTo('#contact', 160); await wait(600);
  await clickEl(p.getByRole('button', { name: 'Prepare my brief' })); await wait(1600);
  const typeIn = async (loc, text) => { await clickEl(loc); await p.keyboard.type(text, { delay: 35 }); };
  await typeIn(p.getByLabel('Your name'), 'Asha');
  await typeIn(p.getByLabel('Business name'), 'Asha Handlooms');
  await typeIn(p.getByRole('textbox', { name: 'Email' }), 'asha@example.com');
  await clickEl(p.locator('#contact label', { hasText: 'E-commerce' }));
  await typeIn(p.getByLabel('About the business and the website'), 'We sell handloom sarees and want customers to order on WhatsApp.');
  await clickEl(p.getByRole('button', { name: 'Prepare my brief' })); await wait(2600);
  // footer
  await glide(W - 40, H / 2, 10);
  await p.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })); await wait(1800);
  const f = await p.locator('footer p[aria-hidden="true"]').boundingBox();
  for (let i = 0; i <= 60; i++) { await p.mouse.move(f.x + f.width * (i / 60), f.y + f.height / 2); await wait(25); }
  await wait(1200);
  const vid = p.video(); await ctx.close(); fs.renameSync(await vid.path(), `${OUT}/pixelforge-prototype-desktop.webm`);
}

// ---------- phone ----------
{
  const W = 390, H = 844;
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, recordVideo: { dir: OUT, size: { width: W, height: H } } });
  const p = await ctx.newPage(); const wait = (ms) => p.waitForTimeout(ms);
  const swipe = async (dy) => { for (let i = 0; i < Math.abs(dy) / 40; i++) { await p.mouse.wheel(0, Math.sign(dy) * 40); await wait(20); } };
  await p.goto(URL, { waitUntil: 'networkidle' }); await wait(3800);
  await swipe(420); await wait(800);
  await wait(5200); // watch the auto-advance forge once
  await p.evaluate(() => window.scrollTo(0, 0)); await wait(600);
  await p.getByRole('button', { name: 'Menu' }).tap(); await wait(1500);
  await p.locator('#menu a', { hasText: 'Work' }).tap(); await wait(1500);
  await swipe(900); await wait(600);
  const car = p.locator('[data-carousel]'); await car.scrollIntoViewIfNeeded(); await wait(500);
  for (let k = 0; k < 4; k++) { await car.evaluate((el) => el.scrollBy({ left: el.firstElementChild.offsetWidth + 12, behavior: 'smooth' })); await wait(1100); }
  await swipe(1400); await wait(800);
  await p.locator('#at-tab-3').tap(); await wait(2000);
  await swipe(5200); await wait(800);
  await swipe(2600); await wait(1200);
  const vid = p.video(); await ctx.close(); fs.renameSync(await vid.path(), `${OUT}/pixelforge-prototype-phone.webm`);
}
await b.close(); console.log('ok');
