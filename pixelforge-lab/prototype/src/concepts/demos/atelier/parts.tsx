import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Img } from '../../lib/Img';
import { useStored } from '../../lib/useStored';
import { bySlug, type Product, type View } from './data';

export const BASE = '/concepts/atelier-09';

/* ---------- bag ---------- */
export interface Line {
  slug: string;
  size: string;
  qty: number;
}
interface BagCtx {
  lines: Line[];
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (slug: string, size: string) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  clear: () => void;
}
const Ctx = createContext<BagCtx | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useStored<Line[]>('atelier09-bag', []);
  const [open, setOpen] = useState(false);
  const add = useCallback(
    (slug: string, size: string) =>
      setLines((prev) => {
        const i = prev.findIndex((l) => l.slug === slug && l.size === size);
        if (i < 0) return [...prev, { slug, size, qty: 1 }];
        const next = [...prev];
        next[i] = { ...next[i], qty: Math.min(9, next[i].qty + 1) };
        return next;
      }),
    [setLines],
  );
  const setQty = useCallback(
    (slug: string, size: string, qty: number) =>
      setLines((prev) =>
        qty <= 0
          ? prev.filter((l) => !(l.slug === slug && l.size === size))
          : prev.map((l) => (l.slug === slug && l.size === size ? { ...l, qty: Math.min(9, qty) } : l)),
      ),
    [setLines],
  );
  // lines for pieces that no longer exist (an older saved bag) are ignored
  const valid = useMemo(() => lines.filter((l) => bySlug(l.slug)), [lines]);
  const value = useMemo(
    () => ({
      lines: valid,
      count: valid.reduce((s, l) => s + l.qty, 0),
      open,
      setOpen,
      add,
      setQty,
      clear: () => setLines([]),
    }),
    [valid, open, add, setQty, setLines],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBag() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useBag outside BagProvider');
  return c;
}

export function orderMessage(lines: Line[]) {
  const items = lines
    .map((l) => {
      const p = bySlug(l.slug)!;
      return `• ${p.name} (${p.ref}) — ${p.colour}, size ${l.size} × ${l.qty}`;
    })
    .join('\n');
  const total = lines.reduce((s, l) => s + l.qty, 0);
  return `Hello ATELIER 09, I would like to order:\n\n${items}\n\nTotal: ${total} ${total === 1 ? 'piece' : 'pieces'}\n\nPlease confirm availability, price and delivery. Thank you.`;
}

/* ---------- imagery ---------- */
export function Frame({ view, sizes, className = '', priority }: { view: View; sizes: string; className?: string; priority?: boolean }) {
  const z = view.zoom ?? 1;
  return (
    <div className={`${className.includes('absolute') ? '' : 'relative '}overflow-hidden bg-[#E4DED4] ${className}`}>
      <Img
        name={view.img}
        alt={view.alt}
        sizes={sizes}
        priority={priority}
        pos={view.pos}
        className="absolute inset-0 h-full w-full"
        style={z !== 1 ? { transform: `scale(${z})`, transformOrigin: view.pos ?? '50% 50%' } : undefined}
      />
    </div>
  );
}

export function ProductCard({ p, sizes = '(min-width:1024px) 25vw, 50vw' }: { p: Product; sizes?: string }) {
  const second = p.views[1];
  return (
    <Link to={`${BASE}/product/${p.slug}`} className="group block" aria-label={`${p.name}, ${p.colour}`}>
      <div className="relative aspect-[3/4] overflow-hidden">
        <Frame view={p.views[0]} sizes={sizes} className="absolute inset-0 transition-transform duration-[1.4s] ease-out group-hover:scale-[1.03]" />
        {second && (
          <Frame
            view={second}
            sizes={sizes}
            className="absolute inset-0 opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100"
          />
        )}
        {p.tag && (
          <span className="absolute left-3 top-3 bg-[#F8F6F2]/90 px-2 py-1 font-jost text-[11px] uppercase tracking-[0.18em] text-[#16140F]">
            {p.tag}
          </span>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3 font-jost">
        <div>
          <h3 className="text-[13.5px] text-[#16140F]">{p.name}</h3>
          <p className="mt-0.5 text-[12px] text-[#6B6258]">{p.colour}</p>
        </div>
        <span aria-hidden className="mt-1 h-3 w-3 shrink-0 rounded-full ring-1 ring-black/15" style={{ background: p.swatch }} />
      </div>
    </Link>
  );
}
