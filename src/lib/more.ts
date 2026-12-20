import type { Listing } from './data';

/** Další vymyšlené nabídky, aby bylo vidět zaplněný výpis a mapu. */
export const more: Listing[] = [
	{
		id: 'tesar-na-strechy-a-kladno', kind: 'firma', color: '#8a4b2a', mark: 'dum', verified: true,
		title: 'Tesař na střechy a krovy', who: 'Střechy Bárta', trade: 'Dřevo', place: 'Kladno',
		form: 'Hlavní poměr', pay: '300–360 Kč/h', start: 'Od února',
		text: 'Stavíme a opravujeme krovy na rodinných domech. Jezdíme po okolí Kladna, parta má čtyři lidi.',
		points: ['Práce ve výškách', 'Firemní auto a nářadí']
	},
	{
		id: 'operator-lisovny-dve-smeny-mlada-boleslav', kind: 'firma', color: '#1f6fb5', mark: 'sipka', verified: true,
		title: 'Operátor lisovny, dvě směny', who: 'Plasty Jizera', trade: 'Výroba', place: 'Mladá Boleslav',
		form: 'Hlavní poměr', pay: '36 000–41 000 Kč', start: 'Ihned',
		text: 'Obsluha vstřikolisů a kontrola dílů. Zaučíme tě za dva týdny.',
		points: ['Ranní a odpolední', 'Příspěvek na dopravu']
	},
	{
		id: 'opravujeme-stary-mlyn-chybi-kolin', kind: 'projekt', color: '#5f7d3a', mark: 'dum',
		title: 'Opravujeme starý mlýn, chybí zedník', who: 'Mlýn Doubrava', trade: 'Stavba', place: 'Kolín',
		form: 'Parťák do projektu', pay: 'Bydlení a podíl', start: 'Od dubna',
		text: 'Z mlýna bude ubytování pro cyklisty. Střecha je hotová, teď čekají kamenné zdi a omítky.',
		points: ['Bydlení na místě', 'Dohoda písemně předem']
	},
	{
		id: 'obkladac-koupelny-na-klic-pribram', kind: 'clovek', color: '#cfe3b4', verified: true,
		title: 'Obkladač, koupelny na klíč', who: 'Marek S.', trade: 'Stavba', place: 'Příbram',
		form: 'Zakázka na IČO', pay: 'od 480 Kč/m²', start: 'Od února',
		text: 'Obklady, dlažby i velké formáty. Nacením podle fotek a výkresu.',
		points: ['Dvanáct let praxe', 'Vlastní řezačka']
	},
	{
		id: 'ridic-a-zavoznik-na-beroun', kind: 'firma', color: '#c2410c', mark: 'sipka',
		title: 'Řidič a závozník na rozvoz nábytku', who: 'Nábytek Beran', trade: 'Stěhování', place: 'Beroun',
		form: 'Hlavní poměr', pay: '35 000 Kč', start: 'Od ledna',
		text: 'Rozvážíme nábytek po středních Čechách a pomáháme s montáží.',
		points: ['Řidičák skupiny B', 'Víkendy volné']
	},
	{
		id: 'posekam-pokacim-odvezu-benesov', kind: 'clovek', color: '#d9e8a8',
		title: 'Posekám, pokácím, odvezu', who: 'Karel N.', trade: 'Zahrada', place: 'Benešov',
		form: 'Zakázka na IČO', pay: 'od 350 Kč/h', start: 'Ihned',
		text: 'Sekání větších ploch, řez stromů a odvoz větví. Mám křovinořez, pilu i vozík.',
		points: ['Vlastní technika', 'Do 30 km']
	},
	{
		id: 'kuchar-do-penzionu-cesky-krumlov', kind: 'firma', color: '#b4234a', mark: 'roh',
		title: 'Kuchař do penzionu', who: 'Penzion U Řeky', trade: 'Gastro', place: 'Český Krumlov',
		form: 'Hlavní poměr', pay: '38 000 Kč a ubytování', start: 'Od března',
		text: 'Menší kuchyně, česká jídla, sezóna od března do října.',
		points: ['Ubytování zdarma', 'Dva dny volna po sobě']
	},
	{
		id: 'truhlar-kuchyne-a-vestavene-tabor', kind: 'clovek', color: '#f0cfa0', verified: true,
		title: 'Truhlář, kuchyně a vestavěné skříně', who: 'Ondřej H.', trade: 'Dřevo', place: 'Tábor',
		form: 'Zakázka na IČO', pay: 'od 450 Kč/h', start: 'Od dubna',
		text: 'Zaměřím, navrhnu a vyrobím. Dílnu mám u Tábora.',
		points: ['Vlastní dílna', 'Montáž v ceně']
	},
	{
		id: 'elektrikar-na-fotovoltaiky-pisek', kind: 'firma', color: '#e59b00', mark: 'slunce', verified: true,
		title: 'Elektrikář na fotovoltaiky', who: 'Slunce Jih', trade: 'Elektro', place: 'Písek',
		form: 'Hlavní poměr', pay: '320–400 Kč/h', start: 'Ihned',
		text: 'Montujeme domácí elektrárny. Hledáme člověka, který zapojí rozvaděč a předá dílo zákazníkovi.',
		points: ['Osvědčení pro elektro', 'Práce na střeše']
	},
	{
		id: 'zamecnik-do-opravarenske-dilny-klatovy', kind: 'firma', color: '#3c6e47', mark: 'jiskra',
		title: 'Zámečník do opravárenské dílny', who: 'Agro Šumava', trade: 'Kov', place: 'Klatovy',
		form: 'Hlavní poměr', pay: '34 000–40 000 Kč', start: 'Od února',
		text: 'Opravy zemědělských strojů. V létě i výjezdy na pole.',
		points: ['Základy svařování', 'Traktorový průkaz výhodou']
	},
	{
		id: 'cyklodilna-pro-deti-hleda-rokycany', kind: 'projekt', color: '#0f8b8d', mark: 'ponk',
		title: 'Cyklodílna pro děti hledá šikovné ruce', who: 'Kolárna', trade: 'Kov', place: 'Rokycany',
		form: 'Parťák do projektu', pay: 'Dobrovolně', start: 'Soboty od března',
		text: 'Učíme děti opravovat kola. Potřebujeme dva lidi, kteří s nimi budou jednou za čtrnáct dní v dílně.',
		points: ['Nářadí máme', 'Stačí dvě soboty v měsíci']
	},
	{
		id: 'pokojska-do-lazenskeho-hotelu-karlovy-vary', kind: 'firma', color: '#8e5aa8', mark: 'kapka', verified: true,
		title: 'Pokojská do lázeňského hotelu', who: 'Hotel Kolonáda', trade: 'Úklid', place: 'Karlovy Vary',
		form: 'Hlavní poměr', pay: '29 000 Kč a spropitné', start: 'Ihned',
		text: 'Úklid pokojů v páru, pět dní v týdnu. Pracovní oděv dostaneš.',
		points: ['Ranní směny', 'Jídlo v ceně']
	},
	{
		id: 'malir-pokoju-i-mensi-cheb', kind: 'clovek', color: '#ffd9c2',
		title: 'Malíř pokojů, i menší práce', who: 'Jiří V.', trade: 'Stavba', place: 'Cheb',
		form: 'Zakázka na IČO', pay: 'od 55 Kč/m²', start: 'Ihned',
		text: 'Maluju byty, schodiště i jednotlivé pokoje. Přijedu i kvůli jedné stěně.',
		points: ['Zakryju nábytek', 'Cheb a Aš']
	},
	{
		id: 'brigadnici-na-vyklizeni-haly-sokolov', kind: 'firma', color: '#50607a', mark: 'sipka',
		title: 'Brigádníci na vyklízení haly', who: 'Reko Sokolov', trade: 'Stěhování', place: 'Sokolov',
		form: 'Brigáda', pay: '200 Kč/h', start: '20.–24. ledna',
		text: 'Vyklízíme starou halu před přestavbou. Potřebujeme šest lidí na týden.',
		points: ['Rukavice a boty dostaneš', 'Výplata v pátek']
	},
	{
		id: 'svarec-potrubi-usti-nad-labem', kind: 'firma', color: '#d13b2e', mark: 'kapka', verified: true,
		title: 'Svářeč potrubí', who: 'Teplo Labe', trade: 'Voda a topení', place: 'Ústí nad Labem',
		form: 'Hlavní poměr', pay: '45 000–55 000 Kč', start: 'Od února',
		text: 'Rekonstrukce teplovodů ve městě. Práce v partě, výkopy dělá jiná firma.',
		points: ['Svářečský průkaz', 'Stravné']
	},
	{
		id: 'ridic-vzv-hleda-smeny-most', kind: 'clovek', color: '#cbd8f5',
		title: 'Řidič VZV hledá směny', who: 'Milan T.', trade: 'Sklad', place: 'Most',
		form: 'Brigáda', pay: 'od 190 Kč/h', start: 'Večery a víkendy',
		text: 'Mám průkaz na vysokozdvižný vozík a pět let praxe. Vezmu i noční.',
		points: ['Průkaz na VZV', 'Vlastní doprava']
	},
	{
		id: 'stavime-lezeckou-stenu-ve-decin', kind: 'projekt', color: '#e2592f', mark: 'dum',
		title: 'Stavíme lezeckou stěnu ve staré sokolovně', who: 'Stěna Děčín', trade: 'Dřevo', place: 'Děčín',
		form: 'Parťák do projektu', pay: 'Členství a podíl', start: 'Od ledna',
		text: 'Konstrukce je nakreslená, dřevo nakoupené. Chybí tesař a někdo na elektriku.',
		points: ['Večery a víkendy', 'Členství na dva roky']
	},
	{
		id: 'uklid-skol-odpoledne-chomutov', kind: 'firma', color: '#2c9c9c', mark: 'kapka',
		title: 'Úklid škol, odpoledne', who: 'Servis Krušné', trade: 'Úklid', place: 'Chomutov',
		form: 'Hlavní poměr', pay: '24 000 Kč', start: 'Od února',
		text: 'Úklid dvou základních škol po vyučování, od 14 do 20 hodin.',
		points: ['Prázdniny volnější', 'Vhodné i pro důchodce']
	},
	{
		id: 'sklar-zaucime-jablonec-nad-nisou', kind: 'firma', color: '#2a7de1', mark: 'kapka', verified: true,
		title: 'Sklář, zaučíme', who: 'Sklárna Jizerka', trade: 'Výroba', place: 'Jablonec nad Nisou',
		form: 'Hlavní poměr', pay: '32 000–38 000 Kč', start: 'Od března',
		text: 'Ruční výroba skleněných ozdob. Hledáme trpělivého člověka, řemeslo tě naučíme.',
		points: ['Zaučení tři měsíce', 'Jedna směna']
	},
	{
		id: 'sadrokartony-a-podhledy-ceska-lipa', kind: 'clovek', color: '#e3e0d1', verified: true,
		title: 'Sádrokartony a podhledy', who: 'Roman a syn', trade: 'Stavba', place: 'Česká Lípa',
		form: 'Zakázka na IČO', pay: 'od 420 Kč/m²', start: 'Od 12. ledna',
		text: 'Příčky, podhledy, podkroví. Děláme ve dvou, po sobě uklidíme.',
		points: ['Materiál zařídíme', 'Záruka dva roky']
	},
	{
		id: 'instalater-na-novostavby-trutnov', kind: 'firma', color: '#1565a8', mark: 'kapka', verified: true,
		title: 'Instalatér na novostavby', who: 'Voda Krakonoš', trade: 'Voda a topení', place: 'Trutnov',
		form: 'Hlavní poměr', pay: '310–370 Kč/h', start: 'Ihned',
		text: 'Rozvody vody a topení v rodinných domech kolem Trutnova.',
		points: ['Auto a nářadí firemní', 'Praxe dva roky']
	},
	{
		id: 'skladnik-do-e-shopu-nachod', kind: 'firma', color: '#b8336a', mark: 'roh',
		title: 'Skladník do e-shopu s textilem', who: 'Textil Metuje', trade: 'Sklad', place: 'Náchod',
		form: 'Hlavní poměr', pay: '30 000 Kč', start: 'Od února',
		text: 'Balení zásilek a příjem zboží. Teplý sklad, lehké balíky.',
		points: ['Jedna směna', 'Sleva na zboží']
	},
	{
		id: 'elektrikar-a-revize-hradec-kralove', kind: 'clovek', color: '#fff0a8', verified: true,
		title: 'Elektrikář a revize', who: 'Pavel Z.', trade: 'Elektro', place: 'Hradec Králové',
		form: 'Zakázka na IČO', pay: 'od 600 Kč/h', start: 'Od února',
		text: 'Revize bytů a domů, opravy po revizích, hromosvody.',
		points: ['Revizní technik', 'Protokol do tří dnů']
	},
	{
		id: 'montaznik-stroju-pardubice', kind: 'firma', color: '#3b4bb8', mark: 'jiskra', verified: true,
		title: 'Montážník strojů', who: 'Stroje Perník', trade: 'Výroba', place: 'Pardubice',
		form: 'Hlavní poměr', pay: '42 000–48 000 Kč', start: 'Ihned',
		text: 'Skládáme balicí stroje podle výkresu. Občas montáž u zákazníka.',
		points: ['Čtení výkresů', 'Cesty do 5 dnů v měsíci']
	},
	{
		id: 'komunitni-zahrada-potrebuje-sklenik-pardubice', kind: 'projekt', color: '#4c9a2a', mark: 'slunce',
		title: 'Komunitní zahrada potřebuje skleník', who: 'Zahrada Za Tratí', trade: 'Zahrada', place: 'Pardubice',
		form: 'Parťák do projektu', pay: 'Úroda a pivo', start: 'Březen až květen',
		text: 'Máme pozemek, vodu i základ. Hledáme lidi, kteří umějí postavit skleník z oken.',
		points: ['Víkendy', 'Materiál máme']
	},
	{
		id: 'pani-na-uklid-domacnosti-chrudim', kind: 'clovek', color: '#c8ecef',
		title: 'Paní na úklid domácností', who: 'Alena R.', trade: 'Úklid', place: 'Chrudim',
		form: 'Zakázka na IČO', pay: 'od 250 Kč/h', start: 'Po a St dopoledne',
		text: 'Pravidelný úklid, okna i žehlení. Vlastní prostředky.',
		points: ['Doporučení na vyžádání', 'Chrudim a Pardubice']
	},
	{
		id: 'zednici-na-opravu-kostela-svitavy', kind: 'firma', color: '#a0522d', mark: 'cihly', verified: true,
		title: 'Zedníci na opravu kostela', who: 'Stavby Svitava', trade: 'Stavba', place: 'Svitavy',
		form: 'Zakázka na IČO', pay: '400 Kč/h', start: 'Duben až září',
		text: 'Oprava vápenných omítek a soklu. Hledáme dvojici, která má cit pro staré stavby.',
		points: ['Zkušenost s památkami', 'Lešení stojí']
	},
	{
		id: 'truhlar-do-vyroby-oken-jihlava', kind: 'firma', color: '#7a5230', mark: 'ponk', verified: true,
		title: 'Truhlář do výroby oken', who: 'Okna Vysočina', trade: 'Dřevo', place: 'Jihlava',
		form: 'Hlavní poměr', pay: '36 000–43 000 Kč', start: 'Od února',
		text: 'Dřevěná okna a dveře na míru, moderní dílna.',
		points: ['Jedna směna', 'Pátky do 12 hodin']
	},
	{
		id: 'kovar-ploty-a-zabradli-trebic', kind: 'clovek', color: '#cfd4dc',
		title: 'Kovář, ploty a zábradlí', who: 'Vít K.', trade: 'Kov', place: 'Třebíč',
		form: 'Zakázka na IČO', pay: 'Podle zakázky', start: 'Od března',
		text: 'Kované i svařované ploty, brány a zábradlí. Pomůžu s návrhem.',
		points: ['Vlastní kovárna', 'Montáž po celé ČR']
	},
	{
		id: 'pomocnici-na-farmu-zdar-nad-sazavou', kind: 'firma', color: '#d7263d', mark: 'slunce',
		title: 'Pomocníci na farmu', who: 'Farma Kopec', trade: 'Zahrada', place: 'Žďár nad Sázavou',
		form: 'Brigáda', pay: '170 Kč/h a jídlo', start: 'Květen až září',
		text: 'Sběr jahod, plení a práce kolem zvířat. Vezmeme i studenty.',
		points: ['Ubytování v maringotce', 'Od 16 let']
	},
	{
		id: 'cisnik-do-vinneho-sklipku-znojmo', kind: 'firma', color: '#7b2d43', mark: 'roh',
		title: 'Číšník do vinného sklípku', who: 'Sklep Pálava', trade: 'Gastro', place: 'Znojmo',
		form: 'Brigáda', pay: '160 Kč/h a spropitné', start: 'Víkendy od dubna',
		text: 'Obsluha skupin do čtyřiceti lidí.',
		points: ['Od 18 let', 'Odvoz domů']
	},
	{
		id: 'vinari-hledaji-ruce-na-hodonin', kind: 'firma', color: '#6a994e', mark: 'slunce',
		title: 'Vinaři hledají ruce na střih', who: 'Vinařství Lužice', trade: 'Zahrada', place: 'Hodonín',
		form: 'Brigáda', pay: '190 Kč/h', start: 'Leden a únor',
		text: 'Zimní řez vinohradu. Ukážeme, jak na to.',
		points: ['Nůžky dostaneš', 'Teplé oblečení s sebou']
	},
	{
		id: 'klempir-a-pokryvac-breclav', kind: 'clovek', color: '#d6dde6',
		title: 'Klempíř a pokrývač', who: 'Standa B.', trade: 'Stavba', place: 'Břeclav',
		form: 'Zakázka na IČO', pay: 'od 450 Kč/h', start: 'Od března',
		text: 'Okapy, oplechování, opravy střech. Na menší opravu přijedu do týdne.',
		points: ['Vlastní lešení', 'Břeclav a Hodonín']
	},
	{
		id: 'poulicni-divadlo-stavi-jeviste-blansko', kind: 'projekt', color: '#9b2fae', mark: 'slunce',
		title: 'Pouliční divadlo staví jeviště na kolech', who: 'Vozem', trade: 'Akce', place: 'Blansko',
		form: 'Parťák do projektu', pay: 'Podíl ze vstupného', start: 'Od února',
		text: 'Máme vlek a výkres. Chybí svářeč a někdo přes světla.',
		points: ['Zkušebna v Blansku', 'Premiéra v červnu']
	},
	{
		id: 'svarec-hliniku-prostejov', kind: 'firma', color: '#546a7b', mark: 'jiskra', verified: true,
		title: 'Svářeč hliníku', who: 'Alu Haná', trade: 'Kov', place: 'Prostějov',
		form: 'Hlavní poměr', pay: '44 000–52 000 Kč', start: 'Ihned',
		text: 'Výroba nástaveb na užitková auta. Čistá dílna, malé série.',
		points: ['Průkaz na hliník', 'Příplatek za přesčasy']
	},
	{
		id: 'ridic-sklapece-prerov', kind: 'firma', color: '#b08900', mark: 'sipka',
		title: 'Řidič sklápěče', who: 'Štěrky Bečva', trade: 'Stavba', place: 'Přerov',
		form: 'Hlavní poměr', pay: '40 000 Kč', start: 'Od března',
		text: 'Rozvoz písku a štěrku po stavbách v okolí.',
		points: ['Řidičák skupiny C', 'Profesní průkaz']
	},
	{
		id: 'drevorubec-rizikove-kaceni-sumperk', kind: 'clovek', color: '#b9dba5', verified: true,
		title: 'Dřevorubec, rizikové kácení', who: 'Aleš J.', trade: 'Zahrada', place: 'Šumperk',
		form: 'Zakázka na IČO', pay: 'od 1 200 Kč za strom', start: 'Ihned',
		text: 'Kácení po částech u domů a vedení. Pojištěný.',
		points: ['Lezecké vybavení', 'Odvoz dřeva po domluvě']
	},
	{
		id: 'elektrikar-do-udrzby-haly-ostrava', kind: 'firma', color: '#e36414', mark: 'jiskra', verified: true,
		title: 'Elektrikář do údržby haly', who: 'Hutě Porub', trade: 'Elektro', place: 'Ostrava',
		form: 'Hlavní poměr', pay: '43 000–49 000 Kč', start: 'Od února',
		text: 'Údržba jeřábů a linek. Směny dvanáctky, krátký a dlouhý týden.',
		points: ['Osvědčení pro elektro', 'Pět týdnů dovolené']
	},
	{
		id: 'stehovaci-na-vypomoc-ostrava', kind: 'firma', color: '#14213d', mark: 'sipka',
		title: 'Stěhováci na výpomoc', who: 'Stěhování Baník', trade: 'Stěhování', place: 'Ostrava',
		form: 'Brigáda', pay: '230 Kč/h', start: 'Víkendy',
		text: 'Stěhujeme byty po Ostravě, vždycky ve trojici.',
		points: ['Výplata v den práce', 'Od 18 let']
	},
	{
		id: 'topenar-kotle-a-tepelna-opava', kind: 'clovek', color: '#c4e0ff', verified: true,
		title: 'Topenář, kotle a tepelná čerpadla', who: 'Libor M.', trade: 'Voda a topení', place: 'Opava',
		form: 'Zakázka na IČO', pay: 'od 650 Kč/h', start: 'Od února',
		text: 'Výměny kotlů, tepelná čerpadla, servis. Pomůžu i s papíry k dotaci.',
		points: ['Osvědčení výrobců', 'Opavsko a Ostravsko']
	},
	{
		id: 'horska-chata-hleda-partu-frydek-mistek', kind: 'projekt', color: '#2d6a4f', mark: 'dum',
		title: 'Horská chata hledá partu na terasu', who: 'Chata Pod Lysou', trade: 'Dřevo', place: 'Frýdek-Místek',
		form: 'Parťák do projektu', pay: 'Pobyty na chatě', start: 'Květen',
		text: 'Nová terasa pro třicet lidí. Za každý odpracovaný víkend máš jeden pobyt zdarma.',
		points: ['Spaní a jídlo', 'Dva víkendy']
	},
	{
		id: 'baleni-ve-skladu-potravin-karvina', kind: 'firma', color: '#f77f00', mark: 'roh',
		title: 'Balení ve skladu potravin', who: 'Sklad Olza', trade: 'Sklad', place: 'Karviná',
		form: 'Brigáda', pay: '175 Kč/h', start: 'Ihned',
		text: 'Vychystávání objednávek, směny si vybíráš.',
		points: ['Chladný sklad', 'Oděv dostaneš']
	},
	{
		id: 'sicka-do-obuvnicke-dilny-zlin', kind: 'firma', color: '#9c6644', mark: 'ponk',
		title: 'Šička do obuvnické dílny', who: 'Boty Baťov', trade: 'Výroba', place: 'Zlín',
		form: 'Hlavní poměr', pay: '31 000 Kč', start: 'Od března',
		text: 'Šití svršků na malé série bot. Zaučíme i z oděvní výroby.',
		points: ['Jedna směna', 'Boty se slevou']
	},
	{
		id: 'parta-na-ploty-a-vsetin', kind: 'clovek', color: '#e6c79c',
		title: 'Parta na ploty a pergoly', who: 'Tři bratři', trade: 'Dřevo', place: 'Vsetín',
		form: 'Zakázka na IČO', pay: 'Podle metru', start: 'Od března',
		text: 'Stavíme dřevěné ploty, pergoly a kůlny. Přijedeme, zaměříme, do dvou týdnů stojí.',
		points: ['Dřevo z Valašska', 'Kolem Vsetína a Zlína']
	},
	{
		id: 'obsluha-stanku-na-slavnostech-uherske-hradiste', kind: 'firma', color: '#c9184a', mark: 'slunce',
		title: 'Obsluha stánků na slavnostech', who: 'Slavnosti Slovácko', trade: 'Akce', place: 'Uherské Hradiště',
		form: 'Brigáda', pay: '180 Kč/h', start: 'Září',
		text: 'Stavba stánků, obsluha a úklid na slavnostech vína.',
		points: ['Parta vítaná', 'Večeře a tričko']
	},
	{
		id: 'kopaci-na-pripojky-praha', kind: 'firma', color: '#bc6c25', mark: 'cihly', verified: true,
		title: 'Kopáči na přípojky', who: 'Výkopy Vltava', trade: 'Stavba', place: 'Praha',
		form: 'Hlavní poměr', pay: '270–320 Kč/h', start: 'Ihned',
		text: 'Ruční i strojní výkopy pro vodu a plyn po Praze.',
		points: ['Ubytovna možná', 'Zálohy každý týden']
	},
	{
		id: 'barista-do-kavarny-na-praha', kind: 'firma', color: '#6f4e37', mark: 'roh',
		title: 'Barista do kavárny na Letné', who: 'Kavárna Schod', trade: 'Gastro', place: 'Praha',
		form: 'Brigáda', pay: '170 Kč/h a spropitné', start: 'Od února',
		text: 'Dvě až tři směny v týdnu. Kávu tě naučíme.',
		points: ['Otevíráme v osm', 'Vhodné ke škole']
	},
	{
		id: 'hodinovy-manzel-drobne-opravy-praha', kind: 'clovek', color: '#ffe3b3', verified: true,
		title: 'Hodinový manžel, drobné opravy', who: 'Zdeněk F.', trade: 'Stavba', place: 'Praha',
		form: 'Zakázka na IČO', pay: 'od 450 Kč/h', start: 'Ihned',
		text: 'Police, kapající kohoutky, skládání nábytku, výměna zámků.',
		points: ['Přijedu do dvou dnů', 'Platba po práci']
	},
	{
		id: 'sousedska-dilna-na-zizkove-praha', kind: 'projekt', color: '#386641', mark: 'ponk',
		title: 'Sousedská dílna na Žižkově shání stroje i lidi', who: 'Dílna Dvůr', trade: 'Dřevo', place: 'Praha',
		form: 'Parťák do projektu', pay: 'Volný vstup do dílny', start: 'Od února',
		text: 'Pronajali jsme suterén a zařizujeme truhlárnu. Potřebujeme dva lidi na odsávání a podlahu.',
		points: ['Večery', 'Volný vstup napořád']
	},
	{
		id: 'monter-leseni-brno', kind: 'firma', color: '#005f73', mark: 'cihly', verified: true,
		title: 'Montér lešení', who: 'Lešení Svratka', trade: 'Stavba', place: 'Brno',
		form: 'Hlavní poměr', pay: '290–350 Kč/h', start: 'Od března',
		text: 'Stavba fasádních lešení v Brně a okolí.',
		points: ['Lešenářský průkaz zaplatíme', 'Práce ve výškách']
	},
	{
		id: 'uklizecka-kancelari-vecery-brno', kind: 'clovek', color: '#d5f2e3',
		title: 'Uklízečka kanceláří, večery', who: 'Iveta D.', trade: 'Úklid', place: 'Brno',
		form: 'Brigáda', pay: 'od 210 Kč/h', start: 'Večery',
		text: 'Uklízím kanceláře po pracovní době, hledám ještě jednu nebo dvě.',
		points: ['Spolehlivost', 'Centrum Brna']
	},
	{
		id: 'osvetlovac-na-koncerty-brno', kind: 'firma', color: '#4361ee', mark: 'slunce', verified: true,
		title: 'Osvětlovač na koncerty', who: 'Zvuk a světlo Morava', trade: 'Akce', place: 'Brno',
		form: 'Zakázka na IČO', pay: '3 500 Kč za akci', start: 'Od března',
		text: 'Stavba a obsluha světel na akcích po Moravě.',
		points: ['Řidičák skupiny B', 'Práce i v noci']
	},
	{
		id: 'servis-vytahu-plzen', kind: 'firma', color: '#264653', mark: 'jiskra', verified: true,
		title: 'Servis výtahů', who: 'Výtahy Západ', trade: 'Elektro', place: 'Plzeň',
		form: 'Hlavní poměr', pay: '40 000–47 000 Kč', start: 'Od února',
		text: 'Pravidelný servis výtahů v Plzni, vlastní okruh domů.',
		points: ['Služební auto', 'Zaučení půl roku']
	},
	{
		id: 'pekar-nocni-smeny-olomouc', kind: 'firma', color: '#d4a017', mark: 'roh',
		title: 'Pekař, noční směny', who: 'Pekárna U Mlýna', trade: 'Gastro', place: 'Olomouc',
		form: 'Hlavní poměr', pay: '35 000 Kč', start: 'Ihned',
		text: 'Pečeme chleba a rohlíky pro okolní obchody, od 22 do 6 hodin.',
		points: ['Příplatek za noc', 'Pečivo domů']
	},
	{
		id: 'delnik-na-vyrobu-panelu-ceske-budejovice', kind: 'firma', color: '#6c757d', mark: 'cihly',
		title: 'Dělník na výrobu panelů', who: 'Prefa Malše', trade: 'Výroba', place: 'České Budějovice',
		form: 'Hlavní poměr', pay: '37 000 Kč', start: 'Od února',
		text: 'Výroba betonových dílů, práce v hale.',
		points: ['Dvě směny', 'Příspěvek na oběd']
	},
	{
		id: 'nehtova-designerka-do-zavedeneho-brno', kind: 'firma', color: '#d6336c', mark: 'lak', verified: true, boosted: true, power: 12, frame: true,
		title: 'Nehtová designérka do zavedeného salonu', who: 'Studio Lakmus', trade: 'Nehty', place: 'Brno',
		form: 'Hlavní poměr', pay: '32 000 Kč a podíl z tržby', start: 'Od ledna',
		text: 'Salon v centru Brna se stálou klientelou. Gel, akryl i manikúra, materiál kupujeme my.',
		points: ['Vlastní stůl a lampa', 'Objednávky řeší recepce']
	},
	{
		id: 'gelove-nehty-volne-terminy-praha', kind: 'clovek', color: '#f6b8cf', mark: 'lak', verified: true, pulse: true,
		title: 'Gelové nehty, volné termíny tento týden', who: 'Studio Mandle', trade: 'Nehty', place: 'Praha',
		form: 'Zakázka na IČO', pay: 'od 650 Kč', start: 'Út až So',
		text: 'Gelové nehty, doplnění i zdobení. Malý salon na Vinohradech, objednáš se na přesný čas.',
		points: ['Sterilizované nástroje', 'Platba kartou']
	},
	{
		id: 'manikura-u-tebe-doma-ostrava', kind: 'clovek', color: '#e3c8f5',
		title: 'Manikúra u tebe doma', who: 'Tereza V.', trade: 'Nehty', place: 'Ostrava',
		form: 'Zakázka na IČO', pay: 'od 500 Kč', start: 'Večery a víkendy',
		text: 'Přijedu s lampou i laky. Hodí se pro maminky s dětmi nebo před svatbou.',
		points: ['Ostrava a okolí', 'Skupiny se slevou']
	},
	{
		id: 'pronajem-mista-v-nehtovem-plzen', kind: 'firma', color: '#b5446e', mark: 'lak',
		title: 'Pronájem místa v nehtovém salonu', who: 'Salon Perleť', trade: 'Nehty', place: 'Plzeň',
		form: 'Zakázka na IČO', pay: '4 500 Kč měsíčně', start: 'Od února',
		text: 'Volné místo pro samostatnou nehtařku. Voda, odsávání a Wi-Fi v ceně.',
		points: ['Vlastní klíče', 'Stůl je připravený']
	},
	{
		id: 'pedikerka-na-zkraceny-uvazek-olomouc', kind: 'firma', color: '#2a9d8f', mark: 'lak',
		title: 'Pedikérka na zkrácený úvazek', who: 'Nohy v klidu', trade: 'Nehty', place: 'Olomouc',
		form: 'Brigáda', pay: '200 Kč/h', start: 'Ihned',
		text: 'Mokrá i přístrojová pedikúra, tři odpoledne v týdnu.',
		points: ['Kurz pedikúry nutný', 'Klidné prostředí']
	},
	{
		id: 'otevirame-salon-ve-dvou-liberec', kind: 'projekt', color: '#a855f7', mark: 'dum',
		title: 'Otevíráme salon ve dvou, hledáme třetí', who: 'Salon Tři židle', trade: 'Nehty', place: 'Liberec',
		form: 'Parťák do projektu', pay: 'Podíl na salonu', start: 'Od března',
		text: 'Prostor máme, rekonstrukce běží. Hledáme kosmetičku nebo nehtařku, která půjde do společného nájmu.',
		points: ['Smlouva předem', 'Nájem dělený třemi']
	},
	{
		id: 'modelaz-nehtu-studentka-s-pardubice', kind: 'clovek', color: '#ffd0c2',
		title: 'Modeláž nehtů, studentka s kurzem', who: 'Nikol H.', trade: 'Nehty', place: 'Pardubice',
		form: 'Brigáda', pay: 'od 350 Kč', start: 'Pá a So',
		text: 'Mám hotový kurz a sbírám praxi, proto nižší cena. Ukážu ti fotky svojí práce.',
		points: ['Certifikát z kurzu', 'Materiál v ceně']
	},
	{
		id: 'nehtarka-do-studia-v-ceske-budejovice', kind: 'firma', color: '#9d4edd', mark: 'lak',
		title: 'Nehtařka do studia v nákupním centru', who: 'Nehty Jih', trade: 'Nehty', place: 'České Budějovice',
		form: 'Hlavní poměr', pay: '30 000 Kč', start: 'Od února',
		text: 'Krátký a dlouhý týden, klienti chodí i bez objednání.',
		points: ['Proplacené školení', 'Zaměstnanecká sleva']
	},
	{
		id: 'automechanik-do-rodinneho-servisu-hradec-kralove', kind: 'firma', color: '#1f7a5c', mark: 'klic', verified: true, rush: true,
		title: 'Automechanik do rodinného servisu', who: 'Autoservis Havel', trade: 'Autoservis', place: 'Hradec Králové',
		form: 'Hlavní poměr', pay: '38 000–46 000 Kč', start: 'Ihned',
		text: 'Běžné opravy osobních aut, brzdy, podvozky, rozvody. Tři zvedáky, parta čtyř lidí.',
		points: ['Bez víkendů', 'Nářadí firemní']
	},
	{
		id: 'autoservis-ma-zitra-volny-brno', kind: 'clovek', color: '#ffb703', mark: 'klic', verified: true, pulse: true,
		title: 'Autoservis má zítra volný zvedák', who: 'Servis U Nádraží', trade: 'Autoservis', place: 'Brno',
		form: 'Zakázka na IČO', pay: '600 Kč/h', start: 'Ihned',
		text: 'Výměna oleje, brzd a pneumatik, příprava na technickou. Cenu ti řekneme předem.',
		points: ['Náhradní auto', 'Záruka na práci']
	},
	{
		id: 'pneuservis-hleda-vypomoc-na-olomouc', kind: 'firma', color: '#343a40', mark: 'klic',
		title: 'Pneuservis hledá výpomoc na sezónu', who: 'Pneu Morava', trade: 'Autoservis', place: 'Olomouc',
		form: 'Brigáda', pay: '190 Kč/h', start: 'Březen a duben',
		text: 'Přezouvání osobních aut, zaučíme za jeden den.',
		points: ['Výplata každý týden', 'Od 18 let']
	},
	{
		id: 'autolakyrnik-plzen', kind: 'firma', color: '#d00000', mark: 'klic', verified: true,
		title: 'Autolakýrník', who: 'Lak a plech Vít', trade: 'Autoservis', place: 'Plzeň',
		form: 'Hlavní poměr', pay: '45 000–55 000 Kč', start: 'Od února',
		text: 'Lakování po nehodách i celých aut. Nová lakovací kabina.',
		points: ['Praxe tři roky', 'Ochranné pomůcky']
	},
	{
		id: 'mobilni-automechanik-prijedu-za-praha', kind: 'clovek', color: '#bde0fe',
		title: 'Mobilní automechanik, přijedu za tebou', who: 'Patrik L.', trade: 'Autoservis', place: 'Praha',
		form: 'Zakázka na IČO', pay: 'od 700 Kč/h', start: 'Ihned',
		text: 'Vybitá baterie, brzdy, diagnostika. Opravím na parkovišti nebo u domu.',
		points: ['Praha a okolí', 'Diagnostika běžných značek']
	},
	{
		id: 'autoelektrikar-a-diagnostik-ostrava', kind: 'firma', color: '#4361ee', mark: 'jiskra', verified: true,
		title: 'Autoelektrikář a diagnostik', who: 'Auto Volt', trade: 'Autoservis', place: 'Ostrava',
		form: 'Hlavní poměr', pay: '42 000–50 000 Kč', start: 'Od března',
		text: 'Hledání závad v elektronice, montáž tažných zařízení a kamer.',
		points: ['Školení na elektromobily', 'Jedna směna']
	},
	{
		id: 'renovujeme-stary-autobus-chybi-jihlava', kind: 'projekt', color: '#e76f51', mark: 'klic',
		title: 'Renovujeme starý autobus, chybí mechanik', who: 'Bus na cesty', trade: 'Autoservis', place: 'Jihlava',
		form: 'Parťák do projektu', pay: 'Místo na první cestě', start: 'Soboty od února',
		text: 'Z autobusu bude pojízdná kavárna. Karoserie je hotová, motor potřebuje někoho, kdo mu rozumí.',
		points: ['Krytá hala', 'Díly platíme']
	},
	{
		id: 'cisteni-interieru-a-rucni-zlin', kind: 'clovek', color: '#a8dadc', mark: 'kapka',
		title: 'Čištění interiéru a ruční mytí aut', who: 'Lesk u Petra', trade: 'Autoservis', place: 'Zlín',
		form: 'Zakázka na IČO', pay: 'od 900 Kč', start: 'Po až So',
		text: 'Tepování sedaček, ruční mytí, voskování. Auto vyzvednu a vrátím.',
		points: ['Hotovo do druhého dne', 'Vyzvednutí po Zlíně']
	},
	{
		id: 'absolvent-nebo-zacatecnik-do-usti-nad-labem', kind: 'firma', color: '#577590', mark: 'klic',
		title: 'Absolvent nebo začátečník do autoservisu', who: 'Servis Labe', trade: 'Autoservis', place: 'Ústí nad Labem',
		form: 'Hlavní poměr', pay: '27 000 Kč', start: 'Od července',
		text: 'Naučíme tě všechno od oleje po rozvody. Nemusíš mít praxi, stačí zájem.',
		points: ['Mistr na pracovišti', 'Příspěvek na řidičák']
	}
];
