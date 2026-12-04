import { type Metadata } from 'next';

import { type SectionId, SECTIONS } from '@/content/site';

export const SITE = {
	description:
		'Dereck Quock is a software engineer who builds things that help people. Now building Lighthouse at Good Quests Company.',
	locale: 'en_US',
	name: 'Dereck Quock',
	profiles: [
		'https://github.com/dereckquock',
		'https://www.linkedin.com/in/dereckquock/',
		'https://x.com/dereckquock',
	],
	url: 'https://dereck.here',
	xHandle: '@dereckquock',
} as const;

type PageMetadataInput = {
	/** Article fields, for writing posts. */
	article?: { publishedTime: string };
	description: string;
	path: `/${string}`;
	/** Short title; the root layout's template appends the site name. */
	title?: string;
};

/**
 * Full metadata for one page. Next merges segment metadata shallowly, so a
 * page that sets `openGraph` replaces the root's entirely; build every field
 * here instead of relying on inheritance. Images come from the
 * `opengraph-image` file next to each route.
 */
export function pageMetadata({
	article,
	description,
	path,
	title,
}: PageMetadataInput): Metadata {
	const fullTitle = title ? `${title} · ${SITE.name}` : SITE.name;
	return {
		alternates: { canonical: path },
		description,
		openGraph: {
			description,
			locale: SITE.locale,
			siteName: SITE.name,
			title: fullTitle,
			url: path,
			...(article
				? {
						authors: [SITE.url],
						publishedTime: article.publishedTime,
						type: 'article',
					}
				: { type: 'website' }),
		},
		...(title ? { title } : {}),
		twitter: {
			card: 'summary_large_image',
			creator: SITE.xHandle,
			description,
			site: SITE.xHandle,
			title: fullTitle,
		},
	};
}

export function sectionMetadata(id: SectionId): Metadata {
	const section = SECTIONS.find((s) => s.id === id)!;
	return pageMetadata({
		description: section.description,
		path: section.href,
		title: capitalize(section.title),
	});
}

export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
