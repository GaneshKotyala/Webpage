import sharp from 'sharp';
// usage: node scripts/sheet.mjs out.jpg cols cellW file1 file2 ...
const [,, out, cols, cellW, ...files] = process.argv;
const W = +cellW; const C = +cols;
const cells = await Promise.all(files.map(async (f) => { const img = sharp(f).resize({ width: W }); const buf = await img.jpeg().toBuffer(); const m = await sharp(buf).metadata(); return { buf, h: m.height }; }));
const rowH = []; for (let i = 0; i < cells.length; i += C) rowH.push(Math.max(...cells.slice(i, i + C).map((c) => c.h)));
const H = rowH.reduce((a, b) => a + b + 8, 0);
let y = 0; const comp = [];
for (let r = 0; r < rowH.length; r++) { for (let c = 0; c < C; c++) { const cell = cells[r * C + c]; if (cell) comp.push({ input: cell.buf, left: c * (W + 8), top: y }); } y += rowH[r] + 8; }
await sharp({ create: { width: C * (W + 8), height: H, channels: 3, background: '#888' } }).composite(comp).jpeg({ quality: 70 }).toFile(out);
