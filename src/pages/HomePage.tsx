import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { teamMembers } from '../data/team';
import { faqs } from '../data/faqs';
import { whyWorkWithUs, workingProcess } from '../data/about';
import { SeoHead } from '../components/SeoHead';
import { BenefitIcon, ServiceIcon } from '../components/ServiceIcon';
import { ProjectCard } from '../components/ProjectCard';
import { TeamCard } from '../components/TeamCard';
import { TestimonialSection } from '../components/TestimonialSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaBanner } from '../components/CtaBanner';

export function HomePage() {
  return (
    <>
      <SeoHead
        title="Home"
        description={siteConfig.hero.supportingCopy}
      />

      {/* Section 1: Hero Introduction — inspired by Image 1 editorial structure + Image 2 colors */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-top-grid">
            <div className="hero-headline-col">
              <h1 className="hero-display-title">
                <span className="hero-line-mask">
                  <span className="hero-line-inner" style={{ animationDelay: '60ms' }}>
                    {siteConfig.hero.headlineLine1}
                  </span>
                </span>
                <span className="hero-line-mask">
                  <span className="hero-line-inner" style={{ animationDelay: '150ms' }}>
                    {siteConfig.hero.headlineLine2}
                  </span>
                </span>
                <span className="hero-line-mask">
                  <span className="hero-line-inner" style={{ animationDelay: '240ms' }}>
                    {siteConfig.hero.headlineLine3}
                  </span>
                </span>
                <span className="hero-line-mask">
                  <span
                    className="hero-line-inner hero-muted-line"
                    style={{ animationDelay: '330ms' }}
                  >
                    {siteConfig.hero.headlineLine4}
                  </span>
                </span>
              </h1>
            </div>

            <div className="hero-side-col">
              <div className="hero-preview-card" aria-hidden="true">
                <div className="hero-preview-window">
                  <div className="hero-preview-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="hero-preview-grid">
                    <div className="hero-preview-tile t1" />
                    <div className="hero-preview-tile t2" />
                    <div className="hero-preview-tile t3" />
                    <div className="hero-preview-tile t4" />
                  </div>
                </div>
                <span className="hero-preview-chip">
                  <Sparkles size={13} />
                  <span>Independent Team of 4</span>
                </span>
              </div>

              <p className="hero-supporting-copy">{siteConfig.hero.supportingCopy}</p>
              <p className="hero-agency-note">{siteConfig.hero.agencyIntro}</p>

              <div className="hero-cta-row">
                <Link to={siteConfig.hero.secondaryCta.path} className="btn btn-magenta">
                  <span>{siteConfig.hero.secondaryCta.label}</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                <Link to={siteConfig.hero.primaryCta.path} className="btn btn-outline-indigo">
                  <span>{siteConfig.hero.primaryCta.label}</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="hero-meta-bar">
            <span>{siteConfig.availabilityLabel}</span>
            <span>{siteConfig.contact.email}</span>
            <span>{siteConfig.locationLabel}</span>
          </div>

          {/* 4-column visual strip echoing Image 1's vertical bands for our 4-person team */}
          <div className="hero-team-strip" aria-label="Our four-member team overview">
            {teamMembers.map((member) => (
              <Link
                key={member.id}
                to="/team"
                className="hero-strip-col"
                style={{ background: member.accentBg }}
              >
                <span className="hero-strip-slot">{member.slotLabel}</span>
                <span className="hero-strip-monogram" aria-hidden="true">
                  {member.initials}
                </span>
                <div className="hero-strip-info">
                  <strong>{member.fullName}</strong>
                  <span>{member.role}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="hero-scroll-row">
            <span className="hero-honesty-note">
              Version 1 Foundation · All showcase work is clearly marked as concept projects
            </span>
            <a href="#about-intro" className="hero-scroll-link">
              <span>Scroll Down</span>
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Factual snapshot bar echoing Image 1's bottom metric row (zero fabricated stats) */}
      <section className="snapshot-strip" aria-label="Agency snapshot">
        <div className="container snapshot-grid">
          <div className="snapshot-item">
            <span className="snapshot-value">04</span>
            <span className="snapshot-label">Collaborating Team Members</span>
          </div>
          <div className="snapshot-item">
            <span className="snapshot-value">0{services.length}</span>
            <span className="snapshot-label">Core Digital Service Areas</span>
          </div>
          <div className="snapshot-item">
            <span className="snapshot-value">0{projects.length}</span>
            <span className="snapshot-label">Concept Case Studies</span>
          </div>
        </div>
      </section>

      {/* Section 2: Agency Introduction — echoing Image 2's "Who We Are" 2x2 split */}
      <section id="about-intro" className="section">
        <div className="container about-split-grid">
          <div className="about-split-copy">
            <h2 className="section-title">{siteConfig.homeIntro.heading}</h2>
            {siteConfig.homeIntro.paragraphs.map((text, index) => (
              <p key={index} className="body-text">
                {text}
              </p>
            ))}
            <div className="section-action">
              <Link to={siteConfig.homeIntro.ctaPath} className="btn btn-indigo">
                <span>{siteConfig.homeIntro.ctaLabel}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="about-mini-grid">
            {whyWorkWithUs.slice(0, 4).map((item, idx) => (
              <div
                key={item.title}
                className={`mini-feature-card ${idx % 2 === 1 ? 'mini-card-offset' : ''}`}
              >
                <div className={`tint-icon-box tint-${item.tint}`}>
                  <BenefitIcon icon={item.icon} size={20} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Services Overview — echoing Image 2's soft blue surface */}
      <section className="section section-blue">
        <div className="container">
          <div className="section-header centered">
            <h2 className="section-title">What We Can Do for Your Business</h2>
            <p className="section-subtitle">
              Five tentative service areas structured to grow with your business needs. Every
              offering can be scoped individually or combined.
            </p>
          </div>

          <div className="services-overview-grid">
            {services.map((service) => (
              <article key={service.id} className="service-card">
                <div className="service-card-top">
                  <div className={`tint-icon-box tint-${service.tint}`}>
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <span className="service-number">{service.number}</span>
                </div>

                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-summary">{service.summary}</p>

                <ul className="service-deliverables">
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="service-card-actions">
                  <Link to={`/services#${service.id}`} className="inline-link">
                    <span>Explore Details</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="btn-link-subtle"
                  >
                    Enquire
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Selected Projects */}
      <section className="section">
        <div className="container">
          <div className="section-header row-between">
            <div>
              <h2 className="section-title">Our Work Speaks for Itself</h2>
              <p className="section-subtitle">
                Explore six concept and demonstration projects showing how we think through
                structure, design, and execution.
              </p>
            </div>
            <Link to="/work" className="btn btn-outline-indigo">
              <span>View All Projects</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Why Work With Us? */}
      <section className="section section-lavender">
        <div className="container">
          <div className="section-header centered">
            <h2 className="section-title">What Makes Working With Us Different?</h2>
            <p className="section-subtitle">
              Honest collaboration, direct communication, and clear deliverables without
              unrealistic promises.
            </p>
          </div>

          <div className="benefits-grid">
            {whyWorkWithUs.map((item) => (
              <article key={item.title} className="benefit-card">
                <div className={`tint-icon-box tint-${item.tint}`}>
                  <BenefitIcon icon={item.icon} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Our Working Process — echoing Image 2's "How We Work" */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <h2 className="section-title">How We Bring Ideas to Life</h2>
            <p className="section-subtitle">
              A straightforward five-step workflow designed to keep expectations clear from first
              conversation to handover.
            </p>
          </div>

          <div className="process-grid">
            {workingProcess.map((stage) => (
              <article key={stage.step} className="process-card">
                <span className={`process-step-badge tint-${stage.tint}`}>{stage.step}</span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Team Introduction */}
      <section className="section section-blue">
        <div className="container">
          <div className="section-header row-between">
            <div>
              <h2 className="section-title">Meet the People Behind the Work</h2>
              <p className="section-subtitle">
                Four friends combining design, development, technology, and creative operations.
                Member profiles remain editable as details are finalized.
              </p>
            </div>
            <Link to="/team" className="btn btn-indigo">
              <span>View Full Team</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="team-grid">
            {teamMembers.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Client Feedback (honest empty state) */}
      <TestimonialSection />

      {/* Section 9: FAQ */}
      <section className="section">
        <div className="container faq-layout">
          <div className="faq-intro">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="body-text">
              Quick answers about how we work, how projects are scoped, and how to get started.
              Need something more specific?
            </p>
            <Link to="/contact" className="btn btn-outline-indigo">
              <span>Ask Us Directly</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* Section 10: Final Enquiry Section */}
      <CtaBanner />
    </>
  );
}
