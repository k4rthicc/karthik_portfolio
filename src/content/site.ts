/**
 * Every word on the home page, in one place. Edit here, not in the components.
 *
 * Anything marked `TBD:` renders as a dashed "to add" chip on the page, so it is obvious what
 * still needs a real value. Lines marked DRAFT below are written from the brief: check that
 * every one of them is true before you publish.
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://karthikanand.dev'; // TBD: your real domain

export const person = {
  name: 'Karthik Anand',
  first: 'Karthik',
  initials: 'KA',
  role: 'IAM Engineer at NCS Group',
  goal: 'Future AI Product Manager · Identity Security & Enterprise AI',
  // PLACEHOLDERS: replace with your real addresses before publishing.
  email: 'karthik.anand@example.com',
  linkedin: 'https://www.linkedin.com/in/your-handle',
  github: 'https://github.com/your-handle',
  resume: '/resume.pdf', // put your PDF at public/resume.pdf
};

export const nav = [
  {label: 'Work', href: '/#work'},
  {label: 'Thinking', href: '/#thinking'},
  {label: 'Journey', href: '/#journey'},
  {label: 'Writing', href: '/writing'},
];

export const hero = {
  kicker: 'IAM Engineer → AI Product Manager',
  headline: 'Turning security problems into AI products.',
  sub: 'IAM Engineer building AI-powered solutions that improve security operations, reduce friction, and scale enterprise identity governance.',
  ctas: [
    {label: 'View projects', href: '/#work', kind: 'primary'},
    {label: 'Download résumé', href: '/resume.pdf', kind: 'ghost', download: true},
    {label: 'Let’s connect', href: '/#contact', kind: 'ghost'},
  ],
};

/** Names set as wordmarks in different faces, like a press strip. Plain text, not logos. */
export const strip = {
  label: 'Experience across',
  items: [
    {name: 'NCS Group', font: 'font-display font-black tracking-[-0.03em]'},
    {name: 'Kaval', font: 'font-serif italic'},
    {name: 'ASHOK LEYLAND', font: 'font-wide tracking-[0.06em]'},
    {name: 'Solize', font: 'font-display font-medium italic'},
    {name: 'VIT', font: 'font-mono tracking-[0.08em]'},
    {name: 'Microsoft Innovations Club', font: 'font-serif'},
  ],
};

/** Impact numbers. Every one is from the brief; keep them that way. */
export const kpis = [
  {value: 70, prefix: '~', suffix: '%', label: 'routine tickets removed', context: 'AI UAM Operations Copilot'},
  {value: 5, prefix: '~', suffix: ' hrs', label: 'analyst time saved per day', context: 'AI UAM Operations Copilot'},
  {value: 500, suffix: '+', label: 'enterprise applications', context: 'IAM at NCS Group'},
  {value: 70, suffix: '+', label: 'E-Cell members, from 4', context: 'Co-founder, VIT'},
  {value: 200, prefix: '₹', suffix: 'K+', label: 'ticket revenue generated', context: 'Entrepreneurship Cell'},
  {value: 250, suffix: '+', label: 'students in CTFs organised', context: 'Head of Cybersecurity'},
];

/** About: the story, one beat per step. DRAFT copy: check each line is true. */
export const story = {
  kicker: 'About',
  title: ['An engineer who keeps', 'asking ', 'why', '.'],
  intro:
    'I work where security meets the people who have to live with it. Every step so far has pushed me from fixing access problems towards deciding which problems are worth fixing.',
  steps: [
    {k: 'PhishShield', t: 'Where it started', d: 'An early anti-phishing project that showed me the hardest part of security is people, not code.'},
    {k: 'AI interest', t: 'The pull', d: 'Machine learning stopped being a course and became the lens I looked at every security problem through.'},
    {k: 'VIT', t: 'The base', d: 'Engineering at VIT: the technical ground I still build on.'},
    {k: 'Leadership', t: 'Building teams', d: 'Co-founded the Entrepreneurship Cell (4 → 70+ members) and led the Cybersecurity department.'},
    {k: 'Internships', t: 'Product thinking', d: 'Freight data at Ashok Leyland, segmentation and ROI at Solize: learning to prioritise with evidence.'},
    {k: 'NCS · IAM', t: 'Enterprise scale', d: 'SailPoint IdentityIQ, access governance and onboarding across 500+ enterprise applications.'},
    {k: 'AI Copilot', t: 'First product', d: 'Built an AI copilot for UAM operations that removed ~70% of routine tickets.'},
    {k: 'Product', t: 'Next', d: 'Heading for AI product management in identity security and enterprise AI.'},
  ],
};

