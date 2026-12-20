<script lang="ts">
	import { fly } from 'svelte/transition';
	import { kinds, type Listing } from '../data';
	import { cities } from '../geo';
	import { count, filters, store } from '../store.svelte';
	import CzMap from './CzMap.svelte';
	import Tool from './Tool.svelte';

	let city = $state('Brno');
	const counts = $derived(Object.fromEntries(cities.map((c) => [c.name, store.all.filter((l) => l.place === c.name).length])));
	const here = $derived(store.all.filter((l) => l.place === city));

	/* Když je ve městě málo nabídek, doplní se z nejbližších měst. */
	const near = $derived.by(() => {
		const me = cities.find((c) => c.name === city)!;
		const far = (name: string) => {
			const c = cities.find((x) => x.name === name)!;
			return Math.hypot((c.left - me.left) * 1.7, c.top - me.top);
		};
		return store.all
			.filter((l) => l.place !== city && cities.some((c) => c.name === l.place))
			.sort((a, b) => far(a.place) - far(b.place))
			.slice(0, Math.max(0, 4 - here.length));
	});

	function showAll() {
		filters.reset();
		filters.place = city;
	}
</script>

{#snippet row(l: Listing, where: string)}
	<li>
		<span class="pic"><Tool trade={l.trade} size={34} shadow={false} /></span>
		<div><a href="/nabidka/{l.id}">{l.title}</a><p>{kinds[l.kind].one}{where}, {l.pay}</p></div>
	</li>
{/snippet}

<section class="wrap" id="mapa" aria-labelledby="mh">
	<div class="cols">
		<div>
			<h2 id="mh">Co se děje u tebe</h2>
			<p class="sub">Vyber město a uvidíš, kdo tam zrovna hledá a kdo se nabízí.</p>
			<div class="m"><CzMap value={city} {counts} onpick={(c) => (city = c)} /></div>
		</div>
		<div class="list">
			{#key city}
				<div in:fly={{ y: 18, duration: 380 }}>
					<p class="top"><strong>{city}</strong><span>{count(here.length)}</span></p>
					{#if here.length}<ul>{#each here.slice(0, 4) as l (l.id)}{@render row(l, '')}{/each}</ul>
					{:else}<p class="none">Tady zatím nikdo není. Buď první.</p>{/if}
					{#if near.length}
						<p class="by">Nejblíž odtud</p>
						<ul>{#each near as l (l.id)}{@render row(l, `, ${l.place}`)}{/each}</ul>
					{/if}
					{#if here.length}<a class="btn soft" href="/#nabidky" onclick={showAll}>Otevřít {city} ve výpisu</a>
					{:else}<a class="btn" href="/pridat?misto={encodeURIComponent(city)}">Přidat nabídku</a>{/if}
				</div>
			{/key}
		</div>
	</div>
</section>

<style>
	section { padding-top: clamp(72px, 8vw, 112px); }
	.cols { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 28px clamp(24px, 4vw, 56px); align-items: center; }
	.m { margin: 24px 0 20px; }
	.list { min-height: 440px; padding: 22px; border-radius: var(--r-l); border: 1.5px solid var(--line); }
	.top { display: flex; justify-content: space-between; align-items: baseline; padding: 0 6px 12px; color: var(--muted); }
	.top strong { font-size: 1.35rem; font-weight: 700; letter-spacing: -0.02em; color: var(--ink); }
	li { position: relative; display: flex; align-items: center; gap: 14px; padding: 9px 6px; border-radius: var(--r-s); transition: background-color 0.2s; }
	li:hover { background: var(--tint); }
	.pic { display: grid; place-items: center; width: 54px; height: 54px; flex: none; border-radius: 16px; background: var(--tint); }
	a:not(.btn) { font-weight: 650; text-decoration: none; line-height: 1.3; display: block; }
	a:not(.btn)::after { content: ''; position: absolute; inset: 0; }
	li p { color: var(--muted); font-size: 0.94rem; }
	.list .btn { width: 100%; margin-top: 14px; }
	.none { padding: 6px; }
	.by { padding: 14px 6px 4px; font-weight: 650; }
	@media (max-width: 900px) { .cols { grid-template-columns: minmax(0, 1fr); } .list { min-height: 0; } }
</style>
