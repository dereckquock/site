import { type MetadataRoute } from 'next';

import { SITE } from '@/lib/seo';

export default function manifest(): MetadataRoute.Manifest {
	return {
		background_color: '#f4e7d0',
		description: SITE.description,
		display: 'browser',
		icons: [{ sizes: 'any', src: '/icon.svg', type: 'image/svg+xml' }],
		name: SITE.name,
		short_name: 'Dereck',
		start_url: '/',
		theme_color: '#1c5636',
	};
}
