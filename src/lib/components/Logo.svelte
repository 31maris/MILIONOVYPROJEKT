<script lang="ts">
	import { onColor, type Listing } from '../data';

	/* Firmy a projekty mají značku, lidé iniciály v kroužku. */
	let { item, size = 44 }: { item: Listing; size?: number } = $props();
	const marks: Record<string, string> = {
		cihly: 'M4 6h10v5H4zM16 6h4v5h-4zM4 13h4v5H4zM10 13h10v5H10z',
		sipka: 'M3 9h10V4l8 8-8 8v-5H3z',
		jiskra: 'M13 2 4 14h6l-1 8 10-13h-7z',
		roh: 'M4 4h16v6h-6a4 4 0 0 0-4 4v6H4z',
		kapka: 'M12 2c4 6 7 8.5 7 12.5a7 7 0 0 1-14 0C5 10.5 8 8 12 2z',
		ponk: 'M3 6h18v4h-3v9h-4v-9h-4v9H6v-9H3z',
		dum: 'M12 3l9 8h-3v9H6v-9H3z',
		klic: 'M21 7.5a5.5 5.5 0 0 1-7.3 5.2L7 19.5A2.1 2.1 0 0 1 4 16.5l6.7-6.7A5.5 5.5 0 0 1 17.5 2.6L14.3 5.8l.6 3 3 .6 3.1-3.2z',
		lak: 'M9 2h6v7H9zM7 11h10q2 1.5 2 4v4a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-4q0-2.5 2-4z',
		slunce: 'M12 6a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM11 1h2v3h-2zM11 20h2v3h-2zM1 11h3v2H1zM20 11h3v2h-3z'
	};
	const initials = $derived(
		item.who.split(/\s+/).filter((w) => w.length > 1 || /\p{Lu}/u.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join('')
	);
</script>

<span class={['logo', item.kind === 'clovek' && 'round']} style="--c:{item.color};--on:{onColor(item.color)};--s:{size}px" aria-hidden="true">
	{#if item.mark}<svg viewBox="0 0 24 24"><path d={marks[item.mark]} /></svg>{:else}{initials}{/if}
</span>

<style>
	.logo { display: grid; place-items: center; flex: none; width: var(--s); height: var(--s); border-radius: 28%; background: var(--c); color: var(--on); font-size: calc(var(--s) * 0.38); font-weight: 700; letter-spacing: -0.02em; line-height: 1; }
	.round { border-radius: 50%; }
	svg { width: 58%; height: 58%; fill: currentColor; }
</style>
