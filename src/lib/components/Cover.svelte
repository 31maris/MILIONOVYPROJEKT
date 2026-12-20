<script lang="ts">
	import Tool from './Tool.svelte';
	let { trade, color, size = 92 }: { trade: string; color: string; size?: number } = $props();
</script>

<div style="--c:{color}"><Tool {trade} {size} /></div>

<style>
	div {
		width: 100%; height: 100%; display: grid; place-items: center; --ts: color-mix(in srgb, var(--c) 72%, #000);
		background: radial-gradient(circle, color-mix(in srgb, var(--c) 88%, #000) 1.6px, transparent 2px) 0 0 / 20px 20px var(--c); transition: background-color 0.3s;
	}
</style>
