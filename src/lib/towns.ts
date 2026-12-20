/** Města s nabídkami: zeměpisná délka, šířka a kraj. */
export const towns: Record<string, [number, number, string]> = {
	Praha: [14.42, 50.087, 'Praha'],
	Kladno: [14.103, 50.147, 'Středočeský'], 'Mladá Boleslav': [14.906, 50.411, 'Středočeský'], Kolín: [15.2, 50.028, 'Středočeský'],
	Příbram: [14.01, 49.69, 'Středočeský'], Beroun: [14.072, 49.964, 'Středočeský'], Benešov: [14.687, 49.782, 'Středočeský'],
	'České Budějovice': [14.474, 48.975, 'Jihočeský'], Tábor: [14.658, 49.414, 'Jihočeský'], Písek: [14.147, 49.309, 'Jihočeský'], 'Český Krumlov': [14.315, 48.811, 'Jihočeský'],
	Plzeň: [13.378, 49.747, 'Plzeňský'], Klatovy: [13.295, 49.395, 'Plzeňský'], Rokycany: [13.595, 49.743, 'Plzeňský'],
	'Karlovy Vary': [12.872, 50.231, 'Karlovarský'], Cheb: [12.374, 50.08, 'Karlovarský'], Sokolov: [12.64, 50.181, 'Karlovarský'],
	'Ústí nad Labem': [14.038, 50.661, 'Ústecký'], Most: [13.636, 50.503, 'Ústecký'], Děčín: [14.215, 50.782, 'Ústecký'], Chomutov: [13.418, 50.461, 'Ústecký'],
	Liberec: [15.056, 50.767, 'Liberecký'], 'Jablonec nad Nisou': [15.171, 50.724, 'Liberecký'], 'Česká Lípa': [14.538, 50.686, 'Liberecký'],
	'Hradec Králové': [15.833, 50.209, 'Královéhradecký'], Trutnov: [15.913, 50.561, 'Královéhradecký'], Náchod: [16.163, 50.417, 'Královéhradecký'],
	Pardubice: [15.779, 50.037, 'Pardubický'], Chrudim: [15.796, 49.951, 'Pardubický'], Svitavy: [16.468, 49.756, 'Pardubický'],
	Jihlava: [15.591, 49.396, 'Vysočina'], Třebíč: [15.882, 49.215, 'Vysočina'], 'Žďár nad Sázavou': [15.939, 49.563, 'Vysočina'],
	Brno: [16.608, 49.195, 'Jihomoravský'], Znojmo: [16.049, 48.856, 'Jihomoravský'], Břeclav: [16.882, 48.759, 'Jihomoravský'], Hodonín: [17.132, 48.849, 'Jihomoravský'], Blansko: [16.644, 49.363, 'Jihomoravský'],
	Olomouc: [17.251, 49.594, 'Olomoucký'], Prostějov: [17.112, 49.472, 'Olomoucký'], Přerov: [17.451, 49.455, 'Olomoucký'], Šumperk: [16.971, 49.965, 'Olomoucký'],
	Ostrava: [18.262, 49.821, 'Moravskoslezský'], Opava: [17.904, 49.939, 'Moravskoslezský'], 'Frýdek-Místek': [18.353, 49.685, 'Moravskoslezský'], Karviná: [18.542, 49.854, 'Moravskoslezský'],
	Zlín: [17.667, 49.227, 'Zlínský'], Vsetín: [17.996, 49.339, 'Zlínský'], 'Uherské Hradiště': [17.46, 49.07, 'Zlínský']
};

export const regions = [
	'Praha', 'Středočeský', 'Jihočeský', 'Plzeňský', 'Karlovarský', 'Ústecký', 'Liberecký', 'Královéhradecký',
	'Pardubický', 'Vysočina', 'Jihomoravský', 'Olomoucký', 'Moravskoslezský', 'Zlínský'
];
/** „Jihomoravský kraj“, ale „Praha“ a „Vysočina“. */
export const regionName = (r: string) => (r.endsWith('ý') ? `${r} kraj` : r);

/** Kde nabídka leží. Obce mimo seznam si nesou souřadnice s sebou. */
export function spot(l: { place: string; at?: [number, number]; region?: string }) {
	const t = towns[l.place];
	if (t) return { at: [t[0], t[1]] as [number, number], region: t[2] };
	return l.at && l.region ? { at: l.at, region: l.region } : null;
}
export function far(a: [number, number], b: [number, number]) {
	return Math.hypot((a[0] - b[0]) * 0.645, a[1] - b[1]);
}
