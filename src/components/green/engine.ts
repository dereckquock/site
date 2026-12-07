import {
	type Ball,
	createBall,
	type Cup,
	type Point,
	puttPower,
	releasePutt,
	startAim,
	stepBall,
} from '@/lib/green/ball';
import { type Camera, createCamera, type Projected } from '@/lib/green/camera';
import { cupLayout, LANDSCAPE_SPOTS, PORTRAIT_SPOTS } from '@/lib/green/layout';
import { pinSheetId, pinSheetLabel } from '@/lib/green/pin-sheet';
import { seededRandom } from '@/lib/green/rng';
import {
	createTerrain,
	GREEN,
	type Slope,
	type Terrain,
} from '@/lib/green/terrain';
import { type Level, tiltFromOrientation } from '@/lib/green/tilt';

export type GreenElements = {
	/** Screen-space canvas for things that stand up: the Ball, flags, the aim line, the Tracer. */
	fx: HTMLCanvasElement;
	/** The how-to line; reworded once tilt control takes over. */
	hint: HTMLElement;
	/** The label of each Cup, in Section order; positioned here over its Cup. */
	labels: HTMLElement[];
	pin: HTMLElement;
	/** The tilted ground. Its CSS 3D transform is set here, from the Camera. */
	plane: HTMLElement;
	reveal: HTMLElement;
	root: HTMLElement;
	strokes: HTMLElement;
	/** Ground canvas, inside the plane, drawn in plane coordinates. */
	terrain: HTMLCanvasElement;
	/** Asks for motion access (iOS only shows its prompt after a tap). Hidden unless needed. */
	tilt: HTMLButtonElement;
};

export type GreenOptions = { hrefs: string[]; navigate(href: string): void };

const INK = '244,231,208';
const AMBER = '#f0a83c';
const STROKES_KEY = 'dq:strokes';
const RELIEF_CELL = 8;
const SLAB_DEPTH = 18;
const FLAG_HEIGHT = 66;
const CUP_RADIUS = 15;
const BALL_RADIUS = 8;
const TILT_HINT = 'tilt your phone to roll the ball · sink a cup to go there';
/** How quickly the Ball's sense of the tilt catches up with the phone, per second. */
const TILT_RESPONSE = 14;
/** iOS needs a tap to grant motion access; if no reading arrives this soon, offer the button. */
const TILT_PROBE_MS = 600;
/** Keeps the ground canvas affordable on large, dense screens. */
const MAX_GROUND_PIXELS = 6_500_000;
/** Index of the Section the visitor last opened, so the Ball can pop back out of that Cup. */
export const LAST_SECTION_KEY = 'dq:last';

const store = {
	get(key: string) {
		try {
			return sessionStorage.getItem(key);
		} catch {
			return null;
		}
	},
	remove(key: string) {
		try {
			sessionStorage.removeItem(key);
		} catch {
			/* ignore */
		}
	},
	set(key: string, value: string) {
		try {
			sessionStorage.setItem(key, value);
		} catch {
			/* private mode: the count just doesn't persist */
		}
	},
};

type Tracer = {
	ctrl: Point;
	dur: number;
	from: Point;
	index: number;
	t: number;
	to: Point;
};

/**
 * Runs the Landing Scene: draws the tilted Green, moves the Ball, handles Putts, and plays the
 * Tracer before handing navigation back. Physics happens on the flat plane; the Camera maps
 * between the plane and the screen. Everything changed here is undone by the returned cleanup,
 * which matters because Next keeps this page mounted (hidden) while a Section is open.
 */
