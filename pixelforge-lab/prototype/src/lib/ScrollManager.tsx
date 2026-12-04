import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** Scroll positions per history entry, so Back and Forward return to where the visitor was. */
const saved = new Map<string, number>();

function reduced() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Route-change scrolling:
 * - Back/Forward: restores the saved position for that history entry.
 * - New page with a #hash: scrolls to the target once it exists (pages load lazily).
 * - New page without a hash: starts at the top and moves focus to the page, so keyboard
 *   and screen-reader users begin at the new content.
 */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const nav = useNavigationType();
  const prev = useRef<{ pathname: string; hash: string; key: string } | null>(null);

  useLayoutEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);

  // Remember the position of the current entry while the visitor scrolls, and again at the
  // moment of any click or key press (capture phase, before the router navigates): a scroll
  // event still queued for the next frame would otherwise arrive after the entry changed.
  useEffect(() => {
    const save = () => saved.set(key, window.scrollY);
    window.addEventListener('scroll', save, { passive: true });
    document.addEventListener('click', save, true);
    document.addEventListener('keydown', save, true);
    return () => {
      window.removeEventListener('scroll', save);
      document.removeEventListener('click', save, true);
      document.removeEventListener('keydown', save, true);
    };
  }, [key]);

  useEffect(() => {
    // A plain link to a section of the same page (<a href="#services">) is handled by the
    // browser itself; the router reports it as a POP that shares the page's history key, so
    // restoring a saved position here would undo the jump. Router links to a section of the
    // same page (PUSH) are not scrolled by the browser and go on to the hash branch below.
    // (Comparing hash and key too keeps a repeated run of this effect for the same entry, as in
    // React's development mode, from being mistaken for one.)
    const p = prev.current;
    const samePage = nav === 'POP' && !!p && p.pathname === pathname && (p.hash !== hash || p.key !== key);
    prev.current = { pathname, hash, key };
    if (samePage) return;

    let cancelled = false;
    let tries = 0;
    let finish = () => {};
    const target = nav === 'POP' ? saved.get(key) : undefined;

    if (target !== undefined) {
      // The page is still growing when it mounts (lazy images, measured scroll tracks). Browser
      // scroll anchoring would then drag the restored position along with the content above,
      // so switch anchoring off and re-apply the position until the height has settled.
      // Stops as soon as the visitor scrolls.
      const html = document.documentElement;
      const prevAnchor = html.style.overflowAnchor;
      html.style.overflowAnchor = 'none';
      let lastH = -1;
      let stable = 0;
      let user = false;
      const onUser = () => { user = true; };
      const evs = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const;
      evs.forEach((e) => window.addEventListener(e, onUser, { passive: true, capture: true }));
      finish = () => {
        html.style.overflowAnchor = prevAnchor;
        evs.forEach((e) => window.removeEventListener(e, onUser, { capture: true }));
        finish = () => {};
      };
      const restore = () => {
        if (cancelled || user) return finish();
        const h = html.scrollHeight;
        const top = Math.min(target, h - window.innerHeight);
        if (Math.abs(window.scrollY - top) > 1) window.scrollTo({ top, behavior: 'instant' as ScrollBehavior });
        stable = h === lastH ? stable + 1 : 0;
        lastH = h;
        if (stable < 6 && tries++ < 60) setTimeout(restore, 50);
        else finish();
      };
      restore();
    } else if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // Sections above the target can still change height while the page settles (lazy
      // images, measured scroll tracks), so check the landing position and correct it.
      const check = (n: number) => {
        if (cancelled) return;
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top;
        if (Math.abs(top) > 120) el.scrollIntoView({ behavior: 'auto', block: 'start' });
        if (n > 0) setTimeout(() => check(n - 1), 400);
      };
      const go = () => {
        if (cancelled) return;
        const el = document.getElementById(id);
        if (el) {
          const smooth = !reduced() && nav === 'PUSH';
          el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
          setTimeout(() => check(3), smooth ? 1100 : 300);
        } else if (tries++ < 40) setTimeout(go, 50);
      };
      go();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      if (nav === 'PUSH') {
        // Focus the new page's main heading without scrolling. Pages can animate out
        // before the next one mounts, so keep checking for a short while: if the heading
        // we focused was removed (focus fell back to <body>), focus the new one.
        let mine: HTMLElement | null = null;
        let n = 0;
        const focus = () => {
          if (cancelled) return;
          const active = document.activeElement;
          const free = !active || active === document.body || active === mine;
          const h = document.querySelector<HTMLElement>('main h1, h1');
          if (free && h && h !== active) {
            if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1');
            h.focus({ preventScroll: true });
            mine = h;
          }
          if (!free) return; // the visitor moved focus themselves
          if (n++ < 20) setTimeout(focus, 100);
          else if (!mine) document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true });
        };
        requestAnimationFrame(focus);
      }
    }
    return () => {
      cancelled = true;
      finish();
    };
  }, [pathname, hash, key, nav]);

  return null;
}
