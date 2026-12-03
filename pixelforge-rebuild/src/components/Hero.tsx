import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ArchFallback, hasWebGL } from '../scenes/ArchFallback';
import { MaskLines, ease } from '../lib/motion';

const ForgeArch = lazy(() => import('../scenes/ForgeArch'));

const INDEX = ['Business websites', 'Digital storefronts', 'Landing pages', 'Portfolios', 'Redesigns'];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const reduce = !!useReducedMotion();
  const inView = useInView(ref, { margin: '0px 0px -5% 0px' });
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setWebgl(hasWebGL());
    // let the text paint first; load the 3D chunk when the browser is idle
    const id = window.setTimeout(() => setReady(true), 250);
    return () => window.clearTimeout(id);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    progress.current = reduce ? 0 : Math.min(1, Math.max(0, v * 1.2));
  });

  return (
    <section ref={ref} id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ivory">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_72%_45%,#FFFFFF_0%,rgba(255,255,255,0)_70%)]" />

      {/* sculpture */}
      <div className="relative order-1 h-[52svh] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:order-none lg:h-auto lg:w-[56%]">
        {webgl === false ? (
          <div className="absolute inset-0 p-12 lg:p-24"><ArchFallback /></div>
        ) : (
          webgl &&
          ready && (
            <Suspense fallback={<div className="absolute inset-0 p-12 opacity-40 lg:p-24"><ArchFallback /></div>}>
              <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
                <ForgeArch progress={progress} active={inView} still={reduce} />
              </motion.div>
            </Suspense>
          )
        )}
        <p className="label pointer-events-none absolute bottom-3 right-5 hidden text-ink-mute sm:block lg:bottom-28 lg:right-14">
          Fig. 01 — The Forge Arch<span className="hidden lg:inline"> · move the pointer across it</span>
        </p>
      </div>

      {/* copy */}
      <div className="wrap relative order-2 flex flex-1 flex-col justify-end pb-10 pt-6 lg:pb-12 lg:pt-32">
        <motion.p
          className="label mb-7 flex items-center gap-3 text-ink-soft"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="h-px w-10 bg-ink/40" />
          Website design &amp; development studio
        </motion.p>
        <h1 className="h-display text-[clamp(3.4rem,7.6vw,9rem)] text-ink">
          <MaskLines
            lines={[
              'Websites',
              'built like',
              <em key="a" className="text-taupe-deep">architecture.</em>,
            ]}
            delay={0.1}
          />
        </h1>
        <div className="mt-9 flex max-w-[34rem] flex-col gap-8 lg:mt-12">
          <motion.p
            className="max-w-[46ch] text-[16.5px] leading-relaxed text-ink-soft lg:text-[17.5px]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.55 }}
          >
            PixelForge designs and develops websites, digital storefronts and portfolios for businesses that want to be
            taken seriously — considered in every detail and built around how your customers choose.
          </motion.p>
          <motion.div
            className="flex flex-wrap items-start gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.7 }}
          >
            <a href="#enquiry" className="btn-ink">
              Start a project <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <a href="#showcase" className="btn-line">
              Explore the concepts
            </a>
          </motion.div>
        </div>

        <div className="mt-14 flex items-end justify-between gap-6 border-t border-line pt-5 lg:mt-16">
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[12.5px] text-ink-soft">
            {INDEX.map((s, i) => (
              <li key={s} className="flex items-baseline gap-2">
                <span className="font-display text-[14px] italic text-ink-mute">0{i + 1}</span>
                {s}
              </li>
            ))}
          </ul>
          <a href="#studio" className="hidden shrink-0 items-center gap-2 text-[12.5px] text-ink-soft hover:text-ink md:inline-flex">
            Scroll <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
