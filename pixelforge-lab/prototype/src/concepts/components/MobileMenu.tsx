import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useOverlay } from '../lib/useLockScroll';

interface Props {
  /** shown in the accessible names */
  brand: string;
  links: { to: string; label: string }[];
  bg: string;
  fg: string;
  /** classes for the link text, so each brand keeps its own type */
  linkClass: string;
  /** breakpoint class that hides the button on larger screens, e.g. 'md:hidden' */
  hideAt: string;
  /** extra classes for the menu button */
  buttonClass?: string;
}

/** Phone menu for concept sites whose header hides section links on small screens. */
export function MobileMenu({ brand, links, bg, fg, linkClass, hideAt, buttonClass = '' }: Props) {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const btn = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  useOverlay(open, close);
  useEffect(() => setOpen(false), [pathname, hash]);
  // return focus to the menu button when the menu closes (not on first render)
  const was = useRef(false);
  useEffect(() => {
    if (was.current && !open) btn.current?.focus({ preventScroll: true });
    was.current = open;
  }, [open]);

  return (
    <>
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls="concept-mobile-menu"
        aria-label={`${brand} menu`}
        onClick={() => setOpen(true)}
        className={`grid h-11 w-11 place-items-center ${hideAt} ${buttonClass}`}
      >
        <span className="flex flex-col gap-[5px]" aria-hidden="true">
          <span className="h-px w-5 bg-current" />
          <span className="h-px w-5 bg-current" />
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="concept-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={`${brand} menu`}
            className={`fixed inset-0 z-[80] flex flex-col overflow-y-auto px-6 pb-10 ${hideAt}`}
            style={{ background: bg, color: fg }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex h-16 shrink-0 items-center justify-end">
              <button type="button" autoFocus onClick={close} aria-label="Close menu" className="grid h-11 w-11 place-items-center">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label={`${brand} sections`} className="mt-6">
              <ul>
                {links.map((l, i) => (
                  <motion.li key={l.to} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.5 }}>
                    <Link to={l.to} onClick={close} className={`flex min-h-[64px] items-center border-b ${linkClass}`} style={{ borderColor: `${fg}22` }}>
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
