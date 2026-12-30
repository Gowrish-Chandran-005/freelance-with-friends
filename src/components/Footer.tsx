import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { services } from '../data/services';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand-link footer-brand-link">
            <span className="brand-mark brand-mark-light" aria-hidden="true">
              {siteConfig.shortMark}
            </span>
            <span className="brand-text">
              <span className="brand-name brand-name-light">{siteConfig.agencyName}</span>
              <span className="brand-tag brand-tag-light">{siteConfig.tagline}</span>
            </span>
          </Link>
          <p className="footer-desc">{siteConfig.hero.agencyIntro}</p>
          <p className="footer-disclaimer">{siteConfig.footerNote}</p>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Navigation</h3>
          <ul className="footer-list">
            {siteConfig.navigation.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="footer-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Services</h3>
          <ul className="footer-list">
            {services.map((service) => (
              <li key={service.id}>
                <Link to={`/services#${service.id}`} className="footer-link">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Contact (Placeholder)</h3>
          <ul className="footer-contact-list">
            <li>
              <Mail size={16} aria-hidden="true" />
              <span>{siteConfig.contact.email}</span>
            </li>
            <li>
              <Phone size={16} aria-hidden="true" />
              <span>{siteConfig.contact.phone}</span>
            </li>
            <li>
              <MapPin size={16} aria-hidden="true" />
              <span>{siteConfig.locationLabel}</span>
            </li>
          </ul>
          <div className="footer-socials">
            {siteConfig.socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
                aria-label={`${social.label} (placeholder link)`}
              >
                <span>{social.label}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            &copy; {year} {siteConfig.agencyName} ({siteConfig.agencyNameNote}). Built as an
            editable Version 1 foundation.
          </p>
          <p>No fabricated clients, reviews, or achievements.</p>
        </div>
      </div>
    </footer>
  );
}
