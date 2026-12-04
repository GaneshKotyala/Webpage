import { useMemo, useState, type FormEvent } from 'react';
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, MapPin, Minus, Phone, Plus, Printer } from 'lucide-react';
import { panelProps, tabProps } from '../../lib/tabs';
import { ConceptBar } from '../../components/ConceptBar';
import { DemoNote } from '../../components/DemoNote';
import { Img } from '../../lib/Img';
import { Reveal, ease } from '../../lib/motion';
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import '@fontsource-variable/dm-sans';
import { useTitle } from '../../lib/useTitle';
import { whatsappShareUrl } from '../../lib/site';
import NotFound from '../../pages/NotFound';

const B = '/concepts/solene-table';
const C = { bg: '#F2E8DA', ink: '#2A1F18', soft: '#6B5A4C', clay: '#8A5129', line: 'rgba(42,31,24,0.15)' };

type Dish = { name: string; desc: string; tags?: string[] };
const MENU: Record<string, { note: string; dishes: Dish[] }> = {
  Breakfast: {
    note: 'Served 8:30 – 11:30, Tuesday to Sunday',
    dishes: [
      { name: 'Sourdough, whipped ricotta & poached egg', desc: 'Shaved roasted carrot, dukkah, soft herbs', tags: ['V'] },
      { name: 'Brown butter cardamom brioche', desc: 'Citrus glaze, toasted hazelnut', tags: ['V'] },
      { name: 'Slow eggs with greens', desc: 'Garlic yoghurt, chilli butter, flatbread', tags: ['V'] },
      { name: 'Seasonal fruit & labneh', desc: 'Honey, bee pollen, pistachio', tags: ['V', 'GF'] },
    ],
  },
  Lunch: {
    note: 'Served 12:30 – 15:00',
    dishes: [
      { name: 'Heirloom tomato salad', desc: 'Basil oil, soft-boiled quail egg, olive crumb', tags: ['V', 'GF'] },
      { name: 'Hand-cut saffron tagliatelle', desc: 'Braised wild mushrooms, aged parmesan', tags: ['V'] },
      { name: 'Grilled market fish', desc: 'Fennel, saffron broth, charred lemon', tags: ['GF'] },
      { name: 'Toasted brioche, crab & chilli', desc: 'Lemon, herbs, brown crab mayonnaise' },
    ],
  },
  Dinner: {
    note: 'Served 19:00 – 22:30. Tasting menu on Friday and Saturday',
    dishes: [
      { name: 'Seared scallops', desc: 'Pea, brown butter, pickled shallot', tags: ['GF'] },
      { name: 'Slow-roasted lamb shoulder', desc: 'Smoked aubergine, pomegranate, mint', tags: ['GF'] },
      { name: 'Charred hispi cabbage', desc: 'Miso butter, crispy shallots', tags: ['V'] },
      { name: 'Aged beef, potato terrine', desc: 'Bone marrow sauce, watercress' },
    ],
  },
  Sweets: {
    note: 'Available at lunch and dinner',
    dishes: [
      { name: 'Olive oil cake', desc: 'Crème fraîche, roasted plums', tags: ['V'] },
      { name: 'Dark chocolate pot', desc: 'Sea salt, rye crumb', tags: ['V'] },
      { name: 'Burnt honey custard', desc: 'Thyme shortbread', tags: ['V'] },
    ],
  },
};

const HOURS = [
  ['Tuesday – Thursday', '8:30 – 22:30'],
  ['Friday – Saturday', '8:30 – 23:30'],
  ['Sunday', '8:30 – 16:00'],
  ['Monday', 'Closed'],
];

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b backdrop-blur" style={{ background: `${C.bg}F0`, borderColor: C.line }}>
      <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <nav className="hidden gap-8 text-[13px] md:flex" aria-label="Solène Table">
          <NavLink to={`${B}/menu`} className="py-3 hover:opacity-60">Menu</NavLink>
          <Link to={`${B}#kitchen`} className="py-3 hover:opacity-60">The Kitchen</Link>
          <Link to={`${B}#private`} className="py-3 hover:opacity-60">Private Dining</Link>
        </nav>
        <Link to={B} className="font-fraunces text-[26px] italic leading-none md:absolute md:left-1/2 md:-translate-x-1/2" style={{ fontVariationSettings: '"opsz" 144' }}>
          Solène <span className="not-italic">Table</span>
        </Link>
        <div className="flex items-center gap-6 text-[13px]">
          <Link to={`${B}#visit`} className="hidden py-3 hover:opacity-60 sm:inline">Visit</Link>
          <Link to={`${B}/menu`} className="py-3 hover:opacity-60 md:hidden">Menu</Link>
          <Link to={`${B}#reserve`} className="inline-flex min-h-[44px] items-center rounded-full px-5 text-[13px]" style={{ background: C.ink, color: C.bg }}>
            Reserve
          </Link>
        </div>
      </div>
    </header>
  );
}

