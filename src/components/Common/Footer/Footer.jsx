/**
 * FILE: Footer.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/components/Common/Footer/Footer.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Site footer and footer navigation.
 * EXPORTS/DECLARATIONS: FooterLinkColumn, Footer
 * IMPORTS: react-router-dom, lucide-react, ../../../assets/Common/Logo/logo.png, ./Footer.css
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import logo from "../../../assets/Common/Logo/logo.png";
import "./Footer.css";

const COMPANY_WEBSITE = "https://projenius.in/";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "FAQs", path: "/faq" },
  { label: "Contact", path: "/contact" },
  { label: "My Account", path: "/login" },
];

const shopLinks = [
  { label: "All Products", path: "/shop" },
  { label: "Keychains", path: "/shop?category=Keychains" },
  { label: "Home Decor", path: "/shop?category=Home%20Decor" },
  { label: "Toys & Creative Kits", path: "/kids-creative-kits" },
  { label: "Gifts", path: "/personalized-gifts" },
];

const serviceLinks = [
  { label: "Custom 3D Printing", path: "/custom-printing" },
  { label: "Personalized Gifts", path: "/personalized-gifts" },
  { label: "Photo-to-3D Figurines", path: "/photo-to-3d" },
  { label: "Bulk & Event Orders", path: "/bulk-orders" },
  { label: "3D Design & Prototyping", path: "/design-services" },
];

const socialLinks = [
  {
    label: "Instagram",
    shortLabel: "IG",
    href: "https://www.instagram.com/",
  },
  {
    label: "YouTube",
    shortLabel: "YT",
    href: "https://www.youtube.com/",
  },
  {
    label: "LinkedIn",
    shortLabel: "in",
    href: "https://www.linkedin.com/",
  },
  {
    label: "WhatsApp",
    shortLabel: "WA",
    href: "https://wa.me/",
  },
];

function FooterLinkColumn({ title, links }) {
  return (
    <nav className="pj-footer__column" aria-label={title}>
      <h3 className="pj-footer__heading">{title}</h3>

      <ul className="pj-footer__link-list">
        {links.map(({ label, path }) => (
          <li key={`${label}-${path}`}>
            <Link to={path}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pj-footer">
      <div className="pj-footer__container">
        {/* MAIN FOOTER */}
        <div className="pj-footer__main">
          {/* BRAND */}
          <div className="pj-footer__brand-column">
            <Link
              to="/"
              className="pj-footer__brand"
              aria-label="ProJenius 3D Printing Home"
            >
              <img
                src={logo}
                alt="ProJenius Logo"
                className="pj-footer__logo-image"
                loading="lazy"
              />

              <span className="pj-footer__brand-name">
                ProJenius <strong>3D</strong>
              </span>
            </Link>

            <p className="pj-footer__description">
              Gifts, figurines, toys and custom prints — made just for you in
              our Madurai studio, layer by layer.
            </p>

            <Link to="/contact" className="pj-footer__contact-link">
              Have a project in mind?
              <span>Let's talk ↗</span>
            </Link>

            <nav className="pj-footer__socials" aria-label="Social media links">
              {socialLinks.map(({ label, shortLabel, href }) => (
                <a
                  key={label}
                  href={href}
                  className="pj-footer__social"
                  aria-label={label}
                  title={label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span aria-hidden="true">{shortLabel}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* QUICK LINKS */}
          <FooterLinkColumn title="Quick links" links={quickLinks} />

          {/* SHOP */}
          <FooterLinkColumn title="Shop" links={shopLinks} />

          {/* SERVICES */}
          <FooterLinkColumn title="Services" links={serviceLinks} />
        </div>

        {/* FOOTER BOTTOM */}
        <div className="pj-footer__bottom">
          <p className="pj-footer__copyright">
            © {currentYear} ProJenius 3D Printing. All rights reserved.
          </p>

          <nav className="pj-footer__legal" aria-label="Legal links">
            <Link to="/shipping">Shipping</Link>
            <Link to="/returns">Returns &amp; Refunds</Link>
            <Link to="/privacy">Privacy</Link>
          </nav>

          {/* COMPANY WEBSITE BUTTON */}
          <a
            href={COMPANY_WEBSITE}
            className="pj-footer__company-button"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit the ProJenius company website"
          >
            <span>Visit ProJenius Website</span>
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
