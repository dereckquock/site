import { type Metadata } from 'next';
import Link from 'next/link';

import { SectionHead } from '@/components/section-head';
import { USES, USES_DESCRIPTION } from '@/content/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
	description: USES_DESCRIPTION,
	path: '/uses',
	title: 'Uses',
});

export default function UsesPage() {
	return (
		<>
			<SectionHead blurb="The tech I use day to day." id="bag" title="uses" />
			<p className="mono">
				<Link className="back" href="/bag">
					← bag
				</Link>
			</p>
			<div>
				{USES.map((group) => (
					<section className="row" key={group.title}>
						<h2 className="mono" style={{ fontWeight: 400 }}>
							{group.title}
						</h2>
						{group.items.length === 0 ? (
							<p className="empty">list coming soon.</p>
						) : (
							<ul className="plain-list">
								{group.items.map((item) => (
									<li key={item.name}>
										<h3>
											{item.href ? (
												<a href={item.href} rel="noreferrer" target="_blank">
													{item.name}
												</a>
											) : (
												item.name
											)}
										</h3>
										{item.note ? <p>{item.note}</p> : null}
									</li>
								))}
							</ul>
						)}
					</section>
				))}
			</div>
		</>
	);
}
