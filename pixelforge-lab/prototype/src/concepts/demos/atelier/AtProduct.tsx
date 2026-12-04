import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Check, ChevronLeft, ChevronRight, MessageCircle, Minus, Plus, Ruler, X } from 'lucide-react';
import { useTitle } from '../../lib/useTitle';
import { useOverlay } from '../../lib/useLockScroll';
import { whatsappShareUrl } from '../../lib/site';
import { DemoNote } from '../../components/DemoNote';
import { ease } from '../../lib/motion';
import { DEPTS, PRODUCTS, bySlug } from './data';
import { BASE, Frame, ProductCard, useBag } from './parts';

const GUIDE = [
  ['XS', '80', '62', '86'],
  ['S', '84', '66', '90'],
  ['M', '90', '72', '96'],
  ['L', '96', '78', '102'],
  ['XL', '102', '84', '108'],
  ['XXL', '108', '90', '114'],
];

function SizeGuide({ open, onClose }: { open: boolean; onClose: () => void }) {
  useOverlay(open, onClose);
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]">
          <motion.div className="absolute inset-0 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sg-title"
            className="absolute bottom-0 left-0 right-0 max-h-[85svh] overflow-y-auto bg-[#F8F6F2] p-6 sm:left-auto sm:top-0 sm:max-h-none sm:w-[440px] sm:p-8"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.55, ease }}
          >
            <div className="flex items-center justify-between">
              <h2 id="sg-title" className="font-bodoni text-[28px]">Size guide</h2>
              <button type="button" autoFocus onClick={onClose} className="grid h-10 w-10 place-items-center" aria-label="Close size guide">
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-[#6B6258]">Body measurements in centimetres. If you are between sizes, choose the larger for outerwear.</p>
            <table className="mt-6 w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-black/15 text-[11px] uppercase tracking-[0.15em] text-[#6B6258]">
                  <th className="py-3 font-normal">Size</th>
                  <th className="py-3 font-normal">Chest</th>
                  <th className="py-3 font-normal">Waist</th>
                  <th className="py-3 font-normal">Hip</th>
                </tr>
              </thead>
              <tbody>
                {GUIDE.map((r) => (
                  <tr key={r[0]} className="border-b border-black/10">
                    {r.map((c, i) => (
                      <td key={i} className={`py-3 tabular-nums ${i === 0 ? 'font-medium' : ''}`}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-6 text-[13px] leading-relaxed text-[#4E4840]">
              Still unsure? A client advisor can recommend a size on WhatsApp — share your height and usual size.
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Accordion({ items }: { items: [string, React.ReactNode][] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t border-black/10">
      {items.map(([t, body], i) => (
        <div key={t} className="border-b border-black/10">
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between py-4 text-left text-[11.5px] uppercase tracking-[0.2em]">
            {t}
            {open === i ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.4, ease }} className="overflow-hidden">
                <div className="pb-5 text-[13.5px] leading-relaxed text-[#4E4840]">{body}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function AtProduct() {
  const { slug } = useParams();
  const p = bySlug(slug);
  const { add, setOpen } = useBag();
  const [view, setView] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [err, setErr] = useState(false);
  const [added, setAdded] = useState(false);
  const [guide, setGuide] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  useTitle(p ? `${p.name} — ATELIER 09` : 'Piece not found — ATELIER 09');

  useEffect(() => {
    setView(0);
    setErr(false);
    setAdded(false);
    setSize(p && p.sizes.length === 1 ? p.sizes[0] : null);
  }, [slug, p]);

  if (!p) {
    return (
      <main className="mx-auto max-w-[1600px] px-5 py-32 text-center sm:px-8">
        <h1 className="font-bodoni text-5xl">This piece is no longer available.</h1>
        <Link to={`${BASE}/all`} className="mt-8 inline-block text-[11.5px] uppercase tracking-[0.2em] underline underline-offset-[6px]">Browse all pieces</Link>
      </main>
    );
  }

  const related = PRODUCTS.filter((x) => x.slug !== p.slug && (x.dept === p.dept || x.dept === 'objects')).slice(0, 4);
  const onAdd = () => {
    if (!size) {
      setErr(true);
      return;
    }
    add(p.slug, size);
    setAdded(true);
    setTimeout(() => setOpen(true), 350);
  };
  const waMsg = `Hello ATELIER 09, I would like to order the ${p.name} (${p.ref}) in ${p.colour}${size ? `, size ${size}` : ''}. Could you confirm availability?`;
  const onStrip = () => {
    const el = strip.current;
    if (el) setView(Math.round(el.scrollLeft / el.clientWidth));
  };
  const many = p.views.length > 1;
  const go = (d: number) => {
    const n = p.views.length;
    const i = (view + d + n) % n;
    setView(i);
    const el = strip.current;
    if (el && el.offsetParent) el.scrollTo({ left: i * el.clientWidth, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <main>
      <div className="mx-auto max-w-[1600px] px-5 pt-6 sm:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#6B6258]">
          <Link to={`${BASE}/${p.dept}`} className="inline-flex min-h-[32px] items-center gap-1.5 hover:text-[#16140F]">
            <ArrowLeft className="h-3.5 w-3.5" /> {DEPTS[p.dept].title}
          </Link>
          <span>/</span>
          <span>{p.type}</span>
        </nav>
      </div>

      <div className="mx-auto grid max-w-[1600px] gap-8 px-0 pb-20 pt-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:pt-8">
        {/* gallery */}
        <div className="lg:col-span-7">
          {/* mobile: swipe strip */}
          <div className="relative lg:hidden">
            <div ref={strip} onScroll={onStrip} tabIndex={0} role="region" className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto" aria-label="Product images">
              {p.views.map((v, i) => (
                <Frame key={i} view={v} sizes="100vw" priority={i === 0} className="aspect-[3/4] w-full shrink-0 snap-center" />
              ))}
            </div>
            {many && (
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
                <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="grid h-11 w-11 place-items-center rounded-full bg-[#F8F6F2]/90 text-[#16140F] shadow-sm hover:bg-white">
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.4} />
                </button>
                <span className="min-w-[3.5rem] rounded-full bg-[#F8F6F2]/90 px-3 py-1 text-center text-[12px] tabular-nums text-[#16140F]" aria-live="polite">
                  {view + 1} / {p.views.length}
                </span>
                <button type="button" onClick={() => go(1)} aria-label="Next image" className="grid h-11 w-11 place-items-center rounded-full bg-[#F8F6F2]/90 text-[#16140F] shadow-sm hover:bg-white">
                  <ChevronRight className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>
            )}
          </div>
          {/* desktop: thumbs + main */}
          <div className={`hidden gap-4 lg:grid ${many ? 'lg:grid-cols-[88px_1fr]' : ''}`}>
            {many && (
            <div className="flex flex-col gap-3" role="tablist" aria-label="Product views">
              {p.views.map((v, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={view === i}
                  aria-label={`View ${i + 1}: ${v.alt}`}
                  onClick={() => setView(i)}
                  className={`transition-opacity ${view === i ? 'opacity-100 ring-1 ring-[#16140F] ring-offset-2 ring-offset-[#F8F6F2]' : 'opacity-60 hover:opacity-100'}`}
                >
                  <Frame view={v} sizes="88px" className="aspect-[3/4]" />
                </button>
              ))}
            </div>
            )}
            <div className="relative aspect-[4/5] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={view} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
                  <Frame view={p.views[view] ?? p.views[0]} sizes="55vw" priority className="h-full w-full" />
                </motion.div>
              </AnimatePresence>
              {many && (
              <div className="absolute bottom-5 right-5 z-10 flex items-center gap-2">
                <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="grid h-11 w-11 place-items-center rounded-full bg-[#F8F6F2]/90 text-[#16140F] shadow-sm hover:bg-white">
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.4} />
                </button>
                <span className="min-w-[3.5rem] rounded-full bg-[#F8F6F2]/90 px-3 py-1 text-center text-[12px] tabular-nums text-[#16140F]" aria-live="polite">
                  {view + 1} / {p.views.length}
                </span>
                <button type="button" onClick={() => go(1)} aria-label="Next image" className="grid h-11 w-11 place-items-center rounded-full bg-[#F8F6F2]/90 text-[#16140F] shadow-sm hover:bg-white">
                  <ChevronRight className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>
            )}
            </div>
          </div>
        </div>

        {/* details */}
        <div className="px-5 sm:px-0 lg:col-span-5 lg:col-start-8">
          <div className="lg:sticky lg:top-24">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B6258]">{p.ref}{p.tag ? ` · ${p.tag}` : ''}</p>
            <h1 className="mt-3 font-bodoni text-[clamp(2.4rem,4vw,3.6rem)] leading-[0.98]">{p.name}</h1>
            <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-[#4E4840]">{p.blurb}</p>
            <p className="mt-4 text-[12.5px] text-[#6B6258]">Made in small runs · Concept shop: stock is not live</p>

            <div className="mt-8 flex items-center gap-3 text-[13px]">
              <span className="h-5 w-5 rounded-full ring-1 ring-black/20 ring-offset-2 ring-offset-[#F8F6F2]" style={{ background: p.swatch }} aria-hidden />
              <span>Colour: {p.colour}</span>
            </div>

            <fieldset className="mt-8">
              <div className="flex items-center justify-between">
                <legend className="text-[11.5px] uppercase tracking-[0.2em]">Size</legend>
                {p.sizes.length > 1 && (
                  <button type="button" onClick={() => setGuide(true)} className="inline-flex min-h-[32px] items-center gap-1.5 text-[12px] text-[#6B6258] underline underline-offset-4 hover:text-[#16140F]">
                    <Ruler className="h-3.5 w-3.5" /> Size guide
                  </button>
                )}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.sizes.map((s) => {
                  const off = p.unavailable?.includes(s);
                  const on = size === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      disabled={off}
                      aria-pressed={on}
                      aria-label={off ? `${s}, unavailable` : s}
                      onClick={() => {
                        setSize(s);
                        setErr(false);
                        setAdded(false);
                      }}
                      className={`h-11 min-w-[3.2rem] border px-3 text-[13px] transition-colors ${
                        on ? 'border-[#16140F] bg-[#16140F] text-[#F8F6F2]' : off ? 'cursor-not-allowed border-black/10 text-black/25 line-through' : 'border-black/20 hover:border-[#16140F]'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
              {err && <p role="alert" className="mt-3 text-[12.5px] text-[#9A3B2A]">Please choose a size.</p>}
            </fieldset>

            <div className="mt-8 grid gap-3">
              <button type="button" onClick={onAdd} className="flex h-[52px] items-center justify-center gap-2 bg-[#16140F] text-[11.5px] uppercase tracking-[0.22em] text-[#F8F6F2] transition-colors hover:bg-[#2c2a25]">
                {added ? (<><Check className="h-4 w-4" /> Added to bag</>) : 'Add to bag'}
              </button>
              <a href={whatsappShareUrl(waMsg)} target="_blank" rel="noopener noreferrer" className="flex h-[52px] items-center justify-center gap-2 border border-[#16140F] text-[11.5px] uppercase tracking-[0.22em] transition-colors hover:bg-[#16140F] hover:text-[#F8F6F2]">
                <MessageCircle className="h-4 w-4" strokeWidth={1.4} /> Order this piece on WhatsApp
              </a>
              <DemoNote kind="order" className="text-[#6B6258]" />
            </div>

            <div className="mt-10">
              <Accordion
                items={[
                  ['Details', <ul className="space-y-1.5">{p.details.map((d) => <li key={d}>— {d}</li>)}</ul>],
                  ['Fabric & care', p.fabric],
                  ['Fit', p.fit],
                  ['Delivery & alterations', 'Delivery options and timings are confirmed with your order. Sleeve and hem alterations on tailoring are complimentary.'],
                ]}
              />
            </div>
          </div>
        </div>
      </div>

      <section className="border-t border-black/10 py-20" aria-labelledby="look">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
          <h2 id="look" className="font-bodoni text-[clamp(2rem,3.6vw,3.2rem)]">Complete the look</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {related.map((r) => (
              <li key={r.slug}>
                <ProductCard p={r} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <SizeGuide open={guide} onClose={() => setGuide(false)} />
    </main>
  );
}
