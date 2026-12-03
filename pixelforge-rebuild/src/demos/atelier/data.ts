export type Dept = 'women' | 'men' | 'objects';

export interface View {
  img: string;
  alt: string;
  /** object-position */
  pos?: string;
  /** detail crop: zoom factor applied to the frame */
  zoom?: number;
}

export interface Product {
  slug: string;
  ref: string;
  name: string;
  dept: Dept;
  type: 'Outerwear' | 'Tailoring' | 'Knitwear' | 'Shirts' | 'Bags';
  colour: string;
  swatch: string;
  sizes: string[];
  unavailable?: string[];
  blurb: string;
  details: string[];
  fabric: string;
  fit: string;
  views: View[];
  tag?: string;
}

export const DEPTS: Record<Dept, { title: string; lede: string; hero: string; heroAlt: string; pos?: string }> = {
  women: {
    title: 'Women',
    lede: 'Long coats, fluid tailoring and shirting cut with room to move.',
    hero: 'a9-women-trench',
    heroAlt: 'Model in a sand trench over a ribbed knit',
    pos: '50% 20%',
  },
  men: {
    title: 'Men',
    lede: 'Soft-shouldered outerwear and knitwear built for the long view.',
    hero: 'a9-men-overcoat',
    heroAlt: 'Model in a charcoal overcoat over a cream roll-neck',
    pos: '50% 18%',
  },
  objects: {
    title: 'Objects',
    lede: 'Leather goods and knitwear to live alongside the wardrobe.',
    hero: 'a9-tote-travertine',
    heroAlt: 'Taupe leather tote and folded cream knit on travertine',
  },
};

const W = ['XS', 'S', 'M', 'L', 'XL'];
const M = ['S', 'M', 'L', 'XL', 'XXL'];

