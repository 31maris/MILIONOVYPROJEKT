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
	button { min-height: 44px; padding: 0 16px; border-radius: 99px; background: rgb(0 71 255 / 0.08); color: var(--ink); font-weight: 500; transition: background-color 0.2s, border-radius 0.35s var(--ease); }
	button:hover { background: rgb(0 71 255 / 0.18); border-radius: 12px; }
	button[aria-pressed='true'] { background: var(--blue); color: #fff; border-radius: 12px; }
</style>
