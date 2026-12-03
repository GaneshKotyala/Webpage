// Converts captured concept screens (assets-src/*.png) into responsive WebP in public/shots/.
// Long screens are stitched from viewport frames listed in *.parts.json.
import sharp from 'sharp';
import fs from 'node:fs';
const SRC = 'assets-src', OUT = 'public/shots';
fs.mkdirSync(OUT, { recursive: true });
const meta = {};
async function emit(name, input, widths, quality = 78) {
  const m = await sharp(input).metadata();
  meta[name] = { w: m.width, h: m.height, widths: [] };
  for (const w of widths) {
    if (w > m.width) continue;
    await sharp(input).resize({ width: w }).webp({ quality, effort: 5 }).toFile(`${OUT}/${name}-${w}.webp`);
    meta[name].widths.push(w);
  }
}
for (const f of fs.readdirSync(SRC)) {
  if (f.endsWith('.parts.json')) {
    const name = f.replace('.parts.json', '');
    const parts = JSON.parse(fs.readFileSync(`${SRC}/${f}`, 'utf8'));
    const ms = await Promise.all(parts.map((p) => sharp(p.f).metadata()));
    const W = ms[0].width, H = parts[parts.length - 1].y + ms[ms.length - 1].height;
    const comp = parts.map((p) => ({ input: p.f, left: 0, top: p.y }));
    const buf = await sharp({ create: { width: W, height: H, channels: 3, background: '#fff' } }).composite(comp).png().toBuffer();
    await emit(name, buf, [720, 1200], 74);
  } else if (/^[a-z]+-[a-z]+\.png$/.test(f)) {
    const name = f.replace('.png', '');
    const mobile = name.endsWith('-m');
    await emit(name, `${SRC}/${f}`, mobile ? [390, 780, 1170] : [960, 1600, 2400]);
  }
}
fs.writeFileSync('src/data/shots.json', JSON.stringify(meta, null, 1));
console.log(Object.keys(meta).length, 'images');
