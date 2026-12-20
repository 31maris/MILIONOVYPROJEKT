<script lang="ts">
	import Hero from '#lib/components/Hero.svelte';
	import Joint from '#lib/components/Joint.svelte';
	import Listings from '#lib/components/Listings.svelte';
	import type { Kind } from '#lib/data.ts';

	let step = $state(0);
	const steps: { kind: Kind; title: string; text: string }[] = [
		{ kind: 'firma', title: 'Řekni, co potřebuješ', text: 'Firma popíše místo, projekt popíše záměr, člověk popíše, co umí. Stačí obor, místo, termín a odměna.' },
		{ kind: 'projekt', title: 'Vyber si protějšek', text: 'Filtruj podle oboru, místa a typu práce. U každé nabídky vidíš odměnu a začátek dřív, než někomu napíšeš.' },
		{ kind: 'clovek', title: 'Domluvte se napřímo', text: 'Ozvi se přímo u nabídky. Na podmínkách a platbě se domlouváte spolu, Spojka si ze zakázky nic nebere.' }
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

<section class="wrap how" id="jak" aria-labelledby="jh">
	<h2 id="jh">Tři kroky a jste spojení</h2>
	<ol>
		{#each steps as s, i (s.title)}
			<li class={{ on: step === i }}>
				<button type="button" aria-expanded={step === i} onclick={() => (step = i)}>
					<Joint kind={s.kind} joined={step === i} size={72} />
					<span class="t">{i + 1}. {s.title}</span>
				</button>
				<div class="text" inert={step !== i}><p>{s.text}</p></div>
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
	section { padding-top: clamp(96px, 13vw, 208px); }
	.how { scroll-margin-top: -60px; }
	ol { list-style: none; padding: 0; display: flex; gap: 10px; margin-top: 56px; }
	li { flex: 1 1 0; min-width: 0; min-height: 400px; display: flex; flex-direction: column; border-radius: var(--r-l); background: var(--sky); overflow: hidden; transition: flex-grow 0.7s var(--ease), background-color 0.4s, color 0.3s; }
	li.on { flex-grow: 2; background: var(--blue); color: #fff; --joint-a: #fff; --joint-b: #7fa6ff; }
	li button { flex: 1; display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start; gap: 40px; padding: 30px 30px 0; text-align: left; }
	li button:focus-visible { outline-offset: -8px; border-radius: var(--r-l); }
	li.on button:focus-visible { outline-color: #fff; }
	.t { font-size: clamp(1.5rem, 2.3vw, 2.2rem); font-weight: 700; font-stretch: 84%; line-height: 1.08; letter-spacing: -0.02em; transition: font-stretch 0.7s var(--ease); }
	li.on .t { font-stretch: 112%; }
	.text { display: grid; grid-template-rows: 0fr; padding: 0 30px 30px; opacity: 0; transition: grid-template-rows 0.6s var(--ease), opacity 0.3s; }
	.text p { overflow: hidden; max-width: 42ch; min-height: 0; }
	li.on .text { grid-template-rows: 1fr; opacity: 1; }
	li.on .text p { padding-top: 14px; }

	.plans { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 24px clamp(24px, 4vw, 72px); margin-top: 56px; align-items: end; }
	.plans > div { display: grid; gap: 10px; align-content: start; }
	.plans h3 { font-size: 1.25rem; }
	.plans strong { font-size: 1.5rem; font-weight: 700; line-height: 1.2; }
	.plans div:first-child strong { font-size: clamp(5rem, 13vw, 12rem); font-stretch: 118%; letter-spacing: -0.06em; color: var(--blue); line-height: 0.82; padding-block: 14px 18px; white-space: nowrap; }
	.plans p { color: var(--muted); max-width: 34ch; min-height: 3em; }

	.faq { display: grid; grid-template-columns: 1fr 1.5fr; gap: 40px 64px; padding-bottom: clamp(72px, 9vw, 144px); }
	details { interpolate-size: allow-keywords; border-radius: var(--r-m); transition: background-color 0.35s; }
	details[open] { background: var(--sky); }
	summary { list-style: none; cursor: pointer; padding: 22px 26px; font-size: 1.3rem; font-weight: 650; line-height: 1.25; border-radius: var(--r-m); }
	summary::-webkit-details-marker { display: none; }
	summary:hover { color: var(--blue); }
	details p { padding: 0 26px 26px; max-width: 58ch; }
	details::details-content { height: 0; overflow: clip; transition: height 0.5s var(--ease), content-visibility 0.5s allow-discrete; }
	details[open]::details-content { height: auto; }

	@media (max-width: 860px) {
		ol { flex-direction: column; }
		li { min-height: 0; flex: none; }
		.plans, .faq { grid-template-columns: minmax(0, 1fr); }
		.plans { gap: 44px; }
		.plans p { min-height: 0; }
		summary, details p { padding-inline: 18px; }
	}
</style>
