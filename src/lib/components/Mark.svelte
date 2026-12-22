<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { trades } from '../data';
	import { pieces } from '../pieces';

	/*
	 * Značka: K s kulatým výřezem, do kterého zaklapne dílek. Bez oboru je v něm tečka z nápisu,
	 * jinak kresba oboru. Když stojí v odkazu, po najetí vymění dílek a pak ho zase vrátí.
	 */
	let { size = 28, trade = '', empty = false, tour = 0 }: {
		size?: number; trade?: string;
		/** Prázdný výřez, třeba na chybové stránce. */
		empty?: boolean;
		/** Kolik dílků se vystřídá, když značka přijede na obrazovku. */
		tour?: number;
	} = $props();
	const uid = $props.id();

	/** Dílek ukázaný jen dočasně. null znamená ten základní. */
	let guest = $state<string | null>(null);
	const shown = $derived(guest ?? trade);
	let svg: SVGSVGElement;
	let piece = $state() as SVGGElement;
	let turn = Math.floor(Math.random() * trades.length);
	let run = 0;

	async function snap(to: string | null) {
		const me = ++run;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return void (guest = to);
		/* Předchozí pohyb se zruší, aby dílek nemohl zůstat mimo výřez. */
		piece.getAnimations().forEach((x) => x.cancel());
		const out = piece.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(46px) rotate(60deg)', opacity: 0 }], { duration: 170, easing: 'ease-in', fill: 'forwards' });
		await out.finished.catch(() => {});
		if (me !== run) return;
		guest = to;
		await tick();
		out.cancel();
		piece.animate([{ transform: 'translateX(46px) rotate(180deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 280, easing: 'cubic-bezier(0.6, 0, 0.9, 0.6)' });
		svg.animate([{ transform: 'none' }, { transform: 'translateX(-7%) rotate(-3deg)', offset: 0.35 }, { transform: 'none' }], { duration: 320, delay: 265, easing: 'ease-out' });
	}
	const next = () => snap(trades[(turn = (turn + 1) % trades.length)]);

	onMount(() => {
		if (empty) return;
		const link = svg.closest('a');
		const back = () => snap(null);
		link?.addEventListener('pointerenter', next);
		link?.addEventListener('pointerleave', back);
		let timer = 0;
		const eye = new IntersectionObserver(([e]) => {
			clearInterval(timer);
			if (!e.isIntersecting || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
			let left = tour;
			timer = window.setInterval(() => (left-- > 0 ? next() : clearInterval(timer)), 1100);
		}, { threshold: 0.6 });
		if (tour) eye.observe(svg);
		return () => {
			run++;
			clearInterval(timer);
			eye.disconnect();
			link?.removeEventListener('pointerenter', next);
			link?.removeEventListener('pointerleave', back);
		};
	});
</script>

<svg bind:this={svg} viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
	<mask id="{uid}m"><rect width="64" height="64" fill="#fff" /><circle cx="50" cy="32" r="17" /></mask>
	<clipPath id="{uid}c"><circle r="50" /></clipPath>
	<path class="k" mask="url(#{uid}m)" stroke-width="5" stroke-linejoin="round" d="M2.500 2.500H20.500V25.500L41 2.500H61.500V61.500H41L20.500 38.500V61.500H2.500z" />
	{#if !empty}
		<g transform="translate(50 32)"><g bind:this={piece}>
			{#if pieces[shown]}<g transform="scale(0.302)" clip-path="url(#{uid}c)">{@html pieces[shown].replaceAll('ID', `${uid}c`)}</g>{:else}<circle class="dot" r="14.500" />{/if}
		</g></g>
	{/if}
</svg>

<style>
	svg { display: block; flex: none; overflow: visible; }
	.k { fill: var(--k, var(--accent)); stroke: var(--k, var(--accent)); }
	.dot { fill: var(--soft); }
</style>
