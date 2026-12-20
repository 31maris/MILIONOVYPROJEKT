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
- `src/lib/components/Job.svelte`: řádek výpisu (kdo, co, kde, za kolik)
- `src/lib/components/Morph.svelte`: tlačítko, které samo vyroste v panel
- `src/lib/components/Projects.svelte` a `Scene.svelte`: projekty a nákres, kde chybí práce chybějících lidí
- `src/lib/components/Places.svelte` a `CzMap.svelte`: mapa Česka s nabídkami
- `src/lib/components/Week.svelte`: výběr dne a kdo má čas
- `src/lib/components/Calc.svelte`: kalkulačka zakázky
- `src/lib/components/ThemeSwitch.svelte`: přepínač modrého a černobílého vzhledu
- `src/app.css`: barvy obou vzhledů, písmo, tlačítka, přechody mezi stránkami
- `docs/RESEARCH.md`: jak fungují podobné služby a co z toho plyne
