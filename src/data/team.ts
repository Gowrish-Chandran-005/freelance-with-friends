export interface TeamMember {
  id: string;
  slotLabel: string;
  fullName: string;
  role: string;
  isPlaceholder: boolean;
  shortBio: string;
  technicalSkills: string[];
  creativeSkills: string[];
  responsibilities: string[];
  linkedinUrl: string;
  portfolioUrl: string;
  accentColor: string;
  accentBg: string;
  initials: string;
}

/**
 * Editable profiles for the four-member team.
 * Do not invent professional experience, degrees, or past employers.
 * Update each member's details directly here.
 */
export const teamMembers: TeamMember[] = [
  {
    id: 'gowrish',
    slotLabel: 'Member 01',
    fullName: 'Gowrish',
    role: 'Design & Creative Direction',
    isPlaceholder: false,
    shortBio:
      'Focuses on visual identity, UI/UX design direction, layout systems, and graphic communication across brand and digital projects.',
    technicalSkills: ['Interface Prototyping', 'Design Systems', 'Responsive Layout Planning'],
    creativeSkills: ['Brand Direction', 'Graphic Design', 'Visual Storytelling', 'Typography'],
    responsibilities: [
      'Visual direction and design consistency across projects',
      'Website and application UI/UX concepts',
      'Brand identity assets and promotional creatives',
    ],
    linkedinUrl: '',
    portfolioUrl: '',
    accentColor: '#4A2FA8',
    accentBg: 'linear-gradient(160deg, #5B3FC4 0%, #312382 100%)',
    initials: 'GW',
  },
  {
    id: 'member-02',
    slotLabel: 'Member 02',
    fullName: 'Member 02 [Placeholder]',
    role: 'Development',
    isPlaceholder: true,
    shortBio:
      'Profile placeholder for the team member focused on front-end and full-stack web development, responsive implementation, and code quality.',
    technicalSkills: ['Web Development [Update]', 'Frontend Architecture [Update]', 'API Integration [Update]'],
    creativeSkills: ['Interaction Polish [Update]', 'Component Structuring [Update]'],
    responsibilities: [
      'Building responsive websites and web applications',
      'Implementing interactive components and forms',
      'Testing performance and cross-device compatibility',
    ],
    linkedinUrl: '',
    portfolioUrl: '',
    accentColor: '#1E3A8A',
    accentBg: 'linear-gradient(160deg, #2B59C3 0%, #162E6E 100%)',
    initials: 'M2',
  },
  {
    id: 'member-03',
    slotLabel: 'Member 03',
    fullName: 'Member 03 [Placeholder]',
    role: 'Technology & Solutions',
    isPlaceholder: true,
    shortBio:
      'Profile placeholder for the team member focused on technical workflows, automation, AI integrations, and custom digital problem-solving.',
    technicalSkills: ['Workflow Automation [Update]', 'AI Integration [Update]', 'Software Solutions [Update]'],
    creativeSkills: ['Systems Thinking [Update]', 'Solution Mapping [Update]'],
    responsibilities: [
      'Evaluating technical approaches and tooling',
      'Building automation and AI-assisted solutions',
      'Technical documentation and deployment planning',
    ],
    linkedinUrl: '',
    portfolioUrl: '',
    accentColor: '#6B2FA0',
    accentBg: 'linear-gradient(160deg, #8B3EA8 0%, #4E2278 100%)',
    initials: 'M3',
  },
  {
    id: 'member-04',
    slotLabel: 'Member 04',
    fullName: 'Member 04 [Placeholder]',
    role: 'Creative & Operations',
    isPlaceholder: true,
    shortBio:
      'Profile placeholder for the team member supporting video editing, motion graphics, project coordination, and client communication.',
    technicalSkills: ['Video Editing [Update]', 'Project Coordination [Update]', 'Content Delivery [Update]'],
    creativeSkills: ['Motion Graphics [Update]', 'Social Content [Update]', 'Communication [Update]'],
    responsibilities: [
      'Short-form and promotional video editing support',
      'Timeline coordination and deliverable tracking',
      'Client communication and handover organization',
    ],
    linkedinUrl: '',
    portfolioUrl: '',
    accentColor: '#D9308B',
    accentBg: 'linear-gradient(160deg, #E83E9B 0%, #8E1F63 100%)',
    initials: 'M4',
  },
];
