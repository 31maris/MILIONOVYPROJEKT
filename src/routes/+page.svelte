<script lang="ts">
	import Calc from '#lib/components/Calc.svelte';
	import Climb from '#lib/components/Climb.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Listings from '#lib/components/Listings.svelte';
	import Places from '#lib/components/Places.svelte';
	import Projects from '#lib/components/Projects.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Tool from '#lib/components/Tool.svelte';
	import Week from '#lib/components/Week.svelte';

	import { NAME, SITE } from '#lib/site.ts';

	let step = $state(0);
	const steps: { title: string; text: string }[] = [
		{ title: 'Řekni, co potřebuješ', text: 'Firma popíše místo, projekt popíše záměr, člověk popíše, co umí. Stačí obor, místo, termín a odměna.' },
		{ title: 'Vyber si protějšek', text: 'Filtruj podle oboru, místa a typu práce. U každé nabídky vidíš odměnu a začátek dřív, než někomu napíšeš.' },
		{ title: 'Domluvte se napřímo', text: 'Ozvi se přímo u nabídky. Na podmínkách a platbě se domlouváte spolu, my si ze zakázky nic nebereme.' }
	];
</script>

<Seo
	title="Klapni: práce, brigády a řemeslníci v okolí"
	description="Najdi práci, brigádu nebo řemeslníka ve svém okolí. Stavby, sklady, zahrady, autoservisy i nehtové salony po celé ČR. Přidání nabídky je zdarma."
	data={{
		'@graph': [
			{ '@type': 'WebSite', '@id': `${SITE}/#web`, name: NAME, url: `${SITE}/`, inLanguage: 'cs', publisher: { '@id': `${SITE}/#org` } },
			{ '@type': 'Organization', '@id': `${SITE}/#org`, name: NAME, url: `${SITE}/`, logo: `${SITE}/icon-512.png` }
		]
	}}
/>

<Hero />
<Listings />
<Projects />
<Places />
<Week />
<Calc />

<section class="wrap how" id="jak" aria-labelledby="jh">
	<h2 id="jh">Tři kroky a klaplo to</h2>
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

<Climb />
<Faq />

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
	.chip, .say { padding: 8px 15px; border-radius: 99px; background: #fff; color: var(--ink); font-weight: 600; font-size: 1rem; white-space: nowrap; }
	.tile { display: grid; place-items: center; width: 68px; height: 68px; border-radius: 18px; background: #fff; }
	.pick { box-shadow: inset 0 0 0 3px var(--accent); }
	li.on .pick { box-shadow: 0 0 0 4px var(--ink); }
	li:nth-child(3) .demo { flex-direction: column; align-items: flex-start; }
	.say { border-radius: 18px 18px 18px 5px; }
	.me { align-self: flex-end; background: var(--ink); color: #fff; border-radius: 18px 18px 5px 18px; }

	@media (max-width: 860px) {
		ol { flex-direction: column; }
		li { height: auto; flex: none; gap: 18px; }
	}
</style>
