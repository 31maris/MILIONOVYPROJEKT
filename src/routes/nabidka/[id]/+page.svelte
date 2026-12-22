<script lang="ts">
	import { afterNavigate, goto } from '$app/navigation';
	import Booster from '#lib/components/Booster.svelte';
	import Crew from '#lib/components/Crew.svelte';
	import CzMap from '#lib/components/CzMap.svelte';
	import Job from '#lib/components/Job.svelte';
	import Logo from '#lib/components/Logo.svelte';
	import Morph from '#lib/components/Morph.svelte';
	import Scene from '#lib/components/Scene.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Tool from '#lib/components/Tool.svelte';
	import { kinds, week } from '#lib/data.ts';
	import { DEMO, NAME, slug } from '#lib/site.ts';
	import { store } from '#lib/store.svelte.ts';
	import { regionName, spot } from '#lib/towns.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const item = $derived(data.sample ?? store.find(params.id));
	const own = $derived(store.own.some((l) => l.id === params.id));
	const saved = $derived(store.saved.includes(params.id));
	const similar = $derived(
		item
			? store.all
					.filter((l) => l.id !== item.id)
					.map((l) => ({ l, s: (l.trade === item.trade ? 2 : 0) + (l.place === item.place ? 2 : 0) + (l.kind === item.kind ? 1 : 0) }))
					.sort((a, b) => b.s - a.s)
					.slice(0, 3)
					.map(({ l }) => l)
			: []
	);
	const where = $derived(item ? spot(item) : null);
	/** Z výpisu se vracíme krokem zpět, aby zůstala pozice i filtry. */
	let back = $state(false);
	afterNavigate((n) => (back = ['/', '/obor/[slug]', '/kraj/[slug]'].includes(n.from?.route.id ?? '')));
	let hot = $state(-1);
	const next = $derived(
		{
			firma: ['Napiš, co umíš a kdy můžeš začít.', 'Domluvte si zkušební den nebo prohlídku místa.', 'Podmínky si potvrďte písemně, než nastoupíš.'],
			projekt: ['Napiš, kterou roli chceš převzít.', 'Sejděte se na místě a projděte, co už je hotové.', 'Podíl a hodiny si sepište hned na začátku.'],
			clovek: ['Popiš práci, místo a termín. Fotka pomůže.', 'Domluvte si cenu a kdo koupí materiál.', 'Po dokončení práci společně projděte a pak plaťte.']
		}[item?.kind ?? 'firma']
	);
	let sentTo = $state('');
	const sent = $derived(sentTo === params.id);

	async function remove() {
		if (!confirm('Opravdu nabídku smazat? Nejde to vrátit.')) return;
		const id = params.id;
		await goto('/');
		store.remove(id);
	}
</script>

