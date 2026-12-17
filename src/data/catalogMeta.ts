export interface ServiceItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
}

export interface FitCategory {
  id: 'oversized' | 'regular' | string;
  name: string;
  subtitle: string;
  image: string;
  comingSoon?: boolean;
}

export interface StepItem {
  step: number;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export const tickerPhrases: string[] = [
  'Wear what you want!',
  '100% Cotton Tees',
  'Zone Out Originals',
  'Custom Printing',
  'Retail & Wholesale',
  'Bulk & Wholesale',
];

export const services: ServiceItem[] = [
  {
    id: 'originals',
    tag: 'Z-01',
    title: 'Zone Out Originals',
    description:
      'Our own streetwear designs printed on heavy cotton tees. Pick a single piece for yourself or stock them for your store.',
    ctaLabel: 'Browse originals',
    whatsappMessage:
      'Hi Zone Out, I am interested in Zone Out Originals (retail/wholesale).',
  },
  {
    id: 'custom',
    tag: 'Z-02',
    title: 'Custom Designs',
    description:
      'Send us your artwork, logo, or idea and we handle custom printing on quality cotton tees (up to 10 pieces per custom run).',
    ctaLabel: 'Send your design',
    whatsappMessage:
      'Hi Zone Out, I want custom printing on cotton t-shirts with my own design (up to 10 pieces).',
  },
  {
    id: 'bulk',
    tag: 'Z-03',
    title: 'Bulk Orders',
    description:
      'Wholesale pricing for teams, college fests, events, clothing shops, and local resellers.',
    ctaLabel: 'Ask bulk pricing',
    whatsappMessage:
      'Hi Zone Out, I need a wholesale quote for a bulk t-shirt order.',
  },
];

/**
 * Fit & Product Categories
 * Add new entries (e.g., hoodies, polos) here when launching new lines.
 */
export const fitCategories: FitCategory[] = [
  {
    id: 'oversized',
    name: 'Oversized Fit',
    subtitle: 'Drop shoulders, boxy drape, heavy 240 GSM cotton',
    image: '/images/fit-oversized.jpg',
  },
  {
    id: 'regular',
    name: 'Regular Fit',
    subtitle: 'Classic everyday cut, clean collar, breathable cotton',
    image: '/images/fit-regular.jpg',
  },
  // Future-ready slots: uncomment when ready to launch
  // {
  //   id: 'hoodies',
  //   name: 'Hoodies',
  //   subtitle: 'Heavy fleece drops — coming soon',
  //   image: '/images/fit-hoodies.jpg',
  //   comingSoon: true,
  // },
  // {
  //   id: 'polos',
  //   name: 'Polos',
  //   subtitle: 'Structured knit polos — coming soon',
  //   image: '/images/fit-polos.jpg',
  //   comingSoon: true,
  // },
];

export const orderSteps: StepItem[] = [
  {
    step: 1,
    title: 'Pick or send your design',
    description:
      'Choose a Zone Out Original from the catalog or keep your own artwork ready to share.',
  },
  {
    step: 2,
    title: 'Message us on WhatsApp',
    description:
      'Tap any order button or send your saved list with sizes, colours, and quantity.',
  },
  {
    step: 3,
    title: 'Confirm preview & price',
    description:
      'We share a mockup preview, final retail or wholesale pricing, and turnaround time.',
  },
  {
    step: 4,
    title: 'Delivery or pickup',
    description:
      'Your tees are printed, checked, and shipped to your door or packed for local pickup.',
  },
];

// PLACEHOLDER: Replace with real customer & bulk client reviews
export const testimonials: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Ordered 60 custom tees for our college fest. Fabric held up great and everyone loved the oversized fit. [PLACEHOLDER]',
    author: 'Rohan K.',
    role: 'Event Organizer, Pune [PLACEHOLDER]',
  },
  {
    id: 't2',
    quote:
      'Picked up two Zone Out Originals for myself first, then stocked 30 pieces for my boutique. Quick WhatsApp replies. [PLACEHOLDER]',
    author: 'Meera S.',
    role: 'Streetwear Reseller [PLACEHOLDER]',
  },
  {
    id: 't3',
    quote:
      'Super clean custom printing for our skate crew cotton tees. No fuss, straight to the point. [PLACEHOLDER]',
    author: 'Arjun D.',
    role: 'Creative Lead [PLACEHOLDER]',
  },
];

