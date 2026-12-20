<script lang="ts">
	let { options, value = $bindable(''), any, done }: { options: string[]; value?: string; any: string; done?: () => void } = $props();
	function pick(v: string) {
		value = v;
		done?.();
	}
</script>

<ul>
	{#each [['', any], ...options.map((o) => [o, o])] as [v, text] (v)}
		<li><button type="button" aria-pressed={value === v} onclick={() => pick(v)}>{text}</button></li>
	{/each}
</ul>

<style>
	ul { display: flex; flex-wrap: wrap; gap: 6px; }
	button { min-height: 44px; padding: 0 16px; border-radius: 99px; background: color-mix(in srgb, var(--accent) 9%, transparent); color: var(--ink); font-weight: 500; transition: background-color 0.2s, border-radius 0.35s var(--ease); }
	button:hover { background: color-mix(in srgb, var(--accent) 19%, transparent); border-radius: 12px; }
	button[aria-pressed='true'] { background: var(--accent); color: #fff; border-radius: 12px; }
</style>
