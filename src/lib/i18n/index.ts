export const languages = ['es', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'en';

export function isLang(value: string): value is Lang {
	return (languages as readonly string[]).includes(value);
}

/** Picks the first supported language from the browser preferences. */
export function detectLang(preferred: readonly string[]): Lang {
	for (const tag of preferred) {
		const base = tag.toLowerCase().split('-')[0];
		if (isLang(base)) return base;
	}
	return defaultLang;
}

/** URL segment of the projects page in each language. */
export const projectsSegment: Record<Lang, string> = { es: 'proyectos', en: 'projects' };

export const homePath = (lang: Lang) => `/${lang}/`;
export const projectsPath = (lang: Lang) => `/${lang}/${projectsSegment[lang]}/`;
export const otherLang = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');
