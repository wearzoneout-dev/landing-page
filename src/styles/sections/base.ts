import { ZoneOutTheme } from '../theme';

export function build(t: ZoneOutTheme): string {
  const { colors, fonts, radii, layout, breakpoints } = t;

  return `
:root {
  --scroll-y: 0;
  --bg-primary: ${colors.bgPrimary};
  --bg-secondary: ${colors.bgSecondary};
  --accent-orange: ${colors.accentOrange};
  --text-primary: ${colors.textPrimary};
  --text-secondary: ${colors.textSecondary};
  --border-color: ${colors.borderColor};

  --accent-orange-hover: ${colors.accentOrangeHover};
  --accent-orange-glow: ${colors.accentOrangeGlow};

  --font-display: ${fonts.display};
  --font-body: ${fonts.body};

  --container-max: ${layout.containerMax};
  --nav-height: ${layout.navHeight};
  --nav-height-scrolled: ${layout.navHeightScrolled};

  --radius-sm: ${radii.sm};
  --radius-md: 8px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: var(--font-body);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  margin: 0;
  min-width: 320px;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.6;
  overflow-x: hidden;
}

img {
  display: block;
  max-width: 100%;
}

button,
a {
  font: inherit;
  color: inherit;
}

a {
  text-decoration: none;
}

:focus-visible {
  outline: 2px solid var(--accent-orange);
  outline-offset: 3px;
}

/* Layout & Minimalist Rhythm */
.container {
  width: 100%;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: 18px;
}

@media (min-width: ${breakpoints.md}) {
  .container {
    padding-inline: 32px;
  }
}

@media (min-width: 1280px) {
  .container {
    padding-inline: 44px;
  }
}

.display-title {
  font-family: var(--font-display);
  text-transform: uppercase;
  letter-spacing: 0.025em;
  line-height: 0.98;
  margin: 0;
}

.section-block {
  padding-block: 72px;
}

@media (min-width: ${breakpoints.md}) {
  .section-block {
    padding-block: 108px;
  }
}

.section-head {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 36px;
}

.section-head__title {
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 4.5vw, 2.85rem);
  text-transform: uppercase;
  letter-spacing: 0.025em;
  line-height: 1;
  margin: 0;
}

.section-head__sub {
  color: var(--text-secondary);
  max-width: 80ch;
  margin: 0;
  font-size: 0.88rem;
}

@media (min-width: ${breakpoints.md}) {
  .section-head__sub {
    font-size: 0.95rem;
  }
}

/* Minimalist Surfaces & Labels */
.patch-card {
  position: relative;
  background-color: var(--bg-secondary);
  border: 1px solid #232323;
  border-radius: ${radii.xs};
}

.rivets::before,
.rivets::after {
  display: none;
}

.woven-tag {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  background-color: rgba(16, 16, 16, 0.86);
  border: 1px solid #2f2f2f;
  color: var(--text-secondary);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  border-radius: ${radii.xs};
}

.woven-tag--orange {
  background-color: var(--accent-orange);
  border-color: var(--accent-orange);
  color: ${colors.bgPrimary};
}

/* Rounded Interactive Buttons */
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: ${radii.pill};
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  border: 1px solid transparent;
  overflow: hidden;
  user-select: none;
  transition:
    transform 130ms cubic-bezier(0.22, 1, 0.36, 1),
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn:active {
  transform: translateY(1px) scale(0.98);
}

.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  transform: none;
}

.btn:disabled .btn__hover-icon {
  display: none;
}

.btn--primary {
  background-color: var(--accent-orange);
  color: ${colors.bgPrimary};
  border-color: var(--accent-orange);
  font-weight: 700;
}

.btn--primary:hover {
  background-color: var(--accent-orange-hover);
}

.btn--secondary {
  background-color: transparent;
  color: var(--text-primary);
  border-color: var(--border-color);
}

.btn--secondary:hover {
  border-color: var(--text-primary);
}

.btn--ghost {
  background-color: transparent;
  color: var(--text-secondary);
  border-color: #2a2a2a;
}

.btn--ghost:hover {
  color: var(--text-primary);
  border-color: var(--border-color);
}

.btn--sm {
  padding: 9px 16px;
  font-size: 0.84rem;
}

.btn__label {
  display: inline-flex;
  align-items: center;
}

.btn__hover-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 0;
  opacity: 0;
  margin-left: 0;
  overflow: hidden;
  transform: translateX(-6px);
  transition:
    width 180ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 160ms ease,
    margin-left 180ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

.btn:hover .btn__hover-icon,
.btn:focus-visible .btn__hover-icon {
  width: 15px;
  opacity: 1;
  margin-left: 2px;
  transform: translateX(0);
}

.btn__hover-icon--left {
  transform: translateX(6px);
  margin-left: 0;
  margin-right: 0;
}

.btn:hover .btn__hover-icon--left,
.btn:focus-visible .btn__hover-icon--left {
  margin-left: 0;
  margin-right: 2px;
  transform: translateX(0);
}

.btn-ripple {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.22);
  transform: scale(0);
  animation: zo-ripple 480ms ease-out forwards;
  pointer-events: none;
}

@keyframes zo-ripple {
  to {
    transform: scale(3.2);
    opacity: 0;
  }
}

/* Scroll Progress Bar */
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  height: 2px;
  background-color: var(--accent-orange);
  z-index: 120;
  transform-origin: left center;
  pointer-events: none;
}

/* Navbar */
.navbar {
  position: sticky;
  top: 0;
  z-index: 90;
  height: var(--nav-height);
  background-color: rgba(16, 16, 16, 0.94);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid ${colors.borderHairline};
  transform: translateZ(0);
  transition: background-color 200ms ease, border-color 200ms ease;
}

.navbar--scrolled {
  background-color: rgba(16, 16, 16, 0.98);
  border-bottom-color: #2f2f2f;
}

.navbar__inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.navbar__brand {
  display: flex;
  align-items: center;
}

.navbar__logo {
  height: 40px;
  width: auto;
  max-width: 150px;
  object-fit: contain;
  mix-blend-mode: lighten;
  filter: contrast(1.06) brightness(1.05);
  transform-origin: left center;
  transition: transform 200ms ease;
}

@media (min-width: ${breakpoints.xs}) {
  .navbar__logo {
    height: 48px;
    max-width: 210px;
  }
}

@media (min-width: ${breakpoints.md}) {
  .navbar__logo {
    height: 52px;
    max-width: 230px;
  }
}

.navbar--scrolled .navbar__logo {
  transform: scale(0.86);
}

.navbar__links {
  display: none;
  align-items: center;
  gap: 28px;
}

.navbar__link {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: color 150ms ease;
}

.navbar__link:hover {
  color: var(--text-primary);
}

.navbar__actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.navbar__wa-btn {
  display: none;
}

.navbar__menu-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: transparent;
  border: 1px solid #2b2b2b;
  border-radius: ${radii.pill};
  cursor: pointer;
}

.mobile-drawer {
  position: fixed;
  inset: var(--nav-height) 0 0 0;
  background-color: var(--bg-primary);
  z-index: 85;
  padding: 28px 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  border-top: 1px solid ${colors.borderHairline};
}

.mobile-drawer__link {
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  padding: 12px 0;
  border-bottom: 1px solid ${colors.borderHairline};
}

@media (min-width: ${breakpoints.nav}) {
  .navbar__links {
    display: flex;
  }
  .navbar__wa-btn {
    display: inline-flex;
  }
  .navbar__menu-btn {
    display: none;
  }
}

/* Hero — Full-Bleed Background Carousel + Foreground Copy */
.hero {
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid ${colors.borderHairline};
  min-height: clamp(480px, 78vh, 680px);
  display: flex;
  align-items: flex-end;
}

@media (min-width: ${breakpoints.lg}) {
  .hero {
    min-height: clamp(540px, 82vh, 720px);
    align-items: center;
  }
}

.hero__content {
  position: relative;
  z-index: 2;
  width: 100%;
  padding-block: 56px 48px;
}

@media (min-width: ${breakpoints.lg}) {
  .hero__content {
    padding-block: 80px;
  }
}

.hero__copy {
  position: relative;
  z-index: 2;
  max-width: 600px;
}

.hero__headline {
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 9vw, 5.5rem);
  text-transform: uppercase;
  line-height: 0.95;
  letter-spacing: 0.02em;
  margin: 0;
}

.hero__word {
  display: inline-block;
  white-space: nowrap;
  margin-right: 0.22em;
}

.hero__char {
  display: inline-block;
  opacity: 0;
  transform: translateY(18px);
  animation: hero-char-in 420ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes hero-char-in {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero__swoosh {
  display: block;
  width: min(320px, 80%);
  height: auto;
  margin-top: 10px;
  margin-bottom: 22px;
}

.hero__swoosh-path {
  stroke-dasharray: 420;
  stroke-dashoffset: 420;
  animation: draw-swoosh 900ms cubic-bezier(0.22, 1, 0.36, 1) 320ms forwards;
}

@keyframes draw-swoosh {
  to {
    stroke-dashoffset: 0;
  }
}

.hero__sub {
  color: var(--text-secondary);
  font-size: 0.92rem;
  max-width: 44ch;
  margin: 0 0 24px 0;
}

@media (min-width: ${breakpoints.md}) {
  .hero__sub {
    font-size: 1.02rem;
    margin-bottom: 28px;
  }
}

.hero__ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hero__media {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  background-color: var(--bg-primary);
  overflow: hidden;
}

.hero__scrim {
  position: absolute;
  inset: 0;
  z-index: 2;
  background: linear-gradient(
    to top,
    rgba(16, 16, 16, 0.94) 0%,
    rgba(16, 16, 16, 0.68) 52%,
    rgba(16, 16, 16, 0.35) 100%
  );
  pointer-events: none;
}

@media (min-width: ${breakpoints.lg}) {
  .hero__scrim {
    background: linear-gradient(
      90deg,
      rgba(16, 16, 16, 0.92) 0%,
      rgba(16, 16, 16, 0.72) 48%,
      rgba(16, 16, 16, 0.28) 100%
    );
  }
}

.hero__slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 850ms ease;
}

.hero__slide--active {
  opacity: 1;
}

.hero__slide-inner {
  width: 100%;
  height: 118%;
  transform: translate3d(0, calc(var(--scroll-y) * 0.12px), 0);
  will-change: transform;
  animation: hero-drift 16s ease-in-out infinite alternate;
}

.hero__slide-inner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: right center;
}

@keyframes hero-drift {
  from {
    transform: translate3d(0, calc(var(--scroll-y) * 0.12px), 0) scale(1);
  }
  to {
    transform: translate3d(0, calc(var(--scroll-y) * 0.12px), 0) scale(1.04);
  }
}

.hero__dots {
  position: absolute;
  bottom: 20px;
  right: 20px;
  z-index: 4;
  display: flex;
  gap: 8px;
}

@media (min-width: ${breakpoints.md}) {
  .hero__dots {
    right: 36px;
    bottom: 28px;
  }
}

.hero__dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.7);
  background: transparent;
  padding: 0;
  cursor: pointer;
  transition: background-color 150ms ease, border-color 150ms ease;
}

.hero__dot--active {
  background-color: var(--accent-orange);
  border-color: var(--accent-orange);
}

/* Ticker */
.ticker {
  background-color: var(--bg-secondary);
  color: var(--text-secondary);
  border-bottom: 1px solid ${colors.borderHairline};
  overflow: hidden;
  padding-block: 11px;
}

.ticker__track {
  display: flex;
  width: max-content;
  animation: ticker-scroll 30s linear infinite;
}

.ticker:hover .ticker__track {
  animation-play-state: paused;
}

.ticker__item {
  display: inline-flex;
  align-items: center;
  gap: 20px;
  padding-inline: 20px;
  font-family: var(--font-display);
  font-size: 1rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
}

.ticker__dot {
  width: 5px;
  height: 5px;
  background-color: var(--accent-orange);
  border-radius: 50%;
}

@keyframes ticker-scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}
`;
}
