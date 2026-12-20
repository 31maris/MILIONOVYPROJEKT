<script lang="ts">
	import { store } from '../store.svelte';
	import Crew from './Crew.svelte';
	import Logo from './Logo.svelte';
	import Scene from './Scene.svelte';

	const list = $derived(store.all.filter((l) => l.crew));
	let at = $state(0);
	let hot = $state(-1);
	const item = $derived(list[at]);
	const left = (n: number) => (n === 1 ? 'chybí 1 role' : `chybí ${n} role`);
</script>

<section class="band" id="projekty" aria-labelledby="pjh">
	<div class="wrap">
		<h2 id="pjh">Projekty, kterým někdo chybí</h2>
		<p class="sub">Obrys na nákresu je práce, kterou zatím nemá kdo udělat. Třeba ty.</p>
		<div class="cols">
			<div class="tabs">
				{#each list as p, i (p.id)}
					<div class={['tab', { on: at === i }]}>
						<button type="button" aria-expanded={at === i} onclick={() => { at = i; hot = -1; }}>
							<Logo item={p} size={46} />
							<span><strong>{p.who}</strong>{p.place}, {left(p.crew!.filter((c) => !c.have).length)}</span>
						</button>
						<div class="more" inert={at !== i}><div>
							<Crew item={p} bind:hot />
							<a class="btn" href="/nabidka/{p.id}">Chci se přidat</a>
						</div></div>
					</div>
				{/each}
			</div>
			<div class="board">
				{#key item.id}<Scene {item} {hot} />{/key}
				<p><span>{item.form}</span><span>{item.pay}</span><span>{item.start}</span></p>
			</div>
		</div>
	</div>
</section>

<style>
	.cols { display: grid; grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr); gap: 16px; margin-top: 28px; align-items: stretch; }
	.tabs { display: grid; gap: 8px; align-content: start; }
	.tab { border-radius: var(--r-l); background: color-mix(in srgb, #fff 55%, transparent); transition: background-color 0.35s; }
	.tab:hover, .tab.on { background: #fff; }
	button { width: 100%; display: flex; align-items: center; gap: 14px; padding: 14px 18px; text-align: left; border-radius: var(--r-l); }
	strong { display: block; color: var(--ink); font-size: 1.1rem; font-weight: 700; letter-spacing: -0.01em; }
	button span { color: var(--muted); }
	.more { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 0.55s var(--ease), opacity 0.3s; }
	.on .more { grid-template-rows: 1fr; opacity: 1; }
	.more > div { min-height: 0; overflow: hidden; padding: 0 14px; }
	.more .btn { margin: 12px 0 14px; width: 100%; }
	.board { display: flex; flex-direction: column; justify-content: center; gap: 24px; min-height: 470px; padding: clamp(18px, 3vw, 40px); border-radius: var(--r-l); background: #fff; }
	.board p { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
	.board p span { padding: 7px 15px; border-radius: 99px; background: var(--tint); font-weight: 600; font-size: 0.92rem; }
	@media (max-width: 900px) {
		.cols { grid-template-columns: minmax(0, 1fr); }
		.board { order: -1; min-height: 0; }
	}
</style>
