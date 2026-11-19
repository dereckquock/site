import type { Metadata } from "next";
import { SectionHead } from "@/components/section-head";
import { SOCIALS } from "@/content/site";

export const metadata: Metadata = { title: "Socials" };

export default function SocialsPage() {
  return (
    <>
      <SectionHead id="socials" />
      <ul className="plain-list big-links">
        {SOCIALS.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noreferrer">
              {s.label}
              <span className="mono">{s.handle} ↗</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
