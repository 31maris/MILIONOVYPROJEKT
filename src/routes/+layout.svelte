<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import latin from '@fontsource-variable/mona-sans/files/mona-sans-latin-wdth-normal.woff2?url';
	import { flushSync, onMount } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { filters, morph, store } from '#lib/store.svelte.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	const adding = $derived(page.route.id === '/pridat');

	onMount(() => store.init());

	onNavigate((nav) => {
		if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (nav.from?.url.pathname === nav.to?.url.pathname) return;
		const from = nav.from?.params?.id;
		const to = nav.to?.params?.id;
		flushSync(() => (morph.id = from && to ? '' : (to ?? from ?? '')));
		return new Promise((resolve) => {
			const t = document.startViewTransition(async () => {
				resolve();
				await nav.complete;
			});
			t.finished.finally(() => (morph.id = ''));
		});
	});

	function showSaved() {
		filters.reset();
		filters.saved = true;
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preload" href={latin} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<a class="skip" href="#obsah">Přeskočit na obsah</a>

<header class="wrap">
	<a class="logo" href="/" aria-label="Spojka, úvodní stránka">
		<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
			<path class="l" fill="#0047ff" d="M0 6a6 6 0 0 1 6-6h9v10h3a6 6 0 0 1 0 12h-3v10H6a6 6 0 0 1-6-6z" />
			<path class="r" fill="#8fb2ff" d="M18 0h8a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6h-8v-7a9 9 0 0 0 0-18z" />
		</svg>
		Spojka
	</a>
	<nav aria-label="Hlavní">
		<a class="link how" href="/#jak">Jak to funguje</a>
		<a class="link" href="/#nabidky" onclick={showSaved}>Uložené{#if store.saved.length}&nbsp;<b>{store.saved.length}</b>{/if}</a>
		{#if !adding}<a class="btn add" href="/pridat">Přidat<span class="more">&nbsp;nabídku</span></a>{/if}
	</nav>
</header>

<main id="obsah">{@render children()}</main>

<footer class="wrap">
	<p>Spojka. Fyzická práce a lidé, kteří ji umějí.</p>
	<p>Prototyp s ukázkovými nabídkami.</p>
</footer>

<style>
	.skip { position: absolute; left: 16px; top: -80px; z-index: 50; background: var(--blue); color: #fff; padding: 12px 20px; border-radius: 99px; }
	.skip:focus { top: 12px; }
	header { display: flex; align-items: center; justify-content: space-between; min-height: 76px; }
	.logo { display: flex; align-items: center; gap: 12px; font-size: 1.3rem; font-weight: 750; font-stretch: 110%; letter-spacing: -0.03em; text-decoration: none; }
	.logo svg { overflow: visible; }
	.logo path { transition: transform 0.45s var(--spring); }
	.logo:hover .l { transform: translateX(-3px); }
	.logo:hover .r { transform: translateX(5px); }
	nav { display: flex; align-items: center; gap: clamp(12px, 2.4vw, 34px); }
	.link { text-decoration: none; font-weight: 550; padding: 12px 0; }
	.link:hover { color: var(--blue); }
	.link b { color: var(--blue); }
	.add { view-transition-name: add; }
	.more { white-space: pre; margin-left: -10px; }
	footer { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 32px; padding-block: 32px; color: var(--muted); font-size: 0.92rem; }
	@media (max-width: 720px) {
		header { min-height: 72px; }
		.how, .more { display: none; }
		.add { min-height: 46px; padding: 0 20px; }
	}
</style>
