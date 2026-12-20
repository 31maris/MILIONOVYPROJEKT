<script lang="ts">
	import { goto } from '$app/navigation';
	import Card from '#lib/components/Card.svelte';
	import Joint from '#lib/components/Joint.svelte';
	import Morph from '#lib/components/Morph.svelte';
	import { kinds } from '#lib/data.ts';
	import { store } from '#lib/store.svelte.ts';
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
	let sentTo = $state('');
	const sent = $derived(sentTo === params.id);

	async function remove() {
		if (!confirm('Opravdu nabídku smazat? Nejde to vrátit.')) return;
		const id = params.id;
		await goto('/');
		store.remove(id);
	}
</script>

<svelte:head>
	<title>{item ? `${item.title} | Spojka` : 'Nabídka | Spojka'}</title>
	{#if item}<meta name="description" content="{item.place}, {item.pay}. {item.text.slice(0, 120)}" />{/if}
</svelte:head>

{#if item}
	<article class="wrap">
		<div class="piece on-blue">
			<div class="row">
				<a class="back" href="/#nabidky">Zpět na nabídky</a>
				<button class="back" type="button" aria-pressed={saved} onclick={() => store.toggle(item.id)}>{saved ? 'Uloženo' : 'Uložit'}</button>
			</div>
			<div class="main">
				<div>
					<p class="who">{kinds[item.kind].verb}: {item.who}{item.verified ? ', ověřené IČO' : ''}</p>
					<h1>{item.title}</h1>
				</div>
				<div class="mark"><Joint kind={item.kind} joined size={190} /></div>
			</div>
		</div>

		<div class="cols">
			<dl>
				<div class="pay"><dt>Odměna</dt><dd>{item.pay}</dd></div>
				<div><dt>Místo</dt><dd>{item.place}</dd></div>
				<div><dt>Začátek</dt><dd>{item.start}</dd></div>
				<div><dt>Typ práce</dt><dd>{item.form}</dd></div>
				<div><dt>Obor</dt><dd>{item.trade}</dd></div>
			</dl>
			<div class="text">
				<p class="lead">{item.text}</p>
				{#if item.points.length}<ul>{#each item.points as p (p)}<li>{p}</li>{/each}</ul>{/if}
				<div class="cta">
					{#if own}
						<button class="btn soft" type="button" onclick={remove}>Smazat nabídku</button>
					{:else}
						<Morph label={kinds[item.kind].contact} tone="blue" width={480}>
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
			</div>
		</div>

		<section aria-labelledby="sh">
			<h2 id="sh">Podobné nabídky</h2>
			<div class="grid">{#each similar as s (s.id)}<Card item={s} />{/each}</div>
		</section>
	</article>
{:else if store.ready}
	<div class="wrap none">
		<h1>Tahle nabídka už tu není</h1>
		<a class="btn" href="/#nabidky">Zpět na nabídky</a>
	</div>
{/if}

<style>
	.piece { view-transition-name: piece; background: var(--blue); color: #fff; border-radius: var(--r-l); padding: clamp(22px, 3vw, 48px); min-height: min(560px, 68svh); display: flex; flex-direction: column; justify-content: space-between; gap: 64px; --joint-a: #fff; --joint-b: #7fa6ff; }
	.row { display: flex; justify-content: space-between; }
	.back { display: inline-flex; align-items: center; min-height: 46px; padding: 0 20px; border-radius: 99px; background: rgb(0 0 0 / 0.16); color: #fff; font-weight: 600; text-decoration: none; transition: background-color 0.2s; }
	.back:hover { background: rgb(0 0 0 / 0.3); }
	.main { display: flex; justify-content: space-between; align-items: flex-end; gap: 48px; }
	.who { font-size: 1.15rem; margin-bottom: 16px; }
	h1 { font-size: clamp(2.3rem, 5.6vw, 5.4rem); max-width: 13em; letter-spacing: -0.035em; line-height: 1; overflow-wrap: break-word; }
	.cols { display: grid; grid-template-columns: 1fr 1.7fr; gap: 56px clamp(40px, 7vw, 128px); padding: clamp(48px, 6vw, 96px) clamp(0px, 3vw, 48px); }
	dl { display: grid; gap: 22px; align-content: start; }
	dt { color: var(--muted); }
	dd { margin: 0; font-weight: 650; font-size: 1.15rem; }
	.pay dd { font-size: clamp(1.7rem, 2.7vw, 2.5rem); font-weight: 700; font-stretch: 110%; letter-spacing: -0.025em; line-height: 1.1; color: var(--blue); }
	.lead { font-size: clamp(1.25rem, 1.7vw, 1.6rem); line-height: 1.45; max-width: 36em; white-space: pre-line; overflow-wrap: break-word; }
	.text { min-width: 0; }
	.text ul { margin-top: 36px; display: grid; gap: 14px; }
	.text li { position: relative; padding-left: 34px; font-weight: 500; }
	.text li::before { content: ''; position: absolute; left: 0; top: 0.35em; width: 18px; height: 14px; background: var(--blue); border-radius: 3px 7px 7px 3px; }
	.cta { min-height: 52px; margin-top: 44px; }
	form { display: grid; gap: 16px; padding: 4px 8px 8px; }
	form .field :is(input, textarea) { background: #fff; color: var(--ink); }
	.ok { padding: 8px 10px 12px; max-width: 40ch; }
	section { padding: 56px 0; }
	.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-top: 36px; }
	.none { padding-block: 12vh; display: grid; gap: 32px; justify-items: start; }
	@media (max-width: 860px) {
		.cols, .grid { grid-template-columns: minmax(0, 1fr); }
		.mark { display: none; }
	}
</style>
