<script lang="ts">
	import MoonFlight from '#lib/components/MoonFlight.svelte';
	import PixelIcon from '#lib/components/PixelIcon.svelte';
	import { links, name, texts } from '#lib/content/index.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const t = $derived(texts[data.lang]);
</script>

<svelte:head>
	<title>{name}</title>
</svelte:head>

<h1>{t.hello} <span>{t.what}</span></h1>
<p>{t.intro}</p>
<ul>
	{#each links as link (link.url)}
		<li><a href={link.url}><PixelIcon name={link.icon} /><span>{link.label}</span></a></li>
	{/each}
</ul>
<MoonFlight />

<style>
	h1 {
		font-size: clamp(1.9rem, 8vw, 3.5rem);
		font-weight: 600;
		letter-spacing: -0.045em;
		line-height: 1.08;
	}
	h1 span {
		display: block;
		color: var(--muted);
	}
	p {
		max-width: 34ch;
		margin-top: 1.25rem;
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 1.5rem;
		margin-top: 1.75rem;
	}
	a {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		text-decoration: none;
	}
	a span {
		text-decoration: underline 1px var(--line);
		text-underline-offset: 5px;
	}
	a:hover span {
		text-decoration-color: currentColor;
	}
</style>
