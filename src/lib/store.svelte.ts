import { browser } from '$app/env';
import { colors, samples, type Kind, type Listing } from './data';
import { DAILY, extras, FIRST, START, type Extra } from './bolts';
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

const DAY = 864e5;
const today = () => new Date().toLocaleDateString('sv');

class Store {
	own = $state<Listing[]>([]);
	saved = $state<string[]>([]);
	ready = $state(false);
	all = $derived([...this.own, ...samples]);
	/** Peněženka se šroubky. */
	balance = $state(START);
	log = $state<{ n: number; what: string }[]>([{ n: START, what: 'Na začátek' }]);
	#day = $state('');
	#first = false;
	canClaim = $derived(this.ready && this.#day !== today());

	/** Volá se až po hydrataci, aby se HTML ze serveru shodovalo s prohlížečem. */
	init() {
		if (this.ready) return;
		this.own = load<Listing[]>('klapni:own', []).map((l) => {
			const until = l.until ?? Date.now() + 7 * DAY;
			return { ...l, color: l.color ?? colors[0], ...(l.boosted && { boosted: until > Date.now(), until, power: l.power ?? 10 }) };
		});
		const w = load<{ balance: number; log: { n: number; what: string }[]; day: string; first: boolean } | null>('klapni:sroubky', null);
		if (w) {
			this.balance = w.balance;
			this.log = w.log;
			this.#day = w.day;
			this.#first = w.first;
		}
		this.saved = load('klapni:saved', []);
		this.ready = true;
	}
	find(id: string) {
		return this.all.find((l) => l.id === id);
	}
	add(l: Listing) {
		this.own = [l, ...this.own];
		save('klapni:own', this.own);
		if (!this.#first) {
			this.#first = true;
			this.earn(FIRST, 'Odměna za první nabídku');
		}
	}
	remove(id: string) {
		this.own = this.own.filter((l) => l.id !== id);
		save('klapni:own', this.own);
	}
	#edit(id: string, change: Partial<Listing>) {
		this.own = this.own.map((l) => (l.id === id ? { ...l, ...change } : l));
		save('klapni:own', this.own);
	}
	earn(n: number, what: string) {
		this.balance += n;
		this.log = [{ n, what }, ...this.log].slice(0, 40);
		save('klapni:sroubky', { balance: this.balance, log: this.log, day: this.#day, first: this.#first });
	}
	claim() {
		if (!this.canClaim) return;
		this.#day = today();
		this.earn(DAILY, 'Denní dávka');
	}
	boost(id: string, days: number, power: number) {
		if (this.balance < days * power) return;
		this.#edit(id, { boosted: true, power, until: Date.now() + days * DAY });
		this.earn(-days * power, `Topování: ${this.find(id)?.title}`);
	}
	/** Za celé nevyčerpané dny se šroubky vracejí, načatý den ne. */
	refund(l: Listing) {
		return l.boosted && l.until ? Math.max(0, Math.floor((l.until - Date.now()) / DAY)) * (l.power ?? 0) : 0;
	}
	unboost(id: string) {
		const l = this.find(id);
		if (!l) return;
		const back = this.refund(l);
		this.#edit(id, { boosted: false });
		if (back) this.earn(back, `Vráceno: ${l.title}`);
	}
	extra(id: string, k: Extra) {
		if (this.balance < extras[k].cost || this.find(id)?.[k]) return;
		this.#edit(id, { [k]: true });
		this.earn(-extras[k].cost, extras[k].name);
	}
	/** Kolikátá by nabídka byla mezi topovanými. Při stejné síle je výš ta novější. */
	rank(id: string, power: number) {
		return 1 + this.all.filter((l) => l.boosted && l.id !== id && (l.power ?? 0) > power).length;
	}
	toggle(id: string) {
		this.saved = this.saved.includes(id) ? this.saved.filter((s) => s !== id) : [...this.saved, id];
		save('klapni:saved', this.saved);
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
	/** Rozbalený celý výpis. Drží se tady, aby přežil návrat z detailu. */
	all = $state(false);

	reset() {
		this.kind = 'vse';
		this.trade = this.place = this.form = this.query = '';
		this.saved = this.all = false;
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
