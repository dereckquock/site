import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead } from "@/components/section-head";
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
              <p className="empty">list coming soon.</p>
            ) : (
              <ul className="plain-list">
                {list.items.map((item) => (
                  <li key={item.name}>
                    <h3>{item.href ? <a href={item.href}>{item.name}</a> : item.name}</h3>
                    {item.note && <p>{item.note}</p>}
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
