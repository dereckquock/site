import { type Metadata } from 'next';
import Link from 'next/link';

import { SectionHead } from '@/components/section-head';
import { POSTS } from '@/content/posts';
import { formatPostDate } from '@/lib/format';
import { sectionMetadata } from '@/lib/seo';

export const metadata: Metadata = sectionMetadata('writing');

export default function WritingPage() {
	return (
		<>
			<SectionHead id="writing" />
			<ul className="plain-list">
				{POSTS.map((post) => (
					<li className="row" key={post.slug}>
						<span className="mono">{formatPostDate(post.date)}</span>
						<div>
							<h2>
								{post.externalUrl ? (
									<a href={post.externalUrl} rel="noreferrer" target="_blank">
										{post.title} ↗
									</a>
								) : (
									<Link href={`/writing/${post.slug}`}>{post.title}</Link>
								)}
							</h2>
							<p>{post.description}</p>
							{post.externalUrl ? (
								<p className="mono tags">
									{new URL(post.externalUrl).hostname}
								</p>
							) : null}
						</div>
					</li>
				))}
			</ul>
		</>
	);
}
