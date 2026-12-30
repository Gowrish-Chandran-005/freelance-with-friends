import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SeoHead } from '../components/SeoHead';
import { ContactForm } from '../components/ContactForm';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  return (
    <>
      <SeoHead
        title="Contact"
        description="Get in touch with our team to discuss your website, UI/UX design, branding, video, or AI & digital solutions project."
      />

      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Let&apos;s Talk About Your Next Project.</h1>
          <p className="page-lead">
            Have an idea, a business requirement or a project you&apos;d like to discuss? Get in
            touch with us and tell us what you have in mind.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-form-card">
            <h2 className="contact-card-heading">Project Enquiry Form</h2>
            <p className="contact-card-note">{siteConfig.contact.responseNote}</p>
            <ContactForm initialService={initialService} />
          </div>

          <aside className="contact-sidebar">
            <div className="sidebar-card">
              <h3>Direct Contact (Placeholders)</h3>
              <ul className="contact-info-list">
                <li>
                  <div className="tint-icon-box tint-blue sm">
                    <Mail size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="info-label">Business Email</span>
                    <span className="info-value">{siteConfig.contact.email}</span>
                  </div>
                </li>
                <li>
                  <div className="tint-icon-box tint-purple sm">
                    <Phone size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="info-label">Phone Number</span>
                    <span className="info-value">{siteConfig.contact.phone}</span>
                  </div>
                </li>
                <li>
                  <div className="tint-icon-box tint-pink sm">
                    <MapPin size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="info-label">Location</span>
                    <span className="info-value">{siteConfig.locationLabel}</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="sidebar-card">
              <h3>Social Channels (Placeholders)</h3>
              <ul className="social-card-list">
                {siteConfig.socialLinks.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="social-card-link"
                    >
                      <div>
                        <strong>{social.label}</strong>
                        <span>{social.handle}</span>
                      </div>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sidebar-card config-note-card">
              <h3>Backend Integration Note</h3>
              <p>
                This form validates all inputs, blocks duplicate submits, and includes honeypot spam
                protection. It will never display a fake success message. Connect a real endpoint by
                setting <code>VITE_CONTACT_ENDPOINT</code> in your environment.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
