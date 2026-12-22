<script lang="ts">
	import { cubicOut } from 'svelte/easing';
	import { Tween } from 'svelte/motion';
	import { bolts, DAILY, extras, MAX, packs } from '#lib/bolts.ts';
	import Bolt from '#lib/components/Bolt.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { store } from '#lib/store.svelte.ts';

	const shown = Tween.of(() => store.balance, { duration: 700, easing: cubicOut });
	let added = $state(0);
	/* Hromádka v balíčku: pevná místa, ať vypadá pokaždé stejně. */
	const pile = (n: number) => Array.from({ length: n }, (_, i) => ({ x: 10 + ((i * 37) % 81), y: 62 - Math.floor(i / 4) * 17 + ((i * 11) % 9), r: (i * 47) % 360 }));

	function buy(p: (typeof packs)[number]) {
		added = p.n + p.extra;
		store.earn(added, `${p.name} na zkoušku`);
	}
</script>

<Seo title="Šroubky | Klapni" description="Kredity, za které nabídku posuneš nahoru a zvýrazníš na mapě." noindex />

<div class="wrap">
	<div class="top">
		<div>
			<h1>Tvoje šroubky</h1>
			<p class="sum">{Math.round(shown.current).toLocaleString('cs-CZ')}</p>
			<p>Utahuješ jimi svoje nabídky, aby držely nahoře.</p>
			<button class="btn light" type="button" disabled={!store.canClaim} onclick={() => store.claim()}>{store.canClaim ? `Utáhnout dnešní dávku +${DAILY}` : 'Dneska máš utaženo, zítra znovu'}</button>
		</div>
		<div class="big"><Bolt size={250} turn={store.balance * 12} /></div>
	</div>

	<section aria-labelledby="bh">
		<h2 id="bh">Dokoupit</h2>
		<p class="sub">Ceny jsou zatím návrh. V prototypu se nic neplatí a šroubky se přičtou na zkoušku.</p>
		<ul class="packs">
			{#each packs as p, i (p.name)}
				<li>
					<div class="pile" aria-hidden="true">{#each pile([3, 8, 16][i]) as b, j (j)}<span style="left:{b.x}%;top:{b.y}%"><Bolt size={42} turn={b.r} /></span>{/each}</div>
					<h3>{p.name}</h3>
					<p class="n">{bolts(p.n + p.extra)}</p>
					<p>{p.extra ? `Z toho ${p.extra} navíc.` : 'Na týden lehčího topování.'}</p>
					<button class="btn" type="button" aria-label="{p.name}, {p.price} Kč, přidat na zkoušku" onclick={() => buy(p)}>{p.price} Kč</button>
				</li>
			{/each}
		</ul>
		<p class="done" role="status">{added ? `Přidáno ${bolts(added)}. Nic se nezaplatilo.` : ''}</p>
	</section>

	<div class="two">
		<section aria-labelledby="uh">
			<h2 id="uh">Za co je utratíš</h2>
			<dl>
				<div><dt><strong>Topování</strong>Kdo dá víc, je výš</dt><dd>1 až {MAX} denně</dd></div>
				{#each Object.values(extras) as e (e.name)}<div><dt><strong>{e.name}</strong>{e.hint}</dt><dd>{e.cost}</dd></div>{/each}
			</dl>
			<p class="sub">Všechno zapneš v detailu svojí nabídky. Členství Pro a VIP s měsíční dávkou šroubků připravujeme.</p>
		</section>
		<section aria-labelledby="lh">
			<h2 id="lh">Pohyby</h2>
			<ul class="log">
				{#each store.log as l, i (store.log.length - i)}<li><span>{l.what}</span><b class={{ plus: l.n > 0 }}>{l.n > 0 ? '+' : '−'}{Math.abs(l.n)}</b></li>{/each}
			</ul>
		</section>
	</div>
</div>

<style>
	.top { position: relative; display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: clamp(24px, 4vw, 52px); border-radius: var(--r-l); color: #fff; background: radial-gradient(circle, var(--wall-dot) 2px, transparent 2.5px) 0 0 / 26px 26px var(--accent); overflow: hidden; }
	.top > div:first-child { position: relative; z-index: 1; }
	.top :focus-visible { outline-color: #fff; }
	h1 { font-size: 1.35rem; }
	.sum { font-size: clamp(4.5rem, 12vw, 9rem); font-weight: 780; font-stretch: 112%; letter-spacing: -0.05em; line-height: 1; margin: 4px 0 10px; }
	.top .btn { margin-top: 22px; white-space: normal; }
	.top .btn:disabled { background: var(--well-2); color: #fff; cursor: default; }
	.big { margin: -30px 20px -30px 0; filter: drop-shadow(0 14px 0 var(--wall-shadow)); }
	section { padding-top: clamp(52px, 6vw, 80px); }
	.packs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 24px; }
	.packs li { display: grid; gap: 4px; padding: 20px 22px 22px; border: 1.5px solid var(--line); border-radius: var(--r-l); transition: border-color 0.25s; }
	.packs li:hover { border-color: var(--accent); }
	.pile { position: relative; height: 130px; margin-bottom: 14px; }
	.pile span { position: absolute; margin-left: -21px; transition: transform 0.5s var(--spring); }
	.packs li:hover .pile span:nth-child(odd) { transform: translateY(-9px) rotate(40deg); }
	.packs li:hover .pile span:nth-child(even) { transform: translateY(-4px) rotate(-30deg); }
	h3 { font-size: 1.1rem; }
	.n { font-size: 1.65rem; font-weight: 720; letter-spacing: -0.025em; line-height: 1.2; }
	.packs p:not(.n), dt { color: var(--muted); }
	.packs .btn { margin-top: 14px; }
	.done { min-height: 1.6em; margin-top: 14px; font-weight: 600; color: var(--good); }
	.two { display: grid; grid-template-columns: 1fr 1fr; gap: 0 clamp(32px, 6vw, 88px); padding-bottom: 72px; }
	.two section { padding-top: 40px; }
	dl { margin-top: 14px; }
	dl div, .log li { display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 13px 0; border-bottom: 1.5px solid var(--line); line-height: 1.4; }
	dt strong { display: block; color: var(--ink); font-weight: 650; }
	dd { margin: 0; font-weight: 700; white-space: nowrap; }
	.log { margin-top: 14px; max-height: 340px; overflow-y: auto; scrollbar-width: thin; }
	.plus { color: var(--good); }
	@media (max-width: 860px) { .packs, .two { grid-template-columns: minmax(0, 1fr); } .big { position: absolute; right: -110px; margin: 0; opacity: 0.4; } }
</style>
