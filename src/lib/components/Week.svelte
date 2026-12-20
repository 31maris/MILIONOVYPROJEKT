<script lang="ts">
	import { flip } from 'svelte/animate';
	import { cubicOut } from 'svelte/easing';
	import { fade } from 'svelte/transition';
	import { week } from '../data';
	import { store } from '../store.svelte';
	import Tool from './Tool.svelte';

	const full = ['pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota', 'neděle'];
	const words = ['nemá čas', 'část dne', 'celý den'];
	let day = $state(-1);
	const people = $derived(
		store.all.filter((l) => l.days && (day < 0 || l.days[day] > 0)).sort((a, b) => (day < 0 ? 0 : b.days![day] - a.days![day]))
	);
</script>

<section class="wrap" aria-labelledby="wh">
	<h2 id="wh">Kdo má kdy volno</h2>
	<p class="sub">Běžný týden lidí, kteří se nabízejí. Klikni na den a zůstanou jen ti, co ten den můžou.</p>

	<div class="table">
		<div class="row head" role="group" aria-label="Vyber den">
			<p aria-live="polite">{day < 0 ? 'Celý týden' : `V ${['pondělí', 'úterý', 'středu', 'čtvrtek', 'pátek', 'sobotu', 'neděli'][day]}`}</p>
			<div class="days">
				{#each week as d, i (d)}
					<button type="button" aria-pressed={day === i} aria-label={full[i]} onclick={() => (day = day === i ? -1 : i)}>{d}</button>
				{/each}
			</div>
		</div>
		<ul>
			{#each people as p (p.id)}
				<li class="row lifts" animate:flip={{ duration: 420, easing: cubicOut }} transition:fade={{ duration: 180 }}>
					<div class="who">
						<span class="pic"><Tool trade={p.trade} size={34} shadow={false} /></span>
						<div><a href="/nabidka/{p.id}">{p.who}</a><p>{p.title}</p></div>
					</div>
					<div class="days">
						{#each p.days! as v, i (i)}<i class={['v' + v, day === i && 'now']}><span>{full[i]}: {words[v]}</span></i>{/each}
					</div>
					<p class="pay">{p.pay}<span>{p.place}</span></p>
				</li>
			{/each}
		</ul>
		<p class="key"><i class="v2"></i> celý den <i class="v1"></i> část dne <i class="v0"></i> nemá čas</p>
	</div>
</section>

<style>
	section { padding-top: clamp(72px, 8vw, 112px); }
	.table { margin-top: 26px; border: 1.5px solid var(--line); border-radius: var(--r-l); padding: 8px; }
	.row { position: relative; display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(300px, 1fr) 150px; gap: 12px 28px; align-items: center; padding: 11px 16px; border-radius: var(--r-m); transition: background-color 0.2s; }
	li.row:hover { background: var(--tint); }
	.head p { font-weight: 650; }
	.days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; }
	.days button { min-height: 44px; border-radius: 99px; font-weight: 600; background: var(--tint); transition: background-color 0.2s, border-radius 0.35s var(--ease); }
	.days button:hover { background: var(--tint-2); border-radius: 12px; }
	.days button[aria-pressed='true'] { background: var(--ink); color: #fff; border-radius: 12px; }
	.who { display: flex; align-items: center; gap: 16px; min-width: 0; }
	.pic { display: grid; place-items: center; width: 54px; height: 54px; flex: none; border-radius: 16px; background: var(--tint); transition: background-color 0.2s; }
	li:hover .pic { background: #fff; }
	.who a { font-weight: 650; text-decoration: none; }
	.who a::after { content: ''; position: absolute; inset: 0; border-radius: var(--r-m); }
	.who p { color: var(--muted); font-size: 0.94rem; line-height: 1.35; }
	i { display: block; height: 30px; border-radius: 9px; transition: transform 0.3s var(--spring); }
	i span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
	.v2 { background: var(--accent); }
	.v1 { background: linear-gradient(to top, var(--accent) 50%, var(--tint-2) 50%); }
	.v0 { background: none; border: 1.5px solid var(--line); }
	.now { transform: scaleY(1.22); }
	.pay { font-weight: 700; text-align: right; line-height: 1.35; }
	.pay span { display: block; font-weight: 400; color: var(--muted); font-size: 0.94rem; }
	.key { display: flex; align-items: center; gap: 8px; padding: 12px 16px 8px; color: var(--muted); font-size: 0.9rem; }
	.key i { width: 16px; height: 16px; border-radius: 5px; }
	.key i:not(:first-child) { margin-left: 12px; }
	@media (max-width: 860px) {
		.row { grid-template-columns: minmax(0, 1fr) auto; padding: 14px 10px; }
		.days { grid-column: 1 / -1; order: 3; }
		.pay { max-width: 110px; }
	}
</style>
