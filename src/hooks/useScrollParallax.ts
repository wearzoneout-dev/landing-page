import { useEffect } from 'react';

/**
 * Scroll-linked parallax + fade/sweep driver for every major component.
 * Caches target elements and refreshes only on DOM mutations or resize,
 * avoiding querySelectorAll on every scroll frame.
 */
export function useScrollParallax(): void {
  useEffect(() => {
    const root = document.documentElement;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const selector = [
      'main > section',
      'main > .ticker',
      '.service-card',
      '.custom-builder',
      '.offers-carousel',
      '.filter-strip',
      '.product-card',
      '.step-card',
      '.bulk-banner',
      '.testimonial-card',
      'footer.footer',
    ].join(', ');

    let targets: HTMLElement[] = Array.from(
      document.querySelectorAll<HTMLElement>(selector)
    );

    if (prefersReduced) {
      root.style.setProperty('--scroll-y', '0');
      targets.forEach((el) => {
        el.style.setProperty('--reveal', '1');
        el.style.setProperty('--sweep-y', '0');
        el.style.setProperty('--parallax-p', '0');
      });
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const sy = window.scrollY;
      root.style.setProperty('--scroll-y', `${sy.toFixed(1)}`);
      const vh = window.innerHeight || 800;

      for (let i = 0; i < targets.length; i++) {
        const el = targets[i];
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const p = Math.max(-1, Math.min(1, (vh * 0.5 - center) / vh));
        el.style.setProperty('--parallax-p', p.toFixed(4));

        if (el.id === 'top') {
          const heroOut = Math.max(0, Math.min(1, 1 - sy / (vh * 0.95)));
          el.style.setProperty('--reveal', Math.max(0.25, heroOut).toFixed(4));
          el.style.setProperty('--sweep-y', '0');
          continue;
        }

        const enter = Math.max(
          0,
          Math.min(1, (vh * 0.98 - rect.top) / (vh * 0.28))
        );
        const exit = Math.max(
          0,
          Math.min(1, (rect.bottom + vh * 0.06) / (vh * 0.28))
        );
        const reveal = Math.min(enter, exit);

        let sweepY = 0;
        if (enter < 1) sweepY = 1 - enter;
        else if (exit < 1) sweepY = -(1 - exit);

        el.style.setProperty('--reveal', reveal.toFixed(4));
        el.style.setProperty('--sweep-y', sweepY.toFixed(4));
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const refreshTargets = () => {
      targets = Array.from(document.querySelectorAll<HTMLElement>(selector));
      schedule();
    };

    const mainEl = document.querySelector('main');
    const observer = mainEl
      ? new MutationObserver(refreshTargets)
      : null;
    observer?.observe(mainEl!, { childList: true, subtree: true });

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', refreshTargets, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', refreshTargets);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}
