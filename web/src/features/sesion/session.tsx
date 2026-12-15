import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { ApiError, api } from '@/lib/api/client'

type User = {
  id: number
  name: string
  email: string
  role: 'usuario' | 'bibliotecario'
  user_type: 'alumno' | 'docente' | 'staff'
  active: boolean
}

type SessionState =
  | { status: 'checking' | 'unavailable' | 'guest' | 'expired' }
  | { status: 'authenticated'; user: User }

type Session = {
  state: SessionState
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  retry: () => void
  request: <T>(path: string, options?: { method?: 'POST'; signal?: AbortSignal }) => Promise<T>
}

const Context = createContext<Session | null>(null)
const storageKey = 'sisbiblio.accessToken'

function readToken() {
  try { return sessionStorage.getItem(storageKey) }
  catch { return null }
}

function storeToken(token: string | null) {
  try {
    if (token) sessionStorage.setItem(storageKey, token)
    else sessionStorage.removeItem(storageKey)
  } catch {
    // The in-memory session still works if the browser blocks storage.
  }
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [initialToken] = useState(readToken)
  const token = useRef(initialToken)
  const generation = useRef(0)
  const [state, setState] = useState<SessionState>({ status: initialToken ? 'checking' : 'guest' })
  const [revision, setRevision] = useState(0)

  const clear = useCallback((status: 'guest' | 'expired') => {
    generation.current++
    token.current = null
    storeToken(null)
    setState({ status })
  }, [])

  useEffect(() => {
    const existing = token.current
    if (!existing) return
    const controller = new AbortController()
    const version = generation.current

    api<User>('/users/me', { token: existing, signal: controller.signal }).then(
      user => {
        if (!controller.signal.aborted && generation.current === version) {
          setState({ status: 'authenticated', user })
        }
      },
      error => {
        if (controller.signal.aborted || generation.current !== version) return
        if (error instanceof ApiError && error.status === 401) clear('expired')
        else setState({ status: 'unavailable' })
      },
    )
    return () => controller.abort()
  }, [clear, revision])

  async function login(email: string, password: string) {
    const version = ++generation.current
    const response = await api<{ access_token: string; user: User }>('/auth/login', {
      method: 'POST', body: { email, password },
    })
    if (generation.current !== version) return
    token.current = response.access_token
    storeToken(response.access_token)
    setState({ status: 'authenticated', user: response.user })
  }

  const request: Session['request'] = useCallback(async <T,>(path: string, options = {}) => {
    const existing = token.current
    if (!existing) throw new ApiError(401, 'Se requiere iniciar sesión.')
    const version = generation.current
    try {
      return await api<T>(path, { ...options, token: existing })
    } catch (error) {
      if (error instanceof ApiError && error.status === 401 && generation.current === version) {
        clear('expired')
      }
      throw error
    }
  }, [clear])

  function retry() {
    setState({ status: 'checking' })
    setRevision(value => value + 1)
  }

  return <Context.Provider value={{ state, login, logout: () => clear('guest'), retry, request }}>{children}</Context.Provider>
}

export function useSession() {
  const session = useContext(Context)
  if (!session) throw new Error('SessionProvider requerido')
  return session
}
