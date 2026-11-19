import { seededRandom } from "./rng";

/** Height and slope at a point. gx/gy point uphill and are scaled to roughly -1..1. */
export type Slope = { h: number; gx: number; gy: number };

export type Terrain = {
  width: number;
  height: number;
  slopeScale: number;
  /** Moves the Terrain to time t (seconds); it drifts slowly. */
  setTime(t: number): void;
  /** Writes into and returns `out`, so the render loop allocates nothing. */
  sample(x: number, y: number, out: Slope): Slope;
  inGreen(x: number, y: number): boolean;
  /** Points around the edge of the Green, for drawing. */
  greenOutline(points: number): [number, number][];
};

const SLOPE_SCALE = 300;
/** The Green is an ellipse (as fractions of the screen) wobbled by a few seeded harmonics. */
export const GREEN = { cx: 0.5, cy: 0.5, rx: 0.47, ry: 0.42, wobble: 0.11 };

type Bump = { bx: number; by: number; s2: number; a: number; phase: number; speed: number; orbit: number; x: number; y: number };

export function createTerrain(pin: string, width: number, height: number): Terrain {
  const r = seededRandom(pin);
  const m = Math.min(width, height);
  const bumps: Bump[] = Array.from({ length: 11 }, () => {
    const bx = r() * width;
    const by = r() * height;
    const s = m * (0.14 + r() * 0.22);
    return { bx, by, s2: s * s, a: (r() < 0.5 ? -1 : 1) * (0.5 + r() * 0.7), phase: r() * 6.28, speed: 0.03 + r() * 0.05, orbit: 30 + r() * 50, x: bx, y: by };
  });

  const g = seededRandom(pin + ":green");
  const harmonics = [2, 3, 4, 5].map((n) => ({ n, amp: ((g() - 0.5) * GREEN.wobble) / Math.sqrt(n - 1), phase: g() * 6.28 }));
  const radius = (theta: number) => {
    let rad = 1;
    for (const k of harmonics) rad += k.amp * Math.sin(k.n * theta + k.phase);
    return rad;
  };

  const terrain: Terrain = {
    width,
    height,
    slopeScale: SLOPE_SCALE,
    setTime(t) {
      for (const b of bumps) {
        b.x = b.bx + Math.cos(t * b.speed + b.phase) * b.orbit;
        b.y = b.by + Math.sin(t * b.speed * 1.3 + b.phase) * b.orbit;
      }
    },
    sample(x, y, out) {
      let h = 0;
      let gx = 0;
      let gy = 0;
      for (const b of bumps) {
        const dx = x - b.x;
        const dy = y - b.y;
        const e = b.a * Math.exp(-(dx * dx + dy * dy) / (2 * b.s2));
        h += e;
        gx -= (e * dx) / b.s2;
        gy -= (e * dy) / b.s2;
      }
      out.h = h;
      out.gx = gx * SLOPE_SCALE;
      out.gy = gy * SLOPE_SCALE;
      return out;
    },
    inGreen(x, y) {
      const dx = (x - width * GREEN.cx) / (width * GREEN.rx);
      const dy = (y - height * GREEN.cy) / (height * GREEN.ry);
      return Math.hypot(dx, dy) < radius(Math.atan2(dy, dx));
    },
    greenOutline(points) {
      return Array.from({ length: points }, (_, k) => {
        const theta = (k / points) * Math.PI * 2;
        const rad = radius(theta);
        return [width * GREEN.cx + Math.cos(theta) * rad * width * GREEN.rx, height * GREEN.cy + Math.sin(theta) * rad * height * GREEN.ry];
      });
    },
  };
  terrain.setTime(0);
  return terrain;
}
