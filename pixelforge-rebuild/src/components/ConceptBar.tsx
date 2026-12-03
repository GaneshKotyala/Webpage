import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

/** Thin disclosure bar shown on every demo page: identifies the site as a PixelForge concept. */
export function ConceptBar({ name, tone = 'dark' }: { name: string; tone?: 'dark' | 'light' }) {
  const c = tone === 'dark' ? 'bg-[#141412] text-[#EDEAE4]' : 'bg-[#EDEAE4] text-[#141412]';
  return (
    <div className={`${c} relative z-[60] font-sans`}>
      <div className="flex h-9 items-center justify-between gap-4 px-4 text-[11px] tracking-wide sm:px-6">
        <Link to="/#showcase" className="inline-flex items-center gap-2 opacity-80 transition-opacity hover:opacity-100">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          <span>PixelForge</span>
        </Link>
        <p className="truncate opacity-70">
          <span className="hidden sm:inline">{name} is a </span>conceptual demonstration<span className="hidden md:inline"> — a fictional brand designed by PixelForge</span>
        </p>
        <Link to="/#enquiry" className="hidden shrink-0 underline-offset-4 opacity-80 hover:underline hover:opacity-100 sm:inline">
          Commission a site like this
        </Link>
      </div>
    </div>
  );
}
