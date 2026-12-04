/**
 * Studio contact details.
 * - email: supplied by the owner on 3 December 2026 (replaces the placeholder hello@pixelforge.studio).
 * - whatsappNumber: not supplied; leave empty until the owner gives one.
 * While `confirmed` is false the site never shows the address or links to it. On Netlify the enquiry form
 * still sends briefs (see formService below); elsewhere it prepares a brief to copy and says nothing is sent.
 */
export const SITE = {
  name: 'PixelForge',
  email: 'ganeshkotyala7@gmail.com', // supplied by the owner
  whatsappNumber: '', // digits with country code, e.g. 919876543210
  confirmed: true, // true only when the email (and WhatsApp number, if any) are real
};

/**
 * The enquiry form posts to Netlify Forms when the build sets VITE_FORMS=netlify (netlify.toml does this).
 * Elsewhere (local dev, vite preview, other hosts) there is no form service, so the form prepares the brief to copy.
 * The static copy of the form that Netlify needs is public/__forms.html: keep its field names in step with Contact.tsx.
 */
export const formService: 'netlify' | null = import.meta.env.VITE_FORMS === 'netlify' ? 'netlify' : null;
export const FORM_NAME = 'brief';

export const hasWhatsApp = SITE.confirmed && SITE.whatsappNumber.replace(/\D/g, '').length >= 8;
/** true when there is a real destination for messages */
export const contactReady = SITE.confirmed && (hasWhatsApp || /@/.test(SITE.email));

