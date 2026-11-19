import { createBall, puttPower, releasePutt, startAim, stepBall, type Ball, type Cup, type Point } from "@/lib/green/ball";
import { isPortrait } from "@/lib/green/layout";
import { pinSheetId, pinSheetLabel } from "@/lib/green/pin-sheet";
import { seededRandom } from "@/lib/green/rng";
import { createTerrain, type Slope, type Terrain } from "@/lib/green/terrain";

export type GreenElements = {
  root: HTMLElement;
  terrain: HTMLCanvasElement;
  fx: HTMLCanvasElement;
  /** The hole element of each Cup, in Section order. */
  holes: HTMLElement[];
  strokes: HTMLElement;
  pin: HTMLElement;
  reveal: HTMLElement;
};

export type GreenOptions = { hrefs: string[]; navigate(href: string): void };

const INK = "244,231,208";
const AMBER = "#f0a83c";
const STROKES_KEY = "dq:strokes";
const RELIEF_CELL = 8;
const SLAB_DEPTH = 16;
const FLAG_HEIGHT = 62;
/** Index of the Section the visitor last opened, so the Ball can pop back out of that Cup. */
export const LAST_SECTION_KEY = "dq:last";

const store = {
  get(key: string) {
    try { return sessionStorage.getItem(key); } catch { return null; }
  },
  set(key: string, value: string) {
    try { sessionStorage.setItem(key, value); } catch { /* private mode: the count just doesn't persist */ }
  },
  remove(key: string) {
    try { sessionStorage.removeItem(key); } catch { /* ignore */ }
  },
};

type Tracer = { from: Point; to: Point; ctrl: Point; t: number; dur: number; index: number };

/**
 * Runs the Landing Scene: draws the Green, moves the Ball, handles Putts, and plays the Tracer
 * before handing navigation back. Everything it changes is undone by the returned cleanup, which
 * matters because Next keeps this page mounted (hidden) while a Section is open.
 */
