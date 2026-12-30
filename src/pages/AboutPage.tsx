import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Target } from 'lucide-react';
import { aboutContent } from '../data/about';
import { teamMembers } from '../data/team';
import { SeoHead } from '../components/SeoHead';
import { TeamCard } from '../components/TeamCard';
import { CtaBanner } from '../components/CtaBanner';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us"
        description="Meet our independent team of four, our mission, vision, working approach, and core values."
      />

      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">About Our Team</h1>
          <p className="page-lead">
            An independent digital agency started by four friends with complementary strengths in
            design, development, technology, and creative execution.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container story-grid">
          <div>
            <h2 className="section-title">{aboutContent.story.heading}</h2>
            <p className="editable-hint">{aboutContent.story.note}</p>
          </div>
          <div className="story-copy">
            {aboutContent.story.paragraphs.map((paragraph, index) => (
              <p key={index} className="body-text">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-lavender">
        <div className="container mv-grid">
          <article className="mv-card">
            <div className="tint-icon-box tint-blue">
              <Target size={24} aria-hidden="true" />
            </div>
            <h2>{aboutContent.mission.heading}</h2>
            <p>{aboutContent.mission.statement}</p>
          </article>

          <article className="mv-card">
            <div className="tint-icon-box tint-purple">
              <Compass size={24} aria-hidden="true" />
            </div>
            <h2>{aboutContent.vision.heading}</h2>
            <p>{aboutContent.vision.statement}</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <h2 className="section-title">Our Approach</h2>
            <p className="section-subtitle">
              Practical habits that keep every project structured, transparent, and focused on your
              objectives.
            </p>
          </div>

          <div className="approach-grid">
            {aboutContent.approach.map((item, idx) => (
              <article key={item.title} className="approach-card">
                <span className="approach-index">0{idx + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-blue">
        <div className="container">
          <div className="section-header row-between">
            <div>
              <h2 className="section-title">Our Team</h2>
              <p className="section-subtitle">
                Every client speaks directly with the people responsible for the work.
              </p>
            </div>
            <Link to="/team" className="btn btn-outline-indigo">
              <span>Full Team Profiles</span>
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

      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <h2 className="section-title">Our Values</h2>
            <p className="section-subtitle">
              Principles that guide how we collaborate with one another and with our clients.
            </p>
          </div>

          <div className="values-grid">
            {aboutContent.values.map((value) => (
              <article key={value.title} className="value-card">
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Ready to discuss your project?"
        description="Share your goals, timeline, or early idea and we will follow up to plan a conversation."
        buttonLabel="Talk to Our Team"
        buttonPath="/contact"
      />
    </>
  );
}
