import { testimonials } from '../data/catalogMeta';

export function Testimonials() {
  return (
    <section className="section-block">
      <div className="container">
        <div className="section-head">
          <h2 className="section-head__title">Word on the street</h2>
          <p className="section-head__sub">
            Sample feedback from retail buyers and bulk crews. (Replace with
            your real customer reviews.)
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <blockquote key={t.id} className="patch-card testimonial-card" style={{ margin: 0 }}>
              <p className="testimonial-card__quote">&ldquo;{t.quote}&rdquo;</p>
              <footer className="testimonial-card__meta">
                <span className="testimonial-card__author">{t.author}</span>
                <div>{t.role}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
