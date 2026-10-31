# adri4you101.github.io

Portfolio personal de Adrián Fernández. SvelteKit 3 + Svelte 5, generado como sitio estático y publicado en GitHub Pages.

## Desarrollo

```sh
npm ci
npm run dev       # servidor local
npm run check     # tipos
npm run build     # genera ./build
npm run preview   # sirve ./build
```

## Estructura

```
src/
  routes/            solo composición de páginas
    +page.svelte     redirige a /es/ o /en/ según el navegador
    [lang]/          la página del portfolio en cada idioma
  lib/
    i18n/            idiomas soportados y detección
    content/         todos los textos y datos (es/en)
    components/      sections/ (Hero, Experience…) y ui/ (Button, ThemeToggle…)
    actions/         comportamiento reutilizable (reveal, tilt)
    styles/          tokens.css y global.css
  hooks.server.ts    pone <html lang> en cada página al generarla
```

## Seguridad

- Sitio 100% estático: sin backend ni API keys. Todo lo que hay en el bundle es público, así que nunca se usan secretos en variables `PUBLIC_`/`VITE_`.
- CSP estricta en `vite.config.ts` (hashes para los scripts en línea, `object-src 'none'`, `form-action 'none'`). Cualquier recurso externo nuevo se añade de forma explícita.
- CI (`.github/workflows/deploy.yml`): gitleaks, `npm audit --audit-level=high`, `svelte-check` y build antes de publicar. Actions fijadas por SHA y con permisos mínimos.
- Dependabot actualiza npm y Actions cada semana.
