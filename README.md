# Synurbia

Web de biodiversidad urbana del barrio de **Moratalaz (Madrid)**: ruta de árboles, huertos urbanos, parques y aves.
Es la base de un programa educativo de biodiversidad urbana dirigido a colegios y centros educativos.

- Idiomas: castellano, inglés y alemán.
- Estado: MVP en construcción. Consulta [`docs/ROADMAP.md`](docs/ROADMAP.md).

## Documentación

| Documento | Para qué sirve |
| --- | --- |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Qué se construye, en qué orden y en qué punto estamos |
| [`AGENTS.md`](AGENTS.md) | Reglas del proyecto para personas y asistentes de IA (Cursor, Codex) |
| [`docs/methodology.md`](docs/methodology.md) | Cómo trabajamos: desarrollo guiado por especificaciones con IA |
| [`docs/adr/`](docs/adr/) | Decisiones de arquitectura (ADR) |
| [`specs/`](specs/) | Especificaciones de cada funcionalidad |

## Stack

Astro + TypeScript, Tailwind CSS, Leaflet con OpenStreetMap, y despliegue en Cloudflare Pages.
La justificación está en [ADR-0001](docs/adr/0001-stack.md).

## Desarrollo local

Disponible a partir de la fase F2. Requisitos: Node 20 LTS o superior y pnpm.

```bash
pnpm install
pnpm dev
```

## Licencia

Copyright (c) 2026 Synurbia. Todos los derechos reservados. Consulta [`LICENSE`](LICENSE).