{#if item}
	<Seo title="{item.title}, {item.place} | {NAME}" description="{item.place}, {item.pay}. {item.text}" noindex={DEMO || own} />
{:else}
	<Seo title="Nabídka | {NAME}" description="Tahle nabídka už tu není." noindex />
{/if}

{#if item}
	<article class="wrap">
		<div class="row">
			<a class="btn soft" href="/#nabidky" onclick={(e) => { if (back && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); history.back(); } }}>Zpět na nabídky</a>
			<button class="btn soft" type="button" aria-pressed={saved} onclick={() => store.toggle(item.id)}>{saved ? 'Uloženo' : 'Uložit'}</button>
		</div>
		<div class="cols">
			<div class="text">
				<header style="--c:{item.color}">
					<div class="who"><span class="mark"><Logo {item} size={72} /></span><p>{kinds[item.kind].verb}<b>{item.who}</b></p></div>
					<h1>{item.title}</h1>
					<div class="tool"><Tool trade={item.trade} size={120} /></div>
				</header>
				<p class="lead">{item.text}</p>
				{#if item.points.length}<ul class="points">{#each item.points as p (p)}<li>{p}</li>{/each}</ul>{/if}
				{#if item.crew}
					<h2>Kdo už je v partě</h2>
					<div class="crew"><div class="scene"><Scene {item} {hot} /></div><Crew {item} bind:hot /></div>
				{/if}
				{#if item.days}
					<h2>Běžný týden</h2>
					<ul class="week">{#each item.days as v, i (i)}<li class={'v' + v}><b>{week[i]}</b><span>{['nemá čas', 'část dne', 'celý den'][v]}</span></li>{/each}</ul>
				{/if}
				<h2>Jak to může proběhnout</h2>
				<ol>{#each next as n (n)}<li>{n}</li>{/each}</ol>
			</div>
			<aside id="ozvat">
				<p class="pay">{item.pay}</p>
				<dl>
					<div><dt>Místo</dt><dd>{#if where}<a href="/kraj/{slug(where.region)}">{item.place}</a>{:else}{item.place}{/if}</dd></div>
					<div><dt>Začátek</dt><dd>{item.start}</dd></div>
					<div><dt>Typ práce</dt><dd>{item.form}</dd></div>
					<div><dt>Obor</dt><dd><a href="/obor/{slug(item.trade)}">{item.trade}</a></dd></div>
					{#if item.verified}<div><dt>IČO</dt><dd>Ověřené</dd></div>{/if}
				</dl>
				<div class="cta">
					{#if own}
						<Booster {item} />
						<button class="btn soft" type="button" onclick={remove}>Smazat nabídku</button>
					{:else}
						<Morph label={kinds[item.kind].contact} tone="blue" width={320} fill>
							{#if sent}
								<p class="ok" role="status">Formulář funguje, ale tohle je prototyp: zpráva se nikam neodeslala. Doručování přijde s účty.</p>
							{:else}
								<form onsubmit={(e) => { e.preventDefault(); sentTo = params.id; }}>
									<label class="field"><span>Jméno</span><input required name="name" autocomplete="name" /></label>
									<label class="field"><span>Telefon nebo e-mail</span><input required name="contact" /></label>
									<label class="field"><span>Zpráva</span><textarea required name="msg" placeholder="Představ se a napiš, kdy ti to vyhovuje"></textarea></label>
									<button class="btn light">Odeslat zprávu</button>
								</form>
							{/if}
						</Morph>
					{/if}
				</div>
				{#if DEMO && !own}<p class="demo">Ukázková nabídka. Kdo ji přidal, je vymyšlený.</p>{/if}
				{#if where}<div class="map"><CzMap region={where.region} at={where.at} /><p>{item.place}{where.region === item.place ? '' : `, ${regionName(where.region)}`}</p></div>{/if}
			</aside>
		</div>

		<section aria-labelledby="sh">
			<h2 id="sh">Podobné nabídky</h2>
			<ul class="rows">{#each similar as s (s.id)}<li><Job item={s} /></li>{/each}</ul>
		</section>
		{#if !own}<div class="quick"><p><strong>{item.pay}</strong>{item.place}</p><a class="btn" href="#ozvat">{kinds[item.kind].contact}</a></div>{/if}
	</article>
{:else if store.ready}
	<div class="wrap none">
		<h1>Tahle nabídka už tu není</h1>
		<a class="btn" href="/#nabidky">Zpět na nabídky</a>
	</div>
{/if}

<style>
	.row { display: flex; justify-content: space-between; padding: 8px 0 16px; }
	.row .btn { min-height: 44px; }
	.cols { display: grid; grid-template-columns: minmax(0, 1fr) 356px; gap: 32px clamp(32px, 5vw, 72px); align-items: start; }
	header { position: relative; padding: clamp(20px, 3vw, 34px); border-radius: var(--r-l); background: color-mix(in srgb, var(--c) 15%, #fff); --ts: color-mix(in srgb, var(--c) 34%, #fff); }
	.mark { view-transition-name: piece; }
	.tool { position: absolute; right: clamp(16px, 3vw, 34px); top: clamp(16px, 2.4vw, 26px); }
	.who { display: flex; align-items: center; gap: 16px; color: var(--ink); line-height: 1.35; padding-right: 130px; }
	.who b { display: block; color: var(--ink); font-size: 1.2rem; font-weight: 650; }
	h1 { margin-top: 26px; font-size: clamp(1.8rem, 3.2vw, 2.6rem); line-height: 1.1; overflow-wrap: break-word; }
	.lead { margin-top: 26px; font-size: 1.15rem; line-height: 1.6; max-width: 64ch; white-space: pre-line; overflow-wrap: break-word; }
	.text .points { margin-top: 22px; display: grid; gap: 9px; }
	.points li { position: relative; padding-left: 28px; }
	.points li::before { content: ''; position: absolute; left: 2px; top: 0.35em; width: 12px; height: 6px; border: solid var(--accent); border-width: 0 0 3px 3px; transform: rotate(-45deg); }
	.text h2 { margin-top: 48px; font-size: 1.4rem; }
	.crew { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 20px; margin-top: 16px; align-items: center; }
	.scene { padding: 18px; border: 1.5px solid var(--line); border-radius: var(--r-l); }
	.week { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; margin-top: 16px; }
	.week li { display: grid; gap: 2px; padding: 12px 4px; border-radius: var(--r-s); text-align: center; font-size: 0.84rem; line-height: 1.25; background: var(--tint); }
	.week b { font-size: 1rem; }
	.week .v2 { background: var(--accent); color: #fff; }
	.week .v0 { background: none; box-shadow: inset 0 0 0 1.5px var(--line); color: var(--muted); }
	ol { margin-top: 14px; padding: 0; list-style: none; counter-reset: n; display: grid; gap: 12px; }
	ol li { counter-increment: n; display: flex; align-items: center; gap: 14px; }
	ol li::before { content: counter(n); display: grid; place-items: center; flex: none; width: 34px; height: 34px; border-radius: 11px; background: var(--tint); color: var(--accent); font-weight: 700; }
	.map { margin-top: 22px; padding: 18px 6px 0; border-top: 1.5px solid var(--line); }
	.map p { margin-top: 6px; font-weight: 600; text-align: center; }
	aside { position: sticky; top: 20px; z-index: 3; padding: 24px 18px 18px; border: 1.5px solid var(--line); border-radius: var(--r-l); background: #fff; }
	.pay { padding: 0 6px; font-size: 1.6rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1.2; color: var(--accent); }
	dl { margin: 16px 6px 22px; display: grid; gap: 10px; }
	dl div { display: flex; justify-content: space-between; gap: 20px; }
	dt { color: var(--muted); }
	dd a { text-underline-offset: 4px; }
	.demo { margin: 14px 6px 0; color: var(--muted); font-size: 1rem; line-height: 1.4; }
	.quick { display: none; }
	dd { margin: 0; font-weight: 600; text-align: right; }
	.cta :global(.btn) { width: 100%; }
	form { display: grid; gap: 14px; padding: 2px 4px 4px; }
	form .field :is(input, textarea) { background: #fff; color: var(--ink); }
	.ok { padding: 4px 8px 10px; }
	section { padding: 72px 0 40px; }
	.rows { margin-top: 22px; border: 1.5px solid var(--line); border-radius: var(--r-l); overflow: hidden; }
	.rows li + li { border-top: 1.5px solid var(--line); }
	.none { padding-block: 12vh; display: grid; gap: 24px; justify-items: start; }
	@media (max-width: 560px) { .tool :global(svg) { width: 76px; height: 76px; } .who { padding-right: 84px; } }
	@media (max-width: 860px) {
		.cols { grid-template-columns: minmax(0, 1fr); }
		.crew { grid-template-columns: minmax(0, 1fr); }
		aside { position: relative; top: 0; }
		/* Na mobilu je kontakt až pod textem, proto ho drží lišta dole. */
		.quick { position: sticky; bottom: 0; z-index: 5; display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-inline: calc(-1 * var(--gut)); padding: 10px var(--gut); background: #fff; border-top: 1.5px solid var(--line); }
		.quick p { min-width: 0; line-height: 1.3; color: var(--muted); }
		.quick strong { display: block; color: var(--ink); }
	}
</style>
