<script lang="ts">
	import { kinds, type Listing } from '../data';
	import { morph, store } from '../store.svelte';
	import Cover from './Cover.svelte';
	import Logo from './Logo.svelte';

	let { item }: { item: Listing } = $props();
	const saved = $derived(store.saved.includes(item.id));
</script>

<article class="lifts">
	<div class="pic" style:view-transition-name={morph.id === item.id ? 'piece' : null}>
		<Cover trade={item.trade} color={item.color} />
		<span class="tag">{kinds[item.kind].one}</span>
		{#if item.boosted}<span class="tag top">Topováno</span>{/if}
	</div>
	<button class="save" type="button" aria-pressed={saved} aria-label="Uložit: {item.title}" onclick={() => store.toggle(item.id)}>
		<svg width="16" height="18" viewBox="0 0 20 22" aria-hidden="true"><path d="M3 2h14v18l-7-5-7 5z" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" /></svg>
	</button>
	<div class="body">
		<div class="by"><Logo {item} size={46} /><p class="who">{item.who}</p></div>
		<h3><a href="/nabidka/{item.id}">{item.title}</a></h3>
		<p class="pay">{item.pay}</p>
		<p class="meta">{item.place}, {item.form.toLowerCase().replace('ičo', 'IČO')}</p>
		<p class="when"><span>{item.start}</span>{#if item.verified}<span>Ověřené IČO</span>{/if}</p>
	</div>
</article>

<style>
	article { position: relative; height: 100%; display: flex; flex-direction: column; border-radius: var(--r-l); background: #fff; border: 1.5px solid var(--line); transition: border-color 0.25s; }
	article:hover { border-color: var(--accent); }
	.pic { position: relative; height: 140px; margin: 6px 6px 0; border-radius: var(--r-m); overflow: hidden; }
	.tag { position: absolute; left: 10px; top: 10px; padding: 3px 11px; border-radius: 99px; background: #fff; color: var(--ink); font-size: 0.82rem; font-weight: 600; }
	.top { left: auto; top: auto; right: 10px; bottom: 10px; background: var(--ink); color: #fff; }
	.save { position: absolute; z-index: 2; right: 10px; top: 10px; width: 44px; height: 44px; display: grid; place-items: center; color: var(--accent); }
	.save::before { content: ''; position: absolute; inset: 4px; border-radius: 50%; background: #fff; z-index: -1; transition: transform 0.3s var(--spring); }
	.save:hover::before { transform: scale(1.14); }
	.body { flex: 1; display: flex; flex-direction: column; padding: 14px 18px 18px; }
	.by { display: flex; align-items: flex-end; gap: 10px; margin: -30px 0 8px -4px; position: relative; }
	.by :global(.logo) { box-shadow: 0 0 0 4px #fff; }
	.who { line-height: 1.2; }
	.who, .meta { color: var(--muted); font-size: 0.92rem; }
	h3 { margin: 3px 0 14px; font-size: 1.08rem; font-stretch: 102%; font-weight: 650; letter-spacing: -0.01em; line-height: 1.28; overflow-wrap: break-word; text-wrap: pretty; }
	h3 a { text-decoration: none; }
	h3 a::after { content: ''; position: absolute; inset: 0; z-index: 1; }
	h3 a:focus-visible { outline: 0; }
	article:has(h3 a:focus-visible) { outline: 3px solid var(--accent); outline-offset: 3px; }
	.pay { margin-top: auto; font-weight: 700; }
	.when { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 13px; }
	.when span { padding: 3px 10px; border-radius: 99px; background: var(--tint); font-size: 0.84rem; font-weight: 550; }
</style>
