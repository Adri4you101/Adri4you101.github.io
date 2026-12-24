# Web personal: diseño

Fecha: 2026-12-23 · Estado: aprobado el 2026-12-23
Boceto: [2026-12-23-web-personal-boceto.html](2026-12-23-web-personal-boceto.html) (de usar y tirar; sirve de referencia visual)

## Para qué
Un sitio propio, sencillo y reconocible, donde Adrián va dejando los proyectos e ideas que se le ocurren. No espera muchas visitas.

**No es:** una repetición de LinkedIn, un currículum ni un blog.
**Sería un fallo si:** se complica, se llena de efectos o cuesta tanto añadir algo que deja de actualizarse.

## Qué tiene
**Portada**
- Arriba: el nombre y un enlace a "proyectos".
- Titular en dos tonos: "Hola, soy Adrián. / Hago software."
- Una frase y tres enlaces: GitHub, LinkedIn y email.
- Pie: año, cambio de idioma y cambio de tema.

**Proyectos**
- Lista de nombre y año, cada uno con su enlace.
- Empieza con Football Result Predictor. Puede estar casi vacía.

## Cómo se ve
- Negro puro por defecto, con versión clara. Solo blanco, negro y grises.
- Letra Inter. Titular grande y compacto; todo lo demás, a un mismo tamaño salvo el pie.
- Una columna estrecha con mucho aire.
- Iconos pixelados propios de 12x12 a 24 px: GitHub, LinkedIn, email, sol, luna y una "A" para la pestaña.
- Una sola animación (24-12-2026, aprobada): en la portada, un cohete pixelado en grises vuela a la luna y se posa. Dura unos 8 s, una vez por carga, y nunca pasa sobre el texto. Con las animaciones desactivadas sale ya posado. Los enlaces solo cambian el subrayado al señalarlos.

## Enfoques considerados
1. **Página mínima y lista de proyectos aparte (elegido).** Es lo más sencillo y crece sin rediseñar.
2. **Portafolio con experiencia y casos.** Enseña más, pero repite LinkedIn.
3. **Web con un efecto protagonista** (reloj, faros, ruta...). Se vieron nueve propuestas y no gustó ninguna.

## Decisiones técnicas (de Claude; a Adrián le dan igual)
- Se sigue con el SvelteKit estático del repo, en español e inglés, publicado en GitHub Pages.
- Cada idioma tiene sus páginas: `/es/`, `/es/proyectos/`, `/en/`, `/en/projects/`.
- La letra se sirve desde la propia web, sin pedir nada a Google.
- Textos y proyectos viven en un archivo de contenido: añadir un proyecto es añadir una entrada.
- El tema elegido se recuerda y no parpadea al cargar.
- Funciona con teclado y lector de pantalla, y en móvil.
- Se mantienen la CSP estricta y las comprobaciones de CI actuales.

## Fuera de esta versión
- Foto: cuando haya una que le guste. Idea guardada: pixelada en blanco y negro, nítida al señalarla.
- Páginas personales, blog y mapa de Extremadura.
- El teléfono no se publica. El email de contacto es `adriandeveloper101@gmail.com`; ningún otro.
