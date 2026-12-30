import { Play } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectMockupProps {
  project: ProjectItem;
  variant?: 'primary' | 'secondary' | 'detail';
  compact?: boolean;
}

export function ProjectMockup({
  project,
  variant = 'primary',
  compact = false,
}: ProjectMockupProps) {
  return (
    <div
      className={`mockup-stage mockup-${project.mockupType} mockup-variant-${variant} ${
        compact ? 'mockup-compact' : ''
      }`}
      style={{ background: project.accentGradient }}
      role="img"
      aria-label={`${project.title} — ${project.category} concept visual mockup`}
    >
      <div className="mockup-grid-pattern" aria-hidden="true" />

      {project.mockupType === 'ecommerce' && (
        <div className="mockup-window">
          <div className="mockup-bar">
            <span />
            <span />
            <span />
          </div>
          <div className="mockup-ecom-body">
            <div className="mockup-ecom-hero">
              <div className="mockup-line lg" />
              <div className="mockup-line sm" />
              <div className="mockup-pill magenta" />
            </div>
            <div className="mockup-ecom-cards">
              <div className="mockup-mini-card">
                <div className="mockup-swatch s1" />
                <div className="mockup-line xs" />
              </div>
              <div className="mockup-mini-card">
                <div className="mockup-swatch s2" />
                <div className="mockup-line xs" />
              </div>
              <div className="mockup-mini-card">
                <div className="mockup-swatch s3" />
                <div className="mockup-line xs" />
              </div>
            </div>
          </div>
        </div>
      )}

      {project.mockupType === 'business' && (
        <div className="mockup-window">
          <div className="mockup-bar">
            <span />
            <span />
            <span />
          </div>
          <div className="mockup-biz-body">
            <div className="mockup-biz-nav">
              <div className="mockup-dot-logo" />
              <div className="mockup-nav-lines">
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="mockup-biz-split">
              <div>
                <div className="mockup-line lg" />
                <div className="mockup-line md" />
                <div className="mockup-pill indigo" />
              </div>
              <div className="mockup-biz-blocks">
                <div />
                <div />
                <div />
                <div />
              </div>
            </div>
          </div>
        </div>
      )}

      {project.mockupType === 'dashboard' && (
        <div className="mockup-window">
          <div className="mockup-bar">
            <span />
            <span />
            <span />
          </div>
          <div className="mockup-dash-body">
            <aside className="mockup-dash-side">
              <i className="active" />
              <i />
              <i />
              <i />
            </aside>
            <div className="mockup-dash-main">
              <div className="mockup-dash-kpis">
                <div />
                <div />
                <div />
              </div>
              <div className="mockup-dash-chart">
                <span style={{ height: '42%' }} />
                <span style={{ height: '70%' }} />
                <span style={{ height: '55%' }} />
                <span style={{ height: '86%' }} />
                <span style={{ height: '64%' }} />
                <span style={{ height: '94%' }} />
              </div>
            </div>
          </div>
        </div>
      )}

      {project.mockupType === 'branding' && (
        <div className="mockup-brand-stage">
          <div className="mockup-brand-card main">
            <div className="mockup-brand-symbol">
              <span />
              <span />
            </div>
            <div className="mockup-line md dark" />
            <div className="mockup-line sm dark" />
          </div>
          <div className="mockup-palette-row">
            <i style={{ background: '#4A2FA8' }} />
            <i style={{ background: '#E83E9B' }} />
            <i style={{ background: '#1E3A8A' }} />
            <i style={{ background: '#EBF2FF' }} />
          </div>
        </div>
      )}

      {project.mockupType === 'campaign' && (
        <div className="mockup-campaign-stack">
          <div className="mockup-slide s-back">
            <div className="mockup-line sm" />
          </div>
          <div className="mockup-slide s-front">
            <span className="mockup-slide-tag">CAROUSEL 01</span>
            <div className="mockup-line lg dark" />
            <div className="mockup-line md dark" />
            <div className="mockup-pill magenta" />
          </div>
          <div className="mockup-slide s-side">
            <div className="mockup-line sm" />
          </div>
        </div>
      )}

      {project.mockupType === 'video' && (
        <div className="mockup-video-frame">
          <div className="mockup-video-play">
            <Play size={22} fill="currentColor" aria-hidden="true" />
          </div>
          <div className="mockup-video-timeline">
            <div className="mockup-timeline-track">
              <div className="mockup-timeline-fill" />
            </div>
            <div className="mockup-timeline-labels">
              <span>00:12</span>
              <span>CONCEPT REEL</span>
              <span>00:45</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
