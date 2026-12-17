# Zone Out — Catalog Website

Wear what you want!

Catalog-only streetwear website for **Zone Out**, built with Vite + React + TypeScript. Features direct WhatsApp ordering, a multi-item WhatsApp order cart, colour swatch image switching, a custom printing builder (up to 10 pieces), and a typed Dark Minimalist design system.

---

## Quick Start

```bash
npm install
npm run dev
```

| Command | Description |
|---------|-------------|
| `npm run dev` | Start local Vite development server |
| `npm run build` | Run TypeScript check (`tsc -b`) and production bundle (`vite build`) |
| `npm run preview` | Preview the production `dist/` bundle locally |

---

## Architecture & Decisions

Key technical decisions are recorded under `docs/decisions/`:
- [ADR-001: WhatsApp-First Catalog Architecture](docs/decisions/001-whatsapp-catalog-first-commerce.md)
- [ADR-002: Typed TypeScript Design System and Modular Stylesheet Injection](docs/decisions/002-typed-stylesheet-and-token-injection.md)
- [ADR-003: GPU-Composited Scroll Parallax and Cached DOM Targets](docs/decisions/003-raf-gpu-scroll-parallax-and-truck-track.md)

---

## 1. Change the WhatsApp Number & Contact Info

Open [`src/config/siteConfig.ts`](src/config/siteConfig.ts) and update:
- `whatsappNumber`: country code + number, no `+` or spaces (currently `'910000000000'`).
- `contact`: `whatsappDisplay`, `instagramHandle`, `instagramUrl`, `email`, and `city`.
- `features`: toggle `showShopByFit` (`false` by default), `enableCart`, or `enableOnlinePayments`.

---

## 2. Add or Edit Products

Open [`src/data/products.json`](src/data/products.json). Each product entry supports:
- `id`, `name`, `shirtType`, `description`
- `fit`: `"oversized"` or `"regular"`
- `channel`: `"retail"`, `"wholesale"`, or `"both"`
- `price` (single tee), `wholesalePrice`, `minWholesaleQty`
- `badge`, `sizes`, and `colors` (`name`, `hex`, `image`)

---

## 3. Replace Images (`public/images/`)

1. **Brand & Scroll Assets (included):**
   - `public/images/logo.jpg` — Official Zone Out logo.
   - `public/images/delivery-truck.png` — Transparent top-down truck for the scroll divider.
2. **Hero Lifestyle Shots (16:9, subject on right third):**
   - `public/images/hero-1.jpg`, `public/images/hero-2.jpg`
3. **Fit Category Tiles (16:10, used when `showShopByFit` is enabled):**
   - `public/images/fit-oversized.jpg`, `public/images/fit-regular.jpg`
4. **Catalog Products (3:4 / 4:5 portrait, dark studio backdrop):**
   - `public/images/product-1.jpg` through `public/images/product-8.jpg`

---

## 4. Edit the Colour Palette

Open [`src/styles/theme.ts`](src/styles/theme.ts) and edit `theme.colors`:

```ts
colors: {
  bgPrimary: '#101010',
  bgSecondary: '#1C1C1C',
  accentOrange: '#FF6A00',
  textPrimary: '#FFFFFF',
  textSecondary: '#A3A3A3',
  borderColor: '#333333',
}
```

Styles are composed by [`src/styles/stylesheet.ts`](src/styles/stylesheet.ts) from [`src/styles/sections/base.ts`](src/styles/sections/base.ts), [`catalog.ts`](src/styles/sections/catalog.ts), and [`overlays.ts`](src/styles/sections/overlays.ts).

---

## 5. Placeholder Content Checklist (Replace Before Launch)

- [ ] **WhatsApp number** (`910000000000`) and **contact details** in `src/config/siteConfig.ts`
- [ ] **Product names, descriptions, and prices** in `src/data/products.json`
- [ ] **Offer slides & customer testimonials** in `src/data/catalogMeta.ts`
- [ ] **Final product & lifestyle photography** in `public/images/`
