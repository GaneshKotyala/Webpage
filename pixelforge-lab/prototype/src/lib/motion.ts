import { useEffect, useState } from 'react';

export const ease = [0.2, 0.7, 0.1, 1] as const;

/** Reads prefers-reduced-motion and follows changes. */
export function useReduced() {
  const q = '(prefers-reduced-motion: reduce)';
  const [r, setR] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setR(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return r;
}

/** Pre-selects a service in the enquiry form and scrolls there. */
export function requestService(id: string) {
  window.dispatchEvent(new CustomEvent('pf:service', { detail: id }));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('contact')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  focusContactForm();
}

/** For links to #contact: once the page has scrolled there, put the cursor in the first field of the form. */
export function focusContactForm() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.setTimeout(() => {
    document.querySelector<HTMLElement>('#contact form input:not([type=hidden]), #contact form textarea')?.focus({ preventScroll: true });
  }, reduce ? 60 : 750);
}
