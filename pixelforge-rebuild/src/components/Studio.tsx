import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Img } from '../lib/Img';
import { Reveal } from '../lib/motion';

const PRINCIPLES = [
  {
    n: 'i.',
    title: 'Clarity first',
    text: 'Visitors decide in seconds. Every page is structured so they understand what you offer, why it matters and what to do next.',
  },
  {
    n: 'ii.',
    title: 'Craft in the details',
    text: 'Typography, image cropping, spacing and motion are treated with the same care as a printed brand book or a shop interior.',
  },
  {
    n: 'iii.',
    title: 'Built to do business',
    text: 'Enquiries, orders, bookings and directions — the website is a working part of your business, not a brochure.',
  },
];

export function Studio() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yA = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);
  const yB = useTransform(scrollYProgress, [0, 1], ['18%', '-18%']);

  return (
    <section id="studio" className="relative bg-paper py-28 lg:py-44">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="label text-ink-mute">The studio</p>
          </Reveal>
          <Reveal className="lg:col-span-9" delay={0.05}>
            <p className="font-display text-[clamp(2rem,4.2vw,4.1rem)] leading-[1.06] tracking-[-0.015em] text-ink">
              We design the website <em className="text-taupe-deep">and</em> we build it — so nothing is lost between a
              considered idea and the page your customers actually see.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="mt-20 grid gap-12 lg:mt-32 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden">
              <motion.div style={{ y: yA }} className="absolute -inset-y-[8%] inset-x-0">
                <Img name="pf-arches" alt="A sequence of white arches receding into soft light" sizes="(min-width:1024px) 45vw, 100vw" className="h-full w-full" />
              </motion.div>
            </div>
            <motion.div style={{ y: yB }} className="absolute -bottom-10 right-4 w-[42%] shadow-[0_30px_60px_-30px_rgba(28,27,25,0.35)] lg:-right-16">
              <div className="aspect-[3/4] overflow-hidden">
                <Img name="pf-shadow-wall" alt="Window light falling on a pale stone wall" sizes="20vw" className="h-full w-full" />
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col justify-end lg:col-span-5 lg:col-start-8">
            <Reveal>
              <p className="max-w-[44ch] text-[16.5px] leading-relaxed text-ink-soft">
                PixelForge works with businesses that have outgrown a generic online presence — independent labels,
                restaurants, salons, retailers and professionals. We plan the structure, write alongside you, design
                every page and develop it to a production standard.
              </p>
            </Reveal>
            <ol className="mt-14 divide-y divide-line border-y border-line">
              {PRINCIPLES.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.08} className="grid grid-cols-[3rem_1fr] gap-2 py-7">
                  <span className="font-display text-xl italic text-taupe-deep">{p.n}</span>
                  <div>
                    <h3 className="text-[17px] font-medium tracking-[-0.01em]">{p.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
