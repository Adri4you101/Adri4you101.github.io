import { END, FLY, HALF_ROCKET, noise, rocketAt, TURN, type Moon, type Pose, type Scene } from '#lib/flight/route.js';

/** The last dust has settled: nothing moves after this second. */
export const STILL = END + 1;

/** Upright rocket: `#` body, `+` shaded side, `o` window. */
const ROCKET = [
	'.....#.....',
	'....###....',
	'....##+....',
	'...###++...',
	'...###++...',
	'..#####++..',
	'..###o#++..',
	'..##ooo++..',
	'..###o#++..',
	'..#####++..',
	'..#####++..',
	'..#####++..',
	'.######+++.',
	'#######++++',
	'##.####+.++',
	'#...##+...+'
];

/** Moon tones go from shade to light; fire goes from hot to cold. */
const colors = {
	dark: {
		moon: ['#1c1c1f', '#333337', '#545459', '#77777d'],
		star: '#5a5a5f',
		rocket: { '#': '#f5f5f7', '+': '#a1a1a6', o: '#000' },
		fire: ['#f5f5f7', '#a1a1a6', '#5a5a5f']
	},
	light: {
		moon: ['#c2c2c7', '#d5d5d9', '#e4e4e7', '#f0f0f2'],
		star: '#c0c0c5',
		rocket: { '#': '#111', '+': '#55555a', o: '#fff' },
		fire: ['#55555a', '#8e8e93', '#c0c0c5']
	}
};
export type Theme = keyof typeof colors;
type Palette = (typeof colors)[Theme];

/** Position and size as fractions of the moon's radius. */
const CRATERS = [
	[-0.3, -0.25, 0.2],
	[0.25, 0.1, 0.26],
	[-0.45, 0.35, 0.15],
	[0.1, -0.6, 0.13],
	[-0.05, 0.55, 0.17],
	[-0.72, -0.02, 0.09],
	[0.5, -0.4, 0.12]
];
/** Ordered dithering: turns a smooth shade into a dot pattern. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const SMOKE_SECONDS = 2.2;
const PUFFS_PER_SECOND = 30;

/** Draws the whole scene as it is `t` seconds after take-off. */
export function drawScene(ctx: CanvasRenderingContext2D, { stars, moon }: Scene, t: number, theme: Theme) {
	const palette = colors[theme];
	const dot = (x: number, y: number, color: string, size = 1) => {
		ctx.fillStyle = color;
		ctx.fillRect(Math.round(x), Math.round(y), size, size);
	};

	ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
	for (const { x, y, seed } of stars) {
		const twinkles = seed < 0.25;
		if (!twinkles || Math.sin(Math.min(t, END) * 1.6 + seed * 60) > -0.3) dot(x, y, palette.star);
	}
	if (!moon) return;

	const rocket = rocketAt(moon, t);
	drawMoon(dot, moon, palette);
	drawSmoke(dot, moon, t, palette);
	if (t < FLY) drawFlame(dot, rocket, t, 8, palette);
	else if (t > FLY + TURN / 2 && t < END - 0.15) drawFlame(dot, rocket, t, 4, palette);
	drawDust(dot, moon, t, palette);
	drawRocket(dot, rocket, palette);
}

type Dot = (x: number, y: number, color: string, size?: number) => void;

function drawMoon(dot: Dot, { x: cx, y: cy, r }: Moon, { moon }: Palette) {
	for (let y = Math.floor(cy - r); y <= cy + r; y++) {
		for (let x = Math.floor(cx - r); x <= cx + r; x++) {
			const u = (x + 0.5 - cx) / r;
			const v = (y + 0.5 - cy) / r;
			const d = u * u + v * v;
			if (d > 1) continue;

			// Lit from the top left.
			let light = (-u * 0.62 - v * 0.5 + Math.sqrt(1 - d) * 0.6) * 0.95;
			for (const [a, b, size] of CRATERS) {
				const edge = Math.hypot(u - a, v - b) / size;
				if (edge < 1) light -= 0.2 - ((u - a + v - b) / size) * 0.16;
				else if (edge < 1.18) light += 0.07;
			}
			const tone = Math.min(0.999, Math.max(0, light)) * 4 + BAYER[(y & 3) * 4 + (x & 3)] / 16;
			dot(x, y, moon[Math.min(4, Math.max(1, Math.floor(tone))) - 1]);
		}
	}
}

