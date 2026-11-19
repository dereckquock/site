/** Where the six Cups sit, as fractions of the screen. `flip` puts the label on the Cup's left. */
export type CupSpot = { x: number; y: number; flip: boolean };

export const LANDSCAPE_SPOTS: CupSpot[] = [
  { x: 0.2, y: 0.36, flip: false },
  { x: 0.66, y: 0.22, flip: false },
  { x: 0.8, y: 0.55, flip: true },
  { x: 0.57, y: 0.76, flip: false },
  { x: 0.27, y: 0.72, flip: false },
  { x: 0.46, y: 0.45, flip: false },
];

export const PORTRAIT_SPOTS: CupSpot[] = [
  { x: 0.34, y: 0.27, flip: false },
  { x: 0.64, y: 0.36, flip: true },
  { x: 0.36, y: 0.46, flip: false },
  { x: 0.64, y: 0.56, flip: true },
  { x: 0.36, y: 0.66, flip: false },
  { x: 0.62, y: 0.76, flip: true },
];

export const isPortrait = (width: number, height: number) => height > width;

/** Pass `portrait` (the screen's orientation) when width/height describe the tilted plane, not the screen. */
export function cupLayout(width: number, height: number, portrait = isPortrait(width, height)) {
  const spots = portrait ? PORTRAIT_SPOTS : LANDSCAPE_SPOTS;
  return spots.map((s, index) => ({ x: s.x * width, y: s.y * height, index }));
}
