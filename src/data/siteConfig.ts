export interface NavItem {
  label: string;
  path: string;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  handle: string;
  isPlaceholder: boolean;
}

export const siteConfig = {
  /**
   * All agency identity details below are tentative placeholders.
   * Update them here once finalized — every page reads from this file.
   */
  agencyName: 'Studio Four',
  agencyNameNote: 'Tentative Name',
  shortMark: 'S4',
  tagline: 'Independent Digital Services Team',
  locationLabel: 'Remote-First · [City, Country]',
  availabilityLabel: 'Accepting New Enquiries',
  hero: {
    headlineLine1: 'Your Ideas.',
    headlineLine2: 'Our Expertise.',
    headlineLine3: "Let's Build",
    headlineLine4: 'Something Great.',
    supportingCopy:
      'We are an independent digital services team helping businesses transform ideas into meaningful digital experiences through technology, design and creative solutions.',
    agencyIntro:
      'An independent team of four bringing together different skills, perspectives and ideas to create solutions for businesses.',
    primaryCta: { label: 'Explore Our Work', path: '/work' },
    secondaryCta: { label: 'Start a Project', path: '/contact' },
  },
  homeIntro: {
    heading: 'A Little About Us',
    paragraphs: [
      'We are a collaborative team of four individuals with an interest in technology, design and digital innovation. We work together to help businesses establish their digital presence, improve their communication and bring their ideas to life.',
      "Our approach combines creativity, technical execution and collaborative problem-solving. Every project begins with understanding the client's requirements and ends with a solution built around their objectives.",
    ],
    ctaLabel: 'Learn More About Us',
    ctaPath: '/about',
  },
  finalCta: {
    heading: 'Have a Project in Mind?',
    supportingCopy:
      "Whether you have a clear plan or just an initial idea, we'd love to hear about it. Tell us what you're looking to build, and let's discuss how we can help.",
    ctaLabel: 'Start a Conversation',
    ctaPath: '/contact',
  },
  contact: {
    email: 'hello@agency-placeholder.example',
    emailIsPlaceholder: true,
    phone: '+00 00000 00000 [Placeholder]',
    phoneIsPlaceholder: true,
    responseNote: 'We aim to respond to all genuine enquiries as promptly as possible.',
    /**
     * Configure a real backend endpoint via Vite env variable:
     * VITE_CONTACT_ENDPOINT=https://your-api.example/enquiries
     * When unset, the form validates completely and clearly informs the user
     * that backend delivery is not yet connected (no fake success state).
     */
    endpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '',
    budgetOptions: [
      'Not sure yet — let us discuss',
      'Under $1,000 [Configurable]',
      '$1,000 – $3,000 [Configurable]',
      '$3,000 – $7,500 [Configurable]',
      '$7,500+ [Configurable]',
    ],
    communicationMethods: [
      'Email',
      'Video Call',
      'Phone Call',
      'Messaging App',
    ],
  },
  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://instagram.com/',
      handle: '@agency.placeholder',
      isPlaceholder: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com/',
      handle: 'linkedin.com/company/placeholder',
      isPlaceholder: true,
    },
    {
      id: 'behance',
      label: 'Behance',
      url: 'https://behance.net/',
      handle: 'behance.net/placeholder',
      isPlaceholder: true,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      url: 'https://youtube.com/',
      handle: 'youtube.com/@placeholder',
      isPlaceholder: true,
    },
  ] as SocialLink[],
  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Our Work', path: '/work' },
    { label: 'Our Team', path: '/team' },
    { label: 'Contact', path: '/contact' },
  ] as NavItem[],
  ctaNav: {
    label: 'Start a Project',
    path: '/contact',
  },
  footerNote:
    'All agency details, service scopes, pricing brackets, and showcase items are currently tentative placeholders and are kept easy to update as our team finalizes its offerings.',
};
