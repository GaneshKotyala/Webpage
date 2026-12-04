// Where each photograph is referenced in the source (file and line), for IMAGE_AUDIT.md.
import fs from 'node:fs'; import path from 'node:path';
const root = 'G:/website/pixelforge-lab/prototype/src';
const meta = JSON.parse(fs.readFileSync(root + '/concepts/data/image-meta.json', 'utf8'));
const files = []; (function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : /\.(tsx?|json)$/.test(f) && !f.includes('image-meta') && files.push(p); } })(root);
const out = {};
for (const k of Object.keys(meta)) {
  out[k] = { px: `${meta[k].w}x${meta[k].h}`, uses: [] };
  for (const f of files) fs.readFileSync(f, 'utf8').split('\n').forEach((l, i) => { if (new RegExp(`['"\`]${k}['"\`]`).test(l)) out[k].uses.push(`${path.relative(root, f).split(path.sep).join('/')}:${i + 1}`); });
}
fs.writeFileSync('G:/website/pixelforge-lab/qa/img-usage.json', JSON.stringify(out, null, 1));
for (const [k, v] of Object.entries(out)) console.log(k.padEnd(18), v.px.padEnd(10), v.uses.length, v.uses.join(' '));
