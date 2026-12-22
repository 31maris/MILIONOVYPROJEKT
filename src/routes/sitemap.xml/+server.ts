import { samples } from '#lib/data.ts';
import { DEMO, regionTopics, SITE, tradeTopics } from '#lib/site.ts';

export const prerender = true;

export function GET() {
	const paths = [
		'/', '/pridat',
		...tradeTopics.map((t) => `/obor/${t.slug}`),
		...regionTopics.map((t) => `/kraj/${t.slug}`),
		...(DEMO ? [] : samples.map((l) => `/nabidka/${l.id}`))
	];
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `\t<url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
