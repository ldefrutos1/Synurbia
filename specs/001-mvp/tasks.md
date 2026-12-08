# 001. Web de la asociación: tareas

- **Estado:** Aprobada
- **Aprobada por:** ldefrutos1
- **Fecha de aprobación:** 2026-12-08
- **Diseño:** [design.md](design.md)
- **Rama:** una por bloque (`feat/A2-scaffold`, `feat/A3-shell`, `feat/A4-launch`)

Reglas: cada tarea es de 2 horas como mucho, se puede verificar e indica los RA que cubre. Se implementan en orden y de una en una. Los textos visibles van en castellano, inglés y alemán.

## A2. Andamiaje y CI mínimo

- [x] **T1.** Crear el proyecto Astro con TypeScript estricto, Tailwind, ESLint, Prettier y los scripts `check`, `lint` y `build`.
  - Cubre: calidad continua
  - Cómo se verifica: `pnpm check`, `pnpm lint` y `pnpm build` terminan sin errores.
- [x] **T2.** Definir los tokens de color del diseño (`forest`, `olive`, `cream`, `sand`, `cornflower`, `mallow`, `dandelion`, `sparrow`) y autoalojar Lexend y Source Sans 3 con Fontsource.
  - Cubre: identidad visual, privacidad (fuentes autoalojadas), accesibilidad (contraste de tokens)
  - Cómo se verifica: el build no pide fuentes a un CDN y los ocho tokens existen en la configuración de Tailwind.
- [x] **T3.** Añadir `src/config/site.ts`, validado con Zod, con `name`, `url`, `email`, `legalName`, `taxId` y `address`. Las cadenas vacías son válidas. Sin valores de ejemplo.
  - Cubre: configuración, RA-10, RA-11
  - Cómo se verifica: `pnpm check` pasa con los campos vacíos y el módulo no contiene un correo ni un NIF inventados.
- [x] **T4.** Crear `src/i18n/{es,en,de}.json`, `src/i18n/routes.ts` con la tabla de rutas del diseño, el prefijo de idioma y la redirección de `/` a `/es/`.
  - Cubre: i18n, RA-1, RA-2
  - Cómo se verifica: abrir `/` lleva a `/es/`. Las claves de ruta incluyen `asociacion`/`association`/`verein`, `actividades`/`activities`/`aktivitaeten`, `contacto`/`contact`/`kontakt` y las legales.
- [x] **T5.** Añadir el workflow de GitHub Actions que ejecuta `check`, `lint` y `build`.
  - Cubre: calidad continua
  - Cómo se verifica: el workflow existe y los tres comandos pasan en local.

## A3. Carcasa y páginas

- [ ] **T6.** Generar en `public/brand/` el logo optimizado y el favicon a partir de `assets/brand/logo-original.jpeg`. Confirmar que `assets/brand/hero-dehesa-villa.jpg` está en el repositorio con su metadato de autor, licencia CC0 y URL de origen (según el diseño).
  - Cubre: identidad visual, medios
  - Cómo se verifica: el favicon y el logo se sirven desde `public/brand/`. El hero existe en `assets/brand/` y su licencia queda anotada en el diseño o en un comentario junto al uso.
- [ ] **T7.** Construir `BaseLayout` con enlace de salto, cabecera sticky (`position: sticky; top: 0`), logo hacia la portada del idioma, navegación (Inicio · Quiénes somos · Actividades · Contacto), menú móvil con teclado y `aria-expanded`, y pie con nombre, correo `mailto:` desde `site.ts` y enlaces legales. Los textos de interfaz salen de los JSON.
  - Cubre: RA-3, accesibilidad
  - Cómo se verifica: al hacer scroll la cabecera sigue visible. Se recorre la navegación con teclado. El pie muestra el correo en los tres idiomas. No hay textos de interfaz escritos en el componente.
- [ ] **T8.** Añadir el selector de idioma a partir de `routes.ts`. Conserva la página equivalente al cambiar de idioma.
  - Cubre: RA-4
  - Cómo se verifica: desde `/es/actividades` los enlaces apuntan a `/en/activities` y a `/de/aktivitaeten`.
- [ ] **T9.** Crear la colección `pages` y en `src/lib/data/` las lecturas `getSiteConfig`, `getUiStrings` y `getPage`. Incluir en los tres idiomas, con `translationStatus: draft`, los ids `portada`, `asociacion`, `actividades`, `contacto`, `aviso-legal`, `privacidad` y `accesibilidad`, con textos editoriales genéricos.
  - Cubre: mantenimiento, i18n, RA-6, RA-7, RA-8, RA-12, RA-13
  - Cómo se verifica: `pnpm build` pasa. Las vistas futuras no leen las colecciones directamente. Cada id existe en `es`, `en` y `de`.
- [ ] **T10.** Añadir el componente `Seo` con título, descripción, canónica desde `site.url` y `hreflang` de los tres idiomas.
  - Cubre: RA-15
  - Cómo se verifica: el HTML de la portada contiene esas etiquetas.
