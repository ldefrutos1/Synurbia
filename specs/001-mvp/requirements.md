# 001. Web de la asociación: requisitos

- **Estado:** Aprobada
- **Aprobada por:** ldefrutos1
- **Fecha de aprobación:** 2026-12-08 
- **Fase del ROADMAP:** A1
- **Fecha:** 2026-12-07

## Objetivo

Synurbia publica un sitio web estático, de apariencia profesional, en castellano, inglés y alemán, para presentar la asociación, describir su actividad y facilitar el contacto por correo. Los colores y el estilo parten del logo. El contenido editorial lo mantiene el autor en el repositorio. El sitio queda listo para, en fases posteriores, añadir la biodiversidad de Moratalaz y la oferta a centros educativos.

## Alcance

**Incluye:**

- Portada del sitio.
- Página de la asociación (quiénes somos).
- Página de actividades o programa.
- Página de contacto, con el correo público.
- Páginas de aviso legal, privacidad y accesibilidad.
- Castellano por defecto, e inglés y alemán con sus propias direcciones.
- Un correo público y los datos legales (denominación, NIF o CIF y domicilio), leídos de un único lugar de configuración.
- Textos editoriales genéricos en los tres idiomas, revisables por el autor.
- Identidad visual basada en los colores del logo.

**Queda fuera:**

- Noticias, blog, equipo con fotos e histórico de la asociación.
- Mapa, fichas de biodiversidad, ruta de árboles, huertos, parques y aves.
- La oferta a centros educativos, el formulario de contacto y las cuentas de usuario.
- Buscador, comentarios y un gestor de contenidos.
- Cookies de seguimiento.

## Historias de usuario

- **HU-1.** Como visitante quiero saber qué es Synurbia, para entender quién publica el sitio.
- **HU-2.** Como visitante quiero leer el sitio en castellano, inglés o alemán, para usarlo en mi idioma.
- **HU-3.** Como visitante quiero conocer las actividades o el programa de la asociación, para saber qué hace.
- **HU-4.** Como visitante quiero escribir a la asociación, para ponerme en contacto.
- **HU-5.** Como visitante quiero entrar por la portada y llegar a cada apartado, para encontrar la información.
- **HU-6.** Como visitante quiero leer el aviso legal, la privacidad y la accesibilidad, para conocer las condiciones del sitio.

## Criterios de aceptación (EARS)

### A2. Andamiaje

- **RA-1 (HU-2).** CUANDO se construye el sitio EL SISTEMA DEBE estar disponible en castellano, inglés y alemán, con la interfaz y el contenido de cada idioma en sus propias direcciones. El castellano es el idioma por defecto.
- **RA-2 (HU-5).** CUANDO una persona abre la raíz del sitio EL SISTEMA DEBE mostrar la portada en castellano.

### A3. Carcasa y páginas

- **RA-3 (HU-5).** MIENTRAS una persona está en una página EL SISTEMA DEBE mostrar la cabecera con el logo enlazado a la portada de ese idioma, la navegación a las páginas del sitio, el selector de idioma y un pie con los enlaces legales.
- **RA-4 (HU-2).** CUANDO una persona elige un idioma EL SISTEMA DEBE abrir la página equivalente en ese idioma, con la interfaz y el contenido en ese idioma.
- **RA-5 (HU-1, HU-5).** CUANDO una persona abre la portada EL SISTEMA DEBE mostrar el nombre o el logo de Synurbia de forma destacada, aplicar al estilo de la página los colores del logo y ofrecer enlaces a las demás páginas del sitio.
- **RA-6 (HU-1).** CUANDO una persona abre la página de la asociación EL SISTEMA DEBE explicar qué es Synurbia, a quién se dirige y cuál es su ámbito, con un texto editorial genérico revisable por el autor.
- **RA-7 (HU-3).** CUANDO una persona abre la página de actividades EL SISTEMA DEBE describir el programa o las actividades de la asociación con un texto editorial genérico revisable por el autor.
- **RA-8 (HU-4).** CUANDO una persona abre la página de contacto EL SISTEMA DEBE mostrar el correo público como texto y como enlace, leído de la configuración del sitio. No incluye formulario de envío.
- **RA-9 (HU-1, HU-3, HU-4).** CUANDO se muestran la asociación, las actividades o el contacto EL SISTEMA DEBE limitarse a esa información. No incluye equipo, noticias, histórico, mapa, fichas de biodiversidad ni la oferta a centros educativos.
- **RA-10 (HU-6).** CUANDO una persona abre el aviso legal EL SISTEMA DEBE mostrar la denominación, el NIF o CIF, el domicilio y el correo tomados de la configuración única de la identidad pública del sitio. Cambiar cualquiera de esos valores actualiza el aviso sin modificar el texto de la página.
- **RA-11 (HU-6).** SI un campo de esa configuración está vacío ENTONCES EL SISTEMA DEBE omitirlo y no mostrar un valor inventado ni de ejemplo.
- **RA-12 (HU-6).** CUANDO una persona abre la privacidad EL SISTEMA DEBE explicar que no hay cookies de seguimiento y que el contacto es por correo.
- **RA-13 (HU-6).** CUANDO una persona abre la accesibilidad EL SISTEMA DEBE indicar el objetivo WCAG 2.1 AA y el correo de contacto.
- **RA-14 (HU-2).** CUANDO una persona pide una dirección que no existe EL SISTEMA DEBE mostrar una página de error en el idioma de esa dirección, con enlace a la portada de ese idioma. SI no se puede determinar el idioma ENTONCES EL SISTEMA DEBE usar el castellano.
- **RA-15 (HU-2).** CUANDO una persona abre una página EL SISTEMA DEBE publicar título, descripción, dirección canónica y las alternativas hreflang en castellano, inglés y alemán.

