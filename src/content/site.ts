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
    blurb: "what i'm building these days",
  },
  {
    id: 'projects',
    href: '/projects',
    title: 'projects',
    blurb: "things i've built to help people",
  },
  {
    id: 'writing',
    href: '/writing',
    title: 'writing',
    blurb: 'notes on dev, life, and keeping things simple',
  },
  {
    id: 'journey',
    href: '/journey',
    title: 'journey',
    blurb: 'how i got here',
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
  /** Pins to render on a map under this pocket's list. */
  spots?: MapSpot[];
  /** Also list the pins as links under the map. */
  spotList?: boolean;
};

export type MapSpot = {
  name: string;
  city: string;
  lat: number;
  lng: number;
  href?: string;
};

const YELP = 'https://www.yelp.com/biz/';
/** One pin per shop. Multi-location shops use the location I actually go to. */
export const COFFEE_SPOTS: MapSpot[] = [
  {
    name: '1 Oz Coffee',
    city: 'Santa Clara',
    lat: 37.40315,
    lng: -121.98121,
    href: YELP + '1-oz-coffee-santa-clara-2',
  },
  {
    name: 'Academic Coffee',
    city: 'San Jose',
    lat: 37.32912,
    lng: -121.88409,
    href: YELP + 'academic-coffee-san-jose-3',
  },
  {
    name: 'Barefoot Coffee',
    city: 'Campbell',
    lat: 37.29086,
    lng: -121.93204,
    href: YELP + 'barefoot-coffee-campbell-campbell-2',
  },
  {
    name: 'Blvd Coffee',
    city: 'San Jose',
    lat: 37.24927,
    lng: -121.84468,
    href: YELP + 'blvd-coffee-san-jose-2',
  },
  {
    name: 'Chromatic Coffee',
    city: 'San Jose',
    lat: 37.32024,
    lng: -121.90795,
    href: YELP + 'chromatic-coffee-san-jose-4',
  },
  {
    name: 'Cowboy Coffee',
    city: 'Sunnyvale',
    lat: 37.38104,
    lng: -121.99885,
    href: YELP + 'cowboy-coffee-sunnyvale',
  },
  {
    name: 'Crema Coffee Roasting',
    city: 'San Jose',
    lat: 37.32535,
    lng: -121.91133,
    href: YELP + 'crema-coffee-roasting-san-jose-2',
  },
  {
    name: 'Hijau Coffee',
    city: 'San Jose',
    lat: 37.32294,
    lng: -121.91524,
    href: YELP + 'hijau-coffee-san-jose',
  },
  {
    name: 'Kasama Cà Phê',
    city: 'San Jose',
    lat: 37.33302,
    lng: -121.90455,
    href: YELP + 'kasama-c%C3%A0-ph%C3%AA-san-jose-2',
  },
  {
    name: 'Kenz Coffee Bar',
    city: 'Los Gatos',
    lat: 37.24274,
    lng: -121.92408,
    href: YELP + 'kenz-coffee-bar-los-gatos',
  },
  {
    name: 'Living Room Coffee Craft',
    city: 'Campbell',
    lat: 37.29219,
    lng: -121.95127,
    href: YELP + 'living-room-coffee-craft-campbell',
  },
  {
    name: 'Lookout Coffee',
    city: 'Campbell',
    lat: 37.28472,
    lng: -121.95011,
    href: YELP + 'lookout-coffee-campbell',
  },
  {
    name: "MoonBean's Coffee",
    city: 'San Jose',
    lat: 37.23597,
    lng: -121.80247,
    href: YELP + 'moonbeans-coffee-san-jose-5',
  },
  {
    name: 'Phin Cafe',
    city: 'San Jose',
    lat: 37.25189,
    lng: -121.83238,
    href: YELP + 'phin-cafe-san-jose-5',
  },
  {
    name: 'Playback Coffee',
    city: 'San Jose',
    lat: 37.33652,
    lng: -121.89433,
    href: YELP + 'playback-coffee-san-jose-2',
  },
  {
    name: 'Spectra Coffee',
    city: 'San Jose',
    lat: 37.2528,
    lng: -121.87581,
    href: YELP + 'spectra-coffee-san-jose',
  },
  {
    name: 'STARDUST Coffee House',
    city: 'Campbell',
    lat: 37.29252,
    lng: -121.93211,
    href: YELP + 'stardust-coffee-house-campbell-5',
  },
  {
    name: 'Voyager Craft Coffee',
    city: 'San Jose',
    lat: 37.33735,
    lng: -121.89406,
    href: YELP + 'voyager-craft-coffee-san-jose-11',
  },
];

