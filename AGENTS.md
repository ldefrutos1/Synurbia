# AGENTS.md: reglas del proyecto Synurbia

Fuente única de reglas para cualquier asistente de IA (Cursor, Codex u otros) y para las personas que colaboren.
Si una regla de `.cursor/rules/` contradice este fichero, manda este fichero.

## 1. Contexto

- **Qué es:** Synurbia es una web de biodiversidad urbana del barrio de Moratalaz (Madrid), con ruta de árboles, huertos urbanos, parques y aves.
- **Para quién:** familias, vecinos y, sobre todo, colegios y centros educativos, que son el cliente objetivo del programa.
- **Idiomas de la web:** castellano (`es`, por defecto), inglés (`en`) y alemán (`de`).
- **Fases:**
  - **A (actual):** web estática, con el contenido mantenido en el repositorio por el autor.
  - **B (futura):** usuarios de colegios con usuario y contraseña, sobre Supabase en la UE.
- **Documentos clave:**
  - [`docs/ROADMAP.md`](docs/ROADMAP.md): qué se hace y en qué punto estamos.
  - [`docs/methodology.md`](docs/methodology.md): cómo trabajamos.
  - [`docs/adr/`](docs/adr/): decisiones de arquitectura.
  - [`specs/`](specs/): especificaciones.

## 2. Idioma de trabajo

- **En castellano:** la documentación, las specs, los ADR y los comentarios dirigidos a quien edite contenido.
- **En inglés:** el código, los identificadores, los nombres de fichero de código, los mensajes de commit y los nombres de rama.
- Las respuestas de la IA al autor, en castellano.

## 3. Stack y estructura

Astro + TypeScript (en modo estricto), Tailwind CSS, Leaflet con OpenStreetMap, content collections con Zod y Cloudflare Pages. La justificación está en [ADR-0001](docs/adr/0001-stack.md).

```
src/
  content/{species,places,routes}/{es,en,de}/*.md   # contenido validado con Zod
  data/geo/*.geojson     # geometrías comunes a los tres idiomas, enlazadas por id
  i18n/                  # es.json, en.json, de.json y routes.ts (slugs traducidos)
  lib/data/              # ÚNICA puerta de acceso a los datos
  components/  layouts/  pages/[lang]/
public/brand/            # logo optimizado y favicon
assets/brand/            # logo original (fuente maestra; no se sirve)
specs/  docs/
```

## 4. Comandos

Disponibles a partir de la fase F2:

| Comando | Uso |
| --- | --- |
| `pnpm install` | Instalar dependencias |
| `pnpm dev` | Servidor local |
| `pnpm build` | Compilación de producción |
| `pnpm check` | Comprobación de tipos y de esquemas (`astro check`) |
| `pnpm lint` | ESLint y Prettier |
| `pnpm test` | Pruebas Playwright, incluida la accesibilidad con axe |

## 5. Ritual de sesión (obligatorio)

**Al empezar:**
1. Lee `docs/ROADMAP.md`, en especial la sección "Estado" y la última entrada del "Registro de sesiones".
2. Si hay una spec activa, lee su `tasks.md` y trabaja en la siguiente tarea pendiente.
3. Confirma con el autor qué tarea vas a abordar antes de empezar a cambiar ficheros.

**Al terminar:**
1. Marca las tareas hechas en el `tasks.md` de la spec.
2. Actualiza "Estado" en `docs/ROADMAP.md` y añade una entrada al "Registro de sesiones" con la fecha, lo hecho, las decisiones y el siguiente paso.
3. Propón el mensaje de commit siguiendo la convención de la sección 8.

## 6. Flujo de trabajo guiado por especificaciones

- No se implementa ninguna funcionalidad sin una spec aprobada en `specs/NNN-nombre/`. Una spec tiene tres ficheros: `requirements.md`, `design.md` y `tasks.md`. Solo los arreglos triviales (erratas o estilos menores) quedan fuera de esta regla.
- La IA puede redactar la spec, pero quien la aprueba es el autor.
- Hay que implementar tarea a tarea, sin adelantar trabajo de tareas futuras ni ampliar el alcance.
- Si durante la implementación la spec resulta incorrecta o incompleta, para, explica el problema y propón el cambio en la spec antes de seguir.
- El detalle del proceso está en [`docs/methodology.md`](docs/methodology.md).