### A4. Cierre

- **RA-16 (HU-5).** CUANDO el sitio se considere publicable EL SISTEMA DEBE superar las pruebas de humo y de accesibilidad automatizada y estar servido por HTTPS.

## Requisitos no funcionales

- **i18n.** Todo texto visible está en castellano, inglés y alemán. El castellano es el idioma por defecto. Cada idioma tiene sus propias direcciones. Una traducción no revisada se conserva como borrador.
- **Identidad visual.** Los colores y el estilo parten del logo. La primera vista transmite la marca Synurbia. Todas las combinaciones de color cumplen el contraste WCAG 2.1 AA.
- **Accesibilidad.** WCAG 2.1 AA. El sitio se recorre completo con teclado y con lector de pantalla. El logo y las imágenes tienen texto alternativo. El foco del teclado es visible. La navegación se usa con teclado.
- **Rendimiento.** Lighthouse de 90 o más en todas las categorías, en la portada y en una página interior.
- **Privacidad.** Sin cookies de seguimiento. No se cargan recursos de terceros sin aprobación. Las fuentes tipográficas van autoalojadas.
- **Configuración.** La identidad pública del sitio (nombre, URL canónica, correo, denominación, NIF o CIF y domicilio) está en un único lugar de configuración. Esos datos son públicos y no son secretos.
- **Mantenimiento.** Las páginas leen el contenido editorial solo a través de la capa de datos. Un cambio de fase posterior no reescribe las páginas. Los datos legales se cambian solo en el módulo de configuración.

## Fuentes de datos

No aplica. Este alcance solo publica textos editoriales de la asociación. No incluye fichas de especies, lugares ni rutas.

## Preguntas abiertas

Ninguna.

## Historial

Cambios hechos después de la primera revisión. Un cambio en un fichero aprobado lo devuelve a `En revisión`.

| Fecha | Cambio | Motivo | Afecta a |
| --- | --- | --- | --- |
| 2026-12-07 | Reescritura completa: alcance limitado a la web de la asociación (portada, quiénes somos, actividades, contacto, legales e i18n). Fuera mapa, biodiversidad, noticias, equipo e histórico. | Recorte de la Fase A en el ROADMAP; la biodiversidad pasa a la Fase B. | Todo el fichero; design.md y tasks.md quedan desfasados hasta reescribirse |
| 2026-12-07 | HU-7 pasa al requisito de accesibilidad. RA-5 exige marca destacada, colores del logo y enlaces. RA-14 usa castellano si no hay idioma. Sin tokens de color, sin analítica en privacidad y sin la exclusión de imágenes de especies. RA-16 queda con HU-5. | Corrección tras la revisión de la IA. | HU-7, RA-5, RA-14, RA-16 |
| 2026-12-08 | Estado pasa a `Aprobada`. | Revisión y aprobación del autor. | Cabecera |
