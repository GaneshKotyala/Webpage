import sharp from 'sharp';
import fs from 'node:fs';
const [dir, out, prefixes] = process.argv.slice(2);
const names = [...new Set(fs.readdirSync(dir).filter((f) => f.endsWith('-640.webp')).map((f) => f.replace('-640.webp', '')))].filter((n) => prefixes.split(',').some((p) => n.startsWith(p))).sort();
const W = 220, H = 220, C = 7;
const tiles = await Promise.all(names.map(async (n) => {
  const img = await sharp(`${dir}/${n}-640.webp`).resize(W, H - 22, { fit: 'cover' }).toBuffer();
  const label = Buffer.from(`<svg width="${W}" height="22"><rect width="100%" height="100%" fill="#111"/><text x="6" y="15" font-size="13" font-family="Arial" fill="#fff">${n}</text></svg>`);
  return sharp({ create: { width: W, height: H, channels: 3, background: '#111' } }).composite([{ input: img, top: 0, left: 0 }, { input: label, top: H - 22, left: 0 }]).png().toBuffer();
}));
const rows = Math.ceil(tiles.length / C);
await sharp({ create: { width: C * (W + 4), height: rows * (H + 4), channels: 3, background: '#444' } }).composite(tiles.map((t, i) => ({ input: t, left: (i % C) * (W + 4), top: Math.floor(i / C) * (H + 4) }))).jpeg({ quality: 72 }).toFile(out);
console.log(names.length);
