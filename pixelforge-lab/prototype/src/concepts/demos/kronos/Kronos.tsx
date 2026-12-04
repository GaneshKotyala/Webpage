import { useMemo, useState, type FormEvent } from 'react';
import { Link, Route, Routes, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Check, GitCompare, X } from 'lucide-react';
import { ConceptBar } from '../../components/ConceptBar';
import { DemoNote } from '../../components/DemoNote';
import { MobileMenu } from '../../components/MobileMenu';
import { Img } from '../../lib/Img';
import { ease } from '../../lib/motion';
import '@fontsource-variable/space-grotesk';
import { useTitle } from '../../lib/useTitle';
import { useOverlay } from '../../lib/useLockScroll';
import { whatsappShareUrl } from '../../lib/site';
import NotFound from '../../pages/NotFound';

/**
 * The held photographs of the Monolith and B-5 show real manufacturers' logos, so these two models
 * are drawn instead: original illustrations of a tall monitor and a bookshelf speaker whose cabinet
 * follows the chosen finish.
 */
function SpeakerArt({ hex = '#6B4229', title, className = '', shape = 'tower' }: { hex?: string; title?: string; className?: string; shape?: 'tower' | 'bookshelf' }) {
  const id = hex.replace('#', 'm') + shape;
  if (shape === 'bookshelf') {
    return (
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title} className={className}>
        <defs>
          <radialGradient id={`${id}-bg`} cx="50%" cy="40%" r="70%"><stop offset="0" stopColor="#25272B" /><stop offset="1" stopColor="#0B0C0D" /></radialGradient>
          <linearGradient id={`${id}-face`} x1="0" x2="1"><stop offset="0" stopColor={hex} /><stop offset=".6" stopColor={hex} /><stop offset="1" stopColor="#000" stopOpacity=".35" /></linearGradient>
          <radialGradient id={`${id}-cone`} cx="45%" cy="40%" r="60%"><stop offset="0" stopColor="#3B3E43" /><stop offset=".7" stopColor="#17181A" /><stop offset="1" stopColor="#0C0D0E" /></radialGradient>
          <radialGradient id={`${id}-dome`} cx="40%" cy="35%" r="65%"><stop offset="0" stopColor="#C9CDD2" /><stop offset=".5" stopColor="#5A5E64" /><stop offset="1" stopColor="#16171A" /></radialGradient>
        </defs>
        <rect width="800" height="600" fill={`url(#${id}-bg)`} />
        {/* two speakers on a low shelf */}
        <rect x="120" y="452" width="560" height="14" rx="3" fill="#2A2B2E" />
        <rect x="120" y="466" width="560" height="6" fill="#000" opacity=".5" />
        {[200, 476].map((x) => (
          <g key={x}>
            <path d={`M${x + 124} 214 L${x + 146} 222 L${x + 146} 446 L${x + 124} 452 Z`} fill={hex} opacity=".6" />
            <rect x={x} y="214" width="124" height="238" rx="5" fill={`url(#${id}-face)`} />
            <rect x={x + 9} y="223" width="106" height="220" rx="3" fill="#121315" />
            <circle cx={x + 62} cy="262" r="20" fill="#0A0B0C" />
            <circle cx={x + 62} cy="262" r="9" fill={`url(#${id}-dome)`} />
            <circle cx={x + 62} cy="350" r="46" fill="#0A0B0C" />
            <circle cx={x + 62} cy="350" r="38" fill={`url(#${id}-cone)`} />
            <circle cx={x + 62} cy="350" r="11" fill="#0E0F11" stroke="#33363B" strokeWidth="1.5" />
            <rect x={x + 52} y="424" width="20" height="2.5" rx="1.2" fill="#FFFFFF" opacity=".35" />
          </g>
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title} className={className}>
      <defs>
        <radialGradient id={`${id}-bg`} cx="50%" cy="38%" r="70%"><stop offset="0" stopColor="#24262A" /><stop offset="1" stopColor="#0B0C0D" /></radialGradient>
        <linearGradient id={`${id}-side`} x1="0" x2="1"><stop offset="0" stopColor={hex} stopOpacity=".55" /><stop offset="1" stopColor={hex} /></linearGradient>
        <linearGradient id={`${id}-face`} x1="0" x2="1"><stop offset="0" stopColor={hex} /><stop offset=".55" stopColor={hex} /><stop offset="1" stopColor="#000" stopOpacity=".35" /></linearGradient>
        <radialGradient id={`${id}-cone`} cx="45%" cy="40%" r="60%"><stop offset="0" stopColor="#3B3E43" /><stop offset=".7" stopColor="#17181A" /><stop offset="1" stopColor="#0C0D0E" /></radialGradient>
        <radialGradient id={`${id}-dome`} cx="40%" cy="35%" r="65%"><stop offset="0" stopColor="#C9CDD2" /><stop offset=".5" stopColor="#5A5E64" /><stop offset="1" stopColor="#16171A" /></radialGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#${id}-bg)`} />
      <ellipse cx="400" cy="532" rx="190" ry="16" fill="#000" opacity=".55" />
      {/* cabinet: side, face, front baffle */}
      <path d="M470 92 L506 104 L506 520 L470 530 Z" fill={`url(#${id}-side)`} />
      <rect x="294" y="92" width="176" height="438" rx="6" fill={`url(#${id}-face)`} />
      <rect x="306" y="104" width="152" height="414" rx="3" fill="#121315" />
      {/* tweeter */}
      <circle cx="382" cy="168" r="30" fill="#0A0B0C" />
      <circle cx="382" cy="168" r="22" fill="#1C1D20" stroke="#2C2E33" strokeWidth="2" />
      <circle cx="382" cy="168" r="11" fill={`url(#${id}-dome)`} />
      {/* woofer */}
      <circle cx="382" cy="300" r="66" fill="#0A0B0C" />
      <circle cx="382" cy="300" r="58" fill="#202226" />
      <circle cx="382" cy="300" r="50" fill={`url(#${id}-cone)`} />
      <circle cx="382" cy="300" r="16" fill="#0E0F11" stroke="#33363B" strokeWidth="1.5" />
      {/* port and badge */}
      <rect x="342" y="430" width="80" height="16" rx="8" fill="#050506" />
      <rect x="368" y="488" width="28" height="3" rx="1.5" fill="#FFFFFF" opacity=".35" />
      {/* edge light */}
      <rect x="294" y="92" width="2" height="438" fill="#FFFFFF" opacity=".12" />
    </svg>
  );
}

/** A model's picture: a photograph, or one of the speaker drawings. */
function Visual({ v, hex, sizes, priority, className = '', alt }: { v: Model['images'][number]; hex?: string; sizes: string; priority?: boolean; className?: string; alt?: string }) {
  if (v.n === 'art:monolith') return <SpeakerArt hex={hex} title={alt} className={className} />;
  if (v.n === 'art:b-5') return <SpeakerArt shape="bookshelf" hex={hex} title={alt} className={className} />;
  return <Img name={v.n} alt={alt ?? ''} pos={v.pos} priority={priority} sizes={sizes} className={className} />;
}

const B = '/concepts/kronos';

type Model = {
  id: string;
  name: string;
  line: 'Headphones' | 'Speakers';
  pitch: string;
  desc: string;
  images: { n: string; alt: string; pos?: string }[];
  finishes: { name: string; hex: string }[];
  spec: Record<string, string>;
  box: string[];
};

const KEYS = ['Type', 'Drivers', 'Frequency response', 'Connectivity', 'Battery', 'Weight'];

const MODELS: Model[] = [
  {
    id: 'kr-1',
    name: 'KR-1',
    line: 'Headphones',
    pitch: 'Wireless over-ear with adaptive noise control.',
    desc: 'Machined aluminium yokes, memory-foam cushions and a tuning built for long listening without fatigue.',
    images: [
      { n: 'kr-phones-flat', alt: 'KR-1 headphones resting flat on a dark surface' },
    ],
    finishes: [{ name: 'Graphite', hex: '#2B2D30' }, { name: 'Silver', hex: '#B9BEC3' }],
    spec: { Type: 'Closed-back, over-ear', Drivers: '40 mm beryllium-coated', 'Frequency response': '4 Hz – 40 kHz', Connectivity: 'Bluetooth 5.3, USB-C audio', Battery: 'Up to 38 h', Weight: '285 g' },
    box: ['KR-1 headphones', 'Hard travel case', 'USB-C cable', '3.5 mm cable'],
  },
  {
    id: 'kr-1-studio',
    name: 'KR-1 Studio',
    line: 'Headphones',
    pitch: 'Wired reference headphones for mixing.',
    desc: 'A neutral, uncoloured response with replaceable pads and cable — made to be serviced, not replaced.',
    images: [
      { n: 'kr-phones-angle', alt: 'KR-1 Studio headphones at an angle in low light' },
      { n: 'kr-phones-rim', alt: 'Rim-lit silhouette of KR-1 Studio headphones' },
    ],
    finishes: [{ name: 'Matte Black', hex: '#141516' }],
    spec: { Type: 'Closed-back, over-ear', Drivers: '45 mm dynamic', 'Frequency response': '5 Hz – 35 kHz', Connectivity: 'Detachable 3.5 / 6.3 mm', Battery: 'Not applicable', Weight: '310 g' },
    box: ['KR-1 Studio headphones', 'Coiled and straight cables', '6.3 mm adapter', 'Pouch'],
  },
  {
    id: 'monolith',
    name: 'Monolith',
    line: 'Speakers',
    pitch: 'Active studio monitors in solid walnut.',
    desc: 'A two-way active monitor with a hand-finished walnut cabinet, tuned flat for the desk and the living room alike.',
    images: [{ n: 'art:monolith', alt: 'Illustration of the Monolith, a tall two-way monitor with a walnut cabinet' }],
    finishes: [{ name: 'Walnut', hex: '#6B4229' }, { name: 'Graphite', hex: '#3A3C40' }],
    spec: { Type: 'Active two-way monitor, pair', Drivers: '165 mm woofer, 25 mm tweeter', 'Frequency response': '38 Hz – 24 kHz', Connectivity: 'Bluetooth 5.3, Wi-Fi, analogue in', Battery: 'Not applicable', Weight: '7.2 kg per speaker' },
    box: ['Two monitors', 'Speaker link cable', 'Power cables'],
  },
  {
    id: 'b-5',
    name: 'B-5',
    line: 'Speakers',
    pitch: 'Bookshelf speakers with room correction.',
    desc: 'Compact two-way speakers that measure your room and adjust themselves for a balanced sound.',
    images: [
      { n: 'art:b-5', alt: 'Illustration of a pair of B-5 bookshelf speakers on a low shelf' },
    ],
    finishes: [{ name: 'Black', hex: '#1B1B1C' }, { name: 'Walnut', hex: '#6B4229' }],
    spec: { Type: 'Active two-way, pair', Drivers: '130 mm woofer, 25 mm tweeter', 'Frequency response': '42 Hz – 24 kHz', Connectivity: 'Wi-Fi, HDMI eARC, optical', Battery: 'Not applicable', Weight: '6.4 kg per speaker' },
    box: ['Two speakers', 'Speaker link cable', 'Power cables', 'HDMI cable'],
  },
  {
    id: 'm-8',
    name: 'M-8',
    line: 'Speakers',
    pitch: 'Active studio monitor, honest to the last detail.',
    desc: 'An 8-inch woven-fibre woofer and waveguide tweeter for accurate imaging at the mixing desk.',
    images: [{ n: 'kr-driver', alt: 'Close-up of the M-8 woven woofer and tweeter' }],
    finishes: [{ name: 'Black', hex: '#111213' }],
    spec: { Type: 'Active two-way monitor', Drivers: '200 mm woven woofer, 25 mm tweeter', 'Frequency response': '35 Hz – 25 kHz', Connectivity: 'XLR, TRS', Battery: 'Not applicable', Weight: '9.2 kg' },
    box: ['M-8 monitor', 'Power cable', 'Isolation pads'],
  },
];
const get = (id?: string) => MODELS.find((m) => m.id === id);

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0E0F10]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8">
        <Link to={B} className="font-grotesk text-[20px] font-medium tracking-[0.32em]">KRONOS</Link>
        <nav className="flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.12em] text-white/70 sm:gap-6" aria-label="KRONOS">
          <Link to={`${B}#range`} className="hidden py-3 hover:text-white sm:inline">Range</Link>
          <Link to={`${B}#compare`} className="hidden py-3 hover:text-white sm:inline">Compare</Link>
          <Link to={`${B}#stores`} className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-4 text-white hover:bg-white hover:text-black">Availability</Link>
          <MobileMenu
            brand="KRONOS"
            hideAt="sm:hidden"
            bg="#0E0F10"
            fg="#F2F2F0"
            buttonClass="-mr-2 text-white"
            linkClass="font-grotesk text-[30px] font-medium normal-case tracking-normal"
            links={[
              { to: B, label: 'Home' },
              { to: `${B}#range`, label: 'Range' },
              { to: `${B}#compare`, label: 'Compare' },
              { to: `${B}#stores`, label: 'Availability' },
            ]}
          />
        </nav>
      </div>
    </header>
  );
}

