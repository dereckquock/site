import { type Point } from './ball';

/** Tilt beyond this many degrees from level counts as a full tilt. */
const MAX_DEG = 30;
/** Small wobbles of a hand-held phone are ignored. */
const DEAD_DEG = 1.5;

export type Level = { beta: number; gamma: number };

const toRad = Math.PI / 180;

/** Wraps an angle difference into -180..180, so a reading crossing ±180 does not jump. */
const wrap = (deg: number) => ((((deg + 180) % 360) + 360) % 360) - 180;

/**
 * Turns a deviceorientation reading into which way the Ball should roll on screen, each axis
 * -1..1. `level` is the reading taken as flat (how the visitor was holding the phone when tilt
 * started); `screenAngle` is the screen's rotation (0, 90, 180, 270), so the screen's
 * left/right/up/down stay right in landscape too.
 *
 * beta grows as the top of the phone comes up towards the visitor, so the Ball rolls down the
 * screen; gamma grows as the right edge dips, so the Ball rolls right.
 */
export function tiltFromOrientation(
	beta: number,
	gamma: number,
	level: Level,
	screenAngle: number,
	out: Point,
): Point {
	const dx = axis(gamma - level.gamma);
	const dy = axis(beta - level.beta);
	const t = screenAngle * toRad;
	const c = Math.round(Math.cos(t));
	const s = Math.round(Math.sin(t));
	out.x = dx * c + dy * s;
	out.y = -dx * s + dy * c;
	return out;
}

function axis(deg: number) {
	const d = Math.max(-MAX_DEG, Math.min(MAX_DEG, wrap(deg)));
	if (Math.abs(d) < DEAD_DEG) return 0;
	const eased = Math.sign(d) * (Math.abs(d) - DEAD_DEG);
	return Math.sin(eased * toRad) / Math.sin((MAX_DEG - DEAD_DEG) * toRad);
}
