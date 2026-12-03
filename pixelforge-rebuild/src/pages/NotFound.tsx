import { Link } from 'react-router-dom';
import { useTitle } from '../lib/useTitle';

export default function NotFound() {
  useTitle('Page not found — PixelForge');
  return (
    <main className="wrap flex min-h-svh flex-col items-start justify-center py-24">
      <p className="label text-ink-mute">Error 404</p>
      <h1 className="h-display mt-6 text-[clamp(3.5rem,10vw,9rem)]">
        This page was <em>never forged.</em>
      </h1>
      <p className="mt-6 max-w-md text-ink-soft">The address may be mistyped, or the page has moved.</p>
      <Link to="/" className="btn-ink mt-10">Return to the studio</Link>
    </main>
  );
}
