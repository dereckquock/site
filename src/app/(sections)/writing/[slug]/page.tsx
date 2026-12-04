import { type Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { RememberSection } from '@/components/remember-section';
import { hostedPosts } from '@/content/posts';
import { SECTIONS } from '@/content/site';
import { formatPostDate } from '@/lib/format';
import { pageMetadata, SITE } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const post = hostedPosts().find((p) => p.slug === slug);
	if (!post) return {};
	return pageMetadata({
		article: { publishedTime: post.date },
		description: post.description,
		path: `/writing/${post.slug}`,
		title: post.title,
	});
}

export function generateStaticParams() {
	return hostedPosts().map(({ slug }) => ({ slug }));
}

export default async function PostPage({ params }: Props) {
	const { slug } = await params;
	const post = hostedPosts().find((p) => p.slug === slug);
	if (!post) notFound();
	const { default: Body } = await import(`@/content/posts/${slug}.mdx`);

	return (
		<article>
			<script
				// JSON-LD for search engines; content is our own static data.
				dangerouslySetInnerHTML={{ __html: jsonLd(post) }}
				type="application/ld+json"
			/>
			<header className="section-head">
				<RememberSection
					index={SECTIONS.findIndex((s) => s.id === 'writing')}
				/>
				<p className="mono">
					<Link className="back" href="/writing">
						← writing
					</Link>{' '}
					· {formatPostDate(post.date)}
				</p>
				<h1 className="display" style={{ fontSize: 'clamp(38px, 7vw, 68px)' }}>
					{post.title}
				</h1>
				<p>{post.description}</p>
			</header>
			<div className="prose">
				<Body />
			</div>
		</article>
	);
}

function jsonLd(post: {
	date: string;
	description: string;
	slug: string;
	title: string;
}) {
	const url = `${SITE.url}/writing/${post.slug}`;
	return JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		author: { '@type': 'Person', name: SITE.name, url: SITE.url },
		datePublished: post.date,
		description: post.description,
		headline: post.title,
		mainEntityOfPage: url,
		url,
	}).replace(/</g, '\\u003c');
}
