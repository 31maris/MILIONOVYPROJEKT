<script lang="ts">
	/* Značka: K jako pták, který klape zobákem. Klapne, když se najede na odkaz, ve kterém stojí. */
	let { size = 36 }: { size?: number } = $props();
</script>

<svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
	<path fill="var(--accent)" d="M0 15A15 15 0 0 1 30 15V64H8A8 8 0 0 1 0 56z" />
	<g class="eye"><circle cx="15" cy="16" r="8" fill="#fff" /><circle cx="17.500" cy="16" r="4" fill="var(--ink)" /></g>
	<path class="up" fill="var(--soft)" d="M33 30.500V22L49 3Q51.500 0 56 0H64Q64 21 48 30.500z" />
	<path class="down" fill="var(--accent)" d="M33 33.500H48Q64 43 64 64H56Q51.500 64 49 61L33 42z" />
</svg>

<style>
	svg { flex: none; overflow: visible; }
	.up, .down { transform-origin: 33px 32px; }
	.eye { transform-origin: 15px 16px; }
	:global(a:hover) .up { animation: clap 0.56s ease-in-out; --a: 17deg; }
	:global(a:hover) .down { animation: clap 0.56s ease-in-out; --a: -17deg; }
	:global(a:hover) .eye { animation: blink 0.56s; }
	@keyframes clap { 22%, 66% { transform: rotate(var(--a)); } 44%, 100% { transform: none; } }
	@keyframes blink { 60%, 100% { transform: none; } 75% { transform: scaleY(0.1); } }
</style>
