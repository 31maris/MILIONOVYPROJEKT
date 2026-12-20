<script lang="ts">
	import { flip } from 'svelte/animate';
	import { cubicOut } from 'svelte/easing';
	import { bolts, MAX } from '../bolts';
	import Bolt from './Bolt.svelte';

	/* Ceník, který se dá vyzkoušet: čím víc šroubků, tím výš tvoje nabídka vyleze. */
	let v = $state(0);
	const paid = [
		{ id: 'a', title: 'Zedník na rekonstrukce', per: 15, c: '#e2502f' },
		{ id: 'b', title: 'Nehtová designérka', per: 10, c: '#d6336c' },
		{ id: 'c', title: 'Mechanik do autoservisu', per: 5, c: '#1f7a5c' }
	];
	const free = [
		{ id: 'd', title: 'Výpomoc na zahradě', per: 0, c: '#ffc21f' },
		{ id: 'e', title: 'Skladník na ranní', per: 0, c: '#39424f' }
	];
	const place = $derived(paid.filter((r) => r.per > v || !v).length + 1);
	const rows = $derived([...paid.slice(0, place - 1), { id: 'me', title: 'Tvoje nabídka', per: v, c: '' }, ...paid.slice(place - 1), ...free]);
</script>

<section class="wrap" id="cena" aria-labelledby="ph">
	<div class="box">
		<div class="side">
			<h2 id="ph">Základ je zdarma</h2>
			<p>Přidání, hledání, ukládání i odpovědi stojí 0 Kč. Když spěcháš, přidej šroubky a nabídka vyleze nahoru. Zkus si to.</p>
			<label>
				<span>Šroubky na den<output>{v || 'zdarma'}</output></span>
				<span class="dial"><Bolt size={64} turn={v * 54} /><input class="range" type="range" min="0" max={MAX} bind:value={v} style="--p:{(v / MAX) * 100}%" /></span>
			</label>
			<p class="sum" aria-live="polite">{#if v}<strong>{place}. místo</strong>Týden vyjde na {bolts(v * 7)}.{:else}<strong>0 Kč</strong>Jsi hned pod topovanými, dokud nepřibudou novější.{/if}</p>
			<div class="go"><a class="btn light" href="/pridat">Přidat nabídku</a><a class="more" href="/sroubky">Jak fungují šroubky</a></div>
		</div>
		<ol aria-label="Ukázka pořadí">
			{#each rows as r, i (r.id)}
				<li class={{ me: r.id === 'me' }} animate:flip={{ duration: 520, easing: cubicOut }}>
					<b>{i + 1}</b><i style:background={r.c || null}></i><span>{r.title}</span>
					<em>{#if r.per}<Bolt size={20} />{r.per}{:else}zdarma{/if}</em>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	section { padding-top: clamp(72px, 8vw, 120px); }
	.box { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: 36px clamp(32px, 5vw, 72px); align-items: center; padding: clamp(24px, 4vw, 56px); border-radius: var(--r-l); background: var(--accent); color: #fff; }
	.box :global(:focus-visible) { outline-color: #fff; }
	.side > p { margin-top: 14px; max-width: 46ch; }
	label { display: block; margin-top: 28px; font-weight: 600; --track: var(--well-2); --fill: #ffc62b; --knob: #fff; --rim: #e09c0c; }
	label > span { display: flex; justify-content: space-between; }
	output { font-weight: 750; font-size: 1.25rem; }
	label .dial { align-items: center; gap: 18px; margin-top: 8px; }
	.side .sum { margin-top: 18px; min-height: 5.4em; }
	.sum strong { display: block; font-size: clamp(2rem, 3.6vw, 3rem); font-weight: 750; letter-spacing: -0.03em; line-height: 1.15; }
	.go { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; margin-top: 8px; }
	.more { font-weight: 600; text-underline-offset: 5px; padding: 12px 0; }
	ol { list-style: none; padding: 0; display: grid; gap: 8px; }
	li { display: flex; align-items: center; gap: 14px; min-height: 60px; padding: 0 18px; border-radius: var(--r-m); background: var(--well); font-weight: 600; transition: background-color 0.35s, color 0.35s; }
	li b { width: 1.2em; font-weight: 700; }
	li i { flex: none; width: 30px; height: 30px; border-radius: 9px; }
	li span { flex: 1; min-width: 0; line-height: 1.25; }
	em { display: flex; align-items: center; gap: 7px; font-style: normal; }
	.me { position: relative; z-index: 1; background: #fff; color: var(--ink); box-shadow: 0 10px 30px rgb(0 10 60 / 0.3); }
	.me i { background: var(--accent); border-radius: 50%; }
	@media (max-width: 860px) { .box { grid-template-columns: minmax(0, 1fr); } li { min-height: 54px; padding: 0 14px; } }
</style>
