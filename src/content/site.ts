/**
 * Everything the Sections say. Edit here; pages only lay it out.
 * Items marked TODO(dereck) are placeholders or guesses to confirm.
 */

export type Section = {
	blurb: string;
	/** Search and share description: a full sentence, unlike the blurb. */
	description: string;
	href: `/${SectionId}`;
	id: SectionId;
	title: string;
};
export type SectionId = 'bag' | 'journey' | 'now' | 'projects' | 'writing';

/** In Cup order: Cup 1 is `now`. */
export const SECTIONS: Section[] = [
	{
		blurb: "what i'm building these days",
		description:
			'What Dereck Quock is building right now: Lighthouse, an AI daily guidance app, at Good Quests Company.',
		href: '/now',
		id: 'now',
		title: 'now',
	},
	{
		blurb: "things i've built to help people",
		description:
			'Apps and tools Dereck Quock has built to help people, and the tech behind each one.',
		href: '/projects',
		id: 'projects',
		title: 'projects',
	},
	{
		blurb: 'notes on dev, life, and keeping things simple',
		description:
			"Dereck Quock's notes on React, React Native, CSS, and keeping things simple.",
		href: '/writing',
		id: 'writing',
		title: 'writing',
	},
	{
		blurb: 'how i got here',
		description:
			'How Dereck Quock got here, from Cal Poly to Facebook, PayPal, Alto Pharmacy, and Good Quests Company.',
		href: '/journey',
		id: 'journey',
		title: 'journey',
	},
	{
		blurb: 'things i keep around',
		description:
			'Things Dereck Quock keeps around: golf clubs, baby gear, coffee, beer, food, and tech.',
		href: '/bag',
		id: 'bag',
		title: 'bag',
	},
];

export const INTRO = {
	greeting: '🙌 dereck here!',
	line: 'i love building things that help people.',
	name: 'dereck quock',
};

export const NOW = {
	body: [
		"Lighthouse is an AI daily guidance app that gives you personalized devotionals, scripture, prayer, and a space to explore faith and meaning with friends. It's like having a mentor/counselor who's your close friend with you all the time. I've been working on Lighthouse since March 2026.",
		'Outside of that, my wife, daughter, and dog keep me busy 😅 but I try to golf when I can.',
	],
	lead: "I'm building Lighthouse at Good Quests Company.",
	links: [{ href: 'https://lighthouseapp.so', label: 'Lighthouse' }],
};

export type Project = {
	group: string;
	href?: string;
	name: string;
	summary: string;
	tech: string[];
};

