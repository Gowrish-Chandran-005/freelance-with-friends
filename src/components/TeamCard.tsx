import { ArrowUpRight } from 'lucide-react';
import type { TeamMember } from '../data/team';

interface TeamCardProps {
  member: TeamMember;
  detailed?: boolean;
}

export function TeamCard({ member, detailed = false }: TeamCardProps) {
  return (
    <article className={`team-card ${detailed ? 'team-card-detailed' : ''}`}>
      <div className="team-portrait" style={{ background: member.accentBg }}>
        <span className="team-slot-label">{member.slotLabel}</span>
        <div className="team-monogram" aria-hidden="true">
          {member.initials}
        </div>
        {member.isPlaceholder && (
          <span className="team-placeholder-tag">Editable Profile</span>
        )}
      </div>

      <div className="team-card-body">
        <h3 className="team-name">{member.fullName}</h3>
        <p className="team-role" style={{ color: member.accentColor }}>
          {member.role}
        </p>
        <p className="team-bio">{member.shortBio}</p>

        {detailed ? (
          <div className="team-detail-blocks">
            <div>
              <h4 className="team-subheading">Technical Skills</h4>
              <div className="chip-group">
                {member.technicalSkills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="team-subheading">Creative Skills</h4>
              <div className="chip-group">
                {member.creativeSkills.map((skill) => (
                  <span key={skill} className="chip chip-soft">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="team-subheading">Areas of Responsibility</h4>
              <ul className="check-list compact-list">
                {member.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="chip-group">
            {[...member.creativeSkills.slice(0, 2), ...member.technicalSkills.slice(0, 1)].map(
              (skill) => (
                <span key={skill} className="chip">
                  {skill}
                </span>
              )
            )}
          </div>
        )}

        <div className="team-links">
          {member.linkedinUrl ? (
            <a href={member.linkedinUrl} target="_blank" rel="noreferrer" className="inline-link">
              <span>LinkedIn</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : (
            <span className="team-link-pending">LinkedIn: Add URL</span>
          )}

          {member.portfolioUrl ? (
            <a href={member.portfolioUrl} target="_blank" rel="noreferrer" className="inline-link">
              <span>Portfolio</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : (
            <span className="team-link-pending">Portfolio: Add URL</span>
          )}
        </div>
      </div>
    </article>
  );
}
