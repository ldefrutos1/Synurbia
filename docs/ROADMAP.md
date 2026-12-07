# Synurbia: hoja de ruta del MVP (Moratalaz, Madrid)

> Documento guía del proyecto. Es la fuente de verdad sobre **qué** se construye y **en qué orden**.
> El **cómo** se trabaja está en [`AGENTS.md`](../AGENTS.md) y [`docs/methodology.md`](methodology.md).
> Hay que actualizar el **Estado** y el **Registro de sesiones** al final de cada sesión de trabajo.

**Objetivo:** prototipo web profesional de biodiversidad urbana para Moratalaz, trilingüe (ES/EN/DE). Debe poder evolucionar hasta dar soporte a un programa educativo que se ofrezca a colegios y centros educativos, y ser fácil de mantener.

**Herramientas de desarrollo:** Cursor como herramienta principal y Codex como complemento. Las dos leen `AGENTS.md`, que es la fuente única de reglas.

---

## Estado

Leyenda: `[ ]` pendiente · `[~]` en curso · `[x]` hecho

- [x] **F0. Metodología:** `AGENTS.md`, `.cursor/rules/`, `docs/methodology.md`, `docs/adr/0001-stack.md` y las plantillas de `specs/`.
- [ ] **F1. Spec del MVP:** `specs/001-mvp/` (requirements, design y tasks), revisada y aprobada.
- [ ] **F2. Andamiaje:** Astro con TypeScript, Tailwind, ESLint, Prettier, i18n es/en/de y tokens de marca.
- [ ] **F3. Layout base:** cabecera con logo, navegación, selector de idioma, pie, páginas legales y home.
- [ ] **F4. Capa de datos:** content collections con Zod, GeoJSON y `src/lib/data`.
- [ ] **F5. Mapa:** componente Leaflet + OSM con capas que se pueden activar y desactivar, y la página de mapa general.
- [ ] **F6. Apartados:** ruta de árboles, huertos, parques y aves, con contenido de Moratalaz en los tres idiomas.
- [ ] **F7. Centros educativos:** página con la propuesta de valor y el formulario de contacto.
- [ ] **F8. CI y despliegue:** GitHub Actions (lint, tipos, build, Playwright con axe) y Cloudflare Pages.

---

## 1. Tecnología

### Fase A: MVP (coste aproximado de 0 euros más el dominio)

