<script lang="ts">
	import { looks } from '../data';
	import Tool from './Tool.svelte';
	let { trade, size = 92 }: { trade: string; size?: number } = $props();
</script>

<div class="cover {looks[trade] ?? 'sky'}"><Tool {trade} {size} /></div>

<style>
	.cover { width: 100%; height: 100%; display: grid; place-items: center; background: radial-gradient(circle, var(--dot) 1.6px, transparent 2px) 0 0 / 20px 20px var(--bg); }
	.blue { --bg: #0047ff; --dot: #0039d2; --ts: #0036c7; --t1: #fff; --t2: #a9c5ff; --t3: #071642; }
	.sky { --bg: #dfe9ff; --dot: #c9daff; --ts: #bfd3ff; --t1: #0047ff; --t2: #071642; --t3: #fff; }
	.ink { --bg: #0a1c52; --dot: #152c70; --ts: #050f30; --t1: #4f83ff; --t2: #fff; --t3: #c3d6ff; }
	.mid { --bg: #94b6ff; --dot: #80a7ff; --ts: #6f98f5; --t1: #fff; --t2: #071642; --t3: #0047ff; }
</style>
