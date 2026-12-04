import { type MetadataRoute } from 'next';

import { hostedPosts } from '@/content/posts';
import { SECTIONS } from '@/content/site';
import { SITE } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
	const pages = ['/', ...SECTIONS.map((s) => s.href), '/uses'];
	return [
		...pages.map((path) => ({
			changeFrequency: 'monthly' as const,
			priority: path === '/' ? 1 : 0.8,
			url: `${SITE.url}${path === '/' ? '' : path}`,
		})),
		...hostedPosts().map((post) => ({
			changeFrequency: 'yearly' as const,
			lastModified: post.date,
			priority: 0.6,
			url: `${SITE.url}/writing/${post.slug}`,
		})),
	];
}
