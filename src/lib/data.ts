import { more } from './more';

export type Kind = 'firma' | 'projekt' | 'clovek';

export interface Listing {
	id: string;
	kind: Kind;
	title: string;
	who: string;
	trade: string;
	place: string;
	form: string;
	pay: string;
	start: string;
	text: string;
	points: string[];
	/** Barva inzerenta. Spojka sama je bílo-modrá, barvy patří firmám a lidem. */
	color: string;
	mark?: string;
	verified?: boolean;
	/** Topování: kolik šroubků denně (podle toho je pořadí) a do kdy. */
	boosted?: boolean;
	power?: number;
	until?: number;
	/** Doplňky za šroubky: barevný řádek, štítek Spěchá, pulzující bod na mapě. */
	frame?: boolean;
	rush?: boolean;
	pulse?: boolean;
	/** Obec mimo seznam měst: poloha a kraj. */
	at?: [number, number];
	region?: string;
	/** Parta projektu. Obrázek scény se skládá z dílů, jeden za každou roli. */
	scene?: 'dum' | 'dilna' | 'podium';
	crew?: { role: string; trade: string; have: boolean; does: string }[];
	/** Běžný týden Po až Ne: 0 nemá čas, 1 část dne, 2 celý den. */
	days?: (0 | 1 | 2)[];
}

export const week = ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'];

/** „So a Ne celý den, Po až Pá část dne“ */
export function freeText(days: number[]) {
	return [2, 1]
		.map((v) => {
			const runs: number[][] = [];
			days.forEach((d, i) => {
				if (d !== v) return;
				const last = runs.at(-1);
				if (last && last.at(-1) === i - 1) last.push(i);
				else runs.push([i]);
			});
			const text = runs.map((r) => (r.length > 2 ? `${week[r[0]]} až ${week[r.at(-1)!]}` : r.map((i) => week[i]).join(' a '))).join(', ');
			return text && `${text} ${v === 2 ? 'celý den' : 'část dne'}`;
		})
		.filter(Boolean)
		.join(', ');
}

export const kinds: Record<Kind, { filter: string; one: string; verb: string; long: string; hint: string; contact: string }> = {
	firma: { filter: 'Firmy', one: 'Firma', verb: 'Firma hledá', long: 'Hledám lidi do firmy', hint: 'Zaměstnání, brigáda nebo zakázka', contact: 'Mám zájem' },
	projekt: { filter: 'Projekty', one: 'Projekt', verb: 'Projekt hledá', long: 'Sháním lidi do projektu', hint: 'Společná věc, třeba za podíl', contact: 'Chci se přidat' },
	clovek: { filter: 'Lidé', one: 'Nabízí se', verb: 'Nabízí se', long: 'Nabízím svoji práci', hint: 'Řemeslo, salon, servis i celá parta', contact: 'Oslovit' }
};

export const trades = [
	'Stavba', 'Elektro', 'Voda a topení', 'Dřevo', 'Kov', 'Zahrada',
	'Sklad', 'Výroba', 'Stěhování', 'Úklid', 'Gastro', 'Akce', 'Autoservis', 'Nehty'
];

/** Barvy, ze kterých si inzerent vybere. */
export const colors = ['#e2502f', '#ffc21f', '#12806f', '#f283a8', '#6d4be0', '#19b3b5', '#39424f', '#ffd2b5'];

/** Čitelná barva textu na daném podkladu. */
export function onColor(hex: string) {
	const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
	return r * 0.299 + g * 0.587 + b * 0.114 > 150 ? '#10182c' : '#ffffff';
}

export const places = [
	'Praha', 'Brno', 'Ostrava', 'Plzeň', 'Olomouc', 'Liberec',
	'Hradec Králové', 'České Budějovice', 'Zlín', 'Celá ČR'
];

export const forms = ['Hlavní poměr', 'Brigáda', 'Zakázka na IČO', 'Parťák do projektu'];

