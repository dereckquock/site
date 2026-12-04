import { type Metadata } from 'next';
import Link from 'next/link';

import { PlacesMap } from '@/components/places-map';
import { SectionHead } from '@/components/section-head';
import { BAG } from '@/content/site';
import { sectionMetadata } from '@/lib/seo';

export const metadata: Metadata = sectionMetadata('bag');

export default function BagPage() {
	return (
		<>
			<SectionHead id="bag" />
			<div>
				{BAG.map((list) => (
					<section className="row" key={list.title}>
						<h2 className="mono" style={{ fontWeight: 400 }}>
							{list.href ? (
								<Link href={list.href}>{list.title} →</Link>
							) : (
								list.title
							)}
						</h2>
						{list.href ? (
							<p>
								<Link href={list.href}>what i use day to day.</Link>
							</p>
						) : list.items.length === 0 ? (
							list.spots ? null : (
								<p className="empty">list coming soon.</p>
							)
						) : (
							<ul className="plain-list">
								{list.items.map((item) => (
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
						{list.spots ? (
							<div className="row-wide">
								<PlacesMap
									label={`Map of my ${list.title}`}
									spots={list.spots}
								/>
								{list.spotList ? (
									<p className="spot-list">
										{list.spots.map((s, i) => (
											<span key={s.name}>
												{i > 0 ? ' · ' : null}
												<a href={s.href} rel="noreferrer" target="_blank">
													{s.name}
												</a>
											</span>
										))}
									</p>
								) : null}
							</div>
						) : null}
					</section>
				))}
			</div>
		</>
	);
}
