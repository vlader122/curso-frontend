import { api } from '@/lib/api/client'

export type CopyStatus = 'available' | 'loaned' | 'reserved' | 'out_of_service'

export type Work = {
  id: number
  title: string
  author: string
  publisher: string
  year: number | null
  isbn: string
  subjects: string[]
  available: boolean | null
}

export type WorkDetail = Work & {
  copies: { id: number; work_id: number; inventory_code: string; status: CopyStatus }[]
}

export const searchFields = [
  { name: 'q', label: 'Búsqueda general' },
  { name: 'title', label: 'Título' },
  { name: 'author', label: 'Autor' },
  { name: 'subject', label: 'Materia' },
  { name: 'isbn', label: 'ISBN' },
] as const

export function searchWorks(query: string, signal: AbortSignal) {
  return api<{ query: string | null; message: string | null; results: Work[] }>(
    query ? `/works?${query}` : '/works', { signal },
  )
}

export function getWork(id: string, signal: AbortSignal) {
  return api<WorkDetail>(`/works/${encodeURIComponent(id)}`, { signal })
}
