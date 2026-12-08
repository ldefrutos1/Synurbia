# AGENTS.md: reglas del proyecto Synurbia

Fuente única de reglas para cualquier asistente de IA (Cursor, Codex u otros) y para las personas que colaboren.
Si una regla de `.cursor/rules/` contradice este fichero, manda este fichero.

## 1. Contexto

- **Qué es:** Synurbia es una asociación de biodiversidad urbana en Moratalaz (Madrid). La web empezará como sitio de la asociación y crecerá hasta incluir ruta de árboles, huertos urbanos, parques y aves, y más adelante un programa educativo para colegios.
- **Para quién:** familias, vecinos y, sobre todo, colegios y centros educativos, que son el cliente objetivo del programa.
- **Idiomas de la web:** castellano (`es`, por defecto), inglés (`en`) y alemán (`de`).
- **Fases:**
  - **A (actual):** web estática de la asociación (portada, página de la asociación, páginas legales e i18n), con el contenido mantenido en el repositorio por el autor.
  - **B (siguiente):** biodiversidad de Moratalaz (mapa, fichas y contenido del barrio). Tendrá su propia spec antes de implementarse.
  - **C (futura):** usuarios de colegios con usuario y contraseña, sobre Supabase en la UE u otra opción del ADR.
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

Astro + TypeScript (en modo estricto), Tailwind CSS, content collections con Zod y Cloudflare Pages. En la Fase B se añadirán Leaflet con OpenStreetMap y GeoJSON. La justificación del stack está en [ADR-0001](docs/adr/0001-stack.md).

**Fase A (actual):**

```
src/
  content/pages/{es,en,de}/   # asociación, aviso legal, privacidad y accesibilidad (editorial)
  config/site.ts              # identidad pública: nombre, URL, correo y datos legales (no es secreto)
  i18n/                       # es.json, en.json, de.json y routes.ts (slugs traducidos)
  lib/data/                   # ÚNICA puerta de acceso a los datos
  views/                      # vistas de página reutilizadas por las rutas
  components/  layouts/  pages/[lang]/
public/brand/                 # logo optimizado y favicon
assets/brand/                 # logo original (fuente maestra; no se sirve)
specs/  docs/
```

**Fase B (prevista):** se añadirán las colecciones `species`, `specimens`, `sightings`, `places`, `routes` y `barrios`, más `data/geo/*.geojson` y el componente de mapa. El detalle lo fijará la spec de esa fase.

## 4. Comandos

Disponibles a partir del andamiaje (A2):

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
- La IA puede redactar la spec, pero quien la aprueba es el autor. Los tres ficheros se aprueban uno a uno y en orden (requisitos, diseño y tareas), con una revisión previa de la IA en un chat nuevo. **La IA nunca marca un fichero como `Aprobada`.** El proceso completo y los estados están en [`specs/README.md`](specs/README.md).
- Un cambio en un fichero ya aprobado lo devuelve a `En revisión` y se anota en su «Historial».
- Hay que implementar tarea a tarea, sin adelantar trabajo de tareas futuras ni ampliar el alcance.
- Si durante la implementación la spec resulta incorrecta o incompleta, para, explica el problema y propón el cambio en la spec antes de seguir.
- **Prioridad:** el diseño de una spec aprobada concreta las reglas generales de este fichero para su alcance. Si una instrucción de la spec choca con una regla de este fichero, no elijas una de las dos: para, avisa al autor y corrige el documento que esté mal antes de seguir.
- El detalle del proceso está en [`docs/methodology.md`](docs/methodology.md).

## 7. Reglas que no se pueden saltar

1. **Internacionalización:** ningún texto visible queda escrito directamente en componentes o páginas. Los textos de interfaz van en `src/i18n/*.json` y el contenido, en `src/content/<colección>/<idioma>/`. Cada cambio incluye los tres idiomas. Si falta una traducción revisada, se marca con `translationStatus: draft`.
2. **Datos científicos y de lugares** (Fase B y posteriores; no aplican al contenido editorial de la Fase A):
   - La IA nunca inventa nombres científicos, fechas, ubicaciones, medidas ni datos ecológicos.
   - Una ficha de `species`, `specimens`, `sightings`, `places` o `routes` que use datos de una fuente externa la cita en `sources`, con la fecha de consulta en cada entrada. Si la licencia de la fuente exige atribución (por ejemplo, CC BY 4.0 en los datos abiertos del Ayuntamiento de Madrid), la entrada registra también el autor y la licencia. Los datos propios del autor no necesitan fuente. Las fuentes de una ficha se muestran en ella.
   - Cada una de esas fichas lleva `verified`: `pendiente` hasta que una persona la revise y `realizado` después. En el MVP de biodiversidad se publican todas, y el estado `pendiente` se ve en rojo en la ficha.
   - La IA solo escribe datos que tome de una fuente externa, y siempre la cita. Si no hay una fuente fiable ni un dato propio del autor, se deja el dato vacío y se avisa. Nunca se rellena `sources` con una fuente genérica o inventada.
   - **Excepción, fichas de relleno (`placeholder: true`):** no contienen datos de hecho (los campos de hecho quedan vacíos) y nunca se publican.
   - **Excepción, textos editoriales (`pages` y `barrios`):** no son datos científicos y no llevan `sources` ni `verified`.
   - `translationStatus` (`draft` o `reviewed`) va en todas las colecciones y en los tres idiomas. En castellano indica si el texto original está revisado.