export const PROJECTS: Project[] = [
	{
		group: 'Now',
		href: 'https://lighthouseapp.so',
		name: 'Lighthouse',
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
		group: 'Now',
		href: 'https://www.seedling.so/',
		name: 'Seedling',
		summary:
			'A multi-tenant prayer platform for churches and communities, as a web app and PWA, with AI-assisted prayer and prayer request management, AI prayer guidance, testimonies, and insights.',
		tech: [
			'Next.js',
			'React',
			'TypeScript',
			'Tailwind CSS',
			'React Query',
			'Supabase',
			'Stripe',
			'Anthropic',
			'OpenAI',
			'GrowthBook',
			'Sentry',
			'Vitest',
			'Playwright',
		],
	},
	{
		group: 'Alto · Patients Team',
		name: 'Design system rebuild',
		summary:
			'Rebuilt and rearchitected design system components for the Patient app, moving off legacy components to better React conventions.',
		tech: ['React Native', 'TypeScript'],
	},
	{
		group: 'Alto · Patients Team',
		name: 'Prescription checkout and delivery details redesign',
		summary:
			'Redesigned the prescription checkout flow and the delivery details page, rearchitecting them around React Query to make the app faster.',
		tech: ['React Native', 'TypeScript', 'React Query'],
	},
	{
		group: 'Alto · Patients Team',
		name: 'Legacy screen migration to React Query',
		summary:
			'Migrated legacy screens and flows to React Query for data fetching and modern React conventions. It improved app performance and made the codebase far less frustrating to work in.',
		tech: ['React Query', 'TypeScript'],
	},
	{
		group: 'Alto · Patients Team',
		name: 'Error boundaries and error handling',
		summary:
			'Added Error Boundaries and better error handling across the app, which improved the user experience and observability.',
		tech: ['React', 'TypeScript'],
	},
	{
		group: 'Alto · Frontend Platform Team',
		name: 'Developer experience and internal tooling',
		summary:
			'Improved developer experience with internal tooling, CI improvements, and custom ESLint rules, and explored newer tooling for the team.',
		tech: ['ESLint', 'TypeScript', 'CI'],
	},
	{
		group: 'Alto · Frontend Platform Team',
		name: 'Legacy migrations and performance fixes',
		summary:
			'Migrated legacy code and fixed the performance problems caused by it and by piles of tech debt.',
		tech: ['React', 'TypeScript'],
	},
	{
		group: 'Alto · Infra Team',
		name: 'Infra environments manager',
		summary:
			'Rebuilt the tool that manages deployments for every team’s projects. Developers see the status of each deploy and each service within it, so it works like a basic Vercel. Built so infra engineers without much frontend experience could contribute features easily, and used it to push the company toward Next.js, React Query, and Radix UI.',
		tech: ['Next.js', 'React Query', 'Radix UI', 'TypeScript'],
	},
	{
		group: 'Alto · Patients Activation Team',
		name: 'Patient activation',
		summary:
			'Worked on projects to grow the user base, get patients using the app more, and convert more of them, along with a lot of refactoring and tech debt cleanup.',
		tech: ['React', 'React Native', 'TypeScript', 'React Query'],
	},
	{
		group: 'Alto · Providers Team',
		name: 'Alto Connect multi-clinic organizations',
		summary:
			'Helped lead the Alto Connect app, which providers use to manage their clinic, patients, and prescriptions. Built a large, complex feature supporting multi-clinic organizations with parent-child relationships.',
		tech: ['React', 'TypeScript', 'Ruby on Rails'],
	},
	{
		group: 'Alto · Providers Team',
		href: '/writing/react-query',
		name: 'Alto Connect web rebuild',
		summary:
			'With one other engineer, reverse-engineered the undocumented web app and rebuilt it from scratch in three months, cutting latency from 4-6 minutes to 215ms. That meant working out every feature by hand, adding new backend endpoints, building design system components, and adopting React Query and Next.js conventions.',
		tech: ['Next.js', 'React Query', 'TypeScript', 'Ruby on Rails'],
	},
	{
		group: 'Alto · Providers Team',
		href: '/writing/react-query',
		name: 'React Query adoption',
		summary:
			'Pushed React Query adoption and got buy-in from stakeholders and leaders on every team, which started its rollout across the company. My blog post on it passed 3,800 views in 8 months, the most-read post at the time.',
		tech: ['React Query'],
	},
	{
		group: 'Alto · Providers Team',
		name: 'PR previews',
		summary:
			'Added PR previews so developers get a preview build of their changes to share and test.',
		tech: ['CI'],
	},
	{
		group: 'Personal',
		href: 'https://keepers.vercel.app/',
		name: 'Fantasy Football Helper',
		summary:
			'Shows which keepers each manager in my fantasy league can select next season, and at what cost, using our custom rules. It also finds the highest scoring roster and bench each week, so we know who to pay out.',
		tech: ['Next.js', 'Sleeper API', 'React Query'],
	},
	{
		group: 'Personal',
		name: 'Harana Events',
		summary:
			"A website for my wife and her friends' wedding coordination business, so they can market to couples and manage weddings they were coordinating.",
		tech: ['Next.js', 'Tailwind CSS', 'Notion API'],
	},
	{
		group: 'Personal',
		href: 'https://github.com/dereckquock/derteems',
		name: 'Wedding Website',
		summary:
			'Our mobile-first wedding site: details, engagement photos and RSVPs, with Google Sheets as the database.',
		tech: ['Gatsby', 'Reach UI', 'Netlify Forms'],
	},
	{
		group: 'Echo.Church',
		href: 'https://github.com/echo-labs-team/the-resonance-project',
		name: 'Echo App',
		summary: 'A React Native app that lets people interact with the church.',
		tech: ['React Native', 'Expo', 'React Navigation', 'Reanimated'],
	},
	{
		group: 'Hackathons',
		name: 'Leverage OpenAI API for finding info in chat threads in internal Alto platform',
		summary:
			'Used OpenAI API to search chat threads for specific data, summarize things, and provide actions.',
		tech: ['OpenAI'],
	},
	{
		group: 'Hackathons',
		name: 'Migrate Ruby on Rails backend to GraphQL',
		summary:
			'Spun up a GraphQL server on top of the existing Ruby on Rails Alto backend, then leveraged that GraphQL server for an existing app to show speed of querying data',
		tech: ['GraphQL'],
	},
	{
		group: 'Hackathons',
		name: 'Automatic expense reporting',
		summary:
			'A hacked version of the PayPal app that creates an expense report from a transaction, using OCR and NLP on the receipt.',
		tech: ['React Native', 'wit.ai'],
	},
	{
		group: 'Hackathons',
		name: 'Image-prefilled invoicing',
		summary:
			'Create an invoice from a photo of the item, then send it by email, link, QR code or Messenger.',
		tech: ['React', 'Google Cloud Vision'],
	},
];

