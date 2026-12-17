# ADR-002: Typed TypeScript Design System and Modular Stylesheet Injection

## Status
Accepted

## Date
2026-12-17

## Context
The project started with static `tokens.css` and `global.css` files, which grew to over 2,200 lines as responsive rules, modals, and scroll animations were added. We needed:
- Strict TypeScript type safety on brand palette tokens (`#101010`, `#1C1C1C`, `#FF6A00`, `#FFFFFF`, `#A3A3A3`, `#333333`), breakpoints, and radii.
- Smaller, maintainable style modules without introducing a heavy CSS-in-JS runtime dependency.

## Decision
Replace static `.css` imports with `src/styles/theme.ts` (typed `ZoneOutTheme` tokens) and three focused section builders under `src/styles/sections/` (`base.ts`, `catalog.ts`, `overlays.ts`), composed by `buildStylesheet()` in `src/styles/stylesheet.ts` and injected synchronously via `injectThemeStyles()` in `src/main.tsx` before React mounts.

## Alternatives Considered

### Tailwind CSS or Styled-Components / Emotion
- **Pros:** Utility classes or scoped component styles out of the box.
- **Cons:** Adds extra build/runtime dependencies and rewrites existing class hooks across 20+ components.
- **Rejected:** Unnecessary dependency footprint for a single-brand catalog.

### Single Monolithic `global.css`
- **Pros:** Familiar static CSS workflow.
- **Cons:** No compile-time token checking and harder to navigate past 1,000+ lines.
- **Rejected:** Modular TypeScript builders keep each file focused while preserving CSS custom properties (`:root`).

## Consequences
- `injectThemeStyles()` must run before `createRoot(...).render(...)` in `src/main.tsx` to avoid a flash of unstyled content.
- Known CSS Grid gotcha documented: `.product-card` and `.product-card > div` require `min-width: 0` so single-line `white-space: nowrap` truncation does not expand CSS Grid tracks.
- Editing the brand palette requires updating `src/styles/theme.ts`.