export function contactUrl(message: string, subject = 'Project enquiry') {
  if (hasWhatsApp) return `https://wa.me/${SITE.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

export interface Service {
  id: string;
  no: string;
  title: string;
  short: string;
  line: string;
  includes: string[];
  for: string;
  shot: string;
  shotAlt: string;
}

export const SERVICES: Service[] = [
  {
    id: 'business',
    no: '01',
    title: 'Business websites',
    short: 'Business',
    line: 'Be found, understood and trusted before the first phone call.',
    includes: ['Service and offer pages', 'Location, hours and Google Maps', 'Enquiry form and WhatsApp contact', 'Fast, mobile-first build'],
    for: 'Clinics, consultancies, local shops, trades, studios',
    shot: 'solene-home',
    shotAlt: 'Solène Table concept: restaurant homepage with seasonal menu and opening hours',
  },
  {
    id: 'commerce',
    no: '02',
    title: 'E-commerce & storefronts',
    short: 'E-commerce',
    line: 'Let customers browse, choose and order, on any screen, at any hour.',
    includes: ['Collections and filters', 'Product pages, galleries and sizes', 'Shopping bag and order flow', 'WhatsApp or payment checkout'],
    for: 'Fashion labels, boutiques, makers, retailers',
    shot: 'atelier-product',
    shotAlt: 'ATELIER 09 concept: product page with gallery and size selection',
  },
  {
    id: 'landing',
    no: '03',
    title: 'Landing pages',
    short: 'Landing',
    line: 'One page, one purpose, one clear next step.',
    includes: ['Campaign structure and copy', 'Offer or product highlights', 'Lead capture form', 'Analytics-ready setup'],
    for: 'Launches, seasonal offers, events, a new service',
    shot: 'kronos-home',
    shotAlt: 'KRONOS concept: dark product launch page for a pair of headphones',
  },
  {
    id: 'portfolio',
    no: '04',
    title: 'Portfolio websites',
    short: 'Portfolio',
    line: 'Let the work speak, and make it easy to commission you.',
    includes: ['Project index and case pages', 'Profile and practice', 'Press and publications', 'Commission enquiries'],
    for: 'Architects, photographers, designers, consultants',
    shot: 'plinth-home',
    shotAlt: 'Plinth Architects concept: homepage with a large photograph of a concrete stair',
  },
  {
    id: 'redesign',
    no: '05',
    title: 'Website redesign',
    short: 'Redesign',
    line: 'Keep what works. Rebuild what is holding you back.',
    includes: ['Review of the current site', 'Content and structure plan', 'New visual design', 'Careful migration and launch'],
    for: 'Slow, dated or hard-to-update websites',
    shot: 'verdure-home',
    shotAlt: 'Verdure concept: calm salon homepage with an arched photograph of the salon',
  },
];

export const ADDONS = [
  ['Domain & hosting', 'Registration, connection, SSL and deployment'],
  ['WhatsApp integration', 'Pre-written enquiry and order messages'],
  ['Basic SEO setup', 'Titles, descriptions, sitemap, Search Console'],
  ['Google Maps', 'Location, directions and opening hours'],
  ['Maintenance', 'Updates, new pages and fixes after launch'],
] as const;

export interface Work {
  id: string;
  brand: string;
  industry: string;
  line: string;
  shot: string;
  mobile: string;
  built: string[];
  bg: string;
  fg: string;
}

export const WORK: Work[] = [
  {
    id: 'atelier',
    brand: 'ATELIER 09',
    industry: 'Fashion',
    line: 'An editorial storefront with collections, sizes, a bag and WhatsApp ordering.',
    shot: 'atelier-product',
    mobile: 'atelier-m',
    built: ['Collections and filters', 'Product galleries', 'Size guide', 'Persistent bag', 'WhatsApp order'],
    bg: '#E9E4DB',
    fg: '#16140F',
  },
  {
    id: 'solene',
    brand: 'Solène Table',
    industry: 'Restaurant',
    line: 'A seasonal menu, opening hours, a map and table requests that know when the kitchen is closed.',
    shot: 'solene-home',
    mobile: 'solene-m',
    built: ['Menu by service', 'Printable menu', 'Table request', 'Google Maps'],
    bg: '#2A1F18',
    fg: '#F2E8DA',
  },
  {
    id: 'verdure',
    brand: 'Verdure',
    industry: 'Salon',
    line: 'A treatment menu you can pick from, then a four-step appointment request.',
    shot: 'verdure-home',
    mobile: 'verdure-m',
    built: ['Treatment menu', 'Saved selection', 'Four-step booking', 'WhatsApp request'],
    bg: '#D9DED0',
    fg: '#1F271F',
  },
  {
    id: 'kronos',
    brand: 'KRONOS',
    industry: 'Electronics',
    line: 'A precise product range with spec sheets, side-by-side comparison and availability requests.',
    shot: 'kronos-home',
    mobile: 'kronos-m',
    built: ['Product range', 'Compare models', 'Spec pages', 'Availability request'],
    bg: '#0E0F10',
    fg: '#E9ECEE',
  },
  {
    id: 'plinth',
    brand: 'Plinth Architects',
    industry: 'Portfolio',
    line: 'An index of buildings with cursor previews, case pages and commission enquiries.',
    shot: 'plinth-home',
    mobile: 'plinth-m',
    built: ['Project index', 'Image previews', 'Case pages', 'Commission form'],
    bg: '#FFFFFF',
    fg: '#111111',
  },
];

export const ATELIER_STEPS = [
  { k: 'Browse', t: 'Collections with filters and sorting', shot: 'atelier-collection' },
  { k: 'Choose', t: 'Gallery, sizes, size guide, care notes', shot: 'atelier-product' },
  { k: 'Bag', t: 'A bag that remembers, with quantities', shot: 'atelier-bag' },
  { k: 'Order', t: 'The order arrives on WhatsApp, already written', shot: 'atelier-order' },
] as const;

export const PROCESS = [
  { no: '01', title: 'Brief', time: 'Before any design', text: 'A conversation about your business, your customers and what the site must do. You receive a written scope and a quote for exactly that scope.', you: 'Goals, content, references', we: 'Scope, sitemap, proposal' },
  { no: '02', title: 'Design', time: 'Phone and desktop', text: 'Real page designs for phone and desktop, not mood boards. We refine them with you until they are right.', you: 'Feedback in one place', we: 'Approved mobile and desktop designs' },
  { no: '03', title: 'Build', time: 'On a private link', text: 'Modern, maintainable code. Forms, WhatsApp, maps and catalogues connected and tested on real phones.', you: 'A private preview link', we: 'Tested build, connected channels' },
  { no: '04', title: 'Launch', time: 'And afterwards', text: 'Domain, hosting, search setup and handover. We show you how to update it, and stay available afterwards.', you: 'Final approval', we: 'Live site, handover, support' },
];

export const PRINCIPLES = [
  { t: 'You own it.', d: 'The domain, the hosting account and the code are in your name. No lock-in.' },
  { t: 'Designed for the phone first.', d: 'Most of your customers arrive on a phone, often on mobile data. We design and test for that.' },
  { t: 'Every button works.', d: 'Forms, WhatsApp links, maps and catalogues are tested before launch, not after a complaint.' },
  { t: 'A quote for your scope.', d: 'No fixed packages. We price what your business actually needs, in writing, before work starts.' },
  { t: 'One person to talk to.', d: 'The same contact from brief to launch, reachable on WhatsApp.' },
];

export const FAQ = [
  { q: 'What kinds of websites do you build?', a: 'Business websites, e-commerce storefronts, landing pages, portfolio websites and redesigns of existing sites. The concepts on this page show the range, from a fashion storefront to an architect’s portfolio.' },
  { q: 'How much does a website cost?', a: 'Every project is quoted individually, because a one-page campaign and a full storefront are very different jobs. Send a short brief and we reply with a written scope and quote.' },
  { q: 'Are the projects on this page real clients?', a: 'No. They are concept sites we designed and built to show what we can make for each kind of business. Each one is fully working, and each is labelled as a concept.' },
  { q: 'Will my website work well on phones?', a: 'Yes. We design the phone layout deliberately (navigation, type, image crops, tap targets) and test on real phone and tablet sizes before launch.' },
  { q: 'Can customers order or enquire on WhatsApp?', a: 'Yes. Buttons can open WhatsApp with a pre-written message, for example an order with sizes, or a table or appointment request, sent to your business number.' },
  { q: 'Do you handle the domain and hosting?', a: 'Yes. We can register or connect your domain, set up hosting and publish the site, or work with the provider you already use.' },
  { q: 'Can I update the site myself after launch?', a: 'Yes. We show you how to make routine updates, and offer ongoing maintenance for new pages, features and changes.' },
];