export const PRODUCTS: Product[] = [
  {
    slug: 'travertine-wool-coat',
    ref: 'A09-W01',
    name: 'Travertine Wool Coat',
    dept: 'women',
    type: 'Outerwear',
    colour: 'Ecru',
    swatch: '#E9E1D2',
    sizes: W,
    unavailable: ['XS'],
    tag: 'Campaign piece',
    blurb: 'A boxy, hip-length coat in double-faced wool with a softly rolled collar and a concealed placket.',
    details: ['Concealed button placket', 'Dropped shoulder', 'Side seam pockets', 'Unlined, hand-finished seams'],
    fabric: '100% double-faced virgin wool. Dry clean only.',
    fit: 'Relaxed through the body. Model is 177 cm and wears size S.',
    views: [
      { img: 'a9-hero', alt: 'Travertine Wool Coat worn in a stone colonnade', pos: '51% 50%' },
      { img: 'a9-hero', alt: 'Detail of the rolled collar and placket', pos: '51% 30%', zoom: 2.6 },
      { img: 'a9-hero', alt: 'Full-length view with wide grey trousers', pos: '51% 60%', zoom: 1.6 },
    ],
  },
  {
    slug: 'sand-fluid-trench',
    ref: 'A09-W02',
    name: 'Sand Fluid Trench',
    dept: 'women',
    type: 'Outerwear',
    colour: 'Sand',
    swatch: '#CDB89A',
    sizes: W,
    blurb: 'An elongated trench in a silk-blend gabardine that moves like a dress and layers over heavy knits.',
    details: ['Notched storm collar', 'Horn buttons', 'Self-tie belt', 'Back vent'],
    fabric: 'Silk and organic cotton gabardine. Professional clean.',
    fit: 'Fluid, cut long. Model is 175 cm and wears size S.',
    views: [
      { img: 'a9-women-trench', alt: 'Sand Fluid Trench worn open over a cream knit', pos: '50% 25%' },
      { img: 'a9-women-trench', alt: 'Detail of the lapel and horn button', pos: '60% 42%', zoom: 2.2 },
      { img: 'a9-women-trench', alt: 'Trench with matching wide trousers', pos: '50% 80%', zoom: 1.5 },
    ],
  },
  {
    slug: 'camel-wrap-coat',
    ref: 'A09-W03',
    name: 'Camel Wrap Coat',
    dept: 'women',
    type: 'Outerwear',
    colour: 'Camel',
    swatch: '#B08A62',
    sizes: W,
    unavailable: ['XL'],
    blurb: 'A classic single-breasted coat in brushed camel wool, cut straight to the knee.',
    details: ['Notch lapel', 'Two-button closure', 'Flap pockets', 'Cupro lining'],
    fabric: 'Wool and cashmere blend. Dry clean only.',
    fit: 'Straight fit. Model is 172 cm and wears size S.',
    views: [
      { img: 'a9-camel-coat', alt: 'Camel Wrap Coat worn in a city square', pos: '50% 35%' },
      { img: 'a9-camel-coat', alt: 'Detail of the lapel', pos: '50% 30%', zoom: 2.4 },
    ],
  },
  {
    slug: 'shore-cocoon-coat',
    ref: 'A09-W04',
    name: 'Shore Cocoon Coat',
    dept: 'women',
    type: 'Outerwear',
    colour: 'Biscuit',
    swatch: '#C6A68A',
    sizes: W,
    blurb: 'An enveloping cocoon coat in a nubby bouclé, generous at the shoulder and tapered at the hem.',
    details: ['Oversized lapel', 'Single hidden snap', 'Patch pockets'],
    fabric: 'Wool and alpaca bouclé. Dry clean only.',
    fit: 'Oversized. Size down for a closer fit.',
    views: [
      { img: 'a9-wool-coat-sea', alt: 'Shore Cocoon Coat by the water', pos: '50% 40%' },
      { img: 'a9-wool-coat-sea', alt: 'Detail of the bouclé texture', pos: '48% 45%', zoom: 2.4 },
    ],
  },
  {
    slug: 'sculpted-suit-sand',
    ref: 'A09-W05',
    name: 'Sculpted Suit',
    dept: 'women',
    type: 'Tailoring',
    colour: 'Sand',
    swatch: '#C2A485',
    sizes: W,
    tag: 'New',
    blurb: 'A long, single-breasted jacket with a belted waist and matching high-rise trousers.',
    details: ['Peak lapel', 'Tie belt', 'Pleated trouser', 'Half-lined'],
    fabric: 'Wool and viscose crepe. Dry clean only.',
    fit: 'Sold as a set. Trousers cut long for heels.',
    views: [
      { img: 'a9-long-coat', alt: 'Sculpted Suit in sand worn against a soft grey backdrop', pos: '50% 30%' },
      { img: 'a9-long-coat', alt: 'Detail of the belted waist', pos: '50% 45%', zoom: 2 },
    ],
  },
  {
    slug: 'bone-tailored-jacket',
    ref: 'A09-W06',
    name: 'Bone Tailored Jacket',
    dept: 'women',
    type: 'Tailoring',
    colour: 'Bone',
    swatch: '#E6E1D8',
    sizes: W,
    blurb: 'A sharp-shouldered jacket in crisp bone twill, worn open over the matching wide trouser.',
    details: ['Structured shoulder', 'Single button', 'Jetted pockets'],
    fabric: 'Cotton and linen twill. Dry clean only.',
    fit: 'Tailored at the shoulder, relaxed through the body.',
    views: [
      { img: 'a9-white-suit', alt: 'Bone Tailored Jacket photographed in black and white', pos: '55% 30%' },
      { img: 'a9-white-suit', alt: 'Detail of the shoulder line', pos: '55% 25%', zoom: 2 },
    ],
  },
  {
    slug: 'oversized-linen-shirt',
    ref: 'A09-W07',
    name: 'Oversized Linen Shirt',
    dept: 'women',
    type: 'Shirts',
    colour: 'Optic White',
    swatch: '#F5F4F0',
    sizes: ['XS', 'S', 'M', 'L'],
    blurb: 'A long, airy shirt in washed Belgian linen with a dropped shoulder and curved hem.',
    details: ['Mother-of-pearl buttons', 'Curved hem', 'Single chest pocket'],
    fabric: '100% washed linen. Machine wash cool.',
    fit: 'Oversized. Wear as a shirt dress or open as a layer.',
    views: [
      { img: 'a9-white-shirt', alt: 'Oversized Linen Shirt worn as a dress', pos: '50% 30%' },
      { img: 'a9-white-shirt', alt: 'Detail of the collar and buttons', pos: '50% 32%', zoom: 2.2 },
    ],
  },
  {
    slug: 'charcoal-drop-overcoat',
    ref: 'A09-M01',
    name: 'Charcoal Drop Overcoat',
    dept: 'men',
    type: 'Outerwear',
    colour: 'Charcoal',
    swatch: '#3B3A38',
    sizes: M,
    unavailable: ['S'],
    tag: 'Campaign piece',
    blurb: 'An unstructured overcoat in brushed melange wool, with a soft shoulder and a long, easy line.',
    details: ['Notch lapel', 'Concealed closure', 'Welt pockets', 'Matte cupro lining'],
    fabric: 'Brushed Italian melange wool. Dry clean only.',
    fit: 'Relaxed. Model is 188 cm and wears size L.',
    views: [
      { img: 'a9-men-overcoat', alt: 'Charcoal Drop Overcoat over a cream roll-neck', pos: '50% 20%' },
      { img: 'a9-men-overcoat', alt: 'Detail of the lapel and roll-neck', pos: '50% 22%', zoom: 2.3 },
      { img: 'a9-men-profile', alt: 'Overcoat in motion, side profile', pos: '50% 40%' },
    ],
  },
  {
    slug: 'camel-lapel-coat',
    ref: 'A09-M02',
    name: 'Camel Lapel Coat',
    dept: 'men',
    type: 'Outerwear',
    colour: 'Camel',
    swatch: '#BC9874',
    sizes: M,
    blurb: 'A broad-lapel coat in camel wool, worn over a tonal roll-neck for a single-colour silhouette.',
    details: ['Wide notch lapel', 'Two-button front', 'Patch pockets'],
    fabric: 'Wool and cashmere blend. Dry clean only.',
    fit: 'Regular fit. Size up to layer over tailoring.',
    views: [
      { img: 'a9-men-camel', alt: 'Camel Lapel Coat with a tonal roll-neck', pos: '50% 25%' },
      { img: 'a9-men-camel', alt: 'Detail of the lapel', pos: '50% 28%', zoom: 2.3 },
    ],
  },
  {
    slug: 'graphite-walking-coat',
    ref: 'A09-M03',
    name: 'Graphite Walking Coat',
    dept: 'men',
    type: 'Outerwear',
    colour: 'Graphite',
    swatch: '#2B2B2B',
    sizes: M,
    blurb: 'A knee-length walking coat in dense wool, cut slim enough to wear over a suit.',
    details: ['Fly-front closure', 'Slash pockets', 'Centre vent'],
    fabric: 'Dense wool melton. Dry clean only.',
    fit: 'Slim through the shoulder.',
    views: [
      { img: 'a9-men-profile', alt: 'Graphite Walking Coat in a bright studio', pos: '50% 40%' },
      { img: 'a9-men-profile', alt: 'Detail of the coat in motion', pos: '45% 40%', zoom: 2 },
    ],
  },
  {
    slug: 'cream-rib-knit',
    ref: 'A09-M04',
    name: 'Cream Rib Knit Tee',
    dept: 'men',
    type: 'Knitwear',
    colour: 'Cream',
    swatch: '#F1E9C9',
    sizes: M,
    tag: 'New',
    blurb: 'A short-sleeved knit in a fine vertical rib, sharp enough to wear under tailoring.',
    details: ['Crew neck', 'Fine-gauge rib', 'Fully fashioned shoulder'],
    fabric: 'Extra-fine merino wool. Hand wash cold.',
    fit: 'Close fit through the chest.',
    views: [
      { img: 'a9-men-knit', alt: 'Cream Rib Knit Tee worn with black trousers', pos: '50% 35%' },
      { img: 'a9-men-knit', alt: 'Detail of the rib texture', pos: '50% 45%', zoom: 2.4 },
    ],
  },
  {
    slug: 'studio-tote-taupe',
    ref: 'A09-O01',
    name: 'Studio Tote',
    dept: 'objects',
    type: 'Bags',
    colour: 'Taupe',
    swatch: '#8A7C6C',
    sizes: ['One size'],
    tag: 'Campaign piece',
    blurb: 'An architectural, boxy tote in vegetable-tanned calfskin with hand-painted edges.',
    details: ['Twin rolled handles', 'Raw suede interior', 'Brass hardware'],
    fabric: 'Full-grain vegetable-tanned calfskin.',
    fit: '30 × 24 × 12 cm. Fits a 13-inch laptop.',
    views: [
      { img: 'a9-tote-travertine', alt: 'Studio Tote in taupe on a travertine table', pos: '30% 50%' },
      { img: 'a9-tote-travertine', alt: 'Detail of the stitching and handles', pos: '30% 25%', zoom: 2.4 },
    ],
  },
  {
    slug: 'saddle-market-tote',
    ref: 'A09-O02',
    name: 'Saddle Market Tote',
    dept: 'objects',
    type: 'Bags',
    colour: 'Saddle',
    swatch: '#9A5E2E',
    sizes: ['One size'],
    blurb: 'A soft, unlined shopper in waxed leather that darkens beautifully with use.',
    details: ['Long shoulder handles', 'Open top', 'Riveted seams'],
    fabric: 'Waxed pull-up leather.',
    fit: '38 × 40 × 10 cm.',
    views: [
      { img: 'a9-tote-tan', alt: 'Saddle Market Tote hanging on a white door', pos: '50% 50%' },
      { img: 'a9-tote-tan', alt: 'Detail of the waxed leather', pos: '50% 60%', zoom: 2.2 },
    ],
  },
  {
    slug: 'graphite-satchel',
    ref: 'A09-O03',
    name: 'Graphite Satchel',
    dept: 'objects',
    type: 'Bags',
    colour: 'Graphite',
    swatch: '#5E5E62',
    sizes: ['One size'],
    blurb: 'A structured satchel in pebbled leather with twin buckled straps.',
    details: ['Top handle', 'Twin buckles', 'Detachable shoulder strap'],
    fabric: 'Pebbled cowhide leather.',
    fit: '36 × 27 × 10 cm.',
    views: [
      { img: 'a9-satchel', alt: 'Graphite Satchel against a lilac-grey backdrop', pos: '50% 50%' },
      { img: 'a9-satchel', alt: 'Detail of the buckles', pos: '50% 50%', zoom: 2.2 },
    ],
  },
  {
    slug: 'winter-knit-edit',
    ref: 'A09-O04',
    name: 'Winter Knit Edit',
    dept: 'objects',
    type: 'Knitwear',
    colour: 'Natural tones',
    swatch: '#C9B79B',
    sizes: ['S', 'M', 'L'],
    blurb: 'A set of three heavy-gauge knits in undyed wool, alpaca and mohair, chosen to layer together.',
    details: ['Three pieces', 'Undyed yarns', 'Gift-boxed'],
    fabric: 'Wool, alpaca and mohair. Hand wash cold.',
    fit: 'Relaxed, unisex sizing.',
    views: [
      { img: 'a9-knit-stack-2', alt: 'Stack of folded knits in natural tones', pos: '50% 60%' },
      { img: 'a9-knit-stack', alt: 'Knits stacked on a wooden stool in soft light', pos: '50% 50%' },
    ],
  },
];

export const bySlug = (slug?: string) => PRODUCTS.find((p) => p.slug === slug);
