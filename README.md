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
- `src/lib/components/Hero.svelte`: dva díly úvodu a spoj mezi nimi
- `src/lib/components/Morph.svelte`: tlačítko, které se přelije do panelu
- `src/app.css`: barvy, písmo, tlačítka, přechody mezi stránkami
- `docs/RESEARCH.md`: jak fungují podobné služby a co z toho plyne
