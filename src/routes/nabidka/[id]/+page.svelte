<script lang="ts">
	import { goto } from '$app/navigation';
	import Card from '#lib/components/Card.svelte';
	import Cover from '#lib/components/Cover.svelte';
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
		<div class="row">
			<a class="btn soft" href="/#nabidky">Zpět na nabídky</a>
			<button class="btn soft" type="button" aria-pressed={saved} onclick={() => store.toggle(item.id)}>{saved ? 'Uloženo' : 'Uložit'}</button>
		</div>
		<div class="cols">
			<div class="text">
				<div class="pic"><Cover trade={item.trade} size={150} /></div>
				<p class="who">{kinds[item.kind].verb}: {item.who}</p>
				<h1>{item.title}</h1>
				<p class="lead">{item.text}</p>
				{#if item.points.length}<ul>{#each item.points as p (p)}<li>{p}</li>{/each}</ul>{/if}
			</div>
			<aside>
				<p class="pay">{item.pay}</p>
				<dl>
					<div><dt>Místo</dt><dd>{item.place}</dd></div>
					<div><dt>Začátek</dt><dd>{item.start}</dd></div>
					<div><dt>Typ práce</dt><dd>{item.form}</dd></div>
					<div><dt>Obor</dt><dd>{item.trade}</dd></div>
					{#if item.verified}<div><dt>IČO</dt><dd>Ověřené</dd></div>{/if}
				</dl>
				<div class="cta">
					{#if own}
						<button class="btn soft" type="button" onclick={remove}>Smazat nabídku</button>
					{:else}
						<Morph label={kinds[item.kind].contact} tone="blue" width={320}>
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
			</aside>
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
	.row { display: flex; justify-content: space-between; padding: 8px 0 16px; }
	.row .btn { min-height: 44px; }
	.cols { display: grid; grid-template-columns: minmax(0, 1fr) 356px; gap: 32px clamp(32px, 5vw, 72px); align-items: start; }
	.pic { view-transition-name: piece; height: clamp(190px, 25vw, 290px); border-radius: var(--r-l); overflow: hidden; }
	.who { margin-top: 26px; color: var(--muted); }
	h1 { margin-top: 4px; font-size: clamp(1.8rem, 3.2vw, 2.6rem); line-height: 1.1; overflow-wrap: break-word; }
	.lead { margin-top: 18px; font-size: 1.1rem; line-height: 1.6; max-width: 64ch; white-space: pre-line; overflow-wrap: break-word; }
	.text ul { margin-top: 22px; display: grid; gap: 9px; }
	.text li { position: relative; padding-left: 28px; }
	.text li::before { content: ''; position: absolute; left: 2px; top: 0.35em; width: 12px; height: 6px; border: solid var(--blue); border-width: 0 0 3px 3px; transform: rotate(-45deg); }
	aside { position: sticky; top: 20px; z-index: 3; padding: 24px 18px 18px; border: 1.5px solid var(--line); border-radius: var(--r-l); background: #fff; }
	.pay { padding: 0 6px; font-size: 1.6rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1.2; color: var(--blue); }
	dl { margin: 16px 6px 22px; display: grid; gap: 10px; }
	dl div { display: flex; justify-content: space-between; gap: 20px; }
	dt { color: var(--muted); }
	dd { margin: 0; font-weight: 600; text-align: right; }
	.cta :global(.morph), .cta :global(.pill), .cta .btn { width: 100%; }
	form { display: grid; gap: 14px; padding: 2px 4px 4px; }
	form .field :is(input, textarea) { background: #fff; color: var(--ink); }
	.ok { padding: 4px 8px 10px; }
	section { padding: 72px 0 40px; }
	.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-top: 22px; }
	.none { padding-block: 12vh; display: grid; gap: 24px; justify-items: start; }
	@media (max-width: 860px) {
		.cols, .grid { grid-template-columns: minmax(0, 1fr); }
		aside { position: relative; top: 0; }
	}
</style>
