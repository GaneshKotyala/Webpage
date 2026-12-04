import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';
import ForgeSeam from './ForgeSeam';
import { shotRatio, shotSrc } from '../lib/shot';
import { ease, focusContactForm, useReduced } from '../lib/motion';
import { useMedia } from '../lib/useMedia';
import { conceptPath } from '../lib/routes';
import { SERVICES } from '../data/content';

/** Concepts shown on the hero stage, with facts that are true of each concept site (counted from its source). */
const STAGE = [
  { id: 'kronos', brand: 'KRONOS', industry: 'Electronics', desk: 'kronos-home', mob: 'kronos-m', specs: [['5', 'Models in the range'], ['2–3', 'Compared side by side'], ['1', 'Availability form']] },
  { id: 'atelier', brand: 'ATELIER 09', industry: 'Fashion storefront', desk: 'atelier-product', mob: 'atelier-m', specs: [['14', 'Products'], ['4', 'Collections'], ['1', 'Order message by WhatsApp']] },
  { id: 'solene', brand: 'Solène Table', industry: 'Restaurant', desk: 'solene-home', mob: 'solene-m', specs: [['4', 'Menus by service'], ['1', 'Printable menu'], ['1', 'Table request']] },
  { id: 'verdure', brand: 'Verdure', industry: 'Salon', desk: 'verdure-home', mob: 'verdure-m', specs: [['4', 'Booking steps'], ['1', 'Saved selection'], ['1', 'WhatsApp request']] },
  { id: 'plinth', brand: 'Plinth Architects', industry: 'Architecture portfolio', desk: 'plinth-home', mob: 'plinth-m', specs: [['6', 'Projects indexed'], ['3', 'Project categories'], ['1', 'Commission form']] },
] as const;
const DWELL = 7000;

const line = { hidden: { y: '105%' }, show: (i: number) => ({ y: '0%', transition: { delay: 0.1 + i * 0.12, duration: 1.1, ease } }) };

