# Rediseño de SISBIBLIO

La búsqueda y la disponibilidad son las tareas prioritarias del catálogo. El objetivo generado mide 1536 × 1024 px. La implementación adopta su cabecera verde, fotografía de biblioteca, campo de búsqueda superpuesto y filas bibliográficas. La fotografía publicada es un activo generado por separado.

- [WorldCat Discovery](https://www.oclc.org/en/annual-report/2022/home.html) orienta el uso de filas que mantienen juntos título y metadatos.
- [Open Library](https://openlibrary.org/) sirve de referencia para dejar búsqueda y acceso a la cuenta al alcance desde la portada.
- A 360 px, el buscador precede a los resultados y la fotografía se oculta para conservar espacio. Fichas, acceso y reservas comparten la paleta, los controles y la escala tipográfica.
- Se conservan los filtros de la API, disponibilidad de ejemplares, inicio de sesión y cancelación de reservas. Se comprueba el regreso a la búsqueda con los filtros aplicados.


## Generación visual

Se usó ImageGen integrado. [Objetivo del catálogo](catalogo-objetivo.png) y [fotografía publicada](../web/src/assets/sala-biblioteca.jpg).

### Objetivo

Use case: ui-mockup. A realistic, production-ready straight-on desktop web app screenshot for SISBIBLIO, a Spanish-language public library catalog, 1536×1024 landscape. Edge-to-edge web UI, no device or browser chrome. The design is an edited library catalogue with a very pale sage paper ground (#f5f7f0), deep evergreen ink (#142e25), crisp low-radius UI and one citron green CTA (#d6ec91). Contemporary editorial type: primarily clean humanist sans for controls and text, carefully drawn editorial serif only for prominent headings. Top 72px light header, restrained black-green outlined library symbol and SISBIBLIO wordmark left, Catálogo and Mis reservas center, outlined Iniciar sesión right. Full central 1280px container. A 300px hero split 62:38; left deep evergreen solid rectangle with generous 44px padding and text “Catálogo bibliográfico” as huge two-line ivory serif, then helpful concise copy “Busca obras y consulta la disponibilidad de sus ejemplares.” Right panel is a rich natural documentary photograph of a university library, oak bookshelves, olive green details and quiet daylight. A wide visible genuine HTML-style search row overlaps the lower edge of the two-part panel; white field placeholder “Título, autor, materia o ISBN”, citron green “Buscar”, outlined “Filtros”. Beneath it: “Obras del catálogo” medium serif heading and small “4 obras” right, followed by compact open list with fine sage separator rules, title, author · year, subject, and color-independent availability label aligned right alongside a subtle chevron. Four rows with small simple monochrome stacked-document icons; exact titles and data “Cálculo” “Larson · 2018” “Matemáticas, Cálculo” “Sin disponibilidad”; “Física universitaria” “Halliday · 2020” “Física” “Disponible”; “Historia universal” “Durante · 2015” “Historia” “Disponible”; “Química general” “Pauling · 2017” “Química” “Sin disponibilidad”. Make text beautifully legible; library crop stays completely separate from the text. A believable working library tool, fine dividers and visible search control, no extraneous badges, logos, headings, copy, UI or features.

### Fotografía

Use case: photorealistic-natural. Standalone editorial library photograph for the right-hand feature of the SISBIBLIO web catalog, landscape 4:3. Documentary architectural photography, clear straight vertical perspective, foreground left oak bookcases with neatly arranged real books, some muted trailing green foliage, right reading room with pale concrete pillars, tall industrial mullioned windows looking onto trees, olive-green reading chairs, warm walnut reading tables and a pair of understated green shaded lamps. Rich natural daylight and sensible indoor exposure, slightly filmic subdued contrast, warm wood against deep olive and forest green, original unbranded building. No people, no recognizable book titles, no signage or type, no frame, no webpage. Composition filled edge to edge, foreground shelf reaches the left image edge, reading room and window on the right.

