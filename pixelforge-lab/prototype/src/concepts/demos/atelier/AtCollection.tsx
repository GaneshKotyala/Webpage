import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Img } from '../../lib/Img';
import { useTitle } from '../../lib/useTitle';
import { ease } from '../../lib/motion';
import { DEPTS, PRODUCTS, type Dept } from './data';
import { ProductCard } from './parts';

type Sort = 'featured' | 'az' | 'za';

export default function AtCollection({ dept }: { dept: Dept | 'all' }) {
  const meta = dept === 'all' ? null : DEPTS[dept];
  const title = meta ? meta.title : 'All pieces';
  useTitle(`${title} — ATELIER 09`);
  const base = useMemo(() => (dept === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.dept === dept)), [dept]);
  const types = useMemo(() => ['All', ...Array.from(new Set(base.map((p) => p.type)))], [base]);
  const [type, setType] = useState('All');
  const [sort, setSort] = useState<Sort>('featured');

  const list = useMemo(() => {
    const l = type === 'All' ? [...base] : base.filter((p) => p.type === type);
    if (sort === 'az') l.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'za') l.sort((a, b) => b.name.localeCompare(a.name));
    return l;
  }, [base, type, sort]);

  return (
    <main key={dept}>
      {meta ? (
        <section className="relative grid min-h-[46svh] items-end overflow-hidden bg-[#2b2620] text-[#F8F6F2]">
          <Img name={meta.hero} alt={meta.heroAlt} priority sizes="100vw" pos={meta.pos} className="absolute inset-0 h-full w-full opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
          <div className="relative mx-auto w-full max-w-[1600px] px-5 pb-10 sm:px-8">
            <h1 className="font-bodoni text-[clamp(3.4rem,9vw,8rem)] leading-[0.9]">{meta.title}</h1>
            <p className="mt-3 max-w-md text-[14px] opacity-85">{meta.lede}</p>
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-[1600px] px-5 pb-4 pt-16 sm:px-8">
          <h1 className="font-bodoni text-[clamp(3.4rem,9vw,8rem)] leading-[0.9]">All pieces</h1>
          <p className="mt-3 max-w-md text-[14px] text-[#6B6258]">The complete Autumn — Winter collection.</p>
        </section>
      )}

      <div className="sticky top-16 z-30 border-b border-black/10 bg-[#F8F6F2]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <div role="group" aria-label="Filter by type" className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto">
            {types.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={type === t}
                onClick={() => setType(t)}
                className={`min-h-[36px] shrink-0 px-3 py-2 text-[11.5px] uppercase tracking-[0.18em] transition-colors ${type === t ? 'bg-[#16140F] text-[#F8F6F2]' : 'text-[#4E4840] hover:text-[#16140F]'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <label className="flex shrink-0 items-center gap-2 text-[11.5px] uppercase tracking-[0.18em] text-[#6B6258]">
            <span className="hidden sm:inline">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort pieces" className="min-h-[36px] cursor-pointer border-0 bg-transparent py-1 pr-7 text-[12px] uppercase tracking-[0.12em] text-[#16140F] focus:ring-1 focus:ring-black">
              <option value="featured">Featured</option>
              <option value="az">Name A–Z</option>
              <option value="za">Name Z–A</option>
            </select>
          </label>
        </div>
      </div>

      <section className="mx-auto max-w-[1600px] px-5 py-10 sm:px-8 lg:py-14" aria-live="polite">
        <div className="mb-6 flex min-h-[32px] flex-wrap items-center gap-x-4 text-[12px] text-[#6B6258]">
          <p>{list.length} {list.length === 1 ? 'piece' : 'pieces'}{type !== 'All' && ` in ${type}`}</p>
          {(type !== 'All' || sort !== 'featured') && (
            <button
              type="button"
              onClick={() => {
                setType('All');
                setSort('featured');
              }}
              className="min-h-[32px] text-[11.5px] uppercase tracking-[0.18em] text-[#16140F] underline underline-offset-4"
            >
              Clear filters
            </button>
          )}
        </div>
        <motion.ul layout className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease, delay: Math.min(i, 8) * 0.04 }}
              >
                <ProductCard p={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </section>
    </main>
  );
}
