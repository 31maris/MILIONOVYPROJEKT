import { error } from '@sveltejs/kit';
import { tradeTopics } from '#lib/site.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => tradeTopics.map(({ slug }) => ({ slug }));
export const load: PageLoad = ({ params }) => {
	const topic = tradeTopics.find((t) => t.slug === params.slug);
	if (!topic) error(404, 'Nenalezeno');
	return { topic };
};
