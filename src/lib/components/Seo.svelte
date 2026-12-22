<script lang="ts">
	import { page } from '$app/state';
	import { clip, NAME, SITE } from '../site';

	/* Hlavička stránky pro vyhledávače a náhledy při sdílení. */
	let { title, description, noindex = false, data }: { title: string; description: string; noindex?: boolean; data?: object } = $props();
	const url = $derived(SITE + page.url.pathname);
	const text = $derived(clip(description));
	const json = $derived(data && `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')}<` + '/script>');
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={text} />
	{#if noindex}<meta name="robots" content="noindex, follow" />{:else}<link rel="canonical" href={url} /><meta name="robots" content="max-image-preview:large" />{/if}
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={NAME} />
	<meta property="og:locale" content="cs_CZ" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={text} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content="{SITE}/og.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Klapni: práce hledá ruce, ruce hledají práci" />
	<meta name="twitter:card" content="summary_large_image" />
	{#if json}{@html json}{/if}
</svelte:head>
