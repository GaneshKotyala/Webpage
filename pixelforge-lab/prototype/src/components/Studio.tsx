import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useReduced } from '../lib/motion';

const TEXT: [string, boolean?][] = [
  ['PixelForge is a small studio that designs'],
  ['and', true], ['builds', true],
  ['websites for businesses that would rather be serving customers than fighting their website: shops, kitchens, salons, makers, practices.'],
  ['We do the type, the photography direction, the code and the boring parts that make it all work', false],
  ['on a phone.', true],
];

function Word({ w, i, n, p, italic }: { w: string; i: number; n: number; p: MotionValue<number>; italic?: boolean }) {
  const start = i / n, end = start + 1 / n;
  const o = useTransform(p, [start, end], [0.55, 1]);
  return (
    <motion.span style={{ opacity: o }} className={italic ? 'serif-i' : undefined}>
      {w}{' '}
    </motion.span>
  );
}

export function SectionLabel({ no, children, light }: { no: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mono flex items-center gap-3 ${light ? 'text-paper/60' : 'text-graphite'}`}>
      <span className={light ? 'text-paper' : 'text-ink'}>({no})</span> {children}
    </p>
  );
}

export default function Studio() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = TEXT.flatMap(([chunk, it]) => chunk.split(' ').map((w) => [w, !!it] as const));

  return (
    <section id="studio" aria-labelledby="studio-title" className="wrap pb-[clamp(80px,14vw,200px)] pt-[clamp(96px,14vw,200px)]">
      <div className="grid gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionLabel no="01">Studio</SectionLabel>
          <h2 id="studio-title" className="sr-only">About the studio</h2>
        </div>
        <div className="lg:col-span-9">
          <p ref={ref} className="text-[clamp(28px,3.9vw,60px)] font-[480] leading-[1.08] tracking-[-0.03em]" style={{ fontVariationSettings: "'wdth' 96" }}>
            {reduced
              ? words.map(([w, it], i) => <span key={i} className={it ? 'serif-i' : undefined}>{w} </span>)
              : words.map(([w, it], i) => <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} italic={it} />)}
          </p>
          <dl className="mt-[clamp(48px,7vw,96px)] grid gap-px overflow-hidden bg-ink/15 sm:grid-cols-3">
            {[
              ['Design and code, one team', 'The people who design your site are the people who build it. Nothing gets lost in a hand-over.'],
              ['Phone first, always', 'Layouts, tap targets and image sizes are decided for a phone on mobile data, then scaled up.'],
              ['Wired for enquiries', 'WhatsApp, Google Maps, forms and search setup are part of the design, not afterthoughts.'],
            ].map(([t, d]) => (
              <div key={t} className="bg-paper pr-6 pt-6 sm:pb-2">
                <dt className="text-[17px] font-semibold tracking-[-0.01em]">{t}</dt>
                <dd className="mt-2 max-w-[22rem] text-[15px] leading-relaxed text-graphite">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
