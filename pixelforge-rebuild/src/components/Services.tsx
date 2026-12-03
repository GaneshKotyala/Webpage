import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { SERVICES, SERVICE_ADDONS } from '../data/studio';
import { Img } from '../lib/Img';
import { Reveal, ease } from '../lib/motion';

export function requestEnquiry(type: string) {
  window.dispatchEvent(new CustomEvent('pf:enquire', { detail: type }));
  document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
}

export function Services() {
  const [open, setOpen] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const shown = hover ?? (open >= 0 ? open : 0);
  const active = SERVICES[shown];

  return (
    <section id="services" className="bg-ivory py-28 lg:py-40">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="label text-ink-mute">Services</p>
          </Reveal>
          <Reveal className="lg:col-span-9" delay={0.05}>
            <h2 className="h-display text-[clamp(2.8rem,6vw,6rem)]">
              Five ways we help <br className="hidden md:block" />
              businesses <em className="text-taupe-deep">grow online.</em>
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          {/* preview */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-[#ECE7DF]">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={active.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease }}
                >
                  <Img name={active.image} alt={active.imageAlt} sizes="30vw" className="h-full w-full" />
                </motion.div>
              </AnimatePresence>
              <p className="label absolute bottom-4 left-4 bg-ivory/85 px-3 py-1.5 text-ink backdrop-blur">
                {String(shown + 1).padStart(2, '0')} / {active.title}
              </p>
            </div>
          </div>

          {/* index */}
          <ul className="border-t border-ink/80 lg:col-span-8">
            {SERVICES.map((s, i) => {
              const isOpen = open === i;
              return (
                <li key={s.id} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      className="group grid w-full grid-cols-[2.6rem_1fr_auto] items-baseline gap-3 py-7 text-left sm:grid-cols-[4rem_1fr_auto] lg:py-9"
                      aria-expanded={isOpen}
                      aria-controls={`svc-${s.id}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      onMouseEnter={() => setHover(i)}
                      onMouseLeave={() => setHover(null)}
                    >
                      <span className="font-display text-lg italic text-ink-mute">0{i + 1}</span>
                      <span
                        className={`font-display text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1] tracking-[-0.015em] transition-all duration-700 ease-out ${
                          isOpen ? 'translate-x-0 text-ink' : 'text-ink/55 group-hover:translate-x-2 group-hover:text-ink'
                        }`}
                      >
                        {s.title}
                      </span>
                      <Plus
                        className={`h-5 w-5 transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`}
                        aria-hidden
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`svc-${s.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-8 pb-10 sm:pl-[4rem] md:grid-cols-2">
                          <div>
                            <p className="font-display text-[1.6rem] leading-tight">{s.outcome}</p>
                            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{s.body}</p>
                            <div className="mt-6 aspect-[16/10] overflow-hidden lg:hidden">
                              <Img name={s.image} alt={s.imageAlt} sizes="100vw" className="h-full w-full" />
                            </div>
                          </div>
                          <div className="flex flex-col">
                            <p className="label text-ink-mute">Typically includes</p>
                            <ul className="mt-3 space-y-2.5 text-[14.5px]">
                              {s.includes.map((x) => (
                                <li key={x} className="flex gap-3">
                                  <span className="mt-[9px] h-px w-4 shrink-0 bg-taupe-deep" />
                                  {x}
                                </li>
                              ))}
                            </ul>
                            <p className="mt-6 text-[13.5px] text-ink-soft">
                              <span className="text-ink">Suits:</span> {s.suits}
                            </p>
                            <button type="button" onClick={() => requestEnquiry(s.title)} className="btn-line mt-7 self-start">
                              Discuss this service <ArrowUpRight className="h-4 w-4" aria-hidden />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>

        {/* add-ons */}
        <div className="mt-24 lg:mt-32">
          <Reveal>
            <p className="label text-ink-mute">Alongside every project</p>
          </Reveal>
          <ul className="mt-8 grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-5">
            {SERVICE_ADDONS.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 0.06} className="bg-ivory p-6 lg:p-7">
                <Icon className="h-5 w-5 text-taupe-deep" strokeWidth={1.4} aria-hidden />
                <h3 className="mt-8 text-[15px] font-medium">{title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
