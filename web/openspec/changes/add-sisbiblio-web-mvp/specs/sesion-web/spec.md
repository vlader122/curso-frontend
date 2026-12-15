# Sesión web

## Purpose

Dar acceso a las funciones privadas del portal con la cuenta bibliotecaria de cada persona y recuperar su destino después de autenticarse.

## ADDED Requirements

### Requirement: Inicio con correo y contraseña

El portal SHALL permitir iniciar sesión con correo y contraseña y mostrar un mensaje comprensible cuando el acceso falle. El formulario SHALL tener etiquetas, autocompletado de credenciales, errores asociados a sus campos y una indicación de envío en curso.

#### Scenario: Acceso correcto

- **WHEN** la API acepta las credenciales
- **THEN** el portal muestra la sesión iniciada e identifica a la persona por su nombre.

#### Scenario: Datos inválidos en el formulario

- **WHEN** se intenta enviar el formulario con campos obligatorios vacíos o un correo inválido
- **THEN** el portal muestra el error junto al campo y dirige el foco al primer campo inválido.

#### Scenario: Credenciales rechazadas

- **WHEN** la API devuelve HTTP 401 por las credenciales ingresadas
- **THEN** el portal muestra un mensaje genérico sobre el correo o la contraseña y permite corregirlos sin perder el destino de regreso.

#### Scenario: Cuenta inactiva o API temporalmente inaccesible

- **WHEN** la API rechaza una cuenta inactiva o falla la conexión
- **THEN** el portal muestra un mensaje acorde al problema y permite volver a intentar el inicio de sesión.

### Requirement: Acceso a funciones privadas

El portal SHALL exigir una sesión válida para entrar a «Mis reservas» o enviar una solicitud de reserva y SHALL mantener el acceso público al catálogo.

#### Scenario: Acceso directo a Mis reservas como visitante

- **WHEN** una persona sin sesión abre «Mis reservas»
- **THEN** el portal solicita iniciar sesión y, si el acceso es correcto, abre «Mis reservas».

#### Scenario: Reserva desde una ficha como visitante

- **WHEN** una persona sin sesión elige «Iniciar sesión para reservar»
- **THEN** el portal abre el formulario de acceso y vuelve a la ficha tras el éxito, dejando la solicitud pendiente de una acción explícita.

#### Scenario: Recarga de una página privada

- **WHEN** una persona recarga una página privada en la misma pestaña
- **THEN** el portal verifica su sesión con la API antes de mostrar datos privados.

#### Scenario: Sesión vencida

- **WHEN** una petición autenticada recibe HTTP 401
- **THEN** el portal descarta la sesión, solicita volver a entrar y conserva el destino interno, dejando cualquier operación pendiente de una nueva confirmación.

### Requirement: Cierre de sesión

El portal SHALL permitir cerrar la sesión desde la navegación y retirar de la vista los datos de la cuenta.

#### Scenario: Salida desde una pantalla privada

- **WHEN** una persona cierra sesión desde «Mis reservas»
- **THEN** el portal vuelve al catálogo público y pide autenticación si se intenta volver a una página privada.
