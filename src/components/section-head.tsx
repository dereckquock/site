import { SECTIONS, type SectionId } from "@/content/site";
import { RememberSection } from "./remember-section";

/** The numbered title block at the top of every Section. */
export function SectionHead({ id, title, blurb }: { id: SectionId; title?: string; blurb?: string }) {
  const index = SECTIONS.findIndex((s) => s.id === id);
  const section = SECTIONS[index];
  return (
    <header className="section-head">
      <RememberSection index={index} />
      <p className="mono">
        {String(index + 1).padStart(2, "0")} / {String(SECTIONS.length).padStart(2, "0")}
      </p>
      <h1 className="display">{title ?? section.title}</h1>
      <p>{blurb ?? section.blurb}</p>
    </header>
  );
}
