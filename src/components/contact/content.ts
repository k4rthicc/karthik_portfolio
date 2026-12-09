import {person} from '@/content/site';

/** Every word in the contact section. The address and links come from src/content/site.ts. */
export const EMAIL = person.email;

export const CONTACT = {
  tag: 'Open to AI Product Manager roles',
  headline: {first: 'Let’s build what', lead: 'identity needs ', accent: 'next', tail: '.'},
  lede: 'Hiring an AI PM for security, identity or enterprise AI? Tell me what you’re building and the problem nobody has solved yet.',
  rating: {score: '500+', note: 'enterprise applications worked across'},
  avatars: [
    {initials: 'AI', from: '#9fb0ff', to: '#2f4bf0'},
    {initials: 'ID', from: '#7f8fe8', to: '#1d2a99'},
    {initials: 'PM', from: '#c4ccff', to: '#3a4fd8'},
  ],
  cta: {label: 'Start a conversation', href: `mailto:${EMAIL}?subject=Let%E2%80%99s%20talk`},

  // TBD: city and time zone drive the "Replying today" line and the live postmark. Set them to yours.
  brand: {name: person.name, tagline: 'AI · Identity · Product', city: 'India', timeZone: 'Asia/Kolkata'},
  columns: [
    {
      title: 'Work',
      links: [
        {label: 'Case studies', href: '/projects'},
        {label: 'Journey', href: '/#journey'},
        {label: 'Skills', href: '/#skills'},
      ],
    },
    {
      title: 'Writing',
      links: [
        {label: 'Teardowns', href: '/writing#thinking'},
        {label: 'Essays', href: '/writing#essays'},
        {label: 'Newsletter', href: '#contact', soon: true},
      ],
    },
    {
      title: 'Elsewhere',
      links: [
        {label: 'LinkedIn', href: person.linkedin},
        {label: 'GitHub', href: person.github},
        {label: 'Résumé', href: person.resume},
      ],
    },
  ],
  copyright: `© ${new Date().getFullYear()} ${person.name} · Built with Next.js`,

  panel: {kicker: 'Write to Karthik', reply: 'usually within a day'},
  postcard: {
    title: 'Field notes',
    note: 'Once a month: what I’m learning building AI for identity security.',
    placeholder: 'you@company.com',
    done: 'You’re on the list. First note soon.',
    invalid: 'That address looks a little off.',
  },
  socials: [
    {label: 'LinkedIn', href: person.linkedin},
    {label: 'GitHub', href: person.github},
    {label: 'Email', href: `mailto:${person.email}`},
  ],

  /** The giant word, one entry per line. */
  word: ['Drop', 'a line.'],
};

export type ContactLink = {label: string; href: string; soon?: boolean; top?: boolean};