/** Ukázkový obsah. Až přijde databáze, nahradí se dotazem na server. */
const base: Listing[] = [
	{
		id: 'zednik-rekonstrukce-brno', kind: 'firma', color: '#e2502f', mark: 'cihly', boosted: true, power: 15, verified: true,
		title: 'Zedník na rekonstrukce bytů', who: 'Stavby Hrubeš', trade: 'Stavba', place: 'Brno',
		form: 'Hlavní poměr', pay: '280–340 Kč/h', start: 'Od ledna',
		text: 'Děláme rekonstrukce starších bytů v Brně. Hledáme zedníka, který zvládne příčky, omítky a obklady a nepotřebuje nad sebou nikoho stát. Jezdíme ve dvojicích, nářadí i auto jsou firemní.',
		points: ['Praxe alespoň dva roky', 'Řidičák skupiny B', 'Nářadí a pracovní oblečení dostaneš']
	},
	{
		id: 'komunitni-dilna-ostrava', kind: 'projekt', color: '#12806f', mark: 'ponk',
		title: 'Stavíme komunitní dílnu, chybí truhlář', who: 'Dílna Vítkovice', trade: 'Dřevo', place: 'Ostrava',
		form: 'Parťák do projektu', pay: 'Podíl z kurzů', start: 'Únor až květen',
		text: 'Ze staré garáže děláme dílnu, kde si lidé půjčí stroje a naučí se řemeslo. Máme prostor i svářeče. Potřebujeme truhláře, který navrhne ponky, sklad dřeva a později povede kurzy.',
		points: ['Dva večery týdně a soboty', 'Materiál platí projekt', 'Podíl z každého kurzu, který povedeš'],
		scene: 'dilna',
		crew: [
			{ role: 'Zedník', trade: 'Stavba', have: true, does: 'zeď a podlaha' },
			{ role: 'Elektrikář', trade: 'Elektro', have: true, does: 'světla' },
			{ role: 'Svářeč', trade: 'Kov', have: true, does: 'regály' },
			{ role: 'Truhlář', trade: 'Dřevo', have: false, does: 'ponky a kurzy' }
		]
	},
	{
		id: 'elektrikar-volny-praha', kind: 'clovek', color: '#ffe07d', verified: true,
		title: 'Elektrikář, volný na menší zakázky', who: 'Radim K.', trade: 'Elektro', place: 'Praha',
		form: 'Zakázka na IČO', pay: 'od 550 Kč/h', start: 'Večery a víkendy',
		text: 'Dělám rozvody v bytech, výměny rozvaděčů a zapojení kuchyní. Přijedu se podívat, řeknu cenu předem a po práci uklidím. Revizi umím zajistit.',
		points: ['Osvědčení pro práci na elektroinstalaci', 'Vlastní nářadí a auto', 'Praha a okolí do 30 km'],
		days: [1, 1, 1, 1, 1, 2, 2]
	},
	{
		id: 'vikendova-parta-stehovani', kind: 'firma', color: '#ffc21f', mark: 'sipka',
		title: 'Výpomoc na stěhování, dva víkendy', who: 'Přesuny Malík', trade: 'Stěhování', place: 'Plzeň',
		form: 'Brigáda', pay: '220 Kč/h', start: '10. a 17. ledna',
		text: 'Stěhujeme menší kancelář do druhého patra s výtahem. Hledáme čtyři lidi na nošení a balení. Výplata v den práce.',
		points: ['Od 18 let', 'Sraz v 8:00 u nákladového nádraží', 'Oběd zajištěný']
	},
	{
		id: 'zahradnice-olomouc', kind: 'clovek', color: '#c9ebbf',
		title: 'Zahradnice na sezónní údržbu i zakládání zahrad', who: 'Jana P.', trade: 'Zahrada', place: 'Olomouc',
		form: 'Zakázka na IČO', pay: 'Dohodou', start: 'Od března',
		text: 'Zakládám záhony a trávníky, stříhám živé ploty a ovocné stromy. Ráda vezmu pravidelnou péči o zahradu jednou za dva týdny.',
		points: ['Vlastní technika', 'Olomouc a okolí', 'Poradím s výběrem rostlin'],
		days: [2, 2, 0, 2, 2, 0, 0]
	},
	{
		id: 'tiny-house-partaci', kind: 'projekt', color: '#f283a8', mark: 'dum', verified: true,
		title: 'Tiny house na prodej: hledáme tesaře a instalatéra', who: 'Osmnáct metrů', trade: 'Stavba', place: 'Liberec',
		form: 'Parťák do projektu', pay: 'Podíl ze zisku', start: 'Od března',
		text: 'Stavíme první malý dům na kolech a chceme ho prodat, abychom mohli postavit další. Podvozek a výkresy jsou hotové, hala je zaplacená do konce roku.',
		points: ['Podíl ze zisku podle odpracovaných hodin', 'Písemná dohoda před začátkem', 'Hala v Liberci, práce hlavně o víkendech'],
		scene: 'dum',
		crew: [
			{ role: 'Svářeč', trade: 'Kov', have: true, does: 'podvozek' },
			{ role: 'Tesař', trade: 'Dřevo', have: false, does: 'stěny a střecha' },
			{ role: 'Elektrikář', trade: 'Elektro', have: true, does: 'rozvody a světlo' },
			{ role: 'Instalatér', trade: 'Voda a topení', have: false, does: 'voda a bojler' }
		]
	},
	{
		id: 'svarec-vyroba-zlin', kind: 'firma', color: '#39424f', mark: 'jiskra', verified: true,
		title: 'Svářeč CO₂ do zámečnické výroby', who: 'Kovo Sedlář', trade: 'Kov', place: 'Zlín',
		form: 'Hlavní poměr', pay: '42 000–50 000 Kč', start: 'Ihned',
		text: 'Vyrábíme brány, zábradlí a ocelové schody na míru. Jednosměnný provoz, kusová výroba, každý týden něco jiného.',
		points: ['Platný svářečský průkaz', 'Čtení výkresů', 'Pondělí až pátek, 6:00–14:30']
	},
	{
		id: 'stavba-podia-festival', kind: 'projekt', color: '#6d4be0', mark: 'slunce', boosted: true, power: 9,
		title: 'Malý festival hledá partu na stavbu pódia', who: 'Louka Fest', trade: 'Akce', place: 'České Budějovice',
		form: 'Brigáda', pay: '200 Kč/h a vstup', start: '18.–22. června',
		text: 'Pátý ročník festivalu na louce. Potřebujeme šest lidí na stavbu pódia, stánků a oplocení a potom na úklid.',
		points: ['Spaní a jídlo na místě', 'Zkušenost s nářadím výhodou', 'Můžete přijít jako parta'],
		scene: 'podium',
		crew: [
			{ role: 'Osvětlovač', trade: 'Elektro', have: true, does: 'rampa a světla' },
			{ role: 'Zvukař', trade: 'Akce', have: true, does: 'bedny' },
			{ role: 'Stavěči pódia', trade: 'Stavba', have: false, does: 'pódium a schody' },
			{ role: 'Parta na oplocení', trade: 'Kov', have: false, does: 'plot kolem louky' }
		]
	},
	{
		id: 'skladnik-vzv-hradec', kind: 'clovek', color: '#d8cdfb',
		title: 'Skladník s průkazem na vysokozdvižný vozík', who: 'Tomáš V.', trade: 'Sklad', place: 'Hradec Králové',
		form: 'Hlavní poměr', pay: 'od 34 000 Kč', start: 'Od února',
		text: 'Šest let ve skladu s náhradními díly. Umím příjem, vychystávání i inventury. Hledám stálé místo, směny mi nevadí.',
		points: ['Průkaz na VZV', 'Dojedu do 25 km', 'Ranní i odpolední směny'],
		days: [2, 2, 2, 2, 2, 0, 0]
	},
	{
		id: 'pomocna-sila-kuchyne', kind: 'firma', color: '#2f9457', mark: 'roh',
		title: 'Pomocná síla do kuchyně, obědy', who: 'Bistro Na Rohu', trade: 'Gastro', place: 'Brno',
		form: 'Brigáda', pay: '180 Kč/h', start: 'Ihned',
		text: 'Vaříme kolem stovky obědů denně. Potřebujeme ruce na přípravu zeleniny, výdej a mytí nádobí od pondělí do pátku.',
		points: ['Směna 8:00–14:00', 'Stačí dva dny v týdnu', 'Oběd zdarma']
	},
	{
		id: 'instalater-koupelny', kind: 'clovek', color: '#b9defa', boosted: true, power: 7, verified: true,
		title: 'Instalatér na koupelny a topení', who: 'Petr D.', trade: 'Voda a topení', place: 'Ostrava',
		form: 'Zakázka na IČO', pay: 'od 600 Kč/h', start: 'Od 12. ledna',
		text: 'Rozvody vody a odpadů, podlahové topení, výměny kotlů. Spolupracuji s obkladačem, takže zvládneme celou koupelnu.',
		points: ['Patnáct let praxe', 'Rozpočet předem', 'Ostravsko a Opavsko'],
		days: [2, 2, 2, 2, 0, 0, 0]
	},
	{
		id: 'uklid-po-stavbe', kind: 'firma', color: '#19b3b5', mark: 'kapka',
		title: 'Úklid po stavbě, tříčlenná parta', who: 'Čisto Praha 9', trade: 'Úklid', place: 'Praha',
		form: 'Zakázka na IČO', pay: '18 000 Kč za zakázku', start: 'Poslední týden v lednu',
		text: 'Nový bytový dům, osm bytů a společné chodby. Hledáme partu, která to zvládne za tři dny včetně oken.',
		points: ['Tři dny práce', 'Voda a elektřina na místě', 'Platba do sedmi dnů']
	},
	{
		id: 'maliri-dvojice-plzen', kind: 'clovek', color: '#ffd2b5', verified: true,
		title: 'Dvojice malířů na byty a chodby', who: 'Lukáš a Dan', trade: 'Stavba', place: 'Plzeň',
		form: 'Zakázka na IČO', pay: 'od 65 Kč/m²', start: 'Od 5. ledna',
		text: 'Malujeme ve dvou, takže běžný byt zvládneme za dva dny. Nábytek zakryjeme, díry vytmelíme a po sobě uklidíme.',
		points: ['Vlastní nářadí i lešení', 'Barvu nakoupíme, nebo použijeme vaši', 'Plzeň a okolí do 40 km'],
		days: [2, 2, 2, 2, 2, 1, 0]
	},
	{
		id: 'kucharka-akce-praha', kind: 'clovek', color: '#ffc8da',
		title: 'Kuchařka na akce a víkendovou výpomoc', who: 'Eva M.', trade: 'Gastro', place: 'Praha',
		form: 'Brigáda', pay: 'od 260 Kč/h', start: 'Ihned',
		text: 'Vařila jsem v jídelně i na svatbách do sto hostů. Přijedu na jednorázovou akci, nebo zaskočím v kuchyni, když někdo vypadne.',
		points: ['Platný zdravotní průkaz', 'Zvládnu i nákup a jídelníček', 'Praha, mimo ni po domluvě'],
		days: [0, 0, 0, 1, 2, 2, 2]
	}
];
export const samples: Listing[] = [...base, ...more];
