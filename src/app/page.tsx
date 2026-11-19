import { Green } from "@/components/green/green";
import { INTRO, SECTIONS } from "@/content/site";

export default function LandingScene() {
  return (
    <main>
      <header className="intro">
        <h1 className="display">{INTRO.name}</h1>
        <p>
          {INTRO.greeting} {INTRO.line}
        </p>
      </header>
      <Green sections={SECTIONS.map(({ href, title }) => ({ href, title }))} />
    </main>
  );
}
