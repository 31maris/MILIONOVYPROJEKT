<script lang="ts">
	import Tool from './Tool.svelte';
	let { options, value = $bindable(''), any, icons = false, done }: { options: string[]; value?: string; any: string; icons?: boolean; done?: () => void } = $props();
	function pick(v: string) {
		value = v;
		done?.();
	}
</script>

<ul class={{ icons }}>
	{#each [['', any], ...options.map((o) => [o, o])] as [v, text] (v)}
		<li class={{ all: !v }}>
			<button type="button" aria-pressed={value === v} onclick={() => pick(v)}>
				{#if icons && v}<Tool trade={v} size={28} shadow={false} />{/if}{text}
			</button>
		</li>
	{/each}
</ul>

<style>
	ul { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; }
	.all { grid-column: 1 / -1; }
	button { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 48px; padding: 4px 12px; border-radius: var(--r-s); background: #fff; color: var(--ink); font-weight: 550; line-height: 1.2; text-align: left; transition: background-color 0.2s, color 0.2s; }
	button:hover { background: var(--tint-2); }
	button[aria-pressed='true'] { background: var(--accent); color: #fff; }
	button:focus-visible { outline-offset: -3px; }
	button[aria-pressed='true']:focus-visible { outline-color: #fff; }
</style>