- [ ] **T11.** Publicar la portada (landing): hero a ancho completo con `hero-dehesa-villa.jpg`, velo con contraste AA, marca Synurbia destacada, titular y frase desde `pages` `portada`, CTAs a Quiénes somos y Actividades, y debajo enlaces a Quiénes somos, Actividades y Contacto. Sin tarjetas ni contadores sobre la foto. Alt descriptivo en los tres idiomas.
  - Cubre: RA-2, RA-5, identidad visual
  - Cómo se verifica: `/es/` muestra la landing. El primer viewport tiene marca, frase y CTAs. El alt del hero no está vacío.
- [ ] **T12.** Publicar Quiénes somos, Actividades y Contacto. Contacto muestra el correo como texto y `mailto:`, sin formulario. Las tres páginas se limitan a su contenido (sin equipo, noticias, histórico, mapa ni colegios).
  - Cubre: RA-6, RA-7, RA-8, RA-9
  - Cómo se verifica: las tres URLs en es/en/de responden. Contacto no tiene formulario. No aparecen bloques de equipo, noticias ni mapa.
- [ ] **T13.** Publicar aviso legal, privacidad y accesibilidad. El aviso legal interpola denominación, NIF o CIF, domicilio y correo desde `site.ts`; un campo vacío no se muestra. Privacidad indica que no hay cookies de seguimiento y que el contacto es por correo. Accesibilidad indica WCAG 2.1 AA y el correo.
  - Cubre: RA-10, RA-11, RA-12, RA-13
  - Cómo se verifica: vaciar `taxId` en `site.ts` y reconstruir lo omite en el aviso legal. Privacidad y accesibilidad cumplen el texto exigido.
- [ ] **T14.** Añadir la vista `NotFound`, `src/pages/404.astro` (castellano) y `src/pages/[lang]/404.astro` (inglés y alemán). Cada una enlaza a la portada de su idioma. Si no se puede determinar el idioma, se usa la castellana.
  - Cubre: RA-14
  - Cómo se verifica: tras `pnpm build` existen `dist/404.html`, `dist/en/404.html` y `dist/de/404.html`. Cuando exista la vista previa de Cloudflare (T17), se comprueba que una ruta inexistente bajo `/en/` muestra la versión inglesa.

## A4. Cierre

- [ ] **T15.** Añadir Playwright con axe para la portada, Quiénes somos y la 404.
  - Cubre: RA-16, accesibilidad
  - Cómo se verifica: `pnpm test` pasa, incluidas las comprobaciones de axe.
- [ ] **T16.** Añadir `@astrojs/sitemap`, con las URL de los tres idiomas y sus alternativas `hreflang`, a partir de `site.url` y `routes.ts`.
  - Cubre: RA-15
  - Cómo se verifica: `pnpm build` genera el sitemap; contiene las direcciones de `routes.ts` en castellano, inglés y alemán, enlazadas entre sí, y no contiene la 404.
- [ ] **T17.** Desplegar en Cloudflare Pages: documentar en el README el comando de build, la carpeta de salida y la versión de Node, y comprobar las vistas previas por pull request. El autor conecta el repositorio con su cuenta de Cloudflare; la IA no crea cuentas ni maneja credenciales.
  - Cubre: RA-16
  - Cómo se verifica: el sitio desplegado responde por HTTPS y un pull request de prueba genera su vista previa. Se completa la comprobación pendiente de T14 sobre la 404 por idioma.
- [ ] **T18.** Medir Lighthouse en el sitio desplegado (portada y una página interior).
  - Cubre: rendimiento, RA-16
  - Cómo se verifica: Lighthouse da 90 o más en todas las categorías en la portada y en una interior. Si alguna categoría baja de 90, los resultados se anotan en «Notas de implementación» y las correcciones se proponen como tareas nuevas, sin hacerlas dentro de esta.

## Notas de implementación

- **T1:** Astro 5 (no 7): `create-astro` instaló Astro 7, que exige Node `>=22.23.4`; el proyecto documenta Node 20 LTS, así que se fijó Astro 5 + `@astrojs/tailwind` (Tailwind 3). `packageManager` fijado a pnpm 9.15.9 (pnpm 12 bloqueaba el install con `minimumReleaseAge` y `approve-builds`).
- **T2:** Tokens en `tailwind.config.mjs`; Lexend y Source Sans 3 vía `@fontsource/*` en `src/styles/global.css` (pesos 400/600/700). Familias Tailwind: `font-sans` y `font-display`.
- **T3:** `src/config/site.ts` con esquema Zod; todos los campos en `''`. `getSiteConfig` queda para T9.
- **T4:** `routes.ts` + JSON UI es/en/de; i18n Astro con prefijo; `/` redirige a `/es/` (meta refresh en estático).
- **T5:** CI en `.github/workflows/ci.yml` (Node 20, pnpm 9.15.9, `check`/`lint`/`build`).

## Historial

Cambios hechos después de la primera revisión. Un cambio en un fichero aprobado lo devuelve a `En revisión`.

| Fecha | Cambio | Motivo | Afecta a |
| --- | --- | --- | --- |
| 2026-12-08 | Reescritura completa de las tareas para la web de la asociación (A2–A4, T1–T18). | Diseño aprobado; el `tasks.md` anterior describía el MVP de biodiversidad. | Todo el fichero |
| 2026-12-08 | Estado pasa a `Aprobada`. | Revisión y aprobación del autor. | Cabecera |
