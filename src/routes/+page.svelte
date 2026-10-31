<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { defaultLang, detectLang } from '#lib/i18n/index.js';

	onMount(() => {
		const lang = detectLang(navigator.languages ?? [navigator.language]);
		goto(resolve('/[lang]', { lang }), { replaceState: true });
	});
</script>

<svelte:head>
	<title>Adrián Fernández</title>
</svelte:head>

<noscript>
	<p><a href={`${resolve('/[lang]', { lang: defaultLang })}/`}>English</a> · <a href={`${resolve('/[lang]', { lang: 'es' })}/`}>Español</a></p>
</noscript>
