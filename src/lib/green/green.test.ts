import { describe, expect, it } from "vitest";
import { createBall, releasePutt, startAim, stepBall, type Surface } from "./ball";
import { cupLayout } from "./layout";
import { pinSheetId } from "./pin-sheet";
import { seededRandom } from "./rng";
import { createTerrain } from "./terrain";

const flat = (inGreen = true, gx = 0): Surface => ({
  width: 1000,
  height: 1000,
  sample: (_x, _y, out) => {
    out.h = 0;
    out.gx = gx;
    out.gy = 0;
    return out;
  },
  inGreen: () => inGreen,
});

function roll(ball: ReturnType<typeof createBall>, surface: Surface, cups = [{ x: 800, y: 500, index: 3 }]) {
  for (let i = 0; i < 60 * 10; i++) {
    const sunk = stepBall(ball, 1 / 60, { surface, cups, pointer: { x: 0, y: 0 }, follows: false });
    if (sunk) return sunk;
  }
  return null;
}

describe("Pin Sheet", () => {
  it("is the visitor's local calendar date", () => {
    expect(pinSheetId(new Date(2026, 10, 8))).toBe("2026-11-08");
  });

  it("gives the same random sequence for the same seed, and a different one otherwise", () => {
    const a = seededRandom("2026-11-18");
    const b = seededRandom("2026-11-18");
    const c = seededRandom("2026-11-19");
    const seqA = [a(), a(), a()];
    expect([b(), b(), b()]).toEqual(seqA);
    expect([c(), c(), c()]).not.toEqual(seqA);
    for (const v of seqA) expect(v >= 0 && v < 1).toBe(true);
  });
});

describe("Terrain", () => {
  it("is identical for the same Pin Sheet and different on another day", () => {
    const s = { h: 0, gx: 0, gy: 0 };
    const today = { ...createTerrain("2026-11-18", 1440, 900).sample(700, 400, s) };
    const again = { ...createTerrain("2026-11-18", 1440, 900).sample(700, 400, s) };
    const tomorrow = { ...createTerrain("2026-11-19", 1440, 900).sample(700, 400, s) };
    expect(again).toEqual(today);
    expect(tomorrow).not.toEqual(today);
  });

  it("reports a slope that matches how the height actually changes", () => {
    const t = createTerrain("2026-11-18", 1440, 900);
    const o = { h: 0, gx: 0, gy: 0 };
    const { gx, gy } = { ...t.sample(600, 450, o) };
    const e = 0.01;
    const dhdx = (t.sample(600 + e, 450, o).h - t.sample(600 - e, 450, o).h) / (2 * e);
    const dhdy = (t.sample(600, 450 + e, o).h - t.sample(600, 450 - e, o).h) / (2 * e);
    expect(gx).toBeCloseTo(dhdx * t.slopeScale, 3);
    expect(gy).toBeCloseTo(dhdy * t.slopeScale, 3);
  });

  it("drifts over time", () => {
    const t = createTerrain("2026-11-18", 1440, 900);
    const o = { h: 0, gx: 0, gy: 0 };
    const before = t.sample(600, 450, o).h;
    t.setTime(60);
    expect(t.sample(600, 450, o).h).not.toBe(before);
  });
});

describe("Cups", () => {
  it("always sit on the Green, with room around them, on any day and screen shape", () => {
    const day = new Date(2026, 0, 1);
    for (let d = 0; d < 120; d++) {
      const pin = pinSheetId(day);
      for (const [w, h] of [[1440, 900], [390, 844], [820, 1180], [2560, 1080]]) {
        const terrain = createTerrain(pin, w, h);
        for (const cup of cupLayout(w, h)) {
          for (const [dx, dy] of [[0, 0], [24, 0], [-24, 0], [0, 24], [0, -24]]) {
            expect(terrain.inGreen(cup.x + dx, cup.y + dy), `${pin} ${w}x${h} cup ${cup.index}`).toBe(true);
          }
        }
      }
      day.setDate(day.getDate() + 1);
    }
  });

  it("gives six Cups, stacked more vertically on portrait screens", () => {
    const spread = (cups: { y: number }[], h: number) => (Math.max(...cups.map((c) => c.y)) - Math.min(...cups.map((c) => c.y))) / h;
    expect(cupLayout(1440, 900)).toHaveLength(6);
    expect(cupLayout(390, 844).map((c) => c.index)).toEqual([0, 1, 2, 3, 4, 5]);
    expect(cupLayout(390, 844).every((c, i, all) => i === 0 || c.y > all[i - 1].y)).toBe(true);
    expect(spread(cupLayout(390, 844), 844)).toBeGreaterThan(0.4);
  });
});

