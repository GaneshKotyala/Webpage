export type Dept = 'women' | 'men' | 'objects';

export interface View {
  img: string;
  alt: string;
  /** object-position */
  pos?: string;
  /** detail crop: zoom factor applied to the frame (unused in the lab: zoomed crops were upscaled and soft) */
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
    hero: 'a9-bw-coat',
    heroAlt: 'Black-and-white portrait of a long grey wool coat worn open',
    pos: '50% 30%',
  },
  men: {
    title: 'Men',
    lede: 'Soft-shouldered outerwear and knitwear built for the long view.',
    hero: 'a9-men-camel',
    heroAlt: 'Model in a camel coat over a tonal roll-neck',
    pos: '50% 22%',
  },
  objects: {
    title: 'Objects',
    lede: 'Leather goods and knitwear to live alongside the wardrobe.',
    hero: 'a9-knit-stack',
    heroAlt: 'Folded knits stacked on a wooden stool in soft light',
    pos: '50% 55%',
  },
};

const W = ['XS', 'S', 'M', 'L', 'XL'];
const M = ['S', 'M', 'L', 'XL', 'XXL'];

export const PRODUCTS: Product[] = [
  {
    slug: 'ivory-soft-suit',
    ref: 'A09-W01',
    name: 'Ivory Soft Suit',
    dept: 'women',
    type: 'Tailoring',
    colour: 'Ivory',
    swatch: '#EFE4D8',
    sizes: W,
    unavailable: ['XS'],
    tag: 'Campaign piece',
    blurb: 'A relaxed single-breasted jacket and wide trouser in a soft wool and linen blend, cut to be worn as a set or apart.',
    details: ['Single-breasted, two buttons', 'Soft, unpadded shoulder', 'Wide, pressed trouser', 'Sold as a set'],
    fabric: 'Wool and linen blend. Dry clean only.',
    fit: 'Relaxed through the body and leg.',
    views: [{ img: 'a9-beige-suit', alt: 'Ivory Soft Suit worn seated on a white chair against a terracotta wall', pos: '55% 35%' }],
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
    fit: 'Fluid, cut long. Take your usual size.',
    views: [
      { img: 'a9-trench-street', alt: 'Sand Fluid Trench worn open over a grey blazer', pos: '50% 30%' },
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
    fit: 'Straight fit, true to size.',
    views: [
      { img: 'a9-camel-coat', alt: 'Camel Wrap Coat worn in a city square', pos: '50% 35%' },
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
      { img: 'a9-white-shirt', alt: 'Oversized Linen Shirt in optic white, worn loose with the sleeves pushed up', pos: '50% 30%' },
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
    fit: 'Relaxed; size down for a closer fit.',
    views: [
      { img: 'a9-silhouette', alt: 'Charcoal Drop Overcoat with wide sleeves, photographed against white', pos: '60% 40%' },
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
