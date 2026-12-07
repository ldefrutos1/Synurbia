# Metodología de trabajo con IA

Este documento explica **cómo** se desarrolla Synurbia con asistentes de IA (Cursor como herramienta principal y Codex como complemento). Su objetivo es que el proyecto avance bien en sesiones cortas y no consecutivas, y que cualquier persona pueda continuarlo.

Las reglas obligatorias están en [`AGENTS.md`](../AGENTS.md). Este documento las explica y añade el proceso, las plantillas de prompts y las comprobaciones.

## 1. Principios

1. **La spec primero, el código después.** La IA es muy buena implementando algo bien definido y mala adivinando lo que quieres. Corregir una spec cuesta minutos; corregir código, horas.
2. **La memoria está en el repositorio, no en el chat.** El estado vive en `docs/ROADMAP.md` y en los `tasks.md`. Cualquier sesión puede arrancar desde cero leyéndolos.
3. **Pasos pequeños y verificables.** Una tarea equivale a un cambio revisable (de 2 horas como mucho), y cada una termina con la compilación pasando.
4. **Decide una persona; ejecuta la IA.** El alcance, los datos científicos, las traducciones finales y el merge son siempre decisiones humanas.
5. **Las decisiones quedan escritas.** Todo lo relevante para la arquitectura va en un ADR, para no volver a discutirlo dentro de tres meses.

## 2. Ciclo de trabajo

```mermaid
flowchart LR
  idea[Idea] --> spec["Spec: requirements"]
  spec --> design["Spec: design"]
  design --> review{"Revision humana"}
  review -->|cambios| spec
  review -->|aprobada| tasks["tasks.md"]
  tasks --> impl["Implementar tarea"]
  impl --> verify["check, lint, build"]
  verify -->|falla| impl
  verify -->|ok| pr["Pull request y preview"]
  pr --> merge["Revision y merge"]
  merge --> roadmap["Actualizar ROADMAP"]
```

1. **Idea:** se anota en `docs/ROADMAP.md`, ya sea como nueva fase o como propuesta.
2. **Spec:** se copia `specs/_template/` en `specs/NNN-nombre/` y se le pide a la IA que redacte `requirements.md` y luego `design.md`, usando el modo Plan de Cursor.
3. **Revisión:** el autor lee, corrige y cambia el estado a `Aprobada`. **Es el punto de control más importante.**
4. **Tareas:** la IA divide el diseño en `tasks.md`, con tareas pequeñas que enlazan cada una a sus criterios de aceptación.
5. **Implementación:** en una rama `feat/...`, una tarea cada vez, en modo Agent.
6. **Verificación:** deben pasar `pnpm check`, `pnpm lint`, `pnpm build` y `pnpm test`. Después se revisa a ojo en el navegador.
7. **Pull request:** usa la plantilla con la checklist. Cloudflare Pages genera una vista previa para revisarlo.
8. **Merge y cierre:** merge con squash a `main`, y se actualizan el ROADMAP y el registro de sesiones.

## 3. Reparto de papeles

| Lo decide o lo hace siempre una persona | Lo puede hacer la IA, con revisión |
| --- | --- |
| Alcance y prioridades | Redactar specs, ADR y tareas |
| Aprobar specs y ADR | Implementar tareas aprobadas |
| Validar datos científicos (`verified: true`) | Proponer contenido con fuentes (`verified: false`) |
| Revisar las traducciones finales (`reviewed`) | Traducir en borrador (`draft`) |
| Elegir imágenes y comprobar sus licencias | Buscar candidatas con licencia libre |
| Hacer merge a `main` y desplegar | Preparar pull requests y escribir pruebas |
| Todo lo que afecte a datos personales | Nada sin una spec y un ADR aprobados |

## 4. Herramientas: cuándo usar cada una

| Herramienta | Úsala para | Ejemplo |
| --- | --- | --- |
| **Cursor, modo Plan** | Pensar antes de tocar código: specs, diseño, fases | "Redacta `specs/002-birds/requirements.md`" |
| **Cursor, modo Agent** | Implementar tareas concretas de `tasks.md` | "Implementa T3 de `specs/001-mvp/tasks.md`" |
| **Cursor, modo Ask** | Entender código o dudas puntuales, sin cambiar nada | "¿Cómo funciona el helper de rutas?" |
| **Codex** | Tareas acotadas en paralelo y en su propia rama | Traducir fichas a `de`, escribir pruebas, revisar un pull request |
| **Navegador de Cursor** | Comprobar la interfaz, la accesibilidad y el mapa | "Abre la vista previa y comprueba la navegación por teclado" |

Las dos herramientas leen `AGENTS.md`. Las reglas `.cursor/rules/*.mdc` solo concretan detalles para Cursor según los ficheros que se estén editando.

## 5. Gestión del contexto

