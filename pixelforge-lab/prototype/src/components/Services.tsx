import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import { ADDONS, SERVICES } from '../data/content';
import { Shot } from '../lib/shot';
import { ease, requestService } from '../lib/motion';
import { SectionLabel } from './Studio';

export default function Services() {
  const [open, setOpen] = useState<string | null>('business');
  const [hover, setHover] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const y = useMotionValue(0);
  const x = useMotionValue(0);
  const sy = useSpring(y, { stiffness: 220, damping: 28 });
  const sx = useSpring(x, { stiffness: 220, damping: 28 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const b = list.current!.getBoundingClientRect();
    y.set(e.clientY - b.top);
    x.set(e.clientX - b.left);
  };
  const preview = SERVICES.find((s) => s.id === hover);

  return (
    <section id="services" aria-labelledby="services-title" className="wrap pb-[clamp(96px,12vw,180px)]">
      <div className="grid gap-y-6 lg:grid-cols-12">
        <div className="lg:col-span-3"><SectionLabel no="02">Services</SectionLabel></div>
        <h2 id="services-title" className="display text-[clamp(40px,6vw,96px)] lg:col-span-9" style={{ fontVariationSettings: "'wdth' 112" }}>
          Five things we build, <span className="serif-i font-[340]">properly.</span>
        </h2>
      </div>

      <ul ref={list} className="relative mt-[clamp(40px,6vw,88px)] border-t border-ink" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
        {/* cursor-follow preview (desktop pointer only) */}
        <AnimatePresence>
          {preview && open !== preview.id && (
            <motion.div
              key="pv"
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-20 hidden w-[340px] overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)] lg:block"
              style={{ x: sx, y: sy, translateX: '-50%', translateY: '-110%' }}
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35, ease }}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={preview.id} initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }}>
                  <Shot name={preview.shot} alt="" sizes="340px" className="block aspect-[16/10] w-full object-cover object-top" />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {SERVICES.map((s) => {
          const isOpen = open === s.id;
          return (
            <li key={s.id} id={`svc-${s.id}`} className="border-b border-ink/20">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`svc-panel-${s.id}`}
                  onClick={() => setOpen(isOpen ? null : s.id)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(s.id)}
                  className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-x-3 py-5 text-left sm:grid-cols-[4rem_1fr_auto] lg:grid-cols-[5rem_minmax(0,1.3fr)_minmax(0,1fr)_3rem] lg:py-7"
                >
                  <span className="font-mono text-[12px] text-graphite">{s.no}</span>
                  <span
                    className={`block text-[clamp(30px,4.6vw,76px)] font-[720] leading-[0.95] tracking-[-0.04em] transition-[font-variation-settings,color] duration-700 ${isOpen ? 'text-ink' : 'text-ink/85 group-hover:text-ink'}`}
                    style={{ fontVariationSettings: `'wdth' ${isOpen ? 125 : 82}`, transitionTimingFunction: 'var(--ease)' }}
                  >
                    {s.title}
                  </span>
                  <span className="hidden max-w-[24rem] text-[15px] leading-snug text-graphite lg:block">{s.line}</span>
                  <span className={`grid h-10 w-10 place-items-center justify-self-end rounded-full transition-[transform,background-color] duration-500 ${isOpen ? 'rotate-45 bg-ember' : 'bg-ink/5 group-hover:bg-ink/10'}`} aria-hidden="true">
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`svc-panel-${s.id}`}
                    role="region"
                    aria-label={s.title}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-8 pb-10 pt-2 sm:pl-[4rem] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_3rem] lg:pl-[5rem]">
                      <div className="grid gap-8 sm:grid-cols-2">
                        <div>
                          <p className="text-[19px] leading-snug lg:hidden">{s.line}</p>
                          <p className="mono mt-6 text-graphite lg:mt-0">What you get</p>
                          <ul className="mt-3 space-y-2 text-[15px]">
                            {s.includes.map((i) => (
                              <li key={i} className="flex gap-3"><span className="mt-[9px] h-[5px] w-[5px] shrink-0 bg-ember" aria-hidden="true" />{i}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="mono text-graphite">Suits</p>
                          <p className="mt-3 text-[15px]">{s.for}</p>
                          <button type="button" onClick={() => requestService(s.id)} className="group mt-6 inline-flex items-center gap-2 text-[15px] font-medium">
                            <span className="u-link">Discuss {s.short === 'Redesign' ? 'a redesign' : `${s.short === 'E-commerce' ? 'an' : 'a'} ${s.short.toLowerCase()} site`}</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <figure className="overflow-hidden bg-bone">
                        <Shot name={s.shot} alt={s.shotAlt} sizes="(min-width:1024px) 34vw, 90vw" className="block aspect-[16/10] w-full object-cover object-top" />
                      </figure>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      <div className="mt-14 grid gap-y-6 lg:grid-cols-12">
        <p className="mono text-graphite lg:col-span-3">Added where you need them</p>
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
          {ADDONS.map(([t, d]) => (
            <li key={t} className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-3.5">
              <span className="text-[15px] font-medium">{t}</span>
              <span className="text-right text-[13px] text-graphite">{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
