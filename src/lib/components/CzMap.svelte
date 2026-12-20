<script lang="ts">
	import { onColor } from '../data';
	import { H, W, cities, outline } from '../geo';
	let { value, counts, onpick }: { value: string; counts?: Record<string, number>; onpick?: (name: string) => void } = $props();
	const uid = $props.id();
	const me = $derived(cities.find((c) => c.name === value));
</script>

<div class={['map', onpick && 'live']}>
	<svg viewBox="0 0 {W} {H}" aria-hidden="true">
		<clipPath id="{uid}c"><path d={outline} /></clipPath>
		<g clip-path="url(#{uid}c)">
			{#each cities as c (c.name)}
				<!-- Klik do plochy je jen pohodlnější cesta pro myš, klávesnice má tlačítka níž. -->
				<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
				<path class={{ on: value === c.name }} style="--c:{c.color}" d={c.area} onclick={() => onpick?.(c.name)} />
			{/each}
		</g>
	</svg>
	{#if onpick}
		{#each cities as c (c.name)}
			<button type="button" style="left:{c.left}%;top:{c.top}%;--on:{onColor(c.color)}" aria-pressed={value === c.name} onclick={() => onpick(c.name)}>
				{c.name} <b>{counts?.[c.name] ?? 0}</b>
			</button>
		{/each}
	{:else if me}
		<i style="left:{me.x}%;top:{me.y}%"></i>
	{/if}
</div>

<style>
	.map { position: relative; }
	svg { display: block; width: 100%; height: auto; }
	path { fill: var(--tint); stroke: #fff; stroke-width: 2.5; stroke-linejoin: round; transition: fill 0.35s; }
	.live path { fill: color-mix(in srgb, var(--c) 27%, #fff); cursor: pointer; }
	.live path:hover { fill: color-mix(in srgb, var(--c) 48%, #fff); }
	.map path.on { fill: var(--c); }
	button { position: absolute; transform: translate(-50%, -50%); display: flex; align-items: center; gap: 7px; min-height: 44px; padding: 0 6px; border-radius: var(--r-s); color: #10182c; font-weight: 650; white-space: nowrap; transition: color 0.25s; }
	button:hover { text-decoration: underline; text-underline-offset: 4px; }
	b { display: grid; place-items: center; min-width: 24px; height: 24px; border-radius: 99px; background: #fff; color: #10182c; font-size: 0.88rem; font-weight: 700; }
	button[aria-pressed='true'] { color: var(--on); }
	i { position: absolute; width: 16px; height: 16px; margin: -8px; border-radius: 50%; background: #fff; border: 4px solid #10182c; }
	@media (max-width: 560px) {
		button { flex-direction: column; font-size: 0.78rem; line-height: 1.1; gap: 2px; padding: 0 2px; min-height: 40px; justify-content: center; letter-spacing: -0.015em; }
		b { min-width: 18px; height: 18px; font-size: 0.72rem; }
	}
</style>