export function mountGreen(el: GreenElements, opts: GreenOptions): () => void {
	const tx = el.terrain.getContext('2d')!;
	const fx = el.fx.getContext('2d')!;
	const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
	const follows =
		!reduced && matchMedia('(hover: hover) and (pointer: fine)').matches;

	const today = new Date();
	const pin = pinSheetId(today);
	el.pin.textContent = pinSheetLabel(today);

	// screen size, plane size
	let viewW = 0;
	let viewH = 0;
	let W = 0;
	let H = 0;
	let camera: Camera | null = null;
	let groundScale = 1;
	let terrain: null | Terrain = null;
	let greenPath = new Path2D();
	let stipple: { threshold: number; x: number; y: number }[] = [];
	let cups: Cup[] = [];
	let ball: Ball | null = null;
	/** Pointer on the plane (for physics) and on screen (for drawing). */
	const pointer: Point = { x: 0, y: 0 };
	const pointerScreen: Point = { x: 0, y: 0 };
	/** Tilt control: off (null) until the phone reports its orientation. Smoothed towards `tiltTarget`. */
	let tilt: null | Point = null;
	const tiltTarget: Point = { x: 0, y: 0 };
	let level: Level | null = null;
	let tiltProbe: ReturnType<typeof setTimeout> | undefined;
	let strokes = Number(store.get(STROKES_KEY)) || 0;
	let justPutt = false;
	let leaving = false;
	let sinking: null | { cup: Cup; t: number } = null;
	let ballScale = 1;
	let tracer: null | Tracer = null;
	let time = 0;
	let last = performance.now();
	let raf = 0;
	let navTimer: ReturnType<typeof setTimeout> | undefined;
	let frameNo = 0;
	const slope: Slope = { gx: 0, gy: 0, h: 0 };
	const a: Projected = { scale: 1, x: 0, y: 0 };
	const b2: Projected = { scale: 1, x: 0, y: 0 };
	// everything on the ground that never changes is painted once, then reused every frame
	const ground = document.createElement('canvas');
	const groundCtx = ground.getContext('2d')!;
	// the relief is shaded at low resolution and scaled up, and only refreshed every few frames
	const relief = document.createElement('canvas');
	const reliefCtx = relief.getContext('2d')!;
	let reliefImage = reliefCtx.createImageData(1, 1);

	const showStrokes = () => {
		el.strokes.textContent = `strokes ${strokes}`;
	};
	showStrokes();

	function build() {
		const width = el.root.clientWidth;
		const height = el.root.clientHeight;
		if (!width || !height) return;
		const resized = width !== viewW || height !== viewH;
		viewW = width;
		viewH = height;
		const cam = (camera = createCamera(viewW, viewH));
		W = cam.planeWidth;
		H = cam.planeHeight;
		const dpr = Math.min(2, devicePixelRatio || 1);

		// the ground: a plane tilted away from the visitor with a CSS 3D transform
		el.root.style.perspective = `${cam.perspective}px`;
		Object.assign(el.plane.style, {
			height: `${H}px`,
			top: `${viewH / 2 - cam.originY}px`,
			transform: `rotateX(${cam.tiltDeg}deg)`,
			transformOrigin: `50% ${cam.originY}px`,
			width: `${W}px`,
		});
		const groundW = W + cam.marginX * 2;
		groundScale = Math.min(dpr, Math.sqrt(MAX_GROUND_PIXELS / (groundW * H)));
		Object.assign(el.terrain.style, {
			height: `${H}px`,
			left: `${-cam.marginX}px`,
			width: `${groundW}px`,
		});
		for (const [canvas, ctx] of [
			[el.terrain, tx],
			[ground, groundCtx],
		] as const) {
			canvas.width = Math.round(groundW * groundScale);
			canvas.height = Math.round(H * groundScale);
			ctx.setTransform(
				groundScale,
				0,
				0,
				groundScale,
				cam.marginX * groundScale,
				0,
			);
		}
		el.fx.width = viewW * dpr;
		el.fx.height = viewH * dpr;
		fx.setTransform(dpr, 0, 0, dpr, 0, 0);

		relief.width = Math.ceil(W / RELIEF_CELL);
		relief.height = Math.ceil(H / RELIEF_CELL);
		reliefImage = reliefCtx.createImageData(relief.width, relief.height);
		frameNo = 0;
		terrain = createTerrain(pin, W, H);
		terrain.setTime(time);
		greenPath = new Path2D();
		terrain
			.greenOutline(160)
			.forEach(([x, y], k) =>
				k ? greenPath.lineTo(x, y) : greenPath.moveTo(x, y),
			);
		greenPath.closePath();
		const r = seededRandom(pin + ':stipple');
		stipple = [];
		for (let n = Math.floor((W * H) / 70); n > 0; n--) {
			const x = r() * W;
			const y = r() * H;
			const threshold = r();
			if (terrain.inGreen(x, y)) stipple.push({ threshold, x, y });
		}

		const portrait = viewH > viewW;
		cups = cupLayout(W, H, portrait);
		const spots = portrait ? PORTRAIT_SPOTS : LANDSCAPE_SPOTS;
		cups.forEach((cup, i) => {
			const s = cam.project(cup.x, cup.y, a);
			const label = el.labels[i];
			label.style.transform = `translate(${s.x}px, ${s.y}px) scale(${s.scale})`;
			label.dataset.flip = String(spots[i].flip);
			label.style.opacity = '1';
		});

		paintGround(cam);
		if (!ball || resized) placeBall();
	}

	function placeBall() {
		const from = store.get(LAST_SECTION_KEY);
		const cup = from === null ? undefined : cups[Number(from)];
		store.remove(LAST_SECTION_KEY);
		if (cup && !ball) {
			// back from a Section: the Ball pops out of that Section's Cup, towards the middle of the Green
			ball = createBall(cup.x, cup.y, follows);
			const dx = W * GREEN.cx - cup.x;
			const dy = H * GREEN.cy - cup.y;
			const len = Math.hypot(dx, dy) || 1;
			ball.mode = 'putt';
			ball.vx = (dx / len) * 300;
			ball.vy = (dy / len) * 300;
			ball.immune = 0.5;
		} else {
			const spot =
				viewH > viewW
					? { x: W * 0.5, y: H * 0.51 }
					: { x: W * 0.62, y: H * 0.52 };
			ball = createBall(spot.x, spot.y, follows);
		}
		pointer.x = ball.x;
		pointer.y = ball.y;
		camera!.project(ball.x, ball.y, a);
		pointerScreen.x = a.x;
		pointerScreen.y = a.y;
	}

	// ---------- the ground (plane coordinates; the CSS transform tilts it) ----------
	function paintGround(cam: Camera) {
		const g = groundCtx;
		g.clearRect(-cam.marginX, 0, W + cam.marginX * 2, H);
		// Rough speckle, including the extra ground beside the plane
		const r = seededRandom(pin + ':rough');
		g.fillStyle = 'rgba(6,28,16,.55)';
		for (let n = Math.floor(((W + cam.marginX * 2) * H) / 160); n > 0; n--) {
			const x = -cam.marginX + r() * (W + cam.marginX * 2);
			const y = r() * H;
			if (!terrain!.inGreen(x, y)) g.fillRect(x, y, 2, 2);
		}
		// the Green is a raised slab: cast shadow and the side wall facing the visitor...
		g.lineJoin = 'round';
		g.lineWidth = 34;
		g.save();
		g.translate(0, SLAB_DEPTH);
		g.shadowColor = 'rgba(0,0,0,.55)';
		g.shadowBlur = 44 * groundScale;
		g.shadowOffsetY = 26 * groundScale;
		g.fillStyle = g.strokeStyle = '#0f3320';
		g.fill(greenPath);
		g.shadowColor = 'transparent';
		g.stroke(greenPath);
		g.restore();
		// ...the fringe, bevelled so it catches light from the far left...
		g.strokeStyle = '#2f7d4c';
		g.stroke(greenPath);
		const bevel = g.createLinearGradient(0, 0, W, H);
		bevel.addColorStop(0, 'rgba(255,255,255,.32)');
		bevel.addColorStop(0.5, 'rgba(255,255,255,0)');
		bevel.addColorStop(1, 'rgba(0,0,0,.28)');
		g.strokeStyle = bevel;
		g.stroke(greenPath);
		// ...and the mown putting surface
		g.fillStyle = '#3f9a5f';
		g.fill(greenPath);
		g.save();
		g.clip(greenPath);
		g.translate(W / 2, H / 2);
		g.rotate(-0.55);
		const reach = Math.hypot(W, H);
		const band = Math.max(48, Math.min(75, W / 12));
		g.fillStyle = 'rgba(255,255,255,.055)';
		for (let x = -reach; x < reach; x += band * 2)
			g.fillRect(x, -reach, band, reach * 2);
		g.restore();
	}

	/** The holes lie on the plane, so the tilt turns them into ellipses. Drawn last so shading never washes them out. */
	function drawHoles(g: CanvasRenderingContext2D) {
		for (const cup of cups) {
			const hole = g.createRadialGradient(
				cup.x,
				cup.y + 5,
				2,
				cup.x,
				cup.y,
				CUP_RADIUS,
			);
			hole.addColorStop(0, '#010604');
			hole.addColorStop(0.7, '#04130b');
			hole.addColorStop(1, '#16432a');
			g.fillStyle = hole;
			g.beginPath();
			g.arc(cup.x, cup.y, CUP_RADIUS, 0, Math.PI * 2);
			g.fill();
			g.lineWidth = 2;
			g.strokeStyle = 'rgba(255,255,255,.85)';
			g.stroke();
		}
	}

	/** Hillshade: slopes facing the far-left light brighten, slopes facing away fall into shadow. */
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
				data[i++] = Math.min(
					bright ? 105 : 135,
					Math.abs(lit) * (bright ? 110 : 150),
				);
			}
		}
		reliefCtx.putImageData(reliefImage, 0, 0);
	}

	function drawGround(b: Ball, cam: Camera) {
		const t = terrain!;
		const groundW = W + cam.marginX * 2;
		tx.clearRect(-cam.marginX, 0, groundW, H);
		tx.drawImage(ground, -cam.marginX, 0, groundW, H);
		if (frameNo++ % 4 === 0) shadeRelief(t);
		tx.save();
		tx.clip(greenPath);
		tx.imageSmoothingEnabled = true;
		tx.imageSmoothingQuality = 'high';
		tx.drawImage(relief, 0, 0, W, H);
		tx.restore();

		// stipple shading on top of the relief, so slopes read up close too
		tx.fillStyle = 'rgba(236,255,228,.9)';
		for (const p of stipple) {
			t.sample(p.x, p.y, slope);
			if (
				p.threshold <
				0.3 + (slope.gx * -0.6 + slope.gy * -0.8) * 0.55 + slope.h * 0.08
			)
				tx.fillRect(p.x, p.y, 1.7, 1.7);
		}

		drawHoles(tx);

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

	// ---------- things that stand up (screen coordinates) ----------
	/** A flagstick standing in a Cup, carrying the Cup's number; the pennant waves and casts a shadow. */
	function drawFlag(cup: Cup, cam: Camera) {
		const wave = Math.sin(time * 2.6 + cup.index * 1.7);
		const flutter = Math.sin(time * 4.1 + cup.index) * 2;
		// shadow lies on the ground, falling away from the light
		cam.project(cup.x, cup.y, a);
		cam.project(cup.x + 46, cup.y + 30, b2);
		fx.strokeStyle = 'rgba(3,22,11,.3)';
		fx.lineWidth = 3 * a.scale;
		fx.beginPath();
		fx.moveTo(a.x, a.y);
		fx.lineTo(b2.x, b2.y);
		fx.stroke();

		fx.save();
		fx.translate(a.x, a.y);
		fx.scale(a.scale, a.scale);
		const top = -FLAG_HEIGHT;
		fx.strokeStyle = 'rgba(4,19,11,.55)';
		fx.lineWidth = 4;
		fx.beginPath();
		fx.moveTo(0, 0);
		fx.lineTo(0, top);
		fx.stroke();
		fx.strokeStyle = `rgb(${INK})`;
		fx.lineWidth = 2;
		fx.stroke();
		fx.fillStyle = AMBER;
		fx.beginPath();
		fx.moveTo(1, top);
		fx.quadraticCurveTo(
			17,
			top + 2 - wave * 3,
			34 + wave * 2,
			top + 11 + flutter,
		);
		fx.quadraticCurveTo(17, top + 20 + wave * 3, 1, top + 22);
		fx.closePath();
		fx.fill();
		fx.fillStyle = '#123a24';
		fx.fillText(String(cup.index + 1), 11, top + 11.5 + flutter * 0.2);
		fx.restore();
	}

	function drawBall(b: Ball, cam: Camera) {
		cam.project(b.x, b.y, a);
		const r = BALL_RADIUS * ballScale * a.scale;
		const cy = a.y - r * 0.8; // the Ball rests on the ground, so its centre sits above its contact point
		fx.fillStyle = 'rgba(3,22,11,.42)';
		fx.beginPath();
		fx.ellipse(
			a.x + r * 0.7,
			a.y + r * 0.1,
			r * 1.2,
			r * 0.5,
			0,
			0,
			Math.PI * 2,
		);
		fx.fill();
		const sphere = fx.createRadialGradient(
			a.x - r * 0.4,
			cy - r * 0.45,
			r * 0.1,
			a.x,
			cy,
			r,
		);
		sphere.addColorStop(0, '#ffffff');
		sphere.addColorStop(0.55, `rgb(${INK})`);
		sphere.addColorStop(1, '#b9a886');
		fx.fillStyle = sphere;
		fx.beginPath();
		fx.arc(a.x, cy, r, 0, Math.PI * 2);
		fx.fill();
	}

	const bezier = (p0: Point, p1: Point, p2: Point, u: number): Point => ({
		x: (1 - u) * (1 - u) * p0.x + 2 * (1 - u) * u * p1.x + u * u * p2.x,
		y: (1 - u) * (1 - u) * p0.y + 2 * (1 - u) * u * p1.y + u * u * p2.y,
	});

	function drawFx(b: Ball, cam: Camera, dt: number) {
		fx.clearRect(0, 0, viewW, viewH);
		fx.lineCap = 'round';
		fx.textAlign = 'center';
		fx.textBaseline = 'middle';
		fx.font = '500 11px ui-monospace, "DM Mono", monospace';
		const showBall = !leaving && !tracer && ballScale > 0;

		if (b.mode === 'aim') {
			// a straight line on the plane is a straight line on screen, so project just the ends
			const dx = b.x - pointer.x;
			const dy = b.y - pointer.y;
			const len = Math.hypot(dx, dy) || 1;
			const reach = 40 + puttPower(b, pointer) * 260;
			cam.project(b.x, b.y, a);
			cam.project(b.x + (dx / len) * reach, b.y + (dy / len) * reach, b2);
			fx.strokeStyle = `rgba(${INK},.5)`;
			fx.lineWidth = 1;
			fx.beginPath();
			fx.moveTo(a.x, a.y);
			fx.lineTo(pointerScreen.x, pointerScreen.y);
			fx.stroke();
			fx.strokeStyle = AMBER;
			fx.lineWidth = 2;
			fx.setLineDash([2, 8]);
			fx.beginPath();
			fx.moveTo(a.x, a.y);
			fx.lineTo(b2.x, b2.y);
			fx.stroke();
			fx.setLineDash([]);
		}

		// far to near, so nearer flags and the Ball overlap what is behind them
		let ballDrawn = !showBall;
		for (const cup of cups) {
			if (!ballDrawn && b.y < cup.y) {
				drawBall(b, cam);
				ballDrawn = true;
			}
			drawFlag(cup, cam);
		}
		if (!ballDrawn) drawBall(b, cam);

		if (tracer) {
			tracer.t += dt;
			const k = Math.min(1, tracer.t / tracer.dur);
			const eased = 1 - Math.pow(1 - k, 2.2);
			fx.strokeStyle = AMBER;
			let prev = tracer.from;
			const steps = 48;
			for (let s = 1; s <= steps; s++) {
				const p = bezier(
					tracer.from,
					tracer.ctrl,
					tracer.to,
					(eased * s) / steps,
				);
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
		}
	}

	// ---------- leaving for a Section ----------
	/** `from` is a screen position. */
	function go(index: number, from: Point) {
		if (leaving) return;
		leaving = true;
		store.set(LAST_SECTION_KEY, String(index));
		if (reduced) {
			opts.navigate(opts.hrefs[index]);
			return;
		}
		// the Tracer lands where the Section's title will appear
		const to = { x: viewW * 0.1 + 24, y: viewH * 0.2 };
		const d = Math.hypot(to.x - from.x, to.y - from.y);
		tracer = {
			ctrl: {
				x: (from.x + to.x) / 2,
				y: Math.min(from.y, to.y) - Math.max(140, d * 0.45),
			},
			dur: 0.5 + d / 2200,
			from,
			index,
			t: 0,
			to,
		};
	}

	function land() {
		const { index, to } = tracer!;
		tracer = null;
		const r = el.reveal;
		r.style.transition = 'none';
		r.style.clipPath = `circle(0px at ${to.x}px ${to.y}px)`;
		r.style.visibility = 'visible';
		void r.offsetWidth; // commit the starting clip before animating
		r.style.transition = '';
		r.style.clipPath = `circle(${Math.hypot(viewW, viewH)}px at ${to.x}px ${to.y}px)`;
		navTimer = setTimeout(() => opts.navigate(opts.hrefs[index]), 520);
	}

	const cupOnScreen = (cup: Cup): Point => {
		const s = camera!.project(cup.x, cup.y, a);
		return { x: s.x, y: s.y };
	};

	// ---------- input ----------
	const onMove = (e: MouseEvent | PointerEvent) => {
		if (!camera) return;
		const box = el.root.getBoundingClientRect();
		pointerScreen.x = e.clientX - box.left;
		pointerScreen.y = e.clientY - box.top;
		camera.unproject(pointerScreen.x, pointerScreen.y, pointer);
	};
	const onDown = (e: PointerEvent) => {
		onMove(e);
		justPutt = false;
		if (!ball || leaving || tilt || e.button !== 0) return;
		// links are fair game: the Ball often sits on top of a Section label
		if (startAim(ball, pointer) && e.pointerType !== 'mouse')
			e.preventDefault();
	};
	const onUp = (e: PointerEvent) => {
		if (!ball || ball.mode !== 'aim') return;
		onMove(e);
		if (releasePutt(ball, pointer)) {
			justPutt = true;
			strokes += 1;
			store.set(STROKES_KEY, String(strokes));
			showStrokes();
		}
	};
	const onCancel = () => {
		if (ball?.mode === 'aim') ball.mode = 'rest';
	};
	const onClick = (e: MouseEvent) => {
		const link = (e.target as Element).closest<HTMLElement>('a[data-cup]');
		if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		e.preventDefault(); // we navigate ourselves, after the Tracer
		if (justPutt || leaving) return;
		const index = Number(link.dataset.cup);
		onMove(e);
		// keyboard activation has no pointer position, so the Tracer starts from the Cup
		go(index, e.detail === 0 ? cupOnScreen(cups[index]) : { ...pointerScreen });
	};

	// ---------- tilt (phones) ----------
	const screenAngle = () =>
		screen.orientation?.angle ??
		(window as { orientation?: number }).orientation ??
		0;
	const onOrientation = (e: DeviceOrientationEvent) => {
		if (e.beta === null || e.gamma === null) return;
		// whatever way the phone is held when tilt starts (or the screen turns) counts as level
		level ??= { beta: e.beta, gamma: e.gamma };
		tiltFromOrientation(e.beta, e.gamma, level, screenAngle(), tiltTarget);
		if (!tilt) {
			tilt = { ...tiltTarget };
			clearTimeout(tiltProbe);
			el.tilt.hidden = true;
			el.hint.textContent = TILT_HINT;
			el.strokes.hidden = true;
			if (ball?.mode === 'aim') ball.mode = 'rest';
		}
	};
	const relevel = () => {
		level = null;
	};
	const askForTilt = () => {
		const Orientation = DeviceOrientationEvent as unknown as {
			requestPermission?: () => Promise<'denied' | 'granted'>;
		};
		Orientation.requestPermission?.()
			.then((state) => {
				if (state !== 'granted') el.tilt.hidden = true;
			})
			.catch(() => {
				el.tilt.hidden = true;
			});
	};
	const canTilt =
		typeof DeviceOrientationEvent !== 'undefined' &&
		matchMedia('(pointer: coarse)').matches;
	if (canTilt) {
		// Android (and iOS once granted for this page) just starts sending readings; iOS asks first
		window.addEventListener('deviceorientation', onOrientation);
		screen.orientation?.addEventListener('change', relevel);
		const needsAsking =
			typeof (
				DeviceOrientationEvent as unknown as { requestPermission?: unknown }
			).requestPermission === 'function';
		if (needsAsking)
			tiltProbe = setTimeout(() => {
				if (!tilt) el.tilt.hidden = false;
			}, TILT_PROBE_MS);
		el.tilt.addEventListener('click', askForTilt);
	}

	// ---------- loop ----------
	function frame(now: number) {
		raf = requestAnimationFrame(frame);
		const dt = Math.min(0.033, (now - last) / 1000);
		last = now;
		if (!terrain || !ball || !camera) return;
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
				go(cup.index, cupOnScreen(cup));
			}
		} else {
			if (tilt) {
				const k = 1 - Math.exp(-TILT_RESPONSE * dt);
				tilt.x += (tiltTarget.x - tilt.x) * k;
				tilt.y += (tiltTarget.y - tilt.y) * k;
			}
			const cup = stepBall(ball, dt, {
				cups,
				follows,
				pointer,
				surface: terrain,
				tilt,
			});
			if (cup) sinking = { cup, t: 0 };
			else if (ball.mode === 'putt' || ball.mode === 'tilt') {
				// the plane is larger than the screen, so the edge of the screen is the wall
				const hit = camera.clampToView(ball, 10);
				if (hit.x) ball.vx *= -0.6;
				if (hit.y) ball.vy *= -0.6;
			}
		}
		drawGround(ball, camera);
		drawFx(ball, camera, dt);
	}

	build();
	raf = requestAnimationFrame(frame);
	const resize = new ResizeObserver(build);
	resize.observe(el.root);
	el.root.addEventListener('pointerdown', onDown);
	el.root.addEventListener('click', onClick);
	window.addEventListener('pointermove', onMove);
	window.addEventListener('pointerup', onUp);
	window.addEventListener('pointercancel', onCancel);

	return () => {
		cancelAnimationFrame(raf);
		clearTimeout(navTimer);
		clearTimeout(tiltProbe);
		window.removeEventListener('deviceorientation', onOrientation);
		screen.orientation?.removeEventListener('change', relevel);
		el.tilt.removeEventListener('click', askForTilt);
		resize.disconnect();
		el.root.removeEventListener('pointerdown', onDown);
		el.root.removeEventListener('click', onClick);
		window.removeEventListener('pointermove', onMove);
		window.removeEventListener('pointerup', onUp);
		window.removeEventListener('pointercancel', onCancel);
		el.reveal.style.visibility = '';
		el.reveal.style.clipPath = '';
	};
}
