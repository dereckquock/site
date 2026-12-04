export type Post = {
	/** ISO date, YYYY-MM-DD */
	date: string;
	description: string;
	/** Posts hosted elsewhere link out instead of rendering here. */
	externalUrl?: string;
	slug: string;
	title: string;
};

/** Newest first. A hosted Post's body lives in ./posts/<slug>.mdx */
export const POSTS: Post[] = [
	{
		date: '2022-05-04',
		description:
			'On the Providers team at Alto, we switched to React Query for managing server state. I championed getting React Query adopted across all teams within the company.',
		slug: 'react-query',
		title: 'Why We Switched to React Query for Managing Server State',
	},
	{
		date: '2020-05-15',
		description: 'Query for the exact avatar image size from Cloudinary',
		slug: 'avatar',
		title:
			'Query for Different Avatar Image Sizes from Cloudinary with GraphQL',
	},
	{
		date: '2020-05-07',
		description:
			'Using emotion and facepaint, we can define breakpoints and reuse media queries',
		slug: 'facepaint',
		title: 'Write Media Queries Once, Use Everywhere',
	},
	{
		date: '2020-05-05',
		description:
			'Learn to keep it simple, adapt to your environment and focus on the end goal',
		slug: 'be-like-water',
		title: 'Be Like Water',
	},
	{
		date: '2020-05-01',
		description:
			'Learn how to use sticky positioning to create sticky experiences',
		slug: 'sticky-button',
		title: 'Using Sticky Positioning',
	},
	{
		date: '2020-04-30',
		description:
			'An example of how you can loop opacity animation in React Native',
		slug: 'react-native-looping-opacity-animation',
		title: 'Looping Opacity Animation in React Native',
	},
];

export const hostedPosts = () => POSTS.filter((p) => !p.externalUrl);
