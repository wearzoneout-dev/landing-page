# ADR-001: WhatsApp-First Catalog Architecture

## Status
Accepted

## Date
2026-12-17

## Context
Zone Out is a startup cotton t-shirt brand offering original streetwear designs, custom printing (up to 10 pieces per run), and wholesale bulk orders. At launch:
- Customers need sizing guidance and artwork/mockup confirmation before printing.
- No payment gateway, user accounts, or backend order database exist yet.
- Future expansion to an online cart, payment gateway, and additional garment categories (such as hoodies or polos) should not require a rewrite.

## Decision
Build a static-friendly catalog storefront where all single-item orders, custom printing briefs, bulk quotes, and multi-item cart lists resolve to prefilled `https://wa.me/<number>?text=...` links configured via `siteConfig.whatsappNumber` in `src/config/siteConfig.ts`. Keep future-facing flags (`enableCart`, `enableOnlinePayments`, `showShopByFit`) in `siteConfig.features`.

## Alternatives Considered

### Full Client-Side Cart + Payment Gateway at Launch
- **Pros:** Automated checkout without manual chat.
- **Cons:** Requires backend order persistence, shipping rules, payment webhooks, and loses pre-print mockup approval for custom runs.
- **Rejected:** Premature for launch and explicitly out of scope.

### Pure Static Links Only (No Multi-Item Cart Drawer)
- **Pros:** Simpler UI with no local state.
- **Cons:** Customers ordering multiple tees or colours would have to send separate WhatsApp messages.
- **Rejected:** `OrderListDrawer` + `QuickViewModal` let buyers pick colours and sizes and send one combined order message.

## Consequences
- Zero backend or database cost at launch; deployable on any static host.
- Changing the business phone number requires editing only `siteConfig.whatsappNumber`.
- Product data lives in `src/data/products.json`, keeping a future API or checkout migration isolated to `src/utils/whatsapp.ts` and `src/App.tsx`.
