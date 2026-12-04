import { chromium } from 'playwright';
const OUT = 'G:/website/pixelforge-lab/review/screens';
const b = await chromium.launch();
for (const [dev, w, h, mobile] of [['desktop', 1440, 900, false], ['tablet', 834, 1112, true], ['mobile', 390, 844, true]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dev === 'desktop' ? 1 : 2, isMobile: mobile, hasTouch: mobile });
  await p.goto('http://localhost:5181/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(3300);
  await p.screenshot({ path: `${OUT}/${dev}-01-hero.jpg`, type: 'jpeg', quality: 82 });
  if (!mobile) {
    await p.getByRole('button', { name: /ATELIER 09/ }).first().click(); await p.waitForTimeout(2600);
    await p.screenshot({ path: `${OUT}/${dev}-02-hero-atelier.jpg`, type: 'jpeg', quality: 82 });
    await p.mouse.move(2, 2);
  }
  const at = async (sel, n, off = 0) => { if (!mobile) await p.mouse.move(w - 3, 80); await p.evaluate(([s, o]) => window.scrollTo(0, document.querySelector(s).getBoundingClientRect().top + window.scrollY + o), [sel, off]); await p.waitForTimeout(1600); await p.screenshot({ path: `${OUT}/${dev}-${n}.jpg`, type: 'jpeg', quality: 82 }); };
  await at('#studio', '03-studio', h * 0.35);
  await p.locator('#svc-commerce button').first().click(); await p.waitForTimeout(900);
  await at('#svc-commerce', '04-services', -140);
  await at('#work', '05-work', mobile ? h * 0.55 : h * 1.4);
  await at('#atelier', '06-atelier', mobile ? h * 0.55 : h * 0.7);
  await at('#process', '07-process', 0);
  await at('#why', '08-why', 0);
  await at('#contact', '09-contact', mobile ? h * 0.45 : 120);
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(1200);
  await p.screenshot({ path: `${OUT}/${dev}-10-footer.jpg`, type: 'jpeg', quality: 82 });
  await p.close();
}
await b.close(); console.log('done');
