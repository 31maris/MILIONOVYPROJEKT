# Klapni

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
- `src/lib/site.ts`: název, hlavní adresa webu, texty stránek oborů a krajů, přepínač `DEMO`
- `src/routes/obor` a `src/routes/kraj`: stránky pro vyhledávače, vykresluje je `Directory.svelte`
- `src/lib/components/Mark.svelte` a `src/lib/pieces.ts`: značka K a kreslené dílky všech oborů, které do ní zaklapnou
- `src/lib/components/Seo.svelte`: titulek, popis, náhled při sdílení a strukturovaná data
- `src/lib/store.svelte.ts`: filtry, ukládání, vyhledávání
- `src/lib/components/Hero.svelte`: úvod s hledáním a stěnou s nářadím
- `src/lib/components/Tool.svelte`: čtrnáct kreslených nářadí, jedno pro každý obor
- `src/lib/components/Job.svelte`: řádek výpisu (kdo, co, kde, za kolik)
- `src/lib/components/Morph.svelte`: tlačítko, které samo vyroste v panel
- `src/lib/components/Projects.svelte` a `Scene.svelte`: projekty a nákres, kde chybí práce chybějících lidí
- `src/lib/more.ts`: další vymyšlené nabídky, aby byl výpis i mapa plné
- `src/lib/towns.ts`: města se souřadnicemi a kraje
- `src/lib/components/Places.svelte`, `OfferMap.svelte`, `Pin.svelte`: přibližovací mapa s nabídkami
- `src/lib/components/CzMap.svelte` a `src/lib/shapes.ts`: malá mapka krajů v detailu nabídky
- `static/mapa`: hranice krajů a obcí (TopoJSON), obce se stahují až po přiblížení
- `src/lib/components/Week.svelte`: výběr dne a kdo má čas
- `src/lib/components/Calc.svelte`: kalkulačka zakázky
- `src/lib/bolts.ts`: šroubky (kredity), ceny balíčků a doplňků; zůstatek drží `store.svelte.ts` v prohlížeči
- `src/routes/sroubky`: peněženka, `Booster.svelte`: topování vlastní nabídky
- `src/lib/components/Climb.svelte` a `Faq.svelte`: ceník s ukázkou pořadí a otázky na skládacím metru
- `src/lib/components/ThemeSwitch.svelte`: přepínač modrého a černobílého vzhledu
- `src/app.css`: barvy obou vzhledů, písmo, tlačítka, přechody mezi stránkami
- `docs/RESEARCH.md`: jak fungují podobné služby a co z toho plyne

## SEO

- Adresa webu je na jednom místě, `SITE` v `src/lib/site.ts`. Podle ní se tvoří kanonické odkazy, `sitemap.xml` i `robots.txt`.
- Dokud je `DEMO = true`, detaily nabídek mají `noindex` a nejsou v sitemapě, protože jsou vymyšlené. Se skutečnými nabídkami přepni na `false` a doplň k nim strukturovaná data `JobPosting` s datem zveřejnění.
- Ikony a `static/og.png` jsou hotové obrázky, při změně loga je potřeba je vytvořit znovu.

## Zdroje mapy

- Hranice krajů a obcí: ČÚZK, CC BY 4.0, přes [czech-geojson](https://github.com/siwekm/czech-geojson), zjednodušeno
- Podklad: [OpenFreeMap](https://openfreemap.org), OpenMapTiles, data OpenStreetMap
- Vykreslení: MapLibre GL

Uvedení zdrojů v rohu mapy musí zůstat.