export type Stop = { place: string; role: string; story: string; when: string };

/** Oldest first; Journey reads like playing through a round. */
export const JOURNEY: { intro: string; stops: Stop[] } = {
	intro:
		"I'm a software engineer from the Bay Area, with 10+ years building web and mobile products.",
	stops: [
		{
			place: 'Cal Poly, San Luis Obispo',
			role: 'Computer Engineering',
			story:
				"I studied computer engineering and fell in love with web development after taking a software engineering tech elective. Building robots was fun, but I've always been passionate about crafting enjoyable user experiences.",
			when: '2007 - 2012',
		},
		{
			place: 'Facebook',
			role: 'Application Engineer',
			story: 'I helped develop internal web applications.',
			when: '2011 - 2011',
		},
		{
			place: 'PayPal',
			role: 'Staff Engineer',
			story:
				'I started my career at PayPal and became fascinated with the payments space and enabling commerce all over the globe.',
			when: '2012 - 2021',
		},
		{
			place: 'Alto Pharmacy',
			role: 'Senior Software Engineer',
			story:
				'My wife works in healthcare, and I wanted to join her in trying to better the lives of others. On the Providers team, multiple Patients teams, and the Platform Engineering team, I focused on React, React Native, TypeScript, and Ruby on Rails.',
			when: '2021 - 2024',
		},
		{
			place: 'Good Quests Company',
			role: 'Building Lighthouse',
			story:
				'Building an AI daily guidance app that helps people start their day in scripture and prayer.',
			when: '2026 - now',
		},
	],
};

export type BagItem = { href?: string; name: string; note?: string };
export type BagList = {
	/** A pocket that has its own page instead of an inline list. */
	href?: string;
	items: BagItem[];
	/** Also list the pins as links under the map. */
	spotList?: boolean;
	/** Pins to render on a map under this pocket's list. */
	spots?: MapSpot[];
	title: string;
};

export type MapSpot = {
	city: string;
	href?: string;
	lat: number;
	lng: number;
	name: string;
};

