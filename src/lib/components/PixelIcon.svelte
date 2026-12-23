<script lang="ts">
	import { icons, type IconName } from '#lib/components/icons.js';

	let { name }: { name: IconName } = $props();

	const path = $derived(
		icons[name]
			.flatMap((row, y) => [...row].map((cell, x) => (cell === '#' ? `M${x} ${y}h1v1h-1z` : '')))
			.join('')
	);
</script>

<svg viewBox="0 0 12 12" width="24" height="24" aria-hidden="true"><path d={path} /></svg>

<style>
	svg {
		display: block;
		flex: none;
		fill: currentColor;
		shape-rendering: crispEdges;
	}
</style>
