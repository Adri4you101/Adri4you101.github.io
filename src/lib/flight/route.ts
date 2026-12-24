/**
 * Where everything in the moon flight goes. No drawing and no DOM here, so it can be tested alone.
 * The page is measured in CSS pixels; the scene is drawn in cells of `cell` pixels.
 */
type Box = { left: number; right: number; top: number; bottom: number };
export type Layout = {
	width: number;
	height: number;
	/** Areas to keep free of stars. */
	text: Box[];
	linksBottom: number;
	footerTop: number;
	columnRight: number;
};

type Point = [x: number, y: number];
export type Moon = {
	x: number;
	y: number;
	r: number;
	path: [Point, Point, Point, Point];
	/** Height of the rocket's centre when it stands on the moon. */
	landedY: number;
};
type Star = { x: number; y: number; seed: number };
export type Scene = { cell: number; stars: Star[]; moon: Moon | null };
export type Pose = { x: number; y: number; angle: number };

/** Seconds: fly to the moon, stand up, come down. */
export const FLY = 5.2;
export const TURN = 1.1;
const LAND = 2.2;
export const END = FLY + TURN + LAND;

/** From the rocket's centre to its feet, in cells. */
export const HALF_ROCKET = 8;
const MIN_MOON_RADIUS = 45;

/** Same numbers on every visit, so the scene never changes between redraws. */
export function noise(a: number, b: number) {
	const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
	return n - Math.floor(n);
}

export function planScene({ width, height, text, linksBottom, footerTop, columnRight }: Layout): Scene {
	const small = width < 900;
	const cell = small ? 3 : 4;

	// On small screens the moon and the standing rocket have to fit between the links and the footer.
	const r = small
		? Math.min(width * 0.3, height * 0.22, (footerTop - linksBottom - 100) / 2)
		: Math.min(width * 0.15, height * 0.22, 230);
	const x = Math.min(columnRight + r * 0.6, width - r * 0.3);
	const y = footerTop - r - (small ? 20 : height * 0.07);
	const hasMoon = r > MIN_MOON_RADIUS;

	const stars: Star[] = [];
	for (let i = 0; i < (width * height) / 9000; i++) {
		const sx = noise(i, 1) * width;
		const sy = noise(i, 2) * height;
		const behindMoon = hasMoon && Math.hypot(sx - x, sy - y) < r + 12;
		const behindText = text.some(
			(b) => sx > b.left - 12 && sx < b.right + 12 && sy > b.top - 10 && sy < b.bottom + 10
		);
		if (behindMoon || behindText) continue;
		stars.push({ x: Math.floor(sx / cell), y: Math.floor(sy / cell), seed: noise(i, 3) });
	}

	return {
		cell,
		stars,
		moon: hasMoon ? planFlight(x / cell, y / cell, r / cell, footerTop / cell, small) : null
	};
}

function planFlight(x: number, y: number, r: number, floor: number, small: boolean): Moon {
	const hoverY = y - r - HALF_ROCKET - (small ? 6 : r * 0.4);
	const low = Math.min(floor - 14, y + r * 0.75);
	return {
		x,
		y,
		r,
		landedY: y - r - HALF_ROCKET + 1,
		// In from the left under the text, then up and over the moon.
		path: small
			? [[-14, low], [x * 0.55, low + 2], [x - r * 0.9, hoverY + r * 0.5], [x, hoverY]]
			: [[-14, low], [x - r * 1.2, low + 2], [x - r * 1.5, hoverY + r * 0.15], [x, hoverY]]
	};
}

function bezier([a, b, c, d]: Moon['path'], k: number): Point {
	const at = (i: 0 | 1) =>
		(1 - k) ** 3 * a[i] + 3 * (1 - k) ** 2 * k * b[i] + 3 * (1 - k) * k ** 2 * c[i] + k ** 3 * d[i];
	return [at(0), at(1)];
}

/** Angle of travel at `k`; 0 points up. */
function heading(path: Moon['path'], k: number) {
	const from = bezier(path, Math.min(k, 0.985));
	const to = bezier(path, Math.min(k, 0.985) + 0.012);
	return Math.atan2(to[0] - from[0], from[1] - to[1]);
}

/** The rocket's centre and angle `t` seconds after take-off. */
export function rocketAt({ x, path, landedY }: Moon, t: number): Pose {
	if (t < FLY) {
		const k = 1 - (1 - Math.max(0, t) / FLY) ** 1.7;
		const [px, py] = bezier(path, k);
		return { x: px, y: py, angle: heading(path, k) };
	}
	const hoverY = path[3][1];
	if (t < FLY + TURN) {
		const k = (t - FLY) / TURN;
		return { x, y: hoverY, angle: heading(path, 1) * (1 - k * k * (3 - 2 * k)) };
	}
	const left = 1 - Math.min(1, (t - FLY - TURN) / LAND);
	return { x, y: landedY + (hoverY - landedY) * left ** 1.6, angle: 0 };
}
