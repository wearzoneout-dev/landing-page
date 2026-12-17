import { orderSteps } from '../data/catalogMeta';

export function HowItWorks() {
  return (
    <section className="section-block" id="how-it-works">
      <div className="container">
        <div className="section-head">
          <h2 className="section-head__title">How ordering works</h2>
          <p className="section-head__sub">
            No checkout forms or account signups. Everything happens directly on
            WhatsApp so you get real sizing help and a preview before printing.
          </p>
        </div>

        <div className="steps-grid">
          {orderSteps.map((item) => (
            <article key={item.step} className="patch-card step-card">
              <div className="step-card__num">{item.step}</div>
              <h3 className="step-card__title">{item.title}</h3>
              <p className="step-card__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
