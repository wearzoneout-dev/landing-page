import { siteConfig } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__brand">
              <img
                src="/images/logo.png"
                alt="Zone Out: Wear what you want!"
                className="footer__logo"
              />
            </div>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.9rem",
                maxWidth: "38ch",
                margin: 0,
              }}
            >
              Cotton streetwear tees, custom printing for your own artwork, and
              wholesale bulk runs.
            </p>
          </div>

          <div>
            <h3 className="footer__heading">Navigate</h3>
            <ul className="footer__list">
              <li>
                <a href="#services">Services</a>
              </li>
              {siteConfig.features.showShopByFit && (
                <li>
                  <a href="#fits">Shop by fit</a>
                </li>
              )}
              <li>
                <a href="#catalog">Catalog</a>
              </li>
              <li>
                <a href="#how-it-works">How ordering works</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Contact (Placeholders)</h3>
            <ul className="footer__list">
              <li>
                <a
                  href={buildWhatsAppUrl(
                    "Hi Zone Out, I have a question about an order.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp: {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram: {siteConfig.contact.instagramHandle}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`}>
                  Email: {siteConfig.contact.email}
                </a>
              </li>
              <li>City: {siteConfig.contact.city}</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            &copy; {new Date().getFullYear()} {siteConfig.brandName}. All rights
            reserved.
          </span>
          <span>100% Cotton Streetwear &amp; Custom Printing</span>
        </div>
      </div>
    </footer>
  );
}
