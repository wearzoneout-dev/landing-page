import { useEffect, useState } from "react";
import { siteConfig } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { RippleButton } from "./RippleButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => (prev ? y > 16 : y > 48));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#catalog", label: "Catalog" },
    { href: "#how-it-works", label: "How it works" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <>
      <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
        <div className="container navbar__inner">
          <a href="#top" className="navbar__brand" aria-label="Zone Out home">
            <img
              src="/images/logo.png"
              alt="Zone Out: Wear what you want!"
              className="navbar__logo"
            />
          </a>

          <nav className="navbar__links" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="navbar__link">
                {link.label}
              </a>
            ))}
          </nav>

          {/* <div className="navbar__actions">
            <RippleButton
              href={buildWhatsAppUrl(
                "Hi Zone Out, I want to enquire about your t-shirts.",
              )}
              variant="primary"
              size="sm"
              className="navbar__wa-btn"
              external
            >
              WhatsApp
            </RippleButton>
            <button
              type="button"
              className="navbar__menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div> */}
        </div>
      </header>

      {menuOpen && (
        <div
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-drawer__link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <RippleButton
            href={buildWhatsAppUrl(
              `Hi ${siteConfig.brandName}, I want to order t-shirts.`,
            )}
            variant="primary"
            external
          >
            Order on WhatsApp
          </RippleButton>
        </div>
      )}
    </>
  );
}
