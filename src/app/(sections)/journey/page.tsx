import { type Metadata } from 'next';
import Image from 'next/image';

import beach from '@/assets/beach.jpg';
import brewery from '@/assets/brewery.jpeg';
import rickie from '@/assets/rickie.jpg';
import us from '@/assets/us.jpg';
import { SectionHead } from '@/components/section-head';
import { JOURNEY } from '@/content/site';
import { sectionMetadata } from '@/lib/seo';

export const metadata: Metadata = sectionMetadata('journey');

const PHOTOS = [
	{ alt: 'My wife and dog', caption: 'we love the outdoors', src: us },
	{
		alt: 'Me and Rickie Fowler',
		caption: `golf is great, even though it's a struggle`,
		src: rickie,
	},
	{ alt: 'Beach', caption: 'we love the beach', src: beach },
	{
		alt: 'Brewery',
		caption: 'trying different breweries is the best',
		src: brewery,
	},
];

export default function JourneyPage() {
	return (
		<>
			<SectionHead id="journey" />
			<p className="lead">{JOURNEY.intro}</p>
			<ol className="plain-list">
				{JOURNEY.stops.map((stop, i) => (
					<li className="row" key={stop.place}>
						<span className="mono">
							{String(i + 1).padStart(2, '0')}
							{stop.when ? (
								<span style={{ display: 'block', whiteSpace: 'nowrap' }}>
									{stop.when}
								</span>
							) : null}
						</span>
						<div>
							<h2>{stop.place}</h2>
							<p className="sub">{stop.role}</p>
							<p>{stop.story}</p>
						</div>
					</li>
				))}
			</ol>
			<section>
				<h2 className="mono group-title">more about me</h2>
				<div className="photos">
					{PHOTOS.map((p) => (
						<figure key={p.alt}>
							<Image
								alt={p.alt}
								placeholder="blur"
								sizes="(max-width: 560px) 100vw, 240px"
								src={p.src}
							/>
							<figcaption>{p.caption}</figcaption>
						</figure>
					))}
				</div>
			</section>
		</>
	);
}
