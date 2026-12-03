import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { PROCESS } from '../data/content';
import { SectionLabel } from './Studio';

function Step({ s, onActive }: { s: (typeof PROCESS)[number]; onActive: () => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });
  useEffect(() => { if (inView) onActive(); }, [inView, onActive]);
  return (
    <li ref={ref} className="grid gap-6 border-t border-ink/15 py-[clamp(36px,6vw,72px)] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div>
        <p className="mono text-graphite">{s.no} — {s.time}</p>
        <h3 className="mt-3 text-[clamp(40px,5vw,80px)] font-[720] leading-[0.9] tracking-[-0.045em]" style={{ fontVariationSettings: "'wdth' 120" }}>{s.title}</h3>
      </div>
      <div>
        <p className="text-[18px] leading-[1.5]">{s.text}</p>
        <dl className="mt-6 grid grid-cols-2 gap-6 text-[14px]">
          <div><dt className="mono text-graphite">You</dt><dd className="mt-1.5">{s.you}</dd></div>
          <div><dt className="mono text-graphite">We</dt><dd className="mt-1.5">{s.we}</dd></div>
        </dl>
      </div>
    </li>
  );
}

export default function Process() {
  const [active, setActive] = useState(0);
  const setters = useRef(PROCESS.map((_, i) => () => setActive(i))).current;
  return (
    <section id="process" aria-labelledby="process-title" className="wrap py-[clamp(96px,12vw,180px)]">
      <div className="grid gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel no="05">Process</SectionLabel>
            <h2 id="process-title" className="mt-6 text-[clamp(36px,4vw,60px)] font-[650] leading-[0.98] tracking-[-0.035em]" style={{ fontVariationSettings: "'wdth' 105" }}>
              Four stages. <span className="serif-i font-[340]">No surprises.</span>
            </h2>
            <p className="mt-5 max-w-[22rem] text-[15px] leading-relaxed text-graphite">You always know what is happening, what we need from you and what comes next.</p>
            {/* pixel meter: one block per stage */}
            <div className="mt-10 hidden items-center gap-1.5 lg:flex" aria-hidden="true">
              {PROCESS.map((p, i) => (
                <span key={p.no} className="h-5 w-5 transition-colors duration-500" style={{ background: i < active ? '#131211' : i === active ? '#FF4F1A' : 'rgba(19,18,17,.1)' }} />
              ))}
              <span className="ml-3 font-mono text-[11px] text-graphite">{PROCESS[active].title}</span>
            </div>
          </div>
        </div>
        <ol className="lg:col-span-8">
          {PROCESS.map((s, i) => <Step key={s.no} s={s} onActive={setters[i]} />)}
        </ol>
      </div>
    </section>
  );
}
