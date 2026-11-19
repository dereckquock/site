"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type CSSProperties } from "react";
import { LANDSCAPE_SPOTS, PORTRAIT_SPOTS } from "@/lib/green/layout";
import { mountGreen } from "./engine";
import s from "./green.module.css";

type Props = { sections: { href: string; title: string }[] };

/** The Green: six Cups (real links) on a putting surface, with the Ball drawn on canvas above them. */
export function Green({ sections }: Props) {
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const hrefs = sections.map((x) => x.href).join(" ");

  useEffect(() => {
    const el = root.current!;
    const find = <T extends HTMLElement>(name: string) => el.querySelector<T>(`[data-green="${name}"]`)!;
    return mountGreen(
      {
        root: el,
        terrain: find<HTMLCanvasElement>("terrain"),
        fx: find<HTMLCanvasElement>("fx"),
        holes: [...el.querySelectorAll<HTMLElement>('[data-green="hole"]')],
        strokes: find("strokes"),
        pin: find("pin"),
        reveal: find("reveal"),
      },
      { hrefs: hrefs.split(" "), navigate: (href) => router.push(href) },
    );
  }, [router, hrefs]);

  return (
    <div ref={root} className={s.green}>
      <canvas data-green="terrain" className={s.canvas} aria-hidden="true" />
      <nav aria-label="Sections">
        <ol className={s.cups}>
          {sections.map((section, i) => {
            const land = LANDSCAPE_SPOTS[i];
            const port = PORTRAIT_SPOTS[i];
            const spot = { "--lx": land.x, "--ly": land.y, "--px": port.x, "--py": port.y } as CSSProperties;
            return (
              <li key={section.href} className={`${s.spot} ${land.flip ? s.flipLandscape : ""} ${port.flip ? s.flipPortrait : ""}`} style={spot}>
                <Link href={section.href} data-cup={i} className={s.link} draggable={false}>
                  <span data-green="hole" className={s.hole}>
                    {i + 1}
                  </span>
                  <span className={s.label}>{section.title}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>
      <canvas data-green="fx" className={`${s.canvas} ${s.fx}`} aria-hidden="true" />
      <p data-green="strokes" className={`${s.meta} ${s.strokes}`}>
        strokes 0
      </p>
      <p data-green="pin" className={`${s.meta} ${s.pin}`} />
      <p className={`${s.meta} ${s.hint}`}>drag the ball back and let go · sink a cup to go there</p>
      <div data-green="reveal" className={s.reveal} aria-hidden="true" />
    </div>
  );
}
