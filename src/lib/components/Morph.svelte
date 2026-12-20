<script lang="ts">
	import { flushSync, type Snippet } from 'svelte';
	import Tool from './Tool.svelte';

	/*
	 * Tlačítko, které samo vyroste v panel a zase se smrskne. Je to pořád jeden prvek:
	 * popisek zůstává na místě, plus se otočí v křížek a mění se jen rozměry.
	 */
	let {
		label, short = '', value = '', tone = 'sky', width = 320, trade = '', fill = false, right = false, name = '', children
	}: {
		label: string; short?: string; value?: string; tone?: 'sky' | 'blue'; width?: number; trade?: string;
		/** Roztáhnout na šířku rodiče. */
		fill?: boolean;
		/** Růst doleva, když tlačítko stojí u pravého okraje. */
		right?: boolean;
		/** view-transition-name, když se panel má přelít do další stránky. */
		name?: string;
		children: Snippet<[() => void]>;
	} = $props();

	let open = $state(false);
	/** Prvek je vytažený nad stránku (otevřený, nebo se právě zavírá). */
	let live = $state(false);
	let inner = $state(0);
	let root: HTMLElement;
	let box: HTMLElement;
	let head: HTMLButtonElement;
	let anim: Animation | undefined;
	const uid = $props.id();

	const timing = () => ({
		duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 480,
		easing: 'cubic-bezier(0.3, 0.95, 0.25, 1)'
	});
	const frame = (r: DOMRect, slot: DOMRect) => ({ width: `${r.width}px`, height: `${r.height}px`, left: `${r.left - slot.left}px` });

	function hold(r: DOMRect) {
		if (!fill) root.style.width = `${r.width}px`;
		root.style.height = `${r.height}px`;
	}
	function release() {
		root.style.width = root.style.height = box.style.width = box.style.left = '';
	}

	function show() {
		const from = box.getBoundingClientRect();
		if (!live) hold(from);
		anim?.cancel();
		const slot = root.getBoundingClientRect();
		const vw = document.documentElement.clientWidth;
		inner = Math.min(Math.max(width, slot.width), vw - 24);
		flushSync(() => (open = live = true));
		box.style.width = `${inner}px`;
		box.style.left = `${Math.max(12 - slot.left, Math.min(right ? slot.width - inner : 0, vw - 12 - slot.left - inner))}px`;
		anim = box.animate([frame(from, slot), frame(box.getBoundingClientRect(), slot)], timing());
	}

	function close(focus = true) {
		if (!open) return;
		if (focus) head.focus({ preventScroll: true });
		const from = box.getBoundingClientRect();
		const was = root.getBoundingClientRect();
		anim?.cancel();
		/* Nový popisek může být jinak dlouhý, proto se cílová velikost změří až teď. */
		flushSync(() => (open = live = false));
		release();
		const to = box.getBoundingClientRect();
		flushSync(() => (live = true));
		hold(to);
		if (!fill) root.animate([{ width: `${was.width}px` }, { width: `${to.width}px` }], timing());
		const slot = { left: to.left } as DOMRect;
		const a = (anim = box.animate([{ ...frame(from, was) }, frame(to, slot)], timing()));
		a.onfinish = () => {
			if (anim !== a || open) return;
			live = false;
			release();
		};
	}
</script>

<svelte:window
	onpointerdown={(e) => open && !root.contains(e.target as Node) && close(false)}
	onkeydown={(e) => e.key === 'Escape' && close()}
/>

<div
	class={['morph', tone, { open, live, fill, tight: short, set: value && !open }]} bind:this={root} role="presentation"
	onfocusout={(e) => open && e.relatedTarget && !root.contains(e.relatedTarget as Node) && close(false)}
>
	<div class="box" bind:this={box} style:view-transition-name={name || null}>
		<button bind:this={head} class="head" type="button" aria-expanded={open} aria-controls={uid} onclick={() => (open ? close() : show())}>
			<span class="v">
				{#if trade}{#key trade}<i><Tool {trade} size={26} shadow={false} /></i>{/key}{/if}
				{#if short && !value}<span class="full">{label}</span><span class="short">{short}</span>{:else}{value || label}{/if}
			</span>
			<svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>
		</button>
		<div class="body" id={uid} hidden={!live} inert={!open} style:width="{inner}px">{@render children(() => close())}</div>
	</div>
</div>

<style>
	.morph { position: relative; display: inline-block; --bg: var(--tint); --fg: var(--ink); }
	.fill { display: block; width: 100%; }
	.blue, .set { --bg: var(--accent); --fg: #fff; }
	.fill.sky.set { --bg: var(--tint-2); --fg: var(--ink); }
	.live { z-index: 20; }
	.box {
		background: var(--bg); color: var(--fg); border-radius: var(--r-b); overflow: hidden;
		transition: background-color 0.35s, color 0.25s, box-shadow 0.45s, border-radius 0.45s;
	}
	.live .box { position: absolute; top: 0; }
	.open .box { border-radius: var(--r-l); box-shadow: 0 18px 50px var(--shade); }
	.morph:not(.open) .box:hover { background: color-mix(in srgb, var(--bg) 88%, var(--ink)); }
	.box:has(> .head:focus-visible) { outline: 3px solid var(--accent); outline-offset: 3px; }
	.head { display: flex; align-items: center; justify-content: space-between; gap: 14px; width: 100%; height: 52px; padding: 0 18px; font-weight: 600; white-space: nowrap; outline: 0; }
	.v { display: flex; align-items: center; gap: 10px; }
	.v i { animation: drop 0.5s var(--spring); }
	@keyframes drop { from { transform: translateY(-26px) rotate(-14deg); opacity: 0; } }
	.head svg { flex: none; transition: transform 0.48s var(--ease); }
	.open .head svg { transform: rotate(135deg) scale(1.15); }
	.body { padding: 2px 12px 14px; opacity: 0; transform: translateY(-8px); transition: opacity 0.18s, transform 0.45s var(--ease); }
	.open .body { opacity: 1; transform: none; transition-duration: 0.3s, 0.5s; transition-delay: 0.07s; }
	@starting-style { .open .body { opacity: 0; transform: translateY(-8px); } }
	.short { display: none; }
	@media (max-width: 720px) { .full { display: none; } .short { display: inline; } .tight .head { height: 46px; padding: 0 13px; gap: 8px; } }
</style>
