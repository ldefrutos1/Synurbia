# Especificaciones (specs)

Cada funcionalidad se define aquí **antes** de implementarse. Este es el núcleo del desarrollo guiado por especificaciones: la IA implementa a partir de una spec aprobada, no de prompts sueltos.

## Estructura

```
specs/
  _template/            # plantillas; no se editan para una spec concreta
  001-mvp/
    requirements.md     # QUÉ y POR QUÉ: historias de usuario y criterios de aceptación
    design.md           # CÓMO: componentes, datos, rutas y decisiones
    tasks.md            # PASOS: tareas pequeñas que se pueden marcar como hechas
```

## Cómo crear una spec

1. Copia `_template/` en `specs/NNN-nombre-corto/`, con el siguiente número libre de tres cifras.
2. Los tres ficheros se aprueban **uno a uno y en orden**: `requirements.md`, después `design.md` y después `tasks.md`. No se redacta un fichero hasta que el anterior está `Aprobada`.
3. Para cada fichero:
   1. **Redacción** (`Borrador`): la IA lo redacta con el autor en modo Plan y pregunta lo que no esté claro.
   2. **Revisión de la IA** (obligatoria): en un chat nuevo, la IA lo revisa con la checklist del apartado 3 de [`docs/methodology.md`](../docs/methodology.md) y enumera los problemas por gravedad, sin corregirlos. Después el fichero pasa a `En revisión`.
   3. **Revisión del autor**: decide qué problemas se corrigen. Cuando está conforme, cambia el estado a `Aprobada` y rellena «Aprobada por» y «Fecha de aprobación».
4. Con los tres ficheros aprobados, la spec está aprobada y se implementan las tareas una a una en una rama `feat/...`.

## Estados

Cada fichero tiene su propio estado en la cabecera:

- `Borrador`: la IA lo está redactando con el autor.
- `En revisión`: la revisión de la IA está hecha y el autor lo está revisando. La IA no lo modifica salvo que el autor se lo pida.
- `Aprobada`: lo ha aprobado el autor. **Solo el autor escribe este estado**; la IA nunca lo hace.

La spec está **aprobada** cuando lo están sus tres ficheros, e **implementada** cuando todas sus tareas están marcadas; entonces `tasks.md` pasa a `Implementada`. Una spec que no esté aprobada no se implementa.

**Cambios en un fichero aprobado:** el fichero vuelve a `En revisión`, el cambio se anota en su sección «Historial» (fecha, cambio, motivo y RA o tareas afectados) y el autor lo vuelve a aprobar. Si el cambio aparece durante la implementación, se para la tarea hasta que esté aprobado.

## Índice

| Número | Nombre | Estado |
| --- | --- | --- |
| 001 | mvp | Requisitos, diseño y tareas `Aprobada` (A1) |
