<script lang="ts">
	import { trades } from '../data';
	import { count, filters, match, store } from '../store.svelte';
	import { regions } from '../towns';
	import Choices from './Choices.svelte';
	import Morph from './Morph.svelte';
	import Tool from './Tool.svelte';

	let kind = $state<'prace' | 'clovek'>('prace');
	let trade = $state('');
	let place = $state('');

	const found = $derived(store.all.filter((l) => match(l, { kind, trade, place, form: '' })).length);
	const addHref = $derived(
		`/pridat?druh=${kind === 'prace' ? 'clovek' : 'firma'}` +
			(trade ? `&obor=${encodeURIComponent(trade)}` : '') +
			(place ? `&kraj=${encodeURIComponent(place)}` : '')
	);

	function show(e: SubmitEvent) {
		e.preventDefault();
		filters.reset();
		filters.kind = kind;
		filters.trade = trade;
		filters.place = place;
		document.getElementById('nabidky')?.scrollIntoView();
	}
</script>

<section class="wrap hero" aria-labelledby="h">
	<div class="lead">
		<h1 id="h">Práce hledá ruce. <span>Ruce hledají práci.</span></h1>
		<p>Řemesla, stavby, autoservisy, nehtové salony i brigády. Tady se potkají firmy, projekty a lidé, kteří to umějí udělat.</p>

		<form onsubmit={show}>
			<div class="seg" data-on={kind} role="group" aria-label="Co hledáš">
				<button type="button" aria-pressed={kind === 'prace'} onclick={() => (kind = 'prace')}>Hledám práci</button>
				<button type="button" aria-pressed={kind === 'clovek'} onclick={() => (kind = 'clovek')}>Hledám lidi</button>
			</div>
			<div class="fields">
				<Morph label="Vyber obor" value={trade} {trade} width={440} fill>
					{#snippet children(close)}<Choices options={trades} any="Všechny obory" icons bind:value={trade} done={close} />{/snippet}
				</Morph>
				<Morph label="Celá ČR" value={place} width={440} fill>
					{#snippet children(close)}<Choices options={regions} any="Celá ČR" bind:value={place} done={close} />{/snippet}
				</Morph>
			</div>
			{#if found}
				<button class="btn go">Ukázat {count(found)}</button>
			{:else}
				<a class="btn go" href={addHref}>Nic tu není, přidat první</a>
			{/if}
			<p class="note">Hledání i přidání nabídky je zdarma.</p>
		</form>
	</div>

	<div class="wall on-blue" role="group" aria-label="Vyber obor podle nářadí">
		{#each trades as t (t)}
			<button type="button" class={['lifts', { taken: trade === t }]} aria-pressed={trade === t} onclick={() => (trade = trade === t ? '' : t)}>
				<Tool trade={t} size={68} />
				<span>{t}</span>
			</button>
		{/each}
		<a href="#nabidky" onclick={() => filters.reset()}><strong>{store.all.length}</strong>nabídek, ukázat všechny</a>
	</div>
</section>

<style>
	.hero { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr); gap: clamp(32px, 5vw, 72px); align-items: center; padding-top: 20px; }
	h1 { font-size: clamp(2.2rem, 4.1vw, 3.4rem); line-height: 1.06; letter-spacing: -0.032em; font-stretch: 108%; }
	h1 span { display: block; color: var(--accent); }
	.lead > p { margin-top: 18px; max-width: 44ch; font-size: 1.2rem; color: var(--muted); }
	form { position: relative; z-index: 3; display: grid; gap: 12px; margin-top: 32px; padding: 16px; max-width: 500px; border-radius: var(--r-l); border: 1.5px solid var(--line); background: #fff; }

	.seg { position: relative; display: grid; grid-template-columns: 1fr 1fr; padding: 4px; border-radius: var(--r-b); background: var(--tint); }
	.seg::before { content: ''; position: absolute; inset: 4px auto 4px 4px; width: calc(50% - 4px); border-radius: var(--r-s); background: #fff; transition: transform 0.45s var(--spring); }
	.seg[data-on='clovek']::before { transform: translateX(100%); }
	.seg button { position: relative; min-height: 46px; font-weight: 600; color: var(--muted); border-radius: var(--r-b); transition: color 0.2s; }
	.seg button[aria-pressed='true'] { color: var(--accent); }
	.fields { display: grid; grid-template-columns: 1.25fr 1fr; gap: 8px; }
	.go { width: 100%; }
	.note { color: var(--muted); text-align: center; font-size: 0.98rem; }

	.wall {
		display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); padding: clamp(10px, 1.6vw, 20px); border-radius: var(--r-l); color: #fff;
		background: radial-gradient(circle, var(--wall-dot) 2px, transparent 2.5px) 0 0 / 26px 26px var(--accent);
		--ts: var(--wall-shadow);
	}
	.wall button { display: grid; justify-items: center; align-content: start; gap: 12px; padding: 16px 4px 12px; border-radius: var(--r-m); font-size: 1rem; font-weight: 600; line-height: 1.2; text-align: center; transition: background-color 0.25s; }
	.wall button:hover, .wall button[aria-pressed='true'] { background: var(--well); }

	.wall a { grid-column: span 2; display: grid; align-content: center; margin: 8px; padding: 12px 18px; border-radius: var(--r-m); background: #fff; color: var(--ink); font-weight: 600; line-height: 1.25; text-decoration: none; transition: background-color 0.2s; }
	.wall a:hover { background: var(--tint); }
	.wall strong { display: block; color: var(--accent); font-size: 2rem; font-weight: 750; letter-spacing: -0.03em; line-height: 1.1; }

	@media (max-width: 900px) {
		.hero { grid-template-columns: minmax(0, 1fr); padding-top: 12px; }
		form { max-width: none; }
		.wall :global(svg) { width: 54px; height: 54px; }
		.wall button { padding: 16px 2px 10px; font-size: 0.8rem; gap: 9px; }
	}
</style>
