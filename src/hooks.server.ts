import type { Handle } from '@sveltejs/kit/hooks';
import { defaultLang, isLang } from '#lib/i18n/index.js';

/** Sets <html lang> per page, also at prerender time. */
export const handle: Handle = ({ event, resolve }) => {
	const segment = event.url.pathname.split('/')[1] ?? '';
	const lang = isLang(segment) ? segment : defaultLang;
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', lang)
	});
};