3. **Imágenes y medios:** solo se usan medios propios o con licencia libre compatible (CC0, CC BY o CC BY-SA), registrando el autor, la licencia y la URL de origen. No se usan imágenes generadas por IA para representar especies reales.
4. **Dependencias:** no se añaden sin justificarlo en el pull request. Si afectan a la arquitectura (un framework, un servicio externo, la autenticación o la base de datos), necesitan un ADR.
5. **Privacidad:**
   - No se usan cookies de seguimiento.
   - No se cargan recursos de terceros sin aprobación (fuentes, CDN, iframes o scripts). Las fuentes tipográficas son autoalojadas.
   - En la Fase C habrá datos de menores: se aplican el RGPD y la LOPDGDD, y cualquier dato personal requiere una spec y un ADR.
6. **Accesibilidad:** WCAG 2.1 AA. Eso implica HTML semántico, texto alternativo en las imágenes, un contraste suficiente y navegación completa por teclado. Cuando exista mapa (Fase B), toda información del mapa tendrá también alternativa en lista.
7. **Capa de datos:** páginas y componentes acceden a los datos solo a través de `src/lib/data/`, nunca leyendo colecciones o GeoJSON directamente. Es lo que permite migrar a Supabase en la Fase C.
8. **Secretos:** nunca se escriben claves en el código ni se suben ficheros `.env`. Lo que sea necesario se documenta en `.env.example`.

## 8. Convenciones

- **Commits:** [Conventional Commits](https://www.conventionalcommits.org/), en inglés. Por ejemplo `feat(map): add layer toggle` o `fix(i18n): missing German labels`. Los tipos son `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore` y `content`.
- **Ramas:** `feat/A2-scaffold`, `fix/map-zoom` o `content/birds-batch-1`. Hay una rama y un pull request por fase o tarea grande. `main` siempre debe poder desplegarse.
- **Pull requests:** usan la plantilla de `.github/pull_request_template.md` y se hacen merge con squash.
- **Código:** TypeScript estricto y componentes pequeños. Se usan componentes `.astro`, sin framework de interfaz; el JavaScript de cliente se añade con `<script>` solo cuando hace falta (en la Fase A, casi nunca; en la Fase B, el mapa).
- **ADR:** en `docs/adr/NNNN-titulo.md`, a partir de la plantilla `0000-template.md`.

## 9. Definición de hecho

Una tarea está terminada cuando:

- [ ] Cumple los criterios de aceptación de su spec.
- [ ] Pasan `pnpm check`, `pnpm lint` y `pnpm build` (y `pnpm test` cuando exista).
- [ ] Los textos y el contenido nuevos están en `es`, `en` y `de`.
- [ ] Si la tarea añade fichas de datos (Fase B o posteriores): los datos de fuentes externas citan su fuente en `sources`, y las fichas nuevas llevan `verified`.
- [ ] Se ha revisado la accesibilidad: teclado, texto alternativo y contraste.
- [ ] Se han actualizado `tasks.md` y `docs/ROADMAP.md`.

## 10. Notas para Codex u otros agentes en segundo plano

- Trabaja siempre en una rama propia y entrega un pull request; nunca hagas commits directamente en `main`.
- Tareas adecuadas para delegar: traducir contenido a `en` y `de` (marcándolo como `draft`), crear fichas a partir de una plantilla con fuentes indicadas (Fase B), escribir pruebas y revisar pull requests.
- Tareas que no se delegan sin supervisión: cambios de arquitectura, de dependencias o de esquemas de datos, y cualquier cosa relacionada con datos personales.
- Si la tarea es ambigua, no supongas: deja la pregunta en la descripción del pull request.
