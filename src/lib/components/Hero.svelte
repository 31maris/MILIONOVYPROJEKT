<script lang="ts">
	import { fly } from 'svelte/transition';
	import { places, trades } from '../data';
	import { count, filters, match, store, type KindFilter } from '../store.svelte';
	import Choices from './Choices.svelte';
	import Morph from './Morph.svelte';

	let side = $state<'' | 'lidi' | 'praci'>('');
	let target = $state('');
	let want = $state('');
	let trade = $state('');
	let place = $state('');

	/* Tři spoje se stejným počtem bodů, aby se daly plynule přelít jeden v druhý. */
	const shapes = {
		cep: 'M-4 60 C20 60 40 60 62 60 C76 60 84 68 84 82 C84 105 84 135 84 158 C84 172 76 180 62 180 C40 180 20 180 -4 180 Z',
		rybina: 'M-4 84 C20 74 44 62 66 52 C78 46 88 52 88 64 C88 100 88 140 88 176 C88 188 78 194 66 188 C44 178 20 166 -4 156 Z',
		zamek: 'M-4 92 C8 92 14 70 44 70 C72 70 94 92 94 119 C94 120 94 120 94 121 C94 148 72 170 44 170 C14 170 8 148 -4 148 Z'
	};
	const picked = $derived(side === 'lidi' ? target : want);
	const shape = $derived(picked.includes('projekt') ? shapes.rybina : picked.includes('firm') ? shapes.cep : shapes.zamek);

	const kind = $derived<KindFilter>(
		side === 'lidi' ? 'clovek' : want === 've firmě' ? 'firma' : want === 'na projektu' ? 'projekt' : 'prace'
	);
	const found = $derived(store.all.filter((l) => match(l, { kind, trade, place, form: '' })).length);
	const addHref = $derived(
		`/pridat?druh=${side === 'praci' ? 'clovek' : target === 'do projektu' ? 'projekt' : 'firma'}` +
			(trade ? `&obor=${encodeURIComponent(trade)}` : '') +
			(place ? `&misto=${encodeURIComponent(place)}` : '')
	);

	function open(s: 'lidi' | 'praci') {
		trade = place = target = want = '';
		side = s;
	}
	function show() {
		filters.reset();
		filters.kind = kind;
		filters.trade = trade;
		filters.place = place === 'Celá ČR' ? '' : place;
		document.getElementById('nabidky')?.scrollIntoView();
	}
</script>

