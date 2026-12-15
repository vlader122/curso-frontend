# Proposal

## Why

SISBIBLIO ya expone el catálogo y la gestión de reservas por API. Un portal web permitirá a los lectores consultar la disponibilidad y gestionar sus propias reservas desde el navegador.

## What Changes

- Crear en `/web` una aplicación en español con React, TypeScript y Vite, organizada con Atomic Design y con shadcn/ui como registro de componentes de interfaz.
- Ofrecer búsqueda pública por título, autor, materia e ISBN, con fichas de obra y disponibilidad por ejemplar.
- Conectar el inicio de sesión por correo y contraseña e incluir el cierre de sesión y el tratamiento de sesiones vencidas.
- Permitir reservar obras sin ejemplares disponibles y consultar, identificar y cancelar reservas propias según su estado.
- Incorporar estados de carga, vacío, error y confirmación que funcionen con teclado y lector de pantalla.

## Capabilities

### New Capabilities

- `catalogo-publico` — búsqueda y consulta de obras y ejemplares sin autenticación.
- `sesion-web` — acceso por correo, protección de rutas y cierre de sesión.
- `reservas-lector` — solicitud, seguimiento y cancelación de reservas propias.

### Modified Capabilities

## Impact

- El código y la configuración del frontend vivirán en `/web`. Consumirá la API existente en `/api`.
- El alcance acordado cubre el portal del lector. El panel bibliotecario, «Mis préstamos» y la bandeja de recogida corresponden a entregas posteriores.
