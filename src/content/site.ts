/**
 * Everything the Sections say. Edit here; pages only lay it out.
 * Items marked TODO(dereck) are placeholders or guesses to confirm.
 */

export type SectionId = "now" | "projects" | "writing" | "journey" | "recs" | "socials";
export type Section = { id: SectionId; href: `/${SectionId}`; title: string; blurb: string };

/** In Cup order: Cup 1 is `now`. */
export const SECTIONS: Section[] = [
  { id: "now", href: "/now", title: "now", blurb: "What I'm building these days." },
  { id: "projects", href: "/projects", title: "projects", blurb: "Things I've built to help people." },
  { id: "writing", href: "/writing", title: "writing", blurb: "Notes on React, CSS and keeping things simple." },
  { id: "journey", href: "/journey", title: "journey", blurb: "How I got here." },
  { id: "recs", href: "/recs", title: "recs", blurb: "Whiskey, golf courses, gear and books." },
  { id: "socials", href: "/socials", title: "socials", blurb: "Where else to find me." },
];

export const INTRO = {
  name: "Dereck Quock",
  greeting: "what's good!",
  line: "i love building things that help people.",
};

export const NOW = {
  lead: "I'm building Lighthouse at Good Quests Company.",
  body: [
    "Lighthouse is an AI daily guidance app that pairs Bible-based devotionals with daily verses and prayer prompts. I've been on it since March 2026.",
    "Outside of that I help my church build apps with Echo Labs, and I'm a faith-driven family man who loves golf and a whiskey neat.",
  ],
  // TODO(dereck): add a link to Lighthouse, and say whether Seedling (on your GitHub bio) is the same project.
  links: [{ label: "Echo Labs on GitHub", href: "https://github.com/echo-labs-team" }],
};

export type Project = { name: string; href?: string; group: string; summary: string; tech: string[] };

export const PROJECTS: Project[] = [
  {
    name: "Lighthouse",
    group: "Now",
    summary: "AI daily guidance: Bible-based devotionals, daily verses and prayer prompts. Built at Good Quests Company.",
    tech: [], // TODO(dereck): link and stack
  },
  {
    name: "Fantasy Football Helper",
    href: "https://keepers.vercel.app/",
    group: "Personal",
    summary:
      "Shows which keepers each manager in my fantasy league can select next season, using our custom rules. It also finds the highest scoring roster and bench each week, so we know who to pay out.",
    tech: ["Next.js", "Sleeper API", "React Query"],
  },
  {
    name: "Harana Events",
    href: "https://www.haranaevents.com/",
    group: "Personal",
    summary: "A website for my wife and her friends' wedding coordination business, so they can market to couples.",
    tech: ["Next.js", "Tailwind CSS", "Notion API"],
  },
  {
    name: "Wedding Website",
    href: "https://github.com/dereckquock/derteems",
    group: "Personal",
    summary: "Our mobile-first wedding site: details, engagement photos and RSVPs, with Google Sheets as the database.",
    tech: ["Gatsby", "Reach UI", "Netlify Forms"],
  },
  {
    name: "Echo App",
    href: "https://github.com/echo-labs-team/the-resonance-project",
    group: "Echo.Church",
    summary: "A React Native app that lets people interact with the church.",
    tech: ["React Native", "Expo", "React Navigation", "Reanimated"],
  },
  {
    name: "Automatic expense reporting",
    group: "Hackathons",
    summary: "A hacked version of the PayPal app that creates an expense report from a transaction, using OCR and NLP on the receipt.",
    tech: ["React Native", "wit.ai"],
  },
  {
    name: "Image-prefilled invoicing",
    group: "Hackathons",
    summary: "Create an invoice from a photo of the item, then send it by email, link, QR code or Messenger.",
    tech: ["React", "Google Cloud Vision"],
  },
];

export type Stop = { place: string; role: string; when: string; story: string };

/** Oldest first; Journey reads like playing through a round. */
export const JOURNEY: { intro: string; stops: Stop[] } = {
  intro: "I'm a software engineer from the Bay Area, with 10+ years building web and mobile products.",
  stops: [
    {
      place: "Cal Poly, San Luis Obispo",
      role: "Computer Engineering",
      when: "2007 – 2012",
      story:
        "I studied computer engineering and fell in love with web development after taking a software engineering tech elective. Building robots was fun, but I've always been passionate about crafting enjoyable user experiences.",
    },
    {
      place: "PayPal",
      role: "Software Engineer", // TODO(dereck): title
      when: "", // TODO(dereck): years
      story: "I started my career at PayPal and became fascinated with the payments space and enabling commerce all over the globe.",
    },
    {
      place: "Alto Pharmacy",
      role: "Software Engineer, Providers team", // TODO(dereck): title
      when: "", // TODO(dereck): years
      story:
        "My wife works in healthcare, and I wanted to join her in trying to better the lives of others. On the Providers team I focused on React, React Native, GraphQL and TypeScript.",
    },
    {
      place: "Good Quests Company",
      role: "Building Lighthouse",
      when: "2026 – now",
      story: "Building an AI daily guidance app that helps people start their day in scripture and prayer.",
    },
  ],
};

export type RecList = { title: string; items: { name: string; note?: string; href?: string }[] };

// TODO(dereck): these lists are empty on purpose. I didn't want to invent your taste.
export const RECS: RecList[] = [
  { title: "whiskey", items: [] },
  { title: "golf courses", items: [] },
  { title: "gear", items: [] },
  { title: "books", items: [] },
];

export const SOCIALS = [
  { label: "GitHub", handle: "dereckquock", href: "https://github.com/dereckquock" },
  { label: "LinkedIn", handle: "in/dereckquock", href: "https://www.linkedin.com/in/dereckquock/" },
  { label: "Twitter", handle: "@dereckquock", href: "https://twitter.com/dereckquock" },
];
