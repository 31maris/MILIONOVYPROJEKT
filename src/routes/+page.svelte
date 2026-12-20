<script lang="ts">
	import Calc from '#lib/components/Calc.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Listings from '#lib/components/Listings.svelte';
	import Places from '#lib/components/Places.svelte';
	import Projects from '#lib/components/Projects.svelte';
	import Tool from '#lib/components/Tool.svelte';
	import Week from '#lib/components/Week.svelte';

	let step = $state(0);
	const steps: { title: string; text: string }[] = [
		{ title: 'Řekni, co potřebuješ', text: 'Firma popíše místo, projekt popíše záměr, člověk popíše, co umí. Stačí obor, místo, termín a odměna.' },
		{ title: 'Vyber si protějšek', text: 'Filtruj podle oboru, místa a typu práce. U každé nabídky vidíš odměnu a začátek dřív, než někomu napíšeš.' },
		{ title: 'Domluvte se napřímo', text: 'Ozvi se přímo u nabídky. Na podmínkách a platbě se domlouváte spolu, Spojka si ze zakázky nic nebere.' }
	];
	const faq = [
		['Kolik stojí přidání nabídky?', 'Základní nabídka má být zdarma pro firmy, projekty i lidi. Platit se bude jen za větší viditelnost, tedy za topování a členství.'],
		['Čím se liší firma a projekt?', 'Firma nabízí zaměstnání, brigádu nebo placenou zakázku. Projekt dává dohromady lidi kolem společné věci a odměnou může být i podíl.'],
		['Můžu se nabídnout sám?', 'Ano. Vyber „Nabízím svoji práci“ a popiš, co umíš a kdy máš volno. Firmy a projekty se pak ozvou tobě.'],
		['Co znamená ověřené IČO?', 'Že IČO patří tomu, kdo nabídku přidal. O kvalitě práce to samo o sobě nic neříká.']
	];
</script>

<svelte:head>
	<title>Spojka: práce hledá ruce, ruce hledají práci</title>
	<meta name="description" content="Firmy, projekty a lidé na jednom místě. Řemesla, stavby, sklady, zahrady, brigády i výpomoc po celé ČR." />
</svelte:head>

<Hero />
<Listings />
<Projects />
<Places />
<Week />
<Calc />

