/** Zjednodušená hranice ČR a poloha měst (zeměpisná délka, šířka). */
const border = [
	[12.09, 50.25], [12.2, 50.32], [12.5, 50.4], [12.92, 50.43], [13.2, 50.5], [13.5, 50.63], [13.85, 50.73], [14.25, 50.88],
	[14.39, 50.9], [14.3, 51.04], [14.5, 51.04], [14.6, 50.93], [14.82, 50.87], [15.02, 51.01], [15.17, 51.01], [15.28, 50.89],
	[15.37, 50.78], [15.73, 50.74], [15.98, 50.69], [16.33, 50.66], [16.45, 50.58], [16.2, 50.43], [16.36, 50.37], [16.55, 50.22],
	[16.7, 50.1], [16.87, 50.2], [17.0, 50.25], [16.92, 50.43], [17.2, 50.38], [17.43, 50.27], [17.72, 50.31], [17.75, 50.2],
	[17.62, 50.16], [17.75, 50.08], [17.87, 49.98], [18.05, 50.04], [18.33, 49.93], [18.57, 49.91], [18.63, 49.72], [18.83, 49.64],
	[18.85, 49.52], [18.55, 49.49], [18.4, 49.39], [18.18, 49.28], [18.1, 49.08], [17.9, 49.01], [17.6, 48.83], [17.4, 48.81],
	[17.19, 48.87], [16.95, 48.62], [16.9, 48.71], [16.6, 48.78], [16.1, 48.75], [15.6, 48.89], [15.0, 49.01], [14.98, 48.78],
	[14.7, 48.59], [14.33, 48.55], [14.05, 48.62], [13.83, 48.77], [13.5, 48.94], [13.2, 49.13], [13.03, 49.26], [12.77, 49.34],
	[12.66, 49.43], [12.5, 49.69], [12.4, 49.76], [12.55, 49.91], [12.25, 50.06], [12.2, 50.15]
];
const K = 0.645;
export const W = 448;
export const H = 262;
const x = (lon: number) => (lon - 12) * 100 * K;
const y = (lat: number) => (51.1 - lat) * 100;

const at: Record<string, [number, number]> = {
	Praha: [14.43, 50.08], Brno: [16.61, 49.2], Ostrava: [18.2, 49.8], Plzeň: [13.38, 49.75], Olomouc: [17.25, 49.6],
	Liberec: [15.06, 50.77], 'Hradec Králové': [15.83, 50.21], 'České Budějovice': [14.47, 48.97], Zlín: [17.67, 49.2]
};
const tint: Record<string, string> = {
	Praha: '#e5484d', Brno: '#ff8f1f', Ostrava: '#3f78f2', Plzeň: '#f5b90a', Olomouc: '#8e5cf0',
	Liberec: '#12a594', 'Hradec Králové': '#ee5f9b', 'České Budějovice': '#35a853', Zlín: '#17a9cf'
};
/** Kam v oblasti posadit popisek, aby se na mobilu nepřekrývaly. */
const label: Record<string, [number, number]> = {
	Praha: [146, 108], Brno: [284, 198], Ostrava: [409, 140], Plzeň: [72, 138], Olomouc: [332, 148],
	Liberec: [194, 46], 'Hradec Králové': [252, 94], 'České Budějovice': [163, 193], Zlín: [374, 186]
};
export const outline = `M${border.map(([a, b]) => `${x(a).toFixed(1)} ${y(b).toFixed(1)}`).join('L')}z`;

/** Oblast města: všechno, co k němu má blíž než k ostatním. Obdélník mapy se postupně ořezává osami. */
type P = [number, number];
/* Střed Olomouce je pro dělení posunutý na západ, aby k ní patřil i celý Jeseník. */
const seed = (name: string): P => (name === 'Olomouc' ? [x(17.02), y(49.7)] : [x(at[name][0]), y(at[name][1])]);
function area(name: string) {
	const [mx, my] = seed(name);
	let poly: P[] = [[-9, -9], [W + 9, -9], [W + 9, H + 9], [-9, H + 9]];
	for (const other in at) {
		if (other === name) continue;
		const [ox, oy] = seed(other);
		const side = ([px, py]: P) => (px - (mx + ox) / 2) * (ox - mx) + (py - (my + oy) / 2) * (oy - my);
		poly = poly.flatMap((p, i) => {
			const q = poly[(i + 1) % poly.length];
			const [a, b] = [side(p), side(q)];
			const keep: P[] = a <= 0 ? [p] : [];
			if (a < 0 !== b < 0) keep.push([p[0] + ((q[0] - p[0]) * a) / (a - b), p[1] + ((q[1] - p[1]) * a) / (a - b)]);
			return keep;
		});
	}
	return `M${poly.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L')}z`;
}

export const cities = Object.entries(at).map(([name, [a, b]]) => ({
	name, color: tint[name], area: area(name),
	x: (x(a) / W) * 100, y: (y(b) / H) * 100,
	left: (label[name][0] / W) * 100, top: (label[name][1] / H) * 100
}));
