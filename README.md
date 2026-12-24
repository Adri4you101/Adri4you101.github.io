# adri4you101.github.io

Web personal de Adrián Fernández. SvelteKit 3 + Svelte 5, generado como sitio estático y publicado en GitHub Pages.

## Desarrollo

```sh
npm ci
npm run dev       # servidor local
npm run check     # tipos
npm run build     # genera ./build
npm test          # comprueba ./build (ejecutar después de build)
npm run preview   # sirve ./build
```

## Añadir un proyecto

Añade una línea a `projects` en `src/lib/content/index.ts`. Los textos en español e inglés están en ese mismo archivo.

## Estructura

```
src/
  routes/
    +page.svelte       redirige a /es/ o /en/ según el navegador
    [lang]/            cabecera, pie y portada
      [section]/       lista de proyectos (/es/proyectos/, /en/projects/)
  lib/
    content/           textos, enlaces y proyectos
    i18n/              idiomas y rutas
    components/        PixelIcon, ThemeToggle, MoonFlight y las rejillas de los iconos
    flight/            vuelo a la luna: route.ts (recorrido) y draw.ts (dibujo)
    styles/            colores y estilos globales
  hooks.server.ts      pone <html lang> en cada página al generarla
static/theme.js        aplica el tema guardado antes de pintar la página
test/                  comprobaciones del vuelo y de la web generada
docs/superpowers/      diseño y plan
```

## Seguridad

- Sitio 100% estático: sin backend ni API keys. Todo lo que hay en el bundle es público, así que nunca se usan secretos en variables `PUBLIC_`/`VITE_`.
- CSP estricta en `vite.config.ts` (hashes para los scripts en línea, `object-src 'none'`, `form-action 'none'`). Cualquier recurso externo nuevo se añade de forma explícita.
- CI (`.github/workflows/deploy.yml`): gitleaks, `npm audit --audit-level=high`, `svelte-check`, build y pruebas antes de publicar. Actions fijadas por SHA y con permisos mínimos.
- Dependabot actualiza npm y Actions cada semana.
