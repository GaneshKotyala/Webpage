import { chromium } from 'playwright';
const b = await chromium.launch();
const res = []; const ok = (n, c) => { res.push(`${c ? 'PASS' : 'FAIL'}  ${n}`); };
const errs = [];
// desktop
let ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
let p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
await p.goto('http://localhost:5180/', { waitUntil: 'networkidle' });
// anchors resolve
const anchors = await p.$$eval('a[href^="#"]', (as) => as.map((a) => a.getAttribute('href')).filter((h) => h.length > 1 && !document.querySelector(h)));
ok('all in-page anchors resolve (' + (anchors.join(',') || 'none missing') + ')', anchors.length === 0);
// services accordion + preview + CTA preselect
await p.locator('#svc-commerce button').first().click(); await p.waitForTimeout(700);
ok('service accordion opens', await p.locator('#svc-panel-commerce').isVisible());
await p.locator('#svc-panel-commerce button', { hasText: 'Discuss' }).click(); await p.waitForTimeout(1500);
ok('service CTA preselects enquiry chip', await p.locator('#contact label', { hasText: 'E-commerce' }).locator('input').isChecked());
// form validation
await p.getByRole('button', { name: 'Prepare my brief' }).click(); await p.waitForTimeout(300);
ok('empty submit shows 4 field errors', (await p.locator('#contact [aria-invalid="true"]').count()) >= 4);
ok('focus moves to first invalid field', await p.evaluate(() => document.activeElement?.getAttribute('aria-invalid') === 'true'));
await p.getByLabel('Your name').fill('Asha'); await p.getByLabel('Business name').fill('Asha Textiles');
await p.getByRole('textbox', { name: 'Email' }).fill('asha@'); await p.getByLabel('About the business and the website').fill('We sell handloom sarees and want an online catalogue.');
await p.getByRole('button', { name: 'Prepare my brief' }).click(); await p.waitForTimeout(300);
ok('incomplete email rejected', (await p.locator('text=does not look complete').count()) === 1);
await p.getByRole('textbox', { name: 'Email' }).fill('asha@example.com'); await p.getByRole('button', { name: 'Prepare my brief' }).click(); await p.waitForTimeout(900);
const href = await p.getByRole('link', { name: /Send by/ }).getAttribute('href');
ok('brief prepared, mailto contains business + service', href.startsWith('mailto:') && decodeURIComponent(href).includes('Asha Textiles') && decodeURIComponent(href).includes('E-commerce'));
// atelier tabs keyboard
await p.locator('#at-tab-0').focus(); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(300);
ok('ATELIER tabs: arrow key moves selection', (await p.locator('#at-tab-1').getAttribute('aria-selected')) === 'true');
await p.locator('#at-tab-3').click(); await p.waitForTimeout(1000);
ok('ATELIER order step shows real message format', await p.locator('text=Please confirm availability and delivery').isVisible());
// work viewer
await p.locator('#work').scrollIntoViewIfNeeded(); await p.evaluate(() => window.scrollTo(0, document.querySelector('#work').offsetTop + 50)); await p.waitForTimeout(800);
await p.getByRole('button', { name: 'Scroll through the concept' }).first().click(); await p.waitForTimeout(800);
ok('concept viewer opens as dialog', await p.getByRole('dialog').isVisible());
ok('viewer image loaded', await p.evaluate(() => { const i = document.querySelector('[role=dialog] img'); return !!i && i.complete && i.naturalWidth > 0; }));
await p.keyboard.press('Escape'); await p.waitForTimeout(800);
ok('Escape closes viewer', (await p.getByRole('dialog').count()) === 0);
// faq
await p.locator('#faq-q-2').click(); await p.waitForTimeout(600);
ok('FAQ toggles', (await p.locator('#faq-q-2').getAttribute('aria-expanded')) === 'true');
// images broken?
const broken = await p.evaluate(async () => { window.scrollTo(0, 0); return [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src); });
ok('no broken images', broken.length === 0);
await ctx.close();
// mobile menu
ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
await p.goto('http://localhost:5180/', { waitUntil: 'networkidle' });
await p.getByRole('button', { name: 'Menu' }).click(); await p.waitForTimeout(800);
ok('mobile menu opens', await p.locator('#menu').isVisible());
await p.locator('#menu a', { hasText: 'Process' }).click(); await p.waitForTimeout(1500);
ok('menu link navigates and closes', (await p.locator('#menu').count()) === 0 && (await p.evaluate(() => document.querySelector('#process').getBoundingClientRect().top < 200)));
const ow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
ok('no horizontal overflow on mobile (' + ow + ')', ow <= 0);
await ctx.close();
// reduced motion
ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
await p.goto('http://localhost:5180/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
const pix = await p.evaluate(() => { const c = document.querySelector('canvas'); const x = c.getContext('2d'); const d = x.getImageData(c.width / 2, c.height / 2, 1, 1).data; return [...d]; });
ok('reduced motion: canvas draws finished page immediately (' + pix + ')', pix.slice(0, 3).join() !== '241,239,234');
ok('reduced motion: work section not pinned', await p.evaluate(() => !document.querySelector('#work .sticky')));
await p.screenshot({ path: '../proto/reduced.jpg', type: 'jpeg', quality: 60 });
await ctx.close();
console.log(res.join('\n')); console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'no runtime errors');
await b.close();
