type FieldIssue = { field: string; message: string }

export class ApiError extends Error {
  constructor(public status: number, message: string, public fields: FieldIssue[] = []) {
    super(message)
    this.name = 'ApiError'
  }
}

type ApiOptions = { method?: 'GET' | 'POST'; body?: object; token?: string; signal?: AbortSignal }

export async function api<T>(path: string, { method = 'GET', body, token, signal }: ApiOptions = {}): Promise<T> {
  const headers = new Headers({ Accept: 'application/json' })
  if (body) headers.set('Content-Type', 'application/json')
  if (token) headers.set('Authorization', `Bearer ${token}`)

  let response: Response
  try {
    response = await fetch(`/api${path}`, {
      method, headers, signal, body: body ? JSON.stringify(body) : undefined,
      cache: 'no-store',
    })
  } catch (error) {
    if (signal?.aborted) throw error
    throw new ApiError(0, 'No se pudo conectar con la biblioteca. Inténtalo de nuevo.')
  }

  const data = await response.json().catch(() => null)
  if (response.ok && data !== null) return data as T

  const detail: unknown = data?.detail
  if (typeof detail === 'string' && response.status < 500) {
    throw new ApiError(response.status, detail)
  }
  if (Array.isArray(detail) && response.status === 422) {
    const fields = detail.flatMap((issue): FieldIssue[] => {
      const field = issue?.loc?.at(-1)
      if (typeof field !== 'string') return []
      const message = field === 'email' ? 'Ingresa un correo electrónico válido.'
        : field === 'password' ? 'Revisa la contraseña ingresada.'
        : 'Revisa este dato.'
      return [{ field, message }]
    })
    throw new ApiError(422, 'Revisa los datos ingresados.', fields)
  }
  throw new ApiError(response.status, 'La biblioteca no pudo responder. Inténtalo de nuevo.')
}

export function errorMessage(error: unknown) {
  return error instanceof ApiError ? error.message : 'Ocurrió un error. Inténtalo de nuevo.'
}
