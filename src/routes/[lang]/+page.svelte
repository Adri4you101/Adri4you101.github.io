<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Adrián Fernández</title>
</svelte:head>

<h1>Adrián Fernández</h1>
<p>{data.lang === 'es' ? 'Próximamente.' : 'Coming soon.'}</p>
