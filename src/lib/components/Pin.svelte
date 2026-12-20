<script lang="ts">
	import type { Listing } from '../data';
	import Logo from './Logo.svelte';
	/* Štítek na mapě. Text je vždycky tmavý na bílé, takže se čte nad čímkoliv. */
	let { name, list, kind, small = false, onclick }: { small?: boolean; name: string; list: Listing[]; kind: 'kraj' | 'mesto'; onclick: () => void } = $props();
	const pulse = $derived(list.some((l) => l.pulse));
	const top = $derived(list.some((l) => l.boosted));
</script>

<button type="button" class={[kind, { top, small, pulse }]} onclick={(e) => { e.stopPropagation(); onclick(); }} aria-label="{name}, počet nabídek: {list.length}">
	{#if kind === 'mesto'}<span class="logos">{#each list.slice(0, small ? 1 : 3) as l (l.id)}<Logo item={l} size={26} />{/each}</span>{/if}
	<span class="name">{name}</span>
	{#if kind === 'kraj' || list.length > 1}<b>{list.length}</b>{/if}
</button>

<style>
	button { display: flex; align-items: center; gap: 7px; min-height: 36px; padding: 4px 6px 4px 12px; border: 0; border-radius: 10px; background: #fff; color: #10182c; font: 650 0.95rem/1.1 'Mona Sans', sans-serif; white-space: nowrap; cursor: pointer; box-shadow: 0 1px 2px rgb(10 20 50 / 0.25), 0 4px 14px rgb(10 20 50 / 0.16); transition: transform 0.25s var(--ease); }
	button:hover { transform: scale(1.06); }
	b { display: grid; place-items: center; min-width: 26px; height: 26px; padding: 0 6px; border-radius: 7px; background: var(--accent); color: #fff; font-size: 0.9rem; }
	.mesto { position: relative; isolation: isolate; margin-bottom: 8px; padding: 5px 10px 5px 6px; }
	.mesto::after { content: ''; z-index: -1; position: absolute; left: 50%; bottom: -5px; width: 12px; height: 12px; margin-left: -6px; background: inherit; transform: rotate(45deg); border-radius: 2px; }
	.mesto b { background: none; color: inherit; min-width: 0; padding: 0; opacity: 0.7; }
	.logos { display: flex; }
	.logos :global(.logo + .logo) { margin-left: -9px; }
	.logos :global(.logo) { box-shadow: 0 0 0 2px #fff; }
	.mesto.pulse::before { content: ''; position: absolute; inset: 0; z-index: -2; border-radius: inherit; background: var(--accent); animation: wave 1.9s ease-out infinite; }
	@keyframes wave { from { opacity: 0.55; transform: none; } to { opacity: 0; transform: scale(1.35, 1.9); } }
	.small { padding: 3px; gap: 4px; min-height: 32px; }
	.small .name { display: none; }
	.small b { padding-right: 4px; }
	.mesto.top { background: var(--accent); color: #fff; }
	@media (max-width: 600px) {
		.kraj { padding: 0; min-height: 32px; border-radius: 9px; }
		.kraj .name { display: none; }
		.kraj b { min-width: 32px; height: 32px; border-radius: 9px; box-shadow: inset 0 0 0 2px #fff; }
		.mesto { font-size: 0.85rem; }
	}
</style>
