import { COMMITMENTS } from '../data/studio';
import { Img } from '../lib/Img';
import { Reveal } from '../lib/motion';

export function Commitments() {
  return (
    <section id="why" className="relative isolate overflow-hidden bg-ink py-28 text-ivory lg:py-40">
      <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.16]">
        <Img name="pf-curves-2" alt="" sizes="100vw" className="h-full w-full grayscale" />
      </div>
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="label text-ivory/55">Why PixelForge</p>
          </Reveal>
          <Reveal className="lg:col-span-9" delay={0.05}>
            <h2 className="h-display text-[clamp(2.8rem,6vw,6rem)]">
              No borrowed claims. <br />
              <em className="text-taupe">Just how we work.</em>
            </h2>
            <p className="mt-6 max-w-[54ch] text-[16px] leading-relaxed text-ivory/65">
              We would rather show you our standards than quote numbers. These are the commitments every PixelForge
              project is held to.
            </p>
          </Reveal>
        </div>
        <ul className="mt-16 grid gap-px bg-ivory/15 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {COMMITMENTS.map((c, i) => (
            <Reveal as="li" key={c.title} delay={(i % 3) * 0.08} className="bg-ink p-7 lg:p-10">
              <span className="font-display text-[2.4rem] italic leading-none text-taupe">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-10 text-[17px] font-medium leading-snug">{c.title}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ivory/60">{c.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
