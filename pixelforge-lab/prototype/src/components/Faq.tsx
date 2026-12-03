import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQ } from '../data/content';
import { ease } from '../lib/motion';
import { SectionLabel } from './Studio';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="wrap py-[clamp(96px,12vw,180px)]">
      <div className="grid gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionLabel no="07">FAQ</SectionLabel>
          <h2 id="faq-title" className="mt-6 text-[clamp(36px,4vw,60px)] font-[650] leading-[0.98] tracking-[-0.035em]" style={{ fontVariationSettings: "'wdth' 105" }}>
            Questions, <span className="serif-i font-[340]">answered plainly.</span>
          </h2>
        </div>
        <ul className="border-t border-ink lg:col-span-8">
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              <li key={f.q} className="border-b border-ink/20">
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(on ? null : i)} className="group flex w-full items-center justify-between gap-6 py-6 text-left">
                    <span className="text-[clamp(18px,1.7vw,23px)] font-medium tracking-[-0.015em]">{f.q}</span>
                    <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                      <span className="absolute left-0 top-1/2 h-[2px] w-4 -translate-y-1/2 bg-ink" />
                      <span className={`absolute left-1/2 top-0 h-4 w-[2px] -translate-x-1/2 bg-ink transition-transform duration-500 ${on ? 'scale-y-0' : ''}`} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }} className="overflow-hidden">
                      <p className="max-w-[40rem] pb-7 text-[16px] leading-relaxed text-graphite">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
