import { ArrowLeft, BookmarkPlus, BookText } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router'
import { Availability, StatusBadge } from '@/components/atoms/status-badge'
import { EmptyState, Loading, QueryError } from '@/components/molecules/query-feedback'
import { Alert } from '@/components/ui/alert'
import { Button, buttonVariants } from '@/components/ui/button'
import { getWork } from '@/features/catalogo/api'
import { isActive, type Reservation } from '@/features/reservas/api'
import { loginPath } from '@/features/sesion/routes'
import { useSession } from '@/features/sesion/session'
import { ApiError, errorMessage } from '@/lib/api/client'
import { useResource } from '@/lib/api/use-resource'

type Notice = { type: 'success' | 'error'; text: string }

function WorkNotFound() {
  return <EmptyState title="No se encontró la obra"><Link className={buttonVariants()} to="/catalogo">Volver al catálogo</Link></EmptyState>
}

function WorkDetailPage({ id }: { id: string }) {
  const location = useLocation()
  const catalogQuery = typeof location.state?.catalogQuery === 'string' ? location.state.catalogQuery : ''
  const destination = loginPath(location.pathname + location.search)
  const { state: session, request } = useSession()
  const load = useCallback((signal: AbortSignal) => getWork(id, signal), [id])
  const { state, reload } = useResource(id, load)
  const busy = useRef(false)
  const [pending, setPending] = useState(false)
  const [attempted, setAttempted] = useState(false)
  const [notice, setNotice] = useState<Notice>()
  const [unknownResult, setUnknownResult] = useState(false)

  async function checkReservation() {
    const reservations = await request<Reservation[]>('/reservations')
    const exists = reservations.some(reservation => reservation.work_id === Number(id) && isActive(reservation))
    if (exists) setNotice({ type: 'success', text: 'Tienes una reserva activa para esta obra.' })
    setUnknownResult(false)
    reload()
  }

  async function reserve() {
    if (busy.current) return
    busy.current = true
    setPending(true)
    setAttempted(true)
    setNotice(undefined)
    try {
      if (unknownResult) {
        await checkReservation()
        return
      }
      await request(`/works/${id}/reserve`, { method: 'POST' })
      setNotice({ type: 'success', text: 'Tu reserva se registró correctamente.' })
      reload()
    } catch (error) {
      setNotice({ type: 'error', text: errorMessage(error) })
      if (error instanceof ApiError && error.status === 409) {
        reload()
      } else if (error instanceof ApiError && (error.status === 0 || error.status >= 500)) {
        setUnknownResult(true)
        try { await checkReservation() } catch { /* Offer a status check when the connection returns. */ }
      }
    } finally {
      busy.current = false
      setPending(false)
    }
  }

  if (attempted && session.status === 'expired') return <Navigate to={destination} replace />
  if (state.status === 'error' && state.error instanceof ApiError && state.error.status === 404) return <WorkNotFound />

  return <div className="inner-page">
    <Link className="back-link" to={{ pathname: '/catalogo', search: catalogQuery }}><ArrowLeft size={16} aria-hidden="true" />Volver al catálogo</Link>
    {notice && <Alert role={notice.type === 'success' ? 'status' : 'alert'} className={notice.type === 'success' ? 'success-alert' : 'error-alert'}>
      <span>{notice.text}</span>
      {notice.type === 'success' && <Link className="inline-link" to="/mis-reservas">Ver mis reservas</Link>}
    </Alert>}
    {state.status === 'loading' && <Loading label="Consultando la obra…" />}
    {state.status === 'error' && <QueryError error={state.error} retry={reload} />}
    {state.status === 'success' && <>
      <section className="detail-hero" aria-labelledby="work-title">
        <div className="detail-copy">
          <h1 id="work-title">{state.data.title}</h1>
          <p className="detail-author">{state.data.author}</p>
          <dl className="bibliographic-data">
            {state.data.publisher && <div><dt>Editorial</dt><dd>{state.data.publisher}</dd></div>}
            {state.data.year !== null && <div><dt>Año</dt><dd>{state.data.year}</dd></div>}
            {state.data.isbn && <div><dt>ISBN</dt><dd>{state.data.isbn}</dd></div>}
            {state.data.subjects.length > 0 && <div><dt>Materias</dt><dd>{state.data.subjects.join(', ')}</dd></div>}
          </dl>
        </div>
        <div className="detail-availability">
          <BookText size={32} strokeWidth={1.5} aria-hidden="true" />
          <Availability available={state.data.available} />
          {state.data.available === false && notice?.type !== 'success'
            && (session.status === 'authenticated'
              ? <Button onClick={reserve} disabled={pending}><BookmarkPlus size={17} aria-hidden="true" />
                {pending ? 'Procesando…' : unknownResult ? 'Comprobar mi reserva' : 'Reservar obra'}
              </Button>
              : <Link className={buttonVariants()} to={destination}>Iniciar sesión para reservar</Link>)}
          <p role="status" className="sr-only">{pending && 'Solicitud en curso…'}</p>
        </div>
      </section>
      <section className="copy-section" aria-labelledby="copies-title">
        <div className="section-heading"><h2 id="copies-title">Ejemplares</h2></div>
        {state.data.copies.length === 0 ? <p className="panel-message">Todavía no hay ejemplares registrados.</p>
          : <table className="copy-table">
            <thead><tr><th scope="col">Código de inventario</th><th scope="col">Estado</th></tr></thead>
            <tbody>{state.data.copies.map(copy => <tr key={copy.id}>
              <th scope="row">{copy.inventory_code}</th>
              <td><StatusBadge status={copy.status} /></td>
            </tr>)}</tbody>
          </table>}
      </section>
    </>}
  </div>
}

export function WorkPage() {
  const { obraId = '' } = useParams()
  return /^\d+$/.test(obraId) ? <WorkDetailPage key={obraId} id={obraId} /> : <WorkNotFound />
}
