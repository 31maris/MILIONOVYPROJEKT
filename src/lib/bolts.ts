/**
 * Šroubky: kredity, za které se nabídka topuje a zvýrazňuje.
 * V prototypu se nic neplatí. Ceny balíčků jsou návrh.
 */
export const START = 100;
export const DAILY = 5;
export const FIRST = 30;
export const MAX = 20;

export const packs = [
	{ name: 'Hrst', n: 100, extra: 0, price: 99 },
	{ name: 'Krabička', n: 300, extra: 30, price: 279 },
	{ name: 'Bedna', n: 850, extra: 150, price: 749 }
];

export type Extra = 'frame' | 'rush' | 'pulse';
export const extras: Record<Extra, { name: string; hint: string; cost: number }> = {
	frame: { name: 'Barevný řádek', hint: 'Podklad ve tvojí barvě', cost: 40 },
	rush: { name: 'Štítek Spěchá', hint: 'Hned vedle nadpisu', cost: 25 },
	pulse: { name: 'Pulzující bod', hint: 'Město na mapě se vlní', cost: 30 }
};

/** 1 šroubek, 2 šroubky, 5 šroubků */
export const bolts = (n: number) => `${n.toLocaleString('cs-CZ')} ${n === 1 ? 'šroubek' : n >= 2 && n <= 4 ? 'šroubky' : 'šroubků'}`;
