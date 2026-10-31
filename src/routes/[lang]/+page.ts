import { error } from '@sveltejs/kit';
import { isLang, languages } from '#lib/i18n/index.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => languages.map((lang) => ({ lang }));

export const load: PageLoad = ({ params }) => {
	if (!isLang(params.lang)) error(404, 'Not found');
	return { lang: params.lang };
};
