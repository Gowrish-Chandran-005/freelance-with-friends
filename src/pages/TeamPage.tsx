import { teamMembers } from '../data/team';
import { SeoHead } from '../components/SeoHead';
import { TeamCard } from '../components/TeamCard';
import { CtaBanner } from '../components/CtaBanner';

export function TeamPage() {
  return (
    <>
      <SeoHead
        title="Our Team"
        description="Meet the four team members collaborating across design, development, technology, and creative operations."
      />

      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Our Team</h1>
          <p className="page-lead">
            Four individuals with distinct strengths working together on every engagement. Profile
            details, bios, skills, and links are stored centrally so they can be updated easily.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="collaboration-banner">
            <div>
              <h2>How We Collaborate</h2>
              <p className="body-text">
                Instead of passing projects through layers of account managers, our team divides
                responsibilities cleanly across creative direction, development, technical
                solutions, and operations. Everyone stays close to the work and communicates
                directly during planning, reviews, and delivery.
              </p>
            </div>
            <div className="collab-pills">
              <span>01 Design &amp; Creative</span>
              <span>02 Development</span>
              <span>03 Technology &amp; Solutions</span>
              <span>04 Creative &amp; Operations</span>
            </div>
          </div>

          <div className="team-detailed-grid">
            {teamMembers.map((member) => (
              <TeamCard key={member.id} member={member} detailed />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Want to work directly with our team?"
        description="Send us a brief note about your project and we will coordinate an initial discussion."
        buttonLabel="Get in Touch"
        buttonPath="/contact"
      />
    </>
  );
}