const YELP = 'https://www.yelp.com/biz/';
/** One pin per shop. Multi-location shops use the location I actually go to. */
export const COFFEE_SPOTS: MapSpot[] = [
	{
		city: 'Santa Clara',
		href: YELP + '1-oz-coffee-santa-clara-2',
		lat: 37.40315,
		lng: -121.98121,
		name: '1 Oz Coffee',
	},
	{
		city: 'San Jose',
		href: YELP + 'academic-coffee-san-jose-3',
		lat: 37.32912,
		lng: -121.88409,
		name: 'Academic Coffee',
	},
	{
		city: 'Campbell',
		href: YELP + 'barefoot-coffee-campbell-campbell-2',
		lat: 37.29086,
		lng: -121.93204,
		name: 'Barefoot Coffee',
	},
	{
		city: 'San Jose',
		href: YELP + 'blvd-coffee-san-jose-2',
		lat: 37.24927,
		lng: -121.84468,
		name: 'Blvd Coffee',
	},
	{
		city: 'San Jose',
		href: YELP + 'chromatic-coffee-san-jose-4',
		lat: 37.32024,
		lng: -121.90795,
		name: 'Chromatic Coffee',
	},
	{
		city: 'Sunnyvale',
		href: YELP + 'cowboy-coffee-sunnyvale',
		lat: 37.38104,
		lng: -121.99885,
		name: 'Cowboy Coffee',
	},
	{
		city: 'San Jose',
		href: YELP + 'crema-coffee-roasting-san-jose-2',
		lat: 37.32535,
		lng: -121.91133,
		name: 'Crema Coffee Roasting',
	},
	{
		city: 'San Jose',
		href: YELP + 'hijau-coffee-san-jose',
		lat: 37.32294,
		lng: -121.91524,
		name: 'Hijau Coffee',
	},
	{
		city: 'San Jose',
		href: YELP + 'kasama-c%C3%A0-ph%C3%AA-san-jose-2',
		lat: 37.33302,
		lng: -121.90455,
		name: 'Kasama Cà Phê',
	},
	{
		city: 'Los Gatos',
		href: YELP + 'kenz-coffee-bar-los-gatos',
		lat: 37.24274,
		lng: -121.92408,
		name: 'Kenz Coffee Bar',
	},
	{
		city: 'Campbell',
		href: YELP + 'living-room-coffee-craft-campbell',
		lat: 37.29219,
		lng: -121.95127,
		name: 'Living Room Coffee Craft',
	},
	{
		city: 'Campbell',
		href: YELP + 'lookout-coffee-campbell',
		lat: 37.28472,
		lng: -121.95011,
		name: 'Lookout Coffee',
	},
	{
		city: 'San Jose',
		href: YELP + 'moonbeans-coffee-san-jose-5',
		lat: 37.23597,
		lng: -121.80247,
		name: "MoonBean's Coffee",
	},
	{
		city: 'San Jose',
		href: YELP + 'phin-cafe-san-jose-5',
		lat: 37.25189,
		lng: -121.83238,
		name: 'Phin Cafe',
	},
	{
		city: 'San Jose',
		href: YELP + 'playback-coffee-san-jose-2',
		lat: 37.33652,
		lng: -121.89433,
		name: 'Playback Coffee',
	},
	{
		city: 'San Jose',
		href: YELP + 'spectra-coffee-san-jose',
		lat: 37.2528,
		lng: -121.87581,
		name: 'Spectra Coffee',
	},
	{
		city: 'Campbell',
		href: YELP + 'stardust-coffee-house-campbell-5',
		lat: 37.29252,
		lng: -121.93211,
		name: 'STARDUST Coffee House',
	},
	{
		city: 'San Jose',
		href: YELP + 'voyager-craft-coffee-san-jose-11',
		lat: 37.33735,
		lng: -121.89406,
		name: 'Voyager Craft Coffee',
	},
];

