/**
 * Everything the Sections say. Edit here; pages only lay it out.
 * Items marked TODO(dereck) are placeholders or guesses to confirm.
 */

export type SectionId = 'now' | 'projects' | 'writing' | 'journey' | 'bag';
export type Section = {
  id: SectionId;
  href: `/${SectionId}`;
  title: string;
  blurb: string;
};

/** In Cup order: Cup 1 is `now`. */
export const SECTIONS: Section[] = [
  {
    id: 'now',
    href: '/now',
    title: 'now',
    blurb: "What I'm building these days.",
  },
  {
    id: 'projects',
    href: '/projects',
    title: 'projects',
    blurb: "Things I've built to help people.",
  },
  {
    id: 'writing',
    href: '/writing',
    title: 'writing',
    blurb: 'Notes on dev, life, and keeping things simple.',
  },
  {
    id: 'journey',
    href: '/journey',
    title: 'journey',
    blurb: 'How I got here.',
  },
  {
    id: 'bag',
    href: '/bag',
    title: 'bag',
    blurb: 'things i keep around',
  },
];

export const INTRO = {
  name: 'dereck quock',
  greeting: '🙌 dereck here!',
  line: 'i love building things that help people.',
};

export const NOW = {
  lead: "I'm building Lighthouse at Good Quests Company.",
  body: [
    "Lighthouse is an AI daily guidance app that gives you personalized devotionals, scripture, prayer, and a space to explore faith and meaning with friends. It's like having a mentor/counselor who's your close friend with you all the time. I've been working on Lighthouse since March 2026.",
    'Outside of that, my wife, daughter, and dog keep me busy 😅 but I try to golf when I can.',
  ],
  links: [{ label: 'Lighthouse', href: 'https://lighthouseapp.so' }],
};

export type Project = {
  name: string;
  href?: string;
  group: string;
  summary: string;
  tech: string[];
};

export const PROJECTS: Project[] = [
  {
    name: 'Lighthouse',
    href: 'https://lighthouseapp.so',
    group: 'Now',
    summary:
      'AI daily guidance: personalized devotionals, prayer, scripture, and a space to explore faith and meaning with friends.',
    tech: [
      'React Native',
      'Expo',
      'Expo Router',
      'TypeScript',
      'NativeWind',
      'React Query',
      'Zustand',
      'Reanimated',
      'Supabase',
      'RevenueCat',
    ],
  },
  {
    name: 'Fantasy Football Helper',
    href: 'https://keepers.vercel.app/',
    group: 'Personal',
    summary:
      'Shows which keepers each manager in my fantasy league can select next season, and at what cost, using our custom rules. It also finds the highest scoring roster and bench each week, so we know who to pay out.',
    tech: ['Next.js', 'Sleeper API', 'React Query'],
  },
  {
    name: 'Harana Events',
    group: 'Personal',
    summary:
      "A website for my wife and her friends' wedding coordination business, so they can market to couples and manage weddings they were coordinating.",
    tech: ['Next.js', 'Tailwind CSS', 'Notion API'],
  },
  {
    name: 'Wedding Website',
    href: 'https://github.com/dereckquock/derteems',
    group: 'Personal',
    summary:
      'Our mobile-first wedding site: details, engagement photos and RSVPs, with Google Sheets as the database.',
    tech: ['Gatsby', 'Reach UI', 'Netlify Forms'],
  },
  {
    name: 'Echo App',
    href: 'https://github.com/echo-labs-team/the-resonance-project',
    group: 'Echo.Church',
    summary: 'A React Native app that lets people interact with the church.',
    tech: ['React Native', 'Expo', 'React Navigation', 'Reanimated'],
  },
  {
    name: 'Leverage OpenAI API for finding info in chat threads in internal Alto platform',
    group: 'Hackathons',
    summary:
      'Used OpenAI API to search chat threads for specific data, summarize things, and provide actions.',
    tech: ['OpenAI'],
  },
  {
    name: 'Migrate Ruby on Rails backend to GraphQL',
    group: 'Hackathons',
    summary:
      'Spun up a GraphQL server on top of the existing Ruby on Rails Alto backend, then leveraged that GraphQL server for an existing app to show speed of querying data',
    tech: ['GraphQL'],
  },
  {
    name: 'Automatic expense reporting',
    group: 'Hackathons',
    summary:
      'A hacked version of the PayPal app that creates an expense report from a transaction, using OCR and NLP on the receipt.',
    tech: ['React Native', 'wit.ai'],
  },
  {
    name: 'Image-prefilled invoicing',
    group: 'Hackathons',
    summary:
      'Create an invoice from a photo of the item, then send it by email, link, QR code or Messenger.',
    tech: ['React', 'Google Cloud Vision'],
  },
];

export type Stop = { place: string; role: string; when: string; story: string };

/** Oldest first; Journey reads like playing through a round. */
export const JOURNEY: { intro: string; stops: Stop[] } = {
  intro:
    "I'm a software engineer from the Bay Area, with 10+ years building web and mobile products.",
  stops: [
    {
      place: 'Cal Poly, San Luis Obispo',
      role: 'Computer Engineering',
      when: '2007 - 2012',
      story:
        "I studied computer engineering and fell in love with web development after taking a software engineering tech elective. Building robots was fun, but I've always been passionate about crafting enjoyable user experiences.",
    },
    {
      place: 'Facebook',
      role: 'Application Engineer',
      when: '2011 - 2011',
      story: 'I helped develop internal web applications.',
    },
    {
      place: 'PayPal',
      role: 'Staff Engineer',
      when: '2012 - 2021',
      story:
        'I started my career at PayPal and became fascinated with the payments space and enabling commerce all over the globe.',
    },
    {
      place: 'Alto Pharmacy',
      role: 'Senior Software Engineer',
      when: '2021 - 2024',
      story:
        'My wife works in healthcare, and I wanted to join her in trying to better the lives of others. On the Providers team, multiple Patients teams, and the Platform Engineering team, I focused on React, React Native, TypeScript, and Ruby on Rails.',
    },
    {
      place: 'Good Quests Company',
      role: 'Building Lighthouse',
      when: '2026 - now',
      story:
        'Building an AI daily guidance app that helps people start their day in scripture and prayer.',
    },
  ],
};

export type BagItem = { name: string; note?: string; href?: string };
export type BagList = {
  title: string;
  /** A pocket that has its own page instead of an inline list. */
  href?: string;
  items: BagItem[];
};

// TODO(dereck): these lists are empty on purpose. I didn't want to invent your taste.
export const BAG: BagList[] = [
  { title: 'golf', items: [] },
  { title: 'baby gear', items: [] },
  { title: 'music', items: [] },
  { title: 'coffee', items: [] },
  { title: 'beer', items: [] },
  { title: 'food', items: [] },
  { title: 'tech', href: '/uses', items: [] },
];

/** The /uses page, after uses.tech: what I work with, grouped by kind. */
export const USES: { title: string; items: BagItem[] }[] = [
  { title: 'editor + terminal', items: [] },
  { title: 'hardware', items: [] },
  { title: 'desktop apps', items: [] },
  { title: 'phone apps', items: [] },
  { title: 'desk', items: [] },
];
