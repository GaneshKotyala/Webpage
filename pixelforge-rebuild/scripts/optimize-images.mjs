// Downloads the curated Unsplash photographs (Unsplash License) and converts every
// image, including the supplied ZIP assets, into responsive WebP renditions.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'scripts/assets.json'), 'utf8'));
const rawDir = path.join(root, 'assets-src');
const outDir = path.join(root, 'public/img');
const suppliedDir = path.resolve(root, '../pixelforge-website/pixelforge-website/public/images');
fs.mkdirSync(rawDir, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });
const WIDTHS = [640, 1280, 1920];
const meta = {};

async function emit(name, input) {
  const img = sharp(input);
  const { width, height } = await img.metadata();
  meta[name] = { w: width, h: height };
  for (const w of WIDTHS) {
    const target = Math.min(w, width);
    await sharp(input).resize({ width: target }).webp({ quality: 74, effort: 5 }).toFile(path.join(outDir, `${name}-${w}.webp`));
  }
}

for (const [name, id] of Object.entries(manifest.unsplash)) {
  const raw = path.join(rawDir, `${name}.jpg`);
  if (!fs.existsSync(raw)) {
    const res = await fetch(`https://images.unsplash.com/${id}?w=2200&q=85&fm=jpg`);
    if (!res.ok) throw new Error(`${name}: ${res.status}`);
    fs.writeFileSync(raw, Buffer.from(await res.arrayBuffer()));
  }
  await emit(name, raw);
  process.stdout.write('.');
}
for (const [name, [file, crop]] of Object.entries(manifest.supplied)) {
  let buf = fs.readFileSync(path.join(suppliedDir, file));
  if (crop) buf = await sharp(buf).extract(crop).toBuffer();
  await emit(name, buf);
}
fs.writeFileSync(path.join(root, 'src/data/image-meta.json'), JSON.stringify(meta, null, 1));
console.log('\nimages:', Object.keys(meta).length);