function MenuList({ section }: { section: string }) {
  return (
    <ul className="divide-y" style={{ borderColor: C.line }}>
      {MENU[section].dishes.map((d) => (
        <li key={d.name} className="flex items-baseline justify-between gap-6 py-5" style={{ borderColor: C.line }}>
          <div>
            <p className="font-fraunces text-[20px] leading-snug">{d.name}</p>
            <p className="mt-1 text-[14px]" style={{ color: C.soft }}>{d.desc}</p>
          </div>
          {d.tags && (
            <span className="shrink-0 text-[11px] tracking-[0.15em]" style={{ color: C.clay }} aria-label={d.tags.map((t) => (t === 'V' ? 'vegetarian' : 'gluten free')).join(', ')}>
              {d.tags.join(' · ')}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

function Reservation() {
  const today = new Date().toISOString().slice(0, 10);
  const [f, setF] = useState({ date: '', time: '19:30', guests: 2, name: '', phone: '', notes: '' });
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const slots = useMemo(() => {
    const d = f.date ? new Date(f.date + 'T12:00') : null;
    if (d && d.getDay() === 1) return [];
    const base = ['12:30', '13:00', '13:30', '14:00'];
    const eve = d && d.getDay() === 0 ? [] : ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30'];
    return [...base, ...eve];
  }, [f.date]);
  const closed = f.date && slots.length === 0;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!f.date || closed) return setErr(closed ? 'We are closed on Mondays — please choose another day.' : 'Please choose a date.');
    if (!slots.includes(f.time)) return setErr('Please choose an available time.');
    if (f.name.trim().length < 2 || f.phone.replace(/\D/g, '').length < 7) return setErr('Please add your name and a contact number.');
    setErr('');
    const date = new Date(f.date + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    setMsg(`Hello Solène Table, I would like to request a table.\n\nDate: ${date}\nTime: ${f.time}\nGuests: ${f.guests}\nName: ${f.name}\nPhone: ${f.phone}${f.notes ? `\nNotes: ${f.notes}` : ''}`);
  };
  const field = 'w-full border-0 border-b bg-transparent px-0 py-3 text-[15px] focus:ring-0 focus:outline-none';

  return (
    <section id="reserve" className="scroll-mt-20 py-24 lg:py-32" style={{ background: C.ink, color: C.bg }}>
      <div className="mx-auto grid max-w-[1200px] gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <p className="text-[12px] uppercase tracking-[0.25em] opacity-60">Reservations</p>
          <h2 className="mt-4 font-fraunces text-[clamp(2.6rem,5vw,4.4rem)] font-light leading-[1]">
            Keep a table <em>for us.</em>
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed opacity-70">
            Prepare a request and send it on WhatsApp. This is a concept restaurant, so no table is held. For parties larger than eight, see private dining.
          </p>
          <ul className="mt-10 space-y-3 text-[14px] opacity-80">
            {HOURS.map(([d, h]) => (
              <li key={d} className="flex max-w-sm justify-between border-b border-white/10 pb-3">
                <span>{d}</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
        <AnimatePresence mode="wait">
          {!msg ? (
            <motion.form key="f" noValidate onSubmit={submit} className="space-y-7" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="grid gap-7 sm:grid-cols-2">
                <label className="block text-[12px] uppercase tracking-[0.2em] opacity-80">
                  Date
                  <input type="date" min={today} value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} className={`${field} mt-1 border-white/25 normal-case tracking-normal [color-scheme:dark]`} />
                </label>
                <div>
                  <span className="block text-[12px] uppercase tracking-[0.2em] opacity-80">Guests</span>
                  <div className="mt-2 flex items-center gap-4 border-b border-white/25 pb-2">
                    <button type="button" aria-label="Fewer guests" className="grid h-9 w-9 place-items-center rounded-full border border-white/25" onClick={() => setF({ ...f, guests: Math.max(1, f.guests - 1) })}>
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center font-fraunces text-[22px] tabular-nums" aria-live="polite">{f.guests}</span>
                    <button type="button" aria-label="More guests" className="grid h-9 w-9 place-items-center rounded-full border border-white/25" onClick={() => setF({ ...f, guests: Math.min(8, f.guests + 1) })}>
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
              <fieldset>
                <legend className="text-[12px] uppercase tracking-[0.2em] opacity-80">Time</legend>
                {closed ? (
                  <p className="mt-3 text-[14px]" style={{ color: '#E8B48A' }}>Closed on Mondays.</p>
                ) : (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {slots.map((s) => (
                      <button key={s} type="button" aria-pressed={f.time === s} onClick={() => setF({ ...f, time: s })} className={`rounded-full border px-4 py-2 text-[13px] transition-colors ${f.time === s ? 'border-[#F2E8DA] bg-[#F2E8DA] text-[#2A1F18]' : 'border-white/25 hover:border-white/60'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </fieldset>
              <div className="grid gap-7 sm:grid-cols-2">
                <label className="block text-[12px] uppercase tracking-[0.2em] opacity-80">
                  Name
                  <input value={f.name} autoComplete="name" onChange={(e) => setF({ ...f, name: e.target.value })} className={`${field} mt-1 border-white/25 normal-case tracking-normal`} />
                </label>
                <label className="block text-[12px] uppercase tracking-[0.2em] opacity-80">
                  Phone
                  <input type="tel" value={f.phone} autoComplete="tel" onChange={(e) => setF({ ...f, phone: e.target.value })} className={`${field} mt-1 border-white/25 normal-case tracking-normal`} />
                </label>
              </div>
              <label className="block text-[12px] uppercase tracking-[0.2em] opacity-80">
                Notes <span className="normal-case tracking-normal opacity-80">(allergies, occasions)</span>
                <input value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} className={`${field} mt-1 border-white/25 normal-case tracking-normal`} />
              </label>
              {err && <p role="alert" className="text-[14px]" style={{ color: '#E8B48A' }}>{err}</p>}
              <button type="submit" className="rounded-full px-8 py-4 text-[14px]" style={{ background: C.bg, color: C.ink }}>
                Request this table
              </button>
            </motion.form>
          ) : (
            <motion.div key="m" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} role="status">
              <p className="font-fraunces text-[2rem] italic">Almost there.</p>
              <p className="mt-3 text-[15px] opacity-70">Your request is written out below, ready to send on WhatsApp. It is a request, not a reservation.</p>
              <pre className="mt-6 whitespace-pre-wrap rounded-lg border border-white/15 p-5 font-sans text-[14px] leading-relaxed">{msg}</pre>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={whatsappShareUrl(msg)} target="_blank" rel="noopener noreferrer" className="rounded-full px-8 py-4 text-[14px]" style={{ background: C.bg, color: C.ink }}>
                  Send on WhatsApp
                </a>
                <button type="button" onClick={() => setMsg(null)} className="rounded-full border border-white/25 px-6 py-4 text-[14px]">Change details</button>
              </div>
              <DemoNote kind="reservation" className="mt-4" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Home() {
  useTitle('Solène Table — Seasonal plates, slow evenings');
  const [tab, setTab] = useState('Dinner');
  return (
    <main>
      <section className="relative grid h-[calc(100svh-104px)] min-h-[520px] place-items-center overflow-hidden text-center" style={{ color: C.bg }}>
        <Img name="st-room-olive" alt="Sunlit dining room with an olive tree, wooden tables and woven pendant lamps" priority sizes="100vw" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-[#2A1F18]/45" />
        <motion.div className="relative px-6" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.3, ease }}>
          <p className="text-[12px] uppercase tracking-[0.3em] opacity-85">Kitchen &amp; dining room · Lisbon</p>
          <h1 className="mt-6 font-fraunces text-[clamp(3rem,8.5vw,8rem)] font-light leading-[0.95]" style={{ fontVariationSettings: '"opsz" 144' }}>
            Seasonal plates,<br /><em>slow evenings.</em>
          </h1>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="#reserve" className="rounded-full px-8 py-4 text-[14px]" style={{ background: C.bg, color: C.ink }}>Reserve a table</a>
            <Link to={`${B}/menu`} className="rounded-full border border-white/60 px-8 py-4 text-[14px] backdrop-blur-sm">View the menu</Link>
          </div>
        </motion.div>
      </section>

      <section id="kitchen" className="mx-auto grid max-w-[1200px] scroll-mt-20 items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
        <Reveal>
          <p className="text-[12px] uppercase tracking-[0.25em]" style={{ color: C.clay }}>The Kitchen</p>
          <h2 className="mt-4 font-fraunces text-[clamp(2.4rem,4.4vw,3.8rem)] font-light leading-[1.02]">
            Cooked over fire, <em>led by the market.</em>
          </h2>
          <p className="mt-6 text-[16px] leading-relaxed" style={{ color: C.soft }}>
            The menu changes with what arrives each morning — fish from the coast, vegetables from two small farms north of
            the city and bread baked downstairs before we open. Breakfast is unhurried; dinner is candlelit.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
          <div className="aspect-[3/4] overflow-hidden rounded-t-[999px]">
            <Img name="st-plating" alt="Chef saucing a plated dish under a spotlight" sizes="(min-width:1024px) 25vw, 50vw" className="h-full w-full" />
          </div>
          <div className="mt-14 aspect-[3/4] overflow-hidden">
            <Img name="st-room-wood" alt="Dining room with dark timber tables, a long bar and shelves of bottles" sizes="(min-width:1024px) 25vw, 50vw" className="h-full w-full" pos="50% 60%" />
          </div>
        </Reveal>
      </section>

      <section className="border-y py-24 lg:py-32" style={{ borderColor: C.line, background: '#EADFCF' }}>
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <div className="text-center">
            <p className="text-[12px] uppercase tracking-[0.25em]" style={{ color: C.clay }}>This season</p>
            <h2 className="mt-4 font-fraunces text-[clamp(2.4rem,4.4vw,3.8rem)] font-light">The Menu</h2>
          </div>
          <div role="tablist" aria-label="Menu sections" className="mt-10 flex flex-wrap justify-center gap-2">
            {Object.keys(MENU).map((k) => (
              <button key={k} type="button" {...tabProps('st-menu', Object.keys(MENU), tab, setTab, k)} className="min-h-[44px] rounded-full border px-5 py-2 text-[14px] transition-colors" style={tab === k ? { background: C.ink, color: C.bg, borderColor: C.ink } : { borderColor: C.line }}>
                {k}
              </button>
            ))}
          </div>
          <p className="mt-6 text-center text-[13px] italic" style={{ color: C.soft }}>{MENU[tab].note}</p>
          <AnimatePresence mode="wait">
            <motion.div key={tab} {...panelProps('st-menu', tab)} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="mt-6">
              <MenuList section={tab} />
            </motion.div>
          </AnimatePresence>
          <div className="mt-10 text-center">
            <Link to={`${B}/menu`} className="inline-block py-2 text-[14px] underline underline-offset-4">See the full menu</Link>
          </div>
        </div>
      </section>

      <section aria-label="Plates" tabIndex={0} className="no-scrollbar flex gap-4 overflow-x-auto px-5 py-16 sm:px-8">
        {[
          ['st-plate-scallop', 'Scallops with greens on a white plate'],
          ['st-plate-toast', 'Toasted brioche with tomatoes and lemon'],
          ['st-plate-salad', 'Tomato and quail egg salad with basil oil'],
          ['st-plate-spot', 'Spotlit plate on a dark table'],
          ['st-plate-lamb', 'Slow-roasted lamb in a dark bowl'],
        ].map(([n, a]) => (
          <div key={n} className="aspect-[4/5] w-[70vw] shrink-0 overflow-hidden sm:w-[32vw] lg:w-[22vw]">
            <Img name={n} alt={a} sizes="(min-width:1024px) 22vw, 70vw" className="h-full w-full" />
          </div>
        ))}
      </section>

      <section id="private" className="mx-auto grid max-w-[1200px] scroll-mt-20 items-center gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-12 lg:pb-32">
        <div className="aspect-[4/5] overflow-hidden lg:col-span-6">
          <Img name="st-booth" alt="Intimate corner with blue velvet banquette and marble tables" sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full" />
        </div>
        <Reveal className="lg:col-span-5 lg:col-start-8">
          <p className="text-[12px] uppercase tracking-[0.25em]" style={{ color: C.clay }}>Private dining</p>
          <h2 className="mt-4 font-fraunces text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-[1.05]">The back room, <em>for up to twenty.</em></h2>
          <p className="mt-6 text-[16px] leading-relaxed" style={{ color: C.soft }}>
            Birthdays, long lunches and quiet celebrations. Share your date and numbers in a WhatsApp enquiry.
          </p>
          <a href={whatsappShareUrl('Hello Solène Table, I would like to enquire about private dining.\nDate:\nNumber of guests:\nOccasion:')} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-full px-8 py-4 text-[14px]" style={{ background: C.ink, color: C.bg }}>
            Enquire about private dining
          </a>
          <DemoNote kind="enquiry" className="mt-4 max-w-md" />
        </Reveal>
      </section>

      <Reservation />

      <section id="visit" className="mx-auto grid max-w-[1200px] scroll-mt-20 gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
        <div>
          <p className="text-[12px] uppercase tracking-[0.25em]" style={{ color: C.clay }}>Visit</p>
          <h2 className="mt-4 font-fraunces text-[clamp(2.2rem,4vw,3.4rem)] font-light">Find us</h2>
          <ul className="mt-8 space-y-5 text-[15px]">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: C.clay }} /> Rua da Oliveira 14, Lisbon <span className="text-[12px]" style={{ color: C.soft }}>(illustrative address)</span></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0" style={{ color: C.clay }} /> Tuesday – Sunday, from 8:30</li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0" style={{ color: C.clay }} /> Reservations by WhatsApp</li>
          </ul>
          <a href="https://www.google.com/maps/search/?api=1&query=Chiado%2C+Lisbon" target="_blank" rel="noopener noreferrer" className="mt-8 inline-block py-2 text-[14px] underline underline-offset-4">
            Open directions in Google Maps
          </a>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-sm border" style={{ borderColor: C.line }}>
          <iframe
            title="Map of the Chiado area of Lisbon"
            src="https://www.google.com/maps?q=Chiado,+Lisbon&z=15&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full grayscale-[0.6] sepia-[0.25]"
          />
        </div>
      </section>
    </main>
  );
}

function FullMenu() {
  useTitle('Menu — Solène Table');
  return (
    <main className="mx-auto max-w-[860px] px-5 py-20 sm:px-8 lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[12px] uppercase tracking-[0.25em]" style={{ color: C.clay }}>Autumn</p>
          <h1 className="mt-3 font-fraunces text-[clamp(3rem,7vw,5.5rem)] font-light leading-none">The Menu</h1>
        </div>
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[13px] print:hidden" style={{ borderColor: C.line }}>
          <Printer className="h-4 w-4" /> Print menu
        </button>
      </div>
      {Object.entries(MENU).map(([k, v]) => (
        <section key={k} className="mt-16" aria-labelledby={`m-${k}`}>
          <div className="flex items-baseline justify-between border-b pb-3" style={{ borderColor: C.ink }}>
            <h2 id={`m-${k}`} className="font-fraunces text-[2rem] italic">{k}</h2>
            <span className="text-[13px]" style={{ color: C.soft }}>{v.note}</span>
          </div>
          <MenuList section={k} />
        </section>
      ))}
      <p className="mt-14 text-[13px] leading-relaxed" style={{ color: C.soft }}>
        V — vegetarian · GF — gluten free. Please tell us about allergies when you reserve. The menu changes with the market.
      </p>
      <Link to={`${B}#reserve`} className="mt-10 inline-block rounded-full px-8 py-4 text-[14px] print:hidden" style={{ background: C.ink, color: C.bg }}>Reserve a table</Link>
    </main>
  );
}

export default function Solene() {
  return (
    <div className="min-h-svh font-['DM_Sans_Variable',system-ui,sans-serif]" style={{ background: C.bg, color: C.ink }}>
      <ConceptBar name="Solène Table" />
      <Header />
      <Routes>
        <Route index element={<Home />} />
        <Route path="menu" element={<FullMenu />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="border-t px-5 py-12 text-center text-[13px] sm:px-8" style={{ borderColor: C.line, color: C.soft }}>
        <p className="font-fraunces text-[22px] italic" style={{ color: C.ink }}>Solène Table</p>
        <p className="mt-2">A fictional restaurant — a website concept by <Link to="/" className="underline underline-offset-4">PixelForge</Link>.</p>
      </footer>
    </div>
  );
}