export function mountGreen(el: GreenElements, opts: GreenOptions): () => void {
  const tx = el.terrain.getContext("2d")!;
  const fx = el.fx.getContext("2d")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const follows = !reduced && matchMedia("(hover: hover) and (pointer: fine)").matches;

  const today = new Date();
  const pin = pinSheetId(today);
  el.pin.textContent = pinSheetLabel(today);

  let W = 0;
  let H = 0;
  let terrain: Terrain | null = null;
  let greenPath = new Path2D();
  let stipple: { x: number; y: number; threshold: number; inside: boolean }[] = [];
  let cups: Cup[] = [];
  let ball: Ball | null = null;
  const pointer: Point = { x: 0, y: 0 };
  let strokes = Number(store.get(STROKES_KEY)) || 0;
  let justPutt = false;
  let leaving = false;
  let sinking: { cup: Cup; t: number } | null = null;
  let ballScale = 1;
  let tracer: Tracer | null = null;
  let time = 0;
  let last = performance.now();
  let raf = 0;
  let navTimer: ReturnType<typeof setTimeout> | undefined;
  const slope: Slope = { h: 0, gx: 0, gy: 0 };
  // the relief is shaded at low resolution and scaled up, and only refreshed every few frames
  const relief = document.createElement("canvas");
  const reliefCtx = relief.getContext("2d")!;
  let reliefImage = reliefCtx.createImageData(1, 1);
  let frameNo = 0;

  const showStrokes = () => { el.strokes.textContent = `strokes ${strokes}`; };
  showStrokes();

  function readCups() {
    const box = el.root.getBoundingClientRect();
    cups = el.holes.map((hole, index) => {
      const r = hole.getBoundingClientRect();
      return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, index };
    });
  }

  function build() {
    const width = el.root.clientWidth;
    const height = el.root.clientHeight;
    if (!width || !height) return;
    const resized = width !== W || height !== H;
    W = width;
    H = height;
    const dpr = Math.min(2, devicePixelRatio || 1);
    for (const [canvas, ctx] of [[el.terrain, tx], [el.fx, fx]] as const) {
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    relief.width = Math.ceil(W / RELIEF_CELL);
    relief.height = Math.ceil(H / RELIEF_CELL);
    reliefImage = reliefCtx.createImageData(relief.width, relief.height);
    frameNo = 0;
    terrain = createTerrain(pin, W, H);
    terrain.setTime(time);
    greenPath = new Path2D();
    terrain.greenOutline(160).forEach(([x, y], k) => (k ? greenPath.lineTo(x, y) : greenPath.moveTo(x, y)));
    greenPath.closePath();
    const r = seededRandom(pin + ":stipple");
    stipple = Array.from({ length: Math.floor((W * H) / 70) }, () => {
      const x = r() * W;
      const y = r() * H;
      return { x, y, threshold: r(), inside: terrain!.inGreen(x, y) };
    });
    readCups();
    if (!ball || resized) placeBall();
  }

  function placeBall() {
    const from = store.get(LAST_SECTION_KEY);
    const cup = from === null ? undefined : cups[Number(from)];
    store.remove(LAST_SECTION_KEY);
    if (cup && !ball) {
      // back from a Section: the Ball pops out of that Section's Cup, towards the middle of the Green
      ball = createBall(cup.x, cup.y, follows);
      const dx = W / 2 - cup.x;
      const dy = H * 0.52 - cup.y;
      const len = Math.hypot(dx, dy) || 1;
      ball.mode = "putt";
      ball.vx = (dx / len) * 300;
      ball.vy = (dy / len) * 300;
      ball.immune = 0.5;
    } else {
      const spot = isPortrait(W, H) ? { x: W * 0.5, y: H * 0.51 } : { x: W * 0.62, y: H * 0.5 };
      ball = createBall(spot.x, spot.y, follows);
    }
    pointer.x = ball.x;
    pointer.y = ball.y;
  }

  // ---------- drawing ----------
  /** Hillshade: slopes facing the top-left light brighten, slopes facing away fall into shadow. */
  function shadeRelief(t: Terrain) {
    const data = reliefImage.data;
    let i = 0;
    for (let y = 0; y < relief.height; y++) {
      for (let x = 0; x < relief.width; x++) {
        t.sample((x + 0.5) * RELIEF_CELL, (y + 0.5) * RELIEF_CELL, slope);
        const lit = -(slope.gx * 0.6 + slope.gy * 0.8) + slope.h * 0.12;
        const bright = lit > 0;
        data[i++] = bright ? 240 : 0;
        data[i++] = bright ? 255 : 26;
        data[i++] = bright ? 200 : 12;
        // capped so labels stay readable on the brightest and darkest slopes
        data[i++] = Math.min(bright ? 105 : 135, Math.abs(lit) * (bright ? 110 : 150));
      }
    }
    reliefCtx.putImageData(reliefImage, 0, 0);
  }

  /** A flagstick in each Cup, carrying the Cup's number; the pennant waves and casts a shadow. */
  function drawFlags() {
    fx.lineCap = "round";
    fx.textAlign = "center";
    fx.textBaseline = "middle";
    fx.font = '500 11px ui-monospace, "DM Mono", monospace';
    for (const cup of cups) {
      const wave = Math.sin(time * 2.6 + cup.index * 1.7);
      const flutter = Math.sin(time * 4.1 + cup.index) * 2;
      const top = cup.y - FLAG_HEIGHT;
      // shadow, falling away from the top-left light
      fx.strokeStyle = fx.fillStyle = "rgba(3,22,11,.28)";
      fx.lineWidth = 3;
      fx.beginPath();
      fx.moveTo(cup.x, cup.y);
      fx.lineTo(cup.x + 38, cup.y + 24);
      fx.stroke();
      fx.beginPath();
      fx.moveTo(cup.x + 38, cup.y + 24);
      fx.lineTo(cup.x + 60 + wave * 2, cup.y + 22);
      fx.lineTo(cup.x + 29, cup.y + 18);
      fx.fill();
      // pole
      fx.strokeStyle = "rgba(4,19,11,.55)";
      fx.lineWidth = 4;
      fx.beginPath();
      fx.moveTo(cup.x, cup.y);
      fx.lineTo(cup.x, top);
      fx.stroke();
      fx.strokeStyle = `rgb(${INK})`;
      fx.lineWidth = 2;
      fx.stroke();
      // pennant
      const tipX = cup.x + 34 + wave * 2;
      const tipY = top + 11 + flutter;
      fx.fillStyle = AMBER;
      fx.beginPath();
      fx.moveTo(cup.x + 1, top);
      fx.quadraticCurveTo(cup.x + 17, top + 2 - wave * 3, tipX, tipY);
      fx.quadraticCurveTo(cup.x + 17, top + 20 + wave * 3, cup.x + 1, top + 22);
      fx.closePath();
      fx.fill();
      fx.fillStyle = "#123a24";
      fx.fillText(String(cup.index + 1), cup.x + 11, top + 11.5 + flutter * 0.2);
    }
  }

  function drawTerrain(b: Ball) {
    const t = terrain!;
    tx.clearRect(0, 0, W, H);
    // Rough is the page background. The Green is a raised slab: cast shadow and side wall first...
    tx.lineJoin = "round";
    tx.lineWidth = 34;
    tx.save();
    tx.translate(0, SLAB_DEPTH);
    tx.shadowColor = "rgba(0,0,0,.5)";
    tx.shadowBlur = 40;
    tx.shadowOffsetY = 24;
    tx.fillStyle = tx.strokeStyle = "#113823";
    tx.fill(greenPath);
    tx.shadowColor = "transparent";
    tx.stroke(greenPath);
    tx.restore();
    // ...then the fringe, bevelled so it catches light from the top-left...
    tx.strokeStyle = "#2f7d4c";
    tx.stroke(greenPath);
    const bevel = tx.createLinearGradient(0, 0, W, H);
    bevel.addColorStop(0, "rgba(255,255,255,.32)");
    bevel.addColorStop(0.5, "rgba(255,255,255,0)");
    bevel.addColorStop(1, "rgba(0,0,0,.28)");
    tx.strokeStyle = bevel;
    tx.stroke(greenPath);
    // ...then the mown putting surface, with the Terrain shaded as relief
    tx.fillStyle = "#3f9a5f";
    tx.fill(greenPath);
    if (frameNo++ % 4 === 0) shadeRelief(t);
    tx.save();
    tx.clip(greenPath);
    tx.imageSmoothingEnabled = true;
    tx.imageSmoothingQuality = "high";
    tx.drawImage(relief, 0, 0, W, H);
    tx.translate(W / 2, H / 2);
    tx.rotate(-0.55);
    const reach = Math.hypot(W, H);
    const band = Math.max(48, Math.min(75, W / 12));
    tx.fillStyle = "rgba(255,255,255,.055)";
    for (let x = -reach; x < reach; x += band * 2) tx.fillRect(x, -reach, band, reach * 2);
    tx.restore();

    tx.fillStyle = "rgba(6,28,16,.55)";
    for (const p of stipple) if (!p.inside && p.threshold < 0.45) tx.fillRect(p.x, p.y, 2, 2);
    // stipple shading: lit from the top-left, so slopes read as relief
    tx.fillStyle = "rgba(236,255,228,.9)";
    for (const p of stipple) {
      if (!p.inside) continue;
      t.sample(p.x, p.y, slope);
      if (p.threshold < 0.3 + (slope.gx * -0.6 + slope.gy * -0.8) * 0.55 + slope.h * 0.08) tx.fillRect(p.x, p.y, 1.7, 1.7);
    }

    // slope arrows around the Ball point downhill, like a green-reading book
    tx.strokeStyle = `rgb(${INK})`;
    tx.lineWidth = 1.3;
    const grid = 64;
    const radius = 230;
    for (let y = grid / 2; y < H; y += grid) {
      for (let x = grid / 2; x < W; x += grid) {
        const d = Math.hypot(x - b.x, y - b.y);
        if (d > radius || !t.inGreen(x, y)) continue;
        t.sample(x, y, slope);
        const m = Math.hypot(slope.gx, slope.gy);
        if (m < 0.03) continue;
        const ux = -slope.gx / m;
        const uy = -slope.gy / m;
        const len = 8 + Math.min(1, m) * 18;
        const ex = x + (ux * len) / 2;
        const ey = y + (uy * len) / 2;
        tx.globalAlpha = (1 - d / radius) * 0.9;
        tx.beginPath();
        tx.moveTo(x - (ux * len) / 2, y - (uy * len) / 2);
        tx.lineTo(ex, ey);
        tx.lineTo(ex - ux * 5 - uy * 3.5, ey - uy * 5 + ux * 3.5);
        tx.moveTo(ex, ey);
        tx.lineTo(ex - ux * 5 + uy * 3.5, ey - uy * 5 - ux * 3.5);
        tx.stroke();
      }
    }
    tx.globalAlpha = 1;
  }

  const bezier = (p0: Point, p1: Point, p2: Point, u: number): Point => ({
    x: (1 - u) * (1 - u) * p0.x + 2 * (1 - u) * u * p1.x + u * u * p2.x,
    y: (1 - u) * (1 - u) * p0.y + 2 * (1 - u) * u * p1.y + u * u * p2.y,
  });

  function drawFx(b: Ball, dt: number) {
    fx.clearRect(0, 0, W, H);
    drawFlags();
    if (b.mode === "aim") {
      const dx = b.x - pointer.x;
      const dy = b.y - pointer.y;
      const len = Math.hypot(dx, dy) || 1;
      const reach = 40 + puttPower(b, pointer) * 260;
      fx.strokeStyle = `rgba(${INK},.5)`;
      fx.lineWidth = 1;
      fx.beginPath();
      fx.moveTo(b.x, b.y);
      fx.lineTo(pointer.x, pointer.y);
      fx.stroke();
      fx.strokeStyle = AMBER;
      fx.lineWidth = 2;
      fx.lineCap = "round";
      fx.setLineDash([2, 8]);
      fx.beginPath();
      fx.moveTo(b.x, b.y);
      fx.lineTo(b.x + (dx / len) * reach, b.y + (dy / len) * reach);
      fx.stroke();
      fx.setLineDash([]);
    }
    if (tracer) {
      tracer.t += dt;
      const k = Math.min(1, tracer.t / tracer.dur);
      const eased = 1 - Math.pow(1 - k, 2.2);
      fx.strokeStyle = AMBER;
      fx.lineCap = "round";
      let prev = tracer.from;
      const steps = 48;
      for (let s = 1; s <= steps; s++) {
        const p = bezier(tracer.from, tracer.ctrl, tracer.to, (eased * s) / steps);
        fx.globalAlpha = 0.15 + 0.85 * (s / steps);
        fx.lineWidth = 1 + 2.5 * (s / steps);
        fx.beginPath();
        fx.moveTo(prev.x, prev.y);
        fx.lineTo(p.x, p.y);
        fx.stroke();
        prev = p;
      }
      fx.globalAlpha = 1;
      fx.fillStyle = `rgb(${INK})`;
      fx.beginPath();
      fx.arc(prev.x, prev.y, 6, 0, Math.PI * 2);
      fx.fill();
      if (k === 1) land();
      return;
    }
    if (leaving || ballScale <= 0) return;
    const r = 8 * ballScale;
    fx.fillStyle = "rgba(3,22,11,.4)";
    fx.beginPath();
    fx.ellipse(b.x + 6, b.y + 7, r * 1.15, r * 0.7, 0.5, 0, Math.PI * 2);
    fx.fill();
    // a lit sphere: highlight towards the top-left light, shaded underside
    const sphere = fx.createRadialGradient(b.x - r * 0.4, b.y - r * 0.45, r * 0.1, b.x, b.y, r);
    sphere.addColorStop(0, "#ffffff");
    sphere.addColorStop(0.55, `rgb(${INK})`);
    sphere.addColorStop(1, "#b9a886");
    fx.fillStyle = sphere;
    fx.beginPath();
    fx.arc(b.x, b.y, r, 0, Math.PI * 2);
    fx.fill();
  }

  // ---------- leaving for a Section ----------
  function go(index: number, from: Point) {
    if (leaving) return;
    leaving = true;
    store.set(LAST_SECTION_KEY, String(index));
    if (reduced) {
      opts.navigate(opts.hrefs[index]);
      return;
    }
    // the Tracer lands where the Section's title will appear
    const to = { x: W * 0.1 + 24, y: H * 0.2 };
    const d = Math.hypot(to.x - from.x, to.y - from.y);
    tracer = { from, to, ctrl: { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - Math.max(140, d * 0.45) }, t: 0, dur: 0.5 + d / 2200, index };
  }

  function land() {
    const { to, index } = tracer!;
    tracer = null;
    const r = el.reveal;
    r.style.transition = "none";
    r.style.clipPath = `circle(0px at ${to.x}px ${to.y}px)`;
    r.style.visibility = "visible";
    void r.offsetWidth; // commit the starting clip before animating
    r.style.transition = "";
    r.style.clipPath = `circle(${Math.hypot(W, H)}px at ${to.x}px ${to.y}px)`;
    navTimer = setTimeout(() => opts.navigate(opts.hrefs[index]), 520);
  }

  // ---------- input ----------
  const local = (e: PointerEvent | MouseEvent): Point => {
    const box = el.root.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };
  const onMove = (e: PointerEvent) => {
    const p = local(e);
    pointer.x = p.x;
    pointer.y = p.y;
  };
  const onDown = (e: PointerEvent) => {
    onMove(e);
    justPutt = false;
    if (!ball || leaving || e.button !== 0) return;
    // links are fair game: the Ball often sits on top of a Section label
    if (startAim(ball, pointer) && e.pointerType !== "mouse") e.preventDefault();
  };
  const onUp = (e: PointerEvent) => {
    if (!ball || ball.mode !== "aim") return;
    onMove(e);
    if (releasePutt(ball, pointer)) {
      justPutt = true;
      strokes += 1;
      store.set(STROKES_KEY, String(strokes));
      showStrokes();
    }
  };
  const onCancel = () => {
    if (ball?.mode === "aim") ball.mode = "rest";
  };
  const onClick = (e: MouseEvent) => {
    const link = (e.target as Element).closest<HTMLElement>("a[data-cup]");
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); // we navigate ourselves, after the Tracer
    if (justPutt || leaving) return;
    const index = Number(link.dataset.cup);
    // keyboard activation has no pointer position, so the Tracer starts from the Cup
    go(index, e.detail === 0 ? cups[index] : local(e));
  };

  // ---------- loop ----------
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    if (!terrain || !ball) return;
    if (!reduced) time += dt;
    terrain.setTime(time);
    if (sinking) {
      sinking.t += dt;
      const k = Math.min(1, sinking.t / 0.28);
      ball.x += (sinking.cup.x - ball.x) * 0.3;
      ball.y += (sinking.cup.y - ball.y) * 0.3;
      ballScale = 1 - k;
      if (k === 1) {
        const { cup } = sinking;
        sinking = null;
        go(cup.index, cup);
      }
    } else {
      const cup = stepBall(ball, dt, { surface: terrain, cups, pointer, follows });
      if (cup) sinking = { cup, t: 0 };
    }
    drawTerrain(ball);
    drawFx(ball, dt);
  }

  build();
  raf = requestAnimationFrame(frame);
  const resize = new ResizeObserver(build);
  resize.observe(el.root);
  document.fonts?.ready.then(readCups);
  el.root.addEventListener("pointerdown", onDown);
  el.root.addEventListener("click", onClick);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onCancel);

  return () => {
    cancelAnimationFrame(raf);
    clearTimeout(navTimer);
    resize.disconnect();
    el.root.removeEventListener("pointerdown", onDown);
    el.root.removeEventListener("click", onClick);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onCancel);
    el.reveal.style.visibility = "";
    el.reveal.style.clipPath = "";
  };
}
