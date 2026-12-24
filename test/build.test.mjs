// Checks the generated site in ./build. Run after `npm run build`.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const page = (path) => readFileSync(join('build', path, 'index.html'), 'utf8');
const pages = { 'es': 'es', 'es/proyectos': 'es', 'en': 'en', 'en/projects': 'en' };

test('every page exists in its language', () => {
	for (const [path, lang] of Object.entries(pages)) {
		assert.match(page(path), new RegExp(`<html lang="${lang}"`), path);
		assert.match(page(path), /<h1/, path);
	}
});

test('section names are not mixed between languages', () => {
	assert.ok(!existsSync('build/es/projects'));
	assert.ok(!existsSync('build/en/proyectos'));
});

test('home greets and links to the profiles', () => {
	assert.match(page('es'), /Hola, soy Adrián\./);
	assert.match(page('en'), /Hi, I(&#39;|')m Adrián\./);
	for (const lang of ['es', 'en']) {
		assert.match(page(lang), /href="https:\/\/github\.com\/Adri4you101"/);
		assert.match(page(lang), /href="https:\/\/www\.linkedin\.com\/in\/adrian-fernandez-ramos"/);
		assert.match(page(lang), /href="mailto:adriandeveloper101@gmail\.com"/);
	}
});

test('the moon flight is only on the home page and hidden from screen readers', () => {
	for (const lang of ['es', 'en']) assert.match(page(lang), /aria-hidden="true"[^>]*><canvas/);
	for (const path of ['es/proyectos', 'en/projects']) assert.doesNotMatch(page(path), /<canvas/);
});

test('the language switch keeps you on the same page', () => {
	assert.match(page('es'), /href="\/en\/"/);
	assert.match(page('es/proyectos'), /href="\/en\/projects\/"/);
	assert.match(page('en/projects'), /href="\/es\/proyectos\/"/);
});

test('alternate links use the real address', () => {
	assert.match(page('es'), /hreflang="en" href="https:\/\/adri4you101\.github\.io\/en\/"/);
});

test('project links leave this site, even on the same domain', () => {
	const link = /<a href="https:\/\/adri4you101\.github\.io\/football-result-predictor\/" rel="external"/;
	assert.match(page('es/proyectos'), link);
	assert.match(page('en/projects'), link);
});

test('projects are listed', () => {
	assert.match(page('es/proyectos'), /Football Result Predictor/);
	assert.match(page('en/projects'), /Football Result Predictor/);
});

test('no other contact details and nothing loaded from other sites', () => {
	const files = readdirSync('build', { recursive: true }).filter((f) => /\.(html|js|css|json)$/.test(f));
	for (const file of files) {
		const text = readFileSync(join('build', file), 'utf8');
		const emails = text.match(/[\w.%+-]+@[\w-]+(\.[\w-]+)*\.[a-z]{2,}/gi) ?? [];
		assert.deepEqual(emails.filter((email) => email !== 'adriandeveloper101@gmail.com'), [], file);
		assert.doesNotMatch(text, /tel:\+?\d|\+\(?34\)?[ -]?\d{3}/i, file);
		assert.doesNotMatch(text, /fonts\.(googleapis|gstatic)\.com/, file);
	}
	for (const path of Object.keys(pages)) {
		assert.doesNotMatch(page(path), /<(script|img|iframe)[^>]+src="https?:/, path);
	}
});
