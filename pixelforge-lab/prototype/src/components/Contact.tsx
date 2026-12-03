import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { SERVICES, SITE, contactUrl, hasWhatsApp } from '../data/content';
import { ease } from '../lib/motion';
import { SectionLabel } from './Studio';

type Errors = Partial<Record<'name' | 'business' | 'contact' | 'message', string>>;
const REPLY = ['WhatsApp', 'Email', 'Phone call'] as const;

function Field({ label, error, children, hint }: { label: string; error?: string; hint?: string; children: (id: string, describedBy?: string) => React.ReactNode }) {
  const id = useId();
  const eid = `${id}-e`, hid = `${id}-h`;
  const by = [error ? eid : '', hint ? hid : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div>
      <label htmlFor={id} className="mono text-graphite">{label}</label>
      {children(id, by)}
      {hint && !error && <p id={hid} className="mt-1.5 text-[12.5px] text-graphite">{hint}</p>}
      {error && <p id={eid} className="mt-1.5 text-[13px] text-ember-deep">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [v, setV] = useState({ name: '', business: '', email: '', phone: '', message: '' });
  const [svc, setSvc] = useState<string[]>([]);
  const [reply, setReply] = useState<(typeof REPLY)[number]>('WhatsApp');
  const [errors, setErrors] = useState<Errors>({});
  const [brief, setBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (attempt) form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [attempt]);

  useEffect(() => {
    const on = (e: Event) => { const id = (e as CustomEvent<string>).detail; setSvc((s) => (s.includes(id) ? s : [...s, id])); setBrief(null); };
    window.addEventListener('pf:service', on);
    return () => window.removeEventListener('pf:service', on);
  }, []);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setV((o) => ({ ...o, [k]: e.target.value }));
    if (Object.keys(errors).length) setErrors({});
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Errors = {};
    if (v.name.trim().length < 2) er.name = 'Please tell us your name.';
    if (v.business.trim().length < 2) er.business = 'Please add your business name.';
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim());
    const phoneOk = v.phone.replace(/\D/g, '').length >= 10;
    if (!emailOk && !phoneOk) er.contact = v.email || v.phone ? 'That email or phone number does not look complete.' : 'Add an email or a phone number so we can reply.';
    if (v.message.trim().length < 20) er.message = 'A sentence or two about the business and what you need (20 characters or more).';
    setErrors(er);
    if (Object.keys(er).length) { setAttempt((a) => a + 1); return; }
    const names = svc.map((id) => SERVICES.find((s) => s.id === id)?.title).filter(Boolean);
    const text = [
      `Hello PixelForge,`,
      ``,
      `Name: ${v.name.trim()}`,
      `Business: ${v.business.trim()}`,
      emailOk ? `Email: ${v.email.trim()}` : '',
      phoneOk ? `Phone / WhatsApp: ${v.phone.trim()}` : '',
      `Interested in: ${names.length ? names.join(', ') : 'Not sure yet'}`,
      `Preferred reply: ${reply}`,
      ``,
      v.message.trim(),
    ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
    setBrief(text);
    setTimeout(() => done.current?.focus(), 50);
  };

  const copy = async () => {
    if (!brief) return;
    try { await navigator.clipboard.writeText(brief); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { /* clipboard blocked: the text stays visible to copy by hand */ }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ember/[0.0] pb-[clamp(96px,12vw,160px)] pt-[clamp(40px,6vw,80px)]">
      <div className="wrap">
        <div className="border-t border-ink pt-[clamp(40px,6vw,72px)]">
          <SectionLabel no="08">Start a project</SectionLabel>
          <h2 id="contact-title" className="display mt-6 text-[clamp(52px,9.5vw,160px)]" style={{ fontVariationSettings: "'wdth' 118" }}>
            Tell us about <span className="serif-i block font-[330] tracking-[-0.035em] sm:inline">your business.</span>
          </h2>
        </div>

        <div className="mt-[clamp(40px,6vw,80px)] grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 text-[15px] leading-relaxed text-graphite lg:col-span-4">
            <p>A few lines are enough. We reply within two working days with questions or a written scope and quote.</p>
            <p>
              Prefer to write directly? <a className="u-link text-ink" href={contactUrl('Hello PixelForge, ')}>{hasWhatsApp ? 'Message us on WhatsApp' : SITE.email}</a>
            </p>
            <p className="mono !normal-case !tracking-normal text-[12px]">Prototype note: there is no server here. Your brief is prepared on this page and sent from your own email app; nothing is stored.</p>
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait" initial={false}>
              {!brief ? (
                <motion.form key="form" ref={form} noValidate onSubmit={submit} className="grid gap-x-8 gap-y-8 sm:grid-cols-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease }}>
                  <Field label="Your name" error={errors.name}>{(id, by) => <input id={id} className="field" autoComplete="name" value={v.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={by} required />}</Field>
                  <Field label="Business name" error={errors.business}>{(id, by) => <input id={id} className="field" autoComplete="organization" value={v.business} onChange={set('business')} aria-invalid={!!errors.business} aria-describedby={by} required />}</Field>
                  <Field label="Email" error={errors.contact} hint="Email or phone, whichever you prefer.">{(id, by) => <input id={id} type="email" className="field" autoComplete="email" value={v.email} onChange={set('email')} aria-invalid={!!errors.contact} aria-describedby={by} />}</Field>
                  <Field label="Phone or WhatsApp">{(id) => <input id={id} type="tel" inputMode="tel" className="field" autoComplete="tel" value={v.phone} onChange={set('phone')} aria-invalid={!!errors.contact} />}</Field>

                  <fieldset className="sm:col-span-2">
                    <legend className="mono text-graphite">What do you need? <span className="normal-case tracking-normal">(optional, choose any)</span></legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {SERVICES.map((s) => {
                        const on = svc.includes(s.id);
                        return (
                          <label key={s.id} className={`cursor-pointer select-none rounded-full px-4 py-2.5 text-[14px] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ember ${on ? 'bg-ink text-paper' : 'hover:bg-ink/5'}`} style={{ boxShadow: on ? undefined : 'inset 0 0 0 1px rgba(19,18,17,.25)' }}>
                            <input type="checkbox" className="sr-only" checked={on} onChange={() => setSvc((x) => (on ? x.filter((i) => i !== s.id) : [...x, s.id]))} />
                            {s.title}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="sm:col-span-2">
                    <Field label="About the business and the website" error={errors.message}>{(id, by) => <textarea id={id} rows={4} className="field resize-y" value={v.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={by} placeholder="What you sell or offer, who your customers are, and what the site should do." required />}</Field>
                  </div>

                  <fieldset className="sm:col-span-2">
                    <legend className="mono text-graphite">How should we reply?</legend>
                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                      {REPLY.map((r) => (
                        <label key={r} className="flex cursor-pointer items-center gap-2.5 text-[15px]">
                          <input type="radio" name="reply" value={r} checked={reply === r} onChange={() => setReply(r)} className="h-4 w-4 accent-[#131211]" />
                          {r}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
                    <button type="submit" className="btn btn-ink group !h-14 !px-8 text-[16px]">
                      Prepare my brief <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </button>
                    {Object.keys(errors).length > 0 && <p role="alert" className="text-[14px] text-ember-deep">Please check the highlighted fields.</p>}
                  </div>
                </motion.form>
              ) : (
                <motion.div key="done" ref={done} tabIndex={-1} className="outline-none" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }}>
                  <p className="mono flex items-center gap-2 text-graphite"><span className="h-2 w-2 bg-ember" aria-hidden="true" /> Your brief is ready</p>
                  <pre className="mt-5 whitespace-pre-wrap bg-bone p-6 font-mono text-[13px] leading-relaxed">{brief}</pre>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={contactUrl(brief, `Project enquiry: ${v.business.trim()}`)} className="btn btn-ink">{hasWhatsApp ? 'Send on WhatsApp' : 'Send by email'} <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
                    <button type="button" onClick={copy} className="btn btn-ghost">{copied ? <><Check className="h-4 w-4" aria-hidden="true" /> Copied</> : <><Copy className="h-4 w-4" aria-hidden="true" /> Copy brief</>}</button>
                    <button type="button" onClick={() => setBrief(null)} className="btn text-graphite hover:text-ink">Edit</button>
                  </div>
                  <p className="sr-only" aria-live="polite">{copied ? 'Brief copied to clipboard' : ''}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
