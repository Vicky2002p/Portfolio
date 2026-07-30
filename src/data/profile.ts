import { Fact, SocialLink } from '@/types';

export const profile = {
  name: 'Vihvek Patel',
  role: 'Full-stack developer',
  company: 'Mednow',
  location: 'Toronto',
  email: 'v.patel.formal@gmail.com',

  /** Hero headline. The middle line is set in italic display type. */
  headline: ['I build', 'useful software,', 'end to end.'] as const,
  headlineAccentIndex: 1,
  headlineAccentWord: 'useful',

  lead:
    'React on the front, Python and SQL underneath. Shipping production systems at a pharmacy-tech company — and side projects that actually get finished.',

  about: [
    "I'm Vihvek. I write software for a living — and occasionally, software that works on the first try. At Mednow, my first real job, I learned the difference between code that runs on my laptop and code that survives thousands of pharmacy customers. They are not the same thing. Nobody mentions this in school.",
    'I like owning the whole problem — schema, API, interface, deploy. When something breaks at 4pm on a Friday, I\'m the one who actually enjoys finding out why. My friends describe this trait as "concerning." My manager describes it as "useful."',
  ],

  invite:
    'Open to full-time roles, freelance work, or a spirited debate about tabs versus spaces. I answer email faster than my tickets.',

  colophon: 'three colors, one feather, zero templates',
} as const;

export const facts: Fact[] = [
  { label: 'Currently', value: 'Building production features at Mednow' },
  { label: 'Learning', value: 'Whatever the next problem demands — lately: real-time systems' },
  { label: 'Also', value: 'Fixing bugs I wrote six months ago with complete confidence' },
];

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/vicky2002p' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vivek-patel-491458223/' },
];
