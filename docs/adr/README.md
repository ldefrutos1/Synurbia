# Registros de decisiones de arquitectura (ADR)

Un ADR documenta una decisión relevante: qué se decidió, por qué y qué consecuencias tiene. Sirve para no repetir debates y para que quien llegue después entienda el porqué.

## Cuándo escribir un ADR

- Cuando se elige o cambia un framework, un servicio externo, el hosting, la base de datos o la autenticación.
- Cuando se cambia el modelo de datos o la estrategia de i18n.
- Cuando se toma cualquier decisión que sea cara de revertir.

## Cómo

1. Copia [`0000-template.md`](0000-template.md) como `NNNN-titulo-corto.md`, con el siguiente número libre.
2. Rellénalo con el estado `Propuesto` y ábrelo en un pull request.
3. Una vez aprobado, cambia el estado a `Aceptado`. Si más adelante se sustituye por otro, no se borra: se marca como `Sustituido por NNNN`.

## Índice

| Número | Título | Estado |
| --- | --- | --- |
| [0001](0001-stack.md) | Stack tecnológico y hosting del MVP | Aceptado |
