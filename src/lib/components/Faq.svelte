<script lang="ts">
	/* Otázky jako skládací metr. Zavřené díly jsou zalomené v kloubech, otevřený se narovná. */
	const faq = [
		['Kolik stojí přidání nabídky?', 'Nic. Zdarma je přidání, hledání i odpovědi, pro firmy, projekty i lidi. Platit se bude jen za to, aby byla nabídka víc vidět.'],
		['Co jsou šroubky?', 'Kredity na topování a zvýraznění. Na začátek jich máš 100 a každý den si můžeš vzít další. Nejdou vyměnit zpátky za peníze.'],
		['Čím se liší firma a projekt?', 'Firma nabízí zaměstnání, brigádu nebo placenou zakázku. Projekt dává dohromady lidi kolem společné věci a odměnou může být i podíl.'],
		['Můžu nabídnout sebe, salon nebo servis?', 'Ano. Vyber „Nabízím svoji práci“ a napiš, co umíš a kdy máš volno. Lidé se pak ozvou tobě.'],
		['Co znamená ověřené IČO?', 'Že IČO patří tomu, kdo nabídku přidal. O kvalitě práce to samo o sobě nic neříká.']
	];
</script>

<section class="wrap" aria-labelledby="fh">
	<div class="head">
		<h2 id="fh">Dobré vědět předem</h2>
		<p>Dvakrát měř, jednou řež. Rozlož si metr a přečti si, co tě zajímá.</p>
	</div>
	<div class="rule">
		{#each faq as [q, a], i (q)}
			<details name="faq" open={i === 0}>
				<summary><b aria-hidden="true">{(i + 1) * 20}</b>{q}</summary>
				<p>{a}</p>
			</details>
		{/each}
	</div>
</section>

<style>
	section { display: grid; grid-template-columns: 1fr 2fr; gap: 28px clamp(32px, 5vw, 72px); padding-block: clamp(72px, 8vw, 120px) clamp(72px, 8vw, 112px); }
	.head p { margin-top: 12px; color: var(--muted); max-width: 34ch; }
	.rule { padding: 4px 0; }
	details {
		--k: #2a2110;
		interpolate-size: allow-keywords; position: relative; color: var(--k); border-radius: 30px;
		background:
			repeating-linear-gradient(90deg, var(--k) 0 2px, transparent 2px 50px) 60px 0 / calc(100% - 120px) 16px no-repeat,
			repeating-linear-gradient(90deg, var(--k) 0 1.5px, transparent 1.5px 10px) 60px 0 / calc(100% - 120px) 9px no-repeat,
			#ffc62b;
		box-shadow: inset 0 -4px 0 #e09c0c, 0 3px 10px rgb(60 40 0 / 0.16);
		transform: rotate(var(--a)); transition: transform 0.6s var(--spring), margin 0.5s var(--ease);
	}
	details:nth-child(odd) { --a: 1.3deg; }
	details:nth-child(even) { --a: -1.3deg; }
	details + details { margin-top: 2px; }
	details[open] { --a: 0deg; margin-block: 12px; z-index: 1; }
	details:not([open]):hover { --a: 0deg; }
	/* Kloub */
	details::before { content: ''; position: absolute; top: 24px; width: 22px; height: 22px; border-radius: 50%; background: radial-gradient(circle, #8290a1 0 3px, #eef2f6 3.5px 6px, #bcc7d3 6.5px); box-shadow: 0 1px 2px rgb(60 40 0 / 0.5); }
	details:nth-child(odd)::before { right: 20px; }
	details:nth-child(even)::before { left: 20px; }
	summary { display: flex; align-items: center; gap: 18px; min-height: 70px; padding: 18px 60px 10px; border-radius: 30px; list-style: none; cursor: pointer; font-size: 1.12rem; font-weight: 680; line-height: 1.25; }
	summary::-webkit-details-marker { display: none; }
	summary b { min-width: 2.1em; font-size: 1.35rem; font-weight: 800; font-stretch: 80%; color: #a11d14; }
	summary:focus-visible { outline-color: var(--ink); }
	details p { padding: 0 60px 24px calc(78px + 2.85rem); max-width: 72ch; }
	details::details-content { height: 0; overflow: clip; transition: height 0.5s var(--ease), content-visibility 0.5s allow-discrete; }
	details[open]::details-content { height: auto; }
	@media (max-width: 860px) {
		section { grid-template-columns: minmax(0, 1fr); }
		summary { padding-inline: 50px; gap: 10px; font-size: 1.05rem; }
		details p { padding: 0 50px 22px; }
		details { border-radius: 24px; }
	}
</style>
