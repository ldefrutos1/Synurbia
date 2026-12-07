# 0001. Stack tecnológico y hosting del MVP

- **Estado:** Aceptado
- **Fecha:** 2026-12-07
- **Autor:** ldefrutos1

## Contexto

Synurbia necesita una web profesional y trilingüe (es/en/de) sobre la biodiversidad de Moratalaz: árboles, huertos, parques y aves, con mapas. Las restricciones son las siguientes:

- **Coste:** prácticamente nulo en la fase A.
- **Mantenimiento:** poco esfuerzo, por parte de una sola persona y con ayuda de la IA.
- **Contenido:** lo mantiene al principio el autor.
- **Evolución:** en la fase B, usuarios de colegios con usuario y contraseña, lo que implica datos de menores (RGPD y LOPDGDD) y una preferencia por alojarlo en la UE.
- **Calidad:** accesible (WCAG 2.1 AA) y rápida, porque se usará en aulas y móviles.

## Opciones consideradas

1. **Astro (estático) + content collections + Leaflet/OSM + Cloudflare Pages.**
   - A favor:
     - Envía muy poco JavaScript y tiene i18n nativo.
     - El contenido en Markdown se valida con Zod.
     - Se puede pasar a modo híbrido (SSR) sin reescribir.
     - El hosting es gratuito.
   - En contra: no tiene panel de edición propio (no se necesita en la fase A).
2. **Next.js + Vercel.**
   - A favor: es muy popular y está muy preparado para aplicaciones.
   - En contra: es más complejo de mantener y envía más JavaScript, y el plan gratuito de Vercel no permite uso comercial.
3. **WordPress con un plugin de mapas.**
   - A favor: tiene editor visual.
   - En contra: necesita hosting de pago y actualizaciones de seguridad constantes, es difícil de versionar y la integración con la IA es peor.
4. **Mapbox o Google Maps en lugar de Leaflet con OSM.**
   - En contra: piden clave de API, cobran a partir de cierto uso y plantean dudas de privacidad. OSM es abierto y suficiente.

## Decisión

- **Framework:** Astro con TypeScript estricto, generando una web estática (SSG).
- **Estilos:** Tailwind CSS con tokens de marca sacados del logo, y tipografías autoalojadas con Fontsource.
- **Contenido:** content collections en Markdown, validadas con Zod, más GeoJSON dentro del repositorio. Toda la lectura de datos pasa por `src/lib/data/`.
- **Mapas:** Leaflet con teselas de OpenStreetMap.
- **Hosting:** Cloudflare Pages conectado a GitHub, con vistas previas por pull request y analítica sin cookies.
- **CI:** GitHub Actions (comprobación de tipos, lint, build y Playwright con axe).
- **Fase B (prevista, todavía no implementada):** Supabase en la región UE (Auth y Postgres con PostGIS, con seguridad por fila) y Astro en modo híbrido para `/app/*`. Requerirá su propio ADR.

## Consecuencias

- **Positivas:**
  - Coste de 0 euros, salvo el dominio.
  - Rendimiento y accesibilidad altos, y nada que mantener en el servidor.
  - Todo el contenido está versionado en Git, que es el formato que mejor maneja la IA.
- **Negativas o costes:**
  - Editar contenido requiere tocar ficheros en el repositorio. Si hiciera falta que otras personas editaran, se valoraría un CMS basado en Git (por ejemplo Decap o Keystatic) en otro ADR.
  - Cloudflare es una empresa estadounidense. En la fase B puede ser necesario migrar a un proveedor europeo.
- **Qué habría que hacer para revertirla:** como el sitio es estático y los datos están desacoplados en `src/lib/data/`, migrar de hosting es casi inmediato, y cambiar de framework solo afectaría a la capa de presentación.
