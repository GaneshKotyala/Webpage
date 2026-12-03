import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useOverlay } from '../lib/useLockScroll';
import { ease } from '../lib/motion';

const LINKS = [
  { href: '#studio', label: 'Studio' },
  { href: '#services', label: 'Services' },
  { href: '#showcase', label: 'Concepts' },
  { href: '#process', label: 'Process' },
  { href: '#faq', label: 'FAQ' },
];

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-[22px] w-[22px]" aria-hidden>
        <path d="M5 29V13a11 11 0 0 1 22 0v16h-6V13a5 5 0 0 0-10 0v16z" fill="currentColor" />
      </svg>
      <span className="text-[17px] font-medium tracking-[-0.01em]">PixelForge</span>
    </span>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useOverlay(open, () => setOpen(false));

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-out ${
          scrolled && !open ? 'bg-ivory/80 backdrop-blur-xl shadow-[0_1px_0_rgba(28,27,25,0.08)]' : ''
        }`}
      >
        <div className="wrap flex h-[72px] items-center justify-between">
          <Link to="/" aria-label="PixelForge home" className="relative z-10" onClick={() => setOpen(false)}>
            <Wordmark />
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="link-u text-[13.5px] text-ink/80 hover:text-ink">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="#enquiry" className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-ivory transition-colors hover:bg-[#33312d] sm:inline-flex">
              Start a project <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
            <button
              type="button"
              className="relative z-10 grid h-11 w-11 place-items-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3 w-6">
                <span className={`absolute left-0 h-px w-6 bg-ink transition-all duration-500 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-px w-6 bg-ink transition-all duration-500 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-ivory px-5 pb-10 pt-28 sm:px-8 lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease }}
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between border-b border-line py-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease }}
                >
                  <span className="font-display text-[2.6rem] leading-none">{l.label}</span>
                  <span className="label text-ink-mute">0{i + 1}</span>
                </motion.a>
              ))}
            </nav>
            <a href="#enquiry" onClick={() => setOpen(false)} className="btn-ink mt-auto w-full">
              Start a project
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