<section class="wrap how" id="jak" aria-labelledby="jh">
	<h2 id="jh">Tři kroky a jste spojení</h2>
	<ol>
		{#each steps as s, i (s.title)}
			<li class={{ on: step === i }}>
				<button type="button" aria-expanded={step === i} onclick={() => (step = i)}><span class="t">{i + 1}. {s.title}</span></button>
				<div class="text" inert={step !== i}><p>{s.text}</p></div>
				<div class="demo" aria-hidden="true">
					{#if i === 0}
						<span class="chip">Zedník</span><span class="chip">Brno</span><span class="chip">280 Kč/h</span><span class="chip">od ledna</span>
					{:else if i === 1}
						{#each ['Dřevo', 'Stavba', 'Elektro'] as t (t)}<span class={['tile', t === 'Stavba' && 'pick']}><Tool trade={t} size={44} shadow={false} /></span>{/each}
					{:else}
						<span class="say">Můžeš v pondělí v osm?</span><span class="say me">Jasně, beru nářadí.</span>
					{/if}
				</div>
			</li>
		{/each}
	</ol>
</section>

<section class="wrap price" aria-labelledby="ph">
	<h2 id="ph">Základ je zdarma</h2>
	<div class="plans">
		<div><h3>Start</h3><strong>0 Kč</strong><p>Přidání nabídky, hledání, ukládání a odpovědi bez omezení.</p></div>
		<div><h3>Pro</h3><strong>Připravujeme</strong><p>Měsíční členství s topováním všech aktivních nabídek.</p></div>
		<div><h3>VIP</h3><strong>Připravujeme</strong><p>Přednostní místo ve výpisu a výrazná velká karta.</p></div>
	</div>
</section>

<section class="wrap faq" aria-labelledby="fh">
	<h2 id="fh">Dobré vědět předem</h2>
	<div>
		{#each faq as [q, a] (q)}
			<details name="faq"><summary>{q}</summary><p>{a}</p></details>
		{/each}
	</div>
</section>

<style>
	section { padding-top: clamp(72px, 8vw, 120px); }
	ol { list-style: none; padding: 0; display: flex; gap: 12px; margin-top: 28px; }
	li { flex: 1 1 0; min-width: 0; height: 290px; display: flex; flex-direction: column; border-radius: var(--r-l); background: var(--tint); overflow: hidden; transition: flex-grow 0.65s var(--ease), background-color 0.4s, color 0.3s; }
	li.on { flex-grow: 1.7; background: var(--accent); color: #fff; }
	li button { padding: 22px 24px 0; text-align: left; }
	li:not(.on) button { flex: 1; display: flex; align-items: flex-start; }
	li button:focus-visible { outline-offset: -6px; border-radius: var(--r-l); }
	li.on button:focus-visible { outline-color: #fff; }
	.t { font-size: 1.25rem; font-weight: 700; line-height: 1.2; letter-spacing: -0.015em; }
	.text { display: grid; grid-template-rows: 0fr; padding: 0 24px; opacity: 0; transition: grid-template-rows 0.55s var(--ease), opacity 0.3s; }
	.text p { overflow: hidden; min-height: 0; max-width: 46ch; }
	li.on .text { grid-template-rows: 1fr; opacity: 1; }
	li.on .text p { padding-top: 8px; }
	.demo { margin-top: auto; padding: 0 24px 24px; display: flex; flex-wrap: wrap; gap: 8px; pointer-events: none; }
	.chip, .say { padding: 8px 15px; border-radius: 99px; background: #fff; color: var(--ink); font-weight: 600; font-size: 0.92rem; white-space: nowrap; }
	.tile { display: grid; place-items: center; width: 68px; height: 68px; border-radius: 18px; background: #fff; --t1: var(--accent); --t2: var(--ink); --t3: var(--soft); }
	.pick { box-shadow: inset 0 0 0 3px var(--accent); }
	li.on .pick { box-shadow: 0 0 0 4px var(--ink); }
	li:nth-child(3) .demo { flex-direction: column; align-items: flex-start; }
	.say { border-radius: 18px 18px 18px 5px; }
	.me { align-self: flex-end; background: var(--ink); color: #fff; border-radius: 18px 18px 5px 18px; }

	.plans { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 28px; }
	.plans > div { display: grid; gap: 6px; align-content: start; padding: 24px; border-radius: var(--r-l); border: 1.5px solid var(--line); }
	.plans > div:first-child { border-color: var(--accent); }
	.plans h3 { font-size: 1.05rem; }
	.plans strong { font-size: 1.6rem; font-weight: 700; line-height: 1.25; letter-spacing: -0.02em; }
	.plans div:first-child strong { color: var(--accent); }
	.plans p { color: var(--muted); max-width: 36ch; }

	.faq { display: grid; grid-template-columns: 1fr 1.9fr; gap: 24px 48px; padding-bottom: clamp(48px, 6vw, 88px); }
	details { interpolate-size: allow-keywords; border-radius: var(--r-m); border: 1.5px solid var(--line); margin-bottom: 8px; transition: background-color 0.35s; }
	details[open] { background: var(--tint); }
	summary { list-style: none; cursor: pointer; padding: 16px 20px; font-size: 1.08rem; font-weight: 650; border-radius: var(--r-m); }
	summary::-webkit-details-marker { display: none; }
	summary:hover { color: var(--accent); }
	details p { padding: 0 20px 20px; max-width: 62ch; }
	details::details-content { height: 0; overflow: clip; transition: height 0.45s var(--ease), content-visibility 0.45s allow-discrete; }
	details[open]::details-content { height: auto; }

	@media (max-width: 860px) {
		ol { flex-direction: column; }
		li { height: auto; flex: none; gap: 18px; }
		.plans, .faq { grid-template-columns: minmax(0, 1fr); }
	}
</style>
