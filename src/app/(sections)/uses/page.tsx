import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead } from "@/components/section-head";
import { USES } from "@/content/site";

export const metadata: Metadata = { title: "Uses", description: "The tech I use day to day." };

export default function UsesPage() {
  return (
    <>
      <SectionHead id="bag" title="uses" blurb="The tech I use day to day." />
      <p className="mono">
        <Link href="/bag" className="back">
          ← bag
        </Link>
      </p>
      <div>
        {USES.map((group) => (
          <section key={group.title} className="row">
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
          </section>
        ))}
      </div>
    </>
  );
}
