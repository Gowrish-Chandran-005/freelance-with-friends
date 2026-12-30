import { useState } from 'react';
import { projectCategories, projects, type ProjectCategory } from '../data/projects';
import { SeoHead } from '../components/SeoHead';
import { ProjectCard } from '../components/ProjectCard';
import { CtaBanner } from '../components/CtaBanner';

export function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<'All Projects' | ProjectCategory>(
    'All Projects'
  );

  const filteredProjects =
    activeCategory === 'All Projects'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <>
      <SeoHead
        title="Our Work"
        description="Browse our concept and demonstration portfolio across website development, UI/UX design, branding, and motion graphics."
      />

      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Our Work</h1>
          <p className="page-lead">
            Every item currently displayed below is a clearly marked concept or demonstration
            project. No fabricated client names or commissioned claims are used.
          </p>

          <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All Projects'
                  ? projects.length
                  : projects.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-pill ${isActive ? 'filter-pill-active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  <span>{category}</span>
                  <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {filteredProjects.length > 0 ? (
            <div key={activeCategory} className="projects-grid filter-grid-animate">
              {filteredProjects.map((project, idx) => (
                <div
                  key={project.id}
                  className="filter-card-enter"
                  style={{ animationDelay: `${idx * 65}ms` }}
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          ) : (
            <div key={activeCategory} className="empty-state-box filter-card-enter">
              <h2>No projects in this category yet</h2>
              <p>
                We have not published a concept study under <strong>{activeCategory}</strong> yet.
                You can browse all concept projects or get in touch to discuss a custom project.
              </p>
              <button
                type="button"
                className="btn btn-indigo"
                onClick={() => setActiveCategory('All Projects')}
              >
                Show All Projects
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        heading="Want to build something together?"
        description="We are open to discussing new websites, interfaces, brand identities, motion projects, and digital solutions."
        buttonLabel="Start a Project"
        buttonPath="/contact"
      />
    </>
  );
}
