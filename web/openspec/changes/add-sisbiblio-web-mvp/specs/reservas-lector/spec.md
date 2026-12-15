# Reservas del lector

## Purpose

Permitir que una persona autenticada solicite una obra y siga o cancele sus propias reservas desde el portal.

## ADDED Requirements

### Requirement: Solicitud de reserva desde una ficha

El portal SHALL permitir solicitar la reserva desde una ficha cuando la obra figure sin ejemplares disponibles. La API SHALL determinar el resultado definitivo.

#### Scenario: Obra con un ejemplar disponible

- **WHEN** la ficha indica que hay un ejemplar disponible
- **THEN** el portal muestra la disponibilidad y omite la acción de reserva.

#### Scenario: Solicitud aceptada

- **WHEN** una persona autenticada solicita una reserva y la API la confirma
- **THEN** el portal muestra la confirmación y ofrece un enlace a «Mis reservas».

#### Scenario: Conflicto al registrar la reserva

- **WHEN** la API devuelve HTTP 409 por una reserva duplicada o porque apareció un ejemplar disponible
- **THEN** el portal muestra el mensaje correspondiente y actualiza la ficha y los datos de reservas que tenga cargados.

#### Scenario: Solicitud en curso

- **WHEN** el envío de una solicitud sigue pendiente
- **THEN** la misma acción queda temporalmente deshabilitada y se indica que está en curso.

### Requirement: Consulta de reservas propias

«Mis reservas» SHALL mostrar únicamente las reservas devueltas para la cuenta activa e identificar la obra, el estado y, cuando corresponda, el plazo de recogida.

#### Scenario: Reservas con distintos estados

- **WHEN** la API devuelve reservas de la cuenta
- **THEN** el portal traduce los estados a «En cola», «Lista para recoger», «Recogida», «Vencida» o «Cancelada», y muestra la fecha límite si la reserva está lista y la API informa el plazo.

#### Scenario: La cuenta todavía no tiene reservas

- **WHEN** la API devuelve una lista vacía
- **THEN** el portal indica que no hay reservas y ofrece un enlace al catálogo.

#### Scenario: Fallo al consultar reservas

- **WHEN** falla la consulta por un problema de red o un error temporal del servidor
- **THEN** el portal indica que no pudo consultar las reservas y permite reintentar.

### Requirement: Cancelación de reservas propias activas

El portal SHALL ofrecer la cancelación para reservas en cola o listas para recoger y SHALL pedir confirmación antes de enviarla.

#### Scenario: Cancelación confirmada

- **WHEN** la persona confirma la cancelación y la API la acepta
- **THEN** el portal actualiza la lista e indica que la reserva fue cancelada.

#### Scenario: Cierre de la confirmación

- **WHEN** la persona elige mantener la reserva o cierra el diálogo con Escape
- **THEN** el portal vuelve a la lista, conserva la reserva y devuelve el foco al control que abrió el diálogo.

#### Scenario: Cambio de estado antes de cancelar

- **WHEN** la API rechaza la cancelación porque la reserva dejó de estar activa
- **THEN** el portal indica el motivo y actualiza la lista desde la API.
