import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { conceptPath } from '../lib/routes';
import { WORK, type Work as W } from '../data/content';
import { Shot } from '../lib/shot';
import { useReduced } from '../lib/motion';
import { SectionLabel } from './Studio';

function Browser({ w, priority }: { w: W; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[6px] bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)] ring-1 ring-black/10">
      <div className="flex h-7 items-center gap-1.5 border-b border-black/10 bg-[#F4F3F0] px-3" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-black/15" /><span className="h-2 w-2 rounded-full bg-black/15" /><span className="h-2 w-2 rounded-full bg-black/15" />
        <span className="ml-3 truncate font-mono text-[11px] text-black/60">{conceptPath(w.id)}</span>
      </div>
      <Shot name={w.shot} alt={`${w.brand} concept site, desktop view`} sizes="(min-width:1024px) 52vw, 92vw" priority={priority} className="block aspect-[16/10] w-full object-cover object-top" />
    </div>
  );
}

function Phone({ w }: { w: W }) {
  return (
    <div className="w-[clamp(110px,11vw,170px)] overflow-hidden rounded-[18px] bg-black p-[5px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]">
      <Shot name={w.mobile} alt={`${w.brand} concept site on a phone`} sizes="170px" className="block aspect-[390/844] w-full rounded-[13px] object-cover object-top" />
    </div>
  );
}

function Panel({ w, i }: { w: W; i: number }) {
  return (
    <article
      aria-labelledby={`w-${w.id}`}
      className="relative flex shrink-0 flex-col gap-8 overflow-hidden px-[clamp(20px,3vw,48px)] py-[clamp(24px,3vw,44px)] lg:h-[min(62vh,620px)] lg:w-[min(80vw,1240px)] lg:flex-row lg:items-center lg:gap-[4vw]"
      style={{ background: w.bg, color: w.fg }}
    >
      <div className="flex flex-col lg:h-full lg:w-[30%] lg:justify-between">
        <div>
          <p className="mono opacity-80">{String(i + 1).padStart(2, '0')} / {String(WORK.length).padStart(2, '0')} — {w.industry}</p>
          <h3 id={`w-${w.id}`} className="mt-4 text-[clamp(34px,4vw,64px)] font-[720] leading-[0.95] tracking-[-0.035em]" style={{ fontVariationSettings: "'wdth' 110" }}>{w.brand}</h3>
          <p className="mt-4 max-w-[26rem] text-[15px] leading-relaxed opacity-80">{w.line}</p>
        </div>
        <div className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {w.built.map((b) => (
              <li key={b} className="rounded-full px-3 py-1 text-[12px]" style={{ boxShadow: `inset 0 0 0 1px ${w.fg}33` }}>{b}</li>
            ))}
          </ul>
          <Link to={conceptPath(w.id)} className="group mt-6 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium">
            <span className="u-link">Open the {w.brand} site</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <p className="mono mt-5 opacity-75">Fictional brand · concept, not client work</p>
        </div>
      </div>
      <Link to={conceptPath(w.id)} tabIndex={-1} aria-hidden="true" className="relative block transition-transform duration-500 hover:-translate-y-1 lg:w-[64%] lg:max-w-[calc((62vh-90px)*1.6)]">
        <Browser w={w} priority={i === 0} />
        <div className="absolute -bottom-4 right-4 hidden sm:block lg:-bottom-8 lg:right-[-1vw]"><Phone w={w} /></div>
      </Link>
    </article>
  );
}

