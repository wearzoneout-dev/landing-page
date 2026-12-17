/**
 * Zone Out — Central Site Configuration
 * -------------------------------------
 * Edit this file to update the WhatsApp number, contact details,
 * or toggle future commerce features.
 */

export const siteConfig = {
  brandName: 'Zone Out',
  tagline: 'Wear what you want!',
  shortTag: 'ZONEOUT',

  // PLACEHOLDER: Replace with your real WhatsApp number (country code + number, no + or spaces)
  whatsappNumber: '910000000000',

  // PLACEHOLDER: Replace with your real contact & social details
  contact: {
    whatsappDisplay: '+91 00000 00000', // PLACEHOLDER
    instagramHandle: '@zoneout.wear', // PLACEHOLDER
    instagramUrl: 'https://instagram.com/zoneout.wear', // PLACEHOLDER
    email: 'hello@zoneoutwear.example', // PLACEHOLDER
    city: 'Mumbai, India', // PLACEHOLDER
  },

  // Currency symbol for catalog prices
  currency: '₹',

  // Future-proofing & section visibility flags
  features: {
    enableCart: false,
    enableOnlinePayments: false,
    showShopByFit: false,
  },

  // Hero imagery slots (crossfading background / showcase images)
  heroImages: [
    {
      src: '/images/hero-1.jpg',
      alt: 'Zone Out oversized black cotton t-shirt worn on dark studio backdrop',
      label: 'Hero Shot 01: Oversized Tee',
    },
    {
      src: '/images/hero-2.jpg',
      alt: 'Zone Out custom printed streetwear tee close-up fabric detail',
      label: 'Hero Shot 02: Streetwear Fit',
    },
  ],
} as const;
