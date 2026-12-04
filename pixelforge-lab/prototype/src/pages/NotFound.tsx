import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CONCEPTS } from '../lib/routes';
import { setRobots } from '../lib/robots';

/** Shared 404: used for unknown URLs anywhere, including unknown pages inside a concept. */
export default function NotFound() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = 'Page not found — PixelForge';
    setRobots('noindex');
    return () => setRobots(null);
  }, []);
  const concept = CONCEPTS.find((c) => pathname.startsWith(c.path + '/'));
  return (
    <main id="main" className="min-h-svh bg-kiln text-paper">
      <div className="wrap flex min-h-svh flex-col justify-center py-24">
        <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-paper/70">Error 404</p>
        <h1 className="mt-6 max-w-[14ch] text-[clamp(44px,9vw,112px)] font-[780] leading-[0.92] tracking-[-0.045em] [font-stretch:110%]">
          This page was <em className="font-serif font-[340] italic tracking-[-0.01em]">never forged.</em>
        </h1>
        <p className="mt-6 max-w-[34rem] text-[17px] leading-[1.5] text-paper/75">
          Nothing lives at <code className="break-all font-mono text-[15px] text-paper">{pathname}</code>. The address may be mistyped, or the page has moved.
        </p>
        <ul className="mt-10 flex flex-wrap gap-3">
          {concept && (
            <li>
              <Link to={concept.path} className="btn bg-paper text-ink hover:bg-ember">Back to {concept.name}</Link>
            </li>
          )}
          <li>
            <Link to="/" className={`btn ${concept ? 'text-paper shadow-[inset_0_0_0_1px_rgba(241,239,234,.3)] hover:shadow-[inset_0_0_0_1px_#F1EFEA]' : 'bg-paper text-ink hover:bg-ember'}`}>
              PixelForge home
            </Link>
          </li>
          <li>
            <Link to="/#work" className="btn text-paper shadow-[inset_0_0_0_1px_rgba(241,239,234,.3)] hover:shadow-[inset_0_0_0_1px_#F1EFEA]">
              See the concept sites
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
