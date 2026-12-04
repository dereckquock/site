/** Where the five Cups sit, as fractions of the screen. `flip` puts the label on the Cup's left. */
export type CupSpot = { flip: boolean; x: number; y: number };

export const LANDSCAPE_SPOTS: CupSpot[] = [
	{ flip: false, x: 0.2, y: 0.36 },
	{ flip: false, x: 0.66, y: 0.22 },
	{ flip: true, x: 0.8, y: 0.55 },
	{ flip: false, x: 0.57, y: 0.76 },
	{ flip: false, x: 0.27, y: 0.72 },
];

export const PORTRAIT_SPOTS: CupSpot[] = [
	{ flip: false, x: 0.34, y: 0.27 },
	{ flip: true, x: 0.64, y: 0.38 },
	{ flip: false, x: 0.36, y: 0.5 },
	{ flip: true, x: 0.64, y: 0.62 },
	{ flip: false, x: 0.4, y: 0.75 },
];

export const isPortrait = (width: number, height: number) => height > width;

/** Pass `portrait` (the screen's orientation) when width/height describe the tilted plane, not the screen. */
export function cupLayout(
	width: number,
	height: number,
	portrait = isPortrait(width, height),
) {
	const spots = portrait ? PORTRAIT_SPOTS : LANDSCAPE_SPOTS;
	return spots.map((s, index) => ({ index, x: s.x * width, y: s.y * height }));
}
