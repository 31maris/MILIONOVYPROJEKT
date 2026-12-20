import { samples } from '#lib/data.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => samples.map(({ id }) => ({ id }));
export const load: PageLoad = ({ params }) => ({ sample: samples.find((l) => l.id === params.id) ?? null });
