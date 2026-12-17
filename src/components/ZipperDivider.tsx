import { useEffect, useRef } from 'react';

/**
 * Full-bleed scroll-linked delivery truck divider.
 * Uses a GPU-composited requestAnimationFrame lerp loop (no React re-renders
 * on scroll) so the truck and orange trail glide at 60/120fps.
 */
export function ZipperDivider() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const roadRef = useRef<HTMLDivElement>(null);
  const truckRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const applyPosition = (ratio: number) => {
      const road = roadRef.current;
      const truck = truckRef.current;
      const trail = trailRef.current;
      if (!road || !truck || !trail) return;

      const roadW = road.clientWidth || window.innerWidth;
      const truckW = truck.clientWidth || 160;
      const minX = truckW * 0.55;
      const maxX = Math.max(minX, roadW - truckW * 0.55);
      const x = minX + (maxX - minX) * ratio;

      truck.style.transform = `translate3d(${x.toFixed(2)}px, -50%, 0) translateX(-50%)`;
      trail.style.transform = `translateY(-50%) scaleX(${Math.max(0.01, x / roadW).toFixed(4)})`;
    };

    if (prefersReduced) {
      applyPosition(0.5);
      return;
    }

    let current = 0.12;
    let target = 0.12;
    let rafId = 0;

    const computeTarget = () => {
      const el = sectionRef.current;
      if (!el) return 0.12;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh - rect.top) / (vh + rect.height);
      return Math.max(0, Math.min(1, raw));
    };

    const tick = () => {
      target = computeTarget();
      const diff = target - current;
      current += diff * 0.14;

      if (Math.abs(diff) < 0.0005) {
        current = target;
        applyPosition(current);
        rafId = 0;
        return;
      }

      applyPosition(current);
      rafId = window.requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    current = computeTarget();
    applyPosition(current);

    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick, { passive: true });
    return () => {
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="truck-divider" ref={sectionRef} aria-hidden="true">
      <div className="truck-road" ref={roadRef}>
        <div className="truck-shoulder truck-shoulder--top" />
        <div className="truck-shoulder truck-shoulder--bottom" />
        <div className="truck-lane-line" />
        <div className="truck-progress-trail" ref={trailRef} />
        <div className="container truck-endpoints">
          <span>Studio</span>
          <span>Your Door</span>
        </div>
        <div className="truck-vehicle" ref={truckRef}>
          <div className="truck-headlights" />
          <img
            src="/images/delivery-truck.png"
            alt=""
            loading="eager"
            className="truck-vehicle__img"
          />
        </div>
      </div>
    </div>
  );
}
