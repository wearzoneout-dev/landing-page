import { useEffect, useState } from 'react';
import { offerSlides } from '../data/catalogMeta';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { RippleButton } from './RippleButton';

export function OffersCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % offerSlides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = offerSlides[index];
  const prev = () =>
    setIndex((i) => (i - 1 + offerSlides.length) % offerSlides.length);
  const next = () => setIndex((i) => (i + 1) % offerSlides.length);

  return (
    <section
      className="section-block offers-section"
      aria-roledescription="carousel"
      aria-label="Discounts and current offers"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container">
        <div className="patch-card offers-carousel">
          <div className="offers-carousel__top">
            <span className="woven-tag woven-tag--orange">{current.tag}</span>
          </div>

          <div className="offers-carousel__body">
            <div className="offers-carousel__copy">
              <h2 className="display-title offers-carousel__title">
                {current.title}
              </h2>
              <p className="offers-carousel__sub">{current.subtitle}</p>
            </div>

            <div className="offers-carousel__cta">
              <RippleButton
                href={
                  current.whatsappMessage
                    ? buildWhatsAppUrl(current.whatsappMessage)
                    : current.href || '#catalog'
                }
                variant="primary"
                external={Boolean(current.whatsappMessage)}
              >
                {current.ctaLabel}
              </RippleButton>
            </div>
          </div>

          <div className="offers-carousel__footer">
            <div className="offers-dots" role="tablist" aria-label="Offer slides">
              {offerSlides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show offer ${i + 1}: ${slide.title}`}
                  className={`offers-dot ${i === index ? 'offers-dot--active' : ''}`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>

            <div className="offers-nav">
              <button
                type="button"
                className="offers-nav-btn"
                onClick={prev}
                aria-label="Previous offer"
              >
                ‹
              </button>
              <button
                type="button"
                className="offers-nav-btn"
                onClick={next}
                aria-label="Next offer"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