/** One pin per beer spot, at the taproom I go to. */
export const BEER_SPOTS: MapSpot[] = [
	{
		city: 'San Francisco',
		href: YELP + 'barebottle-brewing-company-san-francisco',
		lat: 37.74001,
		lng: -122.40904,
		name: 'Barebottle Brewing Company',
	},
	{
		city: 'Fresno',
		href: YELP + 'barrelhouse-brewing-fresno-fresno-3',
		lat: 36.84916,
		lng: -119.78856,
		name: 'BarrelHouse Brewing',
	},
	// TODO(dereck): Belching Beaver has several taprooms; this pin is Pub 980 on Park Center Dr, Vista.
	{
		city: 'Vista',
		href: YELP + 'belching-beaver-pub-980-vista',
		lat: 33.14548,
		lng: -117.22946,
		name: 'Belching Beaver Brewery',
	},
	{
		city: 'Paso Robles',
		href: YELP + 'firestone-walker-paso-robles-paso-robles',
		lat: 35.59588,
		lng: -120.69408,
		name: 'Firestone Walker Brewery',
	},
	// Yelp lists Golden Road at Peter's Landing (16390 PCH), not Pacific City.
	{
		city: 'Huntington Beach',
		href: YELP + 'golden-road-brewing-huntington-beach',
		lat: 33.72439,
		lng: -118.07783,
		name: 'Golden Road Pub',
	},
	// TODO(dereck): Hapa's has three taprooms (San Jose x2, Los Gatos); this pin is the Lincoln Ave one.
	{
		city: 'San Jose',
		href: YELP + 'hapas-brewing-company-san-jose-2',
		lat: 37.31995,
		lng: -121.90815,
		name: "Hapa's Brewing Company",
	},
	{
		city: 'Half Moon Bay',
		href: YELP + 'hop-dogma-brewing-company-half-moon-bay',
		lat: 37.50444,
		lng: -122.48313,
		name: 'Hop Dogma Brewing Company',
	},
	// TODO(dereck): Humble Sea has more than one taproom; this pin is the Santa Cruz Swift St one.
	{
		city: 'Santa Cruz',
		href: YELP + 'humble-sea-brewery-santa-cruz-5',
		lat: 36.9596,
		lng: -122.04902,
		name: 'Humble Sea Brewing Co.',
	},
	{
		city: 'Petaluma',
		href: YELP + 'lagunitas-brewing-company-and-beer-sanctuary-petaluma',
		lat: 38.27264,
		lng: -122.6619,
		name: 'Lagunitas Brewing Company',
	},
	{
		city: 'San Jose',
		href: YELP + 'market-beer-company-san-jose',
		lat: 37.33636,
		lng: -121.89505,
		name: 'Market Beer Company',
	},
	{
		city: 'San Jose',
		href: YELP + 'narrative-fermentations-san-jose-2',
		lat: 37.31725,
		lng: -121.87329,
		name: 'Narrative Fermentations',
	},
	{
		city: 'Campbell',
		href: YELP + 'out-of-the-barrel-campbell',
		lat: 37.28905,
		lng: -121.93316,
		name: 'Out of the Barrel',
	},
	{
		city: 'San Luis Obispo',
		href: YELP + 'slo-brew-rock-san-luis-obispo-3',
		lat: 35.24173,
		lng: -120.64066,
		name: 'SLO Brew The Rock',
	},
];

// TODO(dereck): notes are factual role labels. Swap in your own opinions where you have them.
export const BAG: BagList[] = [
	{ href: '/uses', items: [], title: 'tech' },
	{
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
		title: 'golf',
	},
	{
		items: [
			{
				href: 'https://www.amazon.com/dp/B0D9XGKY2Z',
				name: 'UPPAbaby Vista V3',
				note: 'stroller',
			},
			{
				href: 'https://www.amazon.com/dp/B0B729KDCM',
				name: 'Cybex Libelle',
				note: 'travel stroller',
			},
			{
				href: 'https://www.amazon.com/dp/B07PWYQRB8',
				name: 'Ergobaby Omni 360',
				note: 'carrier',
			},
			{
				href: 'https://www.amazon.com/dp/B0BNR2WSY3',
				name: 'Ergobaby Omni Breeze',
				note: 'carrier',
			},
			{
				href: 'https://noreceptionclub.com/products/backpack-getaway',
				name: 'No Reception Club The Getaway Bag',
				note: 'travel bag',
			},
			{
				href: 'https://www.amazon.com/dp/B0DHLR4M9Z',
				name: 'Graco Turn2Me 3-in-1 Rotating Convertible',
				note: 'car seat',
			},
			{
				href: 'https://www.amazon.com/dp/B0CX5FQHR7',
				name: 'Nanit',
				note: 'baby monitor',
			},
			{
				href: 'https://www.amazon.com/dp/B0BF19374Z',
				name: 'Nanit Flex Multi-Stand',
				note: 'travel attachment for the monitor',
			},
			{
				href: 'https://www.amazon.com/dp/B0BGL15W9V',
				name: 'Babyletto Yuzu All-Stages Convertible Crib',
				note: 'crib',
			},
			{
				href: 'https://www.amazon.com/dp/B0FR4TQGF2',
				name: 'Babyletto Kiwi Glider Recliner',
				note: 'nursery chair',
			},
			{
				href: 'https://www.amazon.com/dp/B0D5KM2T59',
				name: 'Stokke Tripp Trapp',
				note: 'high chair',
			},
			{
				href: 'https://www.amazon.com/dp/B0CWLHKQNT',
				name: 'Momcozy KleanPal Pro',
				note: 'bottle washer',
			},
			{
				href: 'https://www.amazon.com/dp/B08KWQV6LB',
				name: "Baby's Brew Portable Bottle Warmer",
				note: 'bottle warmer',
			},
			{
				href: 'https://www.amazon.com/dp/B00821FLSU',
				name: 'Ubbi Stainless Steel Diaper Pail',
				note: 'diaper pail',
			},
			{
				href: 'https://www.amazon.com/dp/B00KSW970Y',
				name: 'Keekaroo Peanut Changer',
				note: 'changing pad',
			},
			{
				href: 'https://copenhagenkid.com/products/flower-play-mat-muted-blush?variant=47127379869938',
				name: 'Copenhagen Kid Flower Play Mat',
				note: 'play mat',
			},
		],
		title: 'baby gear',
	},
	{
		items: [
			{ name: 'Fellow Stagg EKG Pro', note: 'electric kettle' },
			{
				href: 'https://www.amazon.com/dp/B013R3Q7B2',
				name: 'Manual stainless steel coffee grinder',
				note: 'hand grinder',
			},
			{ name: 'Pour over', note: 'my daily method' },
			{ name: 'French press', note: 'for serving more people' },
		],
		spotList: true,
		spots: COFFEE_SPOTS,
		title: 'coffee',
	},
	{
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
		title: 'top beers',
	},
	{
		items: [],
		spotList: true,
		spots: BEER_SPOTS,
		title: 'top beer spots',
	},
	{
		items: [
			{ name: 'Traeger Pro 22', note: 'pellet smoker (the older model)' },
			{ name: 'Kirkland Signature wood pellets', note: 'pellets' },
			{ name: 'Weber Original Kettle', note: 'charcoal grill' },
			{ name: 'Chimney starter', note: 'for the Weber' },
			{ name: 'Airtight bin', note: 'keeps the pellets dry' },
		],
		title: 'food',
	},
	{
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
		title: 'what i cook',
	},
];

