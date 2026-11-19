import Link from "next/link";
import { SECTIONS } from "@/content/site";

export default function SectionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <header className="topbar mono">
        <Link href="/" className="home">
          dereck quock
        </Link>
        <nav aria-label="Sections">
          {SECTIONS.map((s) => (
            <Link key={s.id} href={s.href}>
              {s.title}
            </Link>
          ))}
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}
