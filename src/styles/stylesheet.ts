import { theme, ZoneOutTheme } from './theme';
import { build as buildBase } from './sections/base';
import { build as buildCatalog } from './sections/catalog';
import { build as buildOverlays } from './sections/overlays';

/**
 * Composes the typed ZoneOutTheme tokens from modular section stylesheets
 * and injects a single <style> element into <head>.
 */
export function buildStylesheet(t: ZoneOutTheme = theme): string {
  return [buildBase(t), buildCatalog(t), buildOverlays(t)].join('\n');
}

export function injectThemeStyles(): void {
  const id = 'zoneout-theme-styles';
  let styleEl = document.getElementById(id) as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = id;
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = buildStylesheet(theme);
}
