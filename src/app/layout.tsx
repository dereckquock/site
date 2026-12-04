import { type Metadata, type Viewport } from 'next';
import { DM_Mono, Libre_Baskerville } from 'next/font/google';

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
	description:
		'Dereck Quock builds things that help people. Now, projects, writing, journey, and bag.',
	metadataBase: new URL('https://dereckquock.com'),
	title: { default: 'Dereck Quock', template: '%s · Dereck Quock' },
};

export const viewport: Viewport = { themeColor: '#1c5636' };

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<html className={`${display.variable} ${mono.variable}`} lang="en">
			<body>{children}</body>
		</html>
	);
}
