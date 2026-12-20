<script lang="ts">
	import { flip } from 'svelte/animate';
	import { cubicOut } from 'svelte/easing';
	import { scale } from 'svelte/transition';
	import { forms, kinds, places, trades, type Kind } from '../data';
	import { count, filters as f, match, store, type KindFilter } from '../store.svelte';
	import Card from './Card.svelte';
	import Choices from './Choices.svelte';
	import Morph from './Morph.svelte';

	const tabs: [KindFilter, string][] = [
		['vse', 'Vše'],
		...(Object.keys(kinds) as Kind[]).map((k): [KindFilter, string] => [k, kinds[k].filter])
	];
	const shown = $derived(store.all.filter((l) => match(l, f) && (!f.saved || store.saved.includes(l.id))));
	let all = $state(false);
	const cut = $derived(all ? shown : shown.slice(0, 8));
	const active = $derived(!!(f.trade || f.place || f.form || f.query || f.saved || f.kind !== 'vse'));
	const index = $derived(tabs.findIndex(([k]) => k === f.kind));
</script>

<section class="wrap" id="nabidky" aria-labelledby="nh">
	<div class="title">
		<h2 id="nh">{f.saved ? 'Uložené nabídky' : 'Kdo koho právě hledá'}</h2>
		<label class="search">
			<span>Hledat v nabídkách</span>
			<input type="search" placeholder="Třeba truhlář Ostrava" bind:value={f.query} />
		</label>
	</div>

	<div class="bar">
		<div class="seg" style="--i:{index}" role="group" aria-label="Kdo hledá">
			{#if index >= 0}<i aria-hidden="true"></i>{/if}
			{#each tabs as [k, label] (k)}
				<button type="button" aria-pressed={f.kind === k} onclick={() => (f.kind = k)}>{label}</button>
			{/each}
		</div>
		<Morph label="Obor" value={f.trade} trade={f.trade} width={360}>
			{#snippet children(close)}<Choices options={trades} any="Všechny obory" bind:value={f.trade} done={close} />{/snippet}
		</Morph>
		<Morph label="Místo" value={f.place} width={380}>
			{#snippet children(close)}<Choices options={places.slice(0, -1)} any="Celá ČR" bind:value={f.place} done={close} />{/snippet}
		</Morph>
		<Morph label="Typ práce" value={f.form} width={340}>
			{#snippet children(close)}<Choices options={forms} any="Jakýkoliv" bind:value={f.form} done={close} />{/snippet}
		</Morph>
		{#if active}<button class="clear" type="button" onclick={() => f.reset()}>Zrušit filtry</button>{/if}
		<p class="n" aria-live="polite">{count(shown.length)}</p>
	</div>

	{#if shown.length}
		<ul class="grid">
			{#each cut as item (item.id)}
				<li animate:flip={{ duration: 450, easing: cubicOut }} in:scale={{ start: 0.94, duration: 300 }}>
					<Card {item} />
				</li>
			{/each}
		</ul>
		{#if shown.length > 8}
			<button class="btn soft rest" type="button" onclick={() => (all = !all)}>{all ? 'Ukázat míň' : `Ukázat další ${count(shown.length - 8)}`}</button>
		{/if}
	{:else}
		<div class="empty">
			<p>{f.saved && !store.saved.length ? 'Zatím nemáš nic uloženého. Záložka na kartě nabídku uloží sem.' : 'Tomuhle výběru nic neodpovídá. Zkus ubrat filtr, nebo přidej vlastní nabídku.'}</p>
			<button class="btn soft" type="button" onclick={() => f.reset()}>Ukázat všechny nabídky</button>
		</div>
	{/if}
</section>

<style>
	section { padding-top: clamp(64px, 7vw, 104px); scroll-margin-top: -40px; }
	.title { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 28px 48px; }
	h2 { max-width: 16em; }
	.search { flex: 0 1 320px; min-width: min(100%, 260px); display: grid; gap: 6px; font-weight: 600; font-size: 0.9rem; }
	.search input { min-height: 48px; padding: 0 20px; border: 1.5px solid var(--line); border-radius: 99px; background: none; font-size: 1rem; font-weight: 500; width: 100%; }
	.search input::placeholder { color: var(--muted); opacity: 1; }
	.bar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 26px 0 22px; }
	.seg { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); padding: 4px; border-radius: 99px; background: var(--tint); margin-right: 8px; }
	.seg button { position: relative; min-height: 40px; padding: 0 17px; font-weight: 600; border-radius: 99px; transition: color 0.25s; }
	.seg button[aria-pressed='true'] { color: #fff; }
	.seg i { position: absolute; inset: 4px auto 4px 4px; width: calc((100% - 8px) / 4); border-radius: 99px; background: var(--accent); transform: translateX(calc(var(--i) * 100%)); transition: transform 0.5s var(--spring); }
	.clear { min-height: 44px; padding: 0 10px; font-weight: 600; color: var(--accent); text-decoration: underline; text-underline-offset: 5px; }
	.n { margin-left: auto; color: var(--muted); font-variant-numeric: tabular-nums; }
	.grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
	.rest { display: flex; margin: 20px auto 0; }
	.empty { display: grid; justify-items: start; gap: 24px; padding: 32px 0; font-size: 1.1rem; max-width: 34em; }
	@media (max-width: 1100px) { .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
	@media (max-width: 840px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
	@media (max-width: 560px) {
		.grid { grid-template-columns: minmax(0, 1fr); }
		.search { flex-basis: 100%; }
		.seg { width: 100%; margin: 0; }
		.seg button { padding: 0 4px; }
		.n { margin-left: 0; width: 100%; }
	}
</style>
