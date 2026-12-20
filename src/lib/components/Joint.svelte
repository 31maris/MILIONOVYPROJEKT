<script lang="ts">
	import type { Kind } from '../data';

	/* Každý druh nabídky má vlastní spoj: firma čep, projekt rybinu, člověk oblý zámek. */
	let { kind, joined = false, size = 72 }: { kind: Kind; joined?: boolean; size?: number } = $props();

	const tabs: Record<Kind, string> = {
		firma: 'C60 36 76 36 76 36 C76 36 76 64 76 64 C76 64 60 64 48 64',
		projekt: 'C48 42 76 28 76 28 C76 28 76 72 76 72 C76 72 48 58 48 58',
		clovek: 'C48 40 52 34 62 34 C71 34 78 41 78 50 C78 59 71 66 62 66 C52 66 48 60 48 60'
	};
	const entry: Record<Kind, number> = { firma: 36, projekt: 42, clovek: 40 };
	const exit: Record<Kind, number> = { firma: 64, projekt: 58, clovek: 60 };
	const left = $derived(`M0 14 C0 6 6 0 14 0 L48 0 L48 ${entry[kind]} ${tabs[kind]} L48 ${exit[kind]} L48 100 L14 100 C6 100 0 94 0 86 Z`);
	const right = 'M48 0 L96 0 C104 0 110 6 110 14 L110 86 C110 94 104 100 96 100 L48 100 Z';
	const uid = $props.id();
</script>

<svg class={["joint", { joined }]} viewBox="-2 0 130 100" width={size * 1.3} height={size} aria-hidden="true">
	<mask id="{uid}-m">
		<rect x="40" width="90" height="100" fill="#fff" />
		<path d={left} fill="#000" stroke="#000" stroke-width="3" />
	</mask>
	<g class="b"><path d={right} mask="url(#{uid}-m)" /></g>
	<path class="a" d={left} />
</svg>

<style>
	.joint { display: block; overflow: visible; flex: none; }
	.a { fill: var(--joint-a, var(--blue)); }
	.b { fill: var(--joint-b, var(--sky-2)); transform: translateX(17px); transition: transform 0.55s var(--spring); }
	.joined .b, :global(.joins:hover) .b, :global(.joins:focus-within) .b { transform: none; }
</style>
