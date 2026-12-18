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

  // WhatsApp number (country code + number, no + or spaces)
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '910000000000',

  // Contact & social details loaded from .env
  contact: {
    whatsappDisplay:
      import.meta.env.VITE_WHATSAPP_DISPLAY || '+91 00000 00000',
    instagramHandle: import.meta.env.VITE_INSTAGRAM_HANDLE || '@zoneout.wear',
    instagramUrl:
      import.meta.env.VITE_INSTAGRAM_URL || 'https://instagram.com/zoneout.wear',
    email: import.meta.env.VITE_CONTACT_EMAIL || 'hello@zoneoutwear.example',
    city: import.meta.env.VITE_CONTACT_CITY || 'Mumbai, India',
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
