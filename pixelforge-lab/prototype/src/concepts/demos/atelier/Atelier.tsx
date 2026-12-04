import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { ConceptBar } from '../../components/ConceptBar';
import { DemoNote } from '../../components/DemoNote';
import '@fontsource-variable/bodoni-moda/opsz.css';
import '@fontsource-variable/bodoni-moda/opsz-italic.css';
import '@fontsource-variable/jost';
import { useOverlay } from '../../lib/useLockScroll';
import { whatsappShareUrl } from '../../lib/site';
import { ease } from '../../lib/motion';
import { bySlug } from './data';
import { BASE, BagProvider, Frame, orderMessage, useBag } from './parts';
import AtHome from './AtHome';
import AtCollection from './AtCollection';
import AtProduct from './AtProduct';
import AtStory from './AtStory';
import NotFound from '../../pages/NotFound';

const NAV = [
  { to: BASE, label: 'Home', end: true },
  { to: `${BASE}/all`, label: 'All pieces' },
  { to: `${BASE}/women`, label: 'Women' },
  { to: `${BASE}/men`, label: 'Men' },
  { to: `${BASE}/objects`, label: 'Objects' },
  { to: `${BASE}/story`, label: 'The House' },
];

function Header() {
  const { count, setOpen } = useBag();
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const home = pathname === BASE || pathname === `${BASE}/`;
  useOverlay(menu, () => setMenu(false));
  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const clear = home && !scrolled && !menu;

  return (
    <>
      <header
        className={`sticky top-0 z-50 font-jost transition-colors duration-500 ${
          clear ? '-mb-[64px] bg-transparent text-[#F8F6F2]' : 'bg-[#F8F6F2]/95 text-[#16140F] shadow-[0_1px_0_rgba(22,20,15,0.08)] backdrop-blur'
        }`}
      >
        <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-8">
          <nav aria-label="ATELIER 09" className="hidden items-center gap-4 text-[11.5px] xl:gap-7 uppercase tracking-[0.2em] lg:flex">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={'end' in n} className={({ isActive }) => `py-2 transition-opacity hover:opacity-60 ${isActive ? 'underline underline-offset-[6px]' : ''}`}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <button type="button" className="-ml-2 grid h-11 w-11 place-items-center lg:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>
            {menu ? <X className="h-5 w-5" /> : <span className="flex flex-col gap-[5px]"><span className="h-px w-5 bg-current" /><span className="h-px w-5 bg-current" /></span>}
          </button>
          <Link to={BASE} className="font-bodoni text-[22px] tracking-[0.18em] sm:text-[26px]" aria-label="ATELIER 09 home">
            ATELIER 09
          </Link>
          <div className="flex justify-end">
            <button type="button" onClick={() => setOpen(true)} className="flex h-11 items-center gap-2 text-[11.5px] uppercase tracking-[0.2em]" aria-label={`Shopping bag, ${count} items`}>
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.3} aria-hidden />
              <span className="hidden sm:inline">Bag</span>
              <span className="tabular-nums">({count})</span>
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {menu && (
          <motion.nav
            aria-label="ATELIER 09 mobile"
            className="fixed inset-0 z-40 overflow-y-auto bg-[#F8F6F2] px-6 pb-10 pt-28 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {NAV.map((n, i) => (
              <motion.div key={n.to} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i, ease, duration: 0.6 }}>
                <Link to={n.to} className="block border-b border-black/10 py-5 font-bodoni text-[34px] leading-none text-[#16140F]">
                  {n.label}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

function BagDrawer() {
  const { lines, open, setOpen, setQty, count, clear } = useBag();
  const [copied, setCopied] = useState(false);
  useOverlay(open, () => setOpen(false));
  const msg = orderMessage(lines);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] font-jost">
          <motion.div className="absolute inset-0 bg-[#16140F]/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            className="absolute bottom-0 right-0 flex max-h-[92svh] w-full flex-col bg-[#F8F6F2] text-[#16140F] sm:top-0 sm:max-h-none sm:max-w-[460px]"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease }}
          >
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
              <h2 className="font-bodoni text-[26px]">Your bag <span className="font-jost text-[13px] text-[#6B6258]">({count})</span></h2>
              <button type="button" autoFocus onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center" aria-label="Close bag">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6">
              {lines.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="font-bodoni text-[24px]">Your bag is empty.</p>
                  <p className="mt-2 text-[13px] text-[#6B6258]">Pieces you add will be kept here, even if you leave.</p>
                  <Link to={`${BASE}/all`} onClick={() => setOpen(false)} className="mt-8 inline-block border border-[#16140F] px-7 py-3 text-[11.5px] uppercase tracking-[0.2em] hover:bg-[#16140F] hover:text-[#F8F6F2]">
                    Browse all pieces
                  </Link>
                </div>
              ) : (
                <ul>
                  {lines.map((l) => {
                    const p = bySlug(l.slug)!;
                    return (
                      <li key={`${l.slug}-${l.size}`} className="grid grid-cols-[84px_1fr] gap-4 border-b border-black/10 py-5">
                        <Link to={`${BASE}/product/${p.slug}`} onClick={() => setOpen(false)}>
                          <Frame view={p.views[0]} sizes="84px" className="aspect-[3/4]" />
                        </Link>
                        <div className="flex flex-col">
                          <div className="flex justify-between gap-2">
                            <p className="text-[14px]">{p.name}</p>
                            <button type="button" onClick={() => setQty(l.slug, l.size, 0)} className="min-h-[24px] text-[11px] uppercase tracking-[0.15em] text-[#6B6258] underline-offset-4 hover:underline">
                              Remove
                            </button>
                          </div>
                          <p className="mt-1 text-[12.5px] text-[#6B6258]">{p.colour} · Size {l.size}</p>
                          <div className="mt-auto flex w-fit items-center border border-black/15">
                            <button type="button" className="grid h-9 w-9 place-items-center" aria-label={`Decrease quantity of ${p.name}`} onClick={() => setQty(l.slug, l.size, l.qty - 1)}>
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-6 text-center text-[13px] tabular-nums" aria-live="polite">{l.qty}</span>
                            <button type="button" className="grid h-9 w-9 place-items-center" aria-label={`Increase quantity of ${p.name}`} onClick={() => setQty(l.slug, l.size, l.qty + 1)}>
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
            {lines.length > 0 && (
              <div className="border-t border-black/10 px-6 pb-6 pt-5">
                <p className="text-[12.5px] leading-relaxed text-[#6B6258]">
                  Your bag is written out as a WhatsApp message, ready to send. In a live shop, an advisor would confirm availability, alterations and delivery.
                </p>
                <a href={whatsappShareUrl(msg)} target="_blank" rel="noopener noreferrer" className="mt-4 flex h-12 w-full items-center justify-center bg-[#16140F] text-[11.5px] uppercase tracking-[0.2em] text-[#F8F6F2] hover:bg-[#2c2a25]">
                  Order via WhatsApp
                </a>
                <DemoNote kind="order" className="mt-2 text-[#6B6258]" />
                <button type="button" onClick={() => setOpen(false)} className="mt-2 flex h-11 w-full items-center justify-center border border-[#16140F]/25 text-[11.5px] uppercase tracking-[0.2em] hover:border-[#16140F]">
                  Continue shopping
                </button>
                <p className="mt-3 text-[13px]">
                  Total: <span className="tabular-nums">{count}</span> {count === 1 ? 'piece' : 'pieces'}
                  <span className="text-[#6B6258]"> · this concept shows no prices</span>
                </p>
                <div className="mt-3 flex justify-between text-[11px] uppercase tracking-[0.15em] text-[#6B6258]">
                  <button
                    type="button"
                    className="inline-flex min-h-[32px] items-center gap-1.5 hover:text-[#16140F]"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(msg);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      } catch {
                        /* clipboard blocked */
                      }
                    }}
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {copied ? 'Copied' : 'Copy order'}
                  </button>
                  <button type="button" onClick={clear} className="min-h-[32px] hover:text-[#16140F]">Empty bag</button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

function Footer() {
  return (
    <footer className="bg-[#16140F] font-jost text-[#EDE8DF]">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-20 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-bodoni text-[40px] tracking-[0.12em]">ATELIER 09</p>
          <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-[#EDE8DF]/60">
            Quiet tailoring, made to last. A fictional fashion house created by PixelForge as a storefront concept — the
            products, people and services shown are illustrative.
          </p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#EDE8DF]/50">Shop</p>
          <ul className="mt-4 space-y-2.5 text-[13.5px]">
            {[['women', 'Women'], ['men', 'Men'], ['objects', 'Objects'], ['all', 'All pieces']].map(([p, l]) => (
              <li key={p}><Link to={`${BASE}/${p}`} className="inline-block py-1.5 hover:opacity-60">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#EDE8DF]/50">The House</p>
          <ul className="mt-4 space-y-2.5 text-[13.5px]">
            <li><Link to={`${BASE}/story`} className="inline-block py-1.5 hover:opacity-60">Our story</Link></li>
            <li>
              <a href={whatsappShareUrl('Hello ATELIER 09, I would like to book a made-to-measure appointment.')} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 hover:opacity-60">
                Book an appointment
              </a>
              <DemoNote kind="booking" className="mt-1 max-w-[17rem] text-[11px] text-[#EDE8DF]/70" />
            </li>
            <li><Link to="/" className="inline-block py-1.5 hover:opacity-60">Designed by PixelForge</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default function Atelier() {
  return (
    <BagProvider>
      <div className="min-h-svh bg-[#F8F6F2] font-jost text-[#16140F]">
        <ConceptBar name="ATELIER 09" />
        <Header />
        <Routes>
          <Route index element={<AtHome />} />
          <Route path="all" element={<AtCollection dept="all" />} />
          <Route path="women" element={<AtCollection dept="women" />} />
          <Route path="men" element={<AtCollection dept="men" />} />
          <Route path="objects" element={<AtCollection dept="objects" />} />
          <Route path="product/:slug" element={<AtProduct />} />
          <Route path="story" element={<AtStory />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <BagDrawer />
      </div>
    </BagProvider>
  );
}
