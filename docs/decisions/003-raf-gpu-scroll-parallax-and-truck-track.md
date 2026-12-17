# ADR-003: GPU-Composited Scroll Parallax and Cached DOM Targets

## Status
Accepted

## Date
2026-12-17

## Context
Two scroll-driven features run continuously as the user scrolls:
1. `ZipperDivider.tsx`: Moves the Zone Out delivery truck and progress trail edge-to-edge across the viewport.
2. `useScrollParallax.ts`: Drives `--parallax-p`, `--reveal`, and `--sweep-y` CSS variables across major sections and product cards.

Running `setState` or `document.querySelectorAll()` on every scroll event caused visible stutter and unnecessary React re-renders.

## Decision
- In `ZipperDivider.tsx`, use DOM refs (`truckRef`, `trailRef`) with a `requestAnimationFrame` lerp loop updating GPU-composited `translate3d` and `scaleX` directly (zero React re-renders on scroll).
- In `useScrollParallax.ts`, cache the matched `HTMLElement[]` array and refresh it only on `resize` or `<main>` `MutationObserver` changes (for example, when catalog filters change the visible product cards).
- Respect `prefers-reduced-motion: reduce` in both modules by disabling scroll transforms and locking `--reveal: 1`.

## Alternatives Considered

### React `useState` + `left` / `width` CSS Transitions on Scroll
- **Pros:** Idiomatic React data flow.
- **Cons:** Triggers full component re-renders and layout recalculations on every scroll frame.
- **Rejected:** Noticeably jerky on scroll.

### External Animation Library (GSAP / Framer Motion)
- **Pros:** Rich timeline APIs.
- **Cons:** Adds bundle weight for effects achievable in ~100 lines of native `requestAnimationFrame` + CSS custom properties.
- **Rejected:** Keeps the production bundle lean (~90 kB gzipped total).

## Consequences
- Smooth 60/120fps motion without layout thrashing.
- Hover lift on `.product-card` uses the independent CSS `translate` property so it never conflicts with scroll-parallax `transform`.