/** One pin per beer spot, at the taproom I go to. */
export const BEER_SPOTS: MapSpot[] = [
  {
    name: 'Barebottle Brewing Company',
    city: 'San Francisco',
    lat: 37.74001,
    lng: -122.40904,
    href: YELP + 'barebottle-brewing-company-san-francisco',
  },
  {
    name: 'BarrelHouse Brewing',
    city: 'Fresno',
    lat: 36.84916,
    lng: -119.78856,
    href: YELP + 'barrelhouse-brewing-fresno-fresno-3',
  },
  // TODO(dereck): Belching Beaver has several taprooms; this pin is Pub 980 on Park Center Dr, Vista.
  {
    name: 'Belching Beaver Brewery',
    city: 'Vista',
    lat: 33.14548,
    lng: -117.22946,
    href: YELP + 'belching-beaver-pub-980-vista',
  },
  {
    name: 'Firestone Walker Brewery',
    city: 'Paso Robles',
    lat: 35.59588,
    lng: -120.69408,
    href: YELP + 'firestone-walker-paso-robles-paso-robles',
  },
  // Yelp lists Golden Road at Peter's Landing (16390 PCH), not Pacific City.
  {
    name: 'Golden Road Pub',
    city: 'Huntington Beach',
    lat: 33.72439,
    lng: -118.07783,
    href: YELP + 'golden-road-brewing-huntington-beach',
  },
  // TODO(dereck): Hapa's has three taprooms (San Jose x2, Los Gatos); this pin is the Lincoln Ave one.
  {
    name: "Hapa's Brewing Company",
    city: 'San Jose',
    lat: 37.31995,
    lng: -121.90815,
    href: YELP + 'hapas-brewing-company-san-jose-2',
  },
  {
    name: 'Hop Dogma Brewing Company',
    city: 'Half Moon Bay',
    lat: 37.50444,
    lng: -122.48313,
    href: YELP + 'hop-dogma-brewing-company-half-moon-bay',
  },
  // TODO(dereck): Humble Sea has more than one taproom; this pin is the Santa Cruz Swift St one.
  {
    name: 'Humble Sea Brewing Co.',
    city: 'Santa Cruz',
    lat: 36.9596,
    lng: -122.04902,
    href: YELP + 'humble-sea-brewery-santa-cruz-5',
  },
  {
    name: 'Lagunitas Brewing Company',
    city: 'Petaluma',
    lat: 38.27264,
    lng: -122.6619,
    href: YELP + 'lagunitas-brewing-company-and-beer-sanctuary-petaluma',
  },
  {
    name: 'Market Beer Company',
    city: 'San Jose',
    lat: 37.33636,
    lng: -121.89505,
    href: YELP + 'market-beer-company-san-jose',
  },
  {
    name: 'Narrative Fermentations',
    city: 'San Jose',
    lat: 37.31725,
    lng: -121.87329,
    href: YELP + 'narrative-fermentations-san-jose-2',
  },
  {
    name: 'Out of the Barrel',
    city: 'Campbell',
    lat: 37.28905,
    lng: -121.93316,
    href: YELP + 'out-of-the-barrel-campbell',
  },
  {
    name: 'SLO Brew The Rock',
    city: 'San Luis Obispo',
    lat: 35.24173,
    lng: -120.64066,
    href: YELP + 'slo-brew-rock-san-luis-obispo-3',
  },
];

