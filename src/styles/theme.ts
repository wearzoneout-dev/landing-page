/**
 * Zone Out — Typed Design Tokens (Dark Minimalist Theme)
 * ------------------------------------------------------
 * Single TypeScript source of truth for palette, typography, radii, and layout.
 */

export const theme = {
  colors: {
    bgPrimary: '#101010',
    bgSecondary: '#1C1C1C',
    bgElevated: '#141414',
    bgSurfaceHover: '#161616',
    accentOrange: '#FF6A00',
    accentOrangeHover: '#ff7e24',
    accentOrangeGlow: 'rgba(255, 106, 0, 0.24)',
    textPrimary: '#FFFFFF',
    textSecondary: '#A3A3A3',
    borderColor: '#333333',
    borderHairline: '#222222',
    borderSubtle: '#262626',
  },
  fonts: {
    display: "'Anton', 'Arial Narrow', Impact, sans-serif",
    body: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
  },
  radii: {
    none: '0px',
    xs: '2px',
    sm: '4px',
    card: '12px',
    pill: '999px',
  },
  layout: {
    containerMax: '1320px',
    navHeight: '74px',
    navHeightScrolled: '60px',
  },
  breakpoints: {
    xs: '420px',
    sm: '640px',
    md: '768px',
    nav: '860px',
    lg: '900px',
    xl: '1024px',
    grid4: '1080px',
  },
} as const;

export type ZoneOutTheme = typeof theme;