## 7. Reglas que no se pueden saltar

1. **Internacionalización:** ningún texto visible queda escrito directamente en componentes o páginas. Los textos de interfaz van en `src/i18n/*.json` y el contenido, en `src/content/<colección>/<idioma>/`. Cada cambio incluye los tres idiomas. Si falta una traducción revisada, se marca con `translationStatus: draft`.
2. **Datos científicos y de lugares:**
   - La IA nunca inventa nombres científicos, fechas, ubicaciones, medidas ni datos ecológicos.
   - Todo dato lleva su fuente (`sources`) y `verified: false` hasta que una persona lo revise.
   - Si no hay una fuente fiable, se deja el dato vacío y se avisa.
3. **Imágenes y medios:** solo se usan medios propios o con licencia libre compatible (CC0, CC BY o CC BY-SA), registrando el autor, la licencia y la URL de origen. No se usan imágenes generadas por IA para representar especies reales.
4. **Dependencias:** no se añaden sin justificarlo en el pull request. Si afectan a la arquitectura (un framework, un servicio externo, la autenticación o la base de datos), necesitan un ADR.
5. **Privacidad:**
   - No se usan cookies de seguimiento.
   - No se cargan recursos de terceros sin aprobación (fuentes, CDN, iframes o scripts). Las fuentes tipográficas son autoalojadas.
   - En la fase B habrá datos de menores: se aplican el RGPD y la LOPDGDD, y cualquier dato personal requiere una spec y un ADR.
6. **Accesibilidad:** WCAG 2.1 AA. Eso implica HTML semántico, texto alternativo en las imágenes, un contraste suficiente, navegación completa por teclado y una alternativa en lista a todo lo que se muestre en el mapa.
7. **Capa de datos:** páginas y componentes acceden a los datos solo a través de `src/lib/data/`, nunca leyendo colecciones o GeoJSON directamente. Es lo que permite migrar a Supabase en la fase B.
8. **Secretos:** nunca se escriben claves en el código ni se suben ficheros `.env`. Lo que sea necesario se documenta en `.env.example`.

## 8. Convenciones

- **Commits:** [Conventional Commits](https://www.conventionalcommits.org/), en inglés. Por ejemplo `feat(map): add layer toggle` o `fix(i18n): missing German labels`. Los tipos son `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore` y `content`.
- **Ramas:** `feat/F2-scaffold`, `fix/map-zoom` o `content/birds-batch-1`. Hay una rama y un pull request por fase o tarea grande. `main` siempre debe poder desplegarse.
- **Pull requests:** usan la plantilla de `.github/pull_request_template.md` y se hacen merge con squash.
- **Código:** TypeScript estricto y componentes pequeños. Se prefieren componentes `.astro`; los componentes interactivos (islas) se usan solo cuando hacen falta, como en el mapa.
- **ADR:** en `docs/adr/NNNN-titulo.md`, a partir de la plantilla `0000-template.md`.

## 9. Definición de hecho

Una tarea está terminada cuando:

- [ ] Cumple los criterios de aceptación de su spec.
- [ ] Pasan `pnpm check`, `pnpm lint` y `pnpm build` (y `pnpm test` cuando exista).
- [ ] Los textos y el contenido nuevos están en `es`, `en` y `de`.
- [ ] Los datos nuevos tienen `sources` y `verified`.
- [ ] Se ha revisado la accesibilidad: teclado, texto alternativo y contraste.
- [ ] Se han actualizado `tasks.md` y `docs/ROADMAP.md`.

## 10. Notas para Codex u otros agentes en segundo plano

- Trabaja siempre en una rama propia y entrega un pull request; nunca hagas commits directamente en `main`.
- Tareas adecuadas para delegar: traducir contenido a `en` y `de` (marcándolo como `draft`), crear fichas a partir de una plantilla con fuentes indicadas, escribir pruebas y revisar pull requests.
- Tareas que no se delegan sin supervisión: cambios de arquitectura, de dependencias o de esquemas de datos, y cualquier cosa relacionada con datos personales.
- Si la tarea es ambigua, no supongas: deja la pregunta en la descripción del pull request.
