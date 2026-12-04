import { useMemo, useState } from 'react';
import { Link, Route, Routes, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Clock, Plus } from 'lucide-react';
import { panelProps, tabProps } from '../../lib/tabs';
import { ConceptBar } from '../../components/ConceptBar';
import { DemoNote } from '../../components/DemoNote';
import { MobileMenu } from '../../components/MobileMenu';
import { Img } from '../../lib/Img';
import { Reveal, ease } from '../../lib/motion';
import '@fontsource-variable/cormorant';
import '@fontsource-variable/cormorant/wght-italic.css';
import '@fontsource-variable/manrope';
import { useTitle } from '../../lib/useTitle';
import { useStored } from '../../lib/useStored';
import { whatsappShareUrl } from '../../lib/site';
import NotFound from '../../pages/NotFound';

const B = '/concepts/verdure';
const C = { bg: '#E9EBE3', paper: '#F4F5F0', ink: '#232A23', soft: '#5C665A', sage: '#6E7D62', line: 'rgba(35,42,35,0.14)' };

type T = { id: string; name: string; mins: number; desc: string };
const TREATMENTS: Record<string, T[]> = {
  Hair: [
    { id: 'cut-finish', name: 'Cut & finish', mins: 60, desc: 'Consultation, wash, precision cut and a considered blow-dry.' },
    { id: 'restyle', name: 'Restyle', mins: 90, desc: 'A full change of shape, with time to talk through the options.' },
    { id: 'blowdry', name: 'Blow-dry', mins: 45, desc: 'Wash and finish — smooth, textured or set curls.' },
  ],
  Colour: [
    { id: 'gloss', name: 'Gloss & tone', mins: 45, desc: 'Refreshes shine and softens brassiness between colour appointments.' },
    { id: 'balayage', name: 'Hand-painted balayage', mins: 180, desc: 'Natural, low-maintenance lightness painted freehand.' },
    { id: 'roots', name: 'Root colour', mins: 75, desc: 'Regrowth coverage with a gentle, ammonia-free formula.' },
  ],
  Grooming: [
    { id: 'clipper', name: 'Clipper cut', mins: 40, desc: 'Tapered or skin fade, finished with a hot towel.' },
    { id: 'beard', name: 'Beard sculpt', mins: 30, desc: 'Shape, line-up and conditioning oil.' },
    { id: 'shave', name: 'Traditional wet shave', mins: 45, desc: 'Hot towels, straight razor and a cooling balm.' },
  ],
  Rituals: [
    { id: 'scalp', name: 'Scalp ritual', mins: 30, desc: 'Exfoliation, massage and a botanical treatment at the basin.' },
    { id: 'repair', name: 'Bond repair treatment', mins: 25, desc: 'Restores strength to coloured or heat-styled hair.' },
  ],
};
const ALL = Object.values(TREATMENTS).flat();
const byId = (id: string) => ALL.find((t) => t.id === id)!;
const fmt = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ''}` : `${m}m`);

const TEAM = [
  ['Ana', 'Precision cutting and short shapes'],
  ['Joel', 'Grooming, fades and wet shaves'],
  ['Mira', 'Colour, balayage and glossing'],
  ['Any stylist', 'First available appointment'],
];

function useSelection() {
  return useStored<string[]>('verdure-selection', []);
}

function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur" style={{ background: `${C.bg}EE` }}>
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 sm:px-10">
        <Link to={B} className="flex items-baseline gap-3">
          <span className="font-cormorant text-[30px] font-medium leading-none tracking-[0.02em]">Verdure</span>
          <span className="hidden text-[11px] uppercase tracking-[0.25em] sm:inline" style={{ color: C.soft }}>hair · grooming</span>
        </Link>
        <nav className="flex items-center gap-2 text-[13px] md:gap-7" aria-label="Verdure">
          <Link to={`${B}#treatments`} className="hidden py-3 hover:opacity-60 md:inline">Treatments</Link>
          <Link to={`${B}#space`} className="hidden py-3 hover:opacity-60 md:inline">The Space</Link>
          <Link to={`${B}#visit`} className="hidden py-3 hover:opacity-60 md:inline">Visit</Link>
          <Link to={`${B}/book`} className="inline-flex min-h-[44px] items-center rounded-full px-6" style={{ background: C.ink, color: C.paper }}>Book</Link>
          <MobileMenu
            brand="Verdure"
            hideAt="md:hidden"
            bg={C.bg}
            fg={C.ink}
            linkClass="font-cormorant text-[34px] leading-none"
            links={[
              { to: B, label: 'Home' },
              { to: `${B}#treatments`, label: 'Treatments' },
              { to: `${B}#space`, label: 'The Space' },
              { to: `${B}#visit`, label: 'Visit' },
              { to: `${B}/book`, label: 'Book an appointment' },
            ]}
          />
        </nav>
      </div>
    </header>
  );
}

