export type Post = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  /** Posts hosted elsewhere link out instead of rendering here. */
  externalUrl?: string;
};

/** Newest first. A hosted Post's body lives in ./posts/<slug>.mdx */
export const POSTS: Post[] = [
  {
    slug: 'react-query',
    title: 'Why We Switched to React Query for Managing Server State',
    description:
      'On the Providers team at Alto, we switched to React Query for managing server state. I championed getting React Query adopted across all teams within the company.',
    date: '2022-05-04',
  },
  {
    slug: 'avatar',
    title:
      'Query for Different Avatar Image Sizes from Cloudinary with GraphQL',
    description: 'Query for the exact avatar image size from Cloudinary',
    date: '2020-05-15',
  },
  {
    slug: 'facepaint',
    title: 'Write Media Queries Once, Use Everywhere',
    description:
      'Using emotion and facepaint, we can define breakpoints and reuse media queries',
    date: '2020-05-07',
  },
  {
    slug: 'be-like-water',
    title: 'Be Like Water',
    description:
      'Learn to keep it simple, adapt to your environment and focus on the end goal',
    date: '2020-05-05',
  },
  {
    slug: 'sticky-button',
    title: 'Using Sticky Positioning',
    description:
      'Learn how to use sticky positioning to create sticky experiences',
    date: '2020-05-01',
  },
  {
    slug: 'react-native-looping-opacity-animation',
    title: 'Looping Opacity Animation in React Native',
    description:
      'An example of how you can loop opacity animation in React Native',
    date: '2020-04-30',
  },
];

export const hostedPosts = () => POSTS.filter((p) => !p.externalUrl);
