import { ZoneOutTheme } from '../theme';

export function build(t: ZoneOutTheme): string {
  const { colors, radii, breakpoints } = t;

  return `
/* Full-Bleed Delivery Truck Scroll Divider */
.truck-divider {
  position: relative;
  padding-block: 0;
  overflow: hidden;
  border-top: 1px solid ${colors.borderHairline};
  border-bottom: 1px solid ${colors.borderHairline};
  background-color: ${colors.bgElevated};
}

.truck-road {
  position: relative;
  width: 100%;
  height: 48px;
  background-color: ${colors.bgElevated};
  display: flex;
  align-items: center;
  overflow: hidden;
}

@media (min-width: ${breakpoints.md}) {
  .truck-road {
    height: 80px;
  }
}

.truck-shoulder {
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  border-top: 1px dashed #2b2b2b;
  pointer-events: none;
}

.truck-shoulder--top {
  top: 4px;
}

.truck-shoulder--bottom {
  bottom: 4px;
}

@media (min-width: ${breakpoints.md}) {
  .truck-shoulder--top {
    top: 6px;
  }
  .truck-shoulder--bottom {
    bottom: 6px;
  }
}

.truck-lane-line {
  width: 100%;
  height: 1px;
  background-image: repeating-linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.12) 0px,
    rgba(255, 255, 255, 0.12) 22px,
    transparent 22px,
    transparent 42px
  );
}

.truck-progress-trail {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 2px;
  transform-origin: left center;
  transform: translateY(-50%) scaleX(0.1);
  background-color: var(--accent-orange);
  will-change: transform;
  pointer-events: none;
}

.truck-endpoints {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 5px;
  display: flex;
  justify-content: space-between;
  font-size: 0.56rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-secondary);
  pointer-events: none;
}

@media (min-width: ${breakpoints.md}) {
  .truck-endpoints {
    bottom: 8px;
    font-size: 0.64rem;
  }
}

.truck-vehicle {
  position: absolute;
  top: 50%;
  left: 0;
  transform: translate3d(0, -50%, 0);
  width: 102px;
  will-change: transform;
  pointer-events: none;
  z-index: 2;
}

@media (min-width: ${breakpoints.md}) {
  .truck-vehicle {
    width: 184px;
  }
}

.truck-headlights {
  position: absolute;
  top: 50%;
  right: -28px;
  width: 38px;
  height: 28px;
  transform: translateY(-50%);
  background: radial-gradient(
    ellipse at left center,
    rgba(255, 106, 0, 0.18) 0%,
    transparent 75%
  );
  pointer-events: none;
}

@media (min-width: ${breakpoints.md}) {
  .truck-headlights {
    right: -46px;
    width: 60px;
    height: 44px;
  }
}

.truck-vehicle__img {
  position: relative;
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
  filter: contrast(1.06) brightness(1.04);
}

/* How Ordering Works */
.steps-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1px;
  background-color: #232323;
  border: 1px solid #232323;
}

@media (min-width: ${breakpoints.md}) {
  .steps-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.step-card {
  border: none;
  border-radius: 0;
  background-color: var(--bg-primary);
  padding: 26px 22px;
}

.step-card__num {
  display: inline-block;
  color: var(--accent-orange);
  font-family: var(--font-display);
  font-size: 1.5rem;
  line-height: 1;
  margin-bottom: 14px;
}

.step-card__title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  text-transform: uppercase;
  margin: 0 0 8px 0;
  letter-spacing: 0.02em;
}

.step-card__desc {
  color: var(--text-secondary);
  font-size: 0.88rem;
  margin: 0;
}

/* Bulk Banner */
.bulk-banner {
  padding: 36px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
  justify-content: space-between;
  background-color: ${colors.bgElevated};
  border: 1px solid ${colors.borderSubtle};
}

@media (min-width: ${breakpoints.md}) {
  .bulk-banner {
    flex-direction: row;
    align-items: center;
    padding: 44px 40px;
  }
}

.bulk-banner__title {
  font-family: var(--font-display);
  font-size: clamp(1.55rem, 4vw, 2.75rem);
  text-transform: uppercase;
  line-height: 1;
  margin: 10px 0 8px 0;
}

.bulk-banner__sub {
  color: var(--text-secondary);
  margin: 0;
  max-width: 52ch;
  font-size: 0.86rem;
}

@media (min-width: ${breakpoints.md}) {
  .bulk-banner__sub {
    font-size: 0.94rem;
  }
}

/* Testimonials */
.testimonials-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

@media (min-width: ${breakpoints.md}) {
  .testimonials-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
}

.testimonial-card {
  padding: 24px 0 0 0;
  background-color: transparent;
  border: none;
  border-top: 1px solid ${colors.borderSubtle};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}

.testimonial-card__quote {
  margin: 0;
  font-size: 0.94rem;
  color: var(--text-primary);
}

.testimonial-card__meta {
  font-size: 0.82rem;
  color: var(--text-secondary);
}

.testimonial-card__author {
  color: var(--text-primary);
  font-weight: 600;
}

/* Footer */
.footer {
  border-top: 1px solid ${colors.borderHairline};
  background-color: var(--bg-primary);
  padding-block: 56px;
}

.footer__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 36px;
}

@media (min-width: ${breakpoints.md}) {
  .footer__grid {
    grid-template-columns: 1.3fr 1fr 1fr;
  }
}

.footer__brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.footer__logo {
  height: 70px;
  width: auto;
  max-width: 280px;
  object-fit: contain;
  mix-blend-mode: lighten;
  filter: contrast(1.06) brightness(1.05);
}

.footer__heading {
  font-family: var(--font-display);
  font-size: 1.05rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0 0 12px 0;
}

.footer__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.footer__list a:hover {
  color: var(--accent-orange);
}

.footer__bottom {
  margin-top: 40px;
  padding-top: 18px;
  border-top: 1px solid ${colors.borderHairline};
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  color: var(--text-secondary);
  font-size: 0.82rem;
}

/* Floating WhatsApp, Cart Bar & Drawer */
.floating-wa {
  position: fixed;
  right: 14px;
  bottom: 14px;
  z-index: 95;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.5);
}

@media (min-width: ${breakpoints.md}) {
  .floating-wa {
    right: 20px;
    bottom: 20px;
    padding: 12px 18px;
    font-size: 0.88rem;
  }
}

.order-list-bar {
  position: fixed;
  left: 12px;
  bottom: 14px;
  z-index: 96;
  max-width: calc(100vw - 144px);
  background-color: ${colors.bgSurfaceHover};
  border: 1px solid var(--accent-orange);
  border-radius: ${radii.pill};
  padding: 6px 10px;
  display: flex;
  align-items: center;
  gap: 8px;
}

@media (min-width: ${breakpoints.md}) {
  .order-list-bar {
    left: 20px;
    bottom: 20px;
    max-width: calc(100vw - 160px);
    padding: 8px 14px;
    gap: 12px;
  }
}

.order-list-bar__count {
  font-size: 0.88rem;
}

.order-list-drawer {
  position: fixed;
  right: 0;
  top: 0;
  bottom: 0;
  width: min(420px, 100vw);
  background-color: ${colors.bgElevated};
  border-left: 1px solid ${colors.borderSubtle};
  z-index: 110;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}

.order-list-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.72);
  z-index: 105;
}

.drawer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.drawer-title {
  font-size: 1.7rem;
}

.drawer-close-btn {
  background: transparent;
  border: 1px solid #2f2f2f;
  border-radius: ${radii.pill};
  padding: 6px 14px;
  cursor: pointer;
}

.drawer-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 58vh;
  overflow-y: auto;
}

.drawer-item {
  padding: 12px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.drawer-item__name {
  font-weight: 600;
  font-size: 0.92rem;
}

.drawer-item__meta {
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.drawer-item__controls {
  display: flex;
  align-items: center;
  gap: 6px;
}

.qty-btn {
  width: 28px;
  height: 28px;
  background: var(--bg-primary);
  border: 1px solid #2e2e2e;
  border-radius: ${radii.pill};
  cursor: pointer;
}

.qty-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.drawer-item__limit {
  font-size: 0.7rem;
  color: var(--accent-orange);
  margin-top: 2px;
}

.drawer-clear-alert {
  padding: 14px;
  background-color: var(--bg-primary);
  border: 1px solid var(--accent-orange);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.drawer-clear-alert__text {
  margin: 0;
  font-size: 0.84rem;
  color: var(--text-primary);
  line-height: 1.4;
}

.drawer-clear-alert__actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.qty-value {
  min-width: 20px;
  text-align: center;
  font-weight: 600;
}

.qty-remove-btn {
  margin-left: 4px;
  background: transparent;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  font-size: 0.8rem;
}

.drawer-footer {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Item Detail Page (Separate View) */
.item-page {
  padding-block: 36px 72px;
}

.item-page__topbar {
  margin-bottom: 18px;
}

.item-page__card {
  padding: 20px;
  background-color: ${colors.bgElevated};
  border: 1px solid ${colors.borderSubtle};
}

@media (min-width: ${breakpoints.md}) {
  .item-page__card {
    padding: 36px;
  }
}

.item-qty-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.item-qty-input {
  width: 112px;
  padding: 9px 14px;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: ${radii.pill};
  color: var(--text-primary);
  font-size: 0.95rem;
  font-weight: 600;
}

.item-qty-input:focus {
  outline: none;
  border-color: var(--accent-orange);
}

.item-qty-input--error {
  border-color: #ff4d4d;
}

.item-qty-error {
  margin-top: 8px;
  font-size: 0.82rem;
  color: #ff8a8a;
  line-height: 1.45;
}

.item-qty-error__link {
  color: var(--accent-orange);
  font-weight: 600;
  text-decoration: underline;
}

/* Quick-View / Item Detail Shared Layout */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 130;
  background-color: rgba(0, 0, 0, 0.84);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.modal-card {
  width: min(820px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  padding: 24px;
  background-color: ${colors.bgElevated};
  border: 1px solid ${colors.borderSubtle};
}

.modal-close {
  position: sticky;
  float: right;
  top: 0;
  z-index: 5;
  background: var(--bg-primary);
  border: 1px solid #2f2f2f;
  color: var(--text-primary);
  width: 34px;
  height: 34px;
  border-radius: ${radii.pill};
  cursor: pointer;
}

.modal-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

@media (min-width: 720px) {
  .modal-grid {
    grid-template-columns: 0.92fr 1.08fr;
    align-items: start;
  }
}

.modal-media-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.modal-media {
  aspect-ratio: 3 / 4;
  width: 100%;
  max-width: min(440px, 74vw);
  max-height: 68vh;
  margin-inline: auto;
  background-color: var(--bg-primary);
  border: 1px solid #242424;
  border-radius: ${radii.xs};
  overflow: hidden;
}

.modal-thumbs {
  display: flex;
  gap: 8px;
}

.modal-thumb {
  width: 56px;
  height: 68px;
  padding: 0;
  border: 1px solid #2b2b2b;
  border-radius: 4px;
  overflow: hidden;
  background-color: var(--bg-primary);
  cursor: pointer;
  opacity: 0.65;
  transition: opacity 150ms ease, border-color 150ms ease;
}

.modal-thumb:hover,
.modal-thumb--active {
  opacity: 1;
  border-color: var(--accent-orange);
}

.modal-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-badges {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.modal-title {
  font-size: clamp(1.75rem, 4vw, 2.2rem);
  margin: 12px 0 8px 0;
}

.modal-desc {
  color: var(--text-secondary);
  font-size: 0.92rem;
  margin: 0 0 18px 0;
}

.modal-group {
  margin-bottom: 14px;
}

.modal-label {
  font-size: 0.8rem;
  color: var(--text-secondary);
  margin-bottom: 6px;
}

.modal-label strong {
  color: var(--text-primary);
}

.modal-price-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin: 16px 0;
}

.modal-price-value {
  font-size: 1.75rem;
}

.modal-price-note {
  color: var(--text-secondary);
  font-size: 0.84rem;
}

.modal-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.zo-toast {
  position: fixed;
  top: 84px;
  right: 20px;
  z-index: 140;
  background-color: ${colors.bgSurfaceHover};
  border: 1px solid var(--accent-orange);
  color: var(--text-primary);
  padding: 10px 16px;
  border-radius: ${radii.pill};
  font-size: 0.85rem;
  font-weight: 600;
}

/* Universal Tactile Interactions */
.chip:active,
.offers-nav-btn:active,
.filter-lead-card:active,
.filter-visual-card:active,
.swatch-btn:active,
.qty-btn:active,
.drawer-close-btn:active,
.modal-close:active,
.navbar__menu-btn:active,
.floating-wa:active {
  transform: scale(0.96);
}

.floating-wa,
.navbar__menu-btn,
.drawer-close-btn,
.modal-close,
.qty-btn {
  transition:
    transform 130ms ease,
    border-color 150ms ease,
    background-color 150ms ease,
    color 150ms ease;
}

.floating-wa:hover {
  transform: translateY(-2px);
  background-color: var(--accent-orange-hover);
}

.navbar__menu-btn:hover,
.drawer-close-btn:hover,
.modal-close:hover,
.qty-btn:hover {
  border-color: var(--accent-orange);
  color: var(--accent-orange);
}

/* Universal Scroll Parallax: Visible Fade In/Out & Sweep In/Out */
.hero__copy {
  opacity: var(--reveal, 1);
  transform: translate3d(0, calc(var(--parallax-p, 0) * -28px), 0);
  will-change: transform, opacity;
}

.section-head {
  opacity: var(--reveal, 1);
  transform: translate3d(calc(var(--sweep-y, 0) * -28px), calc(var(--sweep-y, 0) * 24px), 0);
  will-change: transform, opacity;
}

.service-card,
.step-card,
.testimonial-card {
  opacity: var(--reveal, 1);
  transform: translate3d(0, calc(var(--sweep-y, 0) * 44px), 0);
  will-change: transform, opacity;
}

.service-card:nth-child(2),
.step-card:nth-child(2),
.testimonial-card:nth-child(2) {
  transform: translate3d(0, calc(var(--sweep-y, 0) * 62px), 0);
}

.service-card:nth-child(3),
.step-card:nth-child(3),
.testimonial-card:nth-child(3) {
  transform: translate3d(0, calc(var(--sweep-y, 0) * 80px), 0);
}

.step-card:nth-child(4) {
  transform: translate3d(0, calc(var(--sweep-y, 0) * 96px), 0);
}

.custom-builder {
  opacity: var(--reveal, 1);
  transform: translate3d(0, calc(var(--sweep-y, 0) * 42px), 0);
  will-change: transform, opacity;
}

.custom-builder__controls {
  transform: translate3d(calc(var(--sweep-y, 0) * 24px), calc(var(--parallax-p, 0) * -16px), 0);
  will-change: transform;
}

.offers-carousel {
  opacity: var(--reveal, 1);
  transform: translate3d(calc(var(--sweep-y, 0) * -32px), calc(var(--sweep-y, 0) * 26px), 0);
  will-change: transform, opacity;
}

.filter-strip {
  opacity: var(--reveal, 1);
  transform: translate3d(calc(var(--sweep-y, 0) * 32px), calc(var(--sweep-y, 0) * 20px), 0);
  will-change: transform, opacity;
}

.product-card {
  opacity: var(--reveal, 1);
  transform: translate3d(0, calc(var(--sweep-y, 0) * 46px), 0);
  will-change: transform, opacity;
}

.product-card:nth-child(even) {
  transform: translate3d(0, calc(var(--sweep-y, 0) * 68px), 0);
}

.product-card__media img {
  transform: translate3d(0, calc(var(--parallax-p, 0) * -14px), 0) scale(1.06);
  will-change: transform;
}

.product-card__media-btn:hover img,
.product-card__media-btn:focus-visible img {
  transform: translate3d(0, calc(var(--parallax-p, 0) * -14px), 0) scale(1.12);
}

.bulk-banner {
  opacity: var(--reveal, 1);
  transform: translate3d(calc(var(--sweep-y, 0) * -28px), calc(var(--sweep-y, 0) * 34px), 0);
  will-change: transform, opacity;
}

.footer {
  opacity: var(--reveal, 1);
  transform: translate3d(0, calc(var(--sweep-y, 0) * 32px), 0);
  will-change: transform, opacity;
}

/* Touch Target Minimums (R-03: 44px on touch devices) */
@media (pointer: coarse) {
  .btn,
  .chip,
  .navbar__menu-btn,
  .offers-nav-btn,
  .drawer-close-btn,
  .modal-close,
  .qty-btn {
    min-height: 44px;
    min-width: 44px;
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .hero__char,
  .hero__swoosh-path,
  .hero__slide-inner,
  .ticker__track,
  .btn-ripple {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    stroke-dashoffset: 0 !important;
  }

  .btn__hover-icon {
    width: 15px;
    opacity: 1;
    margin-left: 2px;
    transform: none;
    transition: none;
  }

  .product-card__media-btn:hover img,
  .filter-visual-card:hover .filter-visual-card__img,
  .fit-tile:hover img,
  .custom-demo-frame img,
  .hero__copy,
  .section-head,
  .service-card,
  .custom-builder,
  .custom-builder__controls,
  .offers-carousel,
  .filter-strip,
  .product-card,
  .product-card__media img,
  .step-card,
  .bulk-banner,
  .testimonial-card,
  .footer {
    opacity: 1 !important;
    transform: none !important;
  }
}
`;
}
