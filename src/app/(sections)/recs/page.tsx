import type { Metadata } from "next";
import { SectionHead } from "@/components/section-head";
import { RECS } from "@/content/site";

export const metadata: Metadata = { title: "Recs" };

export default function RecsPage() {
  return (
    <>
      <SectionHead id="recs" />
      <div>
        {RECS.map((list) => (
          <section key={list.title} className="row">
            <h2 className="mono" style={{ fontWeight: 400 }}>
              {list.title}
            </h2>
            {list.items.length === 0 ? (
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
