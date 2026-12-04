// Runs after `vite build`. Writes the files that depend on the real domain, which this project does not know yet.
//
//   SITE_URL=https://example.com   absolute link-preview image URL, sitemap.xml, robots.txt pointing at it
//   INDEX=true                     allow search engines (only with SITE_URL; concept pages stay noindex at runtime)
//
// With neither set (the default), the build stays private: `noindex` in the page and `Disallow: /` in robots.txt.
import fs from 'node:fs';

const DIST = new URL('../dist/', import.meta.url);
const site = (process.env.SITE_URL || '').trim().replace(/\/+$/, '');
const index = process.env.INDEX === 'true';
if (site && !/^https:\/\/[^/]+$/.test(site)) throw new Error(`SITE_URL must look like https://example.com, got "${site}"`);
if (index && !site) throw new Error('INDEX=true needs SITE_URL');

const htmlFile = new URL('index.html', DIST);
let html = fs.readFileSync(htmlFile, 'utf8');
if (site) html = html.replace('content="/og.jpg"', `content="${site}/og.jpg"`).replace('<meta property="og:type"', `<meta property="og:url" content="${site}/" />\n    <meta property="og:type"`);
if (index) html = html.replace('<meta name="robots" content="noindex" />', '<meta name="robots" content="index, follow" />');
fs.writeFileSync(htmlFile, html);

// Only the PixelForge pages are listed; the concept sites are fictional brands and are kept out of search.
const robots = index
  ? `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`
  : 'User-agent: *\nDisallow: /\n';
fs.writeFileSync(new URL('robots.txt', DIST), robots);
if (site) {
  fs.writeFileSync(new URL('sitemap.xml', DIST), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc></url>\n</urlset>\n`);
}
console.log(`postbuild: SITE_URL=${site || '(not set)'} INDEX=${index} -> robots.txt ${index ? 'allows' : 'disallows'} crawling${site ? ', sitemap.xml written' : ''}`);
