// Checks the rocket's route, without a browser.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { END, planScene, rocketAt } from '../src/lib/flight/route.ts';

// Approximate home layout for a screen: text column, links under it and the footer.
function screen(width, height) {
	const column = Math.min(width, 656);
	const left = (width - column) / 2 + 24;
	const right = (width + column) / 2 - 24;
	const top = 58 + Math.min(Math.max(72, height * 0.14), 128);
	const linksBottom = top + (width < 600 ? 190 : 245);
	const text = [
		{ left, right: Math.min(left + 420, right), top, bottom: linksBottom - 60 },
		{ left, right: Math.min(left + 292, right), top: linksBottom - 30, bottom: linksBottom }
	];
	return { width, height, text, linksBottom, footerTop: height - 56, columnRight: right };
}
const sizes = [[360, 740], [390, 844], [768, 1024], [899, 800], [900, 700], [1280, 720], [1440, 900], [1920, 1080], [2560, 1300]];

test('the rocket ends upright on top of the moon', () => {
	for (const [width, height] of sizes) {
		const scene = planScene(screen(width, height));
		assert.ok(scene.moon, `${width}x${height} has a moon`);
		const end = rocketAt(scene.moon, END);
		assert.equal(end.angle, 0);
		assert.equal(end.x, scene.moon.x);
		assert.ok(Math.abs(scene.moon.y - scene.moon.r - end.y - 8) <= 1, 'feet on the ground');
		assert.deepEqual(rocketAt(scene.moon, END + 60), end, 'and stays there');
	}
});

test('the rocket starts off screen', () => {
	for (const [width, height] of sizes) assert.ok(rocketAt(planScene(screen(width, height)).moon, 0).x < -8);
});

test('the rocket never flies over the text', () => {
	for (const [width, height] of sizes) {
		const layout = screen(width, height);
		const { moon, cell } = planScene(layout);
		for (let t = 0; t <= END; t += 0.05) {
			const at = rocketAt(moon, t);
			for (const box of layout.text) {
				const dx = Math.max(box.left - at.x * cell, 0, at.x * cell - box.right);
				const dy = Math.max(box.top - at.y * cell, 0, at.y * cell - box.bottom);
				assert.ok(Math.hypot(dx, dy) > 8 * cell, `${width}x${height} at ${t.toFixed(2)}s`);
			}
		}
	}
});

test('the moon leaves the footer and the links clear', () => {
	for (const [width, height] of sizes) {
		const layout = screen(width, height);
		const { moon, cell } = planScene(layout);
		assert.ok((moon.y + moon.r) * cell < layout.footerTop, `${width}x${height}`);
		if (width < 900) assert.ok((moon.y - moon.r - 16) * cell > layout.linksBottom, `${width}x${height}`);
	}
});

test('without room there are only stars, and never behind the text', () => {
	assert.equal(planScene(screen(844, 390)).moon, null);
	for (const [width, height] of [...sizes, [844, 390]]) {
		const layout = screen(width, height);
		const { stars, cell } = planScene(layout);
		assert.ok(stars.length > 0);
		for (const star of stars) {
			const [x, y] = [star.x * cell, star.y * cell];
			assert.ok(!layout.text.some((b) => x > b.left && x < b.right && y > b.top && y < b.bottom));
		}
	}
});
