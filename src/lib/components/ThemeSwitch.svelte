<script module lang="ts">
	/* Přepínač je v hlavičce i v menu na mobilu, oba sdílejí jeden stav. */
	const theme = $state({ mono: false });
</script>

<script lang="ts">
	import { flushSync, onMount } from 'svelte';

	let btn: HTMLButtonElement;
	onMount(() => {
		theme.mono = document.documentElement.dataset.theme === 'mono';
	});

	function apply() {
		flushSync(() => (theme.mono = !theme.mono));
		document.documentElement.dataset.theme = theme.mono ? 'mono' : 'blue';
		try {
			localStorage.setItem('klapni:theme', theme.mono ? 'mono' : 'blue');
		} catch {
			/* Bez úložiště platí volba jen do zavření stránky. */
		}
	}
	function toggle() {
		const root = document.documentElement;
		if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
		const r = btn.getBoundingClientRect();
		root.style.setProperty('--sx', `${r.left + r.width / 2}px`);
		root.style.setProperty('--sy', `${r.top + r.height / 2}px`);
		root.classList.add('theming');
		document.startViewTransition(apply).finished.finally(() => root.classList.remove('theming'));
	}
</script>

<button bind:this={btn} type="button" role="switch" aria-checked={theme.mono} aria-label="Černobílý vzhled" title={theme.mono ? 'Přepnout na modrou' : 'Přepnout na černobílou'} onclick={toggle}>
	<i class="b"></i><i class="k"></i>
</button>

<style>
	button { position: relative; display: flex; align-items: center; justify-content: space-between; width: 68px; height: 40px; padding: 0 10px; border-radius: 99px; background: var(--tint); flex: none; transition: background-color 0.2s; }
	button:hover { background: var(--tint-2); }
	button::before { content: ''; position: absolute; top: 4px; left: 4px; width: 32px; height: 32px; border-radius: 50%; background: #fff; transition: transform 0.45s var(--spring); }
	button[aria-checked='true']::before { transform: translateX(28px); }
	i { position: relative; width: 20px; height: 20px; border-radius: 50%; }
	.b { background: #0047ff; }
	.k { background: #1d1d1f; }
</style>
