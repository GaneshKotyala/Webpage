import { motion } from 'framer-motion';
import { PROCESS } from '../data/content';
import { ease, useReduced } from '../lib/motion';
import { SectionLabel } from './Studio';

/**
 * Process as an open timeline: one track across all four stages, a pixel meter that fills one block
 * per stage, and no boxes. On phones the track runs down the left edge.
 */
export default function Process() {
  const reduced = useReduced();
  return (
    <section id="process" aria-labelledby="process-title" className="py-[clamp(96px,12vw,170px)]">
      <div className="wrap">
        <SectionLabel no="05">Process</SectionLabel>
        <div className="mt-6 grid gap-y-6 lg:grid-cols-12 lg:items-end">
          <h2 id="process-title" className="display text-[clamp(44px,7vw,112px)] lg:col-span-8" style={{ fontVariationSettings: "'wdth' 112" }}>
            Four stages. <span className="serif-i font-[340]">No surprises.</span>
          </h2>
          <p className="max-w-[24rem] text-[16px] leading-relaxed text-graphite lg:col-span-4 lg:justify-self-end">
            You always know what is happening, what we need from you and what comes next.
          </p>
        </div>

        <ol className="relative mt-[clamp(56px,7vw,104px)] grid gap-y-14 border-l border-ink/20 pl-7 md:grid-cols-2 md:gap-x-10 md:border-l-0 md:pl-0 xl:grid-cols-4">
          {PROCESS.map((s, i) => (
            <motion.li
              key={s.no}
              className="relative flex flex-col md:border-t md:border-ink/20 md:pt-8"
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-12% 0px' }}
              transition={{ duration: 0.8, ease, delay: i * 0.08 }}
            >
              {/* where this stage sits on the track */}
              <span aria-hidden="true" className="absolute -left-[33px] top-1 h-2.5 w-2.5 bg-ember md:-top-[5px] md:left-0" />
              <div className="flex items-baseline justify-between gap-4">
                <p className="mono text-graphite">
                  <span className="text-ink">{s.no}</span> · {s.time}
                </p>
                {/* pixel meter: how far along the work is at this stage */}
                <span className="flex gap-1" aria-hidden="true">
                  {PROCESS.map((p, j) => (
                    <span key={p.no} className={`h-2 w-2 ${j < i ? 'bg-ink' : j === i ? 'bg-ember' : 'bg-ink/15'}`} />
                  ))}
                </span>
              </div>
              <h3 className="mt-5 text-[clamp(40px,4vw,60px)] font-[720] leading-[0.92] tracking-[-0.045em] md:mt-8" style={{ fontVariationSettings: "'wdth' 118" }}>
                {s.title}
              </h3>
              <p className="mt-4 max-w-[30rem] text-[16px] leading-[1.55] text-ink/80">{s.text}</p>
              <dl className="mt-6 grid grid-cols-2 gap-5 text-[14px] md:mt-auto md:pt-8">
                <div>
                  <dt className="mono text-graphite">You</dt>
                  <dd className="mt-1.5 text-ink">{s.you}</dd>
                </div>
                <div>
                  <dt className="mono text-graphite">We</dt>
                  <dd className="mt-1.5 text-ink">{s.we}</dd>
                </div>
              </dl>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
