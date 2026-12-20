<script lang="ts">
	import { bolts, extras, MAX, type Extra } from '../bolts';
	import type { Listing } from '../data';
	import { store } from '../store.svelte';
	import Bolt from './Bolt.svelte';

	/* Ovládání vlastní nabídky: jak silně a jak dlouho ji topovat a co k tomu přidat. */
	let { item }: { item: Listing } = $props();
	let power = $state(10);
	let days = $state(7);
	const cost = $derived(power * days);
	const short = $derived(cost - store.balance);
	const place = $derived(store.rank(item.id, item.boosted ? (item.power ?? 0) : power));
	const until = $derived(item.until ? new Date(item.until).toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long' }) : '');
	const back = $derived(store.refund(item));
</script>

<div class="b">
	<p class="have"><strong>Zviditelnit</strong><a href="/sroubky" aria-label="Máš {bolts(store.balance)}"><Bolt size={22} turn={store.balance * 6} />{store.balance}</a></p>
	{#if item.boosted}
		<p class="state" role="status"><b>{place}.</b> místo nahoře, do {until}</p>
		<button class="btn soft" type="button" onclick={() => store.unboost(item.id)}>Ukončit{back ? ` a vrátit ${bolts(back)}` : ' topování'}</button>
	{:else}
		<label><span>Síla<output>{bolts(power)} denně</output></span><input class="range" type="range" min="1" max={MAX} bind:value={power} style="--p:{((power - 1) / (MAX - 1)) * 100}%" /></label>
		<div class="days" role="group" aria-label="Jak dlouho">
			{#each [3, 7, 14] as d (d)}<button type="button" aria-pressed={days === d} onclick={() => (days = d)}>{d === 3 ? '3 dny' : `${d} dní`}</button>{/each}
		</div>
		<p class="state">Teď by to bylo <b>{place}.</b> místo nahoře.</p>
		{#if short > 0}<a class="btn" href="/sroubky">Chybí {bolts(short)}, dokoupit</a>
		{:else}<button class="btn" type="button" onclick={() => store.boost(item.id, days, power)}>Topovat za {bolts(cost)}</button>{/if}
	{/if}
	<ul>
		{#each Object.entries(extras) as [k, e] (k)}
			<li><button type="button" disabled={item[k as Extra] || store.balance < e.cost} onclick={() => store.extra(item.id, k as Extra)}><span><strong>{e.name}</strong>{e.hint}</span><em>{#if item[k as Extra]}Zapnuto{:else}<Bolt size={18} />{e.cost}{/if}</em></button></li>
		{/each}
	</ul>
</div>

<style>
	.b { display: grid; gap: 12px; margin-bottom: 14px; }
	.have { display: flex; justify-content: space-between; align-items: center; padding: 0 6px; font-size: 1.15rem; }
	.have a { display: flex; align-items: center; gap: 8px; font-weight: 700; text-decoration: none; }
	label { display: grid; gap: 2px; padding: 0 6px; font-weight: 600; --track: var(--tint-2); }
	label span { display: flex; justify-content: space-between; }
	output { color: var(--accent); }
	.days { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
	.days button { min-height: 46px; border-radius: var(--r-s); background: var(--tint); font-weight: 600; transition: background-color 0.2s, color 0.2s; }
	.days button[aria-pressed='true'] { background: var(--ink); color: #fff; }
	.state { padding: 0 6px; color: var(--muted); }
	.state b { color: var(--ink); }
	ul { display: grid; gap: 6px; }
	li button { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; padding: 10px 14px; border-radius: var(--r-s); box-shadow: inset 0 0 0 1.5px var(--line); text-align: left; line-height: 1.35; color: var(--muted); transition: background-color 0.2s; }
	li button:not(:disabled):hover { background: var(--tint); }
	li button:disabled { cursor: default; }
	li strong { display: block; font-weight: 650; color: var(--ink); }
	em { display: flex; align-items: center; gap: 7px; font-style: normal; font-weight: 700; color: var(--ink); }
</style>
