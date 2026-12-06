import { Analytics } from '@vercel/analytics/next';
import { type Metadata, type Viewport } from 'next';
import { DM_Mono, Libre_Baskerville } from 'next/font/google';

import { SITE } from '@/lib/seo';

import './globals.css';

const display = Libre_Baskerville({
	style: ['normal', 'italic'],
	subsets: ['latin'],
	variable: '--font-display',
});
const mono = DM_Mono({
	subsets: ['latin'],
	variable: '--font-mono',
	weight: ['400', '500'],
});

export const metadata: Metadata = {
	applicationName: SITE.name,
	authors: [{ name: SITE.name, url: SITE.url }],
	creator: SITE.name,
	description: SITE.description,
	metadataBase: new URL(SITE.url),
	openGraph: {
		description: SITE.description,
		locale: SITE.locale,
		siteName: SITE.name,
		title: SITE.name,
		type: 'website',
	},
	title: { default: SITE.name, template: `%s · ${SITE.name}` },
	twitter: {
		card: 'summary_large_image',
		creator: SITE.xHandle,
		site: SITE.xHandle,
	},
};

export const viewport: Viewport = { themeColor: '#1c5636' };

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<html className={`${display.variable} ${mono.variable}`} lang="en">
			<body>
				{children}
				<Analytics />
			</body>
		</html>
	);
}