/** The drawn journey (the page's scroll moment). One stop per leg end. */
export const journey = {
  kicker: 'Journey',
  title: 'Six stops, one line.',
  stops: [
    {
      id: 'vit',
      place: 'VIT',
      role: 'Engineering · E-Cell co-founder · Head of Cybersecurity',
      readout: '4 → 70+ members',
      body: 'Co-founded the Entrepreneurship Cell, grew it from 4 to 70+ members and ₹200,000+ in ticket revenue; ran CTFs for 250+ students.',
    },
    {
      id: 'ashok',
      place: 'Ashok Leyland',
      role: 'Intern · Data & strategy',
      readout: '13 yrs → 6 of 56',
      body: 'Analysed 13 years of freight data and narrowed 56 commodity segments to 6 priority segments.',
    },
    {
      id: 'solize',
      place: 'Solize',
      role: 'Intern · Product strategy',
      readout: '8 → 4 priorities',
      body: 'Customer segmentation, competitor benchmarking and ROI analysis that cut 8 candidate features to 4 strategic priorities.',
    },
    {
      id: 'ncs',
      place: 'NCS Group',
      role: 'Identity & Access Management Engineer',
      readout: '500+ apps',
      body: 'SailPoint IdentityIQ, application onboarding and access governance across 500+ enterprise apps. Led IAM teams and resolved critical production issues.',
    },
    {
      id: 'kaval',
      place: 'Kaval',
      role: 'Founding team member',
      readout: 'Day-one team',
      body: 'Building for scale and owning product decisions from idea to execution.',
    },
    {
      id: 'next',
      place: 'AI Product Manager',
      role: 'Next',
      readout: 'Identity × AI',
      body: 'Product leadership in cybersecurity, identity security and enterprise AI.',
    },
  ],
};

export const skills = [
  {group: 'Product', items: ['Product strategy', 'Roadmapping', 'Customer discovery', 'Metrics', 'Prioritisation']},
  {group: 'AI', items: ['Agents', 'LLMs', 'RAG', 'Prompt engineering', 'Automation']},
  {group: 'Cybersecurity', items: ['IAM', 'SailPoint IdentityIQ', 'Identity governance', 'Access control', 'Active Directory', 'LDAP']},
  {group: 'Technical', items: ['Python', 'SQL', 'APIs', 'PowerShell', 'JDBC & web-services connectors']},
];

export const branding = {
  lead: 'Building at the intersection of AI, ',
  accent: 'Identity',
  tail: ', and Product.',
  note: 'Security teams don’t need more alerts. They need products that make the right action the easy one.',
};

export const sections = {
  impact: {kicker: 'Impact', title: 'Numbers I can stand behind.'},
  work: {
    kicker: 'Work',
    title: 'Case studies',
    intro: 'Six AI and automation products from identity operations. Each one starts from a problem analysts kept hitting.',
  },
  thinking: {
    kicker: 'Product thinking',
    title: 'Teardowns & analyses',
    intro: 'How I take security products apart: who they’re for, where adoption breaks, and what I’d build next.',
  },
  writing: {kicker: 'Writing', title: 'Notes from the build', intro: 'Essays on AI, identity and product.'},
  skills: {kicker: 'Skills', title: 'What I bring to the table.'},
};
