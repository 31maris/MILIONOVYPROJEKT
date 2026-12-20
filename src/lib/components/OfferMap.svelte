<script lang="ts" module>
	export interface Pick { region: string; town: string; at?: [number, number] }
</script>

<script lang="ts">
	import type { FeatureCollection, MultiPolygon, Polygon } from 'geojson';
	import type { GeoJSONSource, Map as GlMap, Marker, StyleSpecification } from 'maplibre-gl';
	import { mount, onMount, unmount } from 'svelte';
	import { regionName, spot, towns } from '../towns';
	import type { Listing } from '../data';
	import CzMap from './CzMap.svelte';
	import Pin from './Pin.svelte';

	/*
	 * Podklad: OpenStreetMap přes OpenFreeMap. Hranice krajů a obcí: ČÚZK (CC BY 4.0), soubory ve static/mapa.
	 * Knihovna i data se stahují, až když se k mapě doscrolluje. Obce až po přiblížení.
	 */
	let { items, value, onpick }: { items: Listing[]; value: Pick; onpick: (p: Pick) => void } = $props();

	type Shapes = FeatureCollection<Polygon | MultiPolygon, { k: string; n: string }>;
	const NEAR = 7.7;
	const CZ: [[number, number], [number, number]] = [[12.09, 48.55], [18.86, 51.06]];

	let el: HTMLElement;
	let map = $state.raw<GlMap>();
	let lib: typeof import('maplibre-gl');
	let ready = $state(false);
	let failed = $state(false);
	let zoom = $state(0);
	/* Na malé mapě se celý kraj vejde už při menším přiblížení, i tak ukaž jeho města. */
	const close = $derived(zoom >= NEAR);
	const inside = $derived(!close && zoom >= 6.4 ? value.region : '');
	let boxes: Record<string, [[number, number], [number, number]]> = {};

	const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
	const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

	onMount(() => {
		const seen = new IntersectionObserver(([e]) => {
			if (!e.isIntersecting) return;
			seen.disconnect();
			load().catch(() => (failed = true));
		}, { rootMargin: '500px' });
		seen.observe(el);
		const theme = new MutationObserver(paint);
		theme.observe(document.documentElement, { attributeFilter: ['data-theme'] });
		return () => {
			seen.disconnect();
			theme.disconnect();
			map?.remove();
		};
	});

	async function load() {
		const [gl, { feature }, worker, , style, topo] = await Promise.all([
			import('maplibre-gl'),
			import('topojson-client'),
			import('maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'),
			import('maplibre-gl/dist/maplibre-gl.css'),
			fetch('https://tiles.openfreemap.org/styles/liberty').then((r) => r.json() as Promise<StyleSpecification>),
			fetch('/mapa/kraje.json').then((r) => r.json())
		]);
		lib = gl;
		gl.setWorkerUrl(worker.default);
		const regions = feature(topo, topo.objects.kraje) as unknown as Shapes;
		const land = feature(topo, topo.objects.cr) as unknown as Shapes | Shapes['features'][0];
		const shape = ('features' in land ? land.features[0] : land).geometry;
		const ring = shape.type === 'Polygon' ? shape.coordinates[0] : shape.coordinates[0][0];

		for (const f of regions.features) {
			const b: [[number, number], [number, number]] = [[180, 90], [-180, -90]];
			for (const p of f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates) {
				for (const [x, y] of p[0]) {
					b[0] = [Math.min(b[0][0], x), Math.min(b[0][1], y)];
					b[1] = [Math.max(b[1][0], x), Math.max(b[1][1], y)];
				}
			}
			boxes[f.properties.k] = b;
		}

		/* Z podkladu zmizí obchody, čísla silnic a 3D domy, popisky budou česky. */
		style.layers = style.layers.filter((l) => !/^(poi|highway-shield|road_shield|airport|label_country|label_state|building-3d|boundary)/.test(l.id));
		for (const l of style.layers) {
			if (l.type !== 'symbol') continue;
			if (l.id.startsWith('label_')) {
				l.layout = { ...l.layout, 'text-field': ['coalesce', ['get', 'name:cs'], ['get', 'name']] };
				l.minzoom = Math.max(l.minzoom ?? 0, NEAR);
				/* Města s nabídkami mají vlastní štítek. */
				const own: unknown = ['!', ['in', ['coalesce', ['get', 'name:cs'], ['get', 'name']], ['literal', Object.keys(towns)]]];
				l.filter = (l.filter ? ['all', l.filter, own] : own) as typeof l.filter;
			}
		}

		const m = new gl.Map({
			container: el, style, bounds: CZ, fitBoundsOptions: { padding: pad() }, minZoom: 4.6, maxZoom: 15,
			maxBounds: [[8.2, 46.6], [22.8, 52.9]], dragRotate: false, pitchWithRotate: false, touchPitch: false,
			cooperativeGestures: true, attributionControl: false,
			locale: {
				'CooperativeGesturesHandler.WindowsHelpText': 'Klikni do mapy a přibližuj kolečkem',
				'CooperativeGesturesHandler.MacHelpText': 'Klikni do mapy a přibližuj kolečkem',
				'CooperativeGesturesHandler.MobileHelpText': 'Mapu posuneš dvěma prsty',
				'NavigationControl.ZoomIn': 'Přiblížit', 'NavigationControl.ZoomOut': 'Oddálit',
				'AttributionControl.ToggleAttribution': 'Zdroje mapy', 'Map.Title': 'Mapa nabídek'
			}
		});
		m.touchZoomRotate.disableRotation();
		m.addControl(new gl.NavigationControl({ showCompass: false }), 'top-right');
		m.addControl(new gl.AttributionControl({ compact: true, customAttribution: 'Hranice © ČÚZK' }), 'bottom-right');

		m.on('load', () => {
			const under = m.getStyle().layers.find((l) => l.type === 'symbol')?.id;
			m.addSource('kraje', { type: 'geojson', data: regions, promoteId: 'k' });
			m.addSource('obce', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
			m.addSource('venku', {
				type: 'geojson',
				data: { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[[-10, 35], [40, 35], [40, 62], [-10, 62], [-10, 35]], ring] } }
			});
			m.addLayer({ id: 'kraje-fill', type: 'fill', source: 'kraje', paint: { 'fill-color': '#000', 'fill-opacity': 0 } }, under);
			m.addLayer({ id: 'obce-fill', type: 'fill', source: 'obce', minzoom: 8.2, paint: { 'fill-color': '#000', 'fill-opacity': 0 } }, under);
			m.addLayer({ id: 'obce-line', type: 'line', source: 'obce', minzoom: 8.2, paint: { 'line-color': '#5b6785', 'line-opacity': ['interpolate', ['linear'], ['zoom'], 8.2, 0, 9, 0.45], 'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0.5, 12, 1.6] } }, under);
			m.addLayer({ id: 'venku', type: 'fill', source: 'venku', paint: { 'fill-color': '#fff', 'fill-opacity': 0.82 } });
			m.addLayer({ id: 'kraje-line', type: 'line', source: 'kraje', layout: { 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': ['interpolate', ['linear'], ['zoom'], 5, 1.4, 9, 3.5] } });
			m.addLayer({ id: 'obec-on', type: 'line', source: 'obce', minzoom: 8.2, filter: ['==', ['get', 'n'], ''], layout: { 'line-join': 'round' }, paint: { 'line-color': '#000', 'line-width': 3 } });
			m.addLayer({ id: 'kraj-on', type: 'line', source: 'kraje', filter: ['==', ['get', 'k'], ''], layout: { 'line-join': 'round' }, paint: { 'line-color': '#000', 'line-width': 3.5 } });
			ready = true;
			paint();
		});

		let over = '';
		m.on('mousemove', 'kraje-fill', (e) => {
			const k = String(e.features?.[0]?.id ?? '');
			if (k === over) return;
			if (over) m.setFeatureState({ source: 'kraje', id: over }, { over: false });
			over = k;
			m.setFeatureState({ source: 'kraje', id: k }, { over: true });
			m.getCanvas().style.cursor = 'pointer';
		});
		m.on('mouseleave', 'kraje-fill', () => {
			if (over) m.setFeatureState({ source: 'kraje', id: over }, { over: false });
			over = '';
			m.getCanvas().style.cursor = '';
		});
		m.on('click', (e) => {
			const region = m.queryRenderedFeatures(e.point, { layers: ['kraje-fill'] })[0]?.properties.k as string | undefined;
			if (!region) return;
			const town = m.queryRenderedFeatures(e.point, { layers: ['obce-fill'] })[0]?.properties.n as string | undefined;
			if (town && region !== 'Praha') onpick({ region, town, at: [e.lngLat.lng, e.lngLat.lat] });
			else onpick({ region, town: '' });
		});

		/* Kolečko patří stránce, dokud se do mapy neklikne. */
		el.addEventListener('pointerdown', (e) => e.pointerType === 'mouse' && m.cooperativeGestures.disable());
		el.addEventListener('mouseleave', () => m.cooperativeGestures.enable());

		let asked = false;
		const zoomed = async () => {
			zoom = m.getZoom();
			if (asked || m.getZoom() < 7.9) return;
			asked = true;
			try {
				const t = await fetch('/mapa/obce.json').then((r) => r.json());
				await m.once('idle');
				m.getSource<GeoJSONSource>('obce')?.setData(feature(t, t.objects.obce) as unknown as Shapes);
			} catch {
				asked = false;
			}
		};
		m.on('zoom', zoomed);
		map = m;
	}

	const pad = () => (el.clientWidth < 600 ? { top: 24, bottom: 34, left: 14, right: 14 } : { top: 26, bottom: 34, left: 18, right: 18 });

	/* Čím víc nabídek, tím sytější kraj. */
	const perRegion = $derived.by(() => {
		const r: Record<string, Listing[]> = {};
		for (const l of items) {
			const s = spot(l);
			if (s) (r[s.region] ??= []).push(l);
		}
		return r;
	});
	const perTown = $derived.by(() => {
		const r: Record<string, { at: [number, number]; region: string; list: Listing[] }> = {};
		for (const l of items) {
			const s = spot(l);
			if (s) (r[l.place] ??= { ...s, list: [] }).list.push(l);
		}
		return r;
	});

	function paint() {
		if (!map || !ready) return;
		const accent = css('--accent');
		const most = Math.max(1, ...Object.values(perRegion).map((l) => l.length));
		for (const k in boxes) map.setFeatureState({ source: 'kraje', id: k }, { n: (perRegion[k]?.length ?? 0) / most });
		map.setPaintProperty('kraje-fill', 'fill-color', accent);
		map.setPaintProperty('kraje-fill', 'fill-opacity', [
			'interpolate', ['linear'], ['zoom'],
			7, ['+', ['case', ['boolean', ['feature-state', 'over'], false], 0.14, 0], ['*', 0.2, ['coalesce', ['feature-state', 'n'], 0]], 0.03],
			8.6, ['case', ['boolean', ['feature-state', 'over'], false], 0.04, 0]
		]);
		map.setPaintProperty('kraje-line', 'line-color', ['interpolate', ['linear'], ['zoom'], 7, css('--soft'), 8.2, accent]);
		map.setPaintProperty('kraj-on', 'line-color', css('--ink'));
		map.setPaintProperty('obec-on', 'line-color', accent);
	}
	$effect(() => {
		void perRegion;
		paint();
	});

	/* Výběr: obrys a přelet. */
	$effect(() => {
		if (!map || !ready) return;
		const { region, town, at } = value;
		map.setFilter('kraj-on', ['==', ['get', 'k'], region]);
		map.setFilter('obec-on', ['all', ['==', ['get', 'n'], town || '-'], ['==', ['get', 'k'], region]]);
		const duration = calm() ? 0 : 1100;
		if (town && at) map.easeTo({ center: at, zoom: Math.max(map.getZoom(), 10.2), duration });
		else map.fitBounds(boxes[region] ?? CZ, { padding: pad(), duration });
	});

	/* Štítky: z dálky kraje, zblízka města. */
	$effect(() => {
		if (!map || !ready) return;
		const m = map;
		const made: [Marker, ReturnType<typeof mount>][] = [];
		const put = (at: [number, number], props: { name: string; list: Listing[]; kind: 'kraj' | 'mesto'; small?: boolean; onclick: () => void }) => {
			const node = document.createElement('div');
			const pin = mount(Pin, { target: node, props });
			made.push([new lib.Marker({ element: node, anchor: props.kind === 'kraj' ? 'center' : 'bottom' }).setLngLat(at).addTo(m), pin]);
		};
		if (close || inside) {
			for (const [town, t] of Object.entries(perTown)) if (close || t.region === inside) put(t.at, { name: town, list: t.list, kind: 'mesto', small: !close, onclick: () => onpick({ region: t.region, town, at: t.at }) });
		} else {
			for (const k in middle) put(middle[k], { name: regionName(k).replace(' kraj', ''), list: perRegion[k] ?? [], kind: 'kraj', onclick: () => onpick({ region: k, town: '' }) });
		}
		return () => {
			for (const [marker, pin] of made) {
				marker.remove();
				unmount(pin);
			}
		};
	});

	/** Kam v kraji posadit štítek. */
	const middle: Record<string, [number, number]> = {
		Praha: [14.45, 50.09], Středočeský: [14.75, 49.78], Jihočeský: [14.45, 49.08], Plzeňský: [13.28, 49.6], Karlovarský: [12.75, 50.18], Ústecký: [13.75, 50.52],
		Liberecký: [14.95, 50.72], Královéhradecký: [15.85, 50.36], Pardubický: [16.05, 49.9], Vysočina: [15.65, 49.4], Jihomoravský: [16.6, 49.02],
		Olomoucký: [17.1, 49.58], Moravskoslezský: [17.9, 49.88], Zlínský: [17.8, 49.2]
	};
</script>

<div class={['frame', { ready }]}>
	<div class="still" aria-hidden={!failed}><CzMap region={value.region} />{#if failed}<p>Mapu se nepodařilo načíst. Vyber kraj v seznamu.</p>{/if}</div>
	<div class="gl" bind:this={el}></div>
</div>

<style>
	.frame { position: relative; height: clamp(380px, 46vw, 600px); border: 1.5px solid var(--line); border-radius: var(--r-l); overflow: hidden; background: #fff; isolation: isolate; }
	.still { position: absolute; inset: 0; display: grid; place-content: center; grid-template-columns: min(100%, 760px); padding: 30px; text-align: center; transition: opacity 0.5s; }
	.gl { position: absolute; inset: 0; opacity: 0; transition: opacity 0.6s; }
	.ready .gl { opacity: 1; }
	.ready .still { opacity: 0; }
	.frame :global(.maplibregl-map) { font: inherit; }
	.frame :global(.maplibregl-ctrl-group) { border-radius: var(--r-b); box-shadow: 0 2px 12px var(--shade); overflow: hidden; }
	.frame :global(.maplibregl-ctrl-group button) { width: 46px; height: 46px; }
	.frame :global(.maplibregl-ctrl-attrib) { font-size: 0.75rem; }
	.frame :global(.maplibregl-cooperative-gesture-screen) { background: rgb(7 22 66 / 0.55); font-size: 1.15rem; font-weight: 600; }
	.frame :global(.maplibregl-marker:hover), .frame :global(.maplibregl-marker:focus-within) { z-index: 5; }
</style>
