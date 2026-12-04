import { useMemo, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { Link, Route, Routes, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ConceptBar } from '../../components/ConceptBar';
import { DemoNote } from '../../components/DemoNote';
import { Img } from '../../lib/Img';
import { ease } from '../../lib/motion';

import { useTitle } from '../../lib/useTitle';
import { whatsappShareUrl } from '../../lib/site';
import NotFound from '../../pages/NotFound';

const B = '/concepts/plinth';
const RED = '#C2381A';

type Project = {
  slug: string;
  no: string;
  title: string;
  type: 'Residential' | 'Cultural' | 'Interiors';
  place: string;
  year: string;
  status: string;
  area: string;
  lede: string;
  body: string[];
  images: { n: string; alt: string; pos?: string }[];
};

const PROJECTS: Project[] = [
  {
    slug: 'stair-house',
    no: '01',
    title: 'Stair House',
    type: 'Residential',
    place: 'Kochi, Kerala',
    year: '2024',
    status: 'Completed',
    area: '420 m²',
    lede: 'A family house organised around a single board-formed concrete stair that carries daylight to every floor.',
    body: [
      'The brief asked for privacy from a busy street and generosity inside. We turned the house inward: the stair is a lightwell, a cooling chimney and the main room at once.',
      'Concrete was cast against rough-sawn timber so the walls hold the grain of the formwork — a surface that softens under raking light through the day.',
    ],
    images: [
      { n: 'rn-stairs', alt: 'Board-formed concrete stair washed in daylight' },
      { n: 'rn-stairs-2', alt: 'Interlocking concrete stair flights seen from below' },
    ],
  },
  {
    slug: 'light-slot-chapel',
    no: '02',
    title: 'Light Slot Chapel',
    type: 'Cultural',
    place: 'Coonoor, Tamil Nadu',
    year: '2023',
    status: 'Completed',
    area: '160 m²',
    lede: 'A small chapel where a single vertical slot is the only window.',
    body: [
      'Two leaning concrete walls almost touch, leaving a narrow opening to the sky. The light moves across the interior as a slow sundial.',
      'Everything else was removed: no ornament, no visible fixtures, one bench in local stone.',
    ],
    images: [
      { n: 'rn-slot', alt: 'Narrow vertical slot of sky between two tall concrete walls' },
      { n: 'pf-columns', alt: 'Slender white columns rising to a sculpted roof light' },
    ],
  },
  {
    slug: 'ceramicist-studio',
    no: '03',
    title: 'Studio for a Ceramicist',
    type: 'Interiors',
    place: 'Bengaluru, Karnataka',
    year: '2023',
    status: 'Completed',
    area: '95 m²',
    lede: 'A workroom of concrete, oak and north light for a potter and her archive.',
    body: [
      'An existing garage was opened to the north with a full-height glazed wall. Oak joinery holds glazes, tools and finished work in equal measure.',
      'The long table doubles as a place to throw, to draw and to eat with visiting clients.',
    ],
    images: [
      { n: 'pf-ivory-niche', alt: 'Curved ivory plaster wall with a soft niche in daylight' },
      { n: 'pf-marble-shadow', alt: 'Afternoon light and shadow across a pale marble floor' },
    ],
  },
  {
    slug: 'coastal-pavilion',
    no: '04',
    title: 'Coastal Pavilion',
    type: 'Residential',
    place: 'Alibaug, Maharashtra',
    year: '2025',
    status: 'In design',
    area: '210 m²',
    lede: 'A weekend house lifted on a plinth, open on three sides to the sea breeze.',
    body: [
      'The pavilion is a single folded roof over a stone base. Deep overhangs shade the terraces; sliding screens close it entirely during the monsoon.',
      'Shown here at model stage, as presented to the client.',
    ],
    images: [
      { n: 'rn-model-white-2', alt: 'White model of a folded-roof pavilion on a blue-grey base' },
      { n: 'rn-model-white', alt: 'Model of the pavilion seen from above' },
    ],
  },
  {
    slug: 'hill-terraces',
    no: '05',
    title: 'Hill Terraces',
    type: 'Residential',
    place: 'Pune, Maharashtra',
    year: '2025',
    status: 'In design',
    area: '2,800 m²',
    lede: 'Eighteen homes stepping down a hillside, each with a garden on the roof below.',
    body: [
      'The site is steep and planted with mature trees. Instead of levelling it, the homes follow the contour so every tree could stay.',
      'Shared paths run between the terraces, making the neighbourhood walkable from top to bottom.',
    ],
    images: [
      { n: 'rn-model-site', alt: 'Site model with blocks among model trees' },
      { n: 'rn-model-dark', alt: 'Timber model with angled struts on a dark background' },
    ],
  },
  {
    slug: 'gallery-extension',
    no: '06',
    title: 'Gallery Extension',
    type: 'Cultural',
    place: 'Goa',
    year: '2022',
    status: 'Completed',
    area: '640 m²',
    lede: 'Two new rooms for a private collection, set into the garden of a colonial house.',
    body: [
      'The extension is deliberately quiet: two pale concrete volumes, top-lit, connected to the old house by a glazed bridge.',
      'Inside, there are no windows at eye level — only the art, and a single view out at the end of the route.',
    ],
    images: [
      { n: 'rn-block', alt: 'Pale concrete volumes against a clear sky' },
      { n: 'pf-wall-stairs', alt: 'Minimal white wall with a thin stair' },
    ],
  },
];
const bySlug = (s?: string) => PROJECTS.find((p) => p.slug === s);

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black bg-white">
      <div className="mx-auto grid h-14 max-w-[1600px] grid-cols-2 items-center px-4 sm:grid-cols-4 sm:px-6">
        <Link to={B} className="inline-flex min-h-[44px] items-center font-archivo text-[15px] font-bold tracking-[-0.01em]">Plinth Architects</Link>
        <span className="hidden font-archivo text-[13px] text-black/60 sm:block">Architecture &amp; interiors</span>
        <nav className="col-span-1 flex justify-end gap-4 font-archivo sm:gap-6 text-[13px] sm:col-span-2" aria-label="Plinth Architects">
          <Link to={`${B}#work`} className="inline-flex min-h-[44px] items-center hover:text-[#C2381A]">Work</Link>
          <Link to={`${B}#practice`} className="inline-flex min-h-[44px] items-center hover:text-[#C2381A]">Practice</Link>
          <Link to={`${B}#contact`} className="inline-flex min-h-[44px] items-center hover:text-[#C2381A]">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

function Index() {
  const [type, setType] = useState<'All' | Project['type']>('All');
  const [hover, setHover] = useState<Project | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 30 });
  const sy = useSpring(y, { stiffness: 300, damping: 30 });
  const ref = useRef<HTMLDivElement>(null);
  const list = useMemo(() => (type === 'All' ? PROJECTS : PROJECTS.filter((p) => p.type === type)), [type]);
  const move = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set(e.clientX - r.left + 24);
    y.set(e.clientY - r.top - 120);
  };

  return (
    <section id="work" className="scroll-mt-14 border-t border-black">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 py-5">
          <h2 className="font-archivo text-[13px] font-bold uppercase tracking-[0.04em]">Index of work</h2>
          <div role="group" aria-label="Filter projects" className="flex gap-4 font-archivo text-[13px]">
            {(['All', 'Residential', 'Cultural', 'Interiors'] as const).map((t) => (
              <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={`inline-flex min-h-[44px] min-w-[24px] items-center justify-center ${type === t ? 'text-[#C2381A] underline underline-offset-4' : 'text-black/60 hover:text-black'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div ref={ref} className="relative" onMouseMove={move} onMouseLeave={() => setHover(null)}>
          <div className="hidden grid-cols-12 border-y border-black py-2 font-archivo text-[11px] uppercase tracking-[0.06em] text-black/60 md:grid">
            <span className="col-span-1">No.</span>
            <span className="col-span-5">Project</span>
            <span className="col-span-2">Type</span>
            <span className="col-span-3">Location</span>
            <span className="col-span-1 text-right">Year</span>
          </div>
          <ul>
            {list.map((p) => (
              <li key={p.slug} className="border-b border-black/15">
                <Link
                  to={`${B}/project/${p.slug}`}
                  onMouseEnter={() => setHover(p)}
                  onFocus={() => setHover(p)}
                  onBlur={() => setHover(null)}
                  className="group grid grid-cols-[3rem_1fr_auto] items-center gap-3 py-4 font-archivo md:grid-cols-12 md:py-5"
                >
                  <span className="text-[13px] text-black/60 md:col-span-1">{p.no}</span>
                  <span className="flex items-center gap-4 md:col-span-5">
                    <span className="aspect-[4/3] w-20 shrink-0 overflow-hidden [@media(hover:hover)_and_(min-width:768px)]:hidden">
                      <Img name={p.images[0].n} alt="" sizes="80px" className="h-full w-full" />
                    </span>
                    <span className="text-[clamp(1.3rem,2.4vw,2.2rem)] font-medium leading-tight tracking-[-0.02em] transition-colors group-hover:text-[#C2381A]">{p.title}</span>
                  </span>
                  <span className="hidden text-[13.5px] md:col-span-2 md:block">{p.type}</span>
                  <span className="hidden text-[13.5px] md:col-span-3 md:block">{p.place}</span>
                  <span className="text-right text-[13.5px] tabular-nums md:col-span-1">{p.year}</span>
                </Link>
              </li>
            ))}
          </ul>
          <AnimatePresence>
            {hover && (
              <motion.div
                key={hover.slug}
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 z-10 hidden w-[300px] md:block"
                style={{ x: sx, y: sy }}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <Img name={hover.images[0].n} alt="" sizes="300px" className="h-full w-full" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [f, setF] = useState({ name: '', kind: 'New house', site: '', note: '' });
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (f.name.trim().length < 2 || f.note.trim().length < 10) return setErr('Please add your name and a short description.');
    setErr('');
    setMsg(`Commission enquiry — Plinth Architects\n\nName: ${f.name}\nProject: ${f.kind}\nSite: ${f.site || 'Not specified'}\n\n${f.note}`);
  };
  const input = 'w-full border-0 border-b border-black bg-transparent px-0 py-2.5 font-archivo text-[16px] focus:border-[#C2381A] focus:ring-0';
  return (
    <section id="contact" className="scroll-mt-14 border-t border-black bg-[#F3F2EF]">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-20 sm:px-6 lg:grid-cols-4">
        <h2 className="font-archivo text-[13px] font-bold uppercase tracking-[0.04em]">Commissions</h2>
        <p className="font-archivo text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.02em] lg:col-span-1">
          We take on a small number of new projects each year.
        </p>
        {!msg ? (
          <form onSubmit={submit} noValidate className="grid gap-6 lg:col-span-2 sm:grid-cols-2">
            <label className="font-archivo text-[11px] uppercase tracking-[0.06em] text-black/55">Name<input value={f.name} autoComplete="name" onChange={(e) => setF({ ...f, name: e.target.value })} className={input} /></label>
            <label className="font-archivo text-[11px] uppercase tracking-[0.06em] text-black/55">
              Project type
              <select value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value })} className={`${input} cursor-pointer`}>
                {['New house', 'Renovation', 'Interior', 'Cultural or public', 'Other'].map((k) => <option key={k}>{k}</option>)}
              </select>
            </label>
            <label className="font-archivo text-[11px] uppercase tracking-[0.06em] text-black/55 sm:col-span-2">Site location<input value={f.site} onChange={(e) => setF({ ...f, site: e.target.value })} className={input} /></label>
            <label className="font-archivo text-[11px] uppercase tracking-[0.06em] text-black/55 sm:col-span-2">About the project<textarea rows={3} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} className={`${input} resize-none`} /></label>
            {err && <p role="alert" className="font-archivo text-[13.5px] text-[#C2381A] sm:col-span-2">{err}</p>}
            <button type="submit" className="inline-flex h-12 items-center justify-between bg-black px-5 font-archivo text-[14px] text-white hover:bg-[#C2381A] sm:col-span-2">
              Prepare enquiry <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        ) : (
          <div role="status" className="lg:col-span-2">
            <pre className="whitespace-pre-wrap border border-black p-5 font-archivo text-[14px] leading-relaxed">{msg}</pre>
            <div className="mt-4 flex flex-wrap gap-3 font-archivo text-[14px]">
              <a href={whatsappShareUrl(msg)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 bg-black px-5 text-white hover:bg-[#C2381A]">Send on WhatsApp <ArrowUpRight className="h-4 w-4" /></a>
              <button type="button" onClick={() => setMsg(null)} className="h-12 border border-black px-5">Edit</button>
            </div>
            <DemoNote kind="enquiry" className="mt-4 font-archivo" />
          </div>
        )}
      </div>
    </section>
  );
}

function Home() {
  useTitle('Plinth Architects — Buildings of light and restraint');
  return (
    <main>
      <section className="mx-auto grid max-w-[1600px] gap-6 px-4 pb-10 pt-10 sm:px-6 lg:grid-cols-4 lg:pt-16">
        <motion.h1
          className="font-archivo text-[clamp(3rem,8.4vw,9rem)] font-bold leading-[0.86] tracking-[-0.045em] lg:col-span-3"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
        >
          Buildings of light <span style={{ color: RED }}>and restraint.</span>
        </motion.h1>
        <p className="self-end font-archivo text-[15px] leading-relaxed text-black/70">
          An architecture practice designing houses, cultural buildings and interiors across India, with a preference for
          few materials and a great deal of daylight.
        </p>
      </section>
      <section className="mx-auto grid max-w-[1600px] gap-4 px-4 pb-20 sm:px-6 lg:grid-cols-4">
        <Link to={`${B}/project/stair-house`} className="group relative block aspect-[16/10] overflow-hidden lg:col-span-3">
          <Img name="rn-stairs" alt="Stair House: board-formed concrete stair in daylight" priority sizes="(min-width:1024px) 75vw, 100vw" className="h-full w-full transition-transform duration-[1.4s] ease-out group-hover:scale-[1.02]" />
        </Link>
        <div className="flex flex-col justify-between border-t border-black pt-3 font-archivo">
          <div className="flex justify-between text-[13px]"><span>01</span><span>2024</span></div>
          <div>
            <p className="text-[28px] font-medium leading-none tracking-[-0.02em]">Stair House</p>
            <p className="mt-2 text-[13.5px] text-black/60">Kochi, Kerala — Residential</p>
            <Link to={`${B}/project/stair-house`} className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-[13.5px] hover:text-[#C2381A]">View project <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
      <Index />
      <section id="practice" className="scroll-mt-14 border-t border-black">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-20 sm:px-6 lg:grid-cols-4">
          <h2 className="font-archivo text-[13px] font-bold uppercase tracking-[0.04em]">Practice</h2>
          <div className="space-y-5 font-archivo text-[15px] leading-relaxed text-black/75 lg:col-span-1">
            <p>The studio works as a small team, so every project is drawn by the people who will see it built.</p>
            <p>We begin with the site — light, wind, trees and neighbours — and let the building follow from what is already there.</p>
          </div>
          <div className="aspect-[4/3] overflow-hidden lg:col-span-2">
            <Img name="pf-sketches" alt="Sketches and pens spread across a timber desk" sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full" />
          </div>
          <ol className="grid gap-px bg-black/15 font-archivo sm:grid-cols-3 lg:col-span-3 lg:col-start-2">
            {[['Site', 'Every scheme starts with a survey of light and air.'], ['Material', 'Few materials, used honestly and left to age.'], ['Craft', 'Details drawn with the builders who make them.']].map(([t, d], i) => (
              <li key={t} className="bg-white p-5">
                <span className="text-[13px]" style={{ color: RED }}>0{i + 1}</span>
                <p className="mt-6 text-[20px] font-medium">{t}</p>
                <p className="mt-1 text-[13.5px] text-black/60">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Contact />
    </main>
  );
}

function ProjectPage() {
  const { slug } = useParams();
  const p = bySlug(slug);
  useTitle(p ? `${p.title} — Plinth Architects` : 'Not found — Plinth Architects');
  if (!p) return <NotFound />;
  const i = PROJECTS.indexOf(p);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  return (
    <main>
      <div className="mx-auto max-w-[1600px] px-4 pt-6 sm:px-6">
        <Link to={`${B}#work`} className="inline-flex min-h-[44px] items-center gap-2 font-archivo text-[13px] hover:text-[#C2381A]"><ArrowLeft className="h-4 w-4" /> Index</Link>
      </div>
      <section className="mx-auto grid max-w-[1600px] gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4">
        <p className="font-archivo text-[13px]" style={{ color: RED }}>{p.no} / {p.type}</p>
        <h1 className="font-archivo text-[clamp(2.8rem,7vw,7rem)] font-bold leading-[0.88] tracking-[-0.045em] lg:col-span-3">{p.title}</h1>
      </section>
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
        <div className="aspect-[16/9] overflow-hidden">
          <Img name={p.images[0].n} alt={p.images[0].alt} priority sizes="100vw" className="h-full w-full" />
        </div>
      </div>
      <section className="mx-auto grid max-w-[1600px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-4">
        <dl className="grid grid-cols-2 gap-4 self-start border-t border-black pt-3 font-archivo text-[13px] lg:grid-cols-1">
          {[['Location', p.place], ['Year', p.year], ['Status', p.status], ['Area', p.area]].map(([k, v]) => (
            <div key={k}>
              <dt className="text-black/60">{k}</dt>
              <dd className="mt-0.5">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="lg:col-span-2">
          <p className="font-archivo text-[clamp(1.5rem,2.4vw,2.2rem)] font-medium leading-[1.15] tracking-[-0.02em]">{p.lede}</p>
          {p.body.map((b) => <p key={b} className="mt-6 font-archivo text-[16px] leading-relaxed text-black/70">{b}</p>)}
        </div>
      </section>
      {p.images[1] && (
        <div className="mx-auto grid max-w-[1600px] gap-4 px-4 sm:px-6 lg:grid-cols-4">
          <div className="aspect-[4/5] overflow-hidden lg:col-span-2 lg:col-start-2">
            <Img name={p.images[1].n} alt={p.images[1].alt} sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full" />
          </div>
        </div>
      )}
      <nav aria-label="More projects" className="mt-20 grid border-t border-black md:grid-cols-2">
        <Link to={`${B}/project/${prev.slug}`} className="group block border-b border-black/15 md:border-b-0 md:border-r md:border-black">
          <div className="flex items-end gap-6 px-4 py-10 sm:px-6">
            <ArrowLeft className="mb-2 h-8 w-8 shrink-0 transition-transform group-hover:-translate-x-2" />
            <div>
              <p className="font-archivo text-[13px] text-black/60">Previous project</p>
              <p className="mt-2 font-archivo text-[clamp(1.8rem,3.6vw,3.4rem)] font-bold leading-none tracking-[-0.04em] transition-colors group-hover:text-[#C2381A]">{prev.title}</p>
            </div>
          </div>
        </Link>
        <Link to={`${B}/project/${next.slug}`} className="group block">
          <div className="flex items-end justify-between gap-6 px-4 py-10 sm:px-6">
            <div>
              <p className="font-archivo text-[13px] text-black/60">Next project</p>
              <p className="mt-2 font-archivo text-[clamp(1.8rem,3.6vw,3.4rem)] font-bold leading-none tracking-[-0.04em] transition-colors group-hover:text-[#C2381A]">{next.title}</p>
            </div>
            <ArrowRight className="mb-2 h-8 w-8 shrink-0 transition-transform group-hover:translate-x-2" />
          </div>
        </Link>
      </nav>
    </main>
  );
}

export default function Nair() {
  return (
    <div className="min-h-svh bg-white font-archivo text-[#111]">
      <ConceptBar name="Plinth Architects" />
      <Header />
      <Routes>
        <Route index element={<Home />} />
        <Route path="project/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="border-t border-black">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-2 px-4 py-6 font-archivo text-[12.5px] text-black/55 sm:flex-row sm:px-6">
          <span className="font-bold text-black">Plinth Architects</span>
          <span>A fictional practice; projects are illustrative. A website concept by <Link to="/" className="inline-block py-1 underline underline-offset-4 hover:text-[#C2381A]">PixelForge</Link>.</span>
        </div>
      </footer>
    </div>
  );
}
