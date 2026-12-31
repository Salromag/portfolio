# 間 · Portfolio

Portfolio personal trilingüe (ES / EN / VAL) de **Salva Romero**, desarrollador frontend con diez años de
experiencia en Angular, formularios dinámicos, librerías open source e implantación de IA en
negocios, además de consultoría y asesoramiento en seguridad web. Estética japonesa de tinta y
pincel: papel washi, sumi, un único acento bermellón y un enso dibujado a trazo.

Construido con **Angular 22**, componentes standalone y signals. Sin librerías de UI, sin
frameworks de CSS: solo SCSS con design tokens.

![Hero](../shots/01-hero.png)

Perfiles enlazados desde la página:

- GitHub — [@Salromag](https://github.com/Salromag)
- LinkedIn — [in/salva-romero-aguilar](https://www.linkedin.com/in/salva-romero-aguilar/)
- npm — [~salromagu](https://www.npmjs.com/~salromagu)

---

## Arrancar

```bash
cd portfolio
npm install
npm start          # http://localhost:4200
```

```bash
npm run build      # → dist/portfolio/browser
npm test           # vitest + jsdom
```

Requisitos: Node 20+ y npm.

---

## Personalizar el contenido

Todo el texto vive en **`src/app/core/content.ts`**. No hay cadenas sueltas por los componentes.

| Qué                                               | Dónde                            |
| ------------------------------------------------- | -------------------------------- |
| Nombre, email, ubicación, redes                   | `PROFILE`                        |
| Textos en español                                 | `CONTENT.es`                     |
| Textos en inglés                                  | `CONTENT.en`                     |
| Textos en valencià                                | `CONTENT.ca`                     |
| Proyectos (grupos, título, año/`site`, tags, URL) | `CONTENT.<idioma>.work.groups`   |
| Secciones del menú                                | `CONTENT.<idioma>.nav`           |
| Habilidades                                       | `CONTENT.<idioma>.skills.groups` |

Los tres idiomas comparten la misma interfaz `PortfolioContent`, así que TypeScript te avisa si
añades un campo en uno y olvidas los otros.

> **Pendiente:** `PROFILE.email` es un marcador (`hola@salromagu.dev`). Cámbialo por tu dirección
> real antes de publicar.

### Proyectos que aparecen

El trabajo vive en **una sola sección con pestañas**: `work.groups[0]` es **open source** y
`work.groups[1]`, **clientes**. Añadir un grupo nuevo crea una pestaña más sin tocar el componente.

**源 Open source**

| Proyecto          | Qué es                                                    | Enlace                                                |
| ----------------- | --------------------------------------------------------- | ----------------------------------------------------- |
| `ngx-mat-form`    | Formularios dinámicos desde un esquema JSON, con Material | [GitHub](https://github.com/Salromag/ngx-mat-form)    |
| `ngx-alertifying` | Alertas y notificaciones para Angular                     | [GitHub](https://github.com/Salromag/ngx-alertifying) |

**客 Clientes**

| Proyecto          | Qué es                                                                          | Enlace                                              |
| ----------------- | ------------------------------------------------------------------------------- | --------------------------------------------------- |
| Reformas Benlloch | Web corporativa para reformas integrales en Llíria (Valencia), hecha en Angular | [reformasbenlloch.es](https://reformasbenlloch.es/) |

Para añadir otro cliente basta con copiar un objeto dentro de `groups[1].projects`. Los proyectos
de cliente no llevan `year`: usan `site` (`reformasbenlloch.es`) y esa es la etiqueta que aparece a
la derecha de la fila.

Un proyecto puede llevar además un `preview` con la captura que se muestra en la tarjeta:
`src`, `srcset`, `width`, `height` y `alt`. La captura se enmarca como una ventana de navegador,
ocupa la columna derecha en escritorio con la misma altura que el contenido de la tarjeta y pasa
debajo del texto, manteniendo su proporción, en pantallas estrechas. En sustitución del dominio y
la flecha laterales, el dominio aparece en la barra del marco. En Reformas Benlloch se usan dos
variantes optimizadas de la captura original
(`public/reformasbenlloch.es-preview-800.jpg` y `public/reformasbenlloch.es-preview-1600.jpg`).

### Pestañas

La sección de trabajos es un `tablist` de verdad, no botones con `display: none`:

- `role="tab"` / `role="tabpanel"`, `aria-selected`, `aria-controls` y `aria-labelledby` enlazados.
- Roving `tabindex`: solo la pestaña activa es tabulable (0) y el resto queda en −1.
- Teclado: ← → ↑ ↓ cambian de pestaña y mueven el foco; Inicio y Fin saltan a los extremos.
- El panel inactivo usa el atributo `hidden`, así que sus enlaces tampoco entran en el tabulador.

Añadir un grupo en `work.groups` crea una pestaña nueva sin tocar el componente: el contador, la
numeración y el estado activo se calculan solos.

### Viaje horizontal en 3D

La página es un recorrido de cinco escenas —inicio, sobre mí, trabajos, herramientas y contacto—
que avanzan en horizontal. El scroll vertical del navegador sigue siendo el motor: el contenedor
`.journey` reserva una altura equivalente al recorrido y su viewport queda pegado a la pantalla,
de modo que rueda, teclado, gestos y barra de scroll siguen funcionando de forma nativa.

- **Escenas**: cada `app-*` es un `.journey__panel` de `100vw` por `100svh`. El último panel
  envuelve contacto y pie para cerrar el relato.
- **Capa 3D**: `App` mide los paneles, calcula la distancia total y escribe en cada uno
  `--scene-ry`, `--scene-tz`, `--scene-scale`, `--scene-opacity` y `--scene-focus`. La escena
  activa queda plana y las vecinas giran, retroceden y se atenúan. El desplazamiento se interpola
  en un `requestAnimationFrame` para que la cámara no dé tirones.
- **Narrativa**: el rail lateral de capítulos resalta el número activo. En la cabecera, el hilo
  bermellón avanza con el recorrido y, al cambiar de escena, se enrosca en un pequeño enso que
  viaja hasta el siguiente capítulo antes de volver a reposar como línea. Las secciones conservan
  sus kanjis y filetes de pincel. El enlace «Desliza» del hero y las anclas de la cabecera llevan
  a la escena correspondiente; al pulsar una ancla se actualiza el hash y `popstate` permite
  volver atrás.
- **Navegación entre capítulos**: cada entrada del rail es un botón que salta a su escena. En
  móvil el rail se convierte en un dock inferior; con teclado, `←` / `→`, `PageUp` / `PageDown` y
  `Home` / `End` también recorren los capítulos sin interferir con las pestañas de Trabajos.
- **Gestos**: además de la rueda, un gesto horizontal del trackpad, `Shift` + rueda o un swipe
  horizontal en táctil avanzan el mismo recorrido. El foco de teclado que entra en otra escena la
  trae a pantalla.
- **Trabajos**: la cabecera y las pestañas quedan fijas dentro de la escena; solo el panel de la
  pestaña activa tiene scroll vertical. Así la lista admite cualquier número de proyectos sin
  recortar ninguno y los tabs siguen siempre accesibles, también en móvil. El listado se organiza
  en dos columnas y un último proyecto impar ocupa el ancho completo.
- **Contenido largo**: si otra escena no cabe a lo alto (móvil, textos largos), su sección tiene
  scroll vertical interno y el resto del recorrido sigue esperando. En escritorio y tabletas las
  escenas caben sin scroll interno.
- **Movimiento reducido**: con `prefers-reduced-motion: reduce` no se activa `is-horizontal` y la
  página vuelve al flujo vertical clásico, sin sección fija ni transforms 3D.

Los estilos compartidos de las escenas están en `src/styles/_journey.scss`; la mecánica de scroll,
anclas, foco y gestos en `src/app/app.ts`, y la construcción 3D en `src/app/app.scss`.

### Idiomas

Tres idiomas: castellano, inglés y **valencià**. `LanguageService`
(`src/app/core/language.service.ts`) guarda la elección en `localStorage`, la detecta desde
`navigator.languages` la primera vez y actualiza `<html lang>`, el `<title>` y la meta description
al cambiar. El selector **ES / EN / VAL** está en la cabecera (en el menú móvil solo hay
navegación).

`LANGUAGES` (en el mismo archivo, exportado) define las tres opciones con su etiqueta corta y su
endónimo; el componente de la cabecera solo recorre ese array, así que **añadir un idioma es
añadir un objeto ahí y un bloque en `CONTENT`**.

Detalles que no son obvios:

- El valenciano es una variante del catalán, así que el documento se marca como
  `lang="ca-valencia"` (etiqueta BCP 47 válida, que degrada a `ca` donde no se reconozca la
  variante). El mapa `HTML_LANG` traduce el código interno al atributo.
- Cada botón del selector lleva su propio `lang`, para que el lector de pantalla pronuncie «VAL»
  como valenciano y no con la fonética del idioma activo.

### Tema claro y oscuro (夜)

El botón 月 / 日 de la cabecera alterna entre papel washi y papel sumi. `ThemeService`
(`src/app/core/theme.service.ts`) escribe `data-theme="light|dark"` en `<html>` y guarda la
elección en `localStorage`.

- La primera visita sigue `prefers-color-scheme` del sistema y **no** guarda nada, así que el
  tema sigue cambiando con el sistema hasta que el visitante elija uno.
- Un script diminuto en `src/index.html` resuelve el tema _antes_ del primer pintado, así que no
  hay destello del tema equivocado al cargar.
- También actualiza `<meta name="theme-color">` y `color-scheme`, para que la barra del navegador
  y los controles nativos acompañen.

Todo el tema son tokens en `src/styles.scss`: `:root` define el modo claro y
`:root[data-theme='dark']` sobreescribe los mismos nombres. Si añades un color nuevo, defínelo en
los dos bloques.

---

## Estructura

```
src/
├─ index.html                      fuentes, meta y favicon
├─ styles.scss                     tokens, reset, utilidades, grano, reveal
├─ styles/_brush.scss              el trazo de pincel reutilizable (mask)
├─ styles/_journey.scss            escenas del viaje horizontal y ajustes por viewport
└─ app/
   ├─ app.ts / .html / .scss       recorrido horizontal, escenas 3D, rail e hilo de progreso
   ├─ core/
   │  ├─ content.ts                ← todo el contenido editable
   │  ├─ language.service.ts       estado de idioma (signals) + persistencia
   │  ├─ theme.service.ts          tema claro / oscuro + persistencia
   │  └─ reveal.directive.ts       aparición al hacer scroll (IntersectionObserver)
   ├─ components/
   │  ├─ site-header/              navegación, toggle de idioma, menú móvil
   │  ├─ ink-layer/                pinceladas fijas de fondo con parallax de recorrido
   │  └─ site-footer/
   └─ sections/
      ├─ hero/                     nombre, enso 円相 y llamadas a la acción
      │  └─ enso.path.ts           trazo generado (no editar a mano)
      ├─ about/                    biografía + datos rápidos
      ├─ work/                     pestañas + lista editorial de proyectos
      ├─ skills/                   seis grupos: herramientas, diseño, IA y seguridad
      └─ contact/                  email, redes y banda seigaiha 青海波
tools/
├─ enso-gen.mjs                    genera el trazo del enso
└─ stroke-gen.mjs                   genera las pinceladas del fondo
```

---

## Sistema de diseño

Tokens en `src/styles.scss` (`:root`):

| Token            | Claro               | Oscuro     | Uso                              |
| ---------------- | ------------------- | ---------- | -------------------------------- |
| `--paper`        | `#f3efe6`           | `#131110`  | fondo (washi / sumi)             |
| `--paper-raised` | `#faf7f0`           | `#1b1816`  | bloques de contacto y pie        |
| `--ink`          | `#191814`           | `#f1ebdf`  | texto principal                  |
| `--shu`          | `#b23a2b`           | `#d9614c`  | acento bermellón (朱), el único  |
| `--hair`         | 14 % tinta          | 13 % tinta | filetes de 1 px                  |
| `--veil`         | 82 % papel          | 82 % papel | fondo translúcido de la cabecera |
| `--font-display` | Yuji Boku           | —          | titulares y kanji (pincel)       |
| `--font-body`    | Zen Kaku Gothic New | —          | texto                            |
| `--font-mono`    | JetBrains Mono      | —          | etiquetas y números              |

Detalles de la estética:

- **円相 (enso)** en el hero: trazo de pincel con grosor variable, generado por
  `tools/enso-gen.mjs`, que gira siempre de forma continua (48 s) sobre una capa compuesta y, al
  pasar el ratón, respira en bucle (3,4 s) encogiéndose junto a su halo.
- **筆 (pinceladas)**: trazos sueltos al fondo, con grosor variable y opacidad muy baja, cada uno
  a su profundidad de parallax (ver abajo).
- **Pinceladas**: el filete de cada sección, el subrayado de los enlaces y el indicador de las
  pestañas son un mismo trazo irregular, aplicado como `mask` para que tome el color del texto.
- **間 (ma)**: el hueco es parte del diseño; las secciones respiran con `--section-y`.
- **Grano de papel**: capa `feTurbulence` fija en `body::after`.
- **青海波 (seigaiha)**: ondas concéntricas dibujadas con `radial-gradient` al final del contacto.
- **Kanji verticales**: `writing-mode: vertical-rl` en los laterales de sección.

Las fuentes se cargan desde Google Fonts con `display=swap` y una pila de reserva del sistema, así
que la página sigue siendo legible sin conexión.

### Por qué los titulares van en minúscula

Yuji Boku es una fuente de pincel con unas mayúsculas ambiguas: la **R** se lee como **A** y la
**M** como una lambda. «Romero» parecía «Aomero» y «Menos» parecía «Λenos». Sus minúsculas, en
cambio, son puro trazo y se leen perfectamente, así que los titulares (`h1`–`h4` y los nombres de
proyecto) se fuerzan a minúscula.

Eso deja un sistema tipográfico con dos voces: **pincel en minúscula** para lo que se dice y
**mono en mayúscula** para lo que se etiqueta (`OPEN SOURCE`, `LIBRERÍA ANGULAR`). Si algún día
cambias de fuente de display a una con mayúsculas legibles, quita el `text-transform` de `h1–h4`
en `src/styles.scss` y de `.work__name` / `.drawer__label`.

### El trazo del enso

`tools/enso-gen.mjs` no dibuja un círculo con `stroke`: calcula dos bordes separados por un grosor
variable a lo largo de 330° de arco y los une en una forma rellena. Así el trazo arranca grueso,
engorda en el centro y muere en punta, como un pincel de verdad.

```bash
node tools/enso-gen.mjs     # reescribe src/app/sections/hero/enso.path.ts
```

La rugosidad del borde no está en el path, sino en un filtro SVG del componente
(`feTurbulence` + `feDisplacementMap`), que es lo que hace que parezca tinta sobre papel.

### La capa de tinta (筆)

`InkLayer` (`src/app/components/ink-layer/`) pinta una serie de pinceladas sueltas repartidas por
la pantalla, casi todas entrando desde los márgenes.

Los trazos no son líneas: `tools/stroke-gen.mjs` recorre una línea central (una bézier cuadrática)
y desplaza dos bordes a izquierda y derecha según un perfil de grosor. Así el trazo arranca
grueso, hace un poco de barriga y muere en punta, como una pincelada de verdad. Son tres formas
compartidas, que se reutilizan girando, reflejando y escalando.

```bash
node tools/stroke-gen.mjs   # reescribe src/app/components/ink-layer/strokes.path.ts
```

- Cada marca tiene su `--depth` (0,1–0,3). El componente escribe un único `--journey-progress`
  (0 → 1) dentro de un `requestAnimationFrame`, con listener pasivo, y cada marca se desplaza en
  diagonal `progress × depth`. Así las lejanas se quedan atrás y las cercanas acompañan.
- El parallax usa la propiedad `translate`, no `transform`: así no se pelea con la rotación, que
  sí usa `transform`.
- Con `prefers-reduced-motion` no se registra ningún listener y la capa se queda quieta.
- El color sale del token `--ink-mark` de cada tema (tinta al 8 % en claro, un poco menos en
  oscuro porque las marcas claras sobre sumi se leen más).
- En móvil se escalan al 50 %, que en píxeles de teléfono ocupan mucho más.

Para cambiar la cantidad o la posición de las pinceladas, edita el array `marks` del componente:
cada entrada elige forma, posición (en % del documento), tamaño, profundidad y giro.

---

## Accesibilidad y rendimiento

- Enlace «Saltar al contenido», `aria-pressed` en el toggle de idioma y en el de tema, `aria-live`
  al cambiar de idioma.
- Las pestañas de trabajos siguen el patrón ARIA de tabs (flechas, Inicio/Fin, roving tabindex).
- El tema respeta `prefers-color-scheme` y `color-scheme`, así que los controles nativos y el
  contraste acompañan al sistema.
- Navegación por teclado con `:focus-visible` visible en todos los interactivos.
- El rail de capítulos es un `<nav>` con botones etiquetados, `aria-current="step"` en la escena
  activa y foco visible.
- `prefers-reduced-motion`: desactiva el viaje horizontal y las animaciones; el documento vuelve
  al flujo vertical, sin sección fija ni transforms 3D.
- Contraste de texto principal 13:1 sobre el papel.
- Bundle inicial ≈ 232 kB (~62 kB comprimido); sin dependencias en runtime más allá de Angular.

---

## Desplegar

```bash
npm run build
```

Sube el contenido de `dist/portfolio/browser` a Netlify, Vercel, Cloudflare Pages o similar.

### GitHub Pages

El repo trae el workflow en `.github/workflows/deploy.yml`: en cada push a `main` compila y publica
en GitHub Pages. No hay que tocar la ruta base a mano, la calcula del nombre del repo.

```bash
cd portfolio
git init -b main
git add .
git commit -m "Portfolio"
git remote add origin https://github.com/Salromag/portfolio.git
git push -u origin main
```

Después, en el repo: **Settings → Pages → Source: GitHub Actions**. El primer despliegue arranca
solo y tarda un par de minutos. Queda en `https://salromag.github.io/portfolio/`.

| Caso                             | Base href     | URL resultante                          |
| -------------------------------- | ------------- | --------------------------------------- |
| Repo normal (`portfolio`)        | `/portfolio/` | `https://salromag.github.io/portfolio/` |
| User site (`salromag.github.io`) | `/`           | `https://salromag.github.io/`           |

Detalles que ya están resueltos:

- La app no usa router, así que no hace falta el truco del `404.html`.
- El workflow usa `npm ci` con el `package-lock.json` incluido y Node 24.
- Los assets se sirven con hash en el nombre (`main-UAVBQNCU.js`), así que el CDN no sirve versiones viejas.

Si prefieres desplegar a mano sin Actions, compila con la base correcta y sube esa carpeta:

```bash
npm run build -- --base-href /nombre-del-repo/
```

---

## Vista previa local del build

El repo incluye un servidor estático sin dependencias en la raíz del workspace:

```bash
node preview.mjs portfolio/dist/portfolio/browser 4200
```
