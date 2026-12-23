<script lang="ts">
	import PixelIcon from '#lib/components/PixelIcon.svelte';

	let { label }: { label: string } = $props();

	// The saved theme is applied before the first paint by static/theme.js.
	function toggle() {
		const root = document.documentElement;
		const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
		root.dataset.theme = theme;
		try {
			localStorage.setItem('theme', theme);
		} catch {
			// Storage can be blocked: the theme still changes for this visit.
		}
	}
</script>

<button type="button" onclick={toggle} aria-label={label} title={label}>
	<span class="sun"><PixelIcon name="sun" /></span>
	<span class="moon"><PixelIcon name="moon" /></span>
</button>

<style>
	button {
		padding: 0.5rem;
		margin: -0.5rem;
		border: 0;
		background: none;
		color: inherit;
		cursor: pointer;
	}
	button:hover {
		color: var(--fg);
	}
	.moon,
	:global([data-theme='light']) .sun {
		display: none;
	}
	:global([data-theme='light']) .moon {
		display: block;
	}
</style>
