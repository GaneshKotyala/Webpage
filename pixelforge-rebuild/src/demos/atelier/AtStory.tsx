import { Link } from 'react-router-dom';
import { Img } from '../../lib/Img';
import { Reveal } from '../../lib/motion';
import { useTitle } from '../../lib/useTitle';
import { BASE } from './parts';

const CHAPTERS = [
  {
    n: 'I',
    title: 'Cloth first',
    text: 'Every piece begins with the fabric. We work with a handful of mills and choose cloth for how it will look in ten years, not how it photographs on day one.',
    img: 'a9-knit-stack',
    alt: 'Stack of knitwear on a wooden stool in soft window light',
  },
  {
    n: 'II',
    title: 'Fewer, better seams',
    text: 'Our patterns are drawn to remove anything unnecessary. Unlined coats are finished by hand so the inside is as considered as the outside.',
    img: 'a9-rack',
    alt: 'Neutral-toned garments hanging on a rail in a white studio',
  },
  {
    n: 'III',
    title: 'Made to be altered',
    text: 'Generous seam allowances mean sleeves can be lengthened and hems let down. A coat should be able to follow you through the years.',
    img: 'a9-men-profile',
    alt: 'Model in a dark coat walking through a bright studio',
  },
];

export default function AtStory() {
  useTitle('The House — ATELIER 09');
  return (
    <main>
      <section className="mx-auto max-w-[1600px] px-5 pb-16 pt-16 sm:px-8 lg:pt-24">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#7B7267]">The House</p>
        <h1 className="mt-5 max-w-[14ch] font-bodoni text-[clamp(3rem,8vw,7.5rem)] leading-[0.92]">
          A wardrobe built <em>slowly.</em>
        </h1>
      </section>
      <section className="relative h-[70svh] min-h-[420px] overflow-hidden">
        <Img name="a9-knit-stack-2" alt="Folded knitwear in natural tones under dappled light" sizes="100vw" priority className="absolute inset-0 h-full w-full" pos="50% 55%" />
      </section>
      <section className="mx-auto grid max-w-[1600px] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:py-32">
        <Reveal className="lg:col-span-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#7B7267]">Nº 09</p>
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.05}>
          <p className="font-bodoni text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.25]">
            ATELIER 09 began with a single coat — an ecru wool jacket cut boxy and short, with nothing on it but a collar.
            The ninth pattern study was the one that stayed. Everything we make still starts from that silhouette.
          </p>
        </Reveal>
      </section>
      {CHAPTERS.map((c, i) => (
        <section key={c.n} className="mx-auto grid max-w-[1600px] items-center gap-10 px-5 pb-24 sm:px-8 lg:grid-cols-12 lg:pb-32">
          <div className={`aspect-[4/5] overflow-hidden lg:col-span-6 ${i % 2 ? 'lg:order-2 lg:col-start-7' : ''}`}>
            <Img name={c.img} alt={c.alt} sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full" />
          </div>
          <Reveal className={`lg:col-span-4 ${i % 2 ? 'lg:order-1 lg:col-start-2' : 'lg:col-start-8'}`}>
            <p className="font-bodoni text-[20px] italic text-[#7B7267]">Chapter {c.n}</p>
            <h2 className="mt-3 font-bodoni text-[clamp(2.2rem,3.6vw,3.4rem)] leading-none">{c.title}</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#4E4840]">{c.text}</p>
          </Reveal>
        </section>
      ))}
      <section className="bg-[#E9E3DA] px-5 py-24 text-center sm:px-8">
        <p className="font-bodoni text-[clamp(2rem,4vw,3.6rem)] leading-tight">Begin with the coat.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to={`${BASE}/product/travertine-wool-coat`} className="bg-[#16140F] px-8 py-3.5 text-[11.5px] uppercase tracking-[0.22em] text-[#F8F6F2]">
            The Travertine Coat
          </Link>
          <Link to={`${BASE}/all`} className="border border-[#16140F] px-8 py-3.5 text-[11.5px] uppercase tracking-[0.22em]">
            All pieces
          </Link>
        </div>
      </section>
    </main>
  );
}
