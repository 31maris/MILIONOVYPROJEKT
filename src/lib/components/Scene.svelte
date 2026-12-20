<script lang="ts">
	import type { Listing } from '../data';

	/* Stavba složená z dílů. Co má udělat chybějící člověk, je jen obrys. */
	let { item, hot = -1 }: { item: Listing; hot?: number } = $props();
	const cls = (i: number) => ['part', !item.crew?.[i]?.have && 'miss', hot === i && 'hot'];
	const missing = $derived(item.crew?.filter((c) => !c.have).map((c) => c.does).join(', '));
</script>

<svg style="--c:{item.color}" viewBox="0 0 480 320" role="img" aria-label="Nákres projektu. Zatím chybí: {missing}.">
	<rect class="ground" x="20" y="292" width="440" height="6" rx="3" />
	{#if item.scene === 'dum'}
		<g class={cls(1)} style="--i:1">
			<path class="t" d="M64 124 300 58q5-1 9 1l106 48q6 3 6 9v8z" /><rect class="m" x="88" y="124" width="312" height="122" />
			<rect class="d" x="122" y="152" width="52" height="94" rx="4" />
		</g>
		<g class={cls(0)} style="--i:0">
			<rect class="d" x="66" y="246" width="356" height="14" rx="5" /><path class="dl" d="M420 253h38" stroke-width="8" />
			<circle class="d" cx="206" cy="274" r="20" /><circle class="d" cx="256" cy="274" r="20" /><circle class="t" cx="206" cy="274" r="7" /><circle class="t" cx="256" cy="274" r="7" />
		</g>
		<g class={cls(2)} style="--i:2">
			<path class="dl" d="M246 124v22" stroke-width="3" /><path class="d" d="M234 146h24l7 14h-38z" /><circle class="w" cx="246" cy="165" r="7" />
		</g>
		<g class={cls(3)} style="--i:3">
			<rect class="d" x="330" y="146" width="40" height="62" rx="14" /><path class="dl" d="M340 208v28h-24M360 208v44" stroke-width="6" />
		</g>
	{:else if item.scene === 'dilna'}
		<g class={cls(0)} style="--i:0">
			<rect class="s" x="48" y="60" width="384" height="232" rx="6" />
			{#each [[70, 92], [128, 92], [99, 118], [340, 190], [378, 216], [356, 242], [66, 226], [104, 252]] as [x, y] (`${x}-${y}`)}<rect class="m" {x} {y} width="44" height="16" rx="3" />{/each}
		</g>
		<g class={cls(1)} style="--i:1">
			{#each [150, 262] as x (x)}<path class="dl" d="M{x} 60v34" stroke-width="3" /><path class="d" d="M{x - 13} 94h26l12 20h-50z" /><circle class="w" cx={x} cy="120" r="8" />{/each}
		</g>
		<g class={cls(2)} style="--i:2">
			<path class="dl" d="M330 108v184M418 108v184" stroke-width="7" /><path class="dl" d="M330 138h88M330 192h88M330 246h88" stroke-width="7" />
			<rect class="t" x="342" y="112" width="30" height="22" rx="3" /><rect class="w" x="378" y="160" width="28" height="28" rx="3" /><rect class="t" x="346" y="216" width="46" height="26" rx="3" />
		</g>
		<g class={cls(3)} style="--i:3">
			<rect class="t" x="92" y="198" width="204" height="18" rx="4" /><rect class="t" x="108" y="216" width="16" height="76" /><rect class="t" x="264" y="216" width="16" height="76" /><rect class="m" x="124" y="256" width="140" height="10" />
			<rect class="d" x="112" y="176" width="34" height="22" rx="3" /><rect class="m" x="186" y="184" width="84" height="14" rx="3" />
		</g>
	{:else}
		<g class={cls(0)} style="--i:0">
			<path class="dl" d="M92 292V64h296v228M92 86h296" stroke-width="8" />
			{#each [150, 210, 270, 330] as x (x)}<path class="t" d="M{x - 9} 90h18l8 24h-34z" /><circle class="w" cx={x} cy="116" r="6" />{/each}
		</g>
		<g class={cls(1)} style="--i:1">
			{#each [112, 324] as x (x)}<rect class="d" {x} y="140" width="44" height="76" rx="5" /><circle class="t" cx={x + 22} cy="160" r="9" /><circle class="t" cx={x + 22} cy="192" r="14" />{/each}
		</g>
		<g class={cls(2)} style="--i:2">
			<rect class="t" x="100" y="216" width="280" height="16" rx="3" /><rect class="m" x="112" y="232" width="256" height="60" />
			<path class="t" d="M216 292v-15h12v-15h12v-15h36v45z" />
		</g>
		<g class={cls(3)} style="--i:3">
			{#each [28, 48, 68, 398, 418, 438] as x (x)}<rect class="m" {x} y="240" width="12" height="52" rx="4" />{/each}
			<rect class="t" x="24" y="254" width="60" height="8" rx="3" /><rect class="t" x="394" y="254" width="60" height="8" rx="3" />
		</g>
	{/if}
</svg>

<style>
	svg { display: block; width: 100%; height: auto; overflow: visible; }
	.ground { fill: var(--tint-2); }
	.t { fill: var(--c); } .m { fill: color-mix(in srgb, var(--c) 52%, #fff); } .d { fill: #2a2e35; } .w { fill: #ffe9a3; } .s { fill: color-mix(in srgb, var(--c) 14%, #fff); }
	.dl { fill: none; stroke: #2a2e35; stroke-linecap: round; stroke-linejoin: round; }
	.part { animation: place 0.6s var(--spring) backwards; animation-delay: calc(var(--i) * 90ms); }
	.part > :global(*) { transition: fill 0.35s, stroke 0.35s; }
	@keyframes place { from { transform: translateY(-34px); opacity: 0; } }
	.miss :is(.t, .m, .d, .w) { fill: #fff; stroke: var(--accent); stroke-width: 2.5; stroke-dasharray: 7 6; stroke-linecap: round; }
	.miss .dl { stroke: var(--soft); stroke-dasharray: 7 11; }
	.miss.hot :is(.t, .m, .d, .w) { fill: var(--tint-2); stroke-dasharray: none; }
	.miss.hot .dl { stroke: var(--accent); }
</style>
