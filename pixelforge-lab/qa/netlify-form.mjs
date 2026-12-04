// Enquiry form in Netlify mode (VITE_FORMS=netlify), against a build served at <base> (default http://localhost:5182).
// Netlify itself is not reachable locally, so its answer to the POST is simulated with page.route: this tests what the
// page sends and how it reacts, not Netlify's servers.
// node netlify-form.mjs [base]
import { chromium } from 'playwright';
import fs from 'node:fs';
const BASE = process.argv[2] || 'http://localhost:5182';
const b = await chromium.launch();
const out = [];
const check = async (id, label, prof, fn) => {
  const ctx = await b.newContext(prof === 'mobile' ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  try { const actual = await fn(page); if (errs.length) throw new Error('page errors: ' + errs.join('; ')); out.push({ id, label, profile: prof, result: 'PASS', actual }); }
  catch (e) { out.push({ id, label, profile: prof, result: 'FAIL', actual: e.message.split('\n')[0] }); }
  await ctx.close();
};
const fill = async (page) => {
  await page.goto(BASE + '/#contact', { waitUntil: 'networkidle' }); await page.waitForTimeout(1200);
  const c = page.locator('#contact');
  await c.getByLabel('Your name').fill('Asha Rao'); await c.getByLabel('Business name').fill('Rao Ceramics');
  await c.getByRole('textbox', { name: 'Email' }).fill('asha@example.com');
  await c.locator('label', { hasText: 'Landing pages' }).click();
  await c.getByLabel('About the business and the website').fill('A small pottery studio that sells online and runs weekend classes.');
  return c;
};
for (const prof of ['desktop', 'mobile']) {
  await check('NF-01', 'Netlify: form definition is deployed', prof, async (page) => {
    const r = await page.request.get(BASE + '/__forms.html'); const html = await r.text();
    if (r.status() !== 200 || !/name="brief"/.test(html) || !/data-netlify="true"/.test(html)) throw new Error('missing or wrong __forms.html');
    for (const n of ['bot-field', 'name', 'business', 'email', 'phone', 'services', 'reply', 'message']) if (!html.includes(`name="${n}"`)) throw new Error('field ' + n);
    return '__forms.html served with form "brief", data-netlify and all 8 fields';
  });
  await check('NF-02', 'Netlify: valid brief is sent', prof, async (page) => {
    let body = null;
    await page.route('**/__forms.html', (route) => { if (route.request().method() === 'POST') { body = route.request().postData(); return route.fulfill({ status: 200, body: 'ok' }); } return route.continue(); });
    const c = await fill(page);
    const btn = c.getByRole('button', { name: 'Send my brief' }); await btn.click(); await page.waitForTimeout(1200);
    if (!body) throw new Error('no POST');
    const p = new URLSearchParams(body);
    const want = { 'form-name': 'brief', 'bot-field': '', name: 'Asha Rao', business: 'Rao Ceramics', email: 'asha@example.com', services: 'Landing pages' };
    for (const [k, v] of Object.entries(want)) if (p.get(k) !== v) throw new Error(`${k}=${p.get(k)}`);
    if (!/pottery studio/.test(p.get('message'))) throw new Error('message');
    const sent = await c.getByText('Brief sent').isVisible(); const thanks = await c.getByText(/Thank you, Asha/).isVisible();
    if (!sent || !thanks) throw new Error('no sent state');
    await c.getByRole('button', { name: 'Send another brief' }).click(); await page.waitForTimeout(800);
    if ((await c.getByLabel('Your name').inputValue()) !== '') throw new Error('form not reset');
    return `POST /__forms.html with form-name=brief and all fields (reply=${p.get('reply')}); "Thank you, Asha" shown; Send another resets`;
  });
  await check('NF-03', 'Netlify: failed send keeps the brief', prof, async (page) => {
    await page.route('**/__forms.html', (route) => route.request().method() === 'POST' ? route.fulfill({ status: 500, body: 'error' }) : route.continue());
    const c = await fill(page); await c.getByRole('button', { name: 'Send my brief' }).click(); await page.waitForTimeout(1200);
    if (!(await c.getByText('Not sent yet').isVisible())) throw new Error('no failed state');
    if (!/could not send/i.test(await c.getByRole('alert').innerText())) throw new Error('no alert');
    if (!/Rao Ceramics/.test(await c.locator('pre').innerText())) throw new Error('brief lost');
    await c.getByRole('button', { name: 'Edit and try again' }).click(); await page.waitForTimeout(700);
    if ((await c.getByLabel('Business name').inputValue()) !== 'Rao Ceramics') throw new Error('fields lost on edit');
    return 'server error: "Not sent yet" alert, brief kept to copy; Edit keeps the typed fields';
  });
  await check('NF-04', 'Netlify: validation still blocks bad input', prof, async (page) => {
    let posted = false; await page.route('**/__forms.html', (route) => { if (route.request().method() === 'POST') posted = true; return route.continue(); });
    await page.goto(BASE + '/#contact', { waitUntil: 'networkidle' }); await page.waitForTimeout(1000);
    await page.locator('#contact').getByRole('button', { name: 'Send my brief' }).click(); await page.waitForTimeout(500);
    if (posted) throw new Error('posted an empty form');
    if (!(await page.locator('#contact [aria-invalid="true"]').count())) throw new Error('no errors');
    const trapVisible = await page.locator('#contact input[name="bot-field"]').isVisible();
    if (trapVisible) throw new Error('honeypot visible');
    return 'empty submit: field errors, nothing posted; honeypot field hidden';
  });
}
await b.close();
fs.writeFileSync('netlify-form-results.json', JSON.stringify({ base: BASE, at: new Date().toISOString(), results: out }, null, 1));
for (const r of out) console.log(r.result, r.id, r.profile, '|', r.actual);
console.log(`${out.length} runs: ${out.filter((r) => r.result === 'PASS').length} pass, ${out.filter((r) => r.result === 'FAIL').length} fail`);
