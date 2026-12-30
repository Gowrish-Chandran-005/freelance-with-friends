import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { SeoHead } from '../components/SeoHead';
import { ServiceIcon } from '../components/ServiceIcon';
import { ProjectCard } from '../components/ProjectCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaBanner } from '../components/CtaBanner';

export function ServicesPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [hash]);

  return (
    <>
      <SeoHead
        title="Services"
        description="Explore our tentative digital services: Website Development, UI/UX Design, Graphic Design & Branding, Video Editing & Motion Graphics, and AI & Digital Solutions."
      />

      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Our Services</h1>
          <p className="page-lead">
            Detailed breakdowns of our five tentative service categories. New services can be added
            directly in the data configuration as our capabilities expand.
          </p>

          <nav className="anchor-pills" aria-label="Jump to service">
            {services.map((service) => (
              <a key={service.id} href={`#${service.id}`} className="anchor-pill">
                <span>{service.number}</span>
                <span>{service.title}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="services-detail-stack">
        {services.map((service, index) => {
          const relatedProjects = projects.filter(
            (project) => project.category === service.portfolioCategory
          );
          const isAlt = index % 2 === 1;

          return (
            <section
              key={service.id}
              id={service.id}
              className={`section service-detail-section ${isAlt ? 'section-lavender' : ''}`}
            >
              <div className="container">
                <div className="service-detail-header">
                  <div className="service-detail-title-group">
                    <div className={`tint-icon-box tint-${service.tint} lg`}>
                      <ServiceIcon icon={service.icon} size={26} />
                    </div>
                    <div>
                      <span className="service-number-label">Service {service.number}</span>
                      <h2 className="section-title">{service.title}</h2>
                    </div>
                  </div>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="btn btn-magenta"
                  >
                    <span>Enquire About {service.shortTitle}</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </div>

                <p className="service-detail-intro">{service.introduction}</p>

                <div className="service-detail-columns">
                  <div className="detail-card">
                    <h3>Business Problems It Addresses</h3>
                    <ul className="check-list">
                      {service.problemsSolved.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="detail-card">
                    <h3>Specific Deliverables</h3>
                    <ul className="check-list">
                      {service.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="detail-card">
                    <h3>Our Approach</h3>
                    <ol className="numbered-list">
                      {service.approach.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                {relatedProjects.length > 0 && (
                  <div className="service-related-block">
                    <h3 className="subsection-title">Related Concept Projects</h3>
                    <div className="projects-grid projects-grid-two">
                      {relatedProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                      ))}
                    </div>
                  </div>
                )}

                {service.faqs.length > 0 && (
                  <div className="service-faq-block">
                    <h3 className="subsection-title">Common Questions</h3>
                    <FaqAccordion items={service.faqs} />
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <CtaBanner
        heading="Not sure which service fits best?"
        description="Tell us what you are trying to solve and we will suggest a practical starting scope."
        buttonLabel="Start a Project"
        buttonPath="/contact"
      />
    </>
  );
}
