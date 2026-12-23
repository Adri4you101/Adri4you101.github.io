<script lang="ts">
	import { page } from '$app/state';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import { name, texts } from '#lib/content/index.js';
	import { homePath, otherLang, projectsPath } from '#lib/i18n/index.js';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	const t = $derived(texts[data.lang]);
	const other = $derived(otherLang(data.lang));
	const inProjects = $derived(page.params.section !== undefined);
	const otherPath = $derived(inProjects ? projectsPath(other) : homePath(other));
</script>

<svelte:head>
	<meta name="description" content={`${t.what} ${t.intro}`} />
	<link rel="alternate" hreflang={other} href={`${page.url.origin}${otherPath}`} />
</svelte:head>

<div class="page">
	<header>
		<a href={homePath(data.lang)} aria-current={inProjects ? undefined : 'page'}>{name}</a>
		<a href={projectsPath(data.lang)} aria-current={inProjects ? 'page' : undefined}>{t.projects}</a>
	</header>

	<main>{@render children()}</main>

	<footer>
		<span>© {new Date().getFullYear()}</span>
		<!-- Full reload: <html lang> is set when the page is generated. -->
		<a href={otherPath} hreflang={other} lang={other} data-sveltekit-reload>{t.switchLang}</a>
		<ThemeToggle label={t.switchTheme} />
	</footer>
</div>

<style>
	.page {
		display: flex;
		flex-direction: column;
		max-width: 41rem;
		min-height: 100dvh;
		margin: auto;
		padding: 2rem 1.5rem;
	}
	header,
	footer {
		display: flex;
		align-items: center;
		gap: 1.1rem;
		color: var(--muted);
	}
	header {
		justify-content: space-between;
	}
	footer {
		font-size: 0.875rem;
	}
	footer span {
		margin-right: auto;
	}
	a {
		text-decoration: none;
	}
	a:hover,
	a[aria-current] {
		color: var(--fg);
	}
	main {
		flex: 1;
		padding: clamp(4.5rem, 14vh, 8rem) 0 4rem;
	}
</style>
