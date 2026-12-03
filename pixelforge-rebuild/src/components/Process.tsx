import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { PROCESS } from '../data/studio';
import { Reveal } from '../lib/motion';

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="process" className="bg-ivory py-28 lg:py-40">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="label text-ink-mute">Process</p>
              <h2 className="h-display mt-6 text-[clamp(2.8rem,5.4vw,5.5rem)]">
                From first <br />conversation <br />to <em className="text-taupe-deep">launch.</em>
              </h2>
              <p className="mt-8 max-w-[40ch] text-[15.5px] leading-relaxed text-ink-soft">
                Four stages, each with a clear outcome. You always know what is happening, what we need from you and
                what comes next.
              </p>
            </Reveal>
          </div>
        </div>

        <ol ref={ref} className="relative lg:col-span-6 lg:col-start-7">
          <span aria-hidden className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px bg-line" />
          <motion.span aria-hidden style={{ scaleY }} className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-ink" />
          {PROCESS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.05} className="relative pb-16 pl-14 last:pb-0">
              <span aria-hidden className="absolute left-0 top-1 grid h-[23px] w-[23px] place-items-center rounded-full border border-ink bg-ivory">
                <span className="h-[7px] w-[7px] rounded-full bg-ink" />
              </span>
              <p className="label text-ink-mute">Stage {s.n}</p>
              <h3 className="mt-3 font-display text-[clamp(2.2rem,3.6vw,3.2rem)] leading-none">{s.title}</h3>
              <p className="mt-4 max-w-[52ch] text-[15.5px] leading-relaxed text-ink-soft">{s.text}</p>
              <dl className="mt-6 grid gap-4 border-t border-line pt-5 text-[13.5px] sm:grid-cols-2">
                <div>
                  <dt className="label text-ink-mute">You</dt>
                  <dd className="mt-1.5">{s.you}</dd>
                </div>
                <div>
                  <dt className="label text-ink-mute">We</dt>
                  <dd className="mt-1.5">{s.we}</dd>
                </div>
              </dl>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