describe("Putt", () => {
  it("only starts when the pointer is near the Ball", () => {
    expect(startAim(createBall(500, 500, false), { x: 900, y: 500 })).toBe(false);
    const ball = createBall(500, 500, false);
    expect(startAim(ball, { x: 520, y: 500 })).toBe(true);
    expect(ball.mode).toBe("aim");
  });

  it("is cancelled by a tiny drag and takes no stroke", () => {
    const ball = createBall(500, 500, false);
    startAim(ball, { x: 500, y: 500 });
    expect(releasePutt(ball, { x: 495, y: 500 })).toBe(false);
    expect(ball.mode).not.toBe("putt");
  });

  it("sends the Ball away from the drag, with capped power", () => {
    const ball = createBall(500, 500, false);
    startAim(ball, { x: 500, y: 500 });
    expect(releasePutt(ball, { x: 100, y: 500 })).toBe(true);
    expect(ball.vx).toBeGreaterThan(0);
    expect(ball.vy).toBeCloseTo(0);
    expect(Math.hypot(ball.vx, ball.vy)).toBeLessThanOrEqual(1700);
  });

  it("sinks in a Cup it rolls into and reports which one", () => {
    const ball = createBall(500, 500, false);
    startAim(ball, { x: 500, y: 500 });
    releasePutt(ball, { x: 420, y: 500 }); // enough power to roll the 300px to the Cup
    expect(roll(ball, flat())?.index).toBe(3);
    expect(ball.mode).toBe("sunk");
  });

  it("does not sink when putted the other way, and comes to rest", () => {
    const ball = createBall(500, 500, false);
    startAim(ball, { x: 500, y: 500 });
    releasePutt(ball, { x: 560, y: 500 });
    expect(roll(ball, flat())).toBeNull();
    expect(ball.mode).toBe("rest");
    expect(ball.x).toBeLessThan(500);
  });

  it("travels a shorter distance through the Rough", () => {
    const distance = (surface: Surface) => {
      const ball = createBall(500, 500, false);
      startAim(ball, { x: 500, y: 500 });
      releasePutt(ball, { x: 500, y: 560 });
      roll(ball, surface, []);
      return 500 - ball.y;
    };
    expect(distance(flat(false))).toBeLessThan(distance(flat(true)) / 2);
  });

  it("stays inside the screen", () => {
    const ball = createBall(500, 500, false);
    startAim(ball, { x: 500, y: 500 });
    releasePutt(ball, { x: 900, y: 500 });
    roll(ball, flat(), []);
    expect(ball.x).toBeGreaterThanOrEqual(0);
  });
});

describe("Break", () => {
  it("settles the following Ball downhill of the pointer", () => {
    const ball = createBall(500, 500, true);
    const world = { surface: flat(true, 0.6), cups: [], pointer: { x: 500, y: 500 }, follows: true };
    for (let i = 0; i < 600; i++) stepBall(ball, 1 / 60, world);
    expect(ball.mode).toBe("follow");
    expect(ball.x).toBeLessThan(495); // gx > 0 means uphill to the right
    expect(ball.y).toBeCloseTo(500, 0);
  });

  it("leaves the Ball where it is when it does not follow (touch, reduced motion)", () => {
    const ball = createBall(500, 500, false);
    const world = { surface: flat(true, 0.6), cups: [], pointer: { x: 100, y: 100 }, follows: false };
    for (let i = 0; i < 300; i++) stepBall(ball, 1 / 60, world);
    expect([ball.x, ball.y]).toEqual([500, 500]);
  });
});