- **Framework:** [Astro](https://astro.build) con TypeScript. Genera una web estática rápida y accesible, tiene i18n nativo y content collections validadas con Zod, y permite añadir partes de servidor (SSR) más adelante sin reescribir nada.
- **Estilos:** Tailwind CSS con los colores del logo como tokens de diseño. Tipografías autoalojadas con Fontsource (sin Google Fonts, por el RGPD): "Lexend" para títulos y "Source Sans 3" para el texto.
- **Mapas:** Leaflet con teselas de OpenStreetMap (gratis, sin clave de API). Los datos van en GeoJSON dentro del repositorio.
- **Datos abiertos:** el portal [datos.madrid.es](https://datos.madrid.es), con el inventario de arbolado urbano (distrito 14, Moratalaz), parques y huertos urbanos. Se depuran a mano en el MVP.
- **Hosting:** Cloudflare Pages conectado a GitHub (`ldefrutos1/Synurbia`). Es gratuito, tiene HTTPS y genera una vista previa por cada pull request. La alternativa equivalente es Netlify.
- **Dominio:** `synurbia.es` o `.org`, en un registrador español (por ejemplo DonDominio) o en Cloudflare Registrar.
- **Analítica:** Cloudflare Web Analytics, sin cookies y por tanto sin banner de consentimiento.
- **Calidad:** GitHub Actions ejecuta en cada pull request la comprobación de tipos, ESLint, Prettier, la validación de esquemas, la compilación y pruebas de humo con Playwright y axe.

### Fase B: colegios con usuarios (si el proyecto cuaja)

- Supabase en la región UE (Frankfurt): autenticación con correo y contraseña, Postgres con PostGIS y seguridad por fila (RLS) para separar los datos de cada colegio.
- Astro en modo híbrido (SSR solo en `/app/*`) con el adaptador correspondiente.
- Si se exige soberanía UE estricta, se puede migrar el hosting a un proveedor europeo (Scaleway o Clever Cloud).
- **Regla de diseño clave:** toda la lectura de datos pasa por `src/lib/data/`. En la fase B solo cambia esa capa (de ficheros a Supabase).

```mermaid
flowchart LR
  subgraph faseA [Fase A - MVP estatico]
    Content["Markdown y GeoJSON en el repo"] --> DataLayer["src/lib/data"]
    DataLayer --> Astro["Astro SSG"]
    Astro --> CF["Cloudflare Pages"]
  end
  subgraph faseB [Fase B - Colegios]
    Supabase["Supabase UE: Auth, Postgres y PostGIS"] --> DataLayer2["src/lib/data"]
    DataLayer2 --> AstroHybrid["Astro hibrido: /app con login"]
  end
  faseA -.->|"solo cambia la capa de datos"| faseB
```

---

## 2. Diseño del MVP

**Apartados** (con rutas traducidas, por ejemplo `/es/arboles`, `/en/trees` y `/de/baeume`):

- **Inicio:** presentación de Synurbia, acceso a los apartados y un mapa resumen.
- **Ruta de árboles:** un itinerario a pie de unas 8 a 10 paradas, con el mapa, la línea del recorrido y paradas numeradas. Cada especie tiene su ficha (nombre común y científico, cómo reconocerla, curiosidades, estación) y la ruta se puede imprimir para salidas escolares.
- **Huertos urbanos:** mapa y fichas (ubicación, gestión y cómo participar).
- **Parques:** por ejemplo la Cuña Verde de O'Donnell y el Parque de Moratalaz, con superficie, especies destacadas y accesibilidad.
- **Fauna (aves):** unas 10 especies comunes, como el gorrión común, el mirlo, la urraca, la paloma torcaz, el vencejo, el colirrojo tizón, el carbonero, el verdecillo, el estornino negro y la cotorra argentina (invasora). Cada una tiene ficha, temporada y dónde verla.
- **Mapa general:** todas las capas, que se pueden activar y desactivar.
- **Para centros educativos:** la propuesta de valor y un formulario de contacto (Formspree o Web3Forms).
- **Páginas legales:** aviso legal, privacidad y accesibilidad.

**Estructura del proyecto:**

```
src/
  content/                      # colecciones validadas con Zod
    species/{es,en,de}/*.md     # árboles y aves (campo type)
    places/{es,en,de}/*.md      # huertos y parques
    routes/{es,en,de}/*.md      # ruta de árboles
  data/geo/*.geojson            # geometrías comunes a todos los idiomas, enlazadas por id
  i18n/{es,en,de}.json + routes.ts   # textos de la interfaz y slugs traducidos
  lib/data/                     # única puerta de acceso a los datos
  components/                   # Map (isla Leaflet), SpeciesCard, LayerToggle...
  layouts/  pages/[lang]/...
public/brand/                   # logo optimizado y favicon
```

**Identidad visual** (sacada de `assets/brand/logo-original.jpeg`; los valores se ajustan con un selector de color):

- `forest` #2F5A2E para contornos, cabecera y texto fuerte.
- `olive` #6E8B4E para la marca y los títulos.
- `cream` #F6EFC9 y `sand` #E9DC9A para los fondos.
- Acentos: `cornflower` #7FB6D5 (aves), `mallow` #C98BB3 (huertos), `dandelion` #E3B52F (árboles) y `sparrow` #B07A3F.
- Cada apartado tiene su color de acento, también en el mapa. Todas las combinaciones deben cumplir el contraste WCAG 2.1 AA.

---

## 3. Metodología de desarrollo con IA (resumen; el detalle va en `docs/methodology.md`)

- **Desarrollo guiado por especificaciones:** cada funcionalidad se trabaja en `specs/NNN-nombre/` con tres ficheros:
  - `requirements.md`: historias de usuario y criterios de aceptación (EARS o Given/When/Then).
  - `design.md`: arquitectura, modelo de datos e interfaz.
  - `tasks.md`: tareas pequeñas que se pueden marcar como hechas. La IA implementa contra estas tareas, no a partir de prompts sueltos.
- **Flujo de trabajo:** idea, spec (la redacta la IA y la revisa una persona), plan, rama `feat/...`, implementación, pull request con vista previa, CI en verde, revisión y merge.
- **Reglas para la IA:**
  - `AGENTS.md` es la fuente única que leen Cursor y Codex: contexto, comandos, convenciones y prohibiciones (inventar datos de especies, añadir dependencias sin justificarlo, saltarse la i18n).
  - `.cursor/rules/*.mdc` son reglas cortas, limitadas a ciertos ficheros y que remiten a `AGENTS.md`: `stack`, `i18n`, `content`, `a11y` y `specs`.
- **Buenas prácticas:**
  - Conventional Commits.
  - Decisiones de arquitectura como ADR en `docs/adr/`.
  - Cambios pequeños y revisables; antes de dar algo por terminado deben pasar lint, comprobación de tipos y build.
  - Datos científicos con fuente citada (SEO/BirdLife, inventario municipal).
  - Revisión humana obligatoria de las traducciones y del contenido educativo.
- **Continuidad entre sesiones:** este `ROADMAP.md` (estado y registro) junto con los `tasks.md` de cada spec. Ninguna sesión depende de la memoria del chat.

---

## 4. Implementación

Primero se escribe la spec `001-mvp` y después se implementa siguiendo sus tareas, fase a fase (F2 a F8), con una rama y un pull request por fase.

- **Requisitos previos:** Node 20 LTS o superior y pnpm.
- **Datos:** los de Moratalaz son una primera versión. Se extraen de datos abiertos cuando es posible y se marcan como `verified: false` hasta que una persona los revise.

---

## Registro de sesiones

Al final de cada sesión, añade una entrada con la fecha, lo que se hizo, las decisiones tomadas y el siguiente paso.

- **2026-12-07:** plan inicial aprobado. Decisiones: Moratalaz; ES/EN/DE; contenido mantenido por el autor (en el futuro, usuarios de colegios con login); hosting gratuito en la fase A y UE en la fase B; logo en `Logo.jpeg`. **Siguiente paso:** F0 (metodología).
- **2026-12-07 (F0):** creada la base de la metodología: `AGENTS.md`, `.cursor/rules/` (core, specs, i18n, content, a11y, stack), `docs/methodology.md`, los ADR (plantilla y 0001-stack), las plantillas de specs, la plantilla de pull request y la higiene del repositorio. Decisiones: documentación en castellano y código y commits en inglés; rama `main`; licencia propietaria; logo movido a `assets/brand/logo-original.jpeg`. **Siguiente paso:** F1, redactar `specs/001-mvp/requirements.md` en modo Plan.
