import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead } from "@/components/section-head";
import { PlacesMap } from "@/components/places-map";
import { BAG } from "@/content/site";

export const metadata: Metadata = { title: "Bag" };

export default function BagPage() {
  return (
    <>
      <SectionHead id="bag" />
      <div>
        {BAG.map((list) => (
          <section key={list.title} className="row">
            <h2 className="mono" style={{ fontWeight: 400 }}>
              {list.href ? <Link href={list.href}>{list.title} →</Link> : list.title}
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
                        <a href={item.href} target="_blank" rel="noreferrer">
                          {item.name}
                        </a>
                      ) : (
                        item.name
                      )}
                    </h3>
                    {item.note && <p>{item.note}</p>}
                  </li>
                ))}
              </ul>
            )}
            {list.spots && (
              <div className="row-wide">
                <PlacesMap spots={list.spots} label={`Map of my ${list.title}`} />
                {list.spotList && (
                  <p className="spot-list">
                    {list.spots.map((s, i) => (
                      <span key={s.name}>
                        {i > 0 && " · "}
                        <a href={s.href} target="_blank" rel="noreferrer">
                          {s.name}
                        </a>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
