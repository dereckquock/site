import { type Metadata } from 'next';

import { Green } from '@/components/green/green';
import { INTRO, SECTIONS } from '@/content/site';
import { pageMetadata, SITE } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
	description: SITE.description,
	path: '/',
});

const JSON_LD = JSON.stringify({
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@id': `${SITE.url}/#person`,
			'@type': 'Person',
			description: SITE.description,
			image: `${SITE.url}/opengraph-image`,
			jobTitle: 'Software Engineer',
			name: SITE.name,
			sameAs: SITE.profiles,
			url: SITE.url,
			worksFor: { '@type': 'Organization', name: 'Good Quests Company' },
		},
		{
			'@id': `${SITE.url}/#website`,
			'@type': 'WebSite',
			author: { '@id': `${SITE.url}/#person` },
			description: SITE.description,
			name: SITE.name,
			url: SITE.url,
		},
	],
}).replace(/</g, '\\u003c');

export default function LandingScene() {
	return (
		<main>
			<script
				// JSON-LD for search engines; content is our own static data.
				dangerouslySetInnerHTML={{ __html: JSON_LD }}
				type="application/ld+json"
			/>
			<header className="intro">
				<h1 className="display">{INTRO.name}</h1>
				<p>
					{INTRO.greeting} {INTRO.line}
				</p>
			</header>
			<Green sections={SECTIONS.map(({ href, title }) => ({ href, title }))} />
		</main>
	);
}
