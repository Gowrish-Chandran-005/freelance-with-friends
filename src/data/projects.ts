export type ProjectCategory =
  | 'Website Development'
  | 'UI/UX Design'
  | 'Branding & Graphic Design'
  | 'Video & Motion Graphics'
  | 'AI & Digital Solutions';

export interface ProjectGalleryItem {
  label: string;
  caption: string;
  variant: 'primary' | 'secondary' | 'detail';
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  projectType: string;
  status: string;
  isConcept: boolean;
  shortDescription: string;
  overview: string;
  objective: string;
  contribution: string[];
  process: string[];
  tools: string[];
  outcome: string;
  accentGradient: string;
  accentColor: string;
  mockupType: 'ecommerce' | 'business' | 'dashboard' | 'branding' | 'campaign' | 'video';
  gallery: ProjectGalleryItem[];
}

export const projectCategories: Array<'All Projects' | ProjectCategory> = [
  'All Projects',
  'Website Development',
  'UI/UX Design',
  'Branding & Graphic Design',
  'Video & Motion Graphics',
  'AI & Digital Solutions',
];

/**
 * Clearly marked concept & demonstration projects.
 * Replace entries with real client case studies as projects are completed.
 * Do not invent client names or represent concept work as commissioned work.
 */
export const projects: ProjectItem[] = [
  {
    id: 'proj-1',
    slug: 'concept-minimal-ecommerce-store',
    title: 'Everyday Objects — Concept Storefront',
    category: 'Website Development',
    projectType: 'Concept / Demonstration Project',
    status: 'Concept Study',
    isConcept: true,
    shortDescription:
      'A demonstration e-commerce storefront designed to explore clean product discovery, category filtering, and mobile checkout usability.',
    overview:
      'This internal concept explores how a small independent retail brand can present a focused product catalog without visual clutter. It is a demonstration project created by our team, not a commissioned client store.',
    objective:
      'Demonstrate a responsive online shopping experience that keeps product photography prominent, simplifies variant selection, and remains fast on mobile devices.',
    contribution: [
      'Information architecture for catalog, product detail, and cart flows.',
      'Responsive front-end layout structure with reusable product cards.',
      'Accessible keyboard navigation and clear form feedback states.',
    ],
    process: [
      'Mapped a streamlined browse-to-cart user flow.',
      'Designed modular card and grid components adaptable to varying catalog sizes.',
      'Implemented interactive category filtering and sample cart state transitions.',
    ],
    tools: ['React', 'TypeScript', 'CSS Grid & Custom Properties', 'Figma (Wireframes)'],
    outcome:
      'A reusable storefront blueprint demonstrating clear product hierarchy, filterable collections, and mobile-first navigation ready to adapt for a future client.',
    accentGradient: 'linear-gradient(135deg, #27309C 0%, #6B2FA0 100%)',
    accentColor: '#27309C',
    mockupType: 'ecommerce',
    gallery: [
      {
        label: 'Storefront Landing Concept',
        caption: 'Primary hero layout paired with quick category navigation.',
        variant: 'primary',
      },
      {
        label: 'Collection Grid View',
        caption: 'Modular product cards with clear pricing and quick filter controls.',
        variant: 'secondary',
      },
      {
        label: 'Mobile Product Sheet',
        caption: 'Touch-friendly variant picker and sticky enquiry/cart action.',
        variant: 'detail',
      },
    ],
  },
  {
    id: 'proj-2',
    slug: 'concept-local-service-business-site',
    title: 'Service Business — Concept Website',
    category: 'Website Development',
    projectType: 'Concept / Demonstration Project',
    status: 'Concept Study',
    isConcept: true,
    shortDescription:
      'A multi-page business website structure built to clarify service offerings, answer common questions, and guide visitors toward enquiries.',
    overview:
      'Created as a reference template for service-based small businesses, this concept focuses on direct communication, transparent service breakdowns, and straightforward contact flows.',
    objective:
      'Show how a growing business can organize services, process steps, and FAQs so prospective customers understand what to expect before reaching out.',
    contribution: [
      'Page structure covering Home, About, Services, FAQs, and Contact.',
      'Clear call-to-action hierarchy across every primary section.',
      'Centralized content schema for easy future copy updates.',
    ],
    process: [
      'Defined typical questions first-time visitors ask about a service provider.',
      'Structured sections into scannable blocks with progressive detail.',
      'Built responsive layouts tested across desktop, tablet, and phone widths.',
    ],
    tools: ['React', 'Vite', 'TypeScript', 'Semantic HTML5'],
    outcome:
      'A maintainable multi-page template demonstrating how content-first architecture supports clarity and accessibility.',
    accentGradient: 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)',
    accentColor: '#1E3A8A',
    mockupType: 'business',
    gallery: [
      {
        label: 'Homepage Overview',
        caption: 'Clear value proposition with immediate navigation to services.',
        variant: 'primary',
      },
      {
        label: 'Service Breakdown Module',
        caption: 'Structured deliverable lists and contextual enquiry buttons.',
        variant: 'secondary',
      },
      {
        label: 'Enquiry Form Flow',
        caption: 'Accessible form validation with clear error and status messaging.',
        variant: 'detail',
      },
    ],
  },
  {
    id: 'proj-3',
    slug: 'concept-operations-saas-dashboard',
    title: 'Workspace Analytics — Concept SaaS Dashboard',
    category: 'UI/UX Design',
    projectType: 'Concept / Demonstration Project',
    status: 'Concept Study',
    isConcept: true,
    shortDescription:
      'An interface design concept for a team operations dashboard emphasizing scannable metrics, clean navigation, and low cognitive load.',
    overview:
      'This UI/UX concept explores how software tools can display schedules, project statuses, and workflow summaries cleanly without overwhelming the user with dense visual noise.',
    objective:
      'Establish a structured dashboard design system with consistent spacing, clear typography, and predictable interactive states.',
    contribution: [
      'Wireframes for sidebar navigation, overview widgets, and detail views.',
      'Component library direction covering cards, status badges, and tables.',
      'Responsive layout rules for laptop and tablet workspace screens.',
    ],
    process: [
      'Identified core daily tasks typically checked inside a team dashboard.',
      'Separated high-priority action items from passive summary metrics.',
      'Refined contrast, alignment, and table density for comfortable readability.',
    ],
    tools: ['Figma', 'Interactive Prototyping', 'Component Design Systems'],
    outcome:
      'A clean dashboard concept demonstrating structured hierarchy, reusable UI patterns, and clear visual cues for status tracking.',
    accentGradient: 'linear-gradient(135deg, #4A2FA8 0%, #8B3EA8 100%)',
    accentColor: '#6B2FA0',
    mockupType: 'dashboard',
    gallery: [
      {
        label: 'Executive Overview Concept',
        caption: 'High-contrast KPI summaries paired with recent activity feed.',
        variant: 'primary',
      },
      {
        label: 'Task Board Layout',
        caption: 'Scannable row layout with concise status pills and owner labels.',
        variant: 'secondary',
      },
      {
        label: 'Component Token Sheet',
        caption: 'Color tints, focus states, and typographic hierarchy reference.',
        variant: 'detail',
      },
    ],
  },
  {
    id: 'proj-4',
    slug: 'concept-modern-brand-identity',
    title: 'Modular Brand Identity — Concept System',
    category: 'Branding & Graphic Design',
    projectType: 'Concept / Demonstration Project',
    status: 'Concept Study',
    isConcept: true,
    shortDescription:
      'A visual identity exploration demonstrating logo construction, color systems, typography pairing, and digital application mockups.',
    overview:
      'Built as an internal branding exercise, this concept illustrates how a single geometric visual system scales cleanly across websites, stationery, and social media avatars.',
    objective:
      'Demonstrate practical brand guidelines that stay consistent whether applied to a tiny app icon or a full-width presentation cover.',
    contribution: [
      'Primary wordmark and compact symbol concepts.',
      'Structured primary, secondary, and soft surface color palette.',
      'Typography scale and usage rules for digital communication.',
    ],
    process: [
      'Explored geometric proportions and legibility at small sizes.',
      'Tested color contrast pairings for accessibility and visual clarity.',
      'Applied the system across sample digital headers, cards, and social tiles.',
    ],
    tools: ['Adobe Illustrator', 'Photoshop', 'Figma'],
    outcome:
      'A cohesive concept brand kit showcasing how deliberate visual rules create immediate consistency.',
    accentGradient: 'linear-gradient(135deg, #6B2FA0 0%, #E83E9B 100%)',
    accentColor: '#E83E9B',
    mockupType: 'branding',
    gallery: [
      {
        label: 'Identity Grid & Mark',
        caption: 'Geometric mark exploration with clear space proportions.',
        variant: 'primary',
      },
      {
        label: 'Color & Surface System',
        caption: 'Balanced palette pairing deep indigo, violet, and soft neutral tints.',
        variant: 'secondary',
      },
      {
        label: 'Digital Collateral Preview',
        caption: 'Sample slide cover and profile avatar applications.',
        variant: 'detail',
      },
    ],
  },
  {
    id: 'proj-5',
    slug: 'concept-social-media-campaign-kit',
    title: 'Social Media Launch — Concept Campaign Kit',
    category: 'Branding & Graphic Design',
    projectType: 'Concept / Demonstration Project',
    status: 'Concept Study',
    isConcept: true,
    shortDescription:
      'A cohesive set of modular carousel templates, story frames, and announcement graphics designed for repeatable social publishing.',
    overview:
      'This demonstration campaign explores how a structured template kit helps teams publish consistent educational and promotional posts without starting from scratch every time.',
    objective:
      'Balance bold, readable headlines with flexible image and text zones suited for square feeds, vertical carousels, and stories.',
    contribution: [
      'Multi-slide carousel layout system with clear reading rhythm.',
      'Story and announcement variants for quick event or feature updates.',
      'Reusable typography and spacing specifications for fast adaptation.',
    ],
    process: [
      'Mapped common content types: announcement, checklist, visual tip, and CTA.',
      'Created flexible grid frames maintaining safe margins for mobile UI chrome.',
      'Verified text legibility at thumbnail and full-screen phone sizes.',
    ],
    tools: ['Adobe Photoshop', 'Illustrator', 'Canva / Figma Templates'],
    outcome:
      'A practical concept campaign kit illustrating repeatable visual consistency across social formats.',
    accentGradient: 'linear-gradient(135deg, #D9308B 0%, #8B3EA8 100%)',
    accentColor: '#D9308B',
    mockupType: 'campaign',
    gallery: [
      {
        label: 'Carousel Cover System',
        caption: 'High-contrast opening slides built to stop scrolling cleanly.',
        variant: 'primary',
      },
      {
        label: 'Educational Breakdown Slides',
        caption: 'Clear hierarchy separating main points from supporting details.',
        variant: 'secondary',
      },
      {
        label: 'Vertical Story Adaptations',
        caption: '9:16 layout variants respecting platform safe areas.',
        variant: 'detail',
      },
    ],
  },
  {
    id: 'proj-6',
    slug: 'concept-ai-workflow-promo-video',
    title: 'Product Explainer — Concept Promo Video',
    category: 'Video & Motion Graphics',
    projectType: 'Concept / Demonstration Project',
    status: 'Concept Study',
    isConcept: true,
    shortDescription:
      'A short-form motion graphics concept demonstrating kinetic typography, clean transitions, and structured product storytelling.',
    overview:
      'Designed as a demonstration of our video and motion capabilities, this concept walks through how a digital product or AI workflow can be introduced clearly in under a minute.',
    objective:
      'Translate abstract software features into concise, readable visual beats paced for both web landing pages and social feeds.',
    contribution: [
      'Storyboard outline and visual pacing structure.',
      'Kinetic title cards and clean UI callout animations.',
      'Aspect-ratio framing planned for both landscape and vertical viewing.',
    ],
    process: [
      'Drafted a concise problem → solution → action visual sequence.',
      'Designed clean vector frames matching a cohesive brand palette.',
      'Synchronized motion transitions with on-screen caption readability.',
    ],
    tools: ['After Effects', 'Premiere Pro', 'Illustrator'],
    outcome:
      'A structured motion graphics framework showing how concise animation clarifies product messaging.',
    accentGradient: 'linear-gradient(135deg, #1E293B 0%, #4A2FA8 100%)',
    accentColor: '#4A2FA8',
    mockupType: 'video',
    gallery: [
      {
        label: 'Opening Title Frame',
        caption: 'Bold geometric typography set over a clean directional gradient.',
        variant: 'primary',
      },
      {
        label: 'Feature Callout Sequence',
        caption: 'Simplified interface highlights paired with short kinetic labels.',
        variant: 'secondary',
      },
      {
        label: 'Closing Action Frame',
        caption: 'Clear end card directing viewers to learn more or enquire.',
        variant: 'detail',
      },
    ],
  },
];