function Card({ m }: { m: Model }) {
  return (
    <Link to={`${B}/${m.id}`} className="group block border border-white/10 bg-[#141617] transition-colors hover:border-white/30">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Visual v={m.images[0]} hex={m.finishes[0].hex} alt={m.images[0].alt} sizes="(min-width:1024px) 33vw, 100vw" className="h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
        <span className="absolute left-4 top-4 font-mono text-[11px] uppercase tracking-[0.15em] text-white/60">{m.line}</span>
      </div>
      <div className="flex items-end justify-between gap-4 p-5">
        <div>
          <h3 className="font-grotesk text-[26px] font-medium leading-none">{m.name}</h3>
          <p className="mt-2 text-[13.5px] text-white/60">{m.pitch}</p>
        </div>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-white/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
      </div>
    </Link>
  );
}

function Compare() {
  const [ids, setIds] = useState<string[]>(['kr-1', 'kr-1-studio']);
  const [open, setOpen] = useState(false);
  useOverlay(open, () => setOpen(false));
  const toggle = (id: string) => setIds((s) => (s.includes(id) ? s.filter((x) => x !== id) : s.length >= 3 ? [...s.slice(1), id] : [...s, id]));
  const chosen = ids.map((i) => get(i)!);

  return (
    <section id="compare" className="scroll-mt-20 border-y border-white/10 py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/50">02 — Compare</p>
        <h2 className="mt-4 font-grotesk text-[clamp(2.2rem,4.5vw,4rem)] font-medium leading-none tracking-[-0.02em]">Side by side.</h2>
        <p className="mt-4 text-[14px] text-white/60">Select two or three models.</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {MODELS.map((m) => {
            const on = ids.includes(m.id);
            return (
              <button key={m.id} type="button" aria-pressed={on} onClick={() => toggle(m.id)} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[12px] transition-colors ${on ? 'border-white bg-white text-black' : 'border-white/20 text-white/80 hover:border-white/50'}`}>
                {on && <Check className="h-3.5 w-3.5" />} {m.name}
              </button>
            );
          })}
          <button type="button" disabled={ids.length < 2} onClick={() => setOpen(true)} className="ml-auto inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-5 py-2 font-mono text-[12px] uppercase tracking-[0.1em] text-black disabled:opacity-30">
            <GitCompare className="h-4 w-4" /> Compare {ids.length}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[70] grid place-items-center p-3 sm:p-8">
            <motion.div className="absolute inset-0 bg-black/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.div role="dialog" aria-modal="true" aria-label="Model comparison" className="relative max-h-[90svh] w-full max-w-5xl overflow-auto border border-white/15 bg-[#121415]" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }} transition={{ duration: 0.45, ease }}>
              <div className="sticky top-0 flex items-center justify-between border-b border-white/10 bg-[#121415] p-5">
                <p className="font-mono text-[12px] uppercase tracking-[0.15em] text-white/60">Comparison</p>
                <button type="button" autoFocus onClick={() => setOpen(false)} aria-label="Close comparison" className="grid h-9 w-9 place-items-center"><X className="h-5 w-5" /></button>
              </div>
              <table className="w-full min-w-[560px] text-left">
                <thead>
                  <tr>
                    <th className="w-[22%] p-5" />
                    {chosen.map((m) => (
                      <th key={m.id} className="p-5 align-bottom">
                        <div className="aspect-[4/3] overflow-hidden"><Visual v={m.images[0]} hex={m.finishes[0].hex} sizes="25vw" className="h-full w-full" /></div>
                        <p className="mt-3 font-grotesk text-[22px] font-medium">{m.name}</p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-[13.5px]">
                  {KEYS.map((k) => (
                    <tr key={k} className="border-t border-white/10">
                      <th scope="row" className="p-5 font-mono text-[11px] font-normal uppercase tracking-[0.12em] text-white/50">{k}</th>
                      {chosen.map((m) => <td key={m.id} className="p-5 text-white/85">{m.spec[k]}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Availability({ preset }: { preset?: string }) {
  const [f, setF] = useState({ model: preset ?? 'KR-1', city: '', name: '', phone: '' });
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!f.city.trim() || f.name.trim().length < 2) return setErr('Add your city and name.');
    setErr('');
    setMsg(`Hello KRONOS, is the ${f.model} available to try or buy near ${f.city}?\n\nName: ${f.name}${f.phone ? `\nPhone: ${f.phone}` : ''}`);
  };
  const input = 'w-full border-0 border-b border-white/20 bg-transparent px-0 py-3 text-[15px] text-white placeholder:text-white/35 focus:border-white focus:ring-0';
  return (
    <section id="stores" className="mx-auto grid max-w-[1440px] scroll-mt-20 gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/50">03 — Availability</p>
        <h2 className="mt-4 font-grotesk text-[clamp(2.2rem,4.5vw,4rem)] font-medium leading-none tracking-[-0.02em]">Hear it before you buy.</h2>
        <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-white/60">Tell us where you are and which model you are interested in, and we write the enquiry for you to send. Stock is not checked live on this concept site.</p>
      </div>
      {!msg ? (
        <form onSubmit={submit} noValidate className="grid gap-6 sm:grid-cols-2">
          <label className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50 sm:col-span-2">
            Model
            <select value={f.model} onChange={(e) => setF({ ...f, model: e.target.value })} className={`${input} mt-1 cursor-pointer font-grotesk normal-case tracking-normal [&>option]:bg-[#0E0F10]`}>
              {MODELS.map((m) => <option key={m.id}>{m.name}</option>)}
            </select>
          </label>
          <label className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">City<input value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} className={`${input} mt-1 font-grotesk normal-case tracking-normal`} /></label>
          <label className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">Name<input value={f.name} autoComplete="name" onChange={(e) => setF({ ...f, name: e.target.value })} className={`${input} mt-1 font-grotesk normal-case tracking-normal`} /></label>
          <label className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50 sm:col-span-2">Phone (optional)<input type="tel" value={f.phone} autoComplete="tel" onChange={(e) => setF({ ...f, phone: e.target.value })} className={`${input} mt-1 font-grotesk normal-case tracking-normal`} /></label>
          {err && <p role="alert" className="text-[13.5px] text-[#FF8A5C] sm:col-span-2">{err}</p>}
          <button type="submit" className="h-12 bg-white font-mono text-[12px] uppercase tracking-[0.12em] text-black hover:bg-white/85 sm:col-span-2">Check availability</button>
        </form>
      ) : (
        <div role="status">
          <pre className="whitespace-pre-wrap border border-white/15 p-5 font-mono text-[13px] leading-relaxed text-white/85">{msg}</pre>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={whatsappShareUrl(msg)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center bg-white px-6 font-mono text-[12px] uppercase tracking-[0.12em] text-black">Send on WhatsApp</a>
            <button type="button" onClick={() => setMsg(null)} className="h-12 border border-white/25 px-6 font-mono text-[12px] uppercase tracking-[0.12em]">Edit</button>
          </div>
          <DemoNote kind="enquiry" className="mt-4 text-white" />
        </div>
      )}
    </section>
  );
}

function Home() {
  useTitle('KRONOS — Engineered listening');
  const [line, setLine] = useState<'All' | Model['line']>('All');
  const list = useMemo(() => (line === 'All' ? MODELS : MODELS.filter((m) => m.line === line)), [line]);
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid min-h-[calc(100svh-100px)] max-w-[1440px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/50">Headphones &amp; speakers · Designed in-house</p>
            <motion.h1 className="mt-6 font-grotesk text-[clamp(3.4rem,9vw,8.6rem)] font-medium leading-[0.9] tracking-[-0.04em]" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease }}>
              Engineered<br />listening.
            </motion.h1>
            <p className="mt-8 max-w-md text-[15.5px] leading-relaxed text-white/60">Headphones and speakers designed around one measurement that matters: how long you want to keep listening.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to={`${B}/kr-1`} className="inline-flex h-12 items-center gap-2 bg-white px-6 font-mono text-[12px] uppercase tracking-[0.12em] text-black hover:bg-white/85">Explore KR-1 <ArrowUpRight className="h-4 w-4" /></Link>
              <Link to={`${B}#range`} className="inline-flex h-12 items-center border border-white/25 px-6 font-mono text-[12px] uppercase tracking-[0.12em] hover:border-white">The range</Link>
            </div>
          </div>
          <motion.div className="relative lg:col-span-6" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease }}>
            <div className="aspect-square overflow-hidden">
              <Img name="kr-driver" alt="Close-up of a speaker's woven woofer and tweeter" priority sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full" />
            </div>
            <dl className="absolute -bottom-4 left-4 grid grid-cols-3 gap-px border border-white/15 bg-white/10 font-mono text-[11px] backdrop-blur sm:left-8">
              {[['35 Hz', 'Low extension'], ['200 mm', 'Woven woofer'], ['±1.5 dB', 'Tolerance']].map(([v, k]) => (
                <div key={k} className="bg-[#0E0F10]/80 px-4 py-3">
                  <dt className="sr-only">{k}</dt>
                  <dd className="text-[15px] text-white">{v}</dd>
                  <dd className="mt-0.5 uppercase tracking-[0.1em] text-white/45">{k}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </section>

      <section id="range" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-24 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/50">01 — Range</p>
            <h2 className="mt-4 font-grotesk text-[clamp(2.2rem,4.5vw,4rem)] font-medium leading-none tracking-[-0.02em]">Five instruments.</h2>
          </div>
          <div role="group" aria-label="Filter range" className="flex gap-2">
            {(['All', 'Headphones', 'Speakers'] as const).map((l) => (
              <button key={l} type="button" aria-pressed={line === l} onClick={() => setLine(l)} className={`rounded-full border px-4 py-2 font-mono text-[12px] transition-colors ${line === l ? 'border-white bg-white text-black' : 'border-white/20 text-white/70 hover:border-white/50'}`}>{l}</button>
            ))}
          </div>
        </div>
        <motion.ul layout className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((m) => (
              <motion.li key={m.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                <Card m={m} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </section>
      <Compare />
      <Availability />
    </main>
  );
}

function ProductRoute() {
  const { id } = useParams();
  return <Product key={id} id={id} />;
}

function Product({ id }: { id?: string }) {
  const m = get(id);
  const [img, setImg] = useState(0);
  const [finish, setFinish] = useState(0);
  useTitle(m ? `${m.name} — KRONOS` : 'Not found — KRONOS');
  if (!m) return <NotFound />;
  const others = MODELS.filter((x) => x.id !== m.id).slice(0, 3);
  return (
    <main>
      <div className="mx-auto max-w-[1440px] px-5 pt-8 sm:px-8">
        <Link to={`${B}#range`} className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.12em] text-white/60 hover:text-white"><ArrowLeft className="h-4 w-4" /> Range</Link>
      </div>
      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-10 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden border border-white/10">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={img} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                <Visual v={m.images[img]} hex={m.finishes[finish].hex} alt={m.images[img].alt + (m.images[img].n.startsWith('art:') ? `, in ${m.finishes[finish].name}` : '')} priority sizes="(min-width:1024px) 58vw, 100vw" className="h-full w-full" />
              </motion.div>
            </AnimatePresence>
          </div>
          {m.images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {m.images.map((x, i) => (
                <button key={x.n} type="button" aria-label={`Show image ${i + 1}`} aria-pressed={img === i} onClick={() => setImg(i)} className={`aspect-[4/3] w-24 overflow-hidden border transition-colors ${img === i ? 'border-white' : 'border-white/15 opacity-60 hover:opacity-100'}`}>
                  <Img name={x.n} alt="" sizes="96px" className="h-full w-full" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/50">{m.line}</p>
          <h1 className="mt-3 font-grotesk text-[clamp(3rem,6vw,5.4rem)] font-medium leading-[0.9] tracking-[-0.03em]">{m.name}</h1>
          <p className="mt-5 text-[17px] text-white/85">{m.pitch}</p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-white/60">{m.desc}</p>
          <fieldset className="mt-8">
            <legend className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">Finish — {m.finishes[finish].name}</legend>
            <div className="mt-3 flex gap-3">
              {m.finishes.map((f, i) => (
                <button key={f.name} type="button" aria-label={f.name} aria-pressed={finish === i} onClick={() => setFinish(i)} className={`h-9 w-9 rounded-full ring-offset-2 ring-offset-[#0E0F10] transition ${finish === i ? 'ring-2 ring-white' : 'ring-1 ring-white/30'}`} style={{ background: f.hex }} />
              ))}
            </div>
            {m.finishes.length > 1 && <p className="mt-2 text-[12px] text-white/60">{m.images[0].n.startsWith('art:') ? 'Illustration; it follows the finish you choose.' : 'Photography shows the first finish.'}</p>}
          </fieldset>
          <a href={whatsappShareUrl(`Hello KRONOS, I am interested in the ${m.name} in ${m.finishes[finish].name}. Is it available near me?`)} target="_blank" rel="noopener noreferrer" className="mt-8 flex h-12 items-center justify-center bg-white font-mono text-[12px] uppercase tracking-[0.12em] text-black hover:bg-white/85">
            Ask about availability
          </a>
          <DemoNote kind="enquiry" className="mt-2 text-white" />
          <dl className="mt-10 border-t border-white/10">
            {KEYS.map((k) => (
              <div key={k} className="grid grid-cols-[42%_1fr] gap-4 border-b border-white/10 py-3.5 text-[13.5px]">
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/45">{k}</dt>
                <dd className="text-white/85">{m.spec[k]}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.12em] text-white/45">In the box</p>
          <ul className="mt-3 space-y-1.5 text-[13.5px] text-white/75">{m.box.map((b) => <li key={b}>— {b}</li>)}</ul>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] border-t border-white/10 px-5 py-20 sm:px-8">
        <h2 className="font-grotesk text-[28px] font-medium">Also in the range</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{others.map((o) => <li key={o.id}><Card m={o} /></li>)}</ul>
      </section>
    </main>
  );
}

export default function Kronos() {
  return (
    <div className="min-h-svh bg-[#0E0F10] font-grotesk text-[#E9ECEE]">
      <ConceptBar name="KRONOS" tone="light" />
      <Header />
      <Routes>
        <Route index element={<Home />} />
        <Route path=":id" element={<ProductRoute />} />
      </Routes>
      <footer className="border-t border-white/10 px-5 py-12 font-mono text-[11.5px] text-white/45 sm:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 sm:flex-row">
          <span className="font-grotesk text-[15px] tracking-[0.3em] text-white">KRONOS</span>
          <span>A fictional audio brand — a website concept by <Link to="/" className="inline-block py-1 underline underline-offset-4 hover:text-white">PixelForge</Link>. Specifications are illustrative.</span>
        </div>
      </footer>
    </div>
  );
}
