import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Img } from '../lib/Img';
import { Reveal } from '../lib/motion';

const NOTES = [
  ['Editorial first', 'The homepage reads like a lookbook. Products appear inside the story, not in a wall of thumbnails.'],
  ['Product pages that sell', 'A full gallery with detail views, clear size selection, a size guide and fabric notes before the order button.'],
  ['Ordering that fits the business', 'The bag composes a tidy WhatsApp order — items, sizes and quantities — ready to send to the boutique.'],
];

export function Featured() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['25%', '-20%']);

  return (
    <section aria-labelledby="featured-title" className="overflow-hidden bg-[#EFEBE4] py-28 lg:py-40">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="label text-ink-mute">Featured concept — Fashion storefront</p>
            <h2 id="featured-title" className="mt-6 font-bodoni text-[clamp(3.5rem,11vw,11rem)] leading-[0.85] tracking-[-0.02em]">
              ATELIER 09
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-sm">
            <p className="text-[15px] leading-relaxed text-ink-soft">
              A fictional label of quiet, architectural tailoring — designed as if it were a real independent fashion
              house launching its first online store.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-16 grid grid-cols-12 gap-4 lg:mt-24 lg:gap-8">
          <div className="col-span-12 overflow-hidden lg:col-span-8">
            <motion.div style={{ y: y1 }} className="aspect-[16/10] scale-[1.12]">
              <Img name="a9-hero" alt="ATELIER 09 campaign: model in an ivory wool coat in a travertine colonnade" sizes="(min-width:1024px) 65vw, 100vw" className="h-full w-full" />
            </motion.div>
          </div>
          <div className="col-span-6 lg:col-span-4 lg:pt-40">
            <motion.div style={{ y: y2 }} className="aspect-[3/4] overflow-hidden">
              <Img name="a9-women-trench" alt="Model wearing a sand silk-blend trench and ribbed knit" sizes="(min-width:1024px) 30vw, 50vw" className="h-full w-full" pos="50% 20%" />
            </motion.div>
          </div>
          <div className="col-span-6 lg:hidden">
            <div className="aspect-[3/4] overflow-hidden">
              <Img name="a9-men-overcoat" alt="Model wearing a charcoal overcoat over a cream roll-neck" sizes="50vw" className="h-full w-full" pos="50% 15%" />
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
          <ol className="grid gap-8 sm:grid-cols-3 lg:col-span-9">
            {NOTES.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.08} className="border-t border-ink/70 pt-5">
                <span className="font-bodoni text-[13px] italic text-ink-mute">Note 0{i + 1}</span>
                <h3 className="mt-3 text-[16px] font-medium">{t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{d}</p>
              </Reveal>
            ))}
          </ol>
          <div className="flex items-end lg:col-span-3 lg:justify-end">
            <Link to="/concepts/atelier-09" className="btn-ink w-full sm:w-auto">
              Enter the storefront <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
