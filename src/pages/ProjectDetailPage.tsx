import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import { SeoHead } from '../components/SeoHead';
import { ProjectMockup } from '../components/ProjectMockup';
import { CtaBanner } from '../components/CtaBanner';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;
  const [selectedSlide, setSelectedSlide] = useState(0);

  if (!project) {
    return (
      <section className="section">
        <div className="container empty-state-box">
          <SeoHead
            title="Project Not Found"
            description="The requested project case study could not be found."
          />
          <h1>Project Not Found</h1>
          <p>We could not find a case study matching that link.</p>
          <Link to="/work" className="btn btn-indigo">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Our Work</span>
          </Link>
        </div>
      </section>
    );
  }

  const nextProject = projects[(projectIndex + 1) % projects.length];
  const currentGallery = project.gallery[selectedSlide] ?? project.gallery[0];

  return (
    <>
      <SeoHead title={project.title} description={project.shortDescription} />

      <section className="page-hero">
        <div className="container">
          <Link to="/work" className="back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          <div className="case-hero-meta">
            <span className="project-badge inline">{project.status}</span>
            <span className="project-category">{project.category}</span>
          </div>

          <h1 className="page-title">{project.title}</h1>
          <p className="page-lead">{project.shortDescription}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="case-gallery-shell">
            <ProjectMockup project={project} variant={currentGallery.variant} />
            <div className="case-gallery-caption">
              <strong>{currentGallery.label}</strong>
              <span>{currentGallery.caption}</span>
            </div>
            <div className="case-gallery-thumbs" role="tablist" aria-label="Project gallery views">
              {project.gallery.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  role="tab"
                  aria-selected={selectedSlide === idx}
                  className={`gallery-thumb-btn ${
                    selectedSlide === idx ? 'gallery-thumb-btn-active' : ''
                  }`}
                  onClick={() => setSelectedSlide(idx)}
                >
                  <span>0{idx + 1}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="case-grid">
            <div className="case-main-col">
              <article className="case-block">
                <h2>Project Overview</h2>
                <p className="body-text">{project.overview}</p>
              </article>

              <article className="case-block">
                <h2>Objective</h2>
                <p className="body-text">{project.objective}</p>
              </article>

              <article className="case-block">
                <h2>Our Contribution</h2>
                <ul className="check-list">
                  {project.contribution.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="case-block">
                <h2>Process</h2>
                <ol className="numbered-list">
                  {project.process.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </article>

              <article className="case-block">
                <h2>Final Outcome</h2>
                <p className="body-text">{project.outcome}</p>
              </article>
            </div>

            <aside className="case-sidebar">
              <div className="sidebar-card">
                <h3>Project Details</h3>
                <dl className="meta-dl">
                  <div>
                    <dt>Type</dt>
                    <dd>{project.projectType}</dd>
                  </div>
                  <div>
                    <dt>Category</dt>
                    <dd>{project.category}</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd>{project.status}</dd>
                  </div>
                </dl>
              </div>

              <div className="sidebar-card">
                <h3>Tools &amp; Technologies</h3>
                <div className="chip-group">
                  {project.tools.map((tool) => (
                    <span key={tool} className="chip">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="sidebar-card sidebar-cta">
                <h3>Interested in something similar?</h3>
                <p>Tell us about your requirements and we will discuss a tailored scope.</p>
                <Link
                  to={`/contact?service=${encodeURIComponent(project.category)}`}
                  className="btn btn-magenta btn-full"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>

          <div className="next-project-bar">
            <span>Next Concept Project</span>
            <Link
              to={`/work/${nextProject.slug}`}
              className="inline-link lg"
              onClick={() => setSelectedSlide(0)}
            >
              <span>{nextProject.title}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
