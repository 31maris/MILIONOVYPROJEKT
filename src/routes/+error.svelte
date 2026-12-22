<script lang="ts">
	import { page } from '$app/state';
	import Seo from '#lib/components/Seo.svelte';
	import Tool from '#lib/components/Tool.svelte';
	const lost = $derived(page.status === 404);
</script>

<Seo title={lost ? 'Stránka nenalezena | Klapni' : 'Něco se pokazilo | Klapni'} description="Tahle stránka tu není." noindex />

<div class="wrap">
	<Tool trade="Dřevo" size={110} />
	<h1>{lost ? 'Tuhle větev někdo uřízl' : 'Něco se pokazilo'}</h1>
	<p>{lost ? 'Stránka na téhle adrese není. Možná se přesunula, nebo je v odkazu překlep.' : 'Zkus stránku načíst znovu. Když to nepomůže, vrať se na úvod.'}</p>
	<div><a class="btn" href="/">Na úvod</a><a class="btn soft" href="/#nabidky">Prohlédnout nabídky</a></div>
</div>

<style>
	.wrap { --ts: var(--tint-2); padding-block: clamp(32px, 6vw, 80px) 96px; }
	h1 { margin-top: 20px; font-size: clamp(2rem, 4.4vw, 3.2rem); }
	p { margin-top: 14px; color: var(--muted); font-size: 1.1rem; max-width: 48ch; }
	div div { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 26px; }
</style>
