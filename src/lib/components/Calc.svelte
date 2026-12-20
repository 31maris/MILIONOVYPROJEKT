<script lang="ts">
	import { cubicOut } from 'svelte/easing';
	import { Tween } from 'svelte/motion';

	let rate = $state(350);
	let hours = $state(24);
	let people = $state(2);
	let material = $state(6000);
	const work = $derived(rate * hours * people);
	const total = Tween.of(() => work + material, { duration: 350, easing: cubicOut });
	const czk = (n: number) => `${Math.round(n).toLocaleString('cs-CZ')} Kč`;
	const days = $derived(Math.ceil(hours / 8));
	const dayWord = $derived(days === 1 ? 'den' : days < 5 ? 'dny' : 'dní');
</script>

{#snippet slider(label: string, out: string, min: number, max: number, step: number, get: () => number, set: (n: number) => void)}
	<label>
		<span>{label}<output>{out}</output></span>
		<input type="range" {min} {max} {step} bind:value={get, set} style="--p:{((get() - min) / (max - min)) * 100}%" />
	</label>
{/snippet}

<section class="band" aria-labelledby="ch">
	<div class="wrap cols">
		<div>
			<h2 id="ch">Kolik si říct za zakázku</h2>
			<p class="sub">Posuň hodnoty a hned vidíš, na kolik práce vyjde. Hodí se, když cenu navrhuješ i když ji dostaneš.</p>
			<div class="form">
				{@render slider('Sazba na osobu', `${rate} Kč/h`, 150, 1000, 10, () => rate, (n) => (rate = n))}
				{@render slider('Čas', `${hours} h`, 1, 160, 1, () => hours, (n) => (hours = n))}
				{@render slider('Lidí', `${people}`, 1, 10, 1, () => people, (n) => (people = n))}
				{@render slider('Materiál a doprava', czk(material), 0, 60000, 500, () => material, (n) => (material = n))}
			</div>
		</div>
		<div class="slip">
			<p class="h">Rozpočet</p>
			<dl>
				<div><dt>Práce ({people} × {hours} h × {rate} Kč)</dt><dd>{czk(work)}</dd></div>
				<div><dt>Materiál a doprava</dt><dd>{czk(material)}</dd></div>
				<div><dt>Při osmi hodinách denně</dt><dd>{days} {dayWord}</dd></div>
			</dl>
			<p class="sum"><span>Celkem</span><strong>{czk(total.current)}</strong></p>
			<a class="btn" href="/pridat?odmena={encodeURIComponent(`${(work + material).toLocaleString('cs-CZ')} Kč za zakázku`)}">Přidat nabídku s touto cenou</a>
			<p class="note">Orientační součet bez daní a odvodů.</p>
		</div>
	</div>
</section>

<style>
	.cols { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 32px clamp(32px, 6vw, 88px); align-items: center; }
	.form { display: grid; gap: 22px; margin-top: 30px; }
	label { display: grid; gap: 6px; font-weight: 600; }
	label span { display: flex; justify-content: space-between; }
	output { color: var(--accent); font-weight: 700; }
	input { appearance: none; width: 100%; height: 32px; background: none; cursor: pointer; border-radius: 99px; }
	input::-webkit-slider-runnable-track { height: 10px; border-radius: 99px; background: linear-gradient(to right, var(--accent) var(--p), #fff var(--p)); }
	input::-moz-range-track { height: 10px; border-radius: 99px; background: linear-gradient(to right, var(--accent) var(--p), #fff var(--p)); }
	input::-webkit-slider-thumb { appearance: none; width: 28px; height: 28px; margin-top: -9px; border-radius: 50%; background: var(--accent); border: 5px solid #fff; transition: transform 0.2s; }
	input::-moz-range-thumb { width: 18px; height: 18px; border-radius: 50%; background: var(--accent); border: 5px solid #fff; }
	input:active::-webkit-slider-thumb { transform: scale(1.2); }
	/* Účtenka s vykousnutým okrajem */
	.slip { padding: 30px 28px 36px; background: #fff; border-radius: var(--r-m) var(--r-m) 0 0; mask: conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 20px 100%; }
	.h { font-size: 1.25rem; font-weight: 700; letter-spacing: -0.015em; }
	dl { margin-top: 14px; }
	dl div { display: flex; justify-content: space-between; gap: 20px; padding: 11px 0; border-bottom: 1.5px dashed var(--tint-2); }
	dt { color: var(--muted); }
	dd { margin: 0; font-weight: 600; white-space: nowrap; }
	.sum { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 18px 0; font-weight: 650; }
	strong { font-size: clamp(1.7rem, 3.2vw, 2.5rem); font-weight: 750; letter-spacing: -0.03em; line-height: 1.1; white-space: nowrap; }
	.slip .btn { width: 100%; white-space: normal; text-align: center; }
	.note { margin-top: 12px; color: var(--muted); font-size: 0.9rem; text-align: center; }
	@media (max-width: 900px) { .cols { grid-template-columns: minmax(0, 1fr); } }
</style>
