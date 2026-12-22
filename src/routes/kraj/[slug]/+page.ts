import { error } from '@sveltejs/kit';
import { regionTopics } from '#lib/site.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => regionTopics.map(({ slug }) => ({ slug }));
export const load: PageLoad = ({ params }) => {
	const topic = regionTopics.find((t) => t.slug === params.slug);
	if (!topic) error(404, 'Nenalezeno');
	return { topic };
};
