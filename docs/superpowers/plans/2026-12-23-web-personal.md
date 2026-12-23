# Web personal: plan de implementación

**Objetivo:** convertir el boceto aprobado en la web real, lista para publicar.
**Spec:** `docs/superpowers/specs/2026-12-23-web-personal-design.md`
**Ejecución:** directa, en una sesión. Sin commits ni publicación hasta que Adrián lo diga.

## Límites
- Sin teléfono en ninguna página; el único email es `adriandeveloper101@gmail.com`. Sin peticiones a otros dominios. Sin animaciones.
- CSP actual intacta. Única dependencia nueva: `@fontsource-variable/inter`.

## Qué podría fallar
- La página parpadea en negro al entrar con el tema claro guardado.
- `localStorage` bloqueado: el botón debe seguir funcionando.
- Al cambiar de idioma se pierde la página en la que estabas, o `<html lang>` se queda en el anterior.
- `/es/projects/` o `/en/proyectos/` no deben existir.
- En móvil estrecho (320 px) algo se sale de la pantalla.

## Tareas
- [x] **1. Prueba del resultado** (`test/build.test.mjs`, `npm test`): sobre `build/`, comprueba páginas, idioma, textos, privacidad y ausencia de recursos externos. Debe fallar antes de construir.
- [x] **2. Contenido** (`src/lib/content/index.ts`): `content: Record<Lang, Texts>` y `projects: Project[]` (`name`, `year`, `url`). Rutas en `src/lib/i18n/index.ts`: `homePath(lang)`, `projectsPath(lang)`, `otherLang(lang)`.
- [x] **3. Estilo e iconos**: `styles/global.css`, `components/icons.ts` (rejillas 12x12), `components/PixelIcon.svelte`, favicon.
- [x] **4. Páginas**: `[lang]/+layout` (cabecera y pie), `[lang]/+page` y `[lang]/[section]/+page`.
- [x] **5. Tema**: `static/theme.js` bloqueante en `<head>` y `components/ThemeToggle.svelte`.
- [x] **6. Cierre**: `npm test` en CI, README al día, comprobación en navegador (escritorio, móvil, claro, oscuro, CSP).
