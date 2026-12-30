export interface TestimonialItem {
  id: string;
  clientName: string;
  companyName: string;
  designation: string;
  quote: string;
  avatarUrl?: string;
}

/**
 * Intentionally empty until external client projects are completed.
 * Do not add fictional reviews or fabricated customer details.
 */
export const testimonials: TestimonialItem[] = [];

export const testimonialEmptyState = {
  heading: 'Experiences That Matter',
  title: 'Client testimonials coming soon',
  description:
    'We believe credibility should be earned through real work. Verified feedback from future clients will be published here as we complete external projects together.',
};
