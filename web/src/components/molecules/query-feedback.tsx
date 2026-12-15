import { AlertCircle, Search } from 'lucide-react'
import type { ReactNode } from 'react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { errorMessage } from '@/lib/api/client'

export function Loading({ label, catalog = false }: { label: string; catalog?: boolean }) {
  return <div role="status">
    <span className="sr-only">{label}</span>
    {catalog ? <div className="catalog-list">{[1, 2, 3, 4].map(item => <div key={item} className="catalog-loading"><Skeleton /></div>)}</div>
      : <Skeleton className="h-36" />}
  </div>
}

export function QueryError({ error, retry }: { error: unknown; retry: () => void }) {
  return <Alert className="error-alert">
    <AlertCircle aria-hidden="true" size={20} />
    <div><p>{errorMessage(error)}</p><Button variant="outline" onClick={retry}>Reintentar</Button></div>
  </Alert>
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="empty-state">
    <Search aria-hidden="true" size={24} />
    <h2>{title}</h2>
    {children}
  </div>
}
