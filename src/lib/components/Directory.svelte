<script lang="ts">
	import { trades } from '../data';
	import { count, filters, match, store } from '../store.svelte';
	import { DEMO, NAME, SITE, type Topic } from '../site';
	import { towns } from '../towns';
	import Job from './Job.svelte';
	import Mark from './Mark.svelte';
	import Seo from './Seo.svelte';
	import Tool from './Tool.svelte';

	/* Samostatná stránka oboru nebo kraje: má vlastní adresu, takže jde poslat i najít ve vyhledávači. */
	let { topic, base, others }: { topic: Topic; base: 'obor' | 'kraj'; others: Topic[] } = $props();
	const isTrade = $derived(base === 'obor');
	const list = $derived(
		store.all
			.filter((l) => match(l, { kind: 'vse', trade: isTrade ? topic.value : '', place: isTrade ? '' : topic.value, form: '' }))
			.sort((a, b) => (b.boosted ? (b.power ?? 0) + 1 : 0) - (a.boosted ? (a.power ?? 0) + 1 : 0))
	);
	const cities = $derived(isTrade ? [] : Object.keys(towns).filter((t) => towns[t][2] === topic.value && t !== topic.value));
	const add = $derived(`/pridat?${isTrade ? 'obor' : 'kraj'}=${encodeURIComponent(topic.value)}`);
	const crumbs = $derived({
		'@type': 'BreadcrumbList',
		itemListElement: [
			{ '@type': 'ListItem', position: 1, name: NAME, item: `${SITE}/` },
			{ '@type': 'ListItem', position: 2, name: topic.name, item: `${SITE}/${base}/${topic.slug}` }
		]
	});
	function toList() {
		filters.reset();
		filters[isTrade ? 'trade' : 'place'] = topic.value;
	}
</script>

<Seo title="{topic.h1} | {NAME}" description="{topic.lead} Přidání nabídky i hledání je zdarma." data={crumbs} />

<div class="wrap">
	<nav class="crumbs" aria-label="Drobečková navigace"><a href="/">Úvod</a><span aria-hidden="true">/</span><span aria-current="page">{topic.name}</span></nav>
	<div class="head">
		<div>
			<h1>{topic.h1}</h1>
			<p class="lead">{topic.lead}</p>
			{#if cities.length}<p class="cities">Města v nabídce: {cities.join(', ')}.</p>{/if}
			<div class="go"><a class="btn" href={add}>Přidat nabídku zdarma</a><a class="btn soft" href="/#nabidky" onclick={toList}>Filtrovat ve výpisu</a></div>
		</div>
		{#if isTrade}<div class="tool"><Mark trade={topic.value} size={280} /></div>{/if}
	</div>

	<section aria-labelledby="lh">
		<div class="bar"><h2 id="lh">{count(list.length)}</h2>{#if DEMO}<p>Zatím jde o ukázkové, vymyšlené nabídky.</p>{/if}</div>
		{#if list.length}<ul class="rows">{#each list as item (item.id)}<li><Job {item} /></li>{/each}</ul>
		{:else}<p>Tady zatím nikdo není. Můžeš být první.</p>{/if}
	</section>

	{#if topic.tips}
		<section aria-labelledby="th">
			<h2 id="th">Na čem se domluvit předem</h2>
			<ul class="tips">{#each topic.tips as t (t)}<li>{t}</li>{/each}</ul>
		</section>
	{/if}

	<section aria-labelledby="oh">
		<h2 id="oh">{isTrade ? 'Další obory' : 'Další kraje'}</h2>
		<ul class="others">
			{#each others.filter((o) => o.slug !== topic.slug) as o (o.slug)}
				<li><a href="/{base}/{o.slug}">{#if trades.includes(o.value)}<Tool trade={o.value} size={28} shadow={false} />{/if}{o.name}</a></li>
			{/each}
		</ul>
	</section>
</div>

<style>
	.wrap { padding-bottom: 72px; }
	.crumbs { display: flex; gap: 10px; padding: 12px 0; color: var(--muted); }
	.crumbs a { text-underline-offset: 4px; }
	.head { display: flex; justify-content: space-between; align-items: center; gap: 40px; padding-top: 20px; }
	h1 { font-size: clamp(2rem, 4.4vw, 3.4rem); line-height: 1.06; max-width: 18ch; }
	.lead { margin-top: 18px; font-size: 1.15rem; color: var(--muted); max-width: 56ch; }
	.cities { margin-top: 10px; max-width: 56ch; color: var(--muted); }
	.go { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 26px; }
	.tool { flex: none; margin-right: clamp(0px, 4vw, 56px); }
	.tool :global(svg) { width: clamp(200px, 24vw, 280px); height: auto; }
	section { padding-top: clamp(48px, 5vw, 72px); }
	section h2 { font-size: clamp(1.4rem, 2.2vw, 1.8rem); }
	.bar { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 24px; margin-bottom: 16px; }
	.bar p { color: var(--muted); }
	.rows { border: 1.5px solid var(--line); border-radius: var(--r-l); overflow: hidden; }
	.rows li + li { border-top: 1.5px solid var(--line); }
	.tips { display: grid; gap: 10px; margin-top: 16px; font-size: 1.1rem; }
	.tips li { position: relative; padding-left: 30px; }
	.tips li::before { content: ''; position: absolute; left: 2px; top: 0.4em; width: 13px; height: 6px; border: solid var(--accent); border-width: 0 0 3px 3px; transform: rotate(-45deg); }
	.others { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
	.others a { display: flex; align-items: center; gap: 9px; min-height: 48px; padding: 0 16px; border-radius: var(--r-b); background: var(--tint); font-weight: 600; text-decoration: none; transition: background-color 0.2s; }
	.others a:hover { background: var(--tint-2); }
	@media (max-width: 720px) { .head { flex-direction: column-reverse; align-items: flex-start; gap: 24px; } .tool :global(svg) { width: 128px; } }
</style>
