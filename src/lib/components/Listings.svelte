<script lang="ts">
	import { flip } from 'svelte/animate';
	import { cubicOut } from 'svelte/easing';
	import { fade } from 'svelte/transition';
	import { forms, kinds, trades, type Kind } from '../data';
	import { count, filters as f, match, store, type KindFilter } from '../store.svelte';
	import { DEMO } from '../site';
	import { regions } from '../towns';
	import Choices from './Choices.svelte';
	import Job from './Job.svelte';
	import Morph from './Morph.svelte';

	const tabs: [KindFilter, string][] = [
		['vse', 'Vše'],
		...(Object.keys(kinds) as Kind[]).map((k): [KindFilter, string] => [k, kinds[k].filter])
	];
	const shown = $derived(store.all.filter((l) => match(l, f) && (!f.saved || store.saved.includes(l.id))));
	const tops = $derived(shown.filter((l) => l.boosted).sort((a, b) => (b.power ?? 0) - (a.power ?? 0)));
	const rest = $derived(shown.filter((l) => !l.boosted));
	const cut = $derived(f.all ? rest : rest.slice(0, 8));
	const active = $derived(!!(f.trade || f.place || f.form || f.query || f.saved || f.kind !== 'vse'));
	const index = $derived(tabs.findIndex(([k]) => k === f.kind));
</script>

<section class="wrap" id="nabidky" aria-labelledby="nh">
	<div class="title">
		<div>
			<h2 id="nh">{f.saved ? 'Uložené nabídky' : 'Aktuální nabídky'}</h2>
			{#if DEMO}<p class="sub">Zatím ukázkové. Firmy, lidé i ceny jsou vymyšlené.</p>{/if}
		</div>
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
		<Morph label="Obor" value={f.trade} trade={f.trade} width={440}>
			{#snippet children(close)}<Choices options={trades} any="Všechny obory" icons bind:value={f.trade} done={close} />{/snippet}
		</Morph>
		<Morph label="Kraj" value={f.place} width={440}>
			{#snippet children(close)}<Choices options={regions} any="Celá ČR" bind:value={f.place} done={close} />{/snippet}
		</Morph>
		<Morph label="Typ práce" value={f.form} width={340}>
			{#snippet children(close)}<Choices options={forms} any="Jakýkoliv" bind:value={f.form} done={close} />{/snippet}
		</Morph>
		{#if store.saved.length}<button class="saved" type="button" aria-pressed={f.saved} onclick={() => (f.saved = !f.saved)}>Uložené {store.saved.length}</button>{/if}
		{#if active}<button class="clear" type="button" onclick={() => f.reset()}>Zrušit filtry</button>{/if}
		<p class="n" aria-live="polite">{count(shown.length)}</p>
	</div>

	{#if shown.length}
		{#if tops.length}
			<div class="tops">
				<p class="cap"><strong><svg width="15" height="17" viewBox="0 0 14 16" aria-hidden="true"><path d="M7 15V2M1.5 7.5L7 2l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg>Topované nabídky</strong><a href="/pridat?top=1">Chci být taky nahoře</a></p>
				<ul>
					{#each tops as item (item.id)}<li animate:flip={{ duration: 450, easing: cubicOut }} in:fade={{ duration: 260 }}><Job {item} /></li>{/each}
				</ul>
			</div>
		{/if}
		{#if cut.length}
			<ul class="rows">
				{#each cut as item (item.id)}
					<li animate:flip={{ duration: 450, easing: cubicOut }} in:fade={{ duration: 260 }}><Job {item} /></li>
				{/each}
			</ul>
		{/if}
		{#if rest.length > 8}
			<button class="btn soft rest" type="button" onclick={() => (f.all = !f.all)}>{f.all ? 'Ukázat míň' : `Ukázat další ${count(rest.length - 8)}`}</button>
		{/if}
	{:else}
		<div class="empty">
			<p>{f.saved && !store.saved.length ? 'Zatím nemáš nic uloženého. U každé nabídky je tlačítko Uložit.' : 'Tomuhle výběru nic neodpovídá. Zkus ubrat filtr, nebo přidej vlastní nabídku.'}</p>
			<button class="btn soft" type="button" onclick={() => f.reset()}>Ukázat všechny nabídky</button>
		</div>
	{/if}
</section>

<style>
	section { padding-top: clamp(64px, 7vw, 104px); scroll-margin-top: -40px; }
	.title { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 22px 48px; }
	.search { flex: 0 1 400px; min-width: min(100%, 260px); display: grid; gap: 6px; font-weight: 600; }
	.search input { min-height: 54px; padding: 0 18px; border: 2px solid var(--line); border-radius: var(--r-b); background: none; font-weight: 500; width: 100%; transition: border-color 0.2s; }
	.search input:focus { outline: 0; border-color: var(--accent); }
	.search input::placeholder { color: var(--muted); opacity: 1; }
	.bar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 26px 0 20px; }
	.seg { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); padding: 4px; border-radius: var(--r-b); background: var(--tint); margin-right: 6px; }
	.seg button { position: relative; min-height: 44px; padding: 0 18px; font-weight: 600; border-radius: var(--r-s); transition: color 0.25s; }
	.seg button[aria-pressed='true'] { color: #fff; }
	.seg i { position: absolute; inset: 4px auto 4px 4px; width: calc((100% - 8px) / 4); border-radius: var(--r-s); background: var(--accent); transform: translateX(calc(var(--i) * 100%)); transition: transform 0.5s var(--ease); }
	.saved { min-height: 52px; padding: 0 18px; border-radius: var(--r-b); background: var(--tint); font-weight: 600; }
	.saved[aria-pressed='true'] { background: var(--accent); color: #fff; }
	.clear { min-height: 44px; padding: 0 10px; font-weight: 600; color: var(--accent); text-decoration: underline; text-underline-offset: 5px; }
	.n { margin-left: auto; color: var(--muted); }
	.tops { margin-bottom: 18px; border: 2px solid var(--accent); border-radius: var(--r-l); overflow: hidden; }
	.tops li + li { border-top: 1.5px solid var(--tint-2); }
	.cap { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 20px; padding: 11px 20px; background: var(--accent); color: #fff; }
	.cap strong { display: flex; align-items: center; gap: 10px; font-weight: 650; }
	.cap a { text-underline-offset: 4px; }
	.cap a:focus-visible { outline-color: #fff; }
	.rows { border: 1.5px solid var(--line); border-radius: var(--r-l); overflow: hidden; }
	.rows li + li { border-top: 1.5px solid var(--line); }
	.rest { display: flex; margin: 20px auto 0; }
	.empty { display: grid; justify-items: start; gap: 24px; padding: 32px 0; font-size: 1.1rem; max-width: 34em; }
	@media (max-width: 560px) {
		.search { flex-basis: 100%; }
		.seg { width: 100%; margin: 0; }
		.seg button { padding: 0 4px; }
		.n { margin-left: 0; width: 100%; }
	}
</style>
