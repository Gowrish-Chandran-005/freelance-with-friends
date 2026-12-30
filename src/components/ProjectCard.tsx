import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ProjectMockup } from './ProjectMockup';

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="project-card">
      <Link to={`/work/${project.slug}`} className="project-card-media" aria-label={`View ${project.title}`}>
        <ProjectMockup project={project} compact />
        <span className="project-badge">{project.status}</span>
      </Link>

      <div className="project-card-body">
        <div className="project-meta">
          <span className="project-category">{project.category}</span>
        </div>
        <h3 className="project-title">
          <Link to={`/work/${project.slug}`}>{project.title}</Link>
        </h3>
        <p className="project-desc">{project.shortDescription}</p>
        <div className="project-card-footer">
          <span className="project-type">{project.projectType}</span>
          <Link to={`/work/${project.slug}`} className="inline-link">
            <span>View Details</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
