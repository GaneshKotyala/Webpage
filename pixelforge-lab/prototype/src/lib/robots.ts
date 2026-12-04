import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Search-engine rules per route. The page-wide default comes from index.html: `noindex` in the lab, and
 * `index, follow` once scripts/postbuild.mjs runs with INDEX=true. Concept sites are fictional brands, so they are
 * never indexed, which keeps a made-up shop out of search results. Not-found pages are never indexed either.
 */
const meta = () => document.querySelector<HTMLMetaElement>('meta[name="robots"]');
const initial = typeof document !== 'undefined' ? meta()?.content ?? '' : '';

export function setRobots(value: string | null) {
  let m = meta();
  if (!m) { m = document.createElement('meta'); m.name = 'robots'; document.head.appendChild(m); }
  m.content = value ?? initial;
}

/** Mount once inside the router. */
export function RobotsByRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    setRobots(pathname.startsWith('/concepts/') ? 'noindex, follow' : null);
  }, [pathname]);
  return null;
}