export default function Hero() {
  const reduced = useReduced();
  const wide = useMedia('(min-width: 768px)');
  const [idx, setIdx] = useState(0);
  const [hover, setHover] = useState(false);
  const [manual, setManual] = useState(false); // the visitor took the controls: stop cycling
  const [play, setPlay] = useState(0);
  const sec = useRef<HTMLElement>(null);
  const inView = useInView(sec, { amount: 0.3 });
  const s = STAGE[idx];
  const cycling = !reduced && inView && !hover && !manual;

  useEffect(() => {
    if (!cycling) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % STAGE.length), DWELL);
    return () => clearTimeout(t);
  }, [idx, cycling]);

  // ember light follows the mouse
  const px = useMotionValue(0.7), py = useMotionValue(0.6);
  const sx = useSpring(px, { stiffness: 60, damping: 18 }), sy = useSpring(py, { stiffness: 60, damping: 18 });
  const glowX = useTransform(sx, (v) => `${v * 100}%`);
  const glowY = useTransform(sy, (v) => `${v * 100}%`);
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || reduced) return;
    const b = sec.current!.getBoundingClientRect();
    px.set((e.clientX - b.left) / b.width);
    py.set((e.clientY - b.top) / b.height);
  };

  const choose = (i: number) => {
    setManual(true);
    if (i === idx) setPlay((n) => n + 1);
    setIdx(i);
  };
  const replay = () => {
    setManual(true);
    setPlay((n) => n + 1);
  };

  const chips = (vertical: boolean) => (
    <div role="group" aria-label="Choose a concept to show" className={vertical ? 'flex flex-col gap-1' : 'no-scrollbar -mx-1 flex min-w-0 flex-1 gap-0.5 overflow-x-auto px-1 xl:gap-1.5'}>
      {STAGE.map((c, i) => {
        const on = i === idx;
        return (
          <button
            key={c.id}
            type="button"
            aria-pressed={on}
            onClick={() => choose(i)}
            className={`relative flex min-h-[44px] shrink-0 items-center overflow-hidden rounded-full text-left text-[13px] leading-tight transition-colors ${vertical ? 'px-3' : 'whitespace-nowrap px-3 xl:px-4'} ${on ? 'bg-paper/10 text-paper' : 'text-paper/70 hover:text-paper'}`}
          >
            <span className="mr-2 font-mono text-[11px] text-paper/60">0{i + 1}</span>
            {c.brand}
            {on && cycling && (
              <span key={`p${idx}`} aria-hidden="true" className="pf-progress absolute bottom-0 left-0 h-[2px] w-full origin-left bg-ember" style={{ animationDuration: `${DWELL}ms` }} />
            )}
          </button>
        );
      })}
    </div>
  );

  const replayBtn = (
    <button type="button" onClick={replay} className="inline-flex shrink-0 min-h-[44px] items-center gap-2 rounded-full px-3 text-[13px] text-paper/75 transition-colors hover:text-paper">
      <RotateCcw className="h-4 w-4" aria-hidden="true" /> Replay
    </button>
  );

  const specs = (
    <dl className="grid grid-cols-3 overflow-hidden rounded-[6px] ring-1 ring-white/10">
      {s.specs.map(([v, k]) => (
        <div key={s.id + k} className="flex flex-col border-r border-white/10 bg-white/[.03] px-3 py-2.5 last:border-0 sm:px-4">
          <dt className="mono order-2 block !text-[11px] leading-snug text-paper/65">{k}</dt>
          <dd className="font-mono text-[15px] text-paper">{v}</dd>
        </div>
      ))}
    </dl>
  );

  const open = (
    <Link to={conceptPath(s.id)} className="group inline-flex min-h-[44px] items-center gap-1.5 text-[14px] text-paper underline-offset-4 hover:underline">
      Open {s.brand} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );

  const alt = `${s.brand}, a ${s.industry.toLowerCase()} concept site designed and built by PixelForge`;

  return (
    <section ref={sec} id="top" data-nav-dark aria-labelledby="hero-title" onPointerMove={onMove} className="hero relative isolate overflow-hidden bg-[#0E0D0C] pt-[68px] text-paper">
      {/* dot grid + ember light that follows the pointer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgba(241,239,234,.16)_1px,transparent_1.2px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-3xl max-lg:!left-[70%] max-lg:!top-[72%]"
        style={{ left: glowX, top: glowY, background: 'radial-gradient(closest-side, rgba(255,79,26,.26), rgba(255,79,26,.06) 60%, transparent)' }}
      />

      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-y-10 pb-12 pt-[clamp(28px,6vh,72px)] lg:min-h-[calc(100svh-68px-53px)] lg:grid-cols-12 lg:gap-x-[4vw] lg:pb-14">
        {/* copy */}
        <div className="[container-type:inline-size] lg:col-span-5">
          <motion.p className="mono flex items-center gap-3 text-paper/70" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <span className="inline-block h-[7px] w-[7px] bg-ember" aria-hidden="true" />
            Design &amp; development studio · India
          </motion.p>
          {/* headline size is a share of this column (cqw): "Websites" at its widest is 4.75em, so it always fits */}
          <h1 id="hero-title" aria-label="Websites that work for a living." className="display mt-6 text-[clamp(44px,18cqw,92px)] !leading-[0.92] md:text-[min(104px,15cqw)] lg:text-[min(124px,18.9cqw)]">
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span className="block" variants={line} custom={0} initial={reduced ? false : 'hidden'} animate="show" style={{ fontVariationSettings: "'wdth' 112" }}>
                <motion.span className="inline-block" initial={reduced ? false : { fontVariationSettings: "'wdth' 62" }} animate={{ fontVariationSettings: "'wdth' 112" }} transition={{ delay: 0.25, duration: 1.6, ease }}>
                  Websites
                </motion.span>
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span className="block" variants={line} custom={1} initial={reduced ? false : 'hidden'} animate="show" style={{ fontVariationSettings: "'wdth' 100" }}>
                that work
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span className="serif-i block font-[330] tracking-[-0.035em] text-ember" variants={line} custom={2} initial={reduced ? false : 'hidden'} animate="show">
                for a living.
              </motion.span>
            </span>
          </h1>
          <p className="mt-6 max-w-[30rem] text-[16px] leading-[1.55] text-paper/75 sm:mt-7 sm:text-[17px]">
            PixelForge designs and builds websites, online stores and landing pages for small and growing businesses. Fast on a phone, connected to WhatsApp, and yours to keep.
          </p>
          <motion.div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8" initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.9, ease }}>
            <a href="#contact" onClick={focusContactForm} className="btn group bg-paper text-ink hover:bg-ember">
              Start a project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a href="#work" className="btn text-paper shadow-[inset_0_0_0_1px_rgba(241,239,234,.3)] hover:shadow-[inset_0_0_0_1px_rgba(241,239,234,1)]">
              See the work
            </a>
          </motion.div>
        </div>

        {/* stage */}
        <motion.figure
          aria-label="Concept sites, from raw pixels to finished page"
          className="relative min-w-0 lg:col-span-7"
          initial={reduced ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1.1, ease }}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
          onPointerLeave={() => setHover(false)}
        >
          {wide ? (
            <>
              <div className="relative pb-[7%] pr-[6%]">
                {/* browser */}
                <div className="overflow-hidden rounded-[10px] bg-[#1A1917] shadow-[0_60px_120px_-40px_rgba(0,0,0,.9),0_0_0_1px_rgba(241,239,234,.09)]">
                  <div className="flex h-9 items-center gap-1.5 border-b border-white/5 px-3" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="ml-3 truncate font-mono text-[11px] text-paper/60">{conceptPath(s.id)}</span>
                  </div>
                  <ForgeSeam key={s.id} name={s.brand} src={shotSrc(s.desk, 1600)} ratio={shotRatio(s.desk)} alt={`${alt}, desktop view`} playKey={`${idx}-${play}`} onInteract={() => setManual(true)} priority cols={72} />
                </div>
                {/* phone: the finished mobile page */}
                <div className="absolute bottom-0 right-0 w-[21%] min-w-[96px] max-w-[180px] overflow-hidden rounded-[clamp(14px,1.6vw,24px)] bg-black p-[clamp(3px,0.35vw,6px)] shadow-[0_40px_80px_-24px_rgba(0,0,0,.95),0_0_0_1px_rgba(241,239,234,.12)]">
                  <div className="relative aspect-[1170/2532] overflow-hidden rounded-[clamp(11px,1.3vw,19px)] bg-[#141311]">
                    <AnimatePresence initial={false}>
                      <motion.img
                        key={s.mob}
                        src={shotSrc(s.mob, 390)}
                        alt={`${s.brand} on a phone`}
                        className="absolute inset-0 h-full w-full object-cover object-top"
                        initial={reduced ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                      />
                    </AnimatePresence>
                  </div>
                </div>
              </div>
              <figcaption className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-4">
                <div className="flex items-center justify-between gap-x-2">
                  {chips(false)}
                  {replayBtn}
                </div>
                <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-x-6 gap-y-3 xl:grid-cols-[minmax(0,1fr)_auto]">
                  {specs}
                  <div className="flex flex-wrap items-center gap-x-5">
                    {open}
                    <span className="mono text-paper/60">Concept site, not client work</span>
                  </div>
                </div>
              </figcaption>
            </>
          ) : (
            /* phones: the phone is the stage; concept list beside it */
            <>
              <div className="grid grid-cols-[minmax(0,1fr)_clamp(176px,54vw,250px)] items-end gap-4">
                <div className="flex flex-col gap-2 pb-1">
                  {chips(true)}
                  {replayBtn}
                </div>
                <div className="overflow-hidden rounded-[28px] bg-black p-[5px] shadow-[0_40px_80px_-24px_rgba(0,0,0,.95),0_0_0_1px_rgba(241,239,234,.14)]">
                  <ForgeSeam key={s.id} name={s.brand} src={shotSrc(s.mob, 780)} ratio={shotRatio(s.mob)} alt={`${alt}, on a phone`} playKey={`${idx}-${play}`} onInteract={() => setManual(true)} follow={false} priority cols={30} className="rounded-[23px]" />
                </div>
              </div>
              <figcaption className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-3">
                {specs}
                <div className="flex flex-wrap items-center justify-between gap-x-4">
                  {open}
                  <span className="mono text-paper/60">Concept site, not client work</span>
                </div>
              </figcaption>
            </>
          )}
        </motion.figure>
      </div>

      <nav aria-label="Services" className="wrap hidden border-t border-paper/10 lg:block">
        <ul className="flex items-stretch justify-between">
          {SERVICES.map((sv) => (
            <li key={sv.id}>
              <a href={`#svc-${sv.id}`} className="group flex min-h-[52px] items-center gap-2 text-[14px] text-paper/65 transition-colors hover:text-paper">
                <span className="font-mono text-[11px]">{sv.no}</span> {sv.title}
                <ArrowDownRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