// TODO(dereck): notes are factual role labels. Swap in your own opinions where you have them.
export const BAG: BagList[] = [
  {
    title: 'golf',
    items: [
      { name: 'Callaway Elyte driver', note: 'driver' },
      { name: 'Callaway Elyte 5 wood', note: 'fairway wood' },
      { name: 'Callaway Elyte 7 wood', note: 'fairway wood' },
      { name: 'Callaway Paradym irons', note: '5 iron through 9 iron' },
      {
        name: 'Callaway Paradym wedges',
        note: 'pitching wedge and approach wedge',
      },
      { name: 'Vokey SM10 52°', note: 'gap wedge' },
      // TODO(dereck): confirm the loft of the custom sand wedge (I guessed 56°).
      { name: 'Custom Callaway sand wedge', note: 'sand wedge, probably 56°' },
      { name: 'Stroke Lab Black Big Seven Armlock putter', note: 'putter' },
      { name: 'Titleist AVX', note: 'the better ball' },
      { name: 'Kirkland Signature V3', note: 'the everyday ball' },
      { name: 'Vessel bag', note: 'golf bag' },
      { name: 'FootJoy Premiere Series Field', note: 'shoes' },
      { name: 'Kirkland Signature glove', note: 'glove' },
      { name: '18Birdies', note: 'app' },
    ],
  },
  {
    title: 'baby gear',
    items: [
      {
        name: 'UPPAbaby Vista V3',
        note: 'stroller',
        href: 'https://www.amazon.com/dp/B0D9XGKY2Z',
      },
      {
        name: 'Cybex Libelle',
        note: 'travel stroller',
        href: 'https://www.amazon.com/dp/B0B729KDCM',
      },
      {
        name: 'Ergobaby Omni 360',
        note: 'carrier',
        href: 'https://www.amazon.com/dp/B07PWYQRB8',
      },
      {
        name: 'Ergobaby Omni Breeze',
        note: 'carrier',
        href: 'https://www.amazon.com/dp/B0BNR2WSY3',
      },
      {
        name: 'No Reception Club The Getaway Bag',
        note: 'travel bag',
        href: 'https://noreceptionclub.com/products/backpack-getaway',
      },
      {
        name: 'Graco Turn2Me 3-in-1 Rotating Convertible',
        note: 'car seat',
        href: 'https://www.amazon.com/dp/B0DHLR4M9Z',
      },
      {
        name: 'Nanit',
        note: 'baby monitor',
        href: 'https://www.amazon.com/dp/B0CX5FQHR7',
      },
      {
        name: 'Nanit Flex Multi-Stand',
        note: 'travel attachment for the monitor',
        href: 'https://www.amazon.com/dp/B0BF19374Z',
      },
      {
        name: 'Babyletto Yuzu All-Stages Convertible Crib',
        note: 'crib',
        href: 'https://www.amazon.com/dp/B0BGL15W9V',
      },
      {
        name: 'Babyletto Kiwi Glider Recliner',
        note: 'nursery chair',
        href: 'https://www.amazon.com/dp/B0FR4TQGF2',
      },
      {
        name: 'Stokke Tripp Trapp',
        note: 'high chair',
        href: 'https://www.amazon.com/dp/B0D5KM2T59',
      },
      {
        name: 'Momcozy KleanPal Pro',
        note: 'bottle washer',
        href: 'https://www.amazon.com/dp/B0CWLHKQNT',
      },
      {
        name: "Baby's Brew Portable Bottle Warmer",
        note: 'bottle warmer',
        href: 'https://www.amazon.com/dp/B08KWQV6LB',
      },
      {
        name: 'Ubbi Stainless Steel Diaper Pail',
        note: 'diaper pail',
        href: 'https://www.amazon.com/dp/B00821FLSU',
      },
      {
        name: 'Keekaroo Peanut Changer',
        note: 'changing pad',
        href: 'https://www.amazon.com/dp/B00KSW970Y',
      },
      {
        name: 'Copenhagen Kid Flower Play Mat',
        note: 'play mat',
        href: 'https://copenhagenkid.com/products/flower-play-mat-muted-blush?variant=47127379869938',
      },
    ],
  },
  {
    title: 'coffee',
    spots: COFFEE_SPOTS,
    spotList: true,
    items: [
      { name: 'Fellow Stagg EKG Pro', note: 'electric kettle' },
      {
        name: 'Manual stainless steel coffee grinder',
        note: 'hand grinder',
        href: 'https://www.amazon.com/dp/B013R3Q7B2',
      },
      { name: 'Pour over', note: 'my daily method' },
      { name: 'French press', note: 'for serving more people' },
    ],
  },
  {
    title: 'top beers',
    items: [
      { name: 'Pliny the Younger', note: 'Russian River Brewing Company' },
      { name: 'DDH To Taste', note: 'Alvarado Street Brewery' },
      { name: 'Super Ripe', note: 'Great Notion Brewing' },
      { name: 'Backlit Abyss', note: 'Pure Project Brewing' },
      { name: 'DOJO', note: 'Moonraker Brewing Company' },
      { name: 'Gen X Flex', note: 'MachineHead Brewing Co.' },
      { name: 'Sandal L. Jackson', note: 'Humble Sea Brewing Co.' },
      { name: 'Riwakazilla', note: 'Shred Beer Company' },
      { name: 'Murkeley', note: 'Pure Project Brewing' },
      { name: 'Moahu', note: 'Fieldwork Brewing Company' },
    ],
  },
  {
    title: 'top beer spots',
    spots: BEER_SPOTS,
    spotList: true,
    items: [],
  },
  {
    title: 'food',
    items: [
      { name: 'Traeger Pro 22', note: 'pellet smoker (the older model)' },
      { name: 'Kirkland Signature wood pellets', note: 'pellets' },
      { name: 'Weber Original Kettle', note: 'charcoal grill' },
      { name: 'Chimney starter', note: 'for the Weber' },
      { name: 'Airtight bin', note: 'keeps the pellets dry' },
    ],
  },
  {
    title: 'what i cook',
    items: [
      { name: 'Tri tip' },
      { name: 'St. Louis ribs' },
      { name: 'Pulled pork' },
      { name: 'Brisket' },
      {
        name: 'Chicken',
        note: 'mostly on the Weber; a spatchcocked whole bird is great on the smoker',
      },
    ],
  },
  { title: 'tech', href: '/uses', items: [] },
];

