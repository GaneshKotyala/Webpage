// Regenerates the reference table from probe-all.json + notes.json and inserts it into RESEARCH.md
const fs = require('fs');
const merged = require('./probe-all.json'); const notes = require('./notes.json');
const blocked = (x) => x.ok && x.status === 403;
const rows = merged.map((x, i) => {
  const n = notes[x.id] || {}; const inf = x.info || {}; const sig = inf.signals || {};
  const access = !x.ok ? 'not captured' : blocked(x) ? 'blocked (bot check)' : 'captured';
  const fonts = (inf.fontsLoaded || []).filter((f) => !/fallback|wf_|accessibly/i.test(f)).slice(0, 4).join(', ') || '—';
  const tech = ['gsap', 'scrollTrigger', 'lenis', 'locomotive', 'three', 'barba', 'shopify', 'next', 'nuxt'].filter((k) => sig[k]).concat(inf.bigCanvases ? ['canvas'] : []).concat(inf.videos ? ['video x' + inf.videos] : []).concat(sig.cursorNone ? ['custom cursor?'] : []).join(', ') || '—';
  const has = (s) => fs.existsSync(`shots/${x.id}-${s}.jpg`);
  const shots = ['a:top', 'b:scroll', 'm:mobile'].map((t) => t.split(':')).filter(([s]) => has(s)).map(([s, l]) => `[${l}](shots/${x.id}-${s}.jpg)`).join(' · ') || '—';
  const name = x.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  return `| ${i + 1} | [${name}](${x.url}) | ${x.cat} | ${access} | ${fonts} | ${tech} | ${(n.obs || '').replace(/\|/g, '/')} | ${(n.learn || '').replace(/\|/g, '/')} | ${shots} |`;
});
const ok = merged.filter((x) => x.ok && !blocked(x)).length;
const table = `**${merged.length} sites attempted · ${ok} captured · ${merged.filter(blocked).length} refused automated access (not bypassed).**\n\n| # | Site | Category | Access | Fonts loaded (observed) | Tech signals (observed) | What we saw | Worth learning | Captures |\n|---|---|---|---|---|---|---|---|---|\n` + rows.join('\n');
const md = fs.readFileSync('RESEARCH.md', 'utf8');
fs.writeFileSync('RESEARCH.md', md.replace('{{TABLE}}', table));
console.log('rows', rows.length, 'captured', ok);
