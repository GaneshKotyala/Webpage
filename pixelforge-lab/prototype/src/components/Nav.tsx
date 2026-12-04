import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ease, focusContactForm } from '../lib/motion';

export const LINKS = [
  ['Services', '#services'],
  ['Work', '#work'],
  ['Process', '#process'],
  ['FAQ', '#faq'],
] as const;

export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className}>
      <rect x="1" y="1" width="8" height="8" fill="currentColor" />
      <rect x="11" y="1" width="8" height="8" fill="currentColor" />
      <rect x="1" y="11" width="8" height="8" fill="currentColor" />
      <rect x="11" y="11" width="8" height="8" fill="#FF4F1A" />
    </svg>
  );
}

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [dark, setDark] = useState(true); // over a dark section (hero, "Why", footer)
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      // dark when the section under the middle of the bar is marked data-nav-dark
      setDark([...document.querySelectorAll<HTMLElement>('[data-nav-dark]')].some((el) => { const r = el.getBoundingClientRect(); return r.top <= 34 && r.bottom > 34; }));
      setHidden(y > 400 && y > lastY.current + 4 ? true : y < lastY.current - 4 ? false : (h) => h);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); menuBtn.current?.focus(); };
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ${hidden && !open ? '-translate-y-full' : ''} ${solid && !open ? (dark ? 'bg-[#0E0D0C]/80 shadow-[0_1px_0_rgba(241,239,234,0.08)] backdrop-blur-md' : 'bg-paper/90 shadow-[0_1px_0_rgba(19,18,17,0.08)] backdrop-blur-md') : ''} ${dark && !open ? 'text-paper' : 'text-ink'}`}
      >
        <div className="wrap flex h-[68px] items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-2.5" aria-label="PixelForge, back to top">
            <Mark className="h-[18px] w-[18px]" />
            <span className="text-[17px] font-semibold tracking-[-0.02em]" style={{ fontVariationSettings: "'wdth' 112" }}>PixelForge</span>
          </a>
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {LINKS.map(([l, h], i) => (
                <li key={h}>
                  <a href={h} className="group flex min-h-[44px] items-center gap-1.5 text-[14px]">
                    <span className="font-mono text-[11px] opacity-60">0{i + 1}</span>
                    <span className="u-link">{l}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <a href="#contact" onClick={focusContactForm} className={`btn hidden !h-10 !px-5 !text-[14px] sm:inline-flex ${dark && !open ? 'bg-paper text-ink hover:bg-ember' : 'btn-ink'}`}>
              Start a project
            </a>
            <button
              ref={menuBtn}
              type="button"
              className="flex h-10 items-center gap-2 rounded-full px-4 text-[14px] md:hidden"
              style={{ boxShadow: dark && !open ? 'inset 0 0 0 1px rgba(241,239,234,.3)' : 'inset 0 0 0 1px rgba(19,18,17,.25)' }}
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-paper pt-[68px] md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease }}
          >
            <nav aria-label="Menu" className="wrap flex flex-1 flex-col justify-center">
              <ul>
                {[...LINKS, ['Contact', '#contact'] as const].map(([l, h], i) => (
                  <motion.li key={h} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease }}>
                    <a href={h} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-ink/10 py-4" autoFocus={i === 0}>
                      <span className="font-mono text-[11px] text-graphite">0{i + 1}</span>
                      <span className="display text-[52px]" style={{ fontVariationSettings: "'wdth' 118" }}>{l}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <p className="wrap mono pb-8 text-graphite">Websites for small and growing businesses</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
