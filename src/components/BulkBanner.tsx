import { buildWhatsAppUrl } from '../utils/whatsapp';
import { RippleButton } from './RippleButton';

export function BulkBanner() {
  return (
    <section className="section-block" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="patch-card bulk-banner">
          <div>
            <h2 className="bulk-banner__title">
              Ordering in bulk? Let&apos;s talk wholesale.
            </h2>
            <p className="bulk-banner__sub">
              Stocking a retail rack, outfitting a fest crew, or launching merch?
              Get tiered cotton tee pricing and custom printing quotes for bulk
              orders.
            </p>
          </div>
          <RippleButton
            href={buildWhatsAppUrl(
              'Hi Zone Out, I am looking for a wholesale bulk t-shirt order.'
            )}
            variant="primary"
            external
          >
            Get bulk quote on WhatsApp
          </RippleButton>
        </div>
      </div>
    </section>
  );
}