/** The point `distance` cells behind the rocket's centre. */
const behind = ({ x, y, angle }: Pose, distance: number) => ({
	x: x - Math.sin(angle) * distance,
	y: y + Math.cos(angle) * distance
});

function drawSmoke(dot: Dot, moon: Moon, t: number, { fire }: Palette) {
	const first = Math.ceil(Math.max(0, t - SMOKE_SECONDS) * PUFFS_PER_SECOND);
	for (let i = first; i < Math.min(t, FLY) * PUFFS_PER_SECOND; i++) {
		const born = i / PUFFS_PER_SECOND;
		const age = (t - born) / SMOKE_SECONDS;
		const from = behind(rocketAt(moon, born), 10);
		const spread = 1.5 + age * 6;
		const color = fire[Math.min(2, Math.floor(age * 4 + 0.4))];
		for (let j = 0; j < 4; j++) {
			if (noise(i, j + 9) < age * 1.05) continue;
			const x = from.x + (noise(i, j) - 0.5) * spread;
			const y = from.y + (noise(j, i) - 0.5) * spread;
			dot(x, y, color, age > 0.45 ? 1 : 2);
		}
	}
}

function drawFlame(dot: Dot, rocket: Pose, t: number, length: number, { fire }: Palette) {
	for (let d = 0; d < length; d++) {
		const fade = d / length;
		const { x, y } = behind(rocket, HALF_ROCKET + d);
		for (let w = -2; w <= 2; w++) {
			const flickers = noise(d + w * 7, Math.floor(t * 12)) < fade * 0.5;
			if (Math.abs(w) > 2.4 * (1 - fade) || flickers) continue;
			dot(x + Math.cos(rocket.angle) * w - 0.5, y + Math.sin(rocket.angle) * w - 0.5, fire[Math.floor(fade * 3)]);
		}
	}
}

function drawDust(dot: Dot, { x, y, r }: Moon, t: number, { fire }: Palette) {
	const age = (t - END + 0.5) / 1.4;
	if (age < 0 || age > 1) return;
	for (let i = 0; i < 26; i++) {
		if (noise(i, 5) < age) continue;
		const side = 4 + age * 12 * (0.4 + noise(i, 6));
		// Follows the curve of the ground as it spreads.
		const up = 1 + age * 4 * noise(i, 7) - side ** 2 / (2 * r);
		dot(i % 2 ? x + side : x - side, y - r - up, fire[1 + (i % 2)]);
	}
}

function drawRocket(dot: Dot, { x, y, angle }: Pose, { rocket }: Palette) {
	// Turning in steps keeps the pixels from shimmering.
	const step = Math.PI / 12;
	const sin = Math.sin(Math.round(angle / step) * step);
	const cos = Math.cos(Math.round(angle / step) * step);
	const cx = Math.round(x);
	const cy = Math.round(y);
	const samples = [-0.33, 0, 0.33];

	for (let dy = -12; dy <= 12; dy++) {
		for (let dx = -12; dx <= 12; dx++) {
			// Each cell takes the most common of nine samples from the upright drawing.
			const seen = { '#': 0, '+': 0, o: 0 };
			for (const i of samples) {
				for (const j of samples) {
					const row = Math.round(-(dx + i) * sin + (dy + j) * cos + 7.5);
					const column = Math.round((dx + i) * cos + (dy + j) * sin + 5);
					const part = ROCKET[row]?.[column];
					if (part === '#' || part === '+' || part === 'o') seen[part]++;
				}
			}
			if (seen['#'] + seen['+'] + seen.o < 5) continue;
			const part = seen['#'] >= seen['+'] && seen['#'] >= seen.o ? '#' : seen['+'] >= seen.o ? '+' : 'o';
			dot(cx + dx, cy + dy, rocket[part]);
		}
	}
}
