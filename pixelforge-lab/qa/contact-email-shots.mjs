// Contact section and footer with the confirmed email, on both builds. Reduced motion, so frames are settled.
import { chromium } from 'playwright';
const OUT = '../reports/shots/after/'; // run from pixelforge-lab/qa
const b = await chromium.launch();
const shots = [
  ['http://localhost:5182', 1440, 'contact-netlify-form-1440.png'],
  ['http://localhost:5182', 390, 'contact-netlify-form-390.png'],
  ['http://localhost:5181', 1440, 'contact-email-ready-1440.png'],
];
for (const [base, w, name] of shots) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce', ...(w < 768 ? { isMobile: true, hasTouch: true } : {}) });
  const page = await ctx.newPage();
  await page.goto(base + '/#contact', { waitUntil: 'networkidle' }); await page.waitForTimeout(1200);
  const c = page.locator('#contact');
  if (name.includes('ready')) {
    await c.getByLabel('Your name').fill('Asha Rao'); await c.getByLabel('Business name').fill('Rao Ceramics');
    await c.getByRole('textbox', { name: 'Email' }).fill('asha@example.com');
    await c.getByLabel('About the business and the website').fill('A small pottery studio that sells online and runs weekend classes.');
    await c.getByRole('button', { name: /Prepare my brief/ }).click(); await page.waitForTimeout(900);
  }
  await c.screenshot({ path: OUT + name });
  if (w === 1440 && base.endsWith('5181')) await page.locator('footer').screenshot({ path: OUT + 'footer-email-1440.png' });
  console.log('saved', name);
  await ctx.close();
}
await b.close();
