import { useCallback, useRef, useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { EmptyState, Loading, QueryError } from '@/components/molecules/query-feedback'
import { ReservationList } from '@/components/organisms/reservation-list'
import { Alert } from '@/components/ui/alert'
import { buttonVariants } from '@/components/ui/button'
import type { Reservation } from '@/features/reservas/api'
import { loginPath } from '@/features/sesion/routes'
import { useSession } from '@/features/sesion/session'
import { ApiError, errorMessage } from '@/lib/api/client'
import { useResource } from '@/lib/api/use-resource'

function MyReservations({ userId }: { userId: number }) {
  const { request } = useSession()
  const load = useCallback((signal: AbortSignal) => request<Reservation[]>('/reservations', { signal }), [request])
  const { state, reload } = useResource(String(userId), load)
  const [pendingId, setPendingId] = useState<number | null>(null)
  const [notice, setNotice] = useState<{ success: boolean; message: string }>()
  const busy = useRef(false)

  async function cancel(id: number) {
    if (busy.current) return
    busy.current = true
    setPendingId(id)
    setNotice(undefined)
    try {
      await request(`/reservations/${id}/cancel`, { method: 'POST' })
      setNotice({ success: true, message: 'La reserva fue cancelada.' })
    } catch (error) {
      const uncertain = error instanceof ApiError && (error.status === 0 || error.status >= 500)
      setNotice({
        success: false,
        message: uncertain ? 'No pudimos confirmar la cancelación. Revisa el estado actualizado de tu reserva.' : errorMessage(error),
      })
    } finally {
      reload()
      busy.current = false
      setPendingId(null)
    }
  }

  return <div className="inner-page">
    <header className="page-heading"><h1>Mis reservas</h1></header>
    {notice && <Alert role={notice.success ? 'status' : 'alert'} className={notice.success ? 'success-alert' : 'error-alert'}>{notice.message}</Alert>}
    {state.status === 'loading' && <Loading label="Consultando tus reservas…" />}
    {state.status === 'error' && <QueryError error={state.error} retry={reload} />}
    {state.status === 'success' && (state.data.length > 0
      ? <ReservationList reservations={state.data} pendingId={pendingId} onCancel={cancel} />
      : <EmptyState title="Todavía no tienes reservas"><Link to="/catalogo" className={buttonVariants()}>Explorar catálogo</Link></EmptyState>)}
  </div>
}

export function ReservationsPage() {
  const { state, retry } = useSession()
  const location = useLocation()
  if (state.status === 'checking') return <Loading label="Verificando tu sesión…" />
  if (state.status === 'unavailable') return <QueryError error={new ApiError(0, 'No pudimos verificar tu sesión.')} retry={retry} />
  if (state.status !== 'authenticated') return <Navigate to={loginPath(location.pathname + location.search)} replace />
  return <MyReservations key={state.user.id} userId={state.user.id} />
}