{#snippet actions(light: boolean)}
	<div class="actions">
		{#if found}
			<button class={["btn", { light }]} type="button" onclick={show}>Ukázat {count(found)}</button>
			<a class="plain" href={addHref}>Přidat vlastní</a>
		{:else}
			<a class={["btn", { light }]} href={addHref}>Nic tu není, přidat první</a>
		{/if}
	</div>
{/snippet}

<section class="wrap" aria-labelledby="h">
	<h1 id="h">Spojka propojuje fyzickou práci s lidmi, kteří ji umějí</h1>
	<div class="pair" data-side={side}>
		<div class="piece work on-blue">
			<h2><span>Práce </span><span>hledá </span><span>ruce.</span></h2>
			{#if side === 'lidi'}
				<div class="form" in:fly={{ y: 24, duration: 450, delay: 160 }}>
					<div class="say">
						<span>Hledám lidi</span>
						<Morph label="kamkoliv" value={target} tone="white" width={300}>
							{#snippet children(close)}<Choices options={['do firmy', 'do projektu']} any="kamkoliv" bind:value={target} done={close} />{/snippet}
						</Morph>
						<span>na obor</span>
						<Morph label="jakýkoliv" value={trade} tone="white" width={360}>
							{#snippet children(close)}<Choices options={trades} any="jakýkoliv" bind:value={trade} done={close} />{/snippet}
						</Morph>
						<span>v místě</span>
						<Morph label="celá ČR" value={place} tone="white" width={360}>
							{#snippet children(close)}<Choices options={places.slice(0, -1)} any="celá ČR" bind:value={place} done={close} />{/snippet}
						</Morph>
					</div>
					{@render actions(true)}
				</div>
			{:else}
				<div class="rest">
					<p>Pro firmy a projekty, které potřebují někoho, kdo přijde a udělá to.</p>
					<button class="btn light" type="button" onclick={() => open('lidi')}>Hledám lidi</button>
				</div>
			{/if}
			<svg class="tab" viewBox="0 0 110 240" width="110" height="240" aria-hidden="true">
				<path class="edge" d={shape} style="d:path('{shape}')" />
				<rect width="1" height="240" />
				<path d={shape} style="d:path('{shape}')" />
			</svg>
		</div>

		<div class="piece hands">
			<h2><span>Ruce </span><span>hledají </span><span>práci.</span></h2>
			{#if side === 'praci'}
				<div class="form" in:fly={{ y: 24, duration: 450, delay: 160 }}>
					<div class="say">
						<span>Umím obor</span>
						<Morph label="jakýkoliv" value={trade} tone="white" width={360}>
							{#snippet children(close)}<Choices options={trades} any="jakýkoliv" bind:value={trade} done={close} />{/snippet}
						</Morph>
						<span>a chci pracovat</span>
						<Morph label="kdekoliv" value={want} tone="white" width={300}>
							{#snippet children(close)}<Choices options={['ve firmě', 'na projektu']} any="kdekoliv" bind:value={want} done={close} />{/snippet}
						</Morph>
						<span>v místě</span>
						<Morph label="celá ČR" value={place} tone="white" width={360}>
							{#snippet children(close)}<Choices options={places.slice(0, -1)} any="celá ČR" bind:value={place} done={close} />{/snippet}
						</Morph>
					</div>
					{@render actions(false)}
				</div>
			{:else}
				<div class="rest">
					<p>Pro řemeslníky, brigádníky i celé party, které mají volno a chuť.</p>
					<button class="btn" type="button" onclick={() => open('praci')}>Hledám práci</button>
				</div>
			{/if}
		</div>
	</div>
</section>

<style>
	h1 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
	.pair { display: flex; gap: 10px; min-height: clamp(520px, calc(100svh - 124px), 780px); }
	.piece {
		position: relative; flex: 1 1 0; min-width: 0; border-radius: var(--r-l);
		padding: clamp(24px, 3vw, 48px); display: flex; flex-direction: column; justify-content: space-between; gap: 40px;
		transition: flex-grow 0.75s var(--ease);
	}
	.work { background: var(--blue); color: #fff; z-index: 1; animation: from-left 0.9s var(--spring) backwards; }
	.hands { background: var(--sky); padding-left: calc(110px + 1.4vw); animation: from-right 0.9s var(--spring) backwards; }
	.hands:focus-within { z-index: 2; }
	[data-side='lidi'] .work, [data-side='praci'] .hands { flex-grow: 2.1; }
	@keyframes from-left { from { transform: translateX(-28px); } }
	@keyframes from-right { from { transform: translateX(28px); } }

	h2 {
		font-size: clamp(3.4rem, min(8.2vw, 15.5svh), 8.6rem); line-height: 0.92; letter-spacing: -0.04em; font-weight: 750; font-stretch: 112%;
		transition: font-stretch 0.75s var(--ease);
	}
	h2 span { display: block; }
	.hands h2 { color: var(--blue); }
	/* Písmo se stlačí, když ho sousední díl přitlačí. */
	[data-side='lidi'] .hands h2, [data-side='praci'] .work h2 { font-stretch: 75%; }

	.tab { position: absolute; left: calc(100% - 1px); top: 50%; margin-top: -120px; pointer-events: none; }
	.tab { fill: var(--blue); }
	.tab path { transition: d 0.6s var(--ease); }
	.edge { stroke: #fff; stroke-width: 20; }

	.rest { display: grid; gap: 24px; justify-items: start; }
	.rest p { max-width: 30ch; font-size: 1.15rem; }
	.form { display: grid; gap: 28px; }
	.say { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 14px; font-size: clamp(1.2rem, 1.7vw, 1.6rem); font-weight: 550; }
	.say :global(.morph) { font-size: 1.0625rem; }
	.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 26px; }
	.plain { font-weight: 600; text-underline-offset: 5px; padding: 10px 0; }

	@media (max-width: 860px) {
		.pair { flex-direction: column; min-height: 0; }
		.piece { flex: none; gap: 32px; padding: 28px 22px 30px; }
		.hands { padding-top: 128px; }
		h2 { font-size: clamp(3.4rem, 19vw, 6.5rem); }
		.tab { top: calc(100% - 1px); left: calc(50% + 120px); margin: 0; transform-origin: 0 0; transform: rotate(90deg); }
		@keyframes from-left { from { transform: translateY(-20px); } }
		@keyframes from-right { from { transform: translateY(20px); } }
	}
</style>
