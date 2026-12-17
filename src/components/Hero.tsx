import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { RippleButton } from './RippleButton';
import { SmartImage } from './SmartImage';

const HEADLINE_WORDS = ['Wear', 'what', 'you', 'want!'];

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const wasOutRef = useRef(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % siteConfig.heroImages.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  // Replay header text & brush swoosh animation whenever scrolling back to Hero
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          wasOutRef.current = true;
        } else if (wasOutRef.current) {
          wasOutRef.current = false;
          setAnimKey((k) => k + 1);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let charCounter = 0;

  return (
    <section
      ref={sectionRef}
      className="hero hero--fullbleed"
      id="top"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-bleed background carousel up front in first scroll */}
      <div className="hero__media" aria-hidden="true">
        {siteConfig.heroImages.map((img, idx) => (
          <div
            key={img.src}
            className={`hero__slide ${idx === activeSlide ? 'hero__slide--active' : ''}`}
          >
            <div className="hero__slide-inner">
              <SmartImage
                src={img.src}
                alt={img.alt}
                slotLabel={img.label}
                eager={idx === 0}
              />
            </div>
          </div>
        ))}
        <div className="hero__scrim" />
      </div>

      <div className="container hero__content">
        <div className="hero__copy">
          <div key={animKey}>
            <h1 className="hero__headline" aria-label={siteConfig.tagline}>
              {HEADLINE_WORDS.map((word, wIdx) => (
                <span key={wIdx} className="hero__word">
                  {word.split('').map((ch, cIdx) => {
                    const delay = charCounter++ * 28;
                    const isBang = ch === '!';
                    return (
                      <span
                        key={cIdx}
                        className="hero__char"
                        style={{
                          animationDelay: `${delay}ms`,
                          color: isBang ? 'var(--accent-orange)' : undefined,
                        }}
                      >
                        {ch}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h1>

            {/* Orange brush swoosh echoing the Zone Out logo */}
            <svg
              className="hero__swoosh"
              viewBox="0 0 360 28"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="hero__swoosh-path"
                d="M6 15C96 25 224 23 352 8"
                stroke="#FF6A00"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="hero__sub">
            Bold 100% cotton streetwear made for daily wear, custom printing for
            your own artwork, and wholesale bulk orders.
          </p>

          <div className="hero__ctas">
            <RippleButton
              href={buildWhatsAppUrl(
                'Hi Zone Out, I want to order a t-shirt!'
              )}
              variant="primary"
              external
            >
              Order on WhatsApp
            </RippleButton>
            <RippleButton href="#catalog" variant="secondary">
              Browse catalog
            </RippleButton>
          </div>
        </div>

        <div className="hero__dots" role="tablist" aria-label="Hero showcase slides">
          {siteConfig.heroImages.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={idx === activeSlide}
              aria-label={`Show ${img.label}`}
              className={`hero__dot ${idx === activeSlide ? 'hero__dot--active' : ''}`}
              onClick={() => setActiveSlide(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
