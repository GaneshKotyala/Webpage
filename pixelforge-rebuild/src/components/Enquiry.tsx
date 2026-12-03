import { useEffect, useId, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { SERVICES } from '../data/studio';
import { SITE, hasWhatsApp, studioContactUrl } from '../lib/site';
import { Reveal, ease } from '../lib/motion';

const TYPES = [...SERVICES.map((s) => s.title), 'Not sure yet'];
const TIMELINES = ['Flexible', 'Within a month', '1 – 3 months', '3 months or more'];

type Form = { type: string; name: string; business: string; email: string; phone: string; site: string; timeline: string; message: string };
const EMPTY: Form = { type: '', name: '', business: '', email: '', phone: '', site: '', timeline: 'Flexible', message: '' };

function Field({
  label,
  error,
  children,
  id,
  optional,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  id: string;
  optional?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="label flex justify-between text-ink-mute">
        {label}
        {optional && <span className="normal-case tracking-normal">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-2 text-[12.5px] text-[#9A3B2A]">
          {error}
        </p>
      )}
    </div>
  );
}

export function Enquiry() {
  const uid = useId();
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [brief, setBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const on = (e: Event) => setF((p) => ({ ...p, type: (e as CustomEvent<string>).detail }));
    window.addEventListener('pf:enquire', on);
    return () => window.removeEventListener('pf:enquire', on);
  }, []);

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: typeof errors = {};
    if (!f.type) er.type = 'Choose the kind of project — or “Not sure yet”.';
    if (f.name.trim().length < 2) er.name = 'Please enter your name.';
    if (f.business.trim().length < 2) er.business = 'Please enter your business name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) er.email = 'Please enter a valid email address.';
    if (f.message.trim().length < 15) er.message = 'A sentence or two about your business and goals helps us prepare.';
    setErrors(er);
    if (Object.keys(er).length) {
      const first = Object.keys(er)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    const lines = [`Project enquiry — ${f.business}`, '', `Project: ${f.type}`, `Name: ${f.name}`, `Business: ${f.business}`, `Email: ${f.email}`];
    if (f.phone) lines.push(`Phone / WhatsApp: ${f.phone}`);
    if (f.site) lines.push(`Current website: ${f.site}`);
    lines.push(`Timeline: ${f.timeline}`, '', f.message.trim());
    setBrief(lines.join('\n'));
  };

  const copy = async () => {
    if (!brief) return;
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const inv = (k: keyof Form) => ({ 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `${uid}-${k}-err` : undefined });

  return (
    <section id="enquiry" className="bg-ivory py-28 lg:py-40">
      <div className="wrap grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="label text-ink-mute">Project enquiry</p>
            <h2 className="h-display mt-6 text-[clamp(3rem,6.4vw,6.6rem)]">
              Tell us about <br />
              your <em className="text-taupe-deep">business.</em>
            </h2>
            <p className="mt-8 max-w-[42ch] text-[16px] leading-relaxed text-ink-soft">
              Every website is quoted for its scope — there are no fixed packages. Share a little about what you do and
              what you need, and we will come back with questions, ideas and a tailored proposal.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-12 space-y-4 border-t border-line pt-8 text-[15px]">
              <li>
                <a href={`mailto:${SITE.email}`} className="group inline-flex items-center gap-3">
                  <Mail className="h-4 w-4 text-taupe-deep" aria-hidden />
                  <span className="link-u">{SITE.email}</span>
                </a>
              </li>
              {hasWhatsApp && (
                <li>
                  <a href={studioContactUrl('Hello PixelForge, I would like to discuss a website for my business.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 text-taupe-deep" aria-hidden />
                    <span className="link-u">Message us on WhatsApp</span>
                  </a>
                </li>
              )}
              <li className="text-ink-soft">{SITE.location}</li>
            </ul>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <AnimatePresence mode="wait">
            {!brief ? (
              <motion.form
                key="form"
                noValidate
                onSubmit={submit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease }}
                className="space-y-10"
              >
                <fieldset>
                  <legend className="label text-ink-mute">What would you like to create?</legend>
                  <div className="mt-4 flex flex-wrap gap-2" role="radiogroup">
                    {TYPES.map((t, i) => {
                      const on = f.type === t;
                      return (
                        <label
                          key={t}
                          className={`cursor-pointer rounded-full border px-4 py-2.5 text-[13.5px] transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 ${
                            on ? 'border-ink bg-ink text-ivory' : 'border-ink/20 hover:border-ink'
                          }`}
                        >
                          <input
                            type="radio"
                            name="type"
                            value={t}
                            id={i === 0 ? `${uid}-type` : undefined}
                            checked={on}
                            onChange={set('type')}
                            className="sr-only"
                          />
                          {t}
                        </label>
                      );
                    })}
                  </div>
                  {errors.type && <p className="mt-3 text-[12.5px] text-[#9A3B2A]">{errors.type}</p>}
                </fieldset>

                <div className="grid gap-8 sm:grid-cols-2">
                  <Field label="Your name" id={`${uid}-name`} error={errors.name}>
                    <input id={`${uid}-name`} className="field" autoComplete="name" value={f.name} onChange={set('name')} {...inv('name')} />
                  </Field>
                  <Field label="Business name" id={`${uid}-business`} error={errors.business}>
                    <input id={`${uid}-business`} className="field" autoComplete="organization" value={f.business} onChange={set('business')} {...inv('business')} />
                  </Field>
                  <Field label="Email" id={`${uid}-email`} error={errors.email}>
                    <input id={`${uid}-email`} type="email" className="field" autoComplete="email" value={f.email} onChange={set('email')} {...inv('email')} />
                  </Field>
                  <Field label="Phone / WhatsApp" id={`${uid}-phone`} optional>
                    <input id={`${uid}-phone`} type="tel" className="field" autoComplete="tel" value={f.phone} onChange={set('phone')} />
                  </Field>
                  <Field label="Current website" id={`${uid}-site`} optional>
                    <input id={`${uid}-site`} className="field" inputMode="url" placeholder="If you have one" value={f.site} onChange={set('site')} />
                  </Field>
                  <Field label="Timeline" id={`${uid}-timeline`}>
                    <select id={`${uid}-timeline`} className="field cursor-pointer" value={f.timeline} onChange={set('timeline')}>
                      {TIMELINES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field label="About your business and project" id={`${uid}-message`} error={errors.message}>
                  <textarea
                    id={`${uid}-message`}
                    rows={4}
                    className="field resize-none"
                    placeholder="What you do, who your customers are, and what the website should achieve."
                    value={f.message}
                    onChange={set('message')}
                    {...inv('message')}
                  />
                </Field>
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-[36ch] text-[12.5px] leading-relaxed text-ink-mute">
                    Your details are only used to reply to this enquiry. Nothing is stored on this website.
                  </p>
                  <button type="submit" className="btn-ink">
                    Prepare my enquiry <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease }}
                role="status"
                aria-live="polite"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-ivory">
                  <Check className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-8 font-display text-[2.6rem] leading-none">Your enquiry is ready.</h3>
                <p className="mt-4 max-w-[48ch] text-[15px] leading-relaxed text-ink-soft">
                  Send it to us {hasWhatsApp ? 'on WhatsApp' : 'by email'} — it opens pre-written, so you can review it
                  before it goes. We reply personally to every enquiry.
                </p>
                <pre className="mt-8 max-h-72 overflow-auto whitespace-pre-wrap border border-line bg-paper p-5 font-sans text-[13.5px] leading-relaxed text-ink">
                  {brief}
                </pre>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={studioContactUrl(brief, `Project enquiry — ${f.business}`)}
                    target={hasWhatsApp ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="btn-ink"
                  >
                    {hasWhatsApp ? <MessageCircle className="h-4 w-4" aria-hidden /> : <Mail className="h-4 w-4" aria-hidden />}
                    {hasWhatsApp ? 'Send on WhatsApp' : 'Send by email'}
                  </a>
                  <button type="button" onClick={copy} className="btn-line">
                    {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                    {copied ? 'Copied' : 'Copy text'}
                  </button>
                  <button type="button" onClick={() => setBrief(null)} className="btn px-2 text-ink-soft underline-offset-4 hover:underline">
                    Edit enquiry
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
