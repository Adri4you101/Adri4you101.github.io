import { error } from '@sveltejs/kit';
import { languages, projectsSegment } from '#lib/i18n/index.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () =>
	languages.map((lang) => ({ lang, section: projectsSegment[lang] }));

export const load: PageLoad = async ({ params, parent }) => {
	const { lang } = await parent();
	if (params.section !== projectsSegment[lang]) error(404, 'Not found');
};
