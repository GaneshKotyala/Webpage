import { motion } from 'framer-motion';
import { PRINCIPLES } from '../data/content';
import { ease } from '../lib/motion';
import { SectionLabel } from './Studio';

export default function Why() {
  return (
    <section id="why" aria-labelledby="why-title" className="bg-kiln py-[clamp(96px,12vw,180px)] text-paper">
      <div className="wrap">
        <div className="grid gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-3"><SectionLabel no="06" light>Why PixelForge</SectionLabel></div>
          <h2 id="why-title" className="text-[clamp(40px,6vw,96px)] font-[720] leading-[0.9] tracking-[-0.045em] lg:col-span-9" style={{ fontVariationSettings: "'wdth' 115" }}>
            What you can <span className="serif-i font-[320] text-ember">hold us to.</span>
          </h2>
        </div>
        <ol className="mt-[clamp(48px,7vw,100px)]">
          {PRINCIPLES.map((p, i) => (
            <motion.li
              key={p.t}
              className="group grid gap-3 border-t border-paper/15 py-7 lg:grid-cols-12 lg:items-baseline lg:py-9"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.8, ease, delay: i * 0.04 }}
            >
              <span className="font-mono text-[11px] text-paper/50 lg:col-span-3">0{i + 1}</span>
              <h3 className="serif-i text-[clamp(30px,3.6vw,54px)] leading-[1] transition-colors duration-500 group-hover:text-ember lg:col-span-5">{p.t}</h3>
              <p className="max-w-[28rem] text-[16px] leading-relaxed text-paper/70 lg:col-span-4">{p.d}</p>
            </motion.li>
          ))}
        </ol>
        <div className="mt-14 grid gap-6 border-t border-paper/15 pt-10 lg:grid-cols-12">
          <p className="mono text-paper/50 lg:col-span-3">A note on reviews</p>
          <p className="max-w-[44rem] text-[clamp(18px,1.6vw,22px)] leading-[1.45] text-paper/85 lg:col-span-9">
            You will not find testimonials or client logos on this page. We would rather show you working concept sites than quote people you cannot check. Ask us anything; we will show you how we work.
          </p>
        </div>
      </div>
    </section>
  );
}
