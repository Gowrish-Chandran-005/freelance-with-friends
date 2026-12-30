export type ServiceTint = 'blue' | 'purple' | 'pink' | 'amber' | 'green';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  introduction: string;
  problemsSolved: string[];
  deliverables: string[];
  approach: string[];
  icon: 'code' | 'layout' | 'palette' | 'video' | 'sparkles';
  tint: ServiceTint;
  portfolioCategory: string;
  faqs: ServiceFaq[];
}

/**
 * Editable list of tentative service categories.
 * Adding, removing, or modifying an entry updates the Home page, Services page,
 * Navigation anchors, and Contact form dropdown automatically.
 */
export const services: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    shortTitle: 'Web Dev',
    summary:
      'Responsive, maintainable websites and custom web applications structured around your business goals.',
    introduction:
      'We build websites that clearly communicate what your business offers and remain practical to manage as your needs grow. Every build prioritizes structure, responsiveness across devices, and clean code.',
    problemsSolved: [
      'Outdated or hard-to-update websites that do not reflect your current offering.',
      'Pages that perform poorly on mobile phones and tablet screens.',
      'Slow or cluttered navigation that makes it hard for visitors to enquire.',
      'Need for custom interactive flows beyond basic template builders.',
    ],
    deliverables: [
      'Business websites',
      'Landing pages',
      'Portfolio websites',
      'E-commerce websites',
      'Custom web applications',
      'Website maintenance',
    ],
    approach: [
      'Map out pages, content hierarchy, and required functionality before writing code.',
      'Build reusable components so future content updates stay straightforward.',
      'Test layout responsiveness, form validation, accessibility, and browser behavior.',
      'Document handover steps and discuss any ongoing maintenance requirements.',
    ],
    icon: 'code',
    tint: 'blue',
    portfolioCategory: 'Website Development',
    faqs: [
      {
        question: 'Can I update text and images later?',
        answer:
          'Yes. We structure projects with centralized content files or discuss a CMS setup depending on your project scope and budget.',
      },
      {
        question: 'Will the website work on mobile devices?',
        answer:
          'All websites we build are designed to adapt cleanly across desktop, laptop, tablet, and mobile screens.',
      },
    ],
  },
  {
    id: 'ui-ux-design',
    number: '02',
    title: 'UI/UX Design',
    shortTitle: 'UI/UX',
    summary:
      'Clear, user-friendly interfaces, wireframes, prototypes, and dashboards designed for usability.',
    introduction:
      'Good interface design reduces friction for the people using your product. We focus on clear information hierarchy, consistent visual patterns, and thoughtful interaction flows before development begins.',
    problemsSolved: [
      'Confusing user journeys where visitors drop off before completing key actions.',
      'Inconsistent screens, buttons, or spacing across web and mobile views.',
      'Ideas that need clickable prototypes before investing in full development.',
      'Data-heavy dashboards that feel difficult to scan or act upon.',
    ],
    deliverables: [
      'Website interface design',
      'Mobile application interface design',
      'Wireframes',
      'Interactive prototypes',
      'User experience improvements',
      'Dashboard design',
    ],
    approach: [
      'Understand user goals, business priorities, and existing friction points.',
      'Draft low-fidelity wireframes to validate structure and navigation early.',
      'Apply a cohesive visual system covering typography, color, and spacing.',
      'Build interactive prototypes for walkthroughs and feedback before handover.',
    ],
    icon: 'layout',
    tint: 'purple',
    portfolioCategory: 'UI/UX Design',
    faqs: [
      {
        question: 'Do you design without handling development?',
        answer:
          'Yes. UI/UX design can be commissioned on its own with organized handover files for your development team.',
      },
      {
        question: 'What tools do you typically use?',
        answer:
          'Depending on project needs, we prepare wireframes, interface screens, and prototypes using collaborative design tools such as Figma.',
      },
    ],
  },
  {
    id: 'graphic-design-branding',
    number: '03',
    title: 'Graphic Design & Branding',
    shortTitle: 'Branding',
    summary:
      'Consistent visual identities, logos, social creatives, and marketing collateral built to be recognized.',
    introduction:
      'A clear visual identity helps your audience recognize and remember your business across every channel. We create practical graphic assets and brand foundations suited for digital and print use.',
    problemsSolved: [
      'Inconsistent visual style across social media, presentations, and websites.',
      'Early-stage projects that need a foundational logo and color palette.',
      'Marketing campaigns needing cohesive promotional graphics.',
      'Pitch decks and business presentations that lack clear visual structure.',
    ],
    deliverables: [
      'Logo design',
      'Brand identity development',
      'Social media creatives',
      'Marketing materials',
      'Promotional designs',
      'Presentation design',
    ],
    approach: [
      'Align on brand tone, target audience, and where assets will be used.',
      'Explore visual direction including typography, color combinations, and layout rules.',
      'Produce core identity assets and practical campaign templates.',
      'Organize final deliverables in usable formats for web, social, and print.',
    ],
    icon: 'palette',
    tint: 'pink',
    portfolioCategory: 'Branding & Graphic Design',
    faqs: [
      {
        question: 'Can we request only social media creatives or a presentation?',
        answer:
          'Yes. Individual design deliverables can be scoped separately from a full brand identity package.',
      },
    ],
  },
  {
    id: 'video-editing-motion-graphics',
    number: '04',
    title: 'Video Editing & Motion Graphics',
    shortTitle: 'Motion',
    summary:
      'Engaging promotional edits, short-form videos, and clean motion graphics for digital channels.',
    introduction:
      'Video communicates complex ideas quickly. We edit footage and craft motion graphics tailored for social feeds, product introductions, and brand storytelling.',
    problemsSolved: [
      'Raw recordings that need structured pacing, captions, and clean polish.',
      'Product announcements that benefit from clear visual motion cues.',
      'Short-form social content needing consistent branding and visual rhythm.',
      'Static explanations that work better as animated visual sequences.',
    ],
    deliverables: [
      'Promotional videos',
      'Social media video editing',
      'Short-form video content',
      'Motion graphics',
      'Product videos',
      'Brand promotional videos',
    ],
    approach: [
      'Review raw assets, message objectives, platform formats, and aspect ratios.',
      'Outline pacing, visual transitions, on-screen text, and motion elements.',
      'Edit, animate, and balance audio for clear viewing across devices.',
      'Refine cuts based on agreed feedback rounds and export final formats.',
    ],
    icon: 'video',
    tint: 'amber',
    portfolioCategory: 'Video & Motion Graphics',
    faqs: [
      {
        question: 'Do we need to provide our own footage?',
        answer:
          'If your project requires real product or presenter footage, you provide the raw clips. For motion-graphics-only videos, we can build visuals directly from your brief and brand assets.',
      },
    ],
  },
  {
    id: 'ai-digital-solutions',
    number: '05',
    title: 'AI & Digital Solutions',
    shortTitle: 'AI & Tech',
    summary:
      'Practical workflow automation, AI-assisted tools, and custom digital integrations tailored to your operations.',
    introduction:
      'Technology should remove repetitive manual work and support smarter operations. We explore and implement practical digital tools and AI integrations matched to real business needs.',
    problemsSolved: [
      'Repetitive manual tasks that slow down day-to-day operations.',
      'Disconnected tools that require copying data across platforms.',
      'Ideas for lightweight internal tools or AI-assisted customer workflows.',
      'Need to evaluate where automation is genuinely useful versus unnecessary.',
    ],
    deliverables: [
      'AI-powered applications',
      'Business workflow automation',
      'Intelligent digital tools',
      'Custom software solutions',
      'AI integration',
    ],
    approach: [
      'Audit the specific workflow or problem to confirm automation is the right fit.',
      'Define clear inputs, outputs, reliability boundaries, and data handling rules.',
      'Prototype and test with realistic sample scenarios before rollout.',
      'Provide straightforward documentation so your team knows how to use it.',
    ],
    icon: 'sparkles',
    tint: 'green',
    portfolioCategory: 'AI & Digital Solutions',
    faqs: [
      {
        question: 'Can you integrate AI into an existing website or workflow?',
        answer:
          'Yes, depending on your current stack and requirements. We begin with a brief discussion to evaluate feasibility and scope.',
      },
    ],
  },
];
