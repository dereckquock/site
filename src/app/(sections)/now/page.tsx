import type { Metadata } from "next";
import { SectionHead } from "@/components/section-head";
import { NOW } from "@/content/site";

export const metadata: Metadata = { title: "Now" };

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
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </p>
      </div>
    </>
  );
}
