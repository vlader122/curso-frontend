# Tasks

## 1. Base de la aplicación

- [x] 1.1 Crear el proyecto React, TypeScript y Vite en `/web`, con scripts npm y archivo de bloqueo. Verificar la instalación y `npm run build` desde `/web`.
- [x] 1.2 Configurar Tailwind CSS, la CLI de shadcn/ui, `components.json` y el alias `@/`. Componer la navegación, las plantillas y los componentes compartidos según Atomic Design. Verificar que se pueden importar las primitivas y navegar por las rutas con teclado.
- [x] 1.3 Implementar el cliente HTTP compartido y el proxy de Vite. Verificar las peticiones al backend, la cabecera Bearer en rutas privadas y la normalización de `detail` como texto o lista.
- [x] 1.4 Documentar el arranque desde `/web`, el destino del proxy y la preparación de FastAPI con base de prueba, Alembic y `email-validator` si el entorno es nuevo. Verificar el arranque con los pasos documentados.

## 2. Catálogo público

- [x] 2.1 Implementar búsqueda general y filtros, sincronización con la URL, carga, resultados vacíos y reintento. Probar filtros, enlaces compartidos, errores y respuestas de búsquedas fuera de orden.
- [x] 2.2 Implementar ficha pública con datos bibliográficos, los cuatro estados de ejemplar, lista de ejemplares vacía y respuesta 404. Probar acceso directo y revisar la consulta con teclado y a 360 px.

## 3. Sesión web

- [x] 3.1 Implementar el formulario de acceso con etiquetas, autocompletado, validación accesible y retroalimentación durante el envío. Probar credenciales válidas, correo inválido, rechazo, cuenta inactiva y fallo de conexión.
- [x] 3.2 Implementar restauración de sesión, acceso a rutas privadas, destinos de regreso internos y cierre de sesión. Probar recarga en la misma pestaña, destino externo rechazado, token vencido y vuelta a rutas privadas después de salir.

## 4. Reservas del lector

- [x] 4.1 Conectar la solicitud desde la ficha, el regreso después del acceso y la actualización tras un conflicto. Probar disponibilidad, solicitud aceptada, reserva duplicada y bloqueo de envíos repetidos.
- [x] 4.2 Implementar «Mis reservas» con estados traducidos, fecha límite, lista vacía y reintento. Probar que los datos corresponden a la cuenta activa y se retiran al cerrar sesión.
- [x] 4.3 Implementar la confirmación de cancelación para reservas en cola o listas. Probar confirmación, Escape, retorno del foco, actualización de la lista y respuesta de conflicto o validación si cambió el estado.

## 5. Verificación integrada

- [x] 5.1 Recorrer con FastAPI y una base de prueba el flujo catálogo público, ficha, inicio de sesión, reserva, consulta y cancelación. Verificar que la lista refleja los cambios después de recargar y que se distingue una caída de API de una sesión vencida.
- [x] 5.2 Verificar el build de producción y confirmar que la navegación directa a una ficha o a «Mis reservas» funciona junto al reenvío de `/api` en el mismo origen.
