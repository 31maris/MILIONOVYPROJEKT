import { trades } from './data';
import { regionName, regions } from './towns';

export const NAME = 'Klapni';
/** Hlavní adresa pro kanonické odkazy, sitemapu a náhledy. Až poběží klapni.bymarko.eu nebo klapni.cz, stačí ji změnit tady. */
export const SITE = 'https://spojka.bymarko.eu';
/** Dokud jsou nabídky vymyšlené, nesmějí jejich detaily do vyhledávačů a u výpisu to musí být napsané. */
export const DEMO = true;

export const slug = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');

export interface Topic {
	slug: string;
	/** Hodnota ve filtru: obor nebo kraj. */
	value: string;
	name: string;
	h1: string;
	lead: string;
	/** Na co se domluvit předem. */
	tips?: string[];
}

const about: Record<string, [h1: string, lead: string, tips: string[]]> = {
	Stavba: ['Práce na stavbě, zedníci a malíři', 'Zedníci, obkladači, malíři i pomocníci na stavbu. Najdeš tu místa ve firmách, jednorázové zakázky a lidi, kteří mají volno.',
		['Kdo nakoupí a doveze materiál', 'Jestli cena platí za hodinu, za metr, nebo za celek', 'Kdo odveze suť a kdy se předává hotová práce']],
	Elektro: ['Elektrikáři a práce v elektru', 'Rozvody v bytech, rozvaděče, zapojení kuchyně i stálé místo v montážní partě.',
		['Jestli má člověk osvědčení pro práci na elektroinstalaci', 'Kdo zajistí revizi a jestli je v ceně', 'Kde jsou pojistky a jestli jde vypnout proud']],
	'Voda a topení': ['Instalatéři a topenáři', 'Koupelny, odpady, podlahové topení i výměny kotlů. Od prasklé trubky po celou rekonstrukci.',
		['Kde je hlavní uzávěr vody', 'Kdo vybere a koupí baterie, sanitu nebo kotel', 'U plynu oprávnění a kdo zajistí revizi']],
	Dřevo: ['Truhláři a tesaři', 'Nábytek na míru, krovy, podlahy a opravy. Práce v dílně i na střeše.',
		['Rozměry a fotky místa', 'Druh dřeva a povrchová úprava', 'Jestli je v ceně doprava a montáž']],
	Kov: ['Svářeči a zámečníci', 'Brány, zábradlí, schody a kusová výroba. Místa ve výrobě i zakázky na míru.',
		['Jaký svářečský průkaz je potřeba', 'Výkres, nebo aspoň náčrt s rozměry', 'Povrchová úprava a kdo ji udělá']],
	Zahrada: ['Zahradníci a práce na zahradě', 'Sekání, stříhání, kácení i založení celé zahrady. Jednorázově i jako pravidelná péče.',
		['Velikost pozemku a jak se na něj dostane technika', 'Kdo odveze větve a trávu', 'Jestli jde o jednu návštěvu, nebo celou sezónu']],
	Sklad: ['Práce ve skladu', 'Příjem, vychystávání, balení a řízení vozíku. Hlavní poměr i brigády.',
		['Jestli je potřeba průkaz na vysokozdvižný vozík', 'Směny, přestávky a víkendy', 'Jak se dostaneš na ranní a z odpolední']],
	Výroba: ['Práce ve výrobě', 'Obsluha strojů, montáž a kontrola dílů. Místa pro vyučené i pro ty, koho firma zaučí.',
		['Kolik směn a jak se střídají', 'Jak dlouho trvá zaučení a kolik se za něj platí', 'Co je základ a co příplatky']],
	Stěhování: ['Stěhování a výpomoc s nošením', 'Party na stěhování bytů a kanceláří, řidiči i lidé na jeden víkend.',
		['Patro, výtah a kde se dá zaparkovat', 'Těžké kusy, třeba klavír nebo trezor', 'Kdo balí a kdo odpovídá za poškozené věci']],
	Úklid: ['Úklid a úklidové práce', 'Úklid domácností, kanceláří, společných chodeb i bytů po stavbě.',
		['Kdo dodá prostředky a stroje', 'Jestli jsou v ceně okna', 'Jak se předají klíče']],
	Gastro: ['Práce v kuchyni a gastru', 'Kuchaři, pomocné síly a obsluha. Stálá místa, sezóna i záskok na jednu akci.',
		['Platný zdravotní průkaz', 'Délka směny a jak se dělí spropitné', 'Jídlo, případně ubytování']],
	Akce: ['Práce na akcích a festivalech', 'Stavba pódií, stánky, zvuk, světla a úklid po koncertě. Pro jednotlivce i celé party.',
		['Kdy se staví a kdy bourá', 'Spaní, jídlo a doprava', 'Co se stane, když akci zruší počasí']],
	Autoservis: ['Autoservisy, mechanici a detailing', 'Opravy, pneuservis, lakování a péče o auto. A taky místa pro mechaniky.',
		['Předběžná cena a od jaké částky ti mají zavolat', 'Nové, nebo použité díly', 'Kdy bude auto hotové a záruka na práci']],
	Nehty: ['Manikúra, nehtové salony a designérky', 'Gelové nehty, manikúra a pedikúra v salonu i u tebe doma. A místa pro designérky.',
		['Délka, tvar a zdobení, ideálně s fotkou', 'Jestli je v ceně odstranění starého gelu', 'Do kdy jde termín zrušit']]
};

export const tradeTopics: Topic[] = trades.map((t) => ({ slug: slug(t), value: t, name: t, h1: about[t][0], lead: about[t][1], tips: about[t][2] }));

/** „v Praze“, „ve Zlínském kraji“ */
const inRegion = (r: string) =>
	r === 'Praha' ? 'v Praze' : r === 'Vysočina' ? 'na Vysočině' : `${/^(St|Zl)/.test(r) ? 've' : 'v'} ${r.slice(0, -1)}ém kraji`;

export const regionTopics: Topic[] = regions.map((r) => ({
	slug: slug(r), value: r, name: regionName(r), h1: `Práce a řemeslníci ${inRegion(r)}`,
	lead: `Firmy, které hledají lidi, projekty, kterým někdo chybí, a lidé, kteří nabízejí svoje ruce ${inRegion(r)}.`
}));

/** Zkrátí popis na celé slovo. */
export function clip(s: string, max = 155) {
	return s.length <= max ? s : `${s.slice(0, s.lastIndexOf(' ', max - 1)).replace(/[,.;:]$/, '')}…`;
}
