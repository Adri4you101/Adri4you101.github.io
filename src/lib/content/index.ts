import type { Lang } from '#lib/i18n/index.js';

export const name = 'Adrián Fernández';

export const links = [
	{ icon: 'github', label: 'github', url: 'https://github.com/Adri4you101' },
	{ icon: 'linkedin', label: 'linkedin', url: 'https://www.linkedin.com/in/adrian-fernandez-ramos' },
	{ icon: 'email', label: 'email', url: 'mailto:adriandeveloper101@gmail.com' }
] as const;

type Project = { name: string; year: number; url: string };

/** To add a project, add a line here. Newest first. */
export const projects: Project[] = [
	{
		name: 'Football Result Predictor',
		year: 2026,
		url: 'https://adri4you101.github.io/football-result-predictor/'
	}
];

type Texts = {
	hello: string;
	what: string;
	intro: string;
	projects: string;
	switchLang: string;
	switchTheme: string;
};

export const texts: Record<Lang, Texts> = {
	es: {
		hello: 'Hola, soy Adrián.',
		what: 'Hago software.',
		intro: 'Vivo en Barcelona y aquí voy dejando las cosas que se me ocurren.',
		projects: 'proyectos',
		switchLang: 'english',
		switchTheme: 'Cambiar entre tema claro y oscuro'
	},
	en: {
		hello: "Hi, I'm Adrián.",
		what: 'I make software.',
		intro: 'I live in Barcelona, and this is where I leave the things I come up with.',
		projects: 'projects',
		switchLang: 'español',
		switchTheme: 'Switch between light and dark theme'
	}
};
