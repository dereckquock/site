export type Camera = {
	/** Moves a plane point back inside what the visitor can see. Returns which axes were clamped. */
	clampToView(point: PlanePoint, inset: number): { x: boolean; y: boolean };
	/** Extra ground needed left and right of the plane so the far corners of the screen are covered. */
	marginX: number;
	/** Where the plane's rotation axis sits, px down from the plane's far edge. */
	originY: number;
	/** CSS `perspective` distance, px. */
	perspective: number;
	planeHeight: number;
	planeWidth: number;
	project(x: number, y: number, out: Projected): Projected;
	tiltDeg: number;
	unproject(screenX: number, screenY: number, out: PlanePoint): PlanePoint;
	viewHeight: number;
	viewWidth: number;
};
export type PlanePoint = { x: number; y: number };

/**
 * The tilted view of the Green. The Green is a flat plane (where the Ball's physics happens)
 * seen from above and behind, so far Cups are smaller and higher on screen.
 *
 * Plane coordinates: x across, y away-to-near, origin at the plane's far-left corner.
 * Screen coordinates: CSS pixels from the top-left of the viewport.
 *
 * The same numbers drive the CSS 3D transform that draws the ground, so anything drawn in
 * screen space (Ball, flags, labels) lines up with it.
 */
export type Projected = { scale: number; x: number; y: number };

export const TILT_DEG = 36;
const OVERSCAN = 24;

export function createCamera(viewWidth: number, viewHeight: number): Camera {
	const tilt = (TILT_DEG * Math.PI) / 180;
	const cos = Math.cos(tilt);
	const sin = Math.sin(tilt);
	const perspective = 1.6 * viewHeight;
	const cx = viewWidth / 2;
	const cy = viewHeight / 2;

	// v is the distance along the plane from the rotation axis (negative = farther away)
	const vAtScreenY = (fromCentre: number) =>
		(perspective * fromCentre) / (perspective * cos + fromCentre * sin);
	const scaleAt = (v: number) => perspective / (perspective - v * sin);

	const vFar = vAtScreenY(-cy - OVERSCAN);
	const vNear = vAtScreenY(cy + OVERSCAN);
	const planeWidth = viewWidth;
	const planeHeight = vNear - vFar;

	return {
		clampToView(point, inset) {
			const hit = { x: false, y: false };
			const minY = vAtScreenY(inset - cy) - vFar;
			const maxY = vAtScreenY(cy - inset) - vFar;
			if (point.y < minY) {
				point.y = minY;
				hit.y = true;
			}
			if (point.y > maxY) {
				point.y = maxY;
				hit.y = true;
			}
			const reach = (cx - inset) / scaleAt(point.y + vFar);
			const u = point.x - planeWidth / 2;
			if (Math.abs(u) > reach) {
				point.x = planeWidth / 2 + Math.sign(u) * reach;
				hit.x = true;
			}
			return hit;
		},
		marginX: Math.max(0, Math.ceil(cx / scaleAt(vFar) - planeWidth / 2) + 8),
		originY: -vFar,
		perspective,
		planeHeight,
		planeWidth,
		project(x, y, out) {
			const v = y + vFar;
			const k = scaleAt(v);
			out.x = cx + (x - planeWidth / 2) * k;
			out.y = cy + v * cos * k;
			out.scale = k;
			return out;
		},
		tiltDeg: TILT_DEG,
		unproject(screenX, screenY, out) {
			const v = vAtScreenY(screenY - cy);
			out.x = (screenX - cx) / scaleAt(v) + planeWidth / 2;
			out.y = v - vFar;
			return out;
		},
		viewHeight,
		viewWidth,
	};
}
