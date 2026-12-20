<script lang="ts">
	import { looks } from '../data';
	import Tool from './Tool.svelte';
	let { trade, size = 92 }: { trade: string; size?: number } = $props();
</script>

<div class="cover {looks[trade] ?? 'sky'}"><Tool {trade} {size} /></div>

<style>
	.cover { width: 100%; height: 100%; display: grid; place-items: center; background: radial-gradient(circle, var(--dot) 1.6px, transparent 2px) 0 0 / 20px 20px var(--bg); }
	.blue { --bg: var(--accent); --dot: var(--wall-dot); --ts: var(--wall-shadow); --t1: #fff; --t2: var(--soft-2); --t3: var(--ink); }
	.sky { --bg: var(--sky-bg); --dot: var(--sky-dot); --ts: var(--sky-sh); --t1: var(--accent); --t2: var(--ink); --t3: #fff; }
	.ink { --bg: var(--ink-bg); --dot: var(--ink-dot); --ts: var(--ink-sh); --t1: var(--ink-1); --t2: #fff; --t3: var(--ink-3); }
	.mid { --bg: var(--mid-bg); --dot: var(--mid-dot); --ts: var(--mid-sh); --t1: #fff; --t2: var(--ink); --t3: var(--accent); }
</style>
