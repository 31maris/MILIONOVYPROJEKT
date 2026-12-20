import { browser } from '$app/env';
import { colors, samples, type Kind, type Listing } from './data';
import { spot } from './towns';

function load<T>(key: string, fallback: T): T {
	if (!browser) return fallback;
	try {
		return JSON.parse(localStorage.getItem(key) ?? '') as T;
	} catch {
		return fallback;
	}
}

function save(key: string, value: unknown) {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch {
		/* Soukromé okno nebo plné úložiště: změna vydrží do zavření stránky. */
	}
}

class Store {
	own = $state<Listing[]>([]);
	saved = $state<string[]>([]);
	ready = $state(false);
	all = $derived([...this.own, ...samples]);

	/** Volá se až po hydrataci, aby se HTML ze serveru shodovalo s prohlížečem. */
	init() {
		if (this.ready) return;
		this.own = load<Listing[]>('spojka:own', []).map((l) => ({ ...l, color: l.color ?? colors[0] }));
		this.saved = load('spojka:saved', []);
		this.ready = true;
	}
	find(id: string) {
		return this.all.find((l) => l.id === id);
	}
	add(l: Listing) {
		this.own = [l, ...this.own];
		save('spojka:own', this.own);
	}
	remove(id: string) {
		this.own = this.own.filter((l) => l.id !== id);
		save('spojka:own', this.own);
	}
	boost(id: string) {
		this.own = this.own.map((l) => (l.id === id ? { ...l, boosted: !l.boosted } : l));
		save('spojka:own', this.own);
	}
	toggle(id: string) {
		this.saved = this.saved.includes(id) ? this.saved.filter((s) => s !== id) : [...this.saved, id];
		save('spojka:saved', this.saved);
	}
}
export const store = new Store();

export type KindFilter = Kind | 'vse' | 'prace';

class Filters {
	kind = $state<KindFilter>('vse');
	trade = $state('');
	place = $state('');
	form = $state('');
	query = $state('');
	saved = $state(false);

	reset() {
		this.kind = 'vse';
		this.trade = this.place = this.form = this.query = '';
		this.saved = false;
	}
}
export const filters = new Filters();

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function match(l: Listing, f: { kind: KindFilter; trade: string; place: string; form: string; query?: string }) {
	if (f.kind === 'prace' ? l.kind === 'clovek' : f.kind !== 'vse' && l.kind !== f.kind) return false;
	if (f.trade && l.trade !== f.trade) return false;
	if (f.place && l.place !== f.place && l.place !== 'Celá ČR' && spot(l)?.region !== f.place) return false;
	if (f.form && l.form !== f.form) return false;
	if (f.query) {
		const hay = plain([l.title, l.who, l.trade, l.place, spot(l)?.region ?? '', l.text].join(' '));
		return plain(f.query).split(/\s+/).every((w) => hay.includes(w));
	}
	return true;
}

/** Která karta se právě přelévá do detailu (nebo zpátky). */
export const morph = $state({ id: '' });

/** 1 nabídka, 2 nabídky, 5 nabídek */
export function count(n: number) {
	return `${n} ${n === 1 ? 'nabídka' : n >= 2 && n <= 4 ? 'nabídky' : 'nabídek'}`;
}
