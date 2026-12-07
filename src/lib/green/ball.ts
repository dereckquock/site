import { type Slope } from './terrain';

export type Ball = {
	immune: number;
	mode: BallMode;
	restTime: number;
	vx: number;
	vy: number;
	x: number;
	y: number;
};
/**
 * follow: trails the pointer, settling downhill of it (the Break)
 * aim:    held still while the visitor drags back
 * putt:   rolling freely after release
 * rest:   stopped; resumes following shortly if this device follows
 * tilt:   rolled by tilting the phone; never comes to rest
 * sunk:   in a Cup; the caller takes over
 */
export type BallMode = 'aim' | 'follow' | 'putt' | 'rest' | 'sunk' | 'tilt';
export type Cup = Point & { index: number };
export type Point = { x: number; y: number };

/** The part of the Terrain the Ball needs. */
export type Surface = {
	height: number;
	inGreen(x: number, y: number): boolean;
	sample(x: number, y: number, out: Slope): Slope;
	width: number;
};

export type World = {
	cups: Cup[];
	follows: boolean;
	pointer: Point;
	surface: Surface;
	/**
	 * How the phone is tilted, on the plane: each axis -1..1 (roughly the sine of the tilt),
	 * pointing the way the Ball should roll. Set only while tilt control is on.
	 */
	tilt?: null | Point;
};

const GRAB_RADIUS = 70;
const MIN_DRAG = 12;
const POWER = 6;
export const MAX_SPEED = 1700;
const FOLLOW_SPRING = 60;
const FOLLOW_DAMPING = 10;
const FOLLOW_BREAK = 1300;
const ROLL_BREAK = 950;
const GREEN_FRICTION = 1.5;
const ROUGH_FRICTION = 6;
const STOP_SPEED = 16;
const CUP_PULL_RADIUS = 50;
const CUP_PULL = 40;
const CUP_RADIUS = 15;
const CUP_MAX_SPEED = 700;
const REST_BEFORE_FOLLOW = 0.9;
const EDGE = 8;
/** Acceleration from a full tilt, px/s². */
const TILT_GRAVITY = 1900;
/** The Green's slopes still bend the Ball under tilt, but gently enough that the phone wins. */
const TILT_BREAK = 380;
const TILT_FRICTION = 1.8;
const BOUNCE = 0.6;

const slope: Slope = { gx: 0, gy: 0, h: 0 };

export function createBall(x: number, y: number, follows: boolean): Ball {
	return {
		immune: 0,
		mode: follows ? 'follow' : 'rest',
		restTime: 0,
		vx: 0,
		vy: 0,
		x,
		y,
	};
}

/** How hard a release from `pointer` would hit, 0..1. */
export function puttPower(ball: Ball, pointer: Point): number {
	return (
		Math.min(
			MAX_SPEED,
			Math.hypot(ball.x - pointer.x, ball.y - pointer.y) * POWER,
		) / MAX_SPEED
	);
}

/** Pointer released. Returns true if a stroke was taken. */
export function releasePutt(ball: Ball, pointer: Point): boolean {
	if (ball.mode !== 'aim') return false;
	const dx = ball.x - pointer.x;
	const dy = ball.y - pointer.y;
	const len = Math.hypot(dx, dy);
	if (len < MIN_DRAG) {
		ball.mode = 'rest';
		ball.restTime = REST_BEFORE_FOLLOW;
		return false;
	}
	const speed = Math.min(MAX_SPEED, len * POWER);
	ball.vx = (dx / len) * speed;
	ball.vy = (dy / len) * speed;
	ball.mode = 'putt';
	return true;
}

/** Pointer went down. Returns true if the visitor has grabbed the Ball. */
export function startAim(ball: Ball, pointer: Point): boolean {
	if (ball.mode !== 'follow' && ball.mode !== 'rest') return false;
	if (Math.hypot(ball.x - pointer.x, ball.y - pointer.y) > GRAB_RADIUS)
		return false;
	ball.mode = 'aim';
	ball.vx = ball.vy = 0;
	return true;
}

/** Advances the Ball by dt seconds. Returns the Cup it sank in, if any. */
export function stepBall(ball: Ball, dt: number, world: World): Cup | null {
	const { surface } = world;
	if (ball.mode === 'sunk') return null;
	if (world.tilt) ball.mode = 'tilt';
	else if (ball.mode === 'tilt') ball.mode = 'rest';
	if (ball.mode === 'aim') return null;
	if (ball.mode === 'rest') {
		ball.restTime += dt;
		if (world.follows && ball.restTime > REST_BEFORE_FOLLOW)
			ball.mode = 'follow';
		return null;
	}

	surface.sample(ball.x, ball.y, slope);
	if (ball.mode === 'follow') {
		ball.vx +=
			((world.pointer.x - ball.x) * FOLLOW_SPRING -
				ball.vx * FOLLOW_DAMPING -
				slope.gx * FOLLOW_BREAK) *
			dt;
		ball.vy +=
			((world.pointer.y - ball.y) * FOLLOW_SPRING -
				ball.vy * FOLLOW_DAMPING -
				slope.gy * FOLLOW_BREAK) *
			dt;
	} else {
		const tilt = ball.mode === 'tilt' ? world.tilt : null;
		const brk = tilt ? TILT_BREAK : ROLL_BREAK;
		let ax = -slope.gx * brk + (tilt ? tilt.x * TILT_GRAVITY : 0);
		let ay = -slope.gy * brk + (tilt ? tilt.y * TILT_GRAVITY : 0);
		ball.immune = Math.max(0, ball.immune - dt);
		if (ball.immune === 0) {
			const speed = Math.hypot(ball.vx, ball.vy);
			for (const cup of world.cups) {
				const d = Math.hypot(cup.x - ball.x, cup.y - ball.y);
				if (d < CUP_PULL_RADIUS) {
					ax += (cup.x - ball.x) * CUP_PULL;
					ay += (cup.y - ball.y) * CUP_PULL;
				}
				if (d < CUP_RADIUS && speed < CUP_MAX_SPEED) {
					ball.mode = 'sunk';
					ball.vx = ball.vy = 0;
					return cup;
				}
			}
		}
		ball.vx += ax * dt;
		ball.vy += ay * dt;
		const friction = Math.exp(
			-(surface.inGreen(ball.x, ball.y)
				? tilt
					? TILT_FRICTION
					: GREEN_FRICTION
				: ROUGH_FRICTION) * dt,
		);
		ball.vx *= friction;
		ball.vy *= friction;
		if (!tilt && Math.hypot(ball.vx, ball.vy) < STOP_SPEED) {
			ball.vx = ball.vy = 0;
			ball.mode = 'rest';
			ball.restTime = 0;
			return null;
		}
	}

	ball.x += ball.vx * dt;
	ball.y += ball.vy * dt;
	if (ball.x < EDGE) {
		ball.x = EDGE;
		ball.vx *= -BOUNCE;
	}
	if (ball.x > surface.width - EDGE) {
		ball.x = surface.width - EDGE;
		ball.vx *= -BOUNCE;
	}
	if (ball.y < EDGE) {
		ball.y = EDGE;
		ball.vy *= -BOUNCE;
	}
	if (ball.y > surface.height - EDGE) {
		ball.y = surface.height - EDGE;
		ball.vy *= -BOUNCE;
	}
	return null;
}
