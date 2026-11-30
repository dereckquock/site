import type { Metadata } from 'next';
import Image from 'next/image';
import rickie from '@/assets/rickie.jpg';
import us from '@/assets/us.jpg';
import beach from '@/assets/beach.jpg';
import brewery from '@/assets/brewery.jpeg';
import { SectionHead } from '@/components/section-head';
import { JOURNEY } from '@/content/site';

export const metadata: Metadata = { title: 'Journey' };

const PHOTOS = [
  { src: us, alt: 'My wife and dog', caption: 'we love the outdoors' },
  {
    src: rickie,
    alt: 'Me and Rickie Fowler',
    caption: `golf is great, even though it's a struggle`,
  },
  { src: beach, alt: 'Beach', caption: 'we love the beach' },
  {
    src: brewery,
    alt: 'Brewery',
    caption: 'trying different breweries is the best',
  },
];

export default function JourneyPage() {
  return (
    <>
      <SectionHead id="journey" />
      <p className="lead">{JOURNEY.intro}</p>
      <ol className="plain-list">
        {JOURNEY.stops.map((stop, i) => (
          <li
            key={stop.place}
            className="row"
          >
            <span className="mono">
              {String(i + 1).padStart(2, '0')}
              {stop.when && (
                <span style={{ display: 'block', whiteSpace: 'nowrap' }}>
                  {stop.when}
                </span>
              )}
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
                src={p.src}
                alt={p.alt}
                sizes="(max-width: 560px) 100vw, 240px"
                placeholder="blur"
              />
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
