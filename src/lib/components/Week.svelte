<script lang="ts">
	import { flip } from 'svelte/animate';
	import { cubicOut } from 'svelte/easing';
	import { fade } from 'svelte/transition';
	import { freeText, week, type Listing } from '../data';
	import { store } from '../store.svelte';
	import Logo from './Logo.svelte';

	const full = ['Pondělí', 'Úterý', 'Středa', 'Čtvrtek', 'Pátek', 'Sobota', 'Neděle'];
	const when = ['V pondělí', 'V úterý', 'Ve středu', 'Ve čtvrtek', 'V pátek', 'V sobotu', 'V neděli'];
	let day = $state(5);
	const on = (v: number) => store.all.filter((l) => l.days?.[day] === v);
	const groups = $derived<[string, Listing[]][]>([
		[`${when[day]} mají volno celý den`, on(2)],
		[`${when[day]} můžou část dne`, on(1)]
	]);
</script>

<section class="wrap" aria-labelledby="wh">
	<h2 id="wh">Kdy potřebuješ pomoct?</h2>
	<p class="sub">Vyber den. Ukážeme ti, kdo má čas.</p>

	<div class="days" style="--i:{day}" role="group" aria-label="Vyber den">
		<i aria-hidden="true"></i>
		{#each full as d, i (d)}
			<button type="button" aria-pressed={day === i} aria-label={d} onclick={() => (day = i)}><span class="l">{d}</span><span class="s">{week[i]}</span></button>
		{/each}
	</div>

	<div class="groups" aria-live="polite">
		{#each groups as [title, people], g (g)}
			{#if people.length}
				<div>
					<h3>{title}</h3>
					<ul>
						{#each people as p (p.id)}
							<li animate:flip={{ duration: 380, easing: cubicOut }} in:fade={{ duration: 260 }}>
								<Logo item={p} size={54} />
								<div><a href="/nabidka/{p.id}">{p.title}</a><p>{p.who}, {p.place}</p><p>Běžně: {freeText(p.days!)}</p></div>
								<strong>{p.pay}</strong>
							</li>
						{/each}
					</ul>
				</div>
			{/if}
		{/each}
	</div>
</section>

<style>
	section { padding-top: clamp(72px, 8vw, 112px); }
	.days { position: relative; display: grid; grid-template-columns: repeat(7, 1fr); margin-top: 26px; padding: 5px; border-radius: var(--r-m); background: var(--tint); }
	.days i { position: absolute; inset: 5px auto 5px 5px; width: calc((100% - 10px) / 7); border-radius: var(--r-s); background: var(--accent); transform: translateX(calc(var(--i) * 100%)); transition: transform 0.5s var(--ease); }
	button { position: relative; min-height: 54px; border-radius: var(--r-s); font-weight: 600; transition: color 0.25s; }
	button:hover { text-decoration: underline; text-underline-offset: 5px; }
	button[aria-pressed='true'] { color: #fff; text-decoration: none; }
	.s { display: none; }
	.groups { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr)); gap: 32px 48px; margin-top: 32px; min-height: 300px; align-content: start; }
	h3 { padding-bottom: 12px; border-bottom: 2px solid var(--ink); font-size: 1.15rem; letter-spacing: -0.01em; }
	li { position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 16px; align-items: center; padding: 16px 0; border-bottom: 1.5px solid var(--line); }
	a { font-weight: 650; text-decoration: none; line-height: 1.3; }
	a::after { content: ''; position: absolute; inset: 0; }
	li:hover a { text-decoration: underline; text-underline-offset: 4px; }
	p { color: var(--muted); line-height: 1.4; }
	.sub { line-height: 1.5; }
	strong { font-weight: 700; text-align: right; }
	@media (max-width: 860px) { .l { display: none; } .s { display: inline; } }
	@media (max-width: 560px) {
		.groups { min-height: 0; }
		li { grid-template-columns: auto minmax(0, 1fr); align-items: start; gap: 4px 14px; }
		li strong { grid-column: 2; text-align: left; }
	}
</style>
