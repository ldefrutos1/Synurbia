# Synurbia

Web de la asociación **Synurbia**, de biodiversidad urbana en **Moratalaz (Madrid)**.
El primer entregable es el sitio de la asociación. Más adelante se añadirán la ruta de árboles, los huertos, los parques y las aves, y un programa educativo dirigido a colegios y centros educativos.

- Idiomas: castellano, inglés y alemán.
- Estado: Fase A (web de la asociación) en construcción. Consulta [`docs/ROADMAP.md`](docs/ROADMAP.md).

## Documentación

| Documento | Para qué sirve |
| --- | --- |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Qué se construye, en qué orden y en qué punto estamos |
| [`AGENTS.md`](AGENTS.md) | Reglas del proyecto para personas y asistentes de IA (Cursor, Codex) |
| [`docs/methodology.md`](docs/methodology.md) | Cómo trabajamos: desarrollo guiado por especificaciones con IA |
| [`docs/adr/`](docs/adr/) | Decisiones de arquitectura (ADR) |
| [`specs/`](specs/) | Especificaciones de cada funcionalidad |

## Stack

Astro + TypeScript, Tailwind CSS y despliegue en Cloudflare Pages.
En la Fase B se añadirán Leaflet con OpenStreetMap y el contenido del barrio.
La justificación está en [ADR-0001](docs/adr/0001-stack.md).

## Desarrollo local

Disponible a partir del andamiaje (A2). Requisitos: Node 20 LTS o superior y pnpm 9 (`packageManager` en `package.json`; con Corepack: `corepack enable`).

```bash
pnpm install
pnpm dev
pnpm check
pnpm lint
pnpm build
```

## Licencia

Copyright (c) 2026 Synurbia. Todos los derechos reservados. Consulta [`LICENSE`](LICENSE).
