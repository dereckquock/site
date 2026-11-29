"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { mountGreen } from "./engine";
import s from "./green.module.css";

type Props = { sections: { href: string; title: string }[] };

/**
 * The Green: a tilted putting surface with five Cups. The ground is a canvas on a CSS-3D plane;
 * the Ball and flags are drawn upright on a second canvas; each Cup's label is a real link.
 */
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
        plane: find("plane"),
        terrain: find<HTMLCanvasElement>("terrain"),
        fx: find<HTMLCanvasElement>("fx"),
        labels: [...el.querySelectorAll<HTMLElement>('[data-green="label"]')],
        strokes: find("strokes"),
        pin: find("pin"),
        reveal: find("reveal"),
      },
      { hrefs: hrefs.split(" "), navigate: (href) => router.push(href) },
    );
  }, [router, hrefs]);

  return (
    <div ref={root} className={s.green}>
      <div data-green="plane" className={s.plane} aria-hidden="true">
        <canvas data-green="terrain" className={s.terrain} />
      </div>
      <div className={s.haze} aria-hidden="true" />
      <nav aria-label="Sections">
        <ol className={s.cups}>
          {sections.map((section, i) => (
            <li key={section.href} data-green="label" className={s.spot}>
              <Link href={section.href} data-cup={i} className={s.link} draggable={false}>
                {section.title}
              </Link>
            </li>
          ))}
        </ol>
      </nav>
      <canvas data-green="fx" className={s.fx} aria-hidden="true" />
      <p data-green="strokes" className={`${s.meta} ${s.strokes}`}>
        strokes 0
      </p>
      <p data-green="pin" className={`${s.meta} ${s.pin}`} />
      <p className={`${s.meta} ${s.hint}`}>drag the ball back and let go · sink a cup to go there</p>
      <div data-green="reveal" className={s.reveal} aria-hidden="true" />
    </div>
  );
}
