<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import Card from '#lib/components/Card.svelte';
	import Joint from '#lib/components/Joint.svelte';
	import { forms, kinds, places, trades, type Kind, type Listing } from '#lib/data.ts';
	import { store } from '#lib/store.svelte.ts';

	let d = $state({ kind: 'firma' as Kind, title: '', who: '', trade: 'Stavba', place: 'Praha', form: forms[0], pay: '', start: '', text: '' });
	const ph = $derived(
		{
			firma: { title: 'Zedník na rekonstrukce', who: 'Název firmy', pay: '250 Kč/h', text: 'Co se bude dělat, s kým a kde' },
			projekt: { title: 'Stavíme dílnu, chybí truhlář', who: 'Název projektu', pay: 'Podíl nebo částka', text: 'Co stavíte, co už máte a kdo vám chybí' },
			clovek: { title: 'Truhlář na zakázky', who: 'Jméno a první písmeno příjmení', pay: 'od 400 Kč/h', text: 'Co umíš, jaké máš nářadí a kam dojedeš' }
		}[d.kind]
	);
	const preview = $derived<Listing>({
		...d, id: 'nahled', points: [],
		title: d.title || ph.title, who: d.who || ph.who, pay: d.pay || 'Dohodou'
	});

	onMount(() => {
		const q = new URLSearchParams(location.search);
		const k = q.get('druh');
		if (k && k in kinds) pickKind(k as Kind);
		if (trades.includes(q.get('obor') ?? '')) d.trade = q.get('obor')!;
		if (places.includes(q.get('misto') ?? '')) d.place = q.get('misto')!;
	});

	function pickKind(k: Kind) {
		d.kind = k;
		d.form = k === 'projekt' ? forms[3] : k === 'clovek' ? forms[2] : forms[0];
	}
	function submit(e: SubmitEvent) {
		e.preventDefault();
		const id = `moje-${Date.now().toString(36)}`;
		store.add({ ...$state.snapshot(d), id, pay: d.pay || 'Dohodou', start: d.start || 'Dohodou', points: [] });
		goto(`/nabidka/${id}`);
	}
</script>

<svelte:head>
	<title>Přidat nabídku | Spojka</title>
	<meta name="description" content="Přidej zdarma nabídku práce, projekt nebo svoje řemeslo." />
</svelte:head>

<div class="wrap">
	<div class="sheet on-blue">
		<h1>Co přidáváš?</h1>
		<div class="kinds" role="group" aria-label="Druh nabídky">
			{#each Object.entries(kinds) as [k, v] (k)}
				<button class="joins" type="button" aria-pressed={d.kind === k} onclick={() => pickKind(k as Kind)}>
					<Joint kind={k as Kind} joined={d.kind === k} size={68} />
					<span>{v.long}</span>
				</button>
			{/each}
		</div>
	</div>

	<div class="cols">
		<form onsubmit={submit}>
			<label class="field full"><span>Nadpis</span><input required maxlength="70" placeholder={ph.title} bind:value={d.title} /></label>
			<label class="field full"><span>{d.kind === 'clovek' ? 'Jméno' : d.kind === 'firma' ? 'Firma' : 'Projekt'}</span><input required maxlength="50" placeholder={ph.who} bind:value={d.who} /></label>
			<label class="field"><span>Obor</span><select bind:value={d.trade}>{#each trades as t (t)}<option>{t}</option>{/each}</select></label>
			<label class="field"><span>Místo</span><select bind:value={d.place}>{#each places as t (t)}<option>{t}</option>{/each}</select></label>
			<label class="field"><span>Typ práce</span><select bind:value={d.form}>{#each forms as t (t)}<option>{t}</option>{/each}</select></label>
			<label class="field"><span>Odměna (nepovinné)</span><input maxlength="30" placeholder={ph.pay} bind:value={d.pay} /></label>
			<label class="field full"><span>Začátek (nepovinné)</span><input maxlength="40" placeholder="Ihned, od března, o víkendech" bind:value={d.start} /></label>
			<label class="field full"><span>Popis</span><textarea required maxlength="1200" placeholder={ph.text} bind:value={d.text}></textarea></label>
			<div class="full end">
				<button class="btn">Zveřejnit zdarma</button>
				<p>V prototypu se nabídka uloží jen do tohoto prohlížeče.</p>
			</div>
		</form>
		<aside>
			<p>Takhle ji uvidí ostatní</p>
			<div inert><Card item={preview} /></div>
		</aside>
	</div>
</div>

<style>
	.sheet { view-transition-name: add; background: var(--blue); color: #fff; border-radius: var(--r-l); padding: clamp(22px, 3vw, 48px); }
	h1 { font-size: clamp(2.6rem, 6vw, 5.6rem); letter-spacing: -0.04em; }
	.kinds { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-top: 48px; }
	.kinds button { display: flex; flex-direction: column; gap: 32px; align-items: flex-start; padding: 24px; border-radius: var(--r-m); background: rgb(0 0 0 / 0.14); text-align: left; font-size: 1.2rem; font-weight: 650; --joint-a: #fff; --joint-b: #7fa6ff; transition: background-color 0.3s, color 0.3s, border-radius 0.5s var(--ease); }
	.kinds button:hover { background: rgb(0 0 0 / 0.24); }
	.kinds button[aria-pressed='true'] { background: #fff; color: var(--blue); border-radius: 44px; --joint-a: var(--blue); --joint-b: #8fb2ff; }
	.cols { display: grid; grid-template-columns: 1.7fr 1fr; gap: 56px clamp(32px, 6vw, 104px); padding: clamp(44px, 5vw, 80px) clamp(0px, 3vw, 48px); }
	form { display: grid; grid-template-columns: 1fr 1fr; gap: 24px 16px; align-content: start; }
	.full { grid-column: 1 / -1; }
	.end { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 24px; color: var(--muted); }
	aside { position: sticky; top: 24px; align-self: start; display: grid; gap: 14px; }
	aside p { font-weight: 600; }
	@media (max-width: 860px) {
		.kinds { margin-top: 32px; grid-template-columns: minmax(0, 1fr); }
		.kinds button { flex-direction: row; align-items: center; gap: 20px; padding: 16px 20px; }
		.cols { grid-template-columns: minmax(0, 1fr); }
		aside { position: static; }
	}
	@media (max-width: 480px) { form { grid-template-columns: minmax(0, 1fr); } }
</style>
