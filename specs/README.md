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
2. Redacta `requirements.md` con la IA en modo Plan y revísalo.
3. Redacta `design.md` y revísalo.
4. Genera `tasks.md` y cambia el estado a `Aprobada`.
5. Implementa las tareas una a una en una rama `feat/...`.

## Estados

`Borrador` → `En revisión` → `Aprobada` → `Implementada`

Una spec que no esté `Aprobada` no se implementa.

## Índice

| Número | Nombre | Estado |
| --- | --- | --- |
| 001 | mvp | Pendiente (F1) |
