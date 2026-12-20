<script lang="ts">
	import { fly } from 'svelte/transition';
	import { kinds, type Listing } from '../data';
	import { count, filters, store } from '../store.svelte';
	import { far, regionName, regions, spot } from '../towns';
	import Choices from './Choices.svelte';
	import Logo from './Logo.svelte';
	import Morph from './Morph.svelte';
	import OfferMap, { type Pick } from './OfferMap.svelte';

	let pick = $state.raw<Pick>({ region: '', town: '' });
	const title = $derived(pick.town || (pick.region ? regionName(pick.region) : 'Celá ČR'));
	const here = $derived(
		store.all
			.filter((l) => {
				if (!pick.region) return true;
				const s = spot(l);
				return !!s && s.region === pick.region && (!pick.town || l.place === pick.town);
			})
			.sort((a, b) => (b.boosted ? (b.power ?? 0) + 1 : 0) - (a.boosted ? (a.power ?? 0) + 1 : 0))
	);
	/* V obci bez nabídek se ukážou ty nejbližší. */
	const near = $derived.by(() => {
		const at = pick.at;
		if (!pick.town || !at || here.length > 2) return [];
		return store.all
			.flatMap((l) => {
				const s = spot(l);
				return s && l.place !== pick.town ? [{ l, d: far(at, s.at) }] : [];
			})
			.sort((a, b) => a.d - b.d)
			.slice(0, 4)
			.map(({ l }) => l);
	});
	const add = $derived(
		`/pridat?misto=${encodeURIComponent(pick.town)}&kraj=${encodeURIComponent(pick.region)}&bod=${pick.at?.map((n) => n.toFixed(3)).join(',') ?? ''}`
	);

	function showAll() {
		filters.reset();
		filters.place = pick.town || pick.region;
	}
</script>

{#snippet row(l: Listing)}
	<li>
		<Logo item={l} size={46} />
		<div><a href="/nabidka/{l.id}">{l.title}</a><p>{kinds[l.kind].one}, {l.place}</p><p class="pay">{l.pay}{#if l.boosted}<em>Topováno</em>{/if}</p></div>
	</li>
{/snippet}

<section class="wrap" id="mapa" aria-labelledby="mh">
	<div class="title">
		<div>
			<h2 id="mh">Práce ve tvém okolí</h2>
			<p class="sub">Klikni na kraj a mapa se přiblíží. Pak vyber město nebo obec.</p>
		</div>
		<div class="tools">
			{#if pick.region}<button class="btn soft" type="button" onclick={() => (pick = pick.town ? { region: pick.region, town: '' } : { region: '', town: '' })}>Zpět na {pick.town ? regionName(pick.region) : 'celou ČR'}</button>{/if}
			<Morph label="Vyber kraj" value={pick.region} width={440} right>
				{#snippet children(close)}<Choices options={regions} any="Celá ČR" bind:value={() => pick.region, (region) => (pick = { region, town: '' })} done={close} />{/snippet}
			</Morph>
		</div>
	</div>
	<div class="cols">
		<OfferMap items={store.all} value={pick} onpick={(p) => (pick = p)} />
		<div class="list">
			<p class="top" aria-live="polite"><strong>{title}</strong><span>{count(here.length)}</span></p>
			{#key title}
				<div class="scroll" in:fly={{ y: 14, duration: 320 }}>
					{#if here.length}<ul>{#each here.slice(0, 12) as l (l.id)}{@render row(l)}{/each}</ul>
					{:else}<p class="none">Tady zatím nikdo není. Můžeš být první.</p>{/if}
					{#if near.length}<p class="by">Nejblíž odtud</p><ul>{#each near as l (l.id)}{@render row(l)}{/each}</ul>{/if}
				</div>
			{/key}
			{#if here.length}<a class="btn soft" href="/#nabidky" onclick={showAll}>Zobrazit ve výpisu</a>
			{:else}<a class="btn" href={add}>Přidat nabídku v obci</a>{/if}
		</div>
	</div>
</section>

<style>
	section { padding-top: clamp(72px, 8vw, 112px); }
	.title { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 18px 40px; margin-bottom: 22px; }
	.tools { display: flex; flex-wrap: wrap; gap: 10px; }
	.cols { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 16px; }
	.list { display: flex; flex-direction: column; height: clamp(380px, 46vw, 600px); padding: 18px 14px 14px; border-radius: var(--r-l); border: 1.5px solid var(--line); }
	.top { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 0 8px 12px; color: var(--muted); border-bottom: 1.5px solid var(--line); }
	.top strong { font-size: 1.25rem; font-weight: 680; letter-spacing: -0.02em; line-height: 1.2; color: var(--ink); }
	.top span { white-space: nowrap; }
	.scroll { flex: 1; min-height: 0; overflow-y: auto; padding: 6px 0; scrollbar-width: thin; }
	li { position: relative; display: flex; gap: 14px; padding: 11px 8px; border-radius: var(--r-s); transition: background-color 0.2s; }
	li:hover { background: var(--wash); }
	a:not(.btn) { font-weight: 650; text-decoration: none; line-height: 1.3; display: block; }
	a:not(.btn)::after { content: ''; position: absolute; inset: 0; }
	li p { color: var(--muted); line-height: 1.4; }
	li .pay { color: var(--ink); font-weight: 600; }
	em { margin-left: 10px; color: var(--accent); font-style: normal; }
	.list .btn { margin-top: 10px; }
	.none { padding: 14px 8px; }
	.by { padding: 14px 8px 4px; font-weight: 650; }
	@media (max-width: 980px) { .cols { grid-template-columns: minmax(0, 1fr); } .list { height: auto; } .scroll { max-height: 420px; } }
</style>
