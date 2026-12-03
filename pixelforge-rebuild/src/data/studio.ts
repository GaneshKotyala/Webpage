import type { LucideIcon } from 'lucide-react';
import { Globe, MessageCircle, Search, MapPin, Wrench } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  outcome: string;
  body: string;
  includes: string[];
  suits: string;
  image: string;
  imageAlt: string;
}

export const SERVICES: Service[] = [
  {
    id: 'business',
    title: 'Business Websites',
    outcome: 'Be found, understood and trusted — before the first phone call.',
    body: 'A complete online presence that explains what you do, shows why you are worth choosing and makes getting in touch effortless.',
    includes: ['Services and offer pages', 'Location and opening hours', 'Enquiry and WhatsApp contact', 'Mobile-first, fast-loading build'],
    suits: 'Clinics, studios, consultancies, local shops, trades',
    image: 'pf-ivory-niche',
    imageAlt: 'Soft ivory wall with a recessed niche',
  },
  {
    id: 'commerce',
    title: 'E-commerce & Digital Storefronts',
    outcome: 'Let customers browse, choose and order — on any screen, at any hour.',
    body: 'Catalogues, product pages and shopping bags designed with the care of a physical flagship store, with ordering by checkout or WhatsApp.',
    includes: ['Collections and filtering', 'Product pages with galleries and sizes', 'Shopping bag and order flow', 'Payment integration, scoped separately'],
    suits: 'Fashion labels, boutiques, makers, retailers',
    image: 'a9-tote-travertine',
    imageAlt: 'Taupe leather tote and folded knitwear on a travertine table',
  },
  {
    id: 'landing',
    title: 'Landing Pages',
    outcome: 'One page, one purpose, one clear next step.',
    body: 'Focused pages for a launch, a season, an event or a single service — built to turn attention into enquiries.',
    includes: ['Campaign narrative and structure', 'Product or offer highlights', 'Lead capture forms', 'Analytics-ready setup'],
    suits: 'Launches, promotions, events, new services',
    image: 'pf-curves',
    imageAlt: 'White sculptural architectural ribs curving upward',
  },
  {
    id: 'portfolio',
    title: 'Portfolio Websites',
    outcome: 'Let the work speak — and make it easy to commission you.',
    body: 'Personal and professional sites for architects, photographers, designers and consultants, where presentation is part of the pitch.',
    includes: ['Project index and case pages', 'Biography and practice', 'Press or publications', 'Commission enquiries'],
    suits: 'Architects, creatives, freelancers, consultants',
    image: 'rn-model-white',
    imageAlt: 'White architectural model of a small pavilion',
  },
  {
    id: 'redesign',
    title: 'Website Redesign',
    outcome: 'Keep what works. Replace what is holding you back.',
    body: 'We review your current site, keep the content and search value worth keeping and rebuild the rest — clearer, faster and mobile-ready.',
    includes: ['Audit of the existing site', 'Content and structure review', 'New visual design', 'Careful migration and launch'],
    suits: 'Outdated sites, slow sites, sites that no longer fit the business',
    image: 'pf-wall-stairs',
    imageAlt: 'Minimal white concrete wall with a thin stair',
  },
];

export const SERVICE_ADDONS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Globe, title: 'Domain & hosting', text: 'Registration, connection and secure deployment.' },
  { icon: MessageCircle, title: 'WhatsApp integration', text: 'Pre-written enquiry and order messages.' },
  { icon: Search, title: 'Search foundations', text: 'Metadata, structure and indexing set up correctly.' },
  { icon: MapPin, title: 'Google Maps', text: 'Location, directions and opening hours.' },
  { icon: Wrench, title: 'Ongoing care', text: 'Updates, additions and maintenance as you grow.' },
];

export interface Concept {
  slug: string;
  path: string;
  brand: string;
  industry: string;
  tagline: string;
  summary: string;
  features: string[];
  image: string;
  imageAlt: string;
  /** visual tokens used to preview the concept in the showcase */
  theme: { bg: string; fg: string; font: string; accent: string };
}

