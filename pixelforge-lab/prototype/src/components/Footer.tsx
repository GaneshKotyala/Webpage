import { useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { SITE, contactReady, contactUrl, hasWhatsApp } from '../data/content';
import { useReduced, focusContactForm } from '../lib/motion';
import { useFitSize } from '../lib/fit';
import { LINKS, Mark } from './Nav';

const WORD = 'PixelForge'.split('');

/** Giant wordmark: each letter widens as the pointer approaches it (Archivo's width axis). */
function Wordmark() {
  const reduced = useReduced();
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  const raf = useRef(0);
  const box = useRef<HTMLParagraphElement>(null);
  const size = useFitSize(box, { wdth: 125, max: 300, fill: 0.94 });
  const onMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const x = e.clientX;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      refs.current.forEach((el) => {
        if (!el) return;
        const b = el.getBoundingClientRect();
        const d = Math.abs(x - (b.left + b.width / 2));
        const w = 125 - Math.min(1, d / 320) * 45;
        el.style.fontVariationSettings = `'wdth' ${w.toFixed(1)}`;
      });
    });
  };
  const reset = () => refs.current.forEach((el) => el && (el.style.fontVariationSettings = "'wdth' 112"));
  return (
    <p ref={box} style={size ? { fontSize: size } : undefined} onPointerMove={onMove} onPointerLeave={reset} aria-hidden="true" className="select-none whitespace-nowrap text-center text-[clamp(48px,12vw,240px)] font-[800] leading-[0.92] pb-[0.04em] tracking-[-0.06em]">
      {WORD.map((c, i) => (
        <span key={i} ref={(el) => { refs.current[i] = el; }} className={`inline-block ${i === WORD.length - 1 ? '' : ''}`} style={{ fontVariationSettings: "'wdth' 112", transition: 'font-variation-settings .5s var(--ease)' }}>
          {c}
        </span>
      ))}
    </p>
  );
}

export default function Footer() {
  return (
    <footer data-nav-dark className="overflow-hidden bg-ink pt-[clamp(64px,8vw,110px)] text-paper">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Mark className="h-6 w-6 text-paper" />
          <p className="mt-6 max-w-[26rem] text-[clamp(20px,2vw,28px)] leading-[1.2] tracking-[-0.02em]">
            Websites, storefronts and landing pages for small and growing businesses. <span className="serif-i text-paper/70">Designed and built in India.</span>
          </p>
        </div>
        <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
          <p className="mono text-paper/50">Sections</p>
          <ul className="mt-4 space-y-2 text-[15px]">
            {[...LINKS, ['Contact', '#contact'] as const].map(([l, h]) => <li key={h}><a href={h} className="u-link inline-block py-1">{l}</a></li>)}
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <p className="mono text-paper/50">Talk to us</p>
          <ul className="mt-4 space-y-2 text-[15px]">
            {contactReady && <li><a href={contactUrl('Hello PixelForge, ')} className="u-link inline-block py-1">{hasWhatsApp ? 'WhatsApp' : SITE.email}</a></li>}
            <li><a href="#contact" onClick={focusContactForm} className="u-link inline-block py-1">Send a project brief</a></li>
          </ul>
          <a href="#top" className="mt-8 inline-flex min-h-[44px] items-center gap-2 text-[14px] text-paper/70 hover:text-paper">
            <ArrowUp className="h-4 w-4" aria-hidden="true" /> Back to top
          </a>
        </div>
      </div>
      <div className="mt-[clamp(56px,8vw,120px)] text-paper/95"><Wordmark /></div>
      <div className="wrap flex flex-col gap-2 border-t border-paper/15 py-6 text-[12px] text-paper/50 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} PixelForge. All concept brands shown are fictional.</p>
        <p>Concept sites are shown to demonstrate our work; they are not client projects.</p>
      </div>
    </footer>
  );
}
