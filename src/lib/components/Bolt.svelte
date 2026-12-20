<script lang="ts">
	/* Hlava šroubku. Číslo turn říká, o kolik stupňů je utažená. */
	let { size = 22, turn = 0 }: { size?: number; turn?: number } = $props();
</script>

<svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" style="--turn:{turn}deg">
	<path d="M24 3l18 10.5v21L24 45 6 34.5v-21z" fill="#e09c0c" stroke="#e09c0c" stroke-width="3" stroke-linejoin="round" />
	<circle cx="24" cy="24" r="16.5" fill="#ffc62b" />
	<path d="M12 18a14 14 0 0 1 12-8" fill="none" stroke="#ffe694" stroke-width="3" stroke-linecap="round" />
	<path d="M24 16v16M16 24h16" stroke="#7a4b00" stroke-width="5.5" stroke-linecap="round" />
</svg>

<style>
	svg { display: block; flex: none; transform: rotate(var(--turn)); transition: transform 0.9s var(--ease); }
</style>