function Home() {
  useTitle('Verdure — Hair, grooming and calm');
  const [tab, setTab] = useState('Hair');
  const [sel, setSel] = useSelection();
  const nav = useNavigate();
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const total = sel.reduce((m, id) => m + (byId(id)?.mins ?? 0), 0);

  return (
    <main>
      <section className="mx-auto grid max-w-[1400px] items-end gap-10 px-5 pb-16 pt-10 sm:px-10 lg:grid-cols-12 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-6 lg:pb-10">
          <motion.h1
            className="font-cormorant text-[clamp(3.6rem,8.5vw,8.6rem)] font-light leading-[0.88]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease }}
          >
            Hair, grooming <em className="font-normal" style={{ color: C.sage }}>and calm.</em>
          </motion.h1>
          <p className="mt-8 max-w-md text-[16px] leading-relaxed" style={{ color: C.soft }}>
            A quiet salon of travertine, brass and plants. Unrushed appointments, honest advice and products we would use
            ourselves.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to={`${B}/book`} className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-[14px]" style={{ background: C.ink, color: C.paper }}>
              Book an appointment <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to={`${B}#treatments`} className="rounded-full border px-8 py-4 text-[14px]" style={{ borderColor: C.line }}>Treatments</Link>
          </div>
        </div>
        <div className="relative lg:col-span-6">
          <motion.div className="aspect-[4/5] overflow-hidden rounded-t-[999px]" initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 1.6, ease }}>
            <Img name="vd-curl" alt="Long brown hair set in soft, loose curls" priority sizes="(min-width:1024px) 45vw, 100vw" className="h-full w-full" pos="50% 40%" />
          </motion.div>
          <div className="absolute -bottom-6 -left-4 hidden w-[38%] overflow-hidden rounded-t-[999px] border-[6px] sm:block lg:-left-16" style={{ borderColor: C.bg }}>
            <div className="aspect-[3/4]">
              <Img name="vd-serums" alt="Serum bottles with dried botanicals" sizes="20vw" className="h-full w-full" />
            </div>
          </div>
        </div>
      </section>

      <section id="treatments" className="scroll-mt-20 py-24 lg:py-32" style={{ background: C.paper }}>
        <div className="mx-auto max-w-[1100px] px-5 sm:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-cormorant text-[clamp(2.8rem,5vw,4.6rem)] font-light leading-none">Treatments</h2>
            <p className="max-w-sm text-[14px]" style={{ color: C.soft }}>Select treatments to build your booking. Timings include consultation.</p>
          </div>
          <div role="tablist" aria-label="Treatment categories" className="no-scrollbar mt-10 flex gap-6 overflow-x-auto border-b" style={{ borderColor: C.line }}>
            {Object.keys(TREATMENTS).map((k) => (
              <button key={k} type="button" {...tabProps('vd-treat', Object.keys(TREATMENTS), tab, setTab, k)} className="relative min-h-[44px] shrink-0 pb-4 font-cormorant text-[24px]" style={{ color: tab === k ? C.ink : C.soft }}>
                {k}
                {tab === k && <motion.span layoutId="vd-tab" className="absolute inset-x-0 -bottom-px h-[2px]" style={{ background: C.ink }} />}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={tab} {...panelProps('vd-treat', tab)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
            <ul>
              {TREATMENTS[tab].map((t) => {
                const on = sel.includes(t.id);
                return (
                  <li key={t.id} className="grid grid-cols-[1fr_auto] items-center gap-6 border-b py-6" style={{ borderColor: C.line }}>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-4">
                        <h3 className="font-cormorant text-[26px] leading-tight">{t.name}</h3>
                        <span className="inline-flex items-center gap-1.5 text-[12px]" style={{ color: C.soft }}>
                          <Clock className="h-3.5 w-3.5" /> {fmt(t.mins)}
                        </span>
                      </div>
                      <p className="mt-1 max-w-lg text-[14px]" style={{ color: C.soft }}>{t.desc}</p>
                    </div>
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-label={on ? `Remove ${t.name} from booking` : `Add ${t.name} to booking`}
                      onClick={() => toggle(t.id)}
                      className="grid h-11 w-11 place-items-center rounded-full border transition-colors"
                      style={on ? { background: C.ink, color: C.paper, borderColor: C.ink } : { borderColor: C.line }}
                    >
                      {on ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </button>
                  </li>
                );
              })}
            </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section id="space" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 py-24 sm:px-10 lg:py-32">
        <Reveal>
          <h2 className="font-cormorant text-[clamp(2.8rem,5vw,4.6rem)] font-light leading-none">The Space</h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {[
            ['vd-arch-mirrors', 'Black and white view of arched mirrors along the salon', 'rounded-t-[999px]'],
            ['vd-cut-profile', 'Profile of a fresh short haircut against white', ''],
            ['vd-wash', 'Client relaxing at the wash basin', 'lg:mt-20'],
            ['vd-plants', 'Stylist at work behind large green plants', 'rounded-t-[999px] lg:mt-10'],
          ].map(([n, a, c]) => (
            <div key={n} className={`aspect-[3/4] overflow-hidden ${c}`}>
              <Img name={n} alt={a} sizes="(min-width:1024px) 24vw, 50vw" className="h-full w-full" />
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 lg:py-32" style={{ background: C.ink, color: C.paper }}>
        <div className="mx-auto grid max-w-[1100px] gap-12 px-5 sm:px-10 lg:grid-cols-2">
          <h2 className="font-cormorant text-[clamp(2.6rem,4.6vw,4.2rem)] font-light leading-[1]">The team</h2>
          <ul>
            {TEAM.slice(0, 3).map(([n, s]) => (
              <li key={n} className="flex items-baseline justify-between gap-6 border-b border-white/15 py-5">
                <span className="font-cormorant text-[28px]">{n}</span>
                <span className="text-right text-[14px] opacity-70">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="visit" className="mx-auto grid max-w-[1100px] scroll-mt-20 gap-10 px-5 py-24 sm:px-10 md:grid-cols-3">
        {[
          ['Visit', 'Calle del Olmo 7, Madrid', '(illustrative address)'],
          ['Hours', 'Tuesday – Saturday', '9:30 – 19:30 · Late Thursday to 21:00'],
          ['Before you come', 'Arrive five minutes early', 'Please give 24 hours’ notice to change an appointment'],
        ].map(([h, a, b]) => (
          <div key={h} className="border-t pt-5" style={{ borderColor: C.ink }}>
            <p className="text-[11px] uppercase tracking-[0.25em]" style={{ color: C.soft }}>{h}</p>
            <p className="mt-3 font-cormorant text-[24px]">{a}</p>
            <p className="mt-1 text-[13.5px]" style={{ color: C.soft }}>{b}</p>
          </div>
        ))}
      </section>

      <AnimatePresence>
        {sel.length > 0 && (
          <motion.div
            className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-xl items-center justify-between gap-4 rounded-full py-2 pl-6 pr-2 shadow-2xl"
            style={{ background: C.ink, color: C.paper }}
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ duration: 0.5, ease }}
          >
            <p className="text-[13px]">
              {sel.length} {sel.length === 1 ? 'treatment' : 'treatments'} · about {fmt(total)}
            </p>
            <button type="button" onClick={() => nav(`${B}/book`)} className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-[13px]" style={{ background: C.paper, color: C.ink }}>
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function Book() {
  useTitle('Book — Verdure');
  const [sel, setSel] = useSelection();
  const [step, setStep] = useState(sel.length ? 1 : 0);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [who, setWho] = useState('Any stylist');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');

  const days = useMemo(() => {
    const out: Date[] = [];
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    while (out.length < 12) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0 && d.getDay() !== 1) out.push(new Date(d));
    }
    return out;
  }, []);
  const times = ['9:30', '10:30', '11:30', '13:00', '14:00', '15:30', '16:30', '17:30'];
  const total = sel.reduce((m, id) => m + (byId(id)?.mins ?? 0), 0);
  const dayLabel = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

  const STEPS = ['Treatments', 'Day & time', 'Your details', 'Confirm'];
  const next = () => {
    setErr('');
    if (step === 0 && !sel.length) return setErr('Choose at least one treatment.');
    if (step === 1 && (!day || !time)) return setErr('Choose a day and a time.');
    if (step === 2 && (name.trim().length < 2 || phone.replace(/\D/g, '').length < 7)) return setErr('Add your name and a phone number.');
    setStep(step + 1);
  };
  const msg = `Hello Verdure, I would like to request an appointment.\n\nTreatments: ${sel.map((id) => byId(id).name).join(', ')} (about ${fmt(total)})\nDay: ${day ? dayLabel(day) : ''}\nTime: ${time}\nStylist: ${who}\nName: ${name}\nPhone: ${phone}`;

  return (
    <main className="mx-auto max-w-[900px] px-5 py-14 sm:px-10 lg:py-20">
      <Link to={B} className="inline-flex min-h-[44px] items-center gap-2 text-[13px]" style={{ color: C.soft }}><ArrowLeft className="h-4 w-4" /> Back to Verdure</Link>
      <h1 className="mt-6 font-cormorant text-[clamp(3rem,7vw,5.4rem)] font-light leading-none">Book an appointment</h1>
      <ol className="mt-10 grid grid-cols-4 gap-2" aria-label="Booking steps">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? 'step' : undefined}>
            <span className="block h-[2px] transition-colors" style={{ background: i <= step ? C.ink : C.line }} />
            <span className="mt-2 hidden text-[12px] sm:block" style={{ color: i === step ? C.ink : C.soft }}>{s}</span>
          </li>
        ))}
      </ol>

      <AnimatePresence mode="wait">
        <motion.section key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease }} className="mt-12">
          {step === 0 && (
            <div className="space-y-10">
              {Object.entries(TREATMENTS).map(([k, list]) => (
                <fieldset key={k}>
                  <legend className="text-[11px] uppercase tracking-[0.25em]" style={{ color: C.soft }}>{k}</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {list.map((t) => {
                      const on = sel.includes(t.id);
                      return (
                        <button key={t.id} type="button" aria-pressed={on} onClick={() => setSel((s) => (on ? s.filter((x) => x !== t.id) : [...s, t.id]))} className="rounded-full border px-4 py-2.5 text-[14px] transition-colors" style={on ? { background: C.ink, color: C.paper, borderColor: C.ink } : { borderColor: C.line }}>
                          {t.name} <span className="opacity-80">· {fmt(t.mins)}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>
          )}
          {step === 1 && (
            <div className="space-y-10">
              <fieldset>
                <legend className="text-[11px] uppercase tracking-[0.25em]" style={{ color: C.soft }}>Day</legend>
                <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
                  {days.map((d) => {
                    const iso = d.toISOString();
                    const on = day === iso;
                    return (
                      <button key={iso} type="button" aria-pressed={on} aria-label={dayLabel(iso)} onClick={() => setDay(iso)} className="flex w-16 shrink-0 flex-col items-center rounded-2xl border py-3 transition-colors" style={on ? { background: C.ink, color: C.paper, borderColor: C.ink } : { borderColor: C.line }}>
                        <span className="text-[11px] uppercase tracking-[0.15em] opacity-70">{d.toLocaleDateString('en-GB', { weekday: 'short' })}</span>
                        <span className="font-cormorant text-[26px] leading-none">{d.getDate()}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-[12.5px]" style={{ color: C.soft }}>Closed Sunday and Monday.</p>
              </fieldset>
              <fieldset>
                <legend className="text-[11px] uppercase tracking-[0.25em]" style={{ color: C.soft }}>Preferred time</legend>
                <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
                  {times.map((t) => (
                    <button key={t} type="button" aria-pressed={time === t} onClick={() => setTime(t)} className="rounded-full border py-2.5 text-[14px] transition-colors" style={time === t ? { background: C.ink, color: C.paper, borderColor: C.ink } : { borderColor: C.line }}>
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>
          )}
          {step === 2 && (
            <div className="grid gap-8 sm:grid-cols-2">
              <label className="text-[11px] uppercase tracking-[0.25em]" style={{ color: C.soft }}>
                Name
                <input value={name} autoComplete="name" onChange={(e) => setName(e.target.value)} className="mt-2 w-full border-0 border-b bg-transparent px-0 py-3 text-[16px] normal-case tracking-normal focus:ring-0" style={{ borderColor: C.line, color: C.ink }} />
              </label>
              <label className="text-[11px] uppercase tracking-[0.25em]" style={{ color: C.soft }}>
                Phone
                <input type="tel" value={phone} autoComplete="tel" onChange={(e) => setPhone(e.target.value)} className="mt-2 w-full border-0 border-b bg-transparent px-0 py-3 text-[16px] normal-case tracking-normal focus:ring-0" style={{ borderColor: C.line, color: C.ink }} />
              </label>
              <fieldset className="sm:col-span-2">
                <legend className="text-[11px] uppercase tracking-[0.25em]" style={{ color: C.soft }}>Stylist</legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {TEAM.map(([n, s]) => (
                    <button key={n} type="button" aria-pressed={who === n} onClick={() => setWho(n)} className="rounded-2xl border p-4 text-left transition-colors" style={who === n ? { background: C.ink, color: C.paper, borderColor: C.ink } : { borderColor: C.line }}>
                      <span className="font-cormorant text-[22px]">{n}</span>
                      <span className="block text-[13px] opacity-70">{s}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>
          )}
          {step === 3 && (
            <div>
              <dl className="divide-y border-y" style={{ borderColor: C.line }}>
                {[
                  ['Treatments', sel.map((id) => byId(id).name).join(', ')],
                  ['Duration', `About ${fmt(total)}`],
                  ['When', `${day ? dayLabel(day) : ''} at ${time}`],
                  ['Stylist', who],
                  ['Contact', `${name} · ${phone}`],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 py-4 text-[15px]" style={{ borderColor: C.line }}>
                    <dt style={{ color: C.soft }}>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-[14px]" style={{ color: C.soft }}>Your request opens in WhatsApp, ready to send. It is a request, not a confirmed appointment.</p>
              <a href={whatsappShareUrl(msg)} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 text-[14px]" style={{ background: C.ink, color: C.paper }}>
                Send request on WhatsApp <ArrowRight className="h-4 w-4" />
              </a>
              <DemoNote kind="booking" className="mt-4" />
            </div>
          )}
        </motion.section>
      </AnimatePresence>

      {err && <p role="alert" className="mt-6 text-[14px] text-[#8B3A2B]">{err}</p>}
      <div className="mt-12 flex items-center justify-between border-t pt-6" style={{ borderColor: C.line }}>
        <button type="button" disabled={step === 0} onClick={() => { setErr(''); setStep(step - 1); }} className="min-h-[44px] px-2 text-[14px] disabled:opacity-30">Back</button>
        {step < 3 && (
          <button type="button" onClick={next} className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[14px]" style={{ background: C.ink, color: C.paper }}>
            Continue <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </main>
  );
}

export default function Verdure() {
  return (
    <div className="min-h-svh font-['Manrope_Variable',system-ui,sans-serif]" style={{ background: C.bg, color: C.ink }}>
      <ConceptBar name="Verdure" />
      <Header />
      <Routes>
        <Route index element={<Home />} />
        <Route path="book" element={<Book />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="px-5 py-12 text-center text-[13px] sm:px-10" style={{ color: C.soft }}>
        <p className="font-cormorant text-[26px]" style={{ color: C.ink }}>Verdure</p>
        <p className="mt-2">A fictional salon — a website concept by <Link to="/" className="underline underline-offset-4">PixelForge</Link>.</p>
      </footer>
    </div>
  );
}
