import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og';
import { SITE } from '@/lib/seo';

const TAGLINE = 'Software engineer who loves building things that help people.';

export const alt = `${SITE.name}: ${TAGLINE}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
	return renderOgImage({
		description:
			'Software engineer who loves building things that help people.',
		kicker: 'hi, i’m',
		title: SITE.name,
	});
}
