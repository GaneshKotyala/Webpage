import { motion } from 'framer-motion';
import { PRINCIPLES } from '../data/content';
import { ease } from '../lib/motion';
import { SectionLabel } from './Studio';

export default function Why() {
  return (
    <section id="why" data-nav-dark aria-labelledby="why-title" className="bg-kiln py-[clamp(96px,12vw,180px)] text-paper">
      <div className="wrap">
        <SectionLabel no="06" light>Why PixelForge</SectionLabel>
        <h2 id="why-title" className="mt-6 text-[clamp(44px,7vw,112px)] font-[720] leading-[0.9] tracking-[-0.045em]" style={{ fontVariationSettings: "'wdth' 112" }}>
          What you can <span className="serif-i font-[320] text-ember">hold us to.</span>
        </h2>
        <ol className="mt-[clamp(48px,7vw,100px)]">
          {PRINCIPLES.map((p, i) => (
            <motion.li
              key={p.t}
              className="group grid gap-3 border-t border-paper/15 py-7 lg:grid-cols-12 lg:items-baseline lg:gap-x-[3vw] lg:py-9"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.8, ease, delay: i * 0.04 }}
            >
              <h3 className="flex items-baseline gap-5 lg:col-span-7">
                <span className="w-6 shrink-0 font-mono text-[11px] not-italic text-paper/50">0{i + 1}</span>
                <span className="serif-i text-[clamp(30px,3.6vw,56px)] leading-[1] transition-colors duration-500 group-hover:text-ember">{p.t}</span>
              </h3>
              <p className="max-w-[30rem] pl-11 text-[16px] leading-relaxed text-paper/70 lg:col-span-5 lg:pl-0">{p.d}</p>
            </motion.li>
          ))}
        </ol>
        <div className="mt-14 grid gap-6 border-t border-paper/15 pt-10 lg:grid-cols-12">
          <p className="mono text-paper/60 lg:col-span-7">A note on reviews</p>
          <p className="max-w-[40rem] text-[clamp(18px,1.6vw,22px)] leading-[1.45] text-paper/85 lg:col-span-5">
            You will not find testimonials or client logos on this page. We would rather show you working concept sites than quote people you cannot check. Ask us anything; we will show you how we work.
          </p>
        </div>
      </div>
    </section>
  );
}