/** The /uses page, after Wes Bos and Kent C. Dodds: what I work with, grouped by kind. */
/** The /uses page's blurb, also its search description. */
export const USES_DESCRIPTION =
	'The tech Dereck Quock uses day to day: editor, terminal, apps, hardware, and AI tooling.';

export const USES: { items: BagItem[]; title: string }[] = [
	{
		items: [
			{ name: 'VS Code' },
			{ href: 'https://www.superlogical.com/rex', name: 'Rex' },
		],
		title: 'editor + terminal',
	},
	{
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
		title: 'desktop apps',
	},
	{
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
		title: 'hardware',
	},
	{
		items: [
			{
				href: 'https://claude.com/product/claude-code',
				name: 'Claude Code',
				note: 'daily driver, with Opus as the default',
			},
			{
				href: 'https://openai.com/codex',
				name: 'OpenAI Codex',
				note: 'used just as much, mostly implementation & review, with Sol as the default',
			},
			{
				href: 'https://opencode.ai',
				name: 'OpenCode',
				note: 'sometimes, when i need other models',
			},
			{ href: 'https://www.kimi.com', name: 'Kimi' },
			{ href: 'https://z.ai/model-api', name: 'GLM' },
			{ href: 'https://deepmind.google/models/gemini/', name: 'Gemini' },
			{ href: 'https://grok.com', name: 'Grok' },
		],
		title: 'ai tooling · models + harness',
	},
	{
		items: [
			{
				href: 'https://github.com/thedotmack/claude-mem',
				name: 'claude-mem',
				note: 'persistent memory across sessions',
			},
			{
				href: 'https://context7.com',
				name: 'Context7',
				note: 'up-to-date library docs',
			},
			{
				href: 'https://github.com/microsoft/playwright-mcp',
				name: 'Playwright MCP',
				note: 'lets Claude drive a browser',
			},
			{
				href: 'https://github.com/vercel/next-devtools-mcp',
				name: 'Next DevTools MCP',
			},
			{
				href: 'https://github.com/ChromeDevTools/chrome-devtools-mcp',
				name: 'Chrome DevTools MCP',
				note: 'in Codex',
			},
			{
				href: 'https://github.com/tirth8205/code-review-graph',
				name: 'code-review-graph',
				note: 'call graph and blast radius for changes',
			},
			{
				href: 'https://github.com/dmtrKovalenko/fff',
				name: 'fff',
				note: 'fast, frecency-ranked file search',
			},
			{
				href: 'https://docs.expo.dev/mcp/',
				name: 'Expo MCP',
				note: 'builds, simulators, and app store reviews',
			},
			{
				href: 'https://supabase.com/docs/guides/ai-tools/mcp',
				name: 'Supabase MCP',
				note: 'schema, SQL, and edge functions',
			},
			{
				href: 'https://mcp.sentry.dev',
				name: 'Sentry MCP',
				note: 'errors and traces from production',
			},
			{
				href: 'https://amplitude.com/docs/amplitude-ai/amplitude-mcp',
				name: 'Amplitude MCP',
				note: 'product analytics',
			},
			{
				href: 'https://docs.statsig.com/integrations/mcp/overview',
				name: 'Statsig MCP',
				note: 'feature flags and experiments',
			},
			{
				href: 'https://www.revenuecat.com/docs/tools/mcp',
				name: 'RevenueCat MCP',
				note: 'subscriptions',
			},
			{
				href: 'https://resend.com/docs/mcp-server',
				name: 'Resend MCP',
				note: 'email',
			},
			{
				href: 'https://github.com/github/github-mcp-server',
				name: 'GitHub MCP',
			},
			{
				href: 'https://vercel.com/docs/agent-resources/vercel-mcp',
				name: 'Vercel MCP',
			},
			{
				href: 'https://developers.notion.com/guides/mcp/overview',
				name: 'Notion MCP',
			},
			{
				href: 'https://docs.coderabbit.ai/connections/mcp-servers',
				name: 'CodeRabbit MCP',
			},
		],
		title: 'ai tooling · plugins + mcp',
	},
	{
		items: [
			{
				href: 'https://github.com/mattpocock/skills',
				name: 'mattpocock/skills',
				note: 'the core of my loop: grilling, to-spec, to-tickets, implement, tdd, diagnosing-bugs, code-review, pr',
			},
			{
				href: 'https://github.com/expo/skills',
				name: 'expo/skills',
				note: 'Expo Router, native UI, EAS builds, updates, and deploys',
			},
			{
				href: 'https://impeccable.style',
				name: 'pbakaus/impeccable',
				note: 'design passes: critique, polish, layout, typeset, delight',
			},
			{
				href: 'https://github.com/coreyhaines31/marketingskills',
				name: 'coreyhaines31/marketingskills',
				note: 'copywriting, CRO, SEO, pricing, and launch strategy',
			},
			{
				href: 'https://github.com/getsentry/skills',
				name: 'getsentry/skills',
				note: 'find-bugs, security-review, code-simplifier',
			},
			{
				href: 'https://github.com/obra/superpowers',
				name: 'obra/superpowers',
				note: 'brainstorming, writing-plans, verification-before-completion',
			},
			{
				href: 'https://github.com/supabase/agent-skills',
				name: 'supabase/agent-skills',
				note: 'Supabase and Postgres best practices',
			},
			{
				href: 'https://github.com/resend/resend-skills',
				name: 'resend/resend-skills',
				note: 'React Email and Resend',
			},
			{
				href: 'https://github.com/software-mansion-labs/skills',
				name: 'software-mansion-labs/skills',
				note: 'react-native-best-practices',
			},
			{
				href: 'https://github.com/emilkowalski/skills',
				name: 'emilkowalski/skills',
				note: 'design engineering taste',
			},
			{
				href: 'https://github.com/anthropics/skills',
				name: 'anthropics/skills',
				note: 'frontend-design',
			},
			{
				name: 'my own',
				note: 'type-system-discipline, boundary-discipline, no-comments, ship, report-prod-issue',
			},
			{
				href: 'https://github.com/blader/humanizer',
				name: 'humanizer',
				note: 'strips AI tells out of writing',
			},
			{
				href: 'https://github.com/GoogleChrome/modern-web-guidance',
				name: 'modern-web-guidance',
				note: 'current HTML, CSS, and browser API practices',
			},
		],
		title: 'ai tooling · skills',
	},
];
