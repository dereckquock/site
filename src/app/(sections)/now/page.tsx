import { type Metadata } from 'next';

import { SectionHead } from '@/components/section-head';
import { NOW } from '@/content/site';
import { sectionMetadata } from '@/lib/seo';

export const metadata: Metadata = sectionMetadata('now');

export default function NowPage() {
	return (
		<>
			<SectionHead id="now" />
			<div className="prose">
				<p className="lead">{NOW.lead}</p>
				{NOW.body.map((p) => (
					<p key={p}>{p}</p>
				))}
				<p>
					{NOW.links.map((l) => (
						<a href={l.href} key={l.href} rel="noreferrer" target="_blank">
							{l.label}
						</a>
					))}
				</p>
			</div>
		</>
	);
}
