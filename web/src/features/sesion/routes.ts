export function loginPath(destination: string) {
  return `/iniciar-sesion?${new URLSearchParams({ volver: destination })}`
}

export function safeDestination(value: string | null) {
  if (!value || !/^\/(?:catalogo(?:\/\d+)?|mis-reservas)(?:\?[^#]*)?$/.test(value)) {
    return '/catalogo'
  }
  return value
}
