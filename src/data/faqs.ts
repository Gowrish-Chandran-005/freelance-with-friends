export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What services does your agency offer?',
    answer:
      'We currently focus on five areas: Website Development, UI/UX Design, Graphic Design & Branding, Video Editing & Motion Graphics, and AI & Digital Solutions. All offerings can be tailored to your project requirements.',
  },
  {
    id: 'faq-2',
    question: 'How can I start a project with your team?',
    answer:
      'Reach out through our Contact page with a short summary of what you are looking to build. We will review your enquiry, follow up with any clarifying questions, and schedule an initial discussion.',
  },
  {
    id: 'faq-3',
    question: 'Do you work with startups and small businesses?',
    answer:
      'Yes. We welcome enquiries from startups, small businesses, independent creators, and growing teams looking for focused design, development, or digital support.',
  },
  {
    id: 'faq-4',
    question: 'Can I request a customized solution?',
    answer:
      'Absolutely. You can combine services or request a focused deliverable suited to your goals and current stage. We will confirm what is feasible during our initial planning discussion.',
  },
  {
    id: 'faq-5',
    question: 'How do you determine project pricing?',
    answer:
      'Pricing depends on the scope, complexity, deliverables, and timeline of each project. After understanding your requirements, we share a clear proposal before any work begins.',
  },
  {
    id: 'faq-6',
    question: 'How long does a project typically take?',
    answer:
      'Timelines vary based on the type and size of the project, how quickly content and feedback are shared, and our current availability. We agree on an estimated schedule during project planning.',
  },
  {
    id: 'faq-7',
    question: 'Do you provide revisions?',
    answer:
      'Yes. We include a defined number of review and revision rounds as part of each project scope so we can refine the work together without unexpected delays.',
  },
  {
    id: 'faq-8',
    question: 'Do you provide website maintenance?',
    answer:
      'Website maintenance can be discussed either as part of a build handover or as a separate ongoing arrangement depending on your website and update needs.',
  },
  {
    id: 'faq-9',
    question: 'Can I work with your team remotely?',
    answer:
      'Yes. We collaborate smoothly with clients remotely using email, video calls, shared documents, and clear milestone check-ins.',
  },
  {
    id: 'faq-10',
    question: 'How can I contact you?',
    answer:
      'You can use the form on our Contact page or reach out through the placeholder contact details listed there once finalized. We aim to respond to all enquiries promptly.',
  },
];
