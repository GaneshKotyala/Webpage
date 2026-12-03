import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQ } from '../data/studio';
import { Reveal, ease } from '../lib/motion';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-paper py-28 lg:py-40">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="label text-ink-mute">Questions</p>
            <h2 className="h-display mt-6 text-[clamp(2.8rem,5vw,5rem)]">
              Before we <em className="text-taupe-deep">begin.</em>
            </h2>
            <p className="mt-6 max-w-[34ch] text-[15px] leading-relaxed text-ink-soft">
              Anything else? Ask in your enquiry — we answer every message personally.
            </p>
          </Reveal>
        </div>
        <ul className="border-t border-ink/80 lg:col-span-7 lg:col-start-6">
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              <li key={f.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-start justify-between gap-6 py-6 text-left"
                    aria-expanded={on}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(on ? null : i)}
                  >
                    <span className="text-[17px] font-medium leading-snug tracking-[-0.01em] lg:text-[19px]">{f.q}</span>
                    <Plus className={`mt-1 h-5 w-5 shrink-0 transition-transform duration-500 ${on ? 'rotate-45' : ''}`} aria-hidden />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[62ch] pb-7 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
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
