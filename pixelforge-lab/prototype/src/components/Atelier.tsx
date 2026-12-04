import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ATELIER_STEPS } from '../data/content';
import { Shot } from '../lib/shot';
import { ease, useReduced } from '../lib/motion';
import { useFitSize } from '../lib/fit';
import { SectionLabel } from './Studio';

const ORDER = 'Hello ATELIER 09, I would like to order:\n\n• Camel Wrap Coat (A09-W03) — Camel, size S × 1\n\nPlease confirm availability and delivery. Thank you.';
const DWELL = 5200;

function OrderCard() {
  return (
    <div className="flex h-full items-center justify-center bg-[#E9E4DB] p-6">
      <div className="w-full max-w-[340px] overflow-hidden rounded-[22px] bg-[#16140F] p-[6px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5)]">
        <div className="rounded-[17px] bg-[#F4F1EC]">
          <div className="flex items-center gap-3 border-b border-black/10 px-4 py-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#16140F] font-serif text-[11px] text-[#F4F1EC]">09</span>
            <div><p className="text-[13px] font-semibold leading-tight">ATELIER 09</p><p className="text-[11px] text-black/50">Shop number</p></div>
          </div>
          <div className="min-h-[260px] space-y-3 p-4">
            <p className="mx-auto w-fit rounded-full bg-black/5 px-3 py-1 text-[11px] text-black/50">Message ready to send</p>
            <p className="ml-auto max-w-[88%] whitespace-pre-line rounded-[14px] rounded-br-[4px] bg-white px-3.5 py-3 text-[13px] leading-[1.45] shadow-sm">{ORDER}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Atelier() {
  const reduced = useReduced();
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(!reduced);
  const sec = useRef<HTMLElement>(null);
  const inView = useInView(sec, { amount: 0.35 });
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const title = useRef<HTMLHeadingElement>(null);
  const titleSize = useFitSize(title, { wdth: 125, max: 270, fill: 0.99 });
  const { scrollYProgress } = useScroll({ target: sec, offset: ['start end', 'start start'] });
  const wdth = useTransform(scrollYProgress, [0, 1], [62, 125]);
  const fvs = useTransform(wdth, (v) => `'wdth' ${v.toFixed(1)}`);

  useEffect(() => {
    if (!auto || !inView || reduced) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % ATELIER_STEPS.length), DWELL);
    return () => clearTimeout(t);
  }, [auto, inView, step, reduced]);

  const choose = (i: number) => { setAuto(false); setStep(i); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = ATELIER_STEPS.length;
    const k = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
    if (k < 0) return;
    e.preventDefault(); choose(k); tabs.current[k]?.focus();
  };
  const cur = ATELIER_STEPS[step];

  return (
    <section ref={sec} id="atelier" aria-labelledby="atelier-title" className="overflow-hidden bg-bone pb-[clamp(80px,10vw,150px)] pt-[clamp(72px,9vw,130px)]">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionLabel no="04">Featured concept</SectionLabel>
          <p className="mono text-graphite">Fashion · e-commerce · fictional brand</p>
        </div>
        <h2 ref={title} id="atelier-title" style={titleSize ? { fontSize: titleSize } : undefined} className="mt-6 whitespace-nowrap text-[clamp(40px,11vw,200px)] font-[300] leading-[0.82] tracking-[-0.055em]">
          <motion.span className="block" style={{ fontVariationSettings: reduced ? "'wdth' 100" : fvs }}>ATELIER 09</motion.span>
        </h2>
        <div className="mt-8 grid gap-y-6 lg:grid-cols-12">
          <p className="text-[clamp(22px,2.4vw,34px)] leading-[1.15] tracking-[-0.02em] lg:col-span-6">
            A storefront from first glance to finished order. <span className="serif-i">The kind of shop a small label can run from a phone.</span>
          </p>
          <p className="max-w-[28rem] text-[15px] leading-relaxed text-graphite lg:col-span-4 lg:col-start-9">
            Fourteen products, four collections, size guidance and a bag that survives a closed tab. Orders arrive on WhatsApp, already written, so there is no payment gateway to set up on day one.
          </p>
          <div className="lg:col-span-4 lg:col-start-9">
            <Link to="/concepts/atelier-09" className="btn btn-ink group">
              Open the ATELIER 09 shop <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-[clamp(40px,6vw,80px)] grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div role="tablist" aria-label="ATELIER 09 shopping flow" aria-orientation="vertical" className="flex gap-2 overflow-x-auto no-scrollbar lg:col-span-4 lg:flex-col lg:gap-0">
            {ATELIER_STEPS.map((s, i) => {
              const on = i === step;
              return (
                <button
                  key={s.k}
                  ref={(el) => { tabs.current[i] = el; }}
                  role="tab"
                  id={`at-tab-${i}`}
                  aria-selected={on}
                  aria-controls="at-stage"
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`relative shrink-0 text-left transition-colors lg:border-t lg:border-ink/15 lg:py-6 ${on ? 'text-ink' : 'text-ink/[0.66] hover:text-ink'}`}
                >
                  <span className={`flex items-baseline gap-4 rounded-full px-4 py-2 lg:rounded-none lg:p-0 lg:ring-0 ${on ? 'ring-1 ring-inset ring-ink' : ''}`}>
                    <span className="font-mono text-[11px]">0{i + 1}</span>
                    <span className="text-[17px] font-semibold lg:text-[clamp(28px,2.6vw,40px)] lg:font-[650] lg:tracking-[-0.03em]" style={{ fontVariationSettings: `'wdth' ${on ? 118 : 90}`, transition: 'font-variation-settings .6s var(--ease)' }}>{s.k}</span>
                  </span>
                  <span className={`mt-2 hidden pl-[calc(11px+1.6rem)] text-[14px] text-graphite lg:block ${on ? '' : 'opacity-0'}`}>{s.t}</span>
                  {on && auto && inView && !reduced && (
                    <motion.span key={`p${step}`} className="absolute left-0 top-[-1px] hidden h-[2px] bg-ember lg:block" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: DWELL / 1000, ease: 'linear' }} />
                  )}
                </button>
              );
            })}
          </div>
          <div id="at-stage" role="tabpanel" aria-labelledby={`at-tab-${step}`} className="relative lg:col-span-8">
            <p className="mb-3 text-[14px] text-graphite lg:hidden">{cur.t}</p>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-[#E9E4DB] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.35)] ring-1 ring-black/10">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={cur.k}
                  className="absolute inset-0"
                  initial={{ clipPath: 'inset(0 0 0 100%)' }}
                  animate={{ clipPath: 'inset(0 0 0 0%)' }}
                  exit={{ opacity: 0.6 }}
                  transition={{ duration: 0.9, ease }}
                >
                  {cur.shot === 'atelier-order' ? <OrderCard /> : (
                    <Shot name={cur.shot} alt={`ATELIER 09 concept: ${cur.t.toLowerCase()}`} sizes="(min-width:1024px) 60vw, 92vw" className="h-full w-full object-cover object-top" />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
