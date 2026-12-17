import { services } from '../data/catalogMeta';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { RippleButton } from './RippleButton';

export function Services() {
  return (
    <section className="section-block" id="services">
      <div className="container">
        <div className="section-head">
          <h2 className="section-head__title">What we do</h2>
          <p className="section-head__sub">
            Three ways to work with Zone Out: pick one tee off the rack, print
            your own art, or order for your crew.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const isInternal =
              service.id === 'originals' || service.id === 'custom';
            const href =
              service.id === 'originals'
                ? '#catalog'
                : service.id === 'custom'
                  ? '#custom-builder'
                  : buildWhatsAppUrl(service.whatsappMessage);

            return (
              <article key={service.id} className="patch-card service-card">
                <div>
                  <span className="woven-tag">{service.tag}</span>
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__desc">{service.description}</p>
                </div>
                <div>
                  <RippleButton
                    href={href}
                    external={!isInternal}
                    variant={service.id === 'originals' ? 'secondary' : 'primary'}
                    size="sm"
                  >
                    {service.ctaLabel}
                  </RippleButton>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
