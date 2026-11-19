import { describe, expect, it } from "vitest";
import { createCamera } from "./camera";
import { cupLayout } from "./layout";
import { createTerrain } from "./terrain";

const VIEWS = [[1440, 900], [390, 844], [1024, 768], [2560, 1080]];
const p = () => ({ x: 0, y: 0, scale: 0 });

describe("Camera", () => {
  it("maps a screen point to the Green and back to the same screen point", () => {
    for (const [w, h] of VIEWS) {
      const cam = createCamera(w, h);
      for (const [sx, sy] of [[w / 2, h / 2], [10, 10], [w - 10, h - 10], [w * 0.3, h * 0.8]]) {
        const plane = cam.unproject(sx, sy, { x: 0, y: 0 });
        const back = cam.project(plane.x, plane.y, p());
        expect(back.x).toBeCloseTo(sx, 6);
        expect(back.y).toBeCloseTo(sy, 6);
      }
    }
  });

  it("draws far things smaller and higher on screen than near things", () => {
    const cam = createCamera(1440, 900);
    const far = cam.project(720, cam.planeHeight * 0.1, p());
    const near = cam.project(720, cam.planeHeight * 0.9, p());
    expect(far.scale).toBeLessThan(near.scale);
    expect(far.y).toBeLessThan(near.y);
  });

  it("covers the whole screen with ground", () => {
    for (const [w, h] of VIEWS) {
      const cam = createCamera(w, h);
      expect(cam.project(0, 0, p()).y).toBeLessThanOrEqual(0);
      expect(cam.project(0, cam.planeHeight, p()).y).toBeGreaterThanOrEqual(h);
      expect(cam.project(-cam.marginX, 0, p()).x).toBeLessThanOrEqual(0);
      expect(cam.project(cam.planeWidth + cam.marginX, 0, p()).x).toBeGreaterThanOrEqual(w);
    }
  });

  it("keeps every Cup on screen, on the Green", () => {
    for (const [w, h] of VIEWS) {
      const cam = createCamera(w, h);
      const terrain = createTerrain("2026-11-18", cam.planeWidth, cam.planeHeight);
      for (const cup of cupLayout(cam.planeWidth, cam.planeHeight, h > w)) {
        const s = cam.project(cup.x, cup.y, p());
        expect(s.x > 30 && s.x < w - 30 && s.y > 30 && s.y < h - 30, `${w}x${h} cup ${cup.index}`).toBe(true);
        expect(terrain.inGreen(cup.x, cup.y)).toBe(true);
      }
    }
  });

  it("pulls a point that left the screen back to its edge", () => {
    const cam = createCamera(1440, 900);
    const point = { x: -400, y: cam.planeHeight + 300 };
    expect(cam.clampToView(point, 10)).toEqual({ x: true, y: true });
    const s = cam.project(point.x, point.y, p());
    expect(s.x).toBeCloseTo(10, 4);
    expect(s.y).toBeCloseTo(890, 4);
    const inside = { x: 700, y: 500 };
    expect(cam.clampToView(inside, 10)).toEqual({ x: false, y: false });
    expect(inside).toEqual({ x: 700, y: 500 });
  });
});
