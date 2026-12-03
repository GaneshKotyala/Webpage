import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CONCEPTS } from '../data/studio';
import { Img } from '../lib/Img';
import { Reveal, ease } from '../lib/motion';
import { useFonts } from '../lib/useFonts';

const BRAND_TEXT = encodeURIComponent('0123456789NoteATELIER09SolèneTableVerdureKRONOSR.NairArchitectsQuiettailoring,madetolast.Seasonalplates,slowevenings.Hair,groomingandcalm.Engineeredlistening.Buildingsoflightandrestraint.');

export function Showcase() {
  useFonts(
    [
      'Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400',
      'Fraunces:ital,opsz,wght@0,9..144,300;1,9..144,300',
      'Cormorant:ital,wght@0,400;1,400',
      'Space+Grotesk:wght@400;500',
      'Archivo:wght@500;700',
    ]
      .map((f) => `${f}&text=${BRAND_TEXT}`)
      .join('|'),
  );
  const [i, setI] = useState(0);
  const c = CONCEPTS[i];

  return (
    <section id="showcase" className="bg-paper py-28 lg:py-40">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="label text-ink-mute">Industry concepts</p>
          </Reveal>
          <div className="lg:col-span-9">
            <Reveal>
              <h2 className="h-display text-[clamp(2.8rem,6vw,6rem)]">
                Five businesses. <em className="text-taupe-deep">Five identities.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[52ch] text-[16px] leading-relaxed text-ink-soft">
                To show range rather than describe it, we designed five complete websites for fictional businesses. Each has
                its own typography, colour, layout and working features. None of them share a template.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          {/* selector */}
          <div role="tablist" aria-label="Industry concepts" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
            {CONCEPTS.map((x, idx) => {
              const on = idx === i;
              return (
                <button
                  key={x.slug}
                  role="tab"
                  id={`tab-${x.slug}`}
                  aria-selected={on}
                  aria-controls="concept-panel"
                  onClick={() => setI(idx)}
                  onMouseEnter={() => setI(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') setI((i + 1) % CONCEPTS.length);
                    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') setI((i - 1 + CONCEPTS.length) % CONCEPTS.length);
                  }}
                  className={`group relative shrink-0 border px-5 py-4 text-left transition-colors duration-500 lg:border-0 lg:border-b lg:border-line lg:px-0 lg:py-6 ${
                    on ? 'border-ink bg-ink text-ivory lg:bg-transparent lg:text-ink' : 'border-line text-ink-soft hover:text-ink'
                  }`}
                >
                  <span className="label block opacity-70">0{idx + 1} — {x.industry}</span>
                  <span className="mt-2 block whitespace-nowrap text-[1.5rem] leading-none lg:text-[2rem]" style={{ fontFamily: x.theme.font }}>
                    {x.brand}
                  </span>
                  <span
                    className={`absolute bottom-[-1px] left-0 hidden h-px bg-ink transition-all duration-700 ease-out lg:block ${on ? 'w-full' : 'w-0'}`}
                  />
                </button>
              );
            })}
          </div>

          {/* viewer */}
          <div id="concept-panel" role="tabpanel" aria-labelledby={`tab-${c.slug}`} className="lg:col-span-8">
            <div className="overflow-hidden rounded-[6px] shadow-[0_40px_80px_-40px_rgba(28,27,25,0.45)] ring-1 ring-ink/10">
              <div className="flex h-9 items-center gap-3 bg-[#E9E5DE] px-4">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                </span>
                <span className="mx-auto truncate rounded-full bg-paper px-4 py-0.5 font-mono text-[11px] text-ink-soft">
                  pixelforge.studio{c.path}
                </span>
              </div>
              <div className="relative aspect-[4/5] sm:aspect-[16/11]" style={{ background: c.theme.bg, color: c.theme.fg }}>
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={c.slug}
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease }}
                  >
                    <Img name={c.image} alt={c.imageAlt} sizes="(min-width:1024px) 60vw, 100vw" className="absolute inset-0 h-full w-full" />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${c.theme.bg}00 35%, ${c.theme.bg}E6 100%)` }} />
                    <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-5 text-[11px] uppercase tracking-[0.2em]" style={{ color: c.theme.fg }}>
                      <span className="hidden sm:inline">Menu</span>
                      <span className="text-[15px] tracking-[0.25em]" style={{ fontFamily: c.theme.font }}>{c.brand}</span>
                      <span className="hidden sm:inline">Enquire</span>
                    </div>
                    <motion.div
                      className="absolute inset-x-0 bottom-0 p-6 sm:p-10"
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.9, ease, delay: 0.15 }}
                    >
                      <p className="text-[clamp(2rem,5vw,4.2rem)] leading-[0.98]" style={{ fontFamily: c.theme.font, color: c.theme.fg }}>
                        {c.tagline}
                      </p>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="max-w-[56ch] text-[15px] leading-relaxed text-ink-soft">{c.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {c.features.map((f) => (
                    <li key={f} className="rounded-full border border-line px-3 py-1 text-[12px] text-ink-soft">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Link to={c.path} className="btn-ink shrink-0">
                Open {c.brand} <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
