<script lang="ts">
	import { H, W, cities, outline } from '../geo';
	let { value, counts, onpick }: { value: string; counts?: Record<string, number>; onpick?: (name: string) => void } = $props();
	const uid = $props.id();
	const me = $derived(cities.find((c) => c.name === value));
</script>

<div class="map">
	<svg viewBox="-4 -4 {W + 8} {H + 8}" aria-hidden="true">
		<pattern id="{uid}-p" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.1" /></pattern>
		<path d={outline} fill="url(#{uid}-p)" />
	</svg>
	{#if onpick}
		{#each cities as c (c.name)}
			<button type="button" style="left:{c.left}%;top:{c.top}%" aria-pressed={value === c.name} onclick={() => onpick(c.name)}>
				<b>{counts?.[c.name] ?? 0}</b><span class={{ up: c.name === "Olomouc" }}>{c.name}</span>
			</button>
		{/each}
	{:else if me}
		<i style="left:{me.left}%;top:{me.top}%"></i>
	{/if}
</div>

<style>
	.map { position: relative; }
	svg { display: block; width: 100%; height: auto; }
	circle { fill: var(--tint-2); }
	button { position: absolute; width: 44px; height: 44px; margin: -22px; display: grid; place-items: center; }
	b { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: #fff; border: 2.5px solid var(--accent); color: var(--accent); font-size: 0.95rem; font-weight: 700; transition: transform 0.4s var(--spring), background-color 0.2s, color 0.2s, border-radius 0.4s var(--ease); }
	button:hover b { transform: scale(1.12); }
	button[aria-pressed='true'] b { background: var(--accent); color: #fff; transform: scale(1.3); border-radius: 11px; }
	span { position: absolute; top: 100%; margin-top: 1px; padding: 0 6px; border-radius: 6px; background: #fff; font-size: 0.86rem; font-weight: 600; white-space: nowrap; }
	button[aria-pressed='true'] span { margin-top: 5px; }
	.up, button[aria-pressed='true'] .up { top: auto; bottom: 100%; margin: 0 0 3px; }
	i { position: absolute; width: 20px; height: 20px; margin: -10px; border-radius: 50%; background: var(--accent); border: 4px solid #fff; outline: 2.5px solid var(--accent); }
	@media (max-width: 560px) {
		b { width: 28px; height: 28px; font-size: 0.85rem; }
		span { font-size: 0.72rem; margin-top: -5px; padding: 0 3px; }
		button[aria-pressed='true'] span { margin-top: 0; }
		.up, button[aria-pressed='true'] .up { margin: 0 0 -5px; }
	}
</style>
