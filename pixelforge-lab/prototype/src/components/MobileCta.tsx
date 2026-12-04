import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ease, focusContactForm } from '../lib/motion';

/** Phones only: a slim "Start a project" bar after the hero, hidden again near the enquiry form. */
export default function MobileCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const hero = document.getElementById('top');
      const contact = document.getElementById('contact');
      const y = window.scrollY, vh = window.innerHeight;
      const past = !!hero && y > hero.offsetHeight - vh * 0.4;
      const near = !!contact && contact.getBoundingClientRect().top < vh;
      setShow(past && !near);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden"
          initial={{ y: '120%' }} animate={{ y: 0 }} exit={{ y: '120%' }} transition={{ duration: 0.5, ease }}
        >
          <a href="#contact" onClick={focusContactForm} className="flex h-14 items-center justify-between rounded-full bg-ink pl-6 pr-2 text-paper shadow-[0_20px_40px_-12px_rgba(0,0,0,.5)]">
            <span className="text-[15px] font-medium">Start a project</span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ember text-ink"><ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
