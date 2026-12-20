# Spojka

Místo, kde se potkává fyzická práce s lidmi, kteří ji umějí. Nabídku může přidat firma, projekt i člověk.

Zatím jde o klikací prototyp: nabídky jsou ukázkové, přidané a uložené nabídky zůstávají v prohlížeči (localStorage) a zprávy se nikam neodesílají.

## Spuštění

```
npm install
npm run dev
```

Kontrola typů: `npm run check`. Ostrá verze: `npm run build`, výstup je ve složce `build`.

## Kde co je

- `src/lib/data.ts`: druhy nabídek, obory, místa a ukázkové nabídky
- `src/lib/store.svelte.ts`: filtry, ukládání, vyhledávání
- `src/lib/components/Hero.svelte`: úvod s hledáním a stěnou s nářadím
- `src/lib/components/Tool.svelte`: dvanáct kreslených nářadí, jedno pro každý obor
- `src/lib/components/Cover.svelte`: obrázek nabídky podle oboru
- `src/lib/components/Morph.svelte`: tlačítko, které se přelije do panelu
- `src/app.css`: barvy, písmo, tlačítka, přechody mezi stránkami
- `docs/RESEARCH.md`: jak fungují podobné služby a co z toho plyne
