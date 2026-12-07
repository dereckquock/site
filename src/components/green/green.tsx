'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { mountGreen } from './engine';
import s from './green.module.css';

type Props = { sections: { href: string; title: string }[] };

/**
 * The Green: a tilted putting surface with five Cups. The ground is a canvas on a CSS-3D plane;
 * the Ball and flags are drawn upright on a second canvas; each Cup's label is a real link.
 */
export function Green({ sections }: Props) {
	const router = useRouter();
	const rootRef = useRef<HTMLDivElement>(null);
	const hrefs = sections.map((x) => x.href).join(' ');

	useEffect(() => {
		const el = rootRef.current!;
		const find = <T extends HTMLElement>(name: string) =>
			el.querySelector<T>(`[data-green="${name}"]`)!;
		return mountGreen(
			{
				fx: find<HTMLCanvasElement>('fx'),
				hint: find('hint'),
				labels: [...el.querySelectorAll<HTMLElement>('[data-green="label"]')],
				pin: find('pin'),
				plane: find('plane'),
				reveal: find('reveal'),
				root: el,
				strokes: find('strokes'),
				terrain: find<HTMLCanvasElement>('terrain'),
				tilt: find<HTMLButtonElement>('tilt'),
			},
			{ hrefs: hrefs.split(' '), navigate: (href) => router.push(href) },
		);
	}, [router, hrefs]);

	return (
		<div className={s.green} ref={rootRef}>
			<div aria-hidden="true" className={s.plane} data-green="plane">
				<canvas className={s.terrain} data-green="terrain" />
			</div>
			<div aria-hidden="true" className={s.haze} />
			<nav aria-label="Sections">
				<ol className={s.cups}>
					{sections.map((section, i) => (
						<li className={s.spot} data-green="label" key={section.href}>
							<Link
								className={s.link}
								data-cup={i}
								draggable={false}
								href={section.href}
							>
								{section.title}
							</Link>
						</li>
					))}
				</ol>
			</nav>
			<canvas aria-hidden="true" className={s.fx} data-green="fx" />
			<p className={`${s.meta} ${s.strokes}`} data-green="strokes">
				strokes 0
			</p>
			<p className={`${s.meta} ${s.pin}`} data-green="pin" />
			<button className={s.tilt} data-green="tilt" hidden type="button">
				tap to steer by tilting your phone
			</button>
			<p className={`${s.meta} ${s.hint}`} data-green="hint">
				drag the ball back and let go · sink a cup to go there
			</p>
			<div aria-hidden="true" className={s.reveal} data-green="reveal" />
		</div>
	);
}
