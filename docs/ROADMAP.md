# Synurbia: hoja de ruta

> Documento guía del proyecto. Es la fuente de verdad sobre **qué** se construye y **en qué orden**.
> El **cómo** se trabaja está en [`AGENTS.md`](../AGENTS.md) y [`docs/methodology.md`](methodology.md).
> Hay que actualizar el **Estado** y el **Registro de sesiones** al final de cada sesión de trabajo.

**Objetivo a largo plazo:** web de biodiversidad urbana de Moratalaz (Madrid), trilingüe (ES/EN/DE), base de un programa educativo para colegios y centros educativos.

**Primer entregable (Fase A):** sitio de la asociación Synurbia: esqueleto, identidad visual, portada, página de la asociación, páginas legales e i18n. Sin mapa ni fichas de biodiversidad.

**Herramientas de desarrollo:** Cursor como herramienta principal y Codex como complemento. Las dos leen `AGENTS.md`, que es la fuente única de reglas.

---

## Estado

Leyenda: `[ ]` pendiente · `[~]` en curso · `[x]` hecho

### Fase A. Web de la asociación

- [x] **A0. Metodología:** `AGENTS.md`, `.cursor/rules/`, `docs/methodology.md`, `docs/adr/0001-stack.md` y las plantillas de `specs/`.
- [x] **A1. Spec de la web de la asociación:** `specs/001-mvp/` (requirements, design y tasks) redefinida al alcance de la asociación y aprobada.
- [x] **A2. Andamiaje y CI mínimo:** Astro con TypeScript, Tailwind, ESLint, Prettier, i18n es/en/de, tokens de marca y GitHub Actions (tipos, lint y build).
- [ ] **A3. Carcasa:** cabecera con logo, navegación, selector de idioma, pie, portada, página de la asociación, páginas legales y 404.
- [ ] **A4. Cierre:** Playwright con axe, Cloudflare Pages y Lighthouse. La analítica sin cookies es opcional.

### Fase B. Biodiversidad de Moratalaz

Fuera de esta fase A. Tendrá su propia spec (`requirements`, `design` y `tasks`) antes de implementarse.

- [ ] Spec de la biodiversidad (ruta de árboles, huertos, parques, aves, mapa y contenido de Moratalaz).
- [ ] Capa de datos: content collections, GeoJSON y `src/lib/data`.
- [ ] Mapa con capas y alternativa en lista.
- [ ] Apartados y fichas de árboles, huertos, parques y aves.
- [ ] Contenido de Moratalaz en los tres idiomas, con fuentes externas citadas.

### Fase C. Colegios con usuarios (si el proyecto cuaja)

- [ ] Página con la propuesta de valor y el formulario de contacto (ADR del proveedor).
- [ ] Autenticación y datos por colegio (Supabase en la UE u otra opción del ADR).

---

## 1. Tecnología

### Fase A: web de la asociación (coste aproximado de 0 euros más el dominio)

