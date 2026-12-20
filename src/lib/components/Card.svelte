<script lang="ts">
	import { kinds, type Listing } from '../data';
	import { morph, store } from '../store.svelte';
	import Joint from './Joint.svelte';

	let { item, big = false }: { item: Listing; big?: boolean } = $props();
	const saved = $derived(store.saved.includes(item.id));
</script>

<article class={["joins", big && "big on-blue"]} style:view-transition-name={morph.id === item.id ? 'piece' : null}>
	<div class="head">
		<Joint kind={item.kind} size={big ? 92 : 60} />
		<button class="save" type="button" aria-pressed={saved} aria-label="Uložit: {item.title}" onclick={() => store.toggle(item.id)}>
			<svg width="20" height="22" viewBox="0 0 20 22" aria-hidden="true"><path d="M3 2h14v18l-7-5-7 5z" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" /></svg>
		</button>
	</div>
	<div class="body">
		<p class="who">{kinds[item.kind].verb}{big ? ' (topováno)' : ''}</p>
		<h3><a href="/nabidka/{item.id}">{item.title}</a></h3>
	</div>
	<div class="foot">
		<strong>{item.pay}</strong>
		<span>{item.place}, {item.form.toLowerCase().replace('ičo', 'IČO')}</span>
	</div>
</article>

<style>
	article {
		position: relative; height: 100%; min-height: 350px; padding: 26px; border-radius: var(--r-l); background: #f3f6ff;
		display: flex; flex-direction: column; gap: 26px; transition: background-color 0.3s, border-radius 0.5s var(--ease);
	}
	article:hover { background: var(--sky); border-radius: 20px; }
	.head { display: flex; justify-content: space-between; align-items: flex-start; }
	.save { position: relative; z-index: 2; width: 48px; height: 48px; margin: -8px -10px 0 0; display: grid; place-items: center; color: var(--blue); border-radius: 50%; transition: background-color 0.2s, transform 0.2s; }
	.save:hover { background: rgb(0 71 255 / 0.12); }
	.save:active { transform: scale(0.85); }
	.body { margin-top: auto; display: grid; gap: 8px; }
	.who { color: var(--muted); font-weight: 500; }
	h3 { font-size: 1.5rem; font-stretch: 108%; letter-spacing: -0.02em; line-height: 1.14; overflow-wrap: break-word; }
	h3 a { text-decoration: none; }
	h3 a::after { content: ''; position: absolute; inset: 0; border-radius: inherit; z-index: 1; }
	h3 a:focus-visible { outline: 0; }
	article:has(h3 a:focus-visible) { outline: 3px solid var(--blue); outline-offset: 3px; }
	.foot { display: grid; gap: 2px; }
	.foot strong { font-size: 1.1rem; font-weight: 700; }
	.foot span { color: var(--muted); }
	.big { background: var(--blue); color: #fff; --joint-a: #fff; --joint-b: #7fa6ff; }
	.big:hover { background: var(--blue-deep); }
	.big :is(.who, .foot span) { color: #dfe8ff; }
	.big .save { color: #fff; }
	.big .save:hover { background: rgb(255 255 255 / 0.18); }
	.big h3 { font-size: clamp(1.8rem, 3vw, 2.9rem); line-height: 1.04; max-width: 14em; }
</style>