function Card({ w, i }: { w: W; i: number }) {
  return (
    <article aria-labelledby={`wc-${w.id}`} className="flex w-[84vw] max-w-[440px] shrink-0 snap-start flex-col overflow-hidden rounded-[10px]" style={{ background: w.bg, color: w.fg }}>
      <Link to={conceptPath(w.id)} tabIndex={-1} aria-hidden="true" className="relative block px-4 pt-4">
        <div className="overflow-hidden rounded-[6px] ring-1 ring-black/10">
          <Shot name={w.shot} alt={`${w.brand} concept site, desktop view`} sizes="84vw" priority={i === 0} className="block aspect-[16/11] w-full object-cover object-top" />
        </div>
        <div className="absolute -bottom-6 right-6 w-[26%] overflow-hidden rounded-[12px] bg-black p-[3px] shadow-[0_20px_40px_-14px_rgba(0,0,0,.6)]">
          <Shot name={w.mobile} alt="" sizes="120px" className="block aspect-[390/700] w-full rounded-[9px] object-cover object-top" />
        </div>
      </Link>
      <div className="flex flex-1 flex-col px-5 pb-5 pt-5">
        <p className="mono !text-[11px] opacity-75">{String(i + 1).padStart(2, '0')} / {String(WORK.length).padStart(2, '0')} · {w.industry}</p>
        <h3 id={`wc-${w.id}`} className="mt-2 max-w-[70%] text-[30px] font-[720] leading-[0.95] tracking-[-0.035em]" style={{ fontVariationSettings: "'wdth' 108" }}>{w.brand}</h3>
        <p className="mt-3 text-[14px] leading-relaxed opacity-80">{w.line}</p>
        <Link to={conceptPath(w.id)} className="mt-auto inline-flex min-h-[44px] items-center gap-2 pt-3 text-[14px] font-medium">
          Open the {w.brand} site <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function Carousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const onScroll = () => {
    const el = ref.current!; const card = el.firstElementChild as HTMLElement | null;
    if (card) setAt(Math.min(WORK.length - 1, Math.round(el.scrollLeft / (card.offsetWidth + 12))));
  };
  return (
    <>
      <div ref={ref} onScroll={onScroll} data-carousel className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[var(--pad)] px-[var(--pad)] pb-2">
        {WORK.map((w, i) => <Card key={w.id} w={w} i={i} />)}
      </div>
      <div className="wrap mt-5 flex items-center gap-3" aria-hidden="true">
        <span className="font-mono text-[11px]">{String(at + 1).padStart(2, '0')}</span>
        <div className="flex flex-1 gap-1.5">
          {WORK.map((w, i) => <span key={w.id} className={`h-[3px] flex-1 transition-colors duration-300 ${i === at ? 'bg-ember' : i < at ? 'bg-ink/50' : 'bg-ink/15'}`} />)}
        </div>
        <span className="font-mono text-[11px] text-graphite">Swipe</span>
      </div>
    </>
  );
}

export default function Work() {
  const reduced = useReduced();
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 1024px)').matches);
  const pin = !reduced && wide;
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [active, setActive] = useState(0);

  useEffect(() => { const m = window.matchMedia('(min-width: 1024px)'); const on = () => setWide(m.matches); m.addEventListener('change', on); return () => m.removeEventListener('change', on); }, []);
  useLayoutEffect(() => {
    if (!pin) return;
    const measure = () => setDist(Math.max(0, track.current!.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure); ro.observe(track.current!);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [pin]);

  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(WORK.length - 1, Math.round(v * (WORK.length - 1)))));

  const header = (
    <div className="wrap grid gap-y-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-3"><SectionLabel no="03">Selected work</SectionLabel></div>
      <h2 id="work-title" className="display text-[clamp(40px,6vw,96px)] lg:col-span-6" style={{ fontVariationSettings: "'wdth' 112" }}>
        Five industries. <span className="serif-i font-[340]">All working.</span>
      </h2>
      <p className="max-w-[24rem] text-[15px] leading-relaxed text-graphite lg:col-span-3">
        We have not invented clients. These are concept sites we designed and built end to end, each for a different kind of business, each fully functional.
      </p>
    </div>
  );

  return (
    <section id="work" aria-labelledby="work-title" className="pb-[clamp(96px,12vw,180px)]">
      {pin ? (
        <div ref={outer} style={{ height: `calc(100vh + ${dist}px)` }} className="relative">
          <div className="sticky top-0 flex h-screen flex-col justify-center gap-[3vh] overflow-hidden pt-[68px]">
            {header}
            <motion.div ref={track} data-track style={{ x }} className="flex w-max gap-6 pl-[var(--pad)] pr-[var(--pad)]">
              {WORK.map((w, i) => <Panel key={w.id} w={w} i={i} />)}
            </motion.div>
            <div className="wrap flex items-center gap-4" aria-hidden="true">
              <span className="font-mono text-[11px]">{String(active + 1).padStart(2, '0')}</span>
              <div className="relative h-px flex-1 bg-ink/15"><motion.div className="absolute inset-y-0 left-0 -top-px h-[3px] bg-ember" style={{ width: bar }} /></div>
              <span className="font-mono text-[11px] text-graphite">{String(WORK.length).padStart(2, '0')}</span>
            </div>
          </div>
        </div>
      ) : (
        <>
          {header}
          <Carousel />
        </>
      )}
    </section>
  );
}