- **Framework:** [Astro](https://astro.build) con TypeScript. Genera una web estática rápida y accesible, tiene i18n nativo y content collections validadas con Zod, y permite añadir partes de servidor (SSR) más adelante sin reescribir nada.
- **Estilos:** Tailwind CSS con los colores del logo como tokens de diseño. Tipografías autoalojadas con Fontsource (sin Google Fonts, por el RGPD): "Lexend" para títulos y "Source Sans 3" para el texto.
- **Contenido:** páginas editoriales en Markdown (asociación, aviso legal, privacidad y accesibilidad). La identidad pública (nombre, URL, correo, denominación, NIF o CIF y domicilio) vive en un único módulo de configuración.
- **Hosting:** Cloudflare Pages conectado a GitHub (`ldefrutos1/Synurbia`). Es gratuito, tiene HTTPS y genera una vista previa por cada pull request. La alternativa equivalente es Netlify.
- **Dominio:** `synurbia.es` o `.org`, en un registrador español (por ejemplo DonDominio) o en Cloudflare Registrar.
- **Analítica:** Cloudflare Web Analytics, sin cookies, opcional y sin banner de consentimiento.
- **Calidad:** GitHub Actions ejecuta en cada pull request la comprobación de tipos, ESLint, Prettier, la compilación y pruebas de humo con Playwright y axe.

### Fase B: biodiversidad de Moratalaz

Se añade sobre el sitio de la Fase A, sin reescribir la carcasa. El detalle (mapas Leaflet/OSM, GeoJSON, inventarios municipales, fichas con fuentes) se fija en la spec de esa fase.

### Fase C: colegios con usuarios

- Supabase en la región UE (Frankfurt), u otra opción del ADR: autenticación, Postgres con PostGIS y seguridad por fila (RLS).
- Astro en modo híbrido (SSR solo en `/app/*`) con el adaptador correspondiente.
- Si se exige soberanía UE estricta, se puede migrar el hosting a un proveedor europeo (Scaleway o Clever Cloud).
- **Regla de diseño clave:** toda la lectura de datos pasa por `src/lib/data/`. En la Fase C solo cambia esa capa (de ficheros a Supabase).

```mermaid
flowchart LR
  subgraph faseA [Fase A - Web asociacion]
    Pages["Markdown editorial"] --> DataLayer["src/lib/data"]
    DataLayer --> Astro["Astro SSG"]
    Astro --> CF["Cloudflare Pages"]
  end
  subgraph faseB [Fase B - Biodiversidad]
    Content["Markdown, GeoJSON y mapa"] --> DataLayerB["src/lib/data"]
    DataLayerB --> AstroB["Astro SSG"]
  end
  subgraph faseC [Fase C - Colegios]
    Supabase["Supabase UE"] --> DataLayerC["src/lib/data"]
    DataLayerC --> AstroHybrid["Astro hibrido: /app con login"]
  end
  faseA -->|"se añade el contenido del barrio"| faseB
  faseB -.->|"solo cambia la capa de datos"| faseC
```

---

## 2. Diseño

### Fase A: web de la asociación

**Apartados:**

- **Portada:** presentación de Synurbia.
- **Asociación:** qué es Synurbia, ámbito (Moratalaz) y correo. Sin equipo, noticias ni histórico.
- **Páginas legales:** aviso legal, privacidad y accesibilidad. El correo, la denominación, el NIF o CIF y el domicilio se leen de la configuración única del sitio.
- **Idiomas:** castellano por defecto, inglés y alemán con sus propias direcciones.

**Estructura prevista (Fase A):**

```
src/
  content/pages/{es,en,de}/*.md   # asociación, aviso legal, privacidad y accesibilidad
  i18n/{es,en,de}.json + routes.ts
  config/site.ts                  # identidad pública
  lib/data/                       # única puerta de acceso a los datos
  views/  components/  layouts/  pages/[lang]/
public/brand/                     # logo optimizado y favicon
assets/brand/                     # logo original (fuente maestra; no se sirve)
specs/  docs/
```

**Identidad visual** (sacada de `assets/brand/logo-original.jpeg`; los valores se ajustan con un selector de color):

- `forest` #2F5A2E para contornos, cabecera y texto fuerte.
- `olive` #6E8B4E para la marca y los títulos.
- `cream` #F6EFC9 y `sand` #E9DC9A para los fondos.
- Acentos: `cornflower` #7FB6D5, `mallow` #C98BB3, `dandelion` #E3B52F y `sparrow` #B07A3F.
- Todas las combinaciones deben cumplir el contraste WCAG 2.1 AA.

### Fase B: biodiversidad de Moratalaz (resumen; el detalle va en su spec)

- Ruta de árboles (unas 8 a 10 paradas, imprimible), huertos urbanos, parques y aves del barrio.
- Mapa del barrio con capas activables y la misma información en lista.
- Fichas con `verified` (`pendiente` / `realizado`) y fuentes externas citadas cuando el dato no es propio del autor.
- Barrio en la URL (por ejemplo `/es/moratalaz/arboles`).

### Fase C: centros educativos (resumen)

- Propuesta de valor y formulario de contacto. El proveedor se decide en un ADR antes de implementarlo.
- Cuentas de colegio con usuario y contraseña, cuando el proyecto lo justifique.

---

## 3. Metodología de desarrollo con IA (resumen; el detalle va en `docs/methodology.md`)

- **Desarrollo guiado por especificaciones:** cada funcionalidad se trabaja en `specs/NNN-nombre/` con tres ficheros:
  - `requirements.md`: historias de usuario y criterios de aceptación (EARS o Given/When/Then).
  - `design.md`: arquitectura, modelo de datos e interfaz.
  - `tasks.md`: tareas pequeñas que se pueden marcar como hechas. La IA implementa contra estas tareas, no a partir de prompts sueltos.
- **Flujo de trabajo:** idea; spec, con sus tres ficheros aprobados uno a uno y en orden (los redacta la IA, los revisa primero la IA en un chat nuevo y los aprueba el autor); rama `feat/...`; implementación; pull request con vista previa; CI en verde; revisión y merge.
- **Reglas para la IA:**
  - `AGENTS.md` es la fuente única que leen Cursor y Codex: contexto, comandos, convenciones y prohibiciones (inventar datos de especies, añadir dependencias sin justificarlo, saltarse la i18n).
  - `.cursor/rules/*.mdc` son reglas cortas, limitadas a ciertos ficheros y que remiten a `AGENTS.md`: `stack`, `i18n`, `content`, `a11y` y `specs`.
- **Buenas prácticas:**
  - Conventional Commits.
  - Decisiones de arquitectura como ADR en `docs/adr/`.
  - Cambios pequeños y revisables; antes de dar algo por terminado deben pasar lint, comprobación de tipos y build.
  - Datos científicos con fuente citada cuando entre la Fase B.
  - Revisión humana obligatoria de las traducciones y del contenido educativo.
- **Continuidad entre sesiones:** este `ROADMAP.md` (estado y registro) junto con los `tasks.md` de cada spec. Ninguna sesión depende de la memoria del chat.

---

## 4. Implementación

Primero se redefine la spec de la Fase A (web de la asociación) y después se implementa siguiendo sus tareas, con una rama y un pull request por bloque (A2, A3, A4). La Fase B tendrá su propia spec antes de empezar.

- **Requisitos previos:** Node 20 LTS o superior y pnpm.

---

## Registro de sesiones

Al final de cada sesión, añade una entrada con la fecha, lo que se hizo, las decisiones tomadas y el siguiente paso.

- **2026-12-07:** plan inicial aprobado. Decisiones: Moratalaz; ES/EN/DE; contenido mantenido por el autor (en el futuro, usuarios de colegios con login); hosting gratuito en la fase A y UE en la fase B; logo en `Logo.jpeg`. **Siguiente paso:** F0 (metodología).
- **2026-12-07 (F0):** creada la base de la metodología: `AGENTS.md`, `.cursor/rules/` (core, specs, i18n, content, a11y, stack), `docs/methodology.md`, los ADR (plantilla y 0001-stack), las plantillas de specs, la plantilla de pull request y la higiene del repositorio. Decisiones: documentación en castellano y código y commits en inglés; rama `main`; licencia propietaria; logo movido a `assets/brand/logo-original.jpeg`. **Siguiente paso:** F1, redactar `specs/001-mvp/requirements.md` en modo Plan.
- **2026-12-07 (F1, requisitos):** reordenadas las fases del MVP público (F1–F8) y dejados los centros educativos en F9. Escrito `specs/001-mvp/requirements.md` en borrador. Decisiones: página breve de la asociación; correo y datos legales en `src/config/site.ts`; carbonero y vencejo sin especie concreta; como máximo 10 huertos, los primeros por nombre si la fuente lista más. **Siguiente paso:** revisión humana de los requisitos y, si se aprueban, redactar `design.md` en modo Plan.
- **2026-12-07 (F1, diseño):** escrito `specs/001-mvp/design.md` en borrador. Decisiones: especie compartida entre barrios; foto del árbol en el ejemplar; avistamiento por barrio; barrio en la URL (`/es/moratalaz/arboles`); sin máximo de huertos; la ficha de relleno puede ir sin fuente. Ajustados RA-13, RA-14, RA-21, RA-23 y RA-33. **Siguiente paso:** redactar `tasks.md` y, con los tres ficheros revisados, el commit de F1.
- **2026-12-07 (F1, tareas):** escrito `specs/001-mvp/tasks.md` en borrador, con 32 tareas de F2 a F8. **Siguiente paso:** revisión humana de requisitos, diseño y tareas. Si se aprueban, commit de F1 y empezar T1 en `feat/F2-scaffold`.
- **2026-12-07 (recorte de alcance):** la Fase A pasa a ser solo la web de la asociación (esqueleto, diseño, i18n, legales y cierre). La biodiversidad de Moratalaz (mapa, fichas y contenido) pasa a la Fase B, con su propia spec más adelante. Los colegios con login quedan en la Fase C. Actualizados `docs/ROADMAP.md`, `AGENTS.md` y `README.md`. **Siguiente paso:** redefinir la spec de la Fase A (web de la asociación) a partir de lo ya escrito en `specs/001-mvp/`.
- **2026-12-08 (A1, aprobación):** aprobados `requirements.md`, `design.md` y `tasks.md` de `specs/001-mvp/` (web de la asociación, A2–A4, T1–T18). A1 queda hecha. **Siguiente paso:** T1 en `feat/A2-scaffold`.
- **2026-12-08 (A2, T1):** andamiaje Astro 5 + TypeScript estricto + Tailwind 3 + ESLint + Prettier; scripts `check`, `lint` y `build` en verde. Decisiones: Astro 5 (Node 20) en lugar de Astro 7 (Node ≥22.23.4); `packageManager` pnpm 9.15.9. **Siguiente paso:** T2 (tokens de color y Fontsource).
- **2026-12-08 (A2, T2):** ocho tokens de color en Tailwind; Lexend y Source Sans 3 autoalojadas con Fontsource (sin CDN). **Siguiente paso:** T3 (`src/config/site.ts`).
- **2026-12-08 (A2, T3):** `src/config/site.ts` validado con Zod; campos vacíos, sin datos de ejemplo. **Siguiente paso:** T4 (i18n y rutas).
- **2026-12-08 (A2, T4):** i18n es/en/de (`routes.ts`, JSON UI), prefijo de idioma y redirección `/` → `/es/`. **Siguiente paso:** T5 (GitHub Actions).
- **2026-12-08 (A2, T5):** workflow CI (`check`, `lint`, `build`) con Node 20 y pnpm 9. A2 completa (T1–T5). **Siguiente paso:** T6 en `feat/A3-shell` (o seguir en esta rama hasta abrir el PR de A2).
