import { type SectionId, SECTIONS } from '@/content/site';

import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from './og';
import { capitalize } from './seo';

/** Everything a Section's `opengraph-image` route exports. */
export function sectionOgImage(id: SectionId) {
	const index = SECTIONS.findIndex((s) => s.id === id);
	const section = SECTIONS[index];
	const of = (n: number) => String(n).padStart(2, '0');
	return {
		alt: `${capitalize(section.title)}: ${section.description}`,
		contentType: OG_CONTENT_TYPE,
		Image: () =>
			renderOgImage({
				description: section.description,
				kicker: `${of(index + 1)} / ${of(SECTIONS.length)} · ${section.title}`,
				title: capitalize(section.title),
			}),
		size: OG_SIZE,
	};
}
