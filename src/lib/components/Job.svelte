<script lang="ts">
	import { kinds, type Listing } from '../data';
	import { morph, store } from '../store.svelte';
	import Logo from './Logo.svelte';

	/* Řádek výpisu: kdo, co, kde a za kolik. V úzkém sloupci se poskládá pod sebe. */
	let { item }: { item: Listing } = $props();
	const saved = $derived(store.saved.includes(item.id));
</script>

<article class={{ boosted: item.boosted, frame: item.frame }} style:--c={item.color}>
	<div class="job">
		<span class="mark" style:view-transition-name={morph.id === item.id ? 'piece' : null}><Logo {item} size={60} /></span>
		<div class="what">
			<h3><a href="/nabidka/{item.id}">{item.title}</a>{#if item.rush}<em>Spěchá</em>{/if}</h3>
			<p>{kinds[item.kind].verb}: {item.who}{#if item.verified}<span class="ok"><svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7.5l3.4 3.4L12 3.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg>Ověřené IČO</span>{/if}</p>
		</div>
		<p class="where"><strong>{item.place}</strong>{item.form}</p>
		<p class="pay"><strong>{item.pay}</strong>{item.start}</p>
		<button type="button" aria-pressed={saved} aria-label="Uložit: {item.title}" onclick={() => store.toggle(item.id)}>
			<svg width="16" height="18" viewBox="0 0 20 22" aria-hidden="true"><path d="M3 2h14v18l-7-5-7 5z" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" /></svg>
			<span>{saved ? 'Uloženo' : 'Uložit'}</span>
		</button>
	</div>
</article>

<style>
	article { container-type: inline-size; position: relative; background: #fff; transition: background-color 0.2s; }
	article:hover { background: var(--wash); }
	.job { display: grid; grid-template-columns: auto minmax(0, 1fr) 168px 190px 112px; gap: 4px 22px; align-items: center; padding: 18px 20px; }
	.mark { display: block; }
	h3 { font-size: 1.2rem; font-weight: 650; letter-spacing: -0.012em; line-height: 1.25; overflow-wrap: break-word; }
	h3 a { text-decoration: none; }
	h3 a::after { content: ''; position: absolute; inset: 0; }
	article:hover h3 a { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; }
	h3 a:focus-visible { outline: 0; }
	article:has(h3 a:focus-visible) { outline: 3px solid var(--accent); outline-offset: -3px; }
	p { color: var(--muted); line-height: 1.4; }
	.what p { margin-top: 3px; }
	.ok { display: inline-flex; align-items: center; gap: 5px; margin-left: 14px; color: var(--good); font-weight: 550; white-space: nowrap; }
	strong { display: block; color: var(--ink); font-weight: 600; }
	.pay strong { font-size: 1.2rem; font-weight: 700; letter-spacing: -0.015em; }
	button { position: relative; z-index: 1; justify-self: end; display: flex; align-items: center; gap: 9px; min-height: 44px; padding: 0 12px; border-radius: var(--r-s); color: var(--accent); font-weight: 600; transition: background-color 0.2s; }
	button:hover { background: var(--tint); }
	.boosted { background: color-mix(in srgb, var(--tint) 55%, #fff); }
	.boosted:hover { background: var(--tint); }
	.frame { background: color-mix(in srgb, var(--c) 13%, #fff); box-shadow: inset 5px 0 0 var(--c); }
	.frame:hover { background: color-mix(in srgb, var(--c) 20%, #fff); }
	em { display: inline-block; margin-left: 10px; padding: 3px 9px; border-radius: 7px; background: #ffc62b; color: #2a2110; font-size: 0.85rem; font-style: normal; font-weight: 700; letter-spacing: 0; vertical-align: 2px; }
	@container (max-width: 860px) {
		.job { grid-template-columns: auto minmax(0, 1fr) auto; align-items: start; gap: 12px 16px; padding: 18px 16px; }
		.where { grid-column: 2; }
		.pay { grid-column: 3; text-align: right; }
		button { grid-column: 3; grid-row: 1; margin: -6px -8px 0 0; }
	}
	@container (max-width: 520px) {
		.mark :global(.logo) { --s: 50px !important; }
		.job { gap: 10px 14px; }
		.what { grid-column: 2 / -1; padding-right: 34px; }
		h3 { font-size: 1.12rem; }
		.ok { display: flex; margin: 2px 0 0; }
		button { position: absolute; right: 12px; top: 12px; margin: 0; width: 44px; justify-content: center; padding: 0; }
		button span { display: none; }
		.where, .pay { grid-column: 2 / -1; text-align: left; }
		.where strong, .pay strong { display: inline; }
		.where strong::after { content: ', '; }
		.pay strong { margin-right: 10px; }
		.pay { margin-top: -4px; }
	}
</style>
