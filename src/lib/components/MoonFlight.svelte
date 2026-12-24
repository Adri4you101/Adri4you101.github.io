<script lang="ts">
	import { onMount } from 'svelte';
	import { drawScene, STILL } from '#lib/flight/draw.js';
	import { planScene, type Scene } from '#lib/flight/route.js';

	const FRAMES_PER_SECOND = 20;

	let backdrop: HTMLDivElement;
	let canvas: HTMLCanvasElement;

	onMount(() => {
		const ctx = canvas.getContext('2d');
		const main = document.querySelector('main');
		const links = main?.querySelector('ul');
		const footer = document.querySelector('footer');
		if (!ctx || !main || !links || !footer) return;

		const root = document.documentElement;
		const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
		let scene: Scene | undefined;
		let time = still ? STILL : 0;
		let request = 0;

		function draw() {
			if (scene) drawScene(ctx!, scene, time, root.dataset.theme === 'light' ? 'light' : 'dark');
		}

		function resize() {
			const page = backdrop.getBoundingClientRect();
			const box = (element: Element) => {
				const { left, right, top, bottom } = element.getBoundingClientRect();
				return { left: left - page.left, right: right - page.left, top: top - page.top, bottom: bottom - page.top };
			};
			const foot = box(footer!);
			scene = planScene({
				width: page.width,
				height: page.height,
				text: [...document.querySelectorAll('header, footer, main > :is(h1, p, ul)')].map(box),
				linksBottom: box(links!).bottom,
				footerTop: foot.top,
				columnRight: foot.right
			});
			canvas.width = Math.ceil(page.width / scene.cell);
			canvas.height = Math.ceil(page.height / scene.cell);
			canvas.style.width = `${canvas.width * scene.cell}px`;
			draw();
		}

		// The clock starts on the first visible frame, so a tab opened in the background does not miss it.
		let start: number | undefined;
		function frame(now: number) {
			start ??= now;
			const next = Math.min(STILL, Math.floor(((now - start) / 1000) * FRAMES_PER_SECOND) / FRAMES_PER_SECOND);
			if (next !== time) {
				time = next;
				draw();
			}
			if (time < STILL) request = requestAnimationFrame(frame);
		}

		// Watching main too: it changes size when the font arrives and moves the text.
		const sizes = new ResizeObserver(resize);
		sizes.observe(backdrop);
		sizes.observe(main);
		const theme = new MutationObserver(draw);
		theme.observe(root, { attributeFilter: ['data-theme'] });
		if (!still) request = requestAnimationFrame(frame);

		return () => {
			cancelAnimationFrame(request);
			sizes.disconnect();
			theme.disconnect();
		};
	});
</script>

<div bind:this={backdrop} aria-hidden="true"><canvas bind:this={canvas}></canvas></div>

<style>
	div {
		position: absolute;
		inset: 0;
		z-index: -1;
		overflow: hidden;
		pointer-events: none;
	}
	canvas {
		display: block;
		image-rendering: pixelated;
	}
</style>
