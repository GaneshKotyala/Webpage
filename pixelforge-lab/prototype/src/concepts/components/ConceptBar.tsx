import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

/**
 * Thin disclosure bar shown on every concept page: identifies the site as a PixelForge concept
 * and links back to the PixelForge landing page (lab routes: /#work and /#contact).
 */
export function ConceptBar({ name, tone = 'dark' }: { name: string; tone?: 'dark' | 'light' }) {
  const c = tone === 'dark' ? 'bg-[#141412] text-[#EDEAE4]' : 'bg-[#EDEAE4] text-[#141412]';
  return (
    <div className={`${c} relative z-[60] font-sans`} data-concept-bar>
      <div className="flex h-10 items-center justify-between gap-4 px-4 text-[12px] tracking-wide sm:px-6">
        <Link to="/#work" className="-ml-2 inline-flex h-10 shrink-0 items-center gap-2 px-2 opacity-85 transition-opacity hover:opacity-100">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          <span>PixelForge<span className="sr-only">: back to the work</span></span>
        </Link>
        <p className="truncate opacity-75">
          <span className="hidden sm:inline">{name} is a </span>concept site<span className="hidden md:inline">: a fictional brand designed by PixelForge</span>
        </p>
        <Link to="/#contact" className="-mr-2 inline-flex h-10 shrink-0 items-center px-2 underline-offset-4 opacity-85 hover:underline hover:opacity-100">
          <span className="sm:hidden">Start a project</span>
          <span className="hidden sm:inline">Commission a site like this</span>
        </Link>
      </div>
    </div>
  );
}
