<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { bolts } from '#lib/bolts.ts';
	import Job from '#lib/components/Job.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Tool from '#lib/components/Tool.svelte';
	import { colors, forms, kinds, onColor, trades, type Kind, type Listing } from '#lib/data.ts';
	import { store } from '#lib/store.svelte.ts';
	import { regionName, regions, towns } from '#lib/towns.ts';

	let d = $state({ kind: 'firma' as Kind, title: '', who: '', trade: 'Stavba', place: 'Praha', form: forms[0], pay: '', start: '', text: '', color: colors[0], boosted: false, at: undefined as [number, number] | undefined, region: undefined as string | undefined });
	/** Topování rovnou při přidání. Jinou sílu a délku jde nastavit potom v detailu. */
	const TOP = { days: 7, power: 10 };
	const broke = $derived(store.balance < TOP.days * TOP.power);
	$effect(() => {
		if (store.ready && broke) d.boosted = false;
	});
	/** Obec vybraná na mapě, která není v seznamu měst. */
	let extra = $state('');
	const ph = $derived(
		{
			firma: { title: 'Zedník na rekonstrukce', who: 'Název firmy', pay: '250 Kč/h', text: 'Co se bude dělat, s kým a kde' },
			projekt: { title: 'Stavíme dílnu, chybí truhlář', who: 'Název projektu', pay: 'Podíl nebo částka', text: 'Co stavíte, co už máte a kdo vám chybí' },
			clovek: { title: 'Truhlář na zakázky', who: 'Jméno a první písmeno příjmení', pay: 'od 400 Kč/h', text: 'Co umíš, jaké máš nářadí a kam dojedeš' }
		}[d.kind]
	);
	const preview = $derived<Listing>({
		...d, id: 'nahled', points: [],
		title: d.title || ph.title, who: d.who || ph.who, pay: d.pay || 'Dohodou', start: d.start || 'Dohodou'
	});

	onMount(() => {
		const q = new URLSearchParams(location.search);
		const k = q.get('druh');
		if (k && k in kinds) pickKind(k as Kind);
		if (trades.includes(q.get('obor') ?? '')) d.trade = q.get('obor')!;
		d.pay = q.get('odmena')?.slice(0, 30) ?? '';
		if (d.pay) d.form = forms[2];
		d.boosted = q.has('top');
		const town = q.get('misto')?.slice(0, 60) ?? '';
		const region = q.get('kraj') ?? '';
		const at = (q.get('bod') ?? '').split(',').map(Number);
		if (town in towns) d.place = town;
		else if (town && regions.includes(region) && at.length === 2 && at.every(Number.isFinite)) {
			extra = d.place = town;
			d.at = [at[0], at[1]];
			d.region = region;
		} else if (regions.includes(region)) d.place = Object.keys(towns).find((t) => towns[t][2] === region)!;
	});

	function pickKind(k: Kind) {
		d.kind = k;
		d.form = k === 'projekt' ? forms[3] : k === 'clovek' ? forms[2] : forms[0];
	}
	function submit(e: SubmitEvent) {
		e.preventDefault();
		const id = `moje-${Date.now().toString(36)}`;
		store.add({ ...$state.snapshot(d), boosted: false, id, pay: d.pay || 'Dohodou', start: d.start || 'Dohodou', points: [] });
		if (d.boosted) store.boost(id, TOP.days, TOP.power);
		goto(`/nabidka/${id}`);
	}
</script>

<Seo title="Přidat nabídku práce zdarma | Klapni" description="Hledáš lidi do firmy, parťáky do projektu, nebo nabízíš svoje řemeslo? Přidej nabídku zdarma, zabere to pár minut." />

