import { MessageSquareQuote } from 'lucide-react';
import { testimonialEmptyState, testimonials } from '../data/testimonials';

export function TestimonialSection() {
  return (
    <section className="section section-lavender">
      <div className="container">
        <div className="section-header centered">
          <h2 className="section-title">{testimonialEmptyState.heading}</h2>
        </div>

        {testimonials.length === 0 ? (
          <div className="empty-testimonial-card">
            <div className="tint-icon-box tint-purple">
              <MessageSquareQuote size={26} aria-hidden="true" />
            </div>
            <h3>{testimonialEmptyState.title}</h3>
            <p>{testimonialEmptyState.description}</p>
          </div>
        ) : (
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <blockquote key={item.id} className="testimonial-card">
                <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
                <footer className="testimonial-author">
                  {item.avatarUrl && (
                    <img
                      src={item.avatarUrl}
                      alt={item.clientName}
                      className="testimonial-avatar"
                    />
                  )}
                  <div>
                    <cite className="testimonial-name">{item.clientName}</cite>
                    <span className="testimonial-role">
                      {item.designation}, {item.companyName}
                    </span>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
