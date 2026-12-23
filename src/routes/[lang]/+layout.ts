import { error } from '@sveltejs/kit';
import { isLang } from '#lib/i18n/index.js';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = ({ params }) => {
	if (!isLang(params.lang)) error(404, 'Not found');
	return { lang: params.lang };
};
