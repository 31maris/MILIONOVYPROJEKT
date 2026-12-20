<script lang="ts">
	import type { Listing } from '../data';
	import Tool from './Tool.svelte';
	let { item, hot = $bindable(-1) }: { item: Listing; hot?: number } = $props();
</script>

<ul>
	{#each item.crew ?? [] as c, i (c.role)}
		<li class={{ miss: !c.have }} onpointerenter={() => (hot = i)} onpointerleave={() => (hot = -1)}>
			<Tool trade={c.trade} size={30} shadow={false} />
			<span><b>{c.role}</b> {c.does}</span>
			<em>{c.have ? 'máme' : 'chybí'}</em>
		</li>
	{/each}
</ul>

<style>
	ul { display: grid; gap: 6px; }
	li { display: flex; align-items: center; gap: 14px; padding: 9px 14px; border-radius: var(--r-s); background: var(--tint); line-height: 1.3; }
	span { flex: 1; color: var(--muted); font-size: 0.94rem; }
	b { display: block; color: var(--ink); font-weight: 650; font-size: 1rem; }
	em { font-style: normal; font-weight: 600; font-size: 0.88rem; color: var(--muted); }
	.miss { background: #fff; outline: 2px dashed var(--soft); outline-offset: -2px; }
	.miss em { padding: 3px 11px; border-radius: 99px; background: var(--accent); color: #fff; }
</style>
