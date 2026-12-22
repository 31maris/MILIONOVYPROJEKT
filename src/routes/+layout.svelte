<script lang="ts">
	import '../app.css';
	import latin from '@fontsource-variable/mona-sans/files/mona-sans-latin-wdth-normal.woff2?url';
	import { flushSync, onMount } from 'svelte';
	import { afterNavigate, onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import Bolt from '#lib/components/Bolt.svelte';
	import Mark from '#lib/components/Mark.svelte';
	import Morph from '#lib/components/Morph.svelte';
	import ThemeSwitch from '#lib/components/ThemeSwitch.svelte';
	import { kinds } from '#lib/data.ts';
	import { regionTopics, tradeTopics } from '#lib/site.ts';
	import { filters, morph, store } from '#lib/store.svelte.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	/** Na stránce oboru nebo nabídky je v logu dílek toho oboru. */
	const here = $derived((page.data.topic?.value ?? page.data.sample?.trade ?? '') as string);
	const adding = $derived(page.route.id === '/pridat');

	onMount(() => store.init());

	/* Při otevření adresy s kotvou napřímo by plynulé posouvání přerušilo spouštění stránky. */
	afterNavigate(({ type, to }) => {
		if (type === 'enter' && to?.url.hash && scrollY < 10) document.getElementById(to.url.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
	});

	onNavigate((nav) => {
		if (nav.from?.url.pathname === nav.to?.url.pathname) return;
		/* Plynulé posouvání je pro kotvy. Nová stránka i návrat mají být na místě hned. */
		document.documentElement.style.scrollBehavior = 'auto';
		nav.complete.finally(() => setTimeout(() => (document.documentElement.style.scrollBehavior = ''), 100));
		if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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

	function show(what: { saved?: boolean } = {}) {
		filters.reset();
		Object.assign(filters, what);
	}
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	<link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<link rel="manifest" href="/manifest.webmanifest" />
	<link rel="preload" href={latin} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<a class="skip" href="#obsah">Přeskočit na obsah</a>

<header class="wrap">
	<a class="logo" href="/" aria-label="Klapni, úvodní stránka">
		<span class="word" aria-hidden="true"><Mark trade={here} />lapn<i>ı</i></span>
	</a>
	<nav aria-label="Hlavní">
		<a class="link how" href="/#nabidky" onclick={() => show()}>Nabídky</a>
		<a class="link how" href="/#projekty">Projekty</a>
		<a class="link how" href="/#mapa">Mapa</a>
		<a class="link how" href="/#jak">Jak to funguje</a>
		<a class="link saved" href="/#nabidky" onclick={() => show({ saved: true })}>Uložené{#if store.saved.length}&nbsp;<b>{store.saved.length}</b>{/if}</a>
		<a class="bolts" href="/sroubky" aria-label="Šroubky: {store.balance}"><Bolt size={24} turn={store.balance * 6} />{store.balance}</a>
		<span class="theme"><ThemeSwitch /></span>
		{#if !adding}
			<Morph label="Přidat nabídku" short="Přidat" tone="blue" width={340} name="add" right>
				<ul class="kinds">
					{#each Object.entries(kinds) as [k, v] (k)}<li><a href="/pridat?druh={k}"><strong>{v.long}</strong>{v.hint}</a></li>{/each}
				</ul>
			</Morph>
		{/if}
		<div class="menu">
			<Morph label="Menu" short="Menu" width={300} right>
				{#snippet children(close)}
					<ul class="pages">
						<li><a href="/#nabidky" onclick={() => { show(); close(); }}>Nabídky</a></li>
						<li><a href="/#projekty" onclick={close}>Projekty</a></li>
						<li><a href="/#mapa" onclick={close}>Mapa</a></li>
						<li><a href="/#jak" onclick={close}>Jak to funguje</a></li>
						<li><a href="/#nabidky" onclick={() => { show({ saved: true }); close(); }}>Uložené <b>{store.saved.length || ''}</b></a></li>
						<li><a href="/sroubky" onclick={close}>Šroubky <b>{store.balance}</b></a></li>
						<li class="look"><span>Barva webu</span><ThemeSwitch /></li>
					</ul>
				{/snippet}
			</Morph>
		</div>
	</nav>
</header>

<main id="obsah">{@render children()}</main>

<footer>
	<div class="wrap">
		<div class="call">
			<div class="ask"><Mark size={104} tour={5} /><p>Máš práci, nebo ruce?</p></div>
			<a class="btn light" href="/pridat">Přidat nabídku zdarma</a>
		</div>
		<div class="links">
			<nav aria-label="Obory"><h2>Obory</h2><ul class="two">{#each tradeTopics as t (t.slug)}<li><a href="/obor/{t.slug}">{t.name}</a></li>{/each}</ul></nav>
			<nav aria-label="Kraje"><h2>Kraje</h2><ul class="two">{#each regionTopics as t (t.slug)}<li><a href="/kraj/{t.slug}">{t.name}</a></li>{/each}</ul></nav>
			<nav aria-label="Klapni"><h2>Klapni</h2><ul><li><a href="/#projekty">Projekty</a></li><li><a href="/#mapa">Mapa</a></li><li><a href="/#jak">Jak to funguje</a></li><li><a href="/sroubky">Šroubky</a></li><li><a href="/#nabidky" onclick={() => show({ saved: true })}>Uložené</a></li></ul></nav>
		</div>
		<p class="end"><span>Klapni. Fyzická práce a lidé, kteří ji umějí.</span><span>Prototyp s ukázkovými nabídkami.</span></p>
	</div>
</footer>

<style>
	.skip { position: absolute; left: 16px; top: -80px; z-index: 50; background: var(--accent); color: #fff; padding: 12px 20px; border-radius: var(--r-b); }
	.skip:focus { top: 12px; }
	header { display: flex; align-items: center; justify-content: space-between; min-height: 76px; }
	.logo { display: flex; align-items: center; min-height: 44px; text-decoration: none; --fs: 2.35rem; }
	/* K je kresba vysoká jako verzálka, tečka nad i je stejný dílek jako ten v K. */
	.word { display: inline-flex; align-items: baseline; font-size: var(--fs); font-weight: 800; font-stretch: 108%; letter-spacing: -0.045em; line-height: 1; }
	.word :global(svg) { width: 0.729em; height: 0.729em; margin-right: 0.07em; }
	.word i { position: relative; font-style: normal; }
	.word i::after { content: ''; position: absolute; left: 50%; bottom: 0.69em; width: 0.25em; height: 0.25em; margin-left: -0.125em; border-radius: 50%; background: var(--soft); }
	.ask { display: flex; align-items: center; gap: clamp(16px, 2.4vw, 32px); --k: #fff; }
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
	.menu { display: none; }
	.pages a, .look { display: flex; align-items: center; justify-content: space-between; min-height: 48px; padding: 0 8px; border-radius: var(--r-s); font-size: 1.1rem; font-weight: 600; text-decoration: none; }
	.pages a:hover { background: var(--tint-2); }
	.pages b { color: var(--accent); }
	.look { display: none; }
	.look :global(button) { background: #fff; }
	.look :global(button::before) { background: var(--tint-2); }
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
	@media (max-width: 1140px) { .how { display: none; } .menu { display: flex; } }
	@media (max-width: 720px) {
		.links { grid-template-columns: minmax(0, 1fr); }
		header { min-height: 72px; }
		header { gap: 10px; }
		header nav { gap: 9px; }
		.logo { --fs: 2.05rem; }
		.ask :global(svg) { width: 76px; height: 76px; }
		header .link, .bolts, .theme { display: none; }
		.look { display: flex; }
	}
</style>