<div class="wrap">
	<div class="sheet on-blue">
		<h1>Co přidáváš?</h1>
		<div class="kinds" role="group" aria-label="Druh nabídky">
			{#each Object.entries(kinds) as [k, v] (k)}
				<button type="button" aria-pressed={d.kind === k} onclick={() => pickKind(k as Kind)}>
					<strong>{v.long}</strong>
					<span>{v.hint}</span>
				</button>
			{/each}
		</div>
	</div>

	<div class="cols">
		<form onsubmit={submit}>
			<label class="field full"><span>Nadpis</span><input required maxlength="70" placeholder={ph.title} bind:value={d.title} /></label>
			<label class="field full"><span>{d.kind === 'clovek' ? 'Jméno' : d.kind === 'firma' ? 'Firma' : 'Projekt'}</span><input required maxlength="50" placeholder={ph.who} bind:value={d.who} /></label>
			<fieldset class="full">
				<legend>Obor</legend>
				<div class="tools">
					{#each trades as t (t)}
						<label class="lifts"><input type="radio" name="trade" value={t} bind:group={d.trade} /><Tool trade={t} size={40} shadow={false} /><span>{t}</span></label>
					{/each}
				</div>
			</fieldset>
			<fieldset class="full">
				<legend>{d.kind === 'clovek' ? 'Tvoje barva' : d.kind === 'firma' ? 'Barva firmy' : 'Barva projektu'}</legend>
				<div class="swatches">
					{#each colors as c, i (c)}
						<label style="--c:{c};--on:{onColor(c)}"><input type="radio" name="color" value={c} bind:group={d.color} aria-label="Barva {i + 1}" /></label>
					{/each}
				</div>
			</fieldset>
			<label class="field"><span>Místo</span><select bind:value={d.place}>
				{#if extra}<option>{extra}</option>{/if}
				<option>Celá ČR</option>
				{#each regions as r (r)}<optgroup label={regionName(r)}>{#each Object.keys(towns).filter((t) => towns[t][2] === r) as t (t)}<option>{t}</option>{/each}</optgroup>{/each}
			</select></label>
			<label class="field"><span>Typ práce</span><select bind:value={d.form}>{#each forms as t (t)}<option>{t}</option>{/each}</select></label>
			<label class="field"><span>Odměna (nepovinné)</span><input maxlength="30" placeholder={ph.pay} bind:value={d.pay} /></label>
			<label class="field"><span>Začátek (nepovinné)</span><input maxlength="40" placeholder="Ihned, od března, o víkendech" bind:value={d.start} /></label>
			<label class="field full"><span>Popis</span><textarea required maxlength="1200" placeholder={ph.text} bind:value={d.text}></textarea></label>
			<fieldset class="full">
				<legend>Viditelnost</legend>
				<div class="boost">
					<label><input type="radio" name="top" value={false} bind:group={d.boosted} /><strong>Základní</strong><span>Zdarma. Nabídka je ve výpisu a na mapě.</span></label>
					<label><input type="radio" name="top" value={true} disabled={broke} bind:group={d.boosted} /><strong>Topovaná za {bolts(TOP.days * TOP.power)}</strong><span>{broke ? `Máš jen ${bolts(store.balance)}. Doplníš je v peněžence.` : 'Týden nahoře ve výpisu a zvýrazněná na mapě.'}</span></label>
				</div>
			</fieldset>
			<div class="full end">
				<button class="btn">Zveřejnit nabídku</button>
				<p>V prototypu se nabídka uloží jen do tohoto prohlížeče.</p>
			</div>
		</form>
		<aside>
			<p>Takhle ji uvidí ostatní</p>
			<div class="look" inert><Job item={preview} /></div>
		</aside>
	</div>
</div>

<style>
	.sheet { view-transition-name: add; background: var(--accent); color: #fff; border-radius: var(--r-l); padding: clamp(20px, 2.6vw, 32px); }
	h1 { font-size: clamp(1.8rem, 3.2vw, 2.6rem); }
	.kinds { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-top: 22px; }
	.kinds button { display: grid; gap: 2px; padding: 16px 20px; border-radius: var(--r-m); background: var(--well); text-align: left; transition: background-color 0.3s, color 0.3s, border-radius 0.45s var(--ease); }
	.kinds strong { font-size: 1.08rem; font-weight: 650; }
	.kinds button:hover { background: var(--well-2); }
	.kinds button[aria-pressed='true'] { background: #fff; color: var(--accent); }
	.cols { display: grid; grid-template-columns: minmax(0, 1fr) 372px; gap: 40px clamp(32px, 5vw, 72px); padding: 36px 0 40px; }
	form { display: grid; grid-template-columns: 1fr 1fr; gap: 20px 14px; align-content: start; }
	.full { grid-column: 1 / -1; }
	fieldset { border: 0; padding: 0; min-width: 0; }
	legend { padding: 0 0 8px; font-weight: 600; font-size: 1rem; }
	.tools { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 8px; }
	.tools label { position: relative; display: grid; justify-items: center; align-content: start; gap: 8px; padding: 14px 4px 10px; border-radius: var(--r-s); background: var(--tint); font-size: 0.85rem; font-weight: 600; line-height: 1.2; text-align: center; cursor: pointer; transition: background-color 0.25s, color 0.25s; }
	.tools label:hover { background: var(--tint-2); }
	.tools label:has(:checked) { background: var(--accent); color: #fff; }
	.tools label:has(:focus-visible) { outline: 3px solid var(--accent); outline-offset: 3px; }
	.tools input { position: absolute; opacity: 0; pointer-events: none; }
	.swatches { display: flex; flex-wrap: wrap; gap: 10px; }
	.swatches label { position: relative; width: 48px; height: 48px; border-radius: 14px; background: var(--c); cursor: pointer; transition: border-radius 0.35s var(--ease), transform 0.3s var(--spring); }
	.swatches label:hover { transform: scale(1.06); }
	.swatches label:has(:checked) { border-radius: 50%; }
	.swatches label:has(:checked)::after { content: ''; position: absolute; inset: 15px; border-radius: 50%; background: var(--on); }
	.swatches label:has(:focus-visible) { outline: 3px solid var(--accent); outline-offset: 3px; }
	.swatches input { position: absolute; opacity: 0; pointer-events: none; }
	.boost { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
	.boost label { position: relative; display: grid; align-content: start; gap: 2px; padding: 16px 18px; border-radius: var(--r-m); border: 2px solid var(--line); cursor: pointer; transition: border-color 0.2s, background-color 0.2s; }
	.boost label:hover { background: var(--wash); }
	.boost label:has(:checked) { border-color: var(--accent); background: var(--tint); }
	.boost label:has(:focus-visible) { outline: 3px solid var(--accent); outline-offset: 3px; }
	.boost input { position: absolute; opacity: 0; pointer-events: none; }
	.boost strong { font-size: 1.1rem; font-weight: 650; }
	.boost span { color: var(--muted); line-height: 1.4; }
	.end { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; color: var(--muted); }
	aside { position: sticky; top: 20px; align-self: start; display: grid; gap: 12px; }
	aside > p { font-weight: 600; }
	.look { border: 1.5px solid var(--line); border-radius: var(--r-l); overflow: hidden; }
	@media (max-width: 860px) {
		.kinds, .cols { grid-template-columns: minmax(0, 1fr); }
		aside { position: static; }
	}
	@media (max-width: 560px) {
		form, .boost { grid-template-columns: minmax(0, 1fr); }
		.tools { grid-template-columns: repeat(4, minmax(0, 1fr)); }
	}
</style>