- **Un chat por tarea.** Los chats largos acumulan ruido y la IA empieza a confundirse. Al cambiar de tarea, abre un chat nuevo.
- **Referencia ficheros con `@`**, por ejemplo `@specs/001-mvp/tasks.md`, en lugar de pegar su contenido.
- **Da el criterio de éxito** en el prompt: "Terminado cuando `pnpm build` pase y la página `/de/baeume` muestre la lista".
- **Cuando la IA se atasque** (dos o tres intentos fallidos), para. Revisa si la spec está clara, divide la tarea o aporta más contexto. No insistas con el mismo prompt.

## 6. Plantillas de prompts

**Empezar una sesión:**
> Lee `@AGENTS.md` y `@docs/ROADMAP.md`. Dime en qué fase estamos, cuál fue el último paso y cuál es la siguiente tarea pendiente. No cambies nada todavía.

**Crear una spec (modo Plan):**
> Vamos a crear la spec `NNN-nombre` a partir de `@specs/_template`. El objetivo es [...]. Redacta primero solo `requirements.md`, con criterios EARS. Pregúntame lo que no esté claro.

**Pasar del diseño a las tareas:**
> El `design.md` de `@specs/NNN-nombre` está aprobado. Divídelo en `tasks.md`, con tareas de 2 horas como mucho, cada una con los RA que cubre y cómo se verifica.

**Implementar una tarea (modo Agent):**
> Implementa la tarea Tn de `@specs/NNN-nombre/tasks.md` y nada más. Cuando termines, ejecuta `pnpm check`, `pnpm lint` y `pnpm build`, marca la tarea y resume qué has cambiado.

**Revisar (Codex o un chat nuevo):**
> Revisa los cambios de esta rama frente a `main` usando la checklist de la sección 7 de `@docs/methodology.md`. Enumera los problemas por gravedad, sin corregirlos.

**Cerrar una sesión:**
> Cierra la sesión: actualiza el "Estado" y el "Registro de sesiones" de `@docs/ROADMAP.md`, marca las tareas hechas y propón el mensaje de commit.

## 7. Checklist para revisar el código generado por la IA

- [ ] **Alcance:** ¿hace solo lo que pide la tarea? ¿Hay ficheros o cambios que no esperabas?
- [ ] **Dependencias:** ¿ha añadido paquetes? ¿Están justificados?
- [ ] **i18n:** ¿hay textos escritos directamente en el código? ¿Están los tres idiomas?
- [ ] **Datos:** ¿cada dato nuevo tiene `sources`? ¿Hay algo que parezca inventado, como coordenadas redondas o nombres científicos extraños?
- [ ] **Imágenes:** ¿tienen licencia y atribución?
- [ ] **Capa de datos:** ¿se accede a los datos solo a través de `src/lib/data/`?
- [ ] **Accesibilidad:** ¿se puede usar con el teclado? ¿Tiene `alt` y buen contraste? ¿El mapa tiene una alternativa en lista?
- [ ] **Seguridad y privacidad:** ¿hay secretos, scripts de terceros o cookies?
- [ ] **Calidad:** ¿hay código duplicado, `any` o comentarios que solo cuentan lo que hace la línea siguiente?

## 8. Riesgos propios de la IA y cómo mitigarlos

| Riesgo | Mitigación |
| --- | --- |
| Inventa datos de especies o lugares (alucinaciones) | `sources` obligatorio, `verified: false` y revisión humana con fuentes oficiales |
| Imágenes con licencia dudosa | Solo CC0, CC BY o CC BY-SA con atribución; nada de imágenes de IA para especies reales |
| Traducciones literales o poco naturales | `translationStatus: draft` hasta la revisión humana, sobre todo en alemán |
| Amplía el alcance por su cuenta | Tareas pequeñas, la regla "solo la tarea Tn" y revisar el diff antes de aceptar |
| Añade dependencias innecesarias | La regla de dependencias y la revisión del `package.json` en cada pull request |
| Pierde el contexto entre sesiones | El ROADMAP con su registro y `tasks.md`; un chat por tarea |
| Deriva de la arquitectura | ADR y la regla de la capa de datos única |

## 9. Convenciones de Git

- `main` siempre debe poder desplegarse. No se hacen commits directos salvo en el arranque (F0) o en arreglos triviales.
- **Ramas:** `feat/F2-scaffold`, `fix/...`, `content/...` y `docs/...`.
- **Commits:** Conventional Commits en inglés (`feat(map): add layer toggle`).
- **Pull requests:** usan la plantilla y se hacen merge con squash, para que cada pull request quede como un solo commit legible.

## 10. Evolución de la metodología

Esta metodología también evoluciona. Si una regla molesta sin aportar o falta alguna, se propone el cambio en un pull request `docs/...` que modifique `AGENTS.md` o este documento. Si el cambio es relevante, se registra en un ADR.
