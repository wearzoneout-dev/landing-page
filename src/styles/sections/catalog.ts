import { ZoneOutTheme } from '../theme';

export function build(t: ZoneOutTheme): string {
  const { colors, radii, breakpoints } = t;

  return `
/* Services */
.services-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1px;
  background-color: #232323;
  border: 1px solid #232323;
}

@media (min-width: ${breakpoints.md}) {
  .services-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.service-card {
  border: none;
  border-radius: 0;
  background-color: var(--bg-primary);
  padding: 28px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 22px;
  transition: background-color 180ms ease;
}

.service-card:hover {
  background-color: #151515;
}

.service-card__title {
  font-family: var(--font-display);
  font-size: 1.35rem;
  text-transform: uppercase;
  letter-spacing: 0.025em;
  margin: 12px 0 6px 0;
  line-height: 1.05;
}

@media (min-width: ${breakpoints.md}) {
  .service-card__title {
    font-size: 1.6rem;
    margin: 14px 0 8px 0;
  }
}

.service-card__desc {
  color: var(--text-secondary);
  font-size: 0.86rem;
  margin: 0;
}

@media (min-width: ${breakpoints.md}) {
  .service-card__desc {
    font-size: 0.92rem;
  }
}

/* Custom Order Builder — Mobile: Title -> Compact Image -> Inputs (fits one screen) */
.custom-builder {
  padding: 18px 14px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  align-items: start;
  background-color: ${colors.bgElevated};
  border: 1px solid #232323;
}

.custom-builder__header {
  grid-column: 1 / -1;
  text-align: center;
  max-width: 56ch;
  margin-inline: auto;
}

@media (min-width: 820px) {
  .custom-builder {
    grid-template-columns: 0.9fr 1.1fr;
    padding: 36px;
    gap: 24px 40px;
    align-items: center;
  }
}

.custom-builder__title {
  font-size: clamp(1.35rem, 3.8vw, 2.3rem);
  margin: 8px 0 4px 0;
}

.custom-builder__sub {
  color: var(--text-secondary);
  font-size: 0.8rem;
  margin: 0;
}

@media (min-width: ${breakpoints.md}) {
  .custom-builder__sub {
    font-size: 0.9rem;
  }
}

.custom-builder__preview-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.custom-demo-frame {
  position: relative;
  width: min(190px, 52vw);
  max-height: 28vh;
  aspect-ratio: 3 / 4;
  background-color: var(--bg-primary);
  border: 1px solid #232323;
  border-radius: ${radii.xs};
  overflow: hidden;
}

@media (min-width: 820px) {
  .custom-builder__preview-col {
    align-items: stretch;
    gap: 10px;
  }
  .custom-demo-frame {
    width: 100%;
    max-width: 420px;
    max-height: 62vh;
    margin-inline: auto;
  }
}

.custom-demo-frame img {
  transform: translate3d(0, calc((var(--scroll-y) - 450) * -0.025px), 0) scale(1.06);
  will-change: transform;
}

.custom-demo-overlay {
  position: absolute;
  top: 8px;
  left: 8px;
  right: 8px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px;
  pointer-events: none;
}

.custom-demo-overlay .woven-tag:not(.woven-tag--orange) {
  display: none;
}

@media (min-width: ${breakpoints.sm}) {
  .custom-demo-overlay .woven-tag:not(.woven-tag--orange) {
    display: inline-flex;
  }
}

.custom-demo-caption {
  margin: 0;
  font-size: 0.72rem;
  color: var(--text-secondary);
  line-height: 1.35;
}

@media (min-width: ${breakpoints.md}) {
  .custom-demo-caption {
    font-size: 0.82rem;
  }
}

.custom-builder__controls {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (min-width: ${breakpoints.md}) {
  .custom-builder__controls {
    gap: 18px;
  }
}

.custom-qty-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.qty-slider {
  width: 100%;
  accent-color: var(--accent-orange);
  cursor: pointer;
}

.qty-marks {
  display: flex;
  justify-content: space-between;
  font-size: 0.74rem;
  color: var(--text-secondary);
  margin-top: 4px;
}

/* Offers Carousel */
.offers-section {
  padding-block: 0 24px;
}

.offers-carousel {
  padding: 24px 22px;
  border: 1px solid #242424;
  background-color: ${colors.bgElevated};
  display: flex;
  flex-direction: column;
  gap: 18px;
}

@media (min-width: ${breakpoints.md}) {
  .offers-carousel {
    padding: 32px 36px;
  }
}

.offers-carousel__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

.offers-carousel__body {
  display: flex;
  flex-direction: column;
  gap: 18px;
  align-items: flex-start;
  justify-content: space-between;
}

@media (min-width: ${breakpoints.md}) {
  .offers-carousel__body {
    flex-direction: row;
    align-items: center;
  }
}

.offers-carousel__title {
  font-size: clamp(1.35rem, 3.5vw, 2.15rem);
  margin: 0 0 6px 0;
}

.offers-carousel__sub {
  color: var(--text-secondary);
  margin: 0;
  max-width: 58ch;
  font-size: 0.86rem;
}

@media (min-width: ${breakpoints.md}) {
  .offers-carousel__sub {
    font-size: 0.92rem;
  }
}

.offers-carousel__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid ${colors.borderHairline};
}

.offers-dots {
  display: flex;
  gap: 8px;
}

.offers-dot {
  width: 20px;
  height: 3px;
  border: none;
  border-radius: 1px;
  background-color: #333333;
  cursor: pointer;
  padding: 0;
  transition: background-color 160ms ease, width 160ms ease;
}

.offers-dot--active {
  background-color: var(--accent-orange);
  width: 34px;
}

.offers-nav {
  display: flex;
  gap: 6px;
}

.offers-nav-btn {
  width: 34px;
  height: 34px;
  border-radius: ${radii.pill};
  border: 1px solid #2b2b2b;
  background-color: transparent;
  color: var(--text-primary);
  font-size: 1.15rem;
  line-height: 1;
  cursor: pointer;
  transition: border-color 150ms ease, color 150ms ease;
}

.offers-nav-btn:hover {
  border-color: var(--accent-orange);
  color: var(--accent-orange);
}

/* Shop By Fit */
.fit-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
}

@media (min-width: ${breakpoints.sm}) {
  .fit-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 22px;
  }
}

.fit-tile {
  position: relative;
  aspect-ratio: 16 / 10;
  border: 1px solid #242424;
  border-radius: ${radii.xs};
  overflow: hidden;
  cursor: pointer;
  text-align: left;
  padding: 0;
  background-color: var(--bg-secondary);
}

.fit-tile img {
  transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1);
}

.fit-tile:hover img,
.fit-tile:focus-visible img {
  transform: scale(1.08);
}

.fit-tile__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(16, 16, 16, 0.9) 0%,
    rgba(16, 16, 16, 0.2) 100%
  );
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 4px;
}

.fit-tile__name {
  font-family: var(--font-display);
  font-size: 1.8rem;
  text-transform: uppercase;
  margin: 0;
}

.fit-tile__sub {
  color: var(--text-secondary);
  font-size: 0.88rem;
  margin: 0;
}

/* Catalog, Visual Filter Strip & Product Grid */
.catalog-header-row {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}

@media (min-width: ${breakpoints.md}) {
  .catalog-header-row {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }
}

.catalog-search-wrap {
  position: relative;
  width: 100%;
}

@media (min-width: ${breakpoints.md}) {
  .catalog-search-wrap {
    width: auto;
    min-width: 280px;
  }
}

.catalog-search {
  background-color: ${colors.bgElevated};
  border: 1px solid #2b2b2b;
  border-radius: ${radii.pill};
  color: var(--text-primary);
  padding: 10px 42px 10px 16px;
  font-size: 0.88rem;
  width: 100%;
  transition: border-color 150ms ease, background-color 150ms ease;
}

.catalog-search::placeholder {
  color: var(--text-secondary);
}

.catalog-search:focus {
  outline: none;
  border-color: var(--accent-orange);
  background-color: var(--bg-secondary);
}

.catalog-search-btn {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  padding: 4px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: color 150ms ease;
}

.catalog-search-btn:hover {
  color: var(--accent-orange);
}

.filter-strip {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 10px;
  margin-bottom: 32px;
  scroll-snap-type: x proximity;
  scrollbar-width: thin;
  scrollbar-color: #2b2b2b transparent;
}

.filter-lead-card {
  flex: 0 0 144px;
  min-height: 104px;
  scroll-snap-align: start;
  background-color: ${colors.bgSurfaceHover};
  color: var(--text-primary);
  border: 1px solid #2b2b2b;
  border-left: 2px solid var(--accent-orange);
  border-radius: ${radii.card};
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: left;
  cursor: pointer;
  transition: border-color 150ms ease, background-color 150ms ease;
}

.filter-lead-card:hover,
.filter-lead-card--active {
  background-color: var(--bg-secondary);
  border-color: var(--accent-orange);
}

.filter-lead-card__title {
  font-family: var(--font-display);
  font-size: 1.2rem;
  line-height: 1.04;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}

.filter-lead-card__arrow {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--accent-orange);
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

.filter-lead-card:hover .filter-lead-card__arrow {
  transform: translateX(4px);
}

.filter-visual-card {
  position: relative;
  flex: 0 0 176px;
  min-height: 104px;
  scroll-snap-align: start;
  border-radius: ${radii.card};
  overflow: hidden;
  border: 1px solid ${colors.borderHairline};
  background-color: ${colors.bgElevated};
  padding: 0;
  cursor: pointer;
  text-align: left;
  transition: border-color 160ms ease;
}

@media (min-width: ${breakpoints.xl}) {
  .filter-lead-card {
    flex: 0 0 156px;
  }
  .filter-visual-card {
    flex: 1 1 0;
    min-width: 165px;
  }
}

.filter-visual-card:hover,
.filter-visual-card--active {
  border-color: var(--accent-orange);
}

.filter-visual-card__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.85;
  transition: transform 320ms ease, opacity 200ms ease;
}

.filter-visual-card:hover .filter-visual-card__img,
.filter-visual-card:focus-visible .filter-visual-card__img {
  transform: scale(1.08);
  opacity: 1;
}

.filter-visual-card__scrim {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  min-height: 104px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 2px;
  background: linear-gradient(
    to top,
    rgba(16, 16, 16, 0.92) 0%,
    rgba(16, 16, 16, 0.35) 60%,
    rgba(16, 16, 16, 0.1) 100%
  );
}

.filter-visual-card__title {
  font-family: var(--font-display);
  font-size: 1rem;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--text-primary);
  line-height: 1.1;
}

.filter-visual-card__sub {
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--accent-orange);
}

.chip-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  padding: 7px 16px;
  border-radius: ${radii.pill};
  border: 1px solid #2b2b2b;
  background-color: transparent;
  color: var(--text-secondary);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 150ms ease,
    color 150ms ease,
    border-color 150ms ease;
}

.chip:hover {
  border-color: var(--text-primary);
  color: var(--text-primary);
}

.chip--active {
  background-color: var(--accent-orange);
  border-color: var(--accent-orange);
  color: ${colors.bgPrimary};
}

.chip--compact {
  padding: 6px 12px;
  font-size: 0.8rem;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px 10px;
}

@media (min-width: ${breakpoints.md}) {
  .product-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 36px 22px;
  }
}

@media (min-width: ${breakpoints.grid4}) {
  .product-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 40px 24px;
  }
}

.product-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
  background-color: ${colors.bgElevated};
  border: 1px solid ${colors.borderSubtle};
  border-radius: 6px;
  padding: 8px;
  translate: 0 0;
  transition:
    translate 220ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 200ms ease,
    background-color 200ms ease,
    box-shadow 240ms ease;
}

@media (min-width: ${breakpoints.md}) {
  .product-card {
    padding: 14px;
  }
}

.product-card > div {
  min-width: 0;
}

.product-card--clickable {
  cursor: pointer;
}

.product-card:hover {
  translate: 0 -4px;
  border-color: var(--accent-orange);
  background-color: #181818;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.5);
}

.product-card__media {
  position: relative;
  aspect-ratio: 3 / 4;
  max-height: 46vh;
  background-color: var(--bg-secondary);
  border: 1px solid ${colors.borderHairline};
  border-radius: ${radii.xs};
  overflow: hidden;
  margin-bottom: 12px;
}

.product-card__media-btn {
  display: block;
  width: 100%;
  padding: 0;
  cursor: pointer;
}

.product-card__media img {
  transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1);
}

.product-card__quick-hint {
  position: absolute;
  right: 8px;
  bottom: 8px;
  background-color: rgba(16, 16, 16, 0.9);
  border: 1px solid #2e2e2e;
  color: var(--text-primary);
  font-size: 0.7rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: ${radii.pill};
  opacity: 0;
  transition: opacity 160ms ease;
}

.product-card__media-btn:hover .product-card__quick-hint,
.product-card__media-btn:focus-visible .product-card__quick-hint {
  opacity: 1;
}

.product-card__meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}

.product-card__type {
  font-size: 0.66rem;
  font-weight: 500;
  color: var(--text-secondary);
  letter-spacing: 0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.product-card__title {
  font-family: var(--font-display);
  font-size: 0.96rem;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  line-height: 1.15;
  margin: 0 0 4px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.product-card__desc {
  color: var(--text-secondary);
  font-size: 0.74rem;
  margin: 0 0 8px 0;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (min-width: ${breakpoints.sm}) {
  .product-card__type {
    font-size: 0.72rem;
  }
  .product-card__title {
    font-size: 1.2rem;
    margin-bottom: 6px;
  }
  .product-card__desc {
    font-size: 0.82rem;
    margin-bottom: 12px;
  }
}

.swatch-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.swatch-row--compact {
  margin-bottom: 0;
}

.swatch-btn {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1.5px solid #3a3a3a;
  padding: 0;
  cursor: pointer;
  transition: transform 140ms ease, border-color 140ms ease;
}

.swatch-btn--active {
  border-color: var(--accent-orange);
  transform: scale(1.16);
}

.swatch-label {
  font-size: 0.76rem;
  color: var(--text-secondary);
}

.product-card__pricing-box {
  padding-top: 10px;
  margin-bottom: 12px;
  border-top: 1px solid ${colors.borderHairline};
}

.product-card__pricing {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 2px;
}

.product-card__price {
  font-family: var(--font-display);
  font-size: 1.1rem;
  color: var(--text-primary);
  letter-spacing: 0.02em;
}

.product-card__sizes {
  font-size: 0.66rem;
  color: var(--text-secondary);
}

.product-card__wholesale {
  font-size: 0.66rem;
  color: var(--text-secondary);
}

@media (min-width: ${breakpoints.sm}) {
  .product-card__price {
    font-size: 1.35rem;
  }
  .product-card__sizes,
  .product-card__wholesale {
    font-size: 0.74rem;
  }
}

.catalog-empty {
  padding: 36px;
  text-align: center;
}

.catalog-empty__text {
  margin: 0 0 14px 0;
  color: var(--text-secondary);
}
`;
}