/** The /uses page, after Wes Bos and Kent C. Dodds: what I work with, grouped by kind. */
export const USES: { title: string; items: BagItem[] }[] = [
  {
    title: 'editor + terminal',
    items: [{ name: 'VS Code' }, { name: 'Rex', href: 'https://www.superlogical.com/rex' }],
  },
  {
    title: 'desktop apps',
    items: [
      { name: '1Password' },
      { name: 'CodexBar' },
      { name: 'Dia' },
      { name: 'Karabiner-Elements' },
      { name: 'Muzzle' },
      { name: 'OverSight' },
      { name: 'Raycast' },
      { name: 'Rocket' },
      { name: 'Slack' },
    ],
  },
  {
    title: 'hardware',
    items: [
      { name: 'MacBook Air M2' },
      { name: 'iPhone 15 Pro Max' },
      { name: 'Apple EarPods (USB-C)' },
      { name: 'Keychron K3 Ultra-Slim Compact Wireless Mechanical Keyboard' },
      { name: 'Apple Trackpad' },
      { name: 'Widescreen monitor' },
      {
        name: 'Adjustable height black workbench table with solid wood top, 62 in. x 24 in.',
        note: 'my standing desk',
      },
      { name: 'Topo Mini standing desk mat', note: 'Ergodriven' },
    ],
  },
  {
    title: 'ai tooling · models + harness',
    items: [
      {
        name: 'Claude Code',
        href: 'https://claude.com/product/claude-code',
        note: 'daily driver, with Opus as the default',
      },
      {
        name: 'OpenAI Codex',
        href: 'https://openai.com/codex',
        note: 'used just as much, mostly implementation & review, with Sol as the default',
      },
      {
        name: 'OpenCode',
        href: 'https://opencode.ai',
        note: 'sometimes, when i need other models',
      },
      { name: 'Kimi', href: 'https://www.kimi.com' },
      { name: 'GLM', href: 'https://z.ai/model-api' },
      { name: 'Gemini', href: 'https://deepmind.google/models/gemini/' },
      { name: 'Grok', href: 'https://grok.com' },
    ],
  },
  {
    title: 'ai tooling · plugins + mcp',
    items: [
      {
        name: 'claude-mem',
        href: 'https://github.com/thedotmack/claude-mem',
        note: 'persistent memory across sessions',
      },
      {
        name: 'Context7',
        href: 'https://context7.com',
        note: 'up-to-date library docs',
      },
      {
        name: 'Playwright MCP',
        href: 'https://github.com/microsoft/playwright-mcp',
        note: 'lets Claude drive a browser',
      },
      {
        name: 'Next DevTools MCP',
        href: 'https://github.com/vercel/next-devtools-mcp',
      },
      { name: 'Chrome DevTools MCP', href: 'https://github.com/ChromeDevTools/chrome-devtools-mcp', note: 'in Codex' },
      { name: 'code-review-graph', href: 'https://github.com/tirth8205/code-review-graph', note: 'call graph and blast radius for changes' },
      { name: 'fff', href: 'https://github.com/dmtrKovalenko/fff', note: 'fast, frecency-ranked file search' },
      { name: 'Expo MCP', href: 'https://docs.expo.dev/mcp/', note: 'builds, simulators, and app store reviews' },
      { name: 'Supabase MCP', href: 'https://supabase.com/docs/guides/ai-tools/mcp', note: 'schema, SQL, and edge functions' },
      { name: 'Sentry MCP', href: 'https://mcp.sentry.dev', note: 'errors and traces from production' },
      { name: 'Amplitude MCP', href: 'https://amplitude.com/docs/amplitude-ai/amplitude-mcp', note: 'product analytics' },
      { name: 'Statsig MCP', href: 'https://docs.statsig.com/integrations/mcp/overview', note: 'feature flags and experiments' },
      { name: 'RevenueCat MCP', href: 'https://www.revenuecat.com/docs/tools/mcp', note: 'subscriptions' },
      { name: 'Resend MCP', href: 'https://resend.com/docs/mcp-server', note: 'email' },
      { name: 'GitHub MCP', href: 'https://github.com/github/github-mcp-server' },
      { name: 'Vercel MCP', href: 'https://vercel.com/docs/agent-resources/vercel-mcp' },
      { name: 'Notion MCP', href: 'https://developers.notion.com/guides/mcp/overview' },
      { name: 'CodeRabbit MCP', href: 'https://docs.coderabbit.ai/connections/mcp-servers' },
    ],
  },
  {
    title: 'ai tooling · skills',
    items: [
      {
        name: 'mattpocock/skills',
        href: 'https://github.com/mattpocock/skills',
        note: 'the core of my loop: grilling, to-spec, to-tickets, implement, tdd, diagnosing-bugs, code-review, pr',
      },
      {
        name: 'expo/skills',
        href: 'https://github.com/expo/skills',
        note: 'Expo Router, native UI, EAS builds, updates, and deploys',
      },
      {
        name: 'pbakaus/impeccable',
        href: 'https://impeccable.style',
        note: 'design passes: critique, polish, layout, typeset, delight',
      },
      {
        name: 'coreyhaines31/marketingskills',
        href: 'https://github.com/coreyhaines31/marketingskills',
        note: 'copywriting, CRO, SEO, pricing, and launch strategy',
      },
      {
        name: 'getsentry/skills',
        href: 'https://github.com/getsentry/skills',
        note: 'find-bugs, security-review, code-simplifier',
      },
      {
        name: 'obra/superpowers',
        href: 'https://github.com/obra/superpowers',
        note: 'brainstorming, writing-plans, verification-before-completion',
      },
      {
        name: 'supabase/agent-skills',
        href: 'https://github.com/supabase/agent-skills',
        note: 'Supabase and Postgres best practices',
      },
      {
        name: 'resend/resend-skills',
        href: 'https://github.com/resend/resend-skills',
        note: 'React Email and Resend',
      },
      {
        name: 'software-mansion-labs/skills',
        href: 'https://github.com/software-mansion-labs/skills',
        note: 'react-native-best-practices',
      },
      {
        name: 'emilkowalski/skills',
        href: 'https://github.com/emilkowalski/skills',
        note: 'design engineering taste',
      },
      {
        name: 'anthropics/skills',
        href: 'https://github.com/anthropics/skills',
        note: 'frontend-design',
      },
      {
        name: 'my own',
        note: 'type-system-discipline, boundary-discipline, no-comments, ship, report-prod-issue',
      },
      { name: 'humanizer', href: 'https://github.com/blader/humanizer', note: 'strips AI tells out of writing' },
      {
        name: 'modern-web-guidance',
        href: 'https://github.com/GoogleChrome/modern-web-guidance',
        note: 'current HTML, CSS, and browser API practices',
      },
    ],
  },
];