export const CONCEPTS: Concept[] = [
  {
    slug: 'atelier-09',
    path: '/concepts/atelier-09',
    brand: 'ATELIER 09',
    industry: 'Fashion & Clothing',
    tagline: 'Quiet tailoring, made to last.',
    summary: 'A complete editorial storefront: collections for women and men, product pages with galleries and size guidance, a shopping bag and WhatsApp ordering.',
    features: ['Editorial homepage', 'Collections & filtering', 'Product galleries', 'Size guide', 'Shopping bag', 'WhatsApp order'],
    image: 'a9-hero',
    imageAlt: 'Model in an ivory wool coat standing in a travertine colonnade',
    theme: { bg: '#EFEBE4', fg: '#16140F', font: '"Bodoni Moda", serif', accent: '#8C7B66' },
  },
  {
    slug: 'solene-table',
    path: '/concepts/solene-table',
    brand: 'Solène Table',
    industry: 'Restaurant & Café',
    tagline: 'Seasonal plates, slow evenings.',
    summary: 'A warm hospitality site with a full seasonal menu, the story of the kitchen, opening hours, a map and table requests by WhatsApp.',
    features: ['Seasonal menu', 'Table requests', 'Opening hours', 'Google Maps', 'Private dining'],
    image: 'st-room-olive',
    imageAlt: 'Sunlit restaurant dining room with an olive tree and woven pendant lights',
    theme: { bg: '#2A1F18', fg: '#F2E8DA', font: 'Fraunces, serif', accent: '#C9925A' },
  },
  {
    slug: 'verdure',
    path: '/concepts/verdure',
    brand: 'Verdure',
    industry: 'Salon & Grooming',
    tagline: 'Hair, grooming and calm.',
    summary: 'A serene salon site with a treatment menu, a guided appointment request, the team and the space — built around booking.',
    features: ['Treatment menu', 'Guided booking', 'Team profiles', 'Space gallery', 'WhatsApp confirmation'],
    image: 'vd-console',
    imageAlt: 'Calm salon interior with an arched brass mirror and travertine console',
    theme: { bg: '#E7E9E1', fg: '#232A23', font: 'Cormorant, serif', accent: '#6E7D62' },
  },
  {
    slug: 'kronos',
    path: '/concepts/kronos',
    brand: 'KRONOS',
    industry: 'Electronics & Retail',
    tagline: 'Engineered listening.',
    summary: 'A precise, dark product site: a model range, technical specifications, side-by-side comparison and in-store availability requests.',
    features: ['Product range', 'Spec sheets', 'Model comparison', 'Finish selector', 'Availability enquiry'],
    image: 'kr-set-stone',
    imageAlt: 'Graphite headphones and a brushed aluminium speaker on a slate plinth',
    theme: { bg: '#0E0F10', fg: '#E9ECEE', font: '"Space Grotesk", sans-serif', accent: '#B9C2C9' },
  },
  {
    slug: 'r-nair',
    path: '/concepts/r-nair',
    brand: 'R. Nair Architects',
    industry: 'Professional Portfolio',
    tagline: 'Buildings of light and restraint.',
    summary: 'A Swiss-grid architectural portfolio with an interactive project index, case pages, practice profile and commission enquiries.',
    features: ['Project index', 'Case studies', 'Practice profile', 'Commission enquiry'],
    image: 'rn-stairs',
    imageAlt: 'Board-formed concrete stair in raking daylight',
    theme: { bg: '#FFFFFF', fg: '#111111', font: 'Archivo, sans-serif', accent: '#E2401C' },
  },
];

export const PROCESS = [
  {
    n: '01',
    title: 'Discover',
    text: 'A conversation about your business, your customers and what the website needs to achieve. We review what you have and agree the scope.',
    you: 'Share your goals, content and references',
    we: 'Return a written scope and tailored proposal',
  },
  {
    n: '02',
    title: 'Design',
    text: 'We shape the structure, typography and visual direction — presented as real page designs, not mood boards — and refine them with you.',
    you: 'Review designs and give feedback',
    we: 'Deliver approved desktop and mobile designs',
  },
  {
    n: '03',
    title: 'Develop',
    text: 'We build the site with modern, maintainable code, test it across phones, tablets and desktops, and connect your enquiry channels.',
    you: 'Preview a private staging link',
    we: 'Build, test and connect forms, WhatsApp and maps',
  },
  {
    n: '04',
    title: 'Launch',
    text: 'We set up your domain and hosting, publish the site and show you how to keep it up to date. Ongoing care is available.',
    you: 'Approve the final site',
    we: 'Publish, hand over and support',
  },
];

export const COMMITMENTS = [
  { title: 'Designed for your business, not adapted from a template', text: 'Layout, typography and imagery are decided by your customers and your offer.' },
  { title: 'Mobile is designed, not just made to fit', text: 'Most of your visitors arrive on a phone. We design that experience deliberately.' },
  { title: 'Clear communication at every stage', text: 'A written scope, defined milestones and one point of contact from brief to launch.' },
  { title: 'Built to load fast and last', text: 'Optimised images, modern code and accessible interfaces that age well.' },
  { title: 'Every button does something', text: 'Forms, WhatsApp links, maps and catalogues are tested before launch.' },
  { title: 'A proposal tailored to your scope', text: 'No fixed packages. We quote for what your business actually needs.' },
];

export const FAQ = [
  { q: 'What kinds of websites do you create?', a: 'Business websites, e-commerce and digital storefronts, landing pages, portfolio websites and redesigns of existing sites. The concepts on this page show the range — from a fashion storefront to an architect’s portfolio.' },
  { q: 'How much does a website cost?', a: 'Every project is quoted individually, because scope varies enormously between a one-page campaign and a full storefront. Tell us about your business through the enquiry form and we will reply with a tailored proposal.' },
  { q: 'Will my website work on mobile phones?', a: 'Yes. We design mobile layouts deliberately — navigation, typography, image cropping and touch targets — and test on real phone and tablet sizes before launch.' },
  { q: 'Can customers order or enquire through WhatsApp?', a: 'Yes. We can add WhatsApp buttons that open a pre-written message — for example an order with selected sizes, or a table or appointment request — sent straight to your business number.' },
  { q: 'Can I sell products online?', a: 'Yes. We build product catalogues, product pages and shopping bags. Orders can be completed by WhatsApp or enquiry, or through online payment, which is scoped as a separate integration.' },
  { q: 'Do you handle domains and hosting?', a: 'We can register or connect your domain, set up hosting and publish the site, or work with the provider you already use.' },
  { q: 'Can I update the website after launch?', a: 'Yes. We show you how to make routine updates, and we offer ongoing care for new pages, features and changes as your business evolves.' },
  { q: 'How do we get started?', a: 'Send a short enquiry describing your business and what you need. We will reply to arrange a conversation, then send a written scope and proposal.' },
];