export interface OfferSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  code?: string;
  ctaLabel: string;
  href?: string;
  whatsappMessage?: string;
}

// PLACEHOLDER: Edit or replace with your active discounts & seasonal offers
export const offerSlides: OfferSlide[] = [
  {
    id: 'offer-1',
    tag: 'Limited Offer [PLACEHOLDER]',
    title: 'Buy 2 Zone Out Originals, Get 10% Off',
    subtitle:
      'Mix any two oversized or regular-fit tees in your cart and mention code ZONE10 on WhatsApp.',
    code: 'ZONE10',
    ctaLabel: 'Claim offer on WhatsApp',
    whatsappMessage:
      'Hi Zone Out, I want to claim the Buy 2 Originals 10% Off offer (Code: ZONE10).',
  },
  {
    id: 'offer-2',
    tag: 'Custom Printing [PLACEHOLDER]',
    title: 'Free Digital Mockup on Custom Runs (1–10 pcs)',
    subtitle:
      'Send your artwork before ordering, and we prepare a placement preview on your chosen tee colour at no extra cost.',
    code: 'FREEMOCKUP',
    ctaLabel: 'Build custom run',
    href: '#custom-builder',
  },
  {
    id: 'offer-3',
    tag: 'Wholesale Deal [PLACEHOLDER]',
    title: 'Tiered Wholesale Pricing for Boutiques & Crews',
    subtitle:
      'Stocking a store or outfitting an event? Unlock bulk per-piece pricing across black, beige, white, and grey blanks.',
    ctaLabel: 'Get wholesale quote',
    whatsappMessage:
      'Hi Zone Out, I want to enquire about your wholesale bulk discount tiers.',
  },
];

export type CustomColorKey = 'Jet Black' | 'Sand Beige' | 'Off White' | 'Ash Grey';
export type CustomPlacementKey = 'Front Chest' | 'Full Back' | 'Front + Back';

export const customBaseColors: { name: CustomColorKey; hex: string }[] = [
  { name: 'Jet Black', hex: '#141414' },
  { name: 'Sand Beige', hex: '#D6C5AD' },
  { name: 'Off White', hex: '#EFECE6' },
  { name: 'Ash Grey', hex: '#7E8082' },
];

export const customPlacements: CustomPlacementKey[] = [
  'Front Chest',
  'Full Back',
  'Front + Back',
];

export const customDemoVarieties: Record<
  CustomColorKey,
  Record<CustomPlacementKey, { image: string; note: string }>
> = {
  'Jet Black': {
    'Front Chest': {
      image: '/images/product-5.jpg',
      note: 'Crisp chest print on jet-black cotton',
    },
    'Full Back': {
      image: '/images/product-1.jpg',
      note: 'Full back artwork on jet-black cotton',
    },
    'Front + Back': {
      image: '/images/hero-1.jpg',
      note: 'Dual front & back print on jet-black cotton',
    },
  },
  'Sand Beige': {
    'Front Chest': {
      image: '/images/product-3.jpg',
      note: 'Chest print on sand-beige cotton',
    },
    'Full Back': {
      image: '/images/hero-2.jpg',
      note: 'Full back print on sand-beige cotton',
    },
    'Front + Back': {
      image: '/images/product-3.jpg',
      note: 'Dual front & back print on sand-beige cotton',
    },
  },
  'Off White': {
    'Front Chest': {
      image: '/images/product-4.jpg',
      note: 'Minimal chest print on off-white cotton',
    },
    'Full Back': {
      image: '/images/product-7.jpg',
      note: 'Bold back print on off-white cotton',
    },
    'Front + Back': {
      image: '/images/product-7.jpg',
      note: 'Dual front & back print on off-white cotton',
    },
  },
  'Ash Grey': {
    'Front Chest': {
      image: '/images/product-2.jpg',
      note: 'Chest emblem on ash-grey cotton',
    },
    'Full Back': {
      image: '/images/product-6.jpg',
      note: 'Full back print on charcoal/ash-grey cotton',
    },
    'Front + Back': {
      image: '/images/product-8.jpg',
      note: 'Dual front & back print on ash-grey cotton',
    },
  },
};
