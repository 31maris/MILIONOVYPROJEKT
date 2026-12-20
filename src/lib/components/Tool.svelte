<script lang="ts">
	/* Jedno nářadí = jeden obor, ve skutečných barvách. Pod ním je stín jako na dílenské stěně. */
	let { trade, size = 96, shadow = true }: { trade: string; size?: number; shadow?: boolean } = $props();

	const steel = '#bcc7d3', steelDark = '#8290a1', steelLight = '#eef2f6';
	const wood = '#cf8f4e', woodDark = '#a5682f', black = '#2a2e35';
	const red = '#e23b2e', redDark = '#b3261c', yellow = '#ffc62b', yellowDark = '#e09c0c';
	const card = '#d8a066', cardDark = '#b47c42', cardLight = '#ecc08d';
</script>

{#snippet art()}
	{#if trade === 'Stavba'}
		<path d="M48 35v12" fill="none" stroke={steelDark} stroke-width="6" />
		<rect x="41" y="5" width="14" height="31" rx="7" fill={wood} /><rect x="49" y="7" width="4" height="27" rx="2" fill={woodDark} /><rect x="41" y="29" width="14" height="7" rx="2" fill={steelDark} />
		<path d="M26 45h44q6 0 3 6L52 88q-4 6-8 0L23 51q-3-6 3-6z" fill={steel} /><path d="M48 45h22q6 0 3 6L52 88q-2 3-4 3z" fill={steelDark} />
	{:else if trade === 'Elektro'}
		<path d="M48 68v8q0 13 13 13h17" fill="none" stroke={black} stroke-width="6" />
		<rect x="33" y="10" width="7" height="26" rx="3" fill={yellowDark} /><rect x="56" y="10" width="7" height="26" rx="3" fill={yellowDark} /><rect x="33" y="10" width="3" height="26" rx="1.5" fill={yellow} /><rect x="56" y="10" width="3" height="26" rx="1.5" fill={yellow} />
		<path d="M28 40h40v13a20 20 0 0 1-40 0z" fill="#fff" /><path d="M54 40h14v13a20 20 0 0 1-14 19z" fill="#b4c0cd" />
		<rect x="23" y="32" width="50" height="12" rx="5" fill={red} /><rect x="54" y="32" width="19" height="12" rx="5" fill={redDark} />
	{:else if trade === 'Voda a topení'}
		<path d="M25 12q0-6 6-3l8 5v12h18V14l8-5q6-3 6 3v14q0 18-23 18T25 26z" fill={steel} /><path d="M57 26V14l8-5q6-3 6 3v14q0 18-23 18V26z" fill={steelDark} />
		<rect x="39" y="40" width="18" height="52" rx="9" fill={red} /><rect x="50" y="42" width="7" height="48" rx="3.5" fill={redDark} /><circle cx="48" cy="82" r="4" fill={steelLight} />
	{:else if trade === 'Dřevo'}
		<path d="M30 31l60 12q3 1 3 4v7l-6 5-6-5-6 6-6-5-6 6-6-5-6 6-6-5-6 6-9-5z" fill={steel} /><path d="M30 31l60 12q3 1 3 4l-61-9z" fill={steelLight} />
		<path fill-rule="evenodd" d="M12 27h17q5 0 5 5l3 30q1 9-9 10-22 2-23-22-1-23 7-23zm4 13q-3 0-2 9 1 10 9 9 3 0 3-4l-1-10q0-4-4-4z" fill={wood} />
		<circle cx="30" cy="35" r="2.4" fill={yellow} /><circle cx="32" cy="60" r="2.4" fill={yellow} />
	{:else if trade === 'Kov'}
		<rect x="42" y="28" width="13" height="64" rx="6" fill={wood} /><rect x="50" y="30" width="5" height="60" rx="2.5" fill={woodDark} /><rect x="41" y="66" width="15" height="26" rx="6" fill={red} />
		<path d="M20 12h44q17 0 22 18 1 4-4 3-12-4-20 1H20q-5 0-5-5V17q0-5 5-5z" fill={steel} /><path d="M15 24h66q4 3 5 6 1 4-4 3-12-4-20 1H20q-5 0-5-5z" fill={steelDark} /><rect x="13" y="11" width="10" height="24" rx="4" fill={steelLight} />
	{:else if trade === 'Zahrada'}
		<rect x="44" y="14" width="8" height="46" fill={wood} /><rect x="49" y="18" width="3" height="40" fill={woodDark} /><path d="M36 8h24l-8 12h-8z" fill="none" stroke={black} stroke-width="6" />
		<path d="M33 50h30q4 0 4 4v15q0 14-16 23-3 2-6 0-16-9-16-23V54q0-4 4-4z" fill="#37a35b" /><path d="M48 50h15q4 0 4 4v15q0 14-16 23-1.5 1-3 1z" fill="#27804a" /><path d="M48 56v19" fill="none" stroke="#1d6338" stroke-width="4" />
	{:else if trade === 'Sklad'}
		<path d="M25 15h46q3 0 4 2l10 19H11l10-19q1-2 4-2z" fill={cardLight} /><path d="M11 35h74v45q0 6-6 6H17q-6 0-6-6z" fill={card} /><path d="M61 35h24v45q0 6-6 6H61z" fill={cardDark} />
		<path d="M41 15h14l2 20v15H39V35z" fill="#f7e6c8" /><rect x="19" y="68" width="20" height="10" rx="2" fill="#fff" />
	{:else if trade === 'Výroba'}
		{#each [0, 45, 90, 135] as r (r)}<rect x="41" y="8" width="14" height="80" rx="4" transform="rotate({r} 48 48)" fill={steelDark} />{/each}
		<circle cx="48" cy="48" r="30" fill={steel} /><circle cx="48" cy="48" r="19" fill={yellow} /><circle cx="48" cy="48" r="8" fill={black} />
	{:else if trade === 'Stěhování'}
		<path d="M16 10h10l15 66h42" fill="none" stroke={red} stroke-width="7" />
		<g transform="rotate(-12 58 47)"><rect x="39" y="27" width="38" height="40" rx="4" fill={card} /><rect x="64" y="27" width="13" height="40" rx="4" fill={cardDark} /><rect x="53" y="27" width="9" height="16" fill="#f7e6c8" /></g>
		<circle cx="40" cy="81" r="11" fill={black} /><circle cx="40" cy="81" r="4.5" fill={steel} />
	{:else if trade === 'Úklid'}
		<rect x="44" y="4" width="8" height="46" rx="4" fill="#2aa7c9" /><path d="M33 52h30l11 33q2 6-4 6H26q-6 0-4-6z" fill={yellow} />
		<path d="M39 64l-5 26M48 64v26M57 64l5 26" fill="none" stroke={yellowDark} stroke-width="3" /><rect x="30" y="46" width="36" height="11" rx="5" fill={red} />
	{:else if trade === 'Gastro'}
		<path d="M58 40l27-28" fill="none" stroke={wood} stroke-width="11" /><circle cx="38" cy="58" r="31" fill="#5a636f" /><circle cx="38" cy="58" r="25" fill={black} />
		<path d="M25 49q6-9 16-6 13 1 13 13 1 14-13 16-9 2-13-5-10-6-3-18z" fill="#fff" /><circle cx="39" cy="57" r="8" fill={yellow} />
	{:else if trade === 'Autoservis'}
		<path d="M24 43l9-17q2-4 7-4h18q5 0 8 4l11 17z" fill={redDark} /><path d="M32 42l6-11q1-3 5-3h4v14zM52 28h5q4 0 6 3l7 11H52z" fill="#dff1fb" />
		<path d="M14 42h64q9 2 9 12v9q0 5-5 5H13q-6 0-6-6V50q0-8 7-8z" fill={red} /><rect x="79" y="49" width="8" height="8" rx="3" fill={yellow} /><rect x="7" y="61" width="80" height="7" rx="3" fill={redDark} />
		<circle cx="27" cy="68" r="12" fill={black} /><circle cx="27" cy="68" r="5.5" fill={steelLight} /><circle cx="67" cy="68" r="12" fill={black} /><circle cx="67" cy="68" r="5.5" fill={steelLight} />
	{:else if trade === 'Nehty'}
		<path d="M41 8q0-4 4-4h6q4 0 4 4l3 36H38z" fill={black} /><path d="M51 4q4 0 4 4l3 36h-7z" fill="#4a505b" /><rect x="35" y="41" width="26" height="8" rx="3" fill={steel} />
		<path d="M34 48h28q14 6 14 20v12q0 12-12 12H32q-12 0-12-12V68q0-14 14-20z" fill="#f0528f" /><path d="M58 48h4q14 6 14 20v12q0 12-12 12h-8q8-3 8-14V68q0-13-6-20z" fill="#c22e69" /><path d="M30 66v12" fill="none" stroke="#ffc1d8" stroke-width="6" />
	{:else}
		<path d="M27 55l7 26q1 5 6 5h5q5 0 4-5l-5-22z" fill={black} /><path d="M22 36l46-21v60L22 58z" fill="#fff" /><path d="M22 47h46v28L22 58z" fill="#b4c0cd" />
		<rect x="10" y="35" width="17" height="24" rx="7" fill={black} /><rect x="65" y="10" width="9" height="70" rx="4" fill={red} /><path d="M83 34q7 11 0 22" fill="none" stroke={yellow} stroke-width="5" />
	{/if}
{/snippet}

<svg class="tool" viewBox="0 0 96 96" width={size} height={size} aria-hidden="true">
	{#if shadow}<g class="sh" transform="translate(4 5)">{@render art()}</g>{/if}
	<g class="it">{@render art()}</g>
</svg>

<style>
	.tool { display: block; overflow: visible; flex: none; }
	.tool [stroke] { stroke-linecap: round; stroke-linejoin: round; }
	.sh [fill]:not([stroke]) { fill: var(--ts); }
	.sh [stroke] { stroke: var(--ts); }
	.it { transform-origin: 48px 10px; transition: transform 0.45s var(--spring), opacity 0.25s; }
	:global(.lifts:hover) .it { transform: translate(-3px, -5px) rotate(-5deg); }
	:global(.taken) .it { transform: translateY(-34px) scale(0.7); opacity: 0; }
</style>
