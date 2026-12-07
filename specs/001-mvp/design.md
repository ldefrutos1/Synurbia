# 001. Web de la asociación: diseño

- **Estado:** Aprobada
- **Aprobada por:** ldefrutos1
- **Fecha de aprobación:** 2026-12-08 
- **Requisitos:** [requirements.md](requirements.md)

## Resumen

El sitio es estático. Astro genera las páginas en castellano, inglés y alemán a partir de una colección Markdown editorial y de textos de interfaz en JSON. Las páginas leen el contenido solo por `src/lib/data/`. La identidad pública vive en `src/config/site.ts`. La portada es una landing distinta de «Quiénes somos», con hero a pantalla completa y una foto de parque urbano en licencia CC0. La cabecera permanece visible al hacer scroll. No hay mapa ni fichas de biodiversidad en este alcance.

Referencias de estructura (no de color): [SEO/BirdLife – Guía de aves](https://seo.org/guia-de-aves/) (hero fotográfico y navegación clara de asociación) y [Andrés Guzmán Dev](https://www.andresguzmandev.com/) (cabecera compacta, hero con marca y CTAs, menú móvil). Los colores salen del logo de Synurbia, no de esas webs.

## Arquitectura

```mermaid
flowchart LR
  siteTs["src/config/site.ts"] --> pages[Paginas Astro]
  i18n["src/i18n"] --> pages
  content["Coleccion pages Markdown"] --> dataLayer["src/lib/data"]
  dataLayer --> pages
```

- **`BaseLayout`:** enlace de salto al contenido, cabecera fija al hacer scroll (`position: sticky; top: 0`), navegación, selector de idioma, pie con correo y enlaces legales, y metadatos. El logo enlaza a la portada del idioma activo. Fondo de cabecera semitransparente o sólido con contraste AA sobre el contenido.
- **`Seo`:** título, descripción, canónica y `hreflang` de las tres versiones. La URL canónica sale de `site.url`.
- **Vistas** en `src/views/`, reutilizadas por las rutas. Una vista no importa colecciones directamente.
- **Sin framework de interfaz.** Componentes `.astro`. El único JavaScript de cliente necesario es el menú móvil (abrir/cerrar) y, si hace falta, un pequeño script para el estado visual de la cabecera al hacer scroll. No se usa Leaflet.
- **Textos de interfaz** (navegación, botones, 404, etiquetas del pie) en `src/i18n/{es,en,de}.json`.
- **Prosa editorial** (portada, asociación, actividades, contacto, aviso legal, privacidad y accesibilidad) en la colección `pages`. Los datos legales y el correo se interpolan desde `site.ts`; no se copian dentro del Markdown.

La raíz `/` redirige a `/es/`. Los tres idiomas van con prefijo.

## Identidad visual

Tokens sacados de `assets/brand/logo-original.jpeg` (valores del ROADMAP; se afinan con un selector de color si hace falta):

| Token | Hex | Uso |
| --- | --- | --- |
| `forest` | `#2F5A2E` | Contornos, texto fuerte, cabecera y pie |
| `olive` | `#6E8B4E` | Marca y títulos |
| `cream` | `#F6EFC9` | Fondos de página |
| `sand` | `#E9DC9A` | Fondos secundarios y franjas |
| `cornflower` | `#7FB6D5` | Acento (enlaces o CTA secundario) |
| `mallow` | `#C98BB3` | Acento decorativo puntual |
| `dandelion` | `#E3B52F` | CTA principal |
| `sparrow` | `#B07A3F` | Acento terciario |

Tipografías autoalojadas con Fontsource, según el ADR: **Lexend** en títulos y **Source Sans 3** en el texto. Sin Google Fonts ni CDN de tipografías.

Contraste: todo texto sobre fondo cumple WCAG 2.1 AA. El texto sobre la foto del hero lleva un velo oscuro o un bloque semitransparente para garantizar el contraste.

## Interfaz

### Cabecera (siempre visible al hacer scroll)

- Fija en la parte superior en todas las páginas.
- Izquierda: logo (y, si cabe, el nombre Synurbia).
- Centro o derecha (escritorio): Inicio · Quiénes somos · Actividades · Contacto · selector de idioma.
- Móvil: botón de menú que abre la misma navegación; usable con teclado y con `aria-expanded`.
- Enlace de salto al contenido antes de la cabecera.

### Pie (todas las páginas)

- Correo público como texto y como enlace `mailto:`, leído de `site.ts`.
- Enlaces a aviso legal, privacidad y accesibilidad.
- Nombre de la asociación.

### Portada (landing)

Una sola composición en el primer viewport:

1. Cabecera sticky.
2. Hero a ancho completo con la foto de fondo (ver «Medios»).
3. Marca Synurbia destacada (logo o nombre), una frase corta de presentación y un grupo de CTAs («Quiénes somos» y «Actividades»).
4. Sin tarjetas, sin contadores y sin bloques flotantes sobre la foto.

Debajo del hero, una o dos secciones breves con acceso a Quiénes somos, Actividades y Contacto (enlaces, no un dashboard).

### Páginas interiores

- Quiénes somos, Actividades y Contacto: título, prosa editorial y, en Contacto, el correo destacado.
- Legales: prosa + datos de `site.ts` interpolados; un campo vacío no se muestra.
- Sin equipo, noticias, histórico, mapa ni oferta a colegios.

## Modelo de datos

**`src/config/site.ts`**, validado con Zod. Cadenas vacías permitidas. Campos: `name`, `url`, `email`, `legalName`, `taxId`, `address`. Las páginas omiten un campo vacío. No hay valores de ejemplo.

**Colección `pages`** (`src/content/pages/{es,en,de}/`):

- `id` estable en kebab-case, igual en los tres idiomas: `portada`, `asociacion` (etiqueta visible «Quiénes somos»), `actividades`, `contacto`, `aviso-legal`, `privacidad`, `accesibilidad`.
- Cuerpo Markdown y `translationStatus` (`draft` o `reviewed`). En `portada`, el Markdown aporta el titular y la frase corta del hero; la foto y los CTAs los define la vista.
- Sin `sources` ni `verified`: es texto editorial.

**`src/lib/data/`:** `getSiteConfig`, `getUiStrings`, `getPage`. Las vistas solo usan esta capa.

## Medios

**Logo:** `assets/brand/logo-original.jpeg` (fuente maestra). Versión optimizada y favicon en `public/brand/`.

**Hero de la portada:**

- Fichero fuente: `assets/brand/hero-dehesa-villa.jpg`.
- Origen: [Dehesa de la Villa, Madrid](https://commons.wikimedia.org/wiki/File:Dehesa_de_la_Villa,_Madrid.jpg), Wikimedia Commons.
- Autor: Coralma*.
- Licencia: CC0 1.0 (dominio público; se registra igual autor, licencia y URL).
- Motivo: parque urbano madrileño, alineado con el tema de Synurbia, sin derechos que restringan el uso.
- Uso: fondo del hero a pantalla completa; se sirve optimizado (WebP/AVIF vía Astro si aplica). Texto alternativo descriptivo en los tres idiomas (no se trata como decorativa).

No se usan imágenes generadas por IA.

## Rutas

La tabla vive en `src/i18n/routes.ts`. De ella salen las rutas estáticas, el selector de idioma, el `hreflang` y el sitemap.

| Ruta (es / en / de) | Contenido |
| --- | --- |
| `/es/` · `/en/` · `/de/` | Portada (landing con hero; contenido `pages` `portada`). |
| `/es/asociacion` · `/en/association` · `/de/verein` | Quiénes somos (`id` `asociacion`). |
| `/es/actividades` · `/en/activities` · `/de/aktivitaeten` | Actividades. |
| `/es/contacto` · `/en/contact` · `/de/kontakt` | Contacto (correo). |
| `/es/aviso-legal` · `/en/legal-notice` · `/de/impressum` | Aviso legal. |
| `/es/privacidad` · `/en/privacy` · `/de/datenschutz` | Privacidad. |
| `/es/accesibilidad` · `/en/accessibility` · `/de/barrierefreiheit` | Accesibilidad. |

**404:** una página por idioma (`/404.html`, `/en/404.html`, `/de/404.html`), misma vista `NotFound`. Si no se puede determinar el idioma, se sirve la castellana. Cada una enlaza a la portada de su idioma.

## Decisiones

- Se apoya en [docs/adr/0001-stack.md](../../docs/adr/0001-stack.md). En esta fase no se instala Leaflet ni se usan GeoJSON.
- Tipografías autoalojadas con Fontsource (Lexend y Source Sans 3).
- Cabecera sticky para cumplir el requisito de permanecer visible al hacer scroll vertical.
- Correo en el pie de todas las páginas, además de en Contacto.
- Foto de hero CC0 de un parque de Madrid, en lugar de una imagen generada o con licencia restrictiva.
- La portada es landing; Quiénes somos (`asociacion`) y Actividades son páginas propias.
- `@astrojs/sitemap` se añade en el cierre (A4) para canónicas y `hreflang`.
- Fase B (biodiversidad) y Fase C (colegios) no tienen diseño aquí.

## Riesgos y mitigaciones

- Texto ilegible sobre la foto del hero. Mitigación: velo o bloque con contraste AA medido.
- Cabecera sticky que tapa el enlace de salto o el foco. Mitigación: enlace de salto primero; `scroll-margin` en los destinos; comprobar teclado.
- Datos legales vacíos o de ejemplo. Mitigación: Zod admite cadenas vacías; la UI omite el campo; no se escriben valores inventados.
- Traducciones genéricas poco naturales. Mitigación: `translationStatus: draft` hasta revisión humana.
- Dependencia futura de mapa y fichas. Mitigación: toda lectura pasa por `src/lib/data/`; la Fase B amplía esa capa sin reescribir las vistas de la asociación.

## Cómo se prueba

- A2: `pnpm check`, `pnpm lint` y `pnpm build` en GitHub Actions. TypeScript estricto.
- A3: revisión manual de la portada (marca, colores, hero, CTAs), cabecera sticky al hacer scroll, menú con teclado, correo en el pie, páginas editoriales y 404 en castellano si la URL no tiene idioma.
- A4: Playwright con axe sobre portada, una página interior y la 404. Lighthouse ≥ 90 en portada y en una interior. Despliegue HTTPS en Cloudflare Pages.

## Trazabilidad de requisitos

| RA | Elemento de diseño |
| --- | --- |
| RA-1 | Prefijo de idioma, `routes.ts`, colecciones y JSON en es/en/de |
| RA-2 | Redirección `/` → `/es/` |
| RA-3 | `BaseLayout` (cabecera sticky, nav, selector, pie con legales y correo) |
| RA-4 | Selector de idioma a partir de `routes.ts` |
| RA-5 | Landing con hero, contenido `portada`, marca destacada, tokens del logo, CTAs |
| RA-6 | Vista y contenido `asociacion` (visible como «Quiénes somos») |
| RA-7 | Vista y contenido `actividades` |
| RA-8 | Vista y contenido `contacto` + `site.email` |
| RA-9 | Alcance limitado de esas vistas; sin bloques de equipo, noticias, mapa ni colegios |
| RA-10, RA-11 | Aviso legal + `site.ts` (omite vacíos) |
| RA-12 | Página `privacidad` |
| RA-13 | Página `accesibilidad` |
| RA-14 | `NotFound` por idioma; castellano por defecto |
| RA-15 | Componente `Seo` |
| RA-16 | Playwright/axe, Lighthouse, Cloudflare Pages HTTPS |

## Historial

Cambios hechos después de la primera revisión. Un cambio en un fichero aprobado lo devuelve a `En revisión`.

| Fecha | Cambio | Motivo | Afecta a |
| --- | --- | --- | --- |
| 2026-12-08 | Reescritura completa para la web de la asociación: sin mapa ni biodiversidad; landing con hero CC0; cabecera sticky; correo en el pie; tokens del logo; rutas de asociación, actividades y contacto. | Requisitos aprobados de la Fase A; decisiones del autor sobre landing, imagen, actividades, pie y cabecera. | Todo el fichero; tasks.md queda desfasado hasta reescribirse |
| 2026-12-08 | `contacto` entra en la colección `pages`. La navegación y los CTAs usan «Quiénes somos». El alt del hero es descriptivo. El ADR-0001 no se toca. La ubicación del contenido de la portada queda pendiente. | Corrección tras la revisión de la IA. | Colección `pages`, cabecera, portada, medios |
| 2026-12-08 | La portada usa el `id` `portada` en la colección `pages` (titular y frase en Markdown; foto y CTAs en la vista). | Decisión del autor: opción 2. | `pages`, RA-5 |
| 2026-12-08 | Estado pasa a `Aprobada`. | Revisión y aprobación del autor. | Cabecera |
