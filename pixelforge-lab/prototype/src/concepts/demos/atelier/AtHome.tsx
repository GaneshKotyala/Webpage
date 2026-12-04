import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, MessageCircle, Ruler, Scissors } from 'lucide-react';
import { Img } from '../../lib/Img';
import { Reveal, ease } from '../../lib/motion';
import { useTitle } from '../../lib/useTitle';
import { whatsappShareUrl } from '../../lib/site';
import { DemoNote } from '../../components/DemoNote';
import { PRODUCTS, bySlug } from './data';
import { BASE, ProductCard } from './parts';

const EDIT = ['ivory-soft-suit', 'charcoal-drop-overcoat', 'sand-fluid-trench', 'cream-rib-knit', 'sculpted-suit-sand', 'camel-lapel-coat', 'oversized-linen-shirt'];

function Rail() {
  const ref = useRef<HTMLUListElement>(null);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: 'smooth' });
  return (
    <section className="py-24 lg:py-32" aria-labelledby="edit-title">
      <div className="mx-auto flex max-w-[1600px] items-end justify-between px-5 sm:px-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#6B6258]">Autumn — Winter</p>
          <h2 id="edit-title" className="mt-3 font-bodoni text-[clamp(2.2rem,4.5vw,4rem)] leading-none">The Edit</h2>
        </div>
        <div className="flex items-center gap-2">
          <Link to={`${BASE}/all`} className="mr-3 hidden py-3 text-[11.5px] uppercase tracking-[0.2em] underline underline-offset-[6px] sm:inline-block">
            View all
          </Link>
          <button type="button" onClick={() => scroll(-1)} className="grid h-11 w-11 place-items-center border border-black/15 hover:border-black" aria-label="Scroll the edit left">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.4} />
          </button>
          <button type="button" onClick={() => scroll(1)} className="grid h-11 w-11 place-items-center border border-black/15 hover:border-black" aria-label="Scroll the edit right">
            <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
          </button>
        </div>
      </div>
      <ul ref={ref} className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 sm:gap-6 sm:px-8">
        {EDIT.map((s) => (
          <li key={s} className="w-[68vw] shrink-0 snap-start sm:w-[38vw] lg:w-[23vw]">
            <ProductCard p={bySlug(s)!} sizes="(min-width:1024px) 23vw, 68vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function AtHome() {
  useTitle('ATELIER 09 — Quiet tailoring, made to last');
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const objects = PRODUCTS.filter((p) => p.dept === 'objects').slice(0, 3);

  return (
    <main>
      {/* hero */}
      <section ref={hero} className="relative h-[calc(100svh-36px)] min-h-[560px] overflow-hidden bg-[#2b2620] text-[#F8F6F2]">
        <motion.div style={{ y }} className="absolute inset-0">
          <Img name="a9-wool-coat-sea" alt="Model in a soft wool coat on a grey shoreline" priority sizes="100vw" className="h-full w-full" pos="50% 30%" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-black/25" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1600px] px-5 pb-10 sm:px-8 sm:pb-14">
          <motion.p className="text-[11px] uppercase tracking-[0.28em]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }}>
            Autumn — Winter · Study Nº 09
          </motion.p>
          <motion.h1
            className="mt-4 font-bodoni text-[clamp(3.6rem,11vw,10.5rem)] font-normal leading-[0.88] tracking-[-0.01em]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease, delay: 0.1 }}
          >
            The Quiet <em>Season</em>
          </motion.h1>
          <motion.div className="mt-8 flex flex-wrap gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 1 }}>
            <Link to={`${BASE}/women`} className="bg-[#F8F6F2] px-8 py-3.5 text-[11.5px] uppercase tracking-[0.22em] text-[#16140F] transition-colors hover:bg-white">
              Shop Women
            </Link>
            <Link to={`${BASE}/men`} className="border border-[#F8F6F2]/70 px-8 py-3.5 text-[11.5px] uppercase tracking-[0.22em] backdrop-blur-sm transition-colors hover:bg-[#F8F6F2] hover:text-[#16140F]">
              Shop Men
            </Link>
          </motion.div>
        </div>
      </section>

      {/* statement */}
      <section className="mx-auto max-w-[1100px] px-6 py-24 text-center lg:py-36">
        <Reveal>
          <p className="font-bodoni text-[clamp(1.7rem,3.4vw,3rem)] leading-[1.18]">
            Garments cut for the long view — wool that softens with wear, tailoring that outlasts the season, and nothing
            made <em>for the sake of newness.</em>
          </p>
          <Link to={`${BASE}/story`} className="mt-10 inline-block py-3 text-[11.5px] uppercase tracking-[0.22em] underline underline-offset-[6px]">
            Discover the house
          </Link>
        </Reveal>
      </section>

      {/* departments */}
      <section className="mx-auto grid max-w-[1600px] gap-4 px-5 sm:grid-cols-2 sm:gap-6 sm:px-8">
        {(
          [
            ['women', 'a9-bw-coat', 'Black-and-white portrait of a long grey wool coat worn open', '50% 30%', 'Outerwear, tailoring, shirting'],
            ['men', 'a9-men-camel', 'Model in a camel coat over a tonal roll-neck', '50% 20%', 'Coats, knitwear, tailoring'],
          ] as const
        ).map(([d, img, alt, pos, sub]) => (
          <Link key={d} to={`${BASE}/${d}`} className="group relative block aspect-[4/5] overflow-hidden">
            <Img name={img} alt={alt} sizes="(min-width:640px) 50vw, 100vw" pos={pos} className="absolute inset-0 h-full w-full transition-transform duration-[1.6s] ease-out group-hover:scale-[1.04]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-[#F8F6F2] sm:p-10">
              <p className="text-[11px] uppercase tracking-[0.22em] opacity-80">{sub}</p>
              <p className="mt-2 font-bodoni text-[clamp(2.6rem,5vw,4.6rem)] capitalize leading-none">{d}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-[11.5px] uppercase tracking-[0.22em]">
                Shop the collection <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </section>

      <Rail />

      {/* promo banner */}
      <section className="relative overflow-hidden bg-[#E9E3DA]">
        <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:py-0">
          <div className="lg:col-span-5 lg:py-28">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6B6258]">Made to measure</p>
            <h2 className="mt-4 font-bodoni text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[0.98]">
              Your coat, <em>cut for you.</em>
            </h2>
            <p className="mt-6 max-w-md text-[14.5px] leading-relaxed text-[#4E4840]">
              Book a private fitting and choose your cloth, length and lining. Alterations to all tailoring are
              complimentary.
            </p>
            <a
              href={whatsappShareUrl('Hello ATELIER 09, I would like to book a made-to-measure fitting. My preferred dates are:')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 bg-[#16140F] px-8 py-3.5 text-[11.5px] uppercase tracking-[0.22em] text-[#F8F6F2] hover:bg-[#2c2a25]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.4} /> Request a fitting
            </a>
            <DemoNote kind="booking" className="mt-3 max-w-md text-[#4E4840]" />
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-6 lg:col-start-7 lg:py-16">
            <div className="aspect-[3/4] overflow-hidden">
              <Img name="a9-white-suit" alt="Tailored jacket in bone, photographed in black and white" sizes="(min-width:1024px) 25vw, 50vw" className="h-full w-full" pos="55% 30%" />
            </div>
            <div className="mt-16 aspect-[3/4] overflow-hidden">
              <Img name="a9-rack" alt="Rail of finished pieces in cream and rust in a bright studio" sizes="(min-width:1024px) 25vw, 50vw" className="h-full w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* objects */}
      <section className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <Link to={`${BASE}/objects`} className="group relative block aspect-[4/3] overflow-hidden lg:col-span-7 lg:aspect-auto">
            <Img name="a9-knit-stack" alt="Folded knits stacked on a wooden stool in soft light" pos="50% 55%" sizes="(min-width:1024px) 58vw, 100vw" className="absolute inset-0 h-full w-full transition-transform duration-[1.6s] ease-out group-hover:scale-[1.03]" />
          </Link>
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6B6258]">Objects</p>
            <h2 className="mt-3 font-bodoni text-[clamp(2.2rem,4vw,3.6rem)] leading-none">Things to carry</h2>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[#4E4840]">Vegetable-tanned leather and undyed knitwear, made in small runs.</p>
            <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-2">
              {objects.map((p) => (
                <li key={p.slug}>
                  <ProductCard p={p} sizes="(min-width:1024px) 18vw, 45vw" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* services */}
      <section className="border-t border-black/10">
        <ul className="mx-auto grid max-w-[1600px] divide-y divide-black/10 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          {[
            [MessageCircle, 'Order by WhatsApp', 'Your bag becomes a WhatsApp message, ready to send. In this concept, nothing is ordered.'],
            [Scissors, 'Complimentary alterations', 'Sleeves and hems on all tailoring, adjusted at no cost.'],
            [Ruler, 'Fit guidance', 'Every product page includes measurements and a size guide.'],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof MessageCircle;
            return (
              <li key={t as string} className="px-0 py-10 sm:px-8">
                <I className="h-5 w-5" strokeWidth={1.3} aria-hidden />
                <p className="mt-5 text-[14px]">{t as string}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#6B6258]">{d as string}</p>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
