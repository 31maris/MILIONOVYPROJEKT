<script lang="ts">
	/* Jedno nářadí = jeden obor. Pod nářadím je jeho stín, jako na dílenské stěně. */
	let { trade, size = 96, shadow = true }: { trade: string; size?: number; shadow?: boolean } = $props();
</script>

{#snippet art()}
	{#if trade === 'Stavba'}
		<rect class="b" x="41" y="5" width="14" height="31" rx="7" /><path class="lb" d="M48 35v12" stroke-width="6" />
		<path class="a" d="M26 45h44q6 0 3 6L52 88q-4 6-8 0L23 51q-3-6 3-6z" />
	{:else if trade === 'Elektro'}
		<path class="lb" d="M48 68v8q0 13 13 13h17" stroke-width="6" />
		<rect class="c" x="33" y="10" width="7" height="26" rx="3" /><rect class="c" x="56" y="10" width="7" height="26" rx="3" />
		<path class="a" d="M28 40h40v13a20 20 0 0 1-40 0z" /><rect class="b" x="23" y="32" width="50" height="12" rx="5" />
	{:else if trade === 'Voda a topení'}
		<rect class="a" x="39" y="34" width="18" height="58" rx="9" /><circle class="c" cx="48" cy="82" r="4" />
		<path class="b" d="M25 12q0-6 6-3l8 5v12h18V14l8-5q6-3 6 3v14q0 18-23 18T25 26z" />
	{:else if trade === 'Dřevo'}
		<path class="a" d="M30 31l60 12q3 1 3 4v7l-6 5-6-5-6 6-6-5-6 6-6-5-6 6-6-5-6 6-9-5z" />
		<path class="b" fill-rule="evenodd" d="M12 27h17q5 0 5 5l3 30q1 9-9 10-22 2-23-22-1-23 7-23zm4 13q-3 0-2 9 1 10 9 9 3 0 3-4l-1-10q0-4-4-4z" />
	{:else if trade === 'Kov'}
		<rect class="b" x="42" y="28" width="13" height="64" rx="6" />
		<path class="a" d="M20 12h44q17 0 22 18 1 4-4 3-12-4-20 1H20q-5 0-5-5V17q0-5 5-5z" /><rect class="c" x="15" y="12" width="9" height="22" rx="4" />
	{:else if trade === 'Zahrada'}
		<rect class="b" x="44" y="14" width="8" height="46" /><path class="lb" d="M36 8h24l-8 12h-8z" stroke-width="6" />
		<path class="a" d="M33 50h30q4 0 4 4v15q0 14-16 23-3 2-6 0-16-9-16-23V54q0-4 4-4z" /><path class="lc" d="M48 58v17" stroke-width="4" />
	{:else if trade === 'Sklad'}
		<path class="b" d="M25 15h46q3 0 4 2l10 19H11l10-19q1-2 4-2z" /><path class="a" d="M11 35h74v45q0 6-6 6H17q-6 0-6-6z" />
		<path class="c" d="M41 15h14l2 20v15H39V35z" />
	{:else if trade === 'Výroba'}
		{#each [0, 45, 90, 135] as r (r)}<rect class="a" x="41" y="8" width="14" height="80" rx="4" transform="rotate({r} 48 48)" />{/each}
		<circle class="a" cx="48" cy="48" r="30" /><circle class="b" cx="48" cy="48" r="19" /><circle class="c" cx="48" cy="48" r="8" />
	{:else if trade === 'Stěhování'}
		<path class="lb" d="M16 10h10l15 66h42" stroke-width="7" />
		<rect class="a" x="39" y="27" width="38" height="40" rx="5" transform="rotate(-12 58 47)" /><circle class="a" cx="40" cy="81" r="11" /><circle class="c" cx="40" cy="81" r="4" />
	{:else if trade === 'Úklid'}
		<rect class="b" x="44" y="4" width="8" height="46" rx="4" /><path class="a" d="M33 52h30l11 33q2 6-4 6H26q-6 0-4-6z" />
		<path class="lc" d="M39 70l-3 20M48 70v20M57 70l3 20" stroke-width="3" /><rect class="c" x="30" y="46" width="36" height="11" rx="5" />
	{:else if trade === 'Gastro'}
		<path class="lb" d="M58 40l27-28" stroke-width="11" /><circle class="a" cx="38" cy="58" r="31" /><circle class="c" cx="38" cy="58" r="22" />
		<path class="la" d="M25 56q3-11 13-12" stroke-width="4" />
	{:else}
		<path class="b" d="M27 55l7 26q1 5 6 5h5q5 0 4-5l-5-22z" /><path class="a" d="M22 36l46-21v60L22 58z" />
		<rect class="b" x="10" y="35" width="17" height="24" rx="7" /><rect class="c" x="65" y="10" width="9" height="70" rx="4" /><path class="la" d="M83 34q7 11 0 22" stroke-width="5" />
	{/if}
{/snippet}

<svg class="tool" viewBox="0 0 96 96" width={size} height={size} aria-hidden="true">
	{#if shadow}<g class="sh" transform="translate(4 5)">{@render art()}</g>{/if}
	<g class="it">{@render art()}</g>
</svg>

<style>
	.tool { display: block; overflow: visible; flex: none; }
	.a { fill: var(--t1, var(--accent)); }
	.b { fill: var(--t2, var(--ink)); }
	.c { fill: var(--t3, var(--soft)); }
	.la, .lb, .lc { fill: none; stroke-linecap: round; stroke-linejoin: round; }
	.la { stroke: var(--t1, var(--accent)); }
	.lb { stroke: var(--t2, var(--ink)); }
	.lc { stroke: var(--t3, var(--soft)); }
	.sh { --t1: var(--ts); --t2: var(--ts); --t3: var(--ts); }
	.it { transform-origin: 48px 10px; transition: transform 0.45s var(--spring), opacity 0.25s; }
	:global(.lifts:hover) .it { transform: translate(-3px, -5px) rotate(-5deg); }
	:global(.taken) .it { transform: translateY(-34px) scale(0.7); opacity: 0; }
</style>
