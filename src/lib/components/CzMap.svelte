<script lang="ts">
	import { H, K, W, X0, Y1, shapes } from '../shapes';
	/* Malá mapka krajů s jedním bodem. Slouží i jako podklad, než se načte velká mapa. */
	let { region = '', at }: { region?: string; at?: [number, number] } = $props();
</script>

<svg viewBox="0 0 {W} {H}" aria-hidden="true">
	{#each Object.entries(shapes) as [name, d] (name)}<path class={{ on: name === region }} {d} />{/each}
	{#if at}<circle cx={(at[0] - X0) * 100 * K} cy={(Y1 - at[1]) * 100} r="8" />{/if}
</svg>

<style>
	svg { display: block; width: 100%; height: auto; }
	path { fill: var(--tint); stroke: #fff; stroke-width: 1.5; stroke-linejoin: round; }
	path.on { fill: var(--soft); }
	circle { fill: var(--accent); stroke: #fff; stroke-width: 3.5; }
</style>
