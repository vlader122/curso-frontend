import { useEffect, useState } from 'react'

type Resource<T> = { status: 'loading' } | { status: 'success'; data: T } | { status: 'error'; error: unknown }

export function useResource<T>(key: string, load: (signal: AbortSignal) => Promise<T>) {
  const [revision, setRevision] = useState(0)
  const [result, setResult] = useState<{ key: string; revision: number; state: Resource<T> }>()
  const current = result?.key === key && result.revision === revision ? result.state : undefined

  useEffect(() => {
    const request = new AbortController()
    load(request.signal).then(
      data => {
        if (!request.signal.aborted) setResult({ key, revision, state: { status: 'success', data } })
      },
      error => {
        if (!request.signal.aborted) setResult({ key, revision, state: { status: 'error', error } })
      },
    )
    return () => request.abort()
  }, [key, load, revision])

  return { state: current ?? { status: 'loading' } as const, reload: () => setRevision(value => value + 1) }
}
