<script lang="ts">
	import type { Snippet } from 'svelte';
	import Tool from './Tool.svelte';

	/* Políčko, které se z tlačítka přelije do panelu. Animuje se jen clip-path, takže nepřepočítává layout. */
	let {
		label, value = '', tone = 'sky', width = 320, trade = '', children
	}: {
		label: string; value?: string; tone?: 'sky' | 'white' | 'blue'; width?: number; trade?: string;
		children: Snippet<[() => void]>;
	} = $props();

	let open = $state(false);
	let root: HTMLElement;
	let btn: HTMLButtonElement;
	let w = $state(120);
	let h = $state(48);
	let shift = $state(0);
	const uid = $props.id();

	function show() {
		w = btn.offsetWidth;
		h = btn.offsetHeight;
		const r = btn.getBoundingClientRect();
		const vw = document.documentElement.clientWidth;
		const pw = Math.min(Math.max(width, w), vw - 24);
		shift = Math.min(0, vw - 12 - (r.left + pw));
		open = true;
	}
	function close(focus = true) {
		if (!open) return;
		open = false;
		if (focus) btn.focus();
	}
</script>

<svelte:window
	onpointerdown={(e) => open && !root.contains(e.target as Node) && close(false)}
	onkeydown={(e) => e.key === 'Escape' && close()}
/>

<div
	class={["morph", tone, { open }]} bind:this={root}
	style="--w:{w}px;--h:{h}px;--x:{-shift}px;--pw:{width}px"
	onfocusout={(e) => open && e.relatedTarget && !root.contains(e.relatedTarget as Node) && close(false)}
>
	<button bind:this={btn} class={["pill", value && "set"]} type="button" aria-expanded={open} aria-controls={uid} onclick={() => (open ? close() : show())}>
		<span class="v">{#if trade}{#key trade}<i><Tool {trade} size={26} shadow={false} /></i>{/key}{/if}{value || label}</span>
		<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
	</button>
	<div class="panel" id={uid} style="left:{shift}px" inert={!open}>
		<div class="top" style="padding-left:{20 - shift}px"><span>{label}</span>
			<button type="button" class="x" aria-label="Zavřít" onclick={() => close()}>
				<svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
			</button>
		</div>
		<div class="in">{@render children(() => close())}</div>
	</div>
</div>

<style>
	.morph { position: relative; display: inline-block; --bg: var(--tint); --fg: var(--ink); }
	.morph.white { --bg: #fff; --fg: var(--accent); }
	.morph.blue { --bg: var(--accent); --fg: #fff; }
	.morph.open { z-index: 20; filter: drop-shadow(0 14px 34px var(--shade)); }
	.pill {
		display: flex; align-items: center; justify-content: space-between; gap: 14px;
		min-height: 48px; padding: 0 18px 0 20px; border-radius: 99px;
		background: var(--bg); color: var(--fg); font-weight: 600; white-space: nowrap;
	}
	.v { display: flex; align-items: center; gap: 10px; }
	.v i { animation: drop 0.5s var(--spring); }
	@keyframes drop { from { transform: translateY(-26px) rotate(-14deg); opacity: 0; } }
	.sky .pill.set { background: var(--accent); color: #fff; --t1: #fff; --t2: var(--soft-2); --t3: var(--ink); }
	.pill svg { transition: transform 0.4s var(--ease); }
	.pill:hover svg { transform: rotate(90deg); }
	.panel {
		position: absolute; top: 0; width: min(max(var(--pw), var(--w)), calc(100vw - 24px));
		background: var(--bg); color: var(--fg); border-radius: 28px; visibility: hidden;
		clip-path: inset(0 calc(100% - var(--w) - var(--x)) calc(100% - var(--h)) var(--x) round 24px);
		transition: clip-path 0.42s var(--ease), visibility 0s 0.42s;
	}
	.open .panel { visibility: visible; clip-path: inset(0 0 0 0 round 28px); transition: clip-path 0.5s var(--ease), visibility 0s; }
	.top { display: flex; align-items: center; justify-content: space-between; height: 48px; padding-right: 8px; font-weight: 600; }
	.x { width: 40px; height: 40px; display: grid; place-items: center; border-radius: 50%; }
	.x:hover { background: color-mix(in srgb, currentColor 14%, transparent); }
	.in { padding: 6px 14px 16px; opacity: 0; transform: translateY(10px); transition: opacity 0.2s, transform 0.5s var(--ease); }
	.open .in { opacity: 1; transform: none; transition-delay: 0.08s; }
</style>
