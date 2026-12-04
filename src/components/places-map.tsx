'use client';

import type * as Leaflet from 'leaflet';

import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';

import { type MapSpot } from '@/content/site';

export function PlacesMap({
	label,
	spots,
}: {
	label: string;
	spots: MapSpot[];
}) {
	const elRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const node = elRef.current;
		if (!node) return;
		let map: Leaflet.Map | undefined;
		let cancelled = false;

		void import('leaflet').then((L) => {
			if (cancelled) return;
			map = L.map(node, { scrollWheelZoom: false });
			L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
				attribution:
					'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
				maxZoom: 19,
			}).addTo(map);
			const icon = L.divIcon({ className: 'map-pin', iconSize: [14, 14] });
			const points: [number, number][] = [];
			for (const s of spots) {
				points.push([s.lat, s.lng]);
				const popup = document.createElement('div');
				if (s.href) {
					const a = document.createElement('a');
					a.href = s.href;
					a.target = '_blank';
					a.rel = 'noreferrer';
					a.textContent = s.name;
					popup.append(a);
				} else {
					popup.append(s.name);
				}
				popup.append(` · ${s.city}`);
				L.marker([s.lat, s.lng], { icon, title: s.name })
					.addTo(map)
					.bindPopup(popup);
			}
			map.fitBounds(points, { padding: [24, 24] });
		});

		return () => {
			cancelled = true;
			map?.remove();
		};
	}, [spots]);

	return (
		<div aria-label={label} className="places-map" ref={elRef} role="region" />
	);
}
