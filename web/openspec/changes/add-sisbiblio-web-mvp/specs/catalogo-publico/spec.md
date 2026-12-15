# Catálogo público

## Purpose

Permitir que cualquier persona localice obras de la biblioteca y consulte su disponibilidad antes de iniciar sesión.

## ADDED Requirements

### Requirement: Búsqueda pública de obras

El portal SHALL ofrecer una búsqueda general por título, autor, materia o ISBN y permitir filtrar por esos campos. La URL SHALL conservar la consulta aplicada para poder compartirla o volver a ella.

#### Scenario: Abrir el catálogo

- **WHEN** una persona abre el catálogo sin una consulta
- **THEN** ve las obras que devuelve la API, con título, autor y disponibilidad, y puede abrir sus fichas sin iniciar sesión.

#### Scenario: Buscar y compartir resultados

- **WHEN** la persona busca un término o aplica filtros
- **THEN** el portal muestra los resultados de esa consulta y al abrir su URL se repite la búsqueda con los mismos parámetros.

#### Scenario: Búsquedas consecutivas

- **WHEN** la respuesta de una búsqueda anterior llega después de la respuesta de una búsqueda más reciente
- **THEN** el portal conserva los resultados de la consulta más reciente.

### Requirement: Ficha y disponibilidad de ejemplares

El portal SHALL presentar los datos bibliográficos de la obra cuando estén disponibles y mostrar el estado de cada ejemplar con un texto en español.

#### Scenario: Obra con ejemplares en distintos estados

- **WHEN** una persona abre una ficha
- **THEN** ve el estado de cada ejemplar como «Disponible», «Prestado», «Apartado» o «Fuera de servicio» y la disponibilidad de la obra indicada por la API.

#### Scenario: Obra sin ejemplares registrados

- **WHEN** la ficha contiene una lista de ejemplares vacía
- **THEN** el portal indica que todavía no hay ejemplares registrados.

#### Scenario: Obra inexistente

- **WHEN** la consulta de una ficha devuelve HTTP 404
- **THEN** el portal indica que la obra no se encontró y permite volver al catálogo.

### Requirement: Estados de consulta accesibles

El catálogo SHALL distinguir carga, ausencia de resultados y fallo de consulta. Los controles SHALL poder operarse con teclado y los cambios de estado SHALL poder anunciarse a lectores de pantalla.

#### Scenario: Búsqueda sin coincidencias

- **WHEN** una búsqueda válida devuelve cero resultados
- **THEN** el portal informa que no hay coincidencias y permite modificar o limpiar los filtros.

#### Scenario: Fallo de conexión

- **WHEN** falla la consulta del catálogo o de la ficha
- **THEN** el portal informa del fallo y permite reintentar la misma consulta.

#### Scenario: Consulta desde una pantalla estrecha

- **WHEN** una persona usa el catálogo con un ancho de 360 px
- **THEN** puede buscar, leer los resultados y abrir una ficha sin desplazamiento horizontal de la página.
