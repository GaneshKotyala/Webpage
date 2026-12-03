import { Link } from 'react-router-dom';
import { CONCEPTS } from '../data/studio';
import { SITE } from '../lib/site';

export function Footer() {
  return (
    <footer className="bg-ink pt-24 text-ivory">
      <div className="wrap">
        <div className="grid gap-14 border-b border-ivory/15 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-[clamp(2.4rem,4vw,3.6rem)] leading-[1]">
              Have something worth <em className="text-taupe">building?</em>
            </p>
            <a href="#enquiry" className="btn mt-8 border border-ivory/30 hover:bg-ivory hover:text-ink">
              Start a project
            </a>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 text-[14px] sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            <div>
              <p className="label text-ivory/45">Studio</p>
              <ul className="mt-5 space-y-3">
                {[
                  ['#studio', 'About'],
                  ['#services', 'Services'],
                  ['#process', 'Process'],
                  ['#faq', 'FAQ'],
                ].map(([h, l]) => (
                  <li key={h}>
                    <a href={h} className="link-u text-ivory/80 hover:text-ivory">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label text-ivory/45">Concepts</p>
              <ul className="mt-5 space-y-3">
                {CONCEPTS.map((c) => (
                  <li key={c.slug}>
                    <Link to={c.path} className="link-u text-ivory/80 hover:text-ivory">{c.brand}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label text-ivory/45">Contact</p>
              <ul className="mt-5 space-y-3">
                <li><a href={`mailto:${SITE.email}`} className="link-u break-all text-ivory/80 hover:text-ivory">{SITE.email}</a></li>
                <li><a href="#enquiry" className="link-u text-ivory/80 hover:text-ivory">Project enquiry</a></li>
              </ul>
            </div>
          </nav>
        </div>
        <p aria-hidden className="select-none whitespace-nowrap pt-6 font-display text-[22vw] leading-[0.8] tracking-[-0.04em] text-ivory/[0.07]">
          PixelForge
        </p>
        <div className="flex flex-col gap-3 border-t border-ivory/15 py-7 text-[12px] text-ivory/50 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} PixelForge. Website design &amp; development.</p>
          <p>ATELIER 09, Solène Table, Verdure, KRONOS and R. Nair Architects are fictional brands created as design concepts.</p>
        </div>
      </div>
    </footer>
  );
}
