<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import latin from '@fontsource-variable/mona-sans/files/mona-sans-latin-wdth-normal.woff2?url';
	import { flushSync, onMount } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import Bolt from '#lib/components/Bolt.svelte';
	import Morph from '#lib/components/Morph.svelte';
	import ThemeSwitch from '#lib/components/ThemeSwitch.svelte';
	import { kinds, places, trades } from '#lib/data.ts';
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

	function show(what: Partial<Pick<typeof filters, 'saved' | 'trade' | 'place'>> = {}) {
		filters.reset();
		Object.assign(filters, what);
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
			<path class="l" fill="var(--accent)" d="M0 6a6 6 0 0 1 6-6h9v10h3a6 6 0 0 1 0 12h-3v10H6a6 6 0 0 1-6-6z" />
			<path class="r" fill="var(--soft)" d="M18 0h8a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6h-8v-7a9 9 0 0 0 0-18z" />
		</svg>
		Spojka
	</a>
	<nav aria-label="Hlavní">
		<a class="link how" href="/#nabidky" onclick={() => show()}>Nabídky</a>
		<a class="link how" href="/#projekty">Projekty</a>
		<a class="link how" href="/#mapa">Mapa</a>
		<a class="link how" href="/#jak">Jak to funguje</a>
		<a class="link saved" href="/#nabidky" onclick={() => show({ saved: true })}>Uložené{#if store.saved.length}&nbsp;<b>{store.saved.length}</b>{/if}</a>
		<a class="bolts" href="/sroubky" aria-label="Šroubky: {store.balance}"><Bolt size={24} turn={store.balance * 6} />{store.balance}</a>
		<ThemeSwitch />
		{#if !adding}
			<Morph label="Přidat nabídku" short="Přidat" tone="blue" width={340} name="add" right>
				<ul class="kinds">
					{#each Object.entries(kinds) as [k, v] (k)}<li><a href="/pridat?druh={k}"><strong>{v.long}</strong>{v.hint}</a></li>{/each}
				</ul>
			</Morph>
		{/if}
	</nav>
</header>

<main id="obsah">{@render children()}</main>

<footer>
	<div class="wrap">
		<div class="call">
			<p>Máš práci, nebo ruce?</p>
			<a class="btn light" href="/pridat">Přidat nabídku zdarma</a>
		</div>
		<div class="links">
			<nav aria-label="Obory"><h2>Obory</h2><ul class="two">{#each trades as t (t)}<li><a href="/#nabidky" onclick={() => show({ trade: t })}>{t}</a></li>{/each}</ul></nav>
			<nav aria-label="Města"><h2>Města</h2><ul class="two">{#each places.slice(0, -1) as p (p)}<li><a href="/#nabidky" onclick={() => show({ place: p })}>{p}</a></li>{/each}</ul></nav>
			<nav aria-label="Spojka"><h2>Spojka</h2><ul><li><a href="/#projekty">Projekty</a></li><li><a href="/#mapa">Mapa</a></li><li><a href="/#jak">Jak to funguje</a></li><li><a href="/sroubky">Šroubky</a></li><li><a href="/#nabidky" onclick={() => show({ saved: true })}>Uložené</a></li></ul></nav>
		</div>
		<p class="end"><span>Spojka. Fyzická práce a lidé, kteří ji umějí.</span><span>Prototyp s ukázkovými nabídkami.</span></p>
	</div>
</footer>

<style>
	.skip { position: absolute; left: 16px; top: -80px; z-index: 50; background: var(--accent); color: #fff; padding: 12px 20px; border-radius: var(--r-b); }
	.skip:focus { top: 12px; }
	header { display: flex; align-items: center; justify-content: space-between; min-height: 76px; }
	.logo { display: flex; align-items: center; gap: 12px; font-size: 1.3rem; font-weight: 750; font-stretch: 110%; letter-spacing: -0.03em; text-decoration: none; }
	.logo svg { overflow: visible; }
	.logo path { transition: transform 0.45s var(--spring); }
	.logo:hover .l { transform: translateX(-3px); }
	.logo:hover .r { transform: translateX(5px); }
	nav { display: flex; align-items: center; gap: clamp(12px, 2vw, 26px); }
	.link { text-decoration: none; font-weight: 550; padding: 12px 0; }
	.link:hover { color: var(--accent); }
	.link b { color: var(--accent); }
	.bolts { display: flex; align-items: center; gap: 8px; min-height: 44px; font-weight: 700; text-decoration: none; }
	.bolts:hover { color: var(--accent); }
	.kinds { display: grid; gap: 6px; }
	.kinds a { display: block; padding: 12px 16px; border-radius: var(--r-s); background: var(--well); line-height: 1.4; text-decoration: none; transition: background-color 0.2s; }
	.kinds a:hover { background: var(--well-2); }
	.kinds a:focus-visible { outline-color: #fff; outline-offset: -3px; }
	.kinds strong { display: block; font-size: 1.1rem; font-weight: 650; }
	footer { margin-top: 24px; padding-block: clamp(40px, 5vw, 64px) 28px; background: radial-gradient(circle, var(--wall-dot) 2px, transparent 2.5px) 0 0 / 26px 26px var(--accent); color: #fff; }
	footer :global(:focus-visible) { outline-color: #fff; }
	.call { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px; }
	.call p { font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 700; font-stretch: 106%; letter-spacing: -0.025em; line-height: 1.1; }
	.links { display: grid; grid-template-columns: 1.4fr 1.4fr 0.8fr; gap: 32px; margin-top: clamp(36px, 5vw, 60px); }
	.links nav { display: block; }
	.links h2 { font-size: 1.05rem; margin-bottom: 8px; letter-spacing: -0.01em; }
	.two { columns: 2; }
	.links a { display: inline-block; padding: 5px 0; text-decoration: none; }
	.links a, .end span { background: var(--accent); }
	.links a:hover { text-decoration: underline; text-underline-offset: 4px; }
	.end { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 32px; margin-top: 44px; font-size: 1rem; }
	@media (max-width: 1140px) { .how { display: none; } }
	@media (max-width: 720px) {
		.links { grid-template-columns: minmax(0, 1fr); }
		header { min-height: 72px; }
		header { gap: 10px; }
		header nav { gap: 9px; }
		.logo { font-size: 1.1rem; gap: 7px; }
		.saved { display: none; }
		.bolts { gap: 5px; }
	}
</style>
