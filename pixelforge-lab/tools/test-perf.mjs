import { chromium } from 'playwright';
const b = await chromium.launch();
for (const [label, vp, mobile, cpu, net] of [['mobile, 4x CPU, fast 4G', { width: 390, height: 844 }, true, 4, { down: 9e6 / 8, up: 1.5e6 / 8, lat: 60 }], ['desktop, no throttling', { width: 1440, height: 900 }, false, 1, null]]) {
  const ctx = await b.newContext({ viewport: vp, isMobile: mobile, hasTouch: mobile });
  const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
  if (net) { await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: net.lat, downloadThroughput: net.down, uploadThroughput: net.up }); }
  await p.addInitScript(() => {
    window.__m = { lcp: 0, cls: 0, lt: 0, lcpEl: '' };
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.__m.lcp = e.startTime; window.__m.lcpEl = (e.element?.tagName || '') + ' ' + (e.element?.id || e.element?.className || '').toString().slice(0, 40); } }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__m.cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__m.lt += Math.max(0, e.duration - 50); }).observe({ type: 'longtask', buffered: true });
  });
  await p.goto('http://localhost:5181/', { waitUntil: 'load' });
  await p.waitForTimeout(6000);
  const m = await p.evaluate(() => ({ ...window.__m, fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime, kb: Math.round(performance.getEntriesByType('resource').reduce((a, r) => a + r.transferSize, 0) / 1024) }));
  console.log(label, JSON.stringify({ FCP: Math.round(m.fcp), LCP: Math.round(m.lcp), lcpEl: m.lcpEl, CLS: m.cls.toFixed(3), TBT_approx: Math.round(m.lt), transferKB: m.kb }));
  await ctx.close();
}
await b.close();
