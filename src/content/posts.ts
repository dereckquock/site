export type Post = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  /** Posts hosted elsewhere link out instead of rendering here. */
  externalUrl?: string;
  minutes?: number;
};

/** Newest first. A hosted Post's body lives in ./posts/<slug>.mdx */
export const POSTS: Post[] = [
  {
    "slug": "react-query",
    "title": "Why We Switched to React Query for Managing Server State",
    "description": "On the Providers team at Alto, we switched to React Query for managing server state",
    "date": "2022-05-04",
    "externalUrl": "https://alto.com/blog/post/react-query-for-managing-server-state"
  },
  {
    "slug": "avatar",
    "title": "Query for Different Avatar Image Sizes from Cloudinary with GraphQL",
    "description": "Query for the exact avatar image size from Cloudinary",
    "date": "2020-05-15",
    "minutes": 6
  },
  {
    "slug": "facepaint",
    "title": "Write Media Queries Once, Use Everywhere",
    "description": "Using emotion and facepaint, we can define breakpoints and reuse media queries",
    "date": "2020-05-07",
    "minutes": 2
  },
  {
    "slug": "be-like-water",
    "title": "Be Like Water",
    "description": "Learn to keep it simple, adapt to your environment and focus on the end goal",
    "date": "2020-05-05",
    "minutes": 4
  },
  {
    "slug": "sticky-button",
    "title": "Using Sticky Positioning",
    "description": "Learn how to use sticky positioning to create sticky experiences",
    "date": "2020-05-01",
    "minutes": 3
  },
  {
    "slug": "react-native-looping-opacity-animation",
    "title": "Looping Opacity Animation in React Native",
    "description": "An example of how you can loop opacity animation in React Native",
    "date": "2020-04-30",
    "minutes": 2
  },
  {
    "slug": "init-website",
    "title": "Finally Building a Personal Website",
    "description": "A summary of my experience building a personal website",
    "date": "2020-04-29",
    "minutes": 1
  }
];

export const hostedPosts = () => POSTS.filter((p) => !p.externalUrl);
