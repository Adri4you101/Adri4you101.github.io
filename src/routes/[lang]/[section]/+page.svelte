<script lang="ts">
	import { name, projects, texts } from '#lib/content/index.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const title = $derived(texts[data.lang].projects);
</script>

<svelte:head>
	<title>{title} · {name}</title>
</svelte:head>

<h1 class="visually-hidden">{title}</h1>
<ul>
	{#each projects as project (project.url)}
		<!-- rel=external: other repos share this domain, so the router must not treat them as pages of this site. -->
		<li>
			<a href={project.url} rel="external">{project.name}</a><span>{project.year}</span>
		</li>
	{/each}
</ul>

<style>
	li {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.35rem 0;
	}
	span {
		color: var(--muted);
	}
	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
</style>
