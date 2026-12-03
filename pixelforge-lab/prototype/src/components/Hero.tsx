import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import ForgeCanvas from './ForgeCanvas';
import { shotSrc } from '../lib/shot';
import { ease, useReduced } from '../lib/motion';
import { SERVICES } from '../data/content';

const STAGE = [
  { id: 'solene', brand: 'Solène Table', industry: 'Restaurant', desk: 'solene-home', mob: 'solene-m' },
  { id: 'kronos', brand: 'KRONOS', industry: 'Electronics', desk: 'kronos-home', mob: 'kronos-m' },
  { id: 'atelier', brand: 'ATELIER 09', industry: 'Fashion storefront', desk: 'atelier-product', mob: 'atelier-m' },
];

function useNarrow() {
  const q = '(max-width: 767px)';
  const [n, setN] = useState(() => window.matchMedia(q).matches);
  useEffect(() => { const m = window.matchMedia(q); const on = () => setN(m.matches); m.addEventListener('change', on); return () => m.removeEventListener('change', on); }, []);
  return n;
}

const line = { hidden: { y: '105%' }, show: (i: number) => ({ y: '0%', transition: { delay: 0.1 + i * 0.12, duration: 1.1, ease } }) };

export default function Hero() {
  const reduced = useReduced();
  const narrow = useNarrow();
  const [idx, setIdx] = useState(0);
  const [touch] = useState(() => window.matchMedia('(hover: none)').matches);
  const s = STAGE[idx];
  const src = shotSrc(narrow ? s.mob : s.desk, narrow ? 780 : 1600);

  return (
    <section id="top" aria-labelledby="hero-title" className="relative pt-[68px]">
      <div className="wrap pt-[clamp(24px,4.5vh,56px)]">
        <motion.p className="mono flex items-center gap-3 text-graphite" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <span className="inline-block h-[7px] w-[7px] bg-ember" aria-hidden="true" />
          Design &amp; development studio — for businesses across India
        </motion.p>

        <div className="mt-5 grid items-end gap-x-10 gap-y-8 lg:grid-cols-12">
          <h1 id="hero-title" aria-label="Websites that work for a living." className="display text-[clamp(52px,7.4vw,132px)] lg:col-span-8">
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span
                className="block"
                variants={line}
                custom={0}
                initial={reduced ? false : 'hidden'}
                animate="show"
                style={{ fontVariationSettings: "'wdth' 125" }}
              >
                <motion.span
                  className="inline-block"
                  initial={reduced ? false : { fontVariationSettings: "'wdth' 62" }}
                  animate={{ fontVariationSettings: "'wdth' 125" }}
                  transition={{ delay: 0.25, duration: 1.6, ease }}
                >
                  Websites
                </motion.span>
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span className="block" variants={line} custom={1} initial={reduced ? false : 'hidden'} animate="show" style={{ fontVariationSettings: "'wdth' 100" }}>
                that work
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span className="serif-i block font-[330] tracking-[-0.035em]" variants={line} custom={2} initial={reduced ? false : 'hidden'} animate="show">
                for a living.
              </motion.span>
            </span>
          </h1>
          <div className="lg:col-span-4 lg:pb-[1.2vw]">
            <p className="max-w-[30rem] text-[17px] leading-[1.55] text-graphite">
              PixelForge designs and builds websites, online stores and landing pages for small and growing businesses. Fast on a phone, connected to WhatsApp, and yours to keep.
            </p>
            <motion.div className="mt-7 flex flex-wrap items-center gap-3" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8, ease }}>
              <a href="#contact" className="btn btn-ink group">
                Start a project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a href="#work" className="btn btn-ghost">See the work</a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* The stage: a real concept site, forged from pixels */}
      <motion.div
        className="wrap mt-[clamp(24px,4vh,44px)]"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <figure>
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-bone sm:aspect-[16/9] md:aspect-[16/7]">
            <ForgeCanvas src={src} reduced={reduced} label={`${s.brand}, a ${s.industry.toLowerCase()} concept site designed and built by PixelForge`} />
            <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 bg-paper/90 px-2.5 py-1.5 backdrop-blur-sm" aria-hidden="true">
              <span className="h-1.5 w-1.5 bg-ember" />
              <span className="mono !text-[10px]">{reduced ? 'Concept site' : touch ? 'Drag across to refine' : 'Move across to refine'}</span>
            </div>
          </div>
          <figcaption className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div role="group" aria-label="Choose a concept to show" className="flex flex-wrap gap-x-6 gap-y-2">
              {STAGE.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={i === idx}
                  onClick={() => setIdx(i)}
                  className={`group flex items-baseline gap-2 py-1 text-left transition-colors ${i === idx ? 'text-ink' : 'text-graphite hover:text-ink'}`}
                >
                  <span className="font-mono text-[10px]">0{i + 1}</span>
                  <span className="relative text-[14px] font-medium">
                    {c.brand}
                    <span className={`absolute -bottom-0.5 left-0 h-[2px] bg-ember transition-[width] duration-500 ${i === idx ? 'w-full' : 'w-0 group-hover:w-1/3'}`} />
                  </span>
                  <span className="hidden text-[13px] text-graphite xs:inline">{c.industry}</span>
                </button>
              ))}
            </div>
            <p className="mono text-graphite">Concept sites, not client work</p>
          </figcaption>
        </figure>
      </motion.div>

      <nav aria-label="Services" className="wrap mt-14 hidden border-t border-ink/15 lg:block">
        <ul className="flex items-stretch justify-between">
          {SERVICES.map((sv) => (
            <li key={sv.id}>
              <a href={`#svc-${sv.id}`} className="group flex items-center gap-2 py-4 text-[14px] text-graphite transition-colors hover:text-ink">
                <span className="font-mono text-[10px]">{sv.no}</span> {sv.title}
                <ArrowDownRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
