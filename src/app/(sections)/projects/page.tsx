import type { Metadata } from "next";
import { SectionHead } from "@/components/section-head";
import { PROJECTS } from "@/content/site";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  const groups = [...new Set(PROJECTS.map((p) => p.group))];
  return (
    <>
      <SectionHead id="projects" />
      <div>
        {groups.map((group) => (
          <section key={group}>
            <h2 className="mono group-title">{group}</h2>
            <ul className="plain-list">
              {PROJECTS.filter((p) => p.group === group).map((p) => (
                <li key={p.name} className="row">
                  <span />
                  <div>
                    <h3>
                      {p.href ? (
                        <a href={p.href} target="_blank" rel="noreferrer">
                          {p.name}
                        </a>
                      ) : (
                        p.name
                      )}
                    </h3>
                    <p>{p.summary}</p>
                    {p.tech.length > 0 && <p className="mono tags">{p.tech.join(" · ")}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
