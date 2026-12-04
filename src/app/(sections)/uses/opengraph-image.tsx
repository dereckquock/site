import { USES_DESCRIPTION } from '@/content/site';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og';

export const alt = `Uses: ${USES_DESCRIPTION}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
	return renderOgImage({
		description: USES_DESCRIPTION,
		kicker: 'bag · uses',
		title: 'Uses',
	});
}
