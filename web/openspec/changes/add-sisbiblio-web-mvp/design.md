# Design

## Context

`/web` es el directorio de la aplicación. El backend FastAPI de `/api` publica OpenAPI y ya dispone de las rutas necesarias para el alcance de [la propuesta](proposal.md). Emite un JWT Bearer y valida la cuenta en las rutas autenticadas. El listado de reservas propias ejecuta el barrido de caducidad.

## Goals / Non-Goals

- Permitir que componentes visuales, navegación y contratos HTTP evolucionen de forma independiente.
- Mantener el estado, la autorización y las reglas de circulación bajo el contrato actual de la API. Las fechas sin zona que devuelve el servidor se tratan como hora local de la biblioteca.

## Decisions

### Stack y Atomic Design

Crear una SPA con React, TypeScript, Vite, npm y React Router. Utilizar shadcn/ui mediante su CLI y Tailwind CSS. Mantener `components.json` con el alias `@/components/ui` para los componentes del registro y centralizar los estilos de interfaz en variables de tema. Incorporar las primitivas que use el MVP, como Button, Input, Label, Badge, Card, Alert y Skeleton. [Guía de shadcn/ui para Vite](https://ui.shadcn.com/docs/installation/vite) · [Configuración de componentes](https://ui.shadcn.com/docs/components-json)

| Nivel | Ubicación | Responsabilidad |
|---|---|---|
| Átomos | `src/components/ui/` y `src/components/atoms/` | Primitivas de shadcn/ui y elementos simples del producto, como el distintivo de disponibilidad. |
| Moléculas | `src/components/molecules/` | Campo con etiqueta y error, tarjeta de obra y elementos reutilizables de búsqueda. |
| Organismos | `src/components/organisms/` | Navegación, formulario de acceso, filtros y listado de reservas. Reciben datos y callbacks. |
| Plantillas | `src/components/templates/` | Composición y distribución adaptable del portal y de la pantalla de acceso. |
| Páginas | `src/pages/` | Vistas ligadas a una ruta, estado de la URL y conexión de los flujos con sus servicios. |

Colocar el cliente HTTP compartido en `src/lib/api/` y los tipos, hooks y operaciones de cada capacidad en `src/features/catalogo/`, `src/features/sesion/` y `src/features/reservas/`. Los componentes de presentación reciben datos y eventos mediante props. Las páginas y los hooks coordinan las llamadas.

### Navegación y sesión

| Ruta | Acceso | Comportamiento |
|---|---|---|
| `/` | Público | Redirige a `/catalogo`. |
| `/catalogo` | Público | Conserva `q`, `title`, `author`, `subject` e `isbn` en la URL. |
| `/catalogo/:obraId` | Público | Abre la ficha y presenta la acción de reserva según disponibilidad y sesión. |
| `/iniciar-sesion` | Público | Vuelve a un destino interno permitido o al catálogo por defecto. |
| `/mis-reservas` | Autenticado | Verifica la sesión antes de consultar las reservas propias. |

El proveedor de sesión guarda el JWT en memoria y `sessionStorage` para recuperar la sesión al recargar la pestaña. Recupera el perfil con `GET /api/users/me`, elimina el token y los datos privados al salir o recibir HTTP 401 en peticiones autenticadas, y distingue un fallo de red de una sesión expirada. Los destinos de regreso se validan contra las rutas del portal. La confirmación del usuario siempre precede a un nuevo envío tras autenticarse.

### Integración HTTP

| Flujo | Contrato consumido |
|---|---|
| Búsqueda | `GET /api/works` con los parámetros de búsqueda que estén presentes. La respuesta contiene `query`, `message` y `results`. |
| Ficha | `GET /api/works/{work_id}`. La respuesta contiene `available` y `copies`. |
| Acceso | `POST /api/auth/login` con `{email, password}`. La API devuelve `access_token`, `token_type` y `user`. |
| Perfil | `GET /api/users/me` con Bearer. |
| Reservas | `POST /api/works/{work_id}/reserve`, `GET /api/reservations` y `POST /api/reservations/{reservation_id}/cancel`, con Bearer. |

El cliente utiliza `/api` como ruta relativa y adjunta el Bearer solo en peticiones autenticadas. El proxy de Vite reenvía a FastAPI en desarrollo. En un despliegue se sirve la SPA y se reenvía `/api` al backend desde el mismo origen. La regla de rutas de la SPA permite recargar enlaces directos y aplica únicamente a rutas de interfaz.

Normalizar `detail` de tipo texto y la lista de errores HTTP 422 para mostrar mensajes junto a los campos que correspondan. Diferenciar un 401 de acceso fallido de un 401 de sesión vencida. Para peticiones de búsqueda superpuestas, cancelar las anteriores o ignorar respuestas obsoletas. Reevaluar ficha y reservas después de mutaciones confirmadas. En un fallo de red con resultado incierto, consultar el estado antes de ofrecer volver a enviar.

### Interfaz y accesibilidad

Aplicar Modern Web Guidance del workspace al formulario de acceso, errores de validación, confirmaciones y presentación adaptable. Usar etiquetas asociadas, `type="email"`, autocompletado `username` y `current-password`, foco visible y mensajes que puedan anunciarse. En la cancelación, combinar un diálogo modal nativo con controles del tema de shadcn/ui. Comprobar Escape, foco inicial y retorno del foco. Presentar estados con texto y permitir lectura y operación a 360 px.

## Risks / Trade-offs

- **Disponibilidad simultánea** → mostrar el conflicto que devuelve la API y recargar la ficha.
- **Caducidad evaluada al consultar** → mostrar los estados y plazos entregados por la API y volver a consultarlos al abrir o actualizar «Mis reservas».
- **Fechas sin zona en la API** → preservar la fecha y hora de la biblioteca al formatearlas en español. Evitar interpretar como UTC un valor que no trae zona.
- **Instalación limpia del backend** → documentar el requisito `email-validator` para preparar FastAPI cuando se use un entorno nuevo.

## Migration Plan

Preparar el FE en `/web`, verificarlo con FastAPI y una base de prueba migrada con Alembic, y desplegar `web/dist` cuando estén aprobados los criterios de aceptación. Para revertir un despliegue, restaurar la versión anterior de los archivos estáticos y su configuración de rutas.
